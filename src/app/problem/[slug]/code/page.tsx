import React from "react";
import { notFound, redirect } from "next/navigation";
import { getProblemForCodePage } from "@/lib/problem";
import ProblemCodeClient from "@/components/ProblemCodeClient";
import { isProblemConceptual, getProblemStarterTemplates } from "@/lib/problemTemplates";
import type { Metadata } from "next";

export const revalidate = 300;

export async function generateStaticParams() {
  return [];
}

interface ProblemCodePageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({
  params,
}: ProblemCodePageProps): Promise<Metadata> {
  const problem = await getProblemForCodePage(params.slug);
  if (!problem) {
    return { title: "Coding Playground - BEENEXT>" };
  }
  return {
    title: `Solve ${problem.title} - BEENEXT> Coding Playground`,
    description: `Write, execute, and submit code for ${problem.title} in Java, C++, Python, and JavaScript.`,
  };
}

export default async function ProblemCodePage({ params }: ProblemCodePageProps) {
  if (isProblemConceptual(params.slug)) {
    redirect(`/problem/${params.slug}`);
  }

  const problem = await getProblemForCodePage(params.slug);

  if (!problem) {
    notFound();
  }

  const starterEntry = getProblemStarterTemplates(params.slug);

  return (
    <ProblemCodeClient
      problem={problem}
      initialTemplates={starterEntry?.templates}
    />
  );
}
