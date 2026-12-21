import fs from "fs";
import path from "path";
import crypto from "crypto";
import { S3Client, PutObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";

function loadEnvFile(filePath: string) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

async function main() {
  loadEnvFile(path.resolve(process.cwd(), ".env"));
  loadEnvFile(path.resolve(process.cwd(), ".env.local"));

  const accountId = (process.env.R2_ACCOUNT_ID || "").trim();
  const endpoint = (process.env.S3_ENDPOINT || (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : "")).trim();
  const accessKeyId = (process.env.R2_ACCESS_KEY_ID || process.env.AWS_ACCESS_KEY_ID || "").trim();
  const secretAccessKey = (process.env.R2_SECRET_ACCESS_KEY || process.env.AWS_SECRET_ACCESS_KEY || "").trim();
  const bucket = (process.env.R2_BUCKET_NAME || "beenext-notes").trim();

  if (!endpoint || !accessKeyId || !secretAccessKey) {
    throw new Error("Missing R2 credentials in .env/.env.local");
  }

  const client = new S3Client({
    region: "auto",
    endpoint,
    credentials: { accessKeyId, secretAccessKey },
    forcePathStyle: true,
  });

  const files = [
    "Juspay_SRE_Interview_Experience_1.pdf",
    "Juspay_SRE_Interview_Experience_2.pdf",
    "Juspay_SRE_Experience_3.pdf",
    "Juspay_SRE_Experience_4.pdf",
  ];

  for (const filename of files) {
    const localPath = path.resolve(process.cwd(), "protected_notes", "juspay", filename);
    const buf = fs.readFileSync(localPath);
    const localMd5 = crypto.createHash("md5").update(buf).digest("hex");

    for (const key of [`juspay/${filename}`, filename]) {
      await client.send(
        new PutObjectCommand({
          Bucket: bucket,
          Key: key,
          Body: buf,
          ContentType: "application/pdf",
        })
      );
      const head = await client.send(
        new HeadObjectCommand({
          Bucket: bucket,
          Key: key,
        })
      );
      const remoteEtag = (head.ETag || "").replace(/"/g, "").toLowerCase();
      const ok = head.ContentLength === buf.length && remoteEtag === localMd5;
      console.log(
        `${ok ? "[VERIFIED]" : "[MISMATCH]"} ${key} | bytes=${head.ContentLength}/${buf.length} | md5=${remoteEtag}/${localMd5}`
      );
      if (!ok) {
        throw new Error(`Verification mismatch for ${key}`);
      }
    }
  }
  console.log("All 4 Juspay SRE PDFs uploaded and verified on Cloudflare R2 (8 objects).");
}

main().catch((err) => {
  console.error("R2 upload failed:", err);
  process.exit(1);
});
