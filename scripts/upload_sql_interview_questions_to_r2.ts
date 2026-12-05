import fs from "fs";
import path from "path";

// Load .env and .env.local
for (const file of [".env", ".env.local"]) {
  if (fs.existsSync(file)) {
    for (const line of fs.readFileSync(file, "utf8").split("\n")) {
      const m = line.match(/^([^=]+)=(.*)$/);
      if (m && !process.env[m[1].trim()]) {
        process.env[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, "");
      }
    }
  }
}

async function upload() {
  const { uploadPrivateCloudNote, checkPrivateCloudNoteExists } = await import("../src/lib/cloudStorage");

  const fileName = "SQL_Interview_Questions.pdf";
  const localPath = path.resolve(`protected_notes/${fileName}`);
  const buf = fs.readFileSync(localPath);

  console.log(`Uploading ${fileName} (${(buf.length / 1024).toFixed(1)} KB) to Cloudflare R2...`);

  // 1. Upload flat key
  console.log(`  Uploading flat key: ${fileName}`);
  await uploadPrivateCloudNote(fileName, buf, "application/pdf");
  const existsFlat = await checkPrivateCloudNoteExists(fileName);
  if (!existsFlat) {
    throw new Error(`Failed to verify flat key in R2: ${fileName}`);
  }
  console.log(`  ✓ Verified flat key exists in R2: ${fileName}`);

  // 2. Upload hierarchical key
  const hierarchicalKey = `SQL_Interview_Questions/${fileName}`;
  console.log(`  Uploading hierarchical key: ${hierarchicalKey}`);
  await uploadPrivateCloudNote(hierarchicalKey, buf, "application/pdf");
  const existsHier = await checkPrivateCloudNoteExists(hierarchicalKey);
  if (!existsHier) {
    throw new Error(`Failed to verify hierarchical key in R2: ${hierarchicalKey}`);
  }
  console.log(`  ✓ Verified hierarchical key exists in R2: ${hierarchicalKey}`);

  console.log("R2 upload completed and verified successfully!");
}

upload().catch((err) => {
  console.error("Upload failed:", err);
  process.exit(1);
});
