import React from "react";
import { notFound } from "next/navigation";
import SqlPlaygroundClient from "@/components/SqlPlaygroundClient";
import {
  SQL_PRACTICE_PROBLEMS,
  getSqlProblemBySlug,
} from "@/data/sqlPracticeProblems";

export function generateStaticParams() {
  return SQL_PRACTICE_PROBLEMS.map((p) => ({ slug: p.slug }));
}

export default function SqlProblemPage({
  params,
}: {
  params: { slug: string };
}) {
  const problem = getSqlProblemBySlug(params.slug);
  if (!problem) notFound();

  const idx = SQL_PRACTICE_PROBLEMS.findIndex((p) => p.slug === problem.slug);
  const prevSlug = idx > 0 ? SQL_PRACTICE_PROBLEMS[idx - 1].slug : null;
  const nextSlug =
    idx < SQL_PRACTICE_PROBLEMS.length - 1
      ? SQL_PRACTICE_PROBLEMS[idx + 1].slug
      : null;

  return (
    <SqlPlaygroundClient
      problem={problem}
      prevSlug={prevSlug}
      nextSlug={nextSlug}
    />
  );
}
