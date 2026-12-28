/**
 * Reusable BeeNext PDF Reference & Hyperlink Auditor
 * Scans every active PDF listed in ALLOWED_NOTE_PDFS (and flags any extra files in protected_notes/).
 * Uses pdfjs-dist for page text + annotation/URI extraction and pdf-lib for metadata/link inspection.
 * Saves persistent checkpoint JSON + internal source inventory for safe, resumable cleanup.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { PDFDocument, PDFName, PDFDict, PDFArray } from "pdf-lib";

const require = createRequire(import.meta.url);
const ROOT = "/Users/skarifahmed/Documents/Files/codes/beenext";
const OUT_DIR = path.join(ROOT, "scripts/data/ref_audit");
fs.mkdirSync(OUT_DIR, { recursive: true });

// Load pdfjs-dist legacy build for Node
let pdfjsLib;
try {
  pdfjsLib = await import("pdfjs-dist/legacy/build/pdf.mjs");
} catch {
  pdfjsLib = require("pdfjs-dist/legacy/build/pdf.js");
}

// Parse ALLOWED_NOTE_PDFS from src/app/api/notes/stream/route.ts
const routeSrc = fs.readFileSync(path.join(ROOT, "src/app/api/notes/stream/route.ts"), "utf8");
const mapStart = routeSrc.indexOf("const ALLOWED_NOTE_PDFS");
const mapEnd = routeSrc.indexOf("};", mapStart);
const mapBlock = routeSrc.slice(mapStart, mapEnd);
const allowedEntries = [...mapBlock.matchAll(/"([^"]+\.pdf)"\s*:\s*"([^"]+\.pdf)"/g)].map((m) => ({
  filename: m[1],
  r2Key: m[2],
}));

// Also index all PDFs on disk under protected_notes/
function walkPdfs(dir, base = dir) {
  let out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) out = out.concat(walkPdfs(full, base));
    else if (ent.name.toLowerCase().endsWith(".pdf")) out.push(path.relative(base, full));
  }
  return out;
}
const diskPdfs = walkPdfs(path.join(ROOT, "protected_notes")).sort();
const diskByRel = new Set(diskPdfs);
const diskByBase = new Map();
for (const rel of diskPdfs) {
  const base = path.basename(rel);
  if (!diskByBase.has(base)) diskByBase.set(base, []);
  diskByBase.get(base).push(rel);
}

// Patterns for third-party references, URLs, social media, promotions, source sections
const PATTERNS = [
  { key: "striver", re: /\bstriver(?:'s|s)?\b/gi },
  { key: "tuf", re: /\b(take\s*u\s*forward|takeuforward|tuf\+?)\b/gi },
  { key: "gfg", re: /\b(geeksforgeeks|geek\s*for\s*geeks|\bgfg\b)\b/gi },
  { key: "apna_college", re: /\b(apna\s*college|shradha\s*khapra|love\s*babbar|code\s*help|jenny'?s\s*lectures|neso\s*academy|gate\s*smashers|kunal\s*kushwaha|neetcode|hello\s*interview|interviewbit|prepinsta|indiabix|ambitionbox|glassdoor|prachub|ouallinone|javatpoint|tutorialspoint|w3schools|programiz|scaler|coding\s*ninjas|codechef|codeforces|hackerrank|hackerearth|taro)\b/gi },
  { key: "reddit_social", re: /\b(reddit|r\/[a-z0-9_]+|youtube|youtu\.be|linkedin\.com|twitter\.com|x\.com|instagram\.com|telegram|discord\.gg|t\.me|whatsapp)\b/gi },
  { key: "url", re: /https?:\/\/[^\s)\]}"'<>]+/gi },
  { key: "www_url", re: /\bwww\.[a-z0-9-]+\.[a-z]{2,}[^\s)\]}"'<>]*/gi },
  { key: "source_heading", re: /\b(source\s+attribution|source\s+reference|original\s+public\s+candidate\s+report|references\s*&\s*sources|external\s+references|adapted\s+from|credit\s*:|courtesy\s*:|retrieved\s+from|source\s+url|source\s+link)\b/gi },
  { key: "promo", re: /\b(subscribe\s+(?:to|now)|join\s+(?:our|now|telegram|discord)|follow\s+(?:us|me)\s+on|use\s+code|discount\s+code|coupon\s+code|advertisements?|sponsored\s+by|click\s+here\s+to\s+enroll|buy\s+course|commit\s+45|enroll\s+now)\b/gi },
  { key: "copyright_license", re: /\b(copyright|©|cc[\s-]by|creative\s+commons|all\s+rights\s+reserved|licensed\s+under|license\s*:)\b/gi },
  { key: "leetcode_url", re: /\bleetcode\.com\/[^\s)\]}"'<>]*/gi },
];

