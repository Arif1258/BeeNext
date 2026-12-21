import fs from "fs";
import path from "path";
import { createJuspaySrePdf } from "./lib/juspay16x9Renderer.mjs";
import { SDE_DOCS_1_TO_4 } from "./data/juspay_sde_1_to_4.mjs";
import { SDE_DOCS_5_TO_8 } from "./data/juspay_sde_5_to_8.mjs";

const ALL_DOCS = [...SDE_DOCS_1_TO_4, ...SDE_DOCS_5_TO_8];

async function main() {
  const rootDir = path.resolve(process.cwd(), "protected_notes");
  const juspayDir = path.resolve(rootDir, "juspay");
  fs.mkdirSync(juspayDir, { recursive: true });

  const summary = [];
  for (const cfg of ALL_DOCS) {
    const { bytes, pageCount, pageRefs } = await createJuspaySrePdf(cfg);
    fs.writeFileSync(path.resolve(rootDir, cfg.filename), bytes);
    fs.writeFileSync(path.resolve(juspayDir, cfg.filename), bytes);

    const reportedQs = cfg.sections
      .filter((s) => s.isActual)
      .flatMap((s) => s.blocks || [])
      .reduce((acc, b) => {
        if (b.type === "questions") return acc + b.items.length;
        if (b.type === "codingSpec") return acc + 1;
        return acc;
      }, 0);

    const practiceQs = cfg.sections
      .filter((s) => !s.isActual)
      .flatMap((s) => s.blocks || [])
      .reduce((acc, b) => {
        if (b.type === "questions") return acc + b.items.length;
        if (b.type === "codingSpec") return acc + 1;
        return acc;
      }, 0);

    summary.push({
      filename: cfg.filename,
      pages: pageCount,
      bytes: bytes.length,
      reportedQs,
      practiceQs,
      tocRefs: pageRefs,
    });
    console.log(
      `[OK] ${cfg.filename} -> ${pageCount} pages, ${(bytes.length / 1024).toFixed(1)} KB, reported=${reportedQs}, practice=${practiceQs}`
    );
  }

  // Uniqueness check across all 8 PDFs' practice text questions
  const seen = new Map();
  let dupes = 0;
  for (const cfg of ALL_DOCS) {
    for (const s of cfg.sections) {
      if (s.isActual) continue;
      for (const b of s.blocks || []) {
        if (b.type === "questions") {
          for (const q of b.items) {
            const k = q.text.trim().toLowerCase();
            if (seen.has(k)) {
              console.error(`DUP: "${q.text}" in ${cfg.filename} & ${seen.get(k)}`);
              dupes++;
            } else {
              seen.set(k, cfg.filename);
            }
          }
        }
      }
    }
  }
  console.log(`Uniqueness check: ${seen.size} distinct practice text Qs, ${dupes} duplicates.`);
  if (dupes > 0) process.exit(1);

  fs.writeFileSync("/tmp/juspay_sde_summary.json", JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error("Failed generating Juspay SDE PDFs:", err);
  process.exit(1);
});
