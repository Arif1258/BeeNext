import fs from "node:fs";
import path from "node:path";
import { S3Client, PutObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";

const ROOT = "/Users/skarifahmed/Documents/Files/codes/beenext";

// Load .env.local and .env without printing secrets
for (const envFile of [".env.local", ".env"]) {
  const p = path.join(ROOT, envFile);
  if (!fs.existsSync(p)) continue;
  for (const line of fs.readFileSync(p, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
  }
}

const R2_ACCOUNT_ID = process.env.R2_ACCOUNT_ID;
const R2_ACCESS_KEY_ID = process.env.R2_ACCESS_KEY_ID;
const R2_SECRET_ACCESS_KEY = process.env.R2_SECRET_ACCESS_KEY;
const R2_BUCKET_NAME = process.env.R2_BUCKET_NAME || "beenext-notes";

if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY) {
  throw new Error("Missing Cloudflare R2 credentials in environment");
}

const s3 = new S3Client({
  region: "auto",
  endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: { accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY },
});

const GROUPS = [
  { key: "quant", dir: path.join(ROOT, "protected_notes/quantitative-aptitude"), prefix: "quantitative-aptitude" },
  { key: "reasoning", dir: path.join(ROOT, "protected_notes/logical-reasoning"), prefix: "logical-reasoning" },
  { key: "verbal", dir: path.join(ROOT, "protected_notes/verbal-ability"), prefix: "verbal-ability" },
];

const sectionArg = process.argv.slice(2).find((a) => a.startsWith("--section="))?.split("=")[1] || "all";
const skipUploaded = process.argv.includes("--skip-uploaded");
const progressPath = path.join(ROOT, "scripts/data/aptitude_progress.json");
const progress = skipUploaded && fs.existsSync(progressPath) ? JSON.parse(fs.readFileSync(progressPath, "utf8")) : null;
const targets = sectionArg === "all" ? GROUPS : GROUPS.filter((g) => g.key === sectionArg);

let uploaded = 0;
let skipped = 0;
let total = 0;

for (const g of targets) {
  if (!fs.existsSync(g.dir)) {
    console.log(`[SKIP] ${g.dir} does not exist`);
    continue;
  }
  const already = new Set(progress?.sections?.[g.key]?.r2UploadedFiles || (progress?.sections?.[g.key]?.r2Uploaded ? progress?.sections?.[g.key]?.files : []) || []);
  const allFiles = fs.readdirSync(g.dir).filter((f) => f.endsWith(".pdf")).sort();
  const files = skipUploaded ? allFiles.filter((f) => !already.has(f)) : allFiles;
  skipped += allFiles.length - files.length;
  total += files.length;
  for (let i = 0; i < files.length; i += 4) {
    const chunk = files.slice(i, i + 4);
    await Promise.all(
      chunk.map(async (f) => {
        const localPath = path.join(g.dir, f);
        const body = fs.readFileSync(localPath);
        const r2Key = `${g.prefix}/${f}`;
        await s3.send(
          new PutObjectCommand({
            Bucket: R2_BUCKET_NAME,
            Key: r2Key,
            Body: body,
            ContentType: "application/pdf",
            CacheControl: "private, no-store",
          })
        );
        const head = await s3.send(new HeadObjectCommand({ Bucket: R2_BUCKET_NAME, Key: r2Key }));
        if (head.ContentLength !== body.length) {
          throw new Error(`Size mismatch for ${r2Key}: local=${body.length} remote=${head.ContentLength}`);
        }
        uploaded++;
        console.log(`[R2 OK] ${r2Key} (${(body.length / 1024).toFixed(1)} KB, ETag=${head.ETag})`);
      })
    );
  }
}

console.log(`\nUploaded and verified ${uploaded}/${total} new PDFs (skipped ${skipped} already uploaded) in R2 bucket "${R2_BUCKET_NAME}".`);
if (uploaded !== total) process.exit(1);
