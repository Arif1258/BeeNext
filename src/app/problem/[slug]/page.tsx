import React from "react";
import { notFound } from "next/navigation";
import { getProblemWithAccess } from "@/lib/problem";
import ProblemDetailClient from "@/components/ProblemDetailClient";

export const revalidate = 300;

export async function generateStaticParams() {
  return [];
}

interface ProblemPageProps {
  params: {
    slug: string;
  };
}

export default async function ProblemPage({ params }: ProblemPageProps) {
  const result = await getProblemWithAccess(params.slug);

  if (!result) {
    notFound();
  }

  return (
    <ProblemDetailClient
      initialProblem={result.problem}
      initialAccess={result.access}
      initialTab="BRUTE_FORCE"
    />
  );
}
