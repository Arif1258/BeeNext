import React from "react";
import type { Metadata } from "next";
import { getDailyLearningForUser } from "@/lib/dailyLearning";
import DailyLearningClient from "@/components/DailyLearningClient";

export const metadata: Metadata = {
  title: "Daily Learning | BEENEXT>",
  description:
    "Strengthen your core CS and full-stack interview fundamentals with one focused theoretical concept every day on BEENEXT>.",
};

// Public daily question is cached via ISR for instant route prefetch & navigation;
// personalized Learning Score and read status hydrate asynchronously in DailyLearningClient.
export const revalidate = 60;

export default async function LearnPage() {
  const initialData = await getDailyLearningForUser(null);

  return <DailyLearningClient initialData={initialData} />;
}
