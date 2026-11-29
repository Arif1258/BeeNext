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

async function uploadBoth() {
  const { uploadPrivateCloudNote, checkPrivateCloudNoteExists } = await import("../src/lib/cloudStorage");

  const files = [
    {
      fileName: "Infosys_SP_DSE_Interview_Experience_4.pdf",
      localPath: path.resolve("protected_notes/Infosys_SP_DSE_Interview_Experience_4.pdf"),
    },
    {
      fileName: "Infosys_SP_DSE_Interview_Experience_5.pdf",
      localPath: path.resolve("protected_notes/Infosys_SP_DSE_Interview_Experience_5.pdf"),
    },
  ];

  console.log("Uploading Interview Experience 4 & 5 to Cloudflare R2...");

  for (const f of files) {
    const buf = fs.readFileSync(f.localPath);
    console.log(`\nProcessing ${f.fileName} (${(buf.length / 1024).toFixed(1)} KB)...`);

    // 1. Upload flat key
    console.log(`  Uploading flat key: ${f.fileName}`);
    await uploadPrivateCloudNote(f.fileName, buf, "application/pdf");
    const existsFlat = await checkPrivateCloudNoteExists(f.fileName);
    if (!existsFlat) {
      throw new Error(`Failed to verify flat key in R2: ${f.fileName}`);
    }
    console.log(`  ✓ Verified flat key exists in R2: ${f.fileName}`);

    // 2. Upload hierarchical key
    const hierarchicalKey = `company/${f.fileName}`;
    console.log(`  Uploading hierarchical key: ${hierarchicalKey}`);
    await uploadPrivateCloudNote(hierarchicalKey, buf, "application/pdf");
    const existsHier = await checkPrivateCloudNoteExists(hierarchicalKey);
    if (!existsHier) {
      throw new Error(`Failed to verify hierarchical key in R2: ${hierarchicalKey}`);
    }
    console.log(`  ✓ Verified hierarchical key exists in R2: ${hierarchicalKey}`);
  }

  console.log("\nAll R2 uploads completed and verified successfully!");
}

uploadBoth().catch((err) => {
  console.error("Upload to R2 failed:", err);
  process.exit(1);
});
