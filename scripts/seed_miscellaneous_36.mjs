import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { MISC_BATCH_1_EASY } from "./data/misc_batch1_12.mjs";
import { MISC_BATCH_2_MEDIUM } from "./data/misc_batch2_12.mjs";
import { MISC_BATCH_3_HARD } from "./data/misc_batch3_12.mjs";

const require = createRequire(import.meta.url);
for (const file of [".env", ".env.local"]) {
  if (fs.existsSync(file)) {
    for (const line of fs.readFileSync(file, "utf8").split("\n")) {
      const m = line.match(/^([^=]+)=(.*)$/);
      if (m && !process.env[m[1].trim()]) {
        process.env[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, "");
      }
    }
  }
}

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const ALL_NEW_PROBLEMS = [
  ...MISC_BATCH_1_EASY,
  ...MISC_BATCH_2_MEDIUM,
  ...MISC_BATCH_3_HARD,
];

function normTitle(s) {
  return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function extractLcSlug(u) {
  const m = String(u || "").match(/leetcode\.com\/problems\/([^/?#]+)/i);
  return m ? m[1].toLowerCase() : "";
}

async function main() {
  if (ALL_NEW_PROBLEMS.length !== 36) {
    throw new Error(`Expected 36 new problems, got ${ALL_NEW_PROBLEMS.length}`);
  }

  // 1. Validate internal uniqueness
  const seenSlugs = new Set();
  const seenTitles = new Set();
  const seenLcIds = new Set();
  for (const p of ALL_NEW_PROBLEMS) {
    if (seenSlugs.has(p.slug)) throw new Error(`Duplicate new slug: ${p.slug}`);
    if (seenTitles.has(normTitle(p.title))) throw new Error(`Duplicate new title: ${p.title}`);
    if (seenLcIds.has(p.leetcodeId)) throw new Error(`Duplicate new LC ID: ${p.leetcodeId}`);
    if (p.testCases.length !== 6) throw new Error(`Problem ${p.slug} has ${p.testCases.length} test cases (expected 6)`);
    seenSlugs.add(p.slug);
    seenTitles.add(normTitle(p.title));
    seenLcIds.add(p.leetcodeId);
  }

  // 2. Verify zero overlap against non-miscellaneous existing problems
  const existingOutsideMisc = await prisma.problem.findMany({
    where: { category: { slug: { not: "miscellaneous" } } },
    select: { title: true, slug: true, leetcodeUrl: true },
  });
  const exSlugs = new Set(existingOutsideMisc.map((x) => x.slug.toLowerCase()));
  const exTitles = new Set(existingOutsideMisc.map((x) => normTitle(x.title)));
  const exLc = new Set(existingOutsideMisc.map((x) => extractLcSlug(x.leetcodeUrl)).filter(Boolean));

  for (const p of ALL_NEW_PROBLEMS) {
    if (exSlugs.has(p.slug.toLowerCase())) throw new Error(`Slug collision with existing problem: ${p.slug}`);
    if (exTitles.has(normTitle(p.title))) throw new Error(`Title collision with existing problem: ${p.title}`);
    if (exLc.has(extractLcSlug(p.leetcodeUrl))) throw new Error(`LeetCode URL collision with existing problem: ${p.leetcodeUrl}`);
  }
  console.log(`Zero collisions against ${existingOutsideMisc.length} existing non-Miscellaneous problems.`);

  // 3. Upsert Miscellaneous category (order: 21)
  const miscCategory = await prisma.category.upsert({
    where: { slug: "miscellaneous" },
    update: {
      title: "Miscellaneous",
      description:
        "36 curated high-frequency LeetCode interview problems beyond Striver's A2Z DSA Sheet, balanced across Easy, Medium, and Hard difficulties.",
      order: 21,
      isFree: true,
      price: 0,
      isPublished: true,
    },
    create: {
      title: "Miscellaneous",
      slug: "miscellaneous",
      description:
        "36 curated high-frequency LeetCode interview problems beyond Striver's A2Z DSA Sheet, balanced across Easy, Medium, and Hard difficulties.",
      order: 21,
      isFree: true,
      price: 0,
      isPublished: true,
    },
  });
  console.log(`Upserted category: ${miscCategory.title} (id=${miscCategory.id}, order=${miscCategory.order})`);

  // 4. Batched idempotent upsert for all 36 problems, ProblemCodes, and exact 6 active TestCases each
  const allSlugs = ALL_NEW_PROBLEMS.map((p) => p.slug);

  // 4a. Problems: create missing in 1 query, then update only rows that differ
  await prisma.problem.createMany({
    data: ALL_NEW_PROBLEMS.map((p, i) => ({
      title: p.title,
      slug: p.slug,
      difficulty: p.difficulty,
      description: p.description,
      inputFormat: p.inputFormat,
      outputFormat: p.outputFormat,
      constraints: p.constraints,
      examples: p.examples,
      leetcodeUrl: p.leetcodeUrl,
      isFree: true,
      price: 0,
      order: i + 1,
      isPublished: true,
      categoryId: miscCategory.id,
    })),
    skipDuplicates: true,
  });

  const dbProblems = await prisma.problem.findMany({
    where: { slug: { in: allSlugs } },
    select: {
      id: true,
      slug: true,
      title: true,
      difficulty: true,
      description: true,
      inputFormat: true,
      outputFormat: true,
      constraints: true,
      examples: true,
      leetcodeUrl: true,
      isFree: true,
      price: true,
      order: true,
      isPublished: true,
      categoryId: true,
    },
  });
  const probBySlug = new Map(dbProblems.map((x) => [x.slug, x]));

  const probUpdates = [];
  for (let i = 0; i < ALL_NEW_PROBLEMS.length; i++) {
    const p = ALL_NEW_PROBLEMS[i];
    const existing = probBySlug.get(p.slug);
    if (!existing) throw new Error(`Missing problem after createMany: ${p.slug}`);
    const order = i + 1;
    const needsUpdate =
      existing.title !== p.title ||
      existing.difficulty !== p.difficulty ||
      existing.description !== p.description ||
      existing.inputFormat !== p.inputFormat ||
      existing.outputFormat !== p.outputFormat ||
      existing.constraints !== p.constraints ||
      JSON.stringify(existing.examples) !== JSON.stringify(p.examples) ||
      existing.leetcodeUrl !== p.leetcodeUrl ||
      existing.isFree !== true ||
      existing.price !== 0 ||
      existing.order !== order ||
      existing.isPublished !== true ||
      existing.categoryId !== miscCategory.id;
    if (needsUpdate) {
      probUpdates.push(
        prisma.problem.update({
          where: { id: existing.id },
          data: {
            title: p.title,
            difficulty: p.difficulty,
            description: p.description,
            inputFormat: p.inputFormat,
            outputFormat: p.outputFormat,
            constraints: p.constraints,
            examples: p.examples,
            leetcodeUrl: p.leetcodeUrl,
            isFree: true,
            price: 0,
            order,
            isPublished: true,
            categoryId: miscCategory.id,
          },
        })
      );
    }
  }
  if (probUpdates.length > 0) await Promise.all(probUpdates);
  console.log(`Problems synced: ${dbProblems.length} (${probUpdates.length} updated)`);

  const probIds = dbProblems.map((x) => x.id);

  // 4b. ProblemCodes: batch fetch existing, insert missing, update changed
  const existingCodes = await prisma.problemCode.findMany({
    where: { problemId: { in: probIds } },
    select: { id: true, problemId: true, approachType: true, title: true, explanation: true, javaCode: true, timeComplexity: true, spaceComplexity: true },
  });
  const codeMap = new Map(existingCodes.map((c) => [`${c.problemId}:${c.approachType}`, c]));
  const codesToCreate = [];
  const codeUpdates = [];

  for (const p of ALL_NEW_PROBLEMS) {
    const pid = probBySlug.get(p.slug).id;
    for (const [approachType, title, sol] of [
      ["BRUTE_FORCE", "Brute Force Solution", p.bruteForce],
      ["OPTIMAL", "Optimal Solution", p.optimal],
    ]) {
      const existing = codeMap.get(`${pid}:${approachType}`);
      if (!existing) {
        codesToCreate.push({
          problemId: pid,
          approachType,
          title,
          explanation: sol.explanation,
          javaCode: sol.javaCode,
          timeComplexity: sol.timeComplexity,
          spaceComplexity: sol.spaceComplexity,
        });
      } else if (
        existing.title !== title ||
        existing.explanation !== sol.explanation ||
        existing.javaCode !== sol.javaCode ||
        existing.timeComplexity !== sol.timeComplexity ||
        existing.spaceComplexity !== sol.spaceComplexity
      ) {
        codeUpdates.push(
          prisma.problemCode.update({
            where: { id: existing.id },
            data: {
              title,
              explanation: sol.explanation,
              javaCode: sol.javaCode,
              timeComplexity: sol.timeComplexity,
              spaceComplexity: sol.spaceComplexity,
            },
          })
        );
      }
    }
  }
  if (codesToCreate.length > 0) await prisma.problemCode.createMany({ data: codesToCreate, skipDuplicates: true });
  if (codeUpdates.length > 0) await Promise.all(codeUpdates);
  console.log(`ProblemCodes synced: created=${codesToCreate.length}, updated=${codeUpdates.length}`);

  // 4c. TestCases: batch fetch existing, insert missing, update changed, prune order > 6
  const existingTCs = await prisma.testCase.findMany({
    where: { problemId: { in: probIds } },
    select: { id: true, problemId: true, order: true, input: true, expectedOutput: true, isSample: true, isActive: true },
  });
  const tcMap = new Map(existingTCs.map((t) => [`${t.problemId}:${t.order}`, t]));
  const tcsToCreate = [];
  const tcUpdates = [];
  const tcIdsToDelete = [];

  for (const t of existingTCs) {
    if (t.order < 1 || t.order > 6) tcIdsToDelete.push(t.id);
  }
  for (const p of ALL_NEW_PROBLEMS) {
    const pid = probBySlug.get(p.slug).id;
    for (const tc of p.testCases) {
      const existing = tcMap.get(`${pid}:${tc.order}`);
      if (!existing) {
        tcsToCreate.push({
          problemId: pid,
          order: tc.order,
          input: tc.input,
          expectedOutput: tc.expectedOutput,
          isSample: Boolean(tc.isSample),
          isActive: true,
        });
      } else if (
        existing.input !== tc.input ||
        existing.expectedOutput !== tc.expectedOutput ||
        existing.isSample !== Boolean(tc.isSample) ||
        existing.isActive !== true
      ) {
        tcUpdates.push(
          prisma.testCase.update({
            where: { id: existing.id },
            data: {
              input: tc.input,
              expectedOutput: tc.expectedOutput,
              isSample: Boolean(tc.isSample),
              isActive: true,
            },
          })
        );
      }
    }
  }
  if (tcsToCreate.length > 0) await prisma.testCase.createMany({ data: tcsToCreate });
  if (tcUpdates.length > 0) await Promise.all(tcUpdates);
  if (tcIdsToDelete.length > 0) await prisma.testCase.deleteMany({ where: { id: { in: tcIdsToDelete } } });
  console.log(`TestCases synced: created=${tcsToCreate.length}, updated=${tcUpdates.length}, pruned=${tcIdsToDelete.length}`);

  // 5. Update src/data/problem_templates_registry.json idempotently
  const regPath = path.resolve(process.cwd(), "src/data/problem_templates_registry.json");
  const reg = JSON.parse(fs.readFileSync(regPath, "utf8"));
  for (const p of ALL_NEW_PROBLEMS) {
    reg[p.slug] = {
      title: p.title,
      slug: p.slug,
      isConceptual: false,
      methodName: p.methodName,
      returnType: p.returnType,
      params: p.params,
      templates: p.templates,
    };
  }
  fs.writeFileSync(regPath, JSON.stringify(reg, null, 2));
  console.log(`Updated problem_templates_registry.json -> total entries: ${Object.keys(reg).length}`);

  // 6. Final DB verification
  const [totalPublished, totalAll, miscCount, miscTCCount, pubByDiff] = await Promise.all([
    prisma.problem.count({ where: { isPublished: true } }),
    prisma.problem.count(),
    prisma.problem.count({ where: { categoryId: miscCategory.id, isPublished: true } }),
    prisma.testCase.count({ where: { isActive: true, problem: { categoryId: miscCategory.id } } }),
    prisma.problem.groupBy({ by: ["difficulty"], where: { isPublished: true }, _count: true }),
  ]);

  console.log("=== FINAL DB COUNTS ===");
  console.log("Published problems:", totalPublished, "(expected 500)");
  console.log("Total DB problem rows (incl. 31 unpublished conceptual):", totalAll, "(expected 531)");
  console.log("Miscellaneous problems:", miscCount, "(expected 36)");
  console.log("Miscellaneous active test cases:", miscTCCount, "(expected 216)");
  console.log("Published by difficulty:", pubByDiff);

  if (totalPublished !== 500 || miscCount !== 36 || miscTCCount !== 216) {
    throw new Error("DB verification count mismatch!");
  }
}

main()
  .catch((e) => {
    console.error("SEED FAILED:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
