import crypto from "crypto";
import prisma from "@/lib/prisma";
import { getTodayISTDateString, getNextMidnightIST } from "@/lib/dailyChallenge";
import {
  DAILY_LEARNING_BANK,
  DailyLearningQuestion,
  LearningSubject,
} from "@/lib/dailyLearningBank";

export interface DailyLearningPayload {
  question: DailyLearningQuestion;
  todayDate: string;
  midnightIST: string;
  isReadToday: boolean;
  learningScore: number;
  isAuthenticated: boolean;
}

const SUBJECT_ORDER: LearningSubject[] = [
  "Operating Systems",
  "Computer Networks",
  "Object-Oriented Programming (OOPs)",
  "DBMS",
  "Databases",
  "JavaScript",
  "React.js",
  "Node.js",
  "Express.js",
];

// Epoch day for 2026-12-05 so cycles align cleanly from launch day forward
const CYCLE_ANCHOR_DAY = Math.floor(Date.UTC(2026, 11, 5) / 86_400_000);

function hashStringToInt(str: string): number {
  const hash = crypto.createHash("sha256").update(str).digest("hex");
  return parseInt(hash.slice(0, 8), 16);
}

function shuffleSubjectQuestions(
  subject: LearningSubject,
  cycleIndex: number
): DailyLearningQuestion[] {
  const items = DAILY_LEARNING_BANK.filter((q) => q.subject === subject);
  for (let i = items.length - 1; i > 0; i--) {
    const j = hashStringToInt(`beenext-learn-${cycleIndex}-${subject}-${i}`) % (i + 1);
    const tmp = items[i];
    items[i] = items[j];
    items[j] = tmp;
  }
  return items;
}

/**
 * Deterministically builds a balanced, non-repeating sequence of all questions in the
 * static bank for a given cycle index by shuffling within each subject and interleaving
 * across all 9 subjects. Zero database tables or queries required.
 */
function buildBalancedCycleDeck(cycleIndex: number): DailyLearningQuestion[] {
  const subjectBuckets = SUBJECT_ORDER.map((subject) => {
    const items = shuffleSubjectQuestions(subject, cycleIndex);
    // Avoid repeating the previous cycle's final question immediately at the start of the next cycle
    if (items.length > 1) {
      const prevItems = shuffleSubjectQuestions(subject, cycleIndex - 1);
      if (items[0].id === prevItems[prevItems.length - 1]?.id) {
        const tmp = items[0];
        items[0] = items[1];
        items[1] = tmp;
      }
    }
    return items;
  });

  const deck: DailyLearningQuestion[] = [];
  const maxPerSubject = Math.max(...subjectBuckets.map((b) => b.length));

  for (let round = 0; round < maxPerSubject; round++) {
    for (const bucket of subjectBuckets) {
      if (round < bucket.length) {
        deck.push(bucket[round]);
      }
    }
  }

  return deck;
}

let cachedDailyQuestion: { dateStr: string; question: DailyLearningQuestion } | null = null;

/**
 * Deterministically selects today's theoretical question in Asia/Kolkata (IST).
 * - Identical question for all students on any given IST date.
 * - Switches automatically at midnight IST.
 * - Exhausts every question in the static bank before repeating, with balanced subject rotation.
 * - Cached in memory per IST date to avoid repeating SHA-256 deck shuffles on every request.
 */
export function getDailyLearningQuestion(dateStr?: string): DailyLearningQuestion {
  const todayStr = dateStr || getTodayISTDateString();
  if (cachedDailyQuestion && cachedDailyQuestion.dateStr === todayStr) {
    return cachedDailyQuestion.question;
  }

  const [year, month, day] = todayStr.split("-").map(Number);
  const dayNumber = Math.floor(Date.UTC(year, month - 1, day) / 86_400_000) - CYCLE_ANCHOR_DAY;
  const bankSize = DAILY_LEARNING_BANK.length;
  const cycleIndex = Math.floor(dayNumber / bankSize);
  const posInCycle = ((dayNumber % bankSize) + bankSize) % bankSize;

  const deck = buildBalancedCycleDeck(cycleIndex);
  const question = deck[posInCycle];
  cachedDailyQuestion = { dateStr: todayStr, question };
  return question;
}

/**
 * Fetches today's Daily Learning question along with the user's learningScore and today's read state.
 */
export async function getDailyLearningForUser(
  userId?: string | null
): Promise<DailyLearningPayload> {
  const todayStr = getTodayISTDateString();
  const midnightIST = getNextMidnightIST().toISOString();
  const question = getDailyLearningQuestion(todayStr);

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
    const userRecord = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        learningScore: true,
        lastLearnDate: true,
      },
    });

    return {
      question,
      todayDate: todayStr,
      midnightIST,
      isReadToday: Boolean(userRecord?.lastLearnDate && userRecord.lastLearnDate === todayStr),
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
 * Atomically awards +1 learningScore and sets lastLearnDate to today's IST date
 * in a SINGLE PostgreSQL statement (1 round-trip instead of 2).
 * Prevents duplicate increments on rapid repeated clicks, concurrent requests, or multiple tabs.
 * Returns null if the user record no longer exists.
 */
export async function markDailyLearningAsRead(userId: string): Promise<{
  isReadToday: boolean;
  learningScore: number;
  awarded: boolean;
  todayDate: string;
} | null> {
  const todayStr = getTodayISTDateString();

  const rows = await prisma.$queryRawUnsafe<
    Array<{
      learningScore: number;
      lastLearnDate: string | null;
      awarded: boolean;
    }>
  >(
    `WITH upd AS (
       UPDATE "users"
       SET
         "learningScore" = "learningScore" + 1,
         "lastLearnDate" = $2
       WHERE "id" = $1
         AND ("lastLearnDate" IS NULL OR "lastLearnDate" <> $2)
       RETURNING "learningScore", "lastLearnDate"
     )
     SELECT
       COALESCE((SELECT "learningScore" FROM upd), u."learningScore")::int AS "learningScore",
       COALESCE((SELECT "lastLearnDate" FROM upd), u."lastLearnDate") AS "lastLearnDate",
       EXISTS(SELECT 1 FROM upd) AS "awarded"
     FROM "users" u
     WHERE u."id" = $1
     LIMIT 1`,
    userId,
    todayStr
  );

  if (!rows || rows.length === 0) {
    return null;
  }

  const row = rows[0];

  // Under true simultaneous lock contention in PostgreSQL READ COMMITTED, the losing
  // request's outer SELECT sees its pre-commit statement snapshot (upd empty AND
  // lastLearnDate still old). Re-read once on that rare path so we never return stale state.
  if (!row.awarded && row.lastLearnDate !== todayStr) {
    const fresh = await prisma.user.findUnique({
      where: { id: userId },
      select: { learningScore: true, lastLearnDate: true },
    });
    if (!fresh) return null;
    return {
      isReadToday: Boolean(fresh.lastLearnDate === todayStr),
      learningScore: fresh.learningScore ?? 0,
      awarded: false,
      todayDate: todayStr,
    };
  }

  return {
    isReadToday: Boolean(row.lastLearnDate === todayStr || row.awarded),
    learningScore: Number(row.learningScore) || 0,
    awarded: Boolean(row.awarded),
    todayDate: todayStr,
  };
}
