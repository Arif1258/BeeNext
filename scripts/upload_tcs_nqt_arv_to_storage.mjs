import fs from "fs";
import path from "path";
import { S3Client, PutObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";

import quantA from "./tcs_nqt_arv_data/quant_01_to_09.mjs";
import quantB from "./tcs_nqt_arv_data/quant_10_to_17.mjs";
import quantC from "./tcs_nqt_arv_data/quant_18_to_25.mjs";
import logicalA from "./tcs_nqt_arv_data/logical_01_to_07.mjs";
import logicalB from "./tcs_nqt_arv_data/logical_08_to_14.mjs";
import verbal from "./tcs_nqt_arv_data/verbal_01_to_08.mjs";

function loadEnv() {
  const env = {};
  for (const file of [".env", ".env.local"]) {
    if (fs.existsSync(file)) {
      const content = fs.readFileSync(file, "utf8");
      for (const line of content.split("\n")) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) continue;
        const match = trimmed.match(/^([^=]+)=(.*)$/);
        if (match) {
          const key = match[1].trim();
          const val = match[2].trim().replace(/^["']|["']$/g, "");
          env[key] = val;
        }
      }
    }
  }
  return env;
}

const env = { ...process.env, ...loadEnv() };

const R2_ACCOUNT_ID = env.R2_ACCOUNT_ID?.trim() || "";
const S3_ENDPOINT =
  env.S3_ENDPOINT?.trim() ||
  (R2_ACCOUNT_ID ? `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com` : "");
const ACCESS_KEY_ID =
  env.R2_ACCESS_KEY_ID?.trim() ||
  env.AWS_ACCESS_KEY_ID?.trim() ||
  env.S3_ACCESS_KEY_ID?.trim() ||
  "";
const SECRET_ACCESS_KEY =
  env.R2_SECRET_ACCESS_KEY?.trim() ||
  env.AWS_SECRET_ACCESS_KEY?.trim() ||
  env.S3_SECRET_ACCESS_KEY?.trim() ||
  "";
const BUCKET_NAME =
  env.R2_BUCKET_NAME?.trim() ||
  env.AWS_S3_BUCKET_NAME?.trim() ||
  env.S3_BUCKET_NAME?.trim() ||
  "beenext-notes";
const REGION = env.AWS_REGION?.trim() || env.S3_REGION?.trim() || "auto";

if (!ACCESS_KEY_ID || !SECRET_ACCESS_KEY || !S3_ENDPOINT) {
  console.error("Cloudflare R2 credentials missing.");
  process.exit(1);
}

const s3 = new S3Client({
  region: REGION,
  endpoint: S3_ENDPOINT,
  credentials: {
    accessKeyId: ACCESS_KEY_ID,
    secretAccessKey: SECRET_ACCESS_KEY,
  },
  forcePathStyle: true,
});

async function main() {
  const allTopics = [...quantA, ...quantB, ...quantC, ...logicalA, ...logicalB, ...verbal];
  const tcsDir = path.resolve(process.cwd(), "protected_notes/tcs-nqt");
  let verified = 0;
  let totalBytes = 0;

  for (let i = 0; i < allTopics.length; i++) {
    const file = allTopics[i].pdfFile;
    const fullPath = path.resolve(tcsDir, file);
    if (!fs.existsSync(fullPath)) {
      throw new Error("Missing local PDF: " + fullPath);
    }
    const buf = fs.readFileSync(fullPath);
    const key = `tcs-nqt/${file}`;

    await s3.send(
      new PutObjectCommand({
        Bucket: BUCKET_NAME,
        Key: key,
        Body: buf,
        ContentType: "application/pdf",
      })
    );
    await s3.send(
      new PutObjectCommand({
        Bucket: BUCKET_NAME,
        Key: file,
        Body: buf,
        ContentType: "application/pdf",
      })
    );

    const head = await s3.send(
      new HeadObjectCommand({
        Bucket: BUCKET_NAME,
        Key: key,
      })
    );
    if (head.ContentLength !== buf.length) {
      throw new Error(`Size mismatch for ${key}`);
    }

    verified++;
    totalBytes += buf.length;
    console.log(`[${i + 1}/${allTopics.length}] Uploaded & verified ${key} (${buf.length} bytes)`);
  }

  console.log(`\nARV R2 UPLOAD COMPLETE: ${verified}/${allTopics.length} PDFs (${(totalBytes / 1024).toFixed(1)} KB)`);
}

main().catch((err) => {
  console.error("R2 upload failed:", err);
  process.exit(1);
});
