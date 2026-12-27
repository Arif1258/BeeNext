import fs from "node:fs";
import path from "node:path";
import { S3Client, PutObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";
import { createCompanyPdf } from "./lib/company16x9Renderer.mjs";
import { ORACLE_DOCS } from "./data/oracle/oracle_docs.mjs";
import { CISCO_DOCS } from "./data/cisco/cisco_docs.mjs";
import { PHONEPE_DOCS } from "./data/phonepe/phonepe_docs.mjs";
import { LINKEDIN_DOCS } from "./data/linkedin/linkedin_docs.mjs";
import { SERVICENOW_DOCS } from "./data/servicenow/servicenow_docs.mjs";
import { UBER_DOCS } from "./data/uber/uber_docs.mjs";
import { ZOMATO_DOCS } from "./data/zomato/zomato_docs.mjs";
import { NVIDIA_DOCS } from "./data/nvidia/nvidia_docs.mjs";
import { ATLASSIAN_DOCS } from "./data/atlassian/atlassian_docs.mjs";
import { JPMORGAN_CHASE_DOCS } from "./data/jpmorgan-chase/jpmorgan_chase_docs.mjs";
import { META_DOCS } from "./data/meta/meta_docs.mjs";
import { SAMSUNG_DOCS } from "./data/samsung/samsung_docs.mjs";

const ROOT = "/Users/skarifahmed/Documents/Files/codes/beenext";

for (const envFile of [".env.local", ".env"]) {
  const p = path.join(ROOT, envFile);
  if (!fs.existsSync(p)) continue;
  for (const line of fs.readFileSync(p, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
  }
}

const REGISTRY = {
  oracle: { label: "Oracle", dir: "protected_notes/oracle", prefix: "oracle", progress: "scripts/data/oracle_progress.json", docs: ORACLE_DOCS },
  cisco: { label: "Cisco", dir: "protected_notes/cisco", prefix: "cisco", progress: "scripts/data/cisco_progress.json", docs: CISCO_DOCS },
  phonepe: { label: "PhonePe", dir: "protected_notes/phonepe", prefix: "phonepe", progress: "scripts/data/phonepe_progress.json", docs: PHONEPE_DOCS },
  linkedin: { label: "LinkedIn", dir: "protected_notes/linkedin", prefix: "linkedin", progress: "scripts/data/linkedin_progress.json", docs: LINKEDIN_DOCS },
  servicenow: { label: "ServiceNow", dir: "protected_notes/servicenow", prefix: "servicenow", progress: "scripts/data/servicenow_progress.json", docs: SERVICENOW_DOCS },
  uber: { label: "Uber", dir: "protected_notes/uber", prefix: "uber", progress: "scripts/data/uber_progress.json", docs: UBER_DOCS },
  zomato: { label: "Zomato", dir: "protected_notes/zomato", prefix: "zomato", progress: "scripts/data/zomato_progress.json", docs: ZOMATO_DOCS },
  nvidia: { label: "NVIDIA", dir: "protected_notes/nvidia", prefix: "nvidia", progress: "scripts/data/nvidia_progress.json", docs: NVIDIA_DOCS },
  atlassian: { label: "Atlassian", dir: "protected_notes/atlassian", prefix: "atlassian", progress: "scripts/data/atlassian_progress.json", docs: ATLASSIAN_DOCS },
  jpmorgan: { label: "JPMorgan Chase", dir: "protected_notes/jpmorgan-chase", prefix: "jpmorgan-chase", progress: "scripts/data/jpmorgan_chase_progress.json", docs: JPMORGAN_CHASE_DOCS },
  meta: { label: "Meta", dir: "protected_notes/meta", prefix: "meta", progress: "scripts/data/meta_progress.json", docs: META_DOCS },
  samsung: { label: "Samsung", dir: "protected_notes/samsung", prefix: "samsung", progress: "scripts/data/samsung_progress.json", docs: SAMSUNG_DOCS },
};

const args = new Set(process.argv.slice(2));
const companyArg = process.argv.slice(2).find((a) => a.startsWith("--company="))?.split("=")[1] || "all";
const shouldUpload = args.has("--upload");
const skipUploaded = args.has("--skip-uploaded");

const targets = companyArg === "all" ? Object.values(REGISTRY) : [REGISTRY[companyArg]];
if (!targets[0]) throw new Error(`Unknown company: ${companyArg}`);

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

for (const entry of targets) {
  const outDir = path.join(ROOT, entry.dir);
  const progressPath = path.join(ROOT, entry.progress);
  fs.mkdirSync(outDir, { recursive: true });
  const progress = fs.existsSync(progressPath)
    ? JSON.parse(fs.readFileSync(progressPath, "utf8"))
    : { company: entry.label, generated: {}, uploaded: {} };

  console.log(`\n=== Processing ${entry.label} (${entry.docs.length} PDFs) ===`);
  for (let i = 0; i < entry.docs.length; i++) {
    const cfg = entry.docs[i];
    const { bytes, pageCount } = await createCompanyPdf(cfg);
    fs.writeFileSync(path.join(outDir, cfg.filename), bytes);
    const r2Key = `${entry.prefix}/${cfg.filename}`;
    progress.generated[cfg.filename] = { pages: pageCount, bytes: bytes.length, r2Key };
    console.log(`  [PDF OK] ${cfg.filename} — ${pageCount}p, ${(bytes.length / 1024).toFixed(1)} KB`);

    if (shouldUpload) {
      if (skipUploaded && progress.uploaded[cfg.filename]?.bytes === bytes.length) {
        console.log(`  [R2 SKIP] ${r2Key}`);
      } else {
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
        if (head.ContentLength !== bytes.length) throw new Error(`Size mismatch for ${r2Key}`);
        progress.uploaded[cfg.filename] = { bytes: bytes.length, etag: head.ETag, r2Key };
        console.log(`  [R2 OK]   ${r2Key} (${(bytes.length / 1024).toFixed(1)} KB, ETag=${head.ETag})`);
      }
    }
    if ((i + 1) % 4 === 0 || i === entry.docs.length - 1) {
      fs.writeFileSync(progressPath, JSON.stringify(progress, null, 2) + "\n");
      console.log(`  [CHECKPOINT SAVED] ${entry.progress}`);
    }
  }
  console.log(`DONE ${entry.label}: generated=${Object.keys(progress.generated).length} uploaded=${Object.keys(progress.uploaded).length}`);
}
