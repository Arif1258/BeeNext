import { TOPIC_SUBTOPICS_MAP, SubtopicDefinition } from "@/data/dsaSubtopics";

export interface SubtopicGroup<T extends { slug: string }> {
  key: string;
  slug: string;
  title: string;
  problems: T[];
}

/**
 * Groups a category's problems into Striver A2Z-ordered subtopics while preserving
 * every published problem exactly once (with a fallback group for any unmapped slug).
 */
export function groupProblemsIntoSubtopics<T extends { slug: string }>(
  categorySlug: string,
  problems: T[]
): SubtopicGroup<T>[] {
  if (!problems || problems.length === 0) return [];

  const definitions: SubtopicDefinition[] | undefined =
    TOPIC_SUBTOPICS_MAP[categorySlug];

  if (!definitions || definitions.length === 0) {
    return [
      {
        key: `${categorySlug}::all`,
        slug: "all",
        title: "Problems",
        problems,
      },
    ];
  }

  const bySlug = new Map<string, T>();
  for (const problem of problems) {
    bySlug.set(problem.slug, problem);
  }

  const usedSlugs = new Set<string>();
  const groups: SubtopicGroup<T>[] = [];

  for (const def of definitions) {
    const matched: T[] = [];
    for (const slug of def.problemSlugs) {
      if (usedSlugs.has(slug)) continue;
      const prob = bySlug.get(slug);
      if (prob) {
        matched.push(prob);
        usedSlugs.add(slug);
      }
    }

    if (matched.length > 0) {
      groups.push({
        key: `${categorySlug}::${def.slug}`,
        slug: def.slug,
        title: def.title,
        problems: matched,
      });
    }
  }

  const remaining = problems.filter((p) => !usedSlugs.has(p.slug));
  if (remaining.length > 0) {
    groups.push({
      key: `${categorySlug}::additional`,
      slug: "additional",
      title: "Additional Problems",
      problems: remaining,
    });
  }

  return groups;
}
