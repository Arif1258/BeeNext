import crypto from "crypto";
import prisma from "@/lib/prisma";
import { getTodayISTDateString, getNextMidnightIST } from "@/lib/dailyChallenge";
import {
  DAILY_LEARNING_BANK,
  DAILY_LEARNING_BANK_BY_ID,
  DailyLearningQuestion,
} from "@/lib/dailyLearningBank";

export interface DailyLearningPayload {
  question: DailyLearningQuestion;
  todayDate: string;
  midnightIST: string;
  isReadToday: boolean;
  learningScore: number;
  isAuthenticated: boolean;
}

let inMemoryDailyLearningCache: {
  dateStr: string;
  question: DailyLearningQuestion;
  expiresAt: number;
} | null = null;

function hashStringToInt(str: string): number {
  const hash = crypto.createHash("sha256").update(str).digest("hex");
  return parseInt(hash.slice(0, 8), 16);
}

/**
 * Deterministic fallback question selection if DB selection table cannot be reached.
 * Cycles cleanly through a deterministic permutation of the bank without repeating
 * until all questions in the bank are exhausted.
 */
function selectDeterministicFallbackQuestion(dateStr: string): DailyLearningQuestion {
  const [year, month, day] = dateStr.split("-").map(Number);
  const dayNumber = Math.floor(Date.UTC(year, month - 1, day) / 86_400_000);
  const bankSize = DAILY_LEARNING_BANK.length;
  const cycleIndex = Math.floor(dayNumber / bankSize);
  const posInCycle = ((dayNumber % bankSize) + bankSize) % bankSize;

  // Permute deterministically per cycle while preserving balanced round-robin subject order
  const pool = [...DAILY_LEARNING_BANK];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = hashStringToInt(`beenext-learn-cycle-${cycleIndex}-${i}`) % (i + 1);
    const tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }

  return pool[posInCycle];
}

/**
 * Resolves today's Daily Learning question (in Asia/Kolkata IST timezone).
 * All users receive the exact same question on a given IST day, updating at midnight IST.
 * Avoids repeating any question until the full bank is exhausted, while keeping subjects balanced.
 */
export async function getOrCreateDailyLearningQuestion(
  dateStr?: string
): Promise<DailyLearningQuestion> {
  const todayStr = dateStr || getTodayISTDateString();
  const now = Date.now();

  if (
    inMemoryDailyLearningCache &&
    inMemoryDailyLearningCache.dateStr === todayStr &&
    inMemoryDailyLearningCache.expiresAt > now
  ) {
    return inMemoryDailyLearningCache.question;
  }

  const cacheResult = (question: DailyLearningQuestion): DailyLearningQuestion => {
    try {
      inMemoryDailyLearningCache = {
        dateStr: todayStr,
        question,
        expiresAt: getNextMidnightIST().getTime(),
      };
    } catch {
      // Ignore memory cache errors
    }
    return question;
  };

  try {
    const existing = await prisma.dailyLearningSelection.findUnique({
      where: { date: todayStr },
      select: { questionId: true },
    });

    if (existing) {
      const mapped = DAILY_LEARNING_BANK_BY_ID.get(existing.questionId);
      if (mapped) {
        return cacheResult(mapped);
      }
    }

    // Fetch prior selections to avoid repeats within the current bank cycle
    const previousSelections = await prisma.dailyLearningSelection.findMany({
      orderBy: [{ date: "desc" }, { createdAt: "desc" }],
      select: { date: true, questionId: true, subject: true },
    });

    const bankSize = DAILY_LEARNING_BANK.length;
    const remainderCount = previousSelections.length % bankSize;
    const currentCycleSelections = previousSelections.slice(0, remainderCount);
    const usedIdsInCycle = new Set(currentCycleSelections.map((s) => s.questionId));

    let candidates = DAILY_LEARNING_BANK.filter((q) => !usedIdsInCycle.has(q.id));
    if (candidates.length === 0) {
      candidates = [...DAILY_LEARNING_BANK];
    }

    // Keep subjects balanced across consecutive days & within the current cycle
    const subjectUsageCount = new Map<string, number>();
    for (const sel of currentCycleSelections) {
      subjectUsageCount.set(sel.subject, (subjectUsageCount.get(sel.subject) || 0) + 1);
    }

    const lastSubject = previousSelections[0]?.subject;
    const nonRepeatingSubjectCandidates = lastSubject
      ? candidates.filter((q) => q.subject !== lastSubject)
      : candidates;
    const subjectPool =
      nonRepeatingSubjectCandidates.length > 0 ? nonRepeatingSubjectCandidates : candidates;

    const minUsage = Math.min(
      ...subjectPool.map((q) => subjectUsageCount.get(q.subject) || 0)
    );
    const balancedCandidates = subjectPool.filter(
      (q) => (subjectUsageCount.get(q.subject) || 0) === minUsage
    );

    const pickFrom = balancedCandidates.length > 0 ? balancedCandidates : subjectPool;
    const pickedIndex = hashStringToInt(`beenext-daily-learning-${todayStr}`) % pickFrom.length;
    const chosenQuestion = pickFrom[pickedIndex];

    try {
      await prisma.dailyLearningSelection.create({
        data: {
          date: todayStr,
          questionId: chosenQuestion.id,
          subject: chosenQuestion.subject,
        },
      });
      return cacheResult(chosenQuestion);
    } catch {
      // Handle race condition if another concurrent request inserted today's record first
      const raced = await prisma.dailyLearningSelection.findUnique({
        where: { date: todayStr },
        select: { questionId: true },
      });
      if (raced) {
        const mapped = DAILY_LEARNING_BANK_BY_ID.get(raced.questionId);
        if (mapped) {
          return cacheResult(mapped);
        }
      }
      return cacheResult(chosenQuestion);
    }
  } catch (err) {
    console.warn("Daily learning selection fallback triggered:", err);
    return cacheResult(selectDeterministicFallbackQuestion(todayStr));
  }
}

