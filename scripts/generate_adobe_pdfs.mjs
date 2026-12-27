import fs from "node:fs";
import path from "node:path";
import { S3Client, PutObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";
import { createCompanyPdf } from "./lib/company16x9Renderer.mjs";
import { ADOBE_DOCS } from "./data/adobe/adobe_docs.mjs";

const ROOT = "/Users/skarifahmed/Documents/Files/codes/beenext";
const OUT_DIR = path.join(ROOT, "protected_notes/adobe");
const PROGRESS_PATH = path.join(ROOT, "scripts/data/adobe_progress.json");
const R2_PREFIX = "adobe";

for (const envFile of [".env.local", ".env"]) {
  const p = path.join(ROOT, envFile);
  if (!fs.existsSync(p)) continue;
  for (const line of fs.readFileSync(p, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
  }
}

const args = new Set(process.argv.slice(2));
const shouldUpload = args.has("--upload");
const skipUploaded = args.has("--skip-uploaded");

fs.mkdirSync(OUT_DIR, { recursive: true });
const progress = fs.existsSync(PROGRESS_PATH)
  ? JSON.parse(fs.readFileSync(PROGRESS_PATH, "utf8"))
  : { company: "Adobe", skippedPosts: ["adobe-software-development-engineer-2 (compensation-only)"], generated: {}, uploaded: {} };

let s3 = null;
const R2_BUCKET_NAME = process.env.R2_BUCKET_NAME || "beenext-notes";
if (shouldUpload) {
  if (!process.env.R2_ACCOUNT_ID || !process.env.R2_ACCESS_KEY_ID || !process.env.R2_SECRET_ACCESS_KEY) {
    throw new Error("Missing Cloudflare R2 credentials in environment");
  }
  s3 = new S3Client({
    region: "auto",
    endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: process.env.R2_ACCESS_KEY_ID,
      secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
    },
  });
}

console.log(`\n=== Processing Adobe (${ADOBE_DOCS.length} PDFs) ===`);
for (let i = 0; i < ADOBE_DOCS.length; i++) {
  const cfg = ADOBE_DOCS[i];
  const outPath = path.join(OUT_DIR, cfg.filename);
  const { bytes, pageCount } = await createCompanyPdf(cfg);
  fs.writeFileSync(outPath, bytes);
  const r2Key = `${R2_PREFIX}/${cfg.filename}`;
  progress.generated[cfg.filename] = { pages: pageCount, bytes: bytes.length, r2Key };
  console.log(`  [PDF OK] ${cfg.filename} — ${pageCount}p, ${(bytes.length / 1024).toFixed(1)} KB`);

  if (shouldUpload) {
    if (skipUploaded && progress.uploaded[cfg.filename]?.bytes === bytes.length) {
      console.log(`  [R2 SKIP] ${r2Key} (already uploaded, same byte length)`);
    } else {
      let remoteMatch = false;
      if (skipUploaded) {
        try {
          const existing = await s3.send(new HeadObjectCommand({ Bucket: R2_BUCKET_NAME, Key: r2Key }));
          if (existing.ContentLength === bytes.length) {
            remoteMatch = true;
            progress.uploaded[cfg.filename] = { bytes: bytes.length, etag: existing.ETag, r2Key };
            console.log(`  [R2 SKIP] ${r2Key} (already exists remotely with exact size)`);
          }
        } catch {
          // Upload new object
        }
      }
      if (!remoteMatch) {
        await s3.send(
          new PutObjectCommand({
            Bucket: R2_BUCKET_NAME,
            Key: r2Key,
            Body: bytes,
            ContentType: "application/pdf",
            CacheControl: "private, no-store",
          })
        );
        const head = await s3.send(new HeadObjectCommand({ Bucket: R2_BUCKET_NAME, Key: r2Key }));
        if (head.ContentLength !== bytes.length) {
          throw new Error(`R2 size mismatch for ${r2Key}: local=${bytes.length} remote=${head.ContentLength}`);
        }
        progress.uploaded[cfg.filename] = { bytes: bytes.length, etag: head.ETag, r2Key };
        console.log(`  [R2 OK]   ${r2Key} (${(bytes.length / 1024).toFixed(1)} KB, ETag=${head.ETag})`);
      }
    }
  }
  if ((i + 1) % 4 === 0 || i === ADOBE_DOCS.length - 1) {
    fs.writeFileSync(PROGRESS_PATH, JSON.stringify(progress, null, 2) + "\n");
    console.log(`  [CHECKPOINT SAVED] ${PROGRESS_PATH}`);
  }
}

console.log(
  `\nDONE: generated=${Object.keys(progress.generated).length} uploaded=${Object.keys(progress.uploaded).length}`
);
