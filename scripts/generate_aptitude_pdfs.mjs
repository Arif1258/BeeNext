import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { renderAptitudePdf } from "./lib/aptitude16x9Renderer.mjs";

const ROOT = "/Users/skarifahmed/Documents/Files/codes/beenext";

const SECTIONS = {
  quant: {
    dataDir: path.join(ROOT, "scripts/data/quant"),
    outDir: path.join(ROOT, "protected_notes/quantitative-aptitude"),
    sectionLabel: "Quantitative Aptitude",
    r2Prefix: "quantitative-aptitude",
    allowDateWords: true, // SI/CI, DI, and Ages problems may mention months/years mathematically
  },
  reasoning: {
    dataDir: path.join(ROOT, "scripts/data/reasoning"),
    outDir: path.join(ROOT, "protected_notes/logical-reasoning"),
    sectionLabel: "Logical Reasoning",
    r2Prefix: "logical-reasoning",
    allowDateWords: true, // Calendars/Clocks/Puzzles may use months/days/years mathematically
  },
  verbal: {
    dataDir: path.join(ROOT, "scripts/data/verbal"),
    outDir: path.join(ROOT, "protected_notes/verbal-ability"),
    sectionLabel: "Verbal Ability",
    r2Prefix: "verbal-ability",
    allowDateWords: true, // Grammar/RC/Tenses sentences may naturally contain months/days
  },
};

const FORBIDDEN_PATTERNS = [
  { name: "BRAND_STRIVER", re: /\bstriver\b/i },
  { name: "BRAND_TUF", re: /\btake\s*u\s*forward\b|\btuf\b/i },
  { name: "URL", re: /https?:\/\/|www\./i },
  { name: "CITATION", re: /\b(references?|bibliography|source\s*:|cited from|copied from|adapted from|previous[- ]year\s+(?:tcs|infosys|wipro|amazon|accenture|cognizant|capgemini|deloitte|zoho)\s+question)\b/i },
  { name: "COMPETITOR", re: /\b(geeksforgeeks|gfg|indiabix|rs\s*aggarwal|prepinsta|testbook|javatpoint|faceprep|hitbullseye|byjus|unacademy|leetcode)\b/i },
];

