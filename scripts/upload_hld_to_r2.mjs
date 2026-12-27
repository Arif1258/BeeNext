import fs from "fs";
import path from "path";
import { S3Client, PutObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";

function loadEnv() {
  const env = {};
  for (const file of [".env", ".env.local"]) {
    if (fs.existsSync(file)) {
      const content = fs.readFileSync(file, "utf8");
      for (const line of content.split("\n")) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) continue;
        const match = trimmed.match(/^([^=]+)=(.*)$/);
        if (match) env[match[1].trim()] = match[2].trim().replace(/^["']|["']$/g, "");
      }
    }
  }
  return env;
}

const env = { ...process.env, ...loadEnv() };
const R2_ACCOUNT_ID = env.R2_ACCOUNT_ID?.trim() || "";
const S3_ENDPOINT =
  env.S3_ENDPOINT?.trim() || (R2_ACCOUNT_ID ? `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com` : "");
const ACCESS_KEY_ID =
  env.R2_ACCESS_KEY_ID?.trim() || env.AWS_ACCESS_KEY_ID?.trim() || env.S3_ACCESS_KEY_ID?.trim() || "";
const SECRET_ACCESS_KEY =
  env.R2_SECRET_ACCESS_KEY?.trim() || env.AWS_SECRET_ACCESS_KEY?.trim() || env.S3_SECRET_ACCESS_KEY?.trim() || "";
const BUCKET_NAME =
  env.R2_BUCKET_NAME?.trim() || env.AWS_S3_BUCKET_NAME?.trim() || env.S3_BUCKET_NAME?.trim() || "beenext-notes";
const REGION = env.AWS_REGION?.trim() || env.S3_REGION?.trim() || "auto";

if (!ACCESS_KEY_ID || !SECRET_ACCESS_KEY || !S3_ENDPOINT) {
  console.error("ERROR: Missing R2 credentials in .env/.env.local");
  process.exit(1);
}

const s3 = new S3Client({
  region: REGION,
  endpoint: S3_ENDPOINT,
  credentials: { accessKeyId: ACCESS_KEY_ID, secretAccessKey: SECRET_ACCESS_KEY },
  forcePathStyle: true,
});

const HLD_FILES = [
  "HLD_01_Introduction_to_HLD.pdf",
  "HLD_02_Scalability_and_Performance.pdf",
  "HLD_03_Networking_Fundamentals.pdf",
  "HLD_04_Load_Balancing.pdf",
  "HLD_05_Caching.pdf",
  "HLD_06_Database_Design.pdf",
  "HLD_07_Database_Scaling.pdf",
  "HLD_08_Distributed_Systems.pdf",
  "HLD_09_Message_Queues.pdf",
  "HLD_10_Content_Delivery_Networks.pdf",
  "HLD_11_API_Design.pdf",
  "HLD_12_Microservices_Architecture.pdf",
  "HLD_13_Rate_Limiting.pdf",
  "HLD_14_Distributed_Storage.pdf",
  "HLD_15_Reliability_and_Fault_Tolerance.pdf",
  "HLD_16_Security_in_System_Design.pdf",
  "HLD_17_Monitoring_and_Observability.pdf",
  "HLD_18_System_Design_Estimation.pdf",
  "HLD_19_Case_Studies_Part_1.pdf",
  "HLD_20_Case_Studies_Part_2.pdf",
  "HLD_21_Case_Studies_Part_3.pdf",
];

async function main() {
  const dir = path.resolve(process.cwd(), "protected_notes", "system-design-hld");
  let uploaded = 0;

  for (const filename of HLD_FILES) {
    const filePath = path.join(dir, filename);
    if (!fs.existsSync(filePath)) throw new Error(`Missing local PDF: ${filePath}`);
    const buf = fs.readFileSync(filePath);
    const key = `system-design-hld/${filename}`;

    await s3.send(new PutObjectCommand({ Bucket: BUCKET_NAME, Key: key, Body: buf, ContentType: "application/pdf" }));
    const head = await s3.send(new HeadObjectCommand({ Bucket: BUCKET_NAME, Key: key }));
    if (head.ContentLength !== buf.length) {
      throw new Error(`Size mismatch for ${key}: local=${buf.length}, r2=${head.ContentLength}`);
    }
    uploaded++;
    console.log(`[R2 OK] ${key} (${(buf.length / 1024).toFixed(1)} KB, ETag=${head.ETag})`);
  }

  console.log(`\nUploaded and verified ${uploaded}/${HLD_FILES.length} HLD PDFs in R2 bucket "${BUCKET_NAME}".`);
}

main().catch((err) => {
  console.error("R2 upload failed:", err);
  process.exit(1);
});
