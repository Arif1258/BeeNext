import fs from "fs";
import path from "path";
import crypto from "crypto";
import { S3Client, PutObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";

function loadEnvFile(filePath: string) {
  if (!fs.existsSync(filePath)) return;
  for (const rawLine of fs.readFileSync(filePath, "utf8").split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const k = line.slice(0, eq).trim();
    let v = line.slice(eq + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
      v = v.slice(1, -1);
    }
    if (!(k in process.env)) process.env[k] = v;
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
    "Tech_Mahindra_Associate_Software_Engineer_Interview_Experience_1.pdf",
    "Tech_Mahindra_Associate_Software_Engineer_Interview_Experience_2.pdf",
    "Tech_Mahindra_Supercoder_Interview_Experience_1.pdf",
    "Tech_Mahindra_Software_Engineer_Interview_Experience_1.pdf",
    ...Array.from({ length: 6 }, (_, i) => `Tech_Mahindra_On_Campus_Interview_Experience_${i + 1}.pdf`),
  ];

  for (const filename of files) {
    const localPath = path.resolve(process.cwd(), "protected_notes", "tech-mahindra", filename);
    const buf = fs.readFileSync(localPath);
    const localMd5 = crypto.createHash("md5").update(buf).digest("hex");

    for (const key of [`tech-mahindra/${filename}`, filename]) {
      await client.send(
        new PutObjectCommand({
          Bucket: bucket,
          Key: key,
          Body: buf,
          ContentType: "application/pdf",
        })
      );
      const head = await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key }));
      const etag = (head.ETag || "").replace(/"/g, "").toLowerCase();
      const ok = head.ContentLength === buf.length && etag === localMd5;
      console.log(`${ok ? "[VERIFIED]" : "[MISMATCH]"} ${key} | bytes=${head.ContentLength}/${buf.length} | md5=${etag}/${localMd5}`);
      if (!ok) throw new Error(`Mismatch for ${key}`);
    }
  }
  console.log("All 10 Tech Mahindra PDFs uploaded and verified on Cloudflare R2 (20 objects).");
}

main().catch((err) => {
  console.error("R2 upload failed:", err);
  process.exit(1);
});
