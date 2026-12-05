import fs from "fs";
import path from "path";
import { PDFDocument, decodePDFRawStream, PDFName, PDFArray, PDFRawStream } from "pdf-lib";
import { S3Client, PutObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";

function asciiToHex(str) {
  let hex = "";
  for (let i = 0; i < str.length; i++) {
    hex += str.charCodeAt(i).toString(16).toUpperCase().padStart(2, "0");
  }
  return hex;
}

function loadEnv() {
  const env = {};
  for (const file of [".env", ".env.local"]) {
    if (fs.existsSync(file)) {
      for (const line of fs.readFileSync(file, "utf8").split("\n")) {
        const t = line.trim();
        if (!t || t.startsWith("#")) continue;
        const m = t.match(/^([^=]+)=(.*)$/);
        if (m) env[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, "");
      }
    }
  }
  return env;
}

const REPLACEMENTS = [
  {
    oldText: "Reference Source: Striver's TCS NQT Sheet (takeuforward.org) for topic order and question selection.",
    newText: "Reference Source: takeuforward.org for public topic order and curriculum reference.",
  },
  {
    oldText: "Syllabus Scope: Based on Striver's TCS NQT Sheet Topic Lessons (takeuforward.org).",
    newText: "Syllabus Scope: Based on public syllabus topic lessons reference (takeuforward.org).",
  },
].map(({ oldText, newText }) => ({
  oldText,
  newText,
  oldHex: asciiToHex(oldText),
  newHex: asciiToHex(newText),
}));

async function patchPdfInPlace(filePath) {
  const originalBytes = fs.readFileSync(filePath);
  const doc = await PDFDocument.load(originalBytes);
  const page1 = doc.getPages()[0];
  const contents = page1.node.get(PDFName.of("Contents"));

  const patchStreamObj = (ref) => {
    const resolved = doc.context.lookup(ref);
    if (!(resolved instanceof PDFRawStream)) return false;
    const rawStr = Buffer.from(decodePDFRawStream(resolved).decode()).toString("latin1");
    let updated = rawStr;
    let changed = false;

    for (const r of REPLACEMENTS) {
      if (updated.includes(r.oldHex)) {
        updated = updated.split(r.oldHex).join(r.newHex);
        changed = true;
      }
    }
    if (!changed) return false;

    const newStream = doc.context.flateStream(Buffer.from(updated, "latin1"));
    const newRef = doc.context.register(newStream);
    return newRef;
  };

  let modified = false;
  const resolved = doc.context.lookup(contents);
  if (resolved instanceof PDFRawStream) {
    const newRef = patchStreamObj(contents);
    if (newRef) {
      page1.node.set(PDFName.of("Contents"), newRef);
      modified = true;
    }
  } else if (resolved instanceof PDFArray) {
    for (let i = 0; i < resolved.size(); i++) {
      const itemRef = resolved.get(i);
      const newRef = patchStreamObj(itemRef);
      if (newRef) {
        resolved.set(i, newRef);
        modified = true;
      }
    }
  }

  if (!modified) {
    return { modified: false, bytes: originalBytes, pageCount: doc.getPageCount() };
  }

  const savedBytes = await doc.save();
  return { modified: true, bytes: Buffer.from(savedBytes), pageCount: doc.getPageCount() };
}

async function main() {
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
    throw new Error("Cloudflare R2 credentials missing.");
  }

  const s3 = new S3Client({
    region: REGION,
    endpoint: S3_ENDPOINT,
    credentials: { accessKeyId: ACCESS_KEY_ID, secretAccessKey: SECRET_ACCESS_KEY },
    forcePathStyle: true,
  });

  const dataSrc = fs.readFileSync("src/data/companyPreparationData.ts", "utf8");
  const allCompanyFiles = [...dataSrc.matchAll(/pdfFile:\s*"([^"]+)"/g)].map((m) => m[1]);

  const rootDir = path.resolve(process.cwd(), "protected_notes");
  const tcsDir = path.resolve(rootDir, "tcs-nqt");
  const backupDir = path.resolve(process.cwd(), "scripts/backups/tcs_nqt_pdf_attribution_backup");
  fs.mkdirSync(backupDir, { recursive: true });

  let editedCount = 0;
  let uploadedCount = 0;

  for (const fileName of allCompanyFiles) {
    const tcsPath = path.resolve(tcsDir, fileName);
    if (!fs.existsSync(tcsPath)) {
      // e.g. Infosys files live in protected_notes/company/
      continue;
    }

    // 1. Back up original PDF before editing (preserve first-time backup)
    const backupPath = path.resolve(backupDir, fileName);
    if (!fs.existsSync(backupPath)) {
      fs.copyFileSync(tcsPath, backupPath);
    }

    // 2. Patch Page 1 stream in-place
    const { modified, bytes, pageCount } = await patchPdfInPlace(tcsPath);
    if (!modified) {
      continue;
    }

    // 3. Write modified PDF to both tcs-nqt/ and flat protected_notes/
    fs.writeFileSync(tcsPath, bytes);
    const flatPath = path.resolve(rootDir, fileName);
    if (fs.existsSync(flatPath)) {
      fs.writeFileSync(flatPath, bytes);
    }
    editedCount++;

    // 4. Replace both R2 keys with no-store Cache-Control header & verify
    const keys = [`tcs-nqt/${fileName}`, fileName];
    for (const key of keys) {
      await s3.send(
        new PutObjectCommand({
          Bucket: BUCKET_NAME,
          Key: key,
          Body: bytes,
          ContentType: "application/pdf",
          CacheControl: "no-store, must-revalidate",
        })
      );
      const head = await s3.send(new HeadObjectCommand({ Bucket: BUCKET_NAME, Key: key }));
      if (head.ContentLength !== bytes.length) {
        throw new Error(`R2 size mismatch for ${key}: ${head.ContentLength} vs ${bytes.length}`);
      }
      uploadedCount++;
    }

    console.log(`[EDITED & UPLOADED] ${fileName} (pages=${pageCount}, size=${bytes.length} bytes)`);
  }

  console.log(`\nBATCH COMPLETE: Edited ${editedCount} PDFs | Replaced & verified ${uploadedCount} R2 objects | Backup dir: ${backupDir}`);
}

main().catch((err) => {
  console.error("Batch edit failed:", err);
  process.exit(1);
});
