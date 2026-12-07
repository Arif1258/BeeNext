import React from "react";
import type { Metadata } from "next";
import { getTokenSession } from "@/lib/auth";
import { getDailyLearningForUser } from "@/lib/dailyLearning";
import DailyLearningClient from "@/components/DailyLearningClient";

export const metadata: Metadata = {
  title: "Daily Learning | BeeNext",
  description:
    "Strengthen your core CS and full-stack interview fundamentals with one focused theoretical concept every day on BeeNext.",
};

export const dynamic = "force-dynamic";

export default async function LearnPage() {
  const session = getTokenSession();
  const initialData = await getDailyLearningForUser(session?.id);

  return <DailyLearningClient initialData={initialData} />;
}