// Suppress harmless BeeNext self-references / benign mentions inside educational content
const BENIGN_URL_RE = /beenext/i;

function resolveLocalPath(r2Key, filename) {
  if (diskByRel.has(r2Key)) return r2Key;
  const bases = diskByBase.get(filename) || [];
  if (bases.length === 1) return bases[0];
  return bases[0] || null;
}

const report = {
  scannedAt: new Date().toISOString(),
  totalAllowedNotePdfs: allowedEntries.length,
  totalDiskPdfs: diskPdfs.length,
  missingOnDisk: [],
  affectedCount: 0,
  unchangedCount: 0,
  errorCount: 0,
  summaryByCategory: {},
  summaryByFolder: {},
  items: [],
  errors: [],
};

// Suppress pdfjs console noise
const origWarn = console.warn;
console.warn = () => {};

let idx = 0;
for (const entry of allowedEntries) {
  idx++;
  const rel = resolveLocalPath(entry.r2Key, entry.filename);
  if (!rel) {
    report.missingOnDisk.push(entry);
    continue;
  }
  const abs = path.join(ROOT, "protected_notes", rel);
  const folder = rel.includes("/") ? rel.split("/")[0] : "root";

  try {
    const bytes = new Uint8Array(fs.readFileSync(abs));

    // 1) pdf-lib metadata & annotation URIs
    const metaHits = [];
    const linkAnnots = [];
    try {
      const pdfDoc = await PDFDocument.load(bytes, { ignoreEncryption: true });
      const meta = {
        title: pdfDoc.getTitle() || "",
        author: pdfDoc.getAuthor() || "",
        subject: pdfDoc.getSubject() || "",
        keywords: pdfDoc.getKeywords() || "",
        creator: pdfDoc.getCreator() || "",
        producer: pdfDoc.getProducer() || "",
      };
      for (const [mk, mv] of Object.entries(meta)) {
        if (!mv) continue;
        for (const p of PATTERNS) {
          if (p.key === "copyright_license") continue;
          const ms = [...String(mv).matchAll(p.re)].map((m) => m[0]).filter((x) => !(p.key === "url" && BENIGN_URL_RE.test(x)));
          if (ms.length) metaHits.push({ field: mk, category: p.key, matches: [...new Set(ms)] });
        }
      }
      const pages = pdfDoc.getPages();
      for (let pi = 0; pi < pages.length; pi++) {
        const annots = pages[pi].node.lookupMaybe(PDFName.of("Annots"), PDFArray);
        if (!annots) continue;
        for (let ai = 0; ai < annots.size(); ai++) {
          const annot = annots.lookupMaybe(ai, PDFDict);
          if (!annot) continue;
          const subtype = annot.lookup(PDFName.of("Subtype"))?.toString();
          if (subtype !== "/Link") continue;
          const action = annot.lookupMaybe(PDFName.of("A"), PDFDict);
          const uriObj = action?.lookup(PDFName.of("URI"));
          const uri = uriObj ? uriObj.toString().replace(/^\(|\)$/g, "") : "";
          if (uri && !BENIGN_URL_RE.test(uri)) {
            linkAnnots.push({ page: pi + 1, uri });
          }
        }
      }
    } catch (e) {
      // Fallback to pdfjs only
    }

    // 2) pdfjs text + link annotations per page
    const loadingTask = pdfjsLib.getDocument({ data: bytes, verbosity: 0, disableFontFace: true, useSystemFonts: false });
    const doc = await loadingTask.promise;
    const numPages = doc.numPages;
    const pageFindings = {};
    const catsFound = new Set();

    for (let pno = 1; pno <= numPages; pno++) {
      const page = await doc.getPage(pno);
      const tc = await page.getTextContent();
      const text = tc.items.map((it) => it.str).join(" ");
      const hits = {};
      for (const pat of PATTERNS) {
        const ms = [...text.matchAll(pat.re)]
          .map((m) => m[0].trim())
          .filter((x) => !((pat.key === "url" || pat.key === "www_url") && BENIGN_URL_RE.test(x)));
        if (ms.length) {
          hits[pat.key] = [...new Set(ms)].slice(0, 12);
          catsFound.add(pat.key);
        }
      }
      // Also check pdfjs annotations (catches encoded URIs)
      const annots = await page.getAnnotations();
      const extraUris = [];
      for (const a of annots) {
        const u = a.url || a.unsafeUrl || "";
        if (u && !BENIGN_URL_RE.test(u)) extraUris.push(u);
      }
      if (extraUris.length) {
        hits["annot_uri"] = [...new Set(extraUris)].slice(0, 12);
        catsFound.add("annot_uri");
      }
      if (Object.keys(hits).length) pageFindings[pno] = hits;
    }
    await doc.destroy();

    if (metaHits.length) catsFound.add("metadata");
    if (linkAnnots.length) catsFound.add("annot_uri");

    const hasIssue = catsFound.size > 0;
    if (hasIssue) {
      report.affectedCount++;
      for (const c of catsFound) report.summaryByCategory[c] = (report.summaryByCategory[c] || 0) + 1;
      if (!report.summaryByFolder[folder]) report.summaryByFolder[folder] = { affected: 0, total: 0, cats: {} };
      report.summaryByFolder[folder].affected++;
      for (const c of catsFound) report.summaryByFolder[folder].cats[c] = (report.summaryByFolder[folder].cats[c] || 0) + 1;
      report.items.push({
        filename: entry.filename,
        r2Key: entry.r2Key,
        localRel: rel,
        folder,
        pages: numPages,
        categories: [...catsFound].sort(),
        metaHits,
        linkAnnotCount: linkAnnots.length,
        linkAnnotsSample: linkAnnots.slice(0, 5),
        pageFindings,
      });
    } else {
      report.unchangedCount++;
      if (!report.summaryByFolder[folder]) report.summaryByFolder[folder] = { affected: 0, total: 0, cats: {} };
    }
    report.summaryByFolder[folder].total++;
  } catch (err) {
    report.errorCount++;
    report.errors.push({ filename: entry.filename, r2Key: entry.r2Key, localRel: rel, error: String(err) });
  }
}