/**
 * Fetches today's Daily Learning question along with the user's learningScore and read status.
 */
export async function getDailyLearningForUser(
  userId?: string | null
): Promise<DailyLearningPayload> {
  const todayStr = getTodayISTDateString();
  const midnightIST = getNextMidnightIST().toISOString();
  const question = await getOrCreateDailyLearningQuestion(todayStr);

  if (!userId) {
    return {
      question,
      todayDate: todayStr,
      midnightIST,
      isReadToday: false,
      learningScore: 0,
      isAuthenticated: false,
    };
  }

  try {
    const [userRecord, readRecord] = await Promise.all([
      prisma.user.findUnique({
        where: { id: userId },
        select: { learningScore: true },
      }),
      prisma.userDailyLearningRead.findUnique({
        where: {
          userId_date: {
            userId,
            date: todayStr,
          },
        },
        select: { id: true },
      }),
    ]);

    return {
      question,
      todayDate: todayStr,
      midnightIST,
      isReadToday: Boolean(readRecord),
      learningScore: userRecord?.learningScore ?? 0,
      isAuthenticated: Boolean(userRecord),
    };
  } catch (err) {
    console.error("Failed to fetch user daily learning status:", err);
    return {
      question,
      todayDate: todayStr,
      midnightIST,
      isReadToday: false,
      learningScore: 0,
      isAuthenticated: true,
    };
  }
}

/**
 * Atomically records today's Daily Learning question as read for a user and increments
 * their persistent learningScore by at most +1 per IST day.
 */
export async function markDailyLearningAsRead(userId: string): Promise<{
  isReadToday: boolean;
  learningScore: number;
  awarded: boolean;
  todayDate: string;
}> {
  const todayStr = getTodayISTDateString();
  const question = await getOrCreateDailyLearningQuestion(todayStr);

  return prisma.$transaction(async (tx) => {
    const recordId = crypto.randomUUID();
    const inserted = await tx.$queryRawUnsafe<Array<{ id: string }>>(
      `INSERT INTO "user_daily_learning_reads" ("id", "userId", "date", "questionId", "readAt")
       VALUES ($1, $2, $3, $4, NOW())
       ON CONFLICT ("userId", "date") DO NOTHING
       RETURNING "id"`,
      recordId,
      userId,
      todayStr,
      question.id
    );

    const awarded = inserted.length > 0;

    if (awarded) {
      const updatedUser = await tx.user.update({
        where: { id: userId },
        data: { learningScore: { increment: 1 } },
        select: { learningScore: true },
      });

      return {
        isReadToday: true,
        learningScore: updatedUser.learningScore,
        awarded: true,
        todayDate: todayStr,
      };
    }

    const existingUser = await tx.user.findUnique({
      where: { id: userId },
      select: { learningScore: true },
    });

    return {
      isReadToday: true,
      learningScore: existingUser?.learningScore ?? 0,
      awarded: false,
      todayDate: todayStr,
    };
  });
}
