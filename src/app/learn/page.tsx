import React from "react";
import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import { getDailyLearningForUser } from "@/lib/dailyLearning";
import DailyLearningClient from "@/components/DailyLearningClient";

export const metadata: Metadata = {
  title: "Daily Learning | BeeNext",
  description:
    "Strengthen your core CS and full-stack interview fundamentals with one focused theoretical concept every day on BeeNext.",
};

export const dynamic = "force-dynamic";

export default async function LearnPage() {
  const user = await getCurrentUser();
  const initialData = await getDailyLearningForUser(user?.id);

  return <DailyLearningClient initialData={initialData} />;
}