// Decorative metadata date check (e.g., "Published: ...", "Updated ...")
const METADATA_DATE_RE = /\b(published|updated|prepared|created|version|edition|copyright|printed)\b.{0,20}\b(20\d{2}|19\d{2}|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\b/i;

function scanStrings(val, out = []) {
  if (typeof val === "string") out.push(val);
  else if (Array.isArray(val)) val.forEach((v) => scanStrings(v, out));
  else if (val && typeof val === "object") Object.values(val).forEach((v) => scanStrings(v, out));
  return out;
}

function checkPolicy(cfg) {
  const strings = scanStrings(cfg);
  const violations = [];
  for (const s of strings) {
    for (const p of FORBIDDEN_PATTERNS) {
      const m = s.match(p.re);
      if (m) violations.push({ rule: p.name, snippet: s.slice(Math.max(0, m.index - 20), m.index + 50) });
    }
    const md = s.match(METADATA_DATE_RE);
    if (md) violations.push({ rule: "META_DATE", snippet: s.slice(Math.max(0, md.index - 10), md.index + 50) });
  }
  return violations;
}

function checkQuestions(cfg) {
  const issues = [];
  const pqs = cfg.practiceQuestions || [];
  if (pqs.length < 20) issues.push(`Only ${pqs.length} questions (need >= 20)`);
  const stems = new Set();
  pqs.forEach((q, idx) => {
    const key = String(q.q || "").trim().toLowerCase();
    if (stems.has(key)) issues.push(`Q${idx + 1}: duplicate stem`);
    stems.add(key);
    const optSet = new Set((q.options || []).map((o) => String(o).trim().toLowerCase()));
    if (optSet.size !== 4) issues.push(`Q${idx + 1}: options are not 4 distinct choices`);
    if (!["A", "B", "C", "D"].includes(q.ans)) issues.push(`Q${idx + 1}: invalid ans '${q.ans}'`);
    if (!q.sol || String(q.sol).trim().length < 15) issues.push(`Q${idx + 1}: solution too short`);
  });
  return issues;
}

const args = process.argv.slice(2);
const sectionArg = args.find((a) => a.startsWith("--section="))?.split("=")[1] || "all";
const onlyArg = args.find((a) => a.startsWith("--only="))?.split("=")[1] || null;
const summaryOut = args.find((a) => a.startsWith("--summary="))?.split("=")[1] || null;

const targetKeys = sectionArg === "all" ? Object.keys(SECTIONS) : [sectionArg];
for (const k of targetKeys) {
  if (!SECTIONS[k]) throw new Error(`Unknown section: ${k}`);
}

const allResults = [];
let totalViolations = 0;
let totalMissingToc = 0;
let totalSparse = 0;
let totalQuestionIssues = 0;

for (const key of targetKeys) {
  const sec = SECTIONS[key];
  if (!fs.existsSync(sec.dataDir)) {
    console.log(`[SKIP] Missing data dir: ${sec.dataDir}`);
    continue;
  }
  fs.mkdirSync(sec.outDir, { recursive: true });
  const files = fs.readdirSync(sec.dataDir).filter((f) => f.endsWith(".mjs")).sort();
  let modules = [];
  for (const file of files) {
    const mod = await import(pathToFileURL(path.join(sec.dataDir, file)).href);
    const items = mod.default || mod.PDFS || mod.MODULES || [];
    if (typeof mod.verify === "function") {
      await mod.verify();
    }
    modules.push(...items);
  }

  if (onlyArg) {
    modules = modules.filter((m) => m.filename.includes(onlyArg) || m.title.toLowerCase().includes(onlyArg.toLowerCase()));
  }

  for (const cfg of modules) {
    cfg.sectionLabel = sec.sectionLabel;
    if (typeof cfg.verify === "function") {
      await cfg.verify();
    }
    const pv = checkPolicy(cfg);
    if (pv.length) {
      totalViolations += pv.length;
      console.error(`[POLICY FAIL] ${cfg.filename}:`, pv.slice(0, 5));
    }
    const qi = checkQuestions(cfg);
    if (qi.length) {
      totalQuestionIssues += qi.length;
      console.error(`[QUESTION FAIL] ${cfg.filename}:`, qi.slice(0, 5));
    }

    const res = await renderAptitudePdf(cfg);
    if (res.missingToc.length) {
      totalMissingToc += res.missingToc.length;
      console.warn(`[TOC MISS] ${cfg.filename}:`, res.missingToc);
    }
    if (res.sparsePages.length) {
      totalSparse += res.sparsePages.length;
      console.warn(`[SPARSE] ${cfg.filename}:`, res.sparsePages);
    }

    const outPath = path.join(sec.outDir, cfg.filename);
    fs.writeFileSync(outPath, res.bytes);
    const kb = Number((res.bytes.length / 1024).toFixed(1));
    console.log(`[OK] [${key}] ${cfg.filename} -> ${res.pageCount}p | ${res.questionCount}Q | ${kb} KB`);
    allResults.push({
      section: key,
      sectionLabel: sec.sectionLabel,
      r2Key: `${sec.r2Prefix}/${cfg.filename}`,
      filename: cfg.filename,
      folderLabel: cfg.folderLabel || cfg.title,
      title: cfg.title,
      pages: res.pageCount,
      questions: res.questionCount,
      bytes: res.bytes.length,
      kb,
      sparsePages: res.sparsePages,
      missingToc: res.missingToc,
      policyViolations: pv.length,
      questionIssues: qi.length,
    });
  }
}

const totalPages = allResults.reduce((s, r) => s + r.pages, 0);
const totalQs = allResults.reduce((s, r) => s + r.questions, 0);
const totalKB = (allResults.reduce((s, r) => s + r.bytes, 0) / 1024).toFixed(1);
console.log(`\nSUMMARY: ${allResults.length} PDFs | ${totalPages} pages | ${totalQs} MCQs | ${totalKB} KB | policyViolations=${totalViolations} | questionIssues=${totalQuestionIssues} | missingToc=${totalMissingToc} | sparsePages=${totalSparse}`);

if (summaryOut) {
  fs.writeFileSync(summaryOut, JSON.stringify(allResults, null, 2));
}

if (totalViolations > 0 || totalQuestionIssues > 0 || totalMissingToc > 0) {
  process.exitCode = 1;
}