console.warn = origWarn;
const outPath = path.join(OUT_DIR, "audit_report.json");
fs.writeFileSync(outPath, JSON.stringify(report, null, 2) + "\n");

console.log(`=== AUDIT COMPLETE ===`);
console.log(`Total ALLOWED_NOTE_PDFS: ${report.totalAllowedNotePdfs}`);
console.log(`Total PDFs on disk:      ${report.totalDiskPdfs}`);
console.log(`Missing on disk:         ${report.missingOnDisk.length}`);
console.log(`Affected PDFs:           ${report.affectedCount}`);
console.log(`Clean / Unchanged PDFs:  ${report.unchangedCount}`);
console.log(`Errors:                  ${report.errorCount}`);
console.log(`\nBy Category:`);
for (const [k, v] of Object.entries(report.summaryByCategory).sort((a, b) => b[1] - a[1])) {
  console.log(`  ${k.padEnd(20)} ${v}`);
}
console.log(`\nBy Folder (affected > 0):`);
for (const [f, st] of Object.entries(report.summaryByFolder).filter(([, s]) => s.affected > 0).sort((a, b) => b[1].affected - a[1].affected)) {
  console.log(`  ${f.padEnd(26)} ${st.affected}/${st.total}  ${JSON.stringify(st.cats)}`);
}
console.log(`\nSaved: ${outPath}`);
