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

/**
 * Deterministically selects today's theoretical question in Asia/Kolkata (IST).
 * - Identical question for all students on any given IST date.
 * - Switches automatically at midnight IST.
 * - Exhausts every question in the static bank before repeating, with balanced subject rotation.
 */
export function getDailyLearningQuestion(dateStr?: string): DailyLearningQuestion {
  const todayStr = dateStr || getTodayISTDateString();
  const [year, month, day] = todayStr.split("-").map(Number);
  const dayNumber = Math.floor(Date.UTC(year, month - 1, day) / 86_400_000) - CYCLE_ANCHOR_DAY;
  const bankSize = DAILY_LEARNING_BANK.length;
  const cycleIndex = Math.floor(dayNumber / bankSize);
  const posInCycle = ((dayNumber % bankSize) + bankSize) % bankSize;

  const deck = buildBalancedCycleDeck(cycleIndex);
  return deck[posInCycle];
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
 * if the student has not already marked today's question as read.
 * Prevents duplicate increments on rapid repeated clicks or concurrent requests.
 */
export async function markDailyLearningAsRead(userId: string): Promise<{
  isReadToday: boolean;
  learningScore: number;
  awarded: boolean;
  todayDate: string;
}> {
  const todayStr = getTodayISTDateString();

  const updated = await prisma.user.updateMany({
    where: {
      id: userId,
      OR: [
        { lastLearnDate: null },
        { lastLearnDate: { not: todayStr } },
      ],
    },
    data: {
      learningScore: { increment: 1 },
      lastLearnDate: todayStr,
    },
  });

  const userRecord = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      learningScore: true,
      lastLearnDate: true,
    },
  });

  return {
    isReadToday: Boolean(userRecord?.lastLearnDate === todayStr || updated.count > 0),
    learningScore: userRecord?.learningScore ?? 0,
    awarded: updated.count > 0,
    todayDate: todayStr,
  };
}
