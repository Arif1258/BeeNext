import fs from "fs";
import path from "path";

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
  const { uploadPrivateCloudNote, checkPrivateCloudNoteExists } = await import(
    "../src/lib/cloudStorage"
  );

  const fileName = "IBM_Associate_System_Engineer_Experience_2.pdf";
  const localPath = path.resolve(`protected_notes/ibm/${fileName}`);
  const buf = fs.readFileSync(localPath);

  console.log(`Uploading ${fileName} (${(buf.length / 1024).toFixed(2)} KB) to Cloudflare R2...`);

  const hierarchicalKey = `ibm/${fileName}`;
  await uploadPrivateCloudNote(hierarchicalKey, buf, "application/pdf");
  if (!(await checkPrivateCloudNoteExists(hierarchicalKey))) {
    throw new Error(`Failed to verify hierarchical key in R2: ${hierarchicalKey}`);
  }
  console.log(`  Verified hierarchical key in R2: ${hierarchicalKey}`);

  await uploadPrivateCloudNote(fileName, buf, "application/pdf");
  if (!(await checkPrivateCloudNoteExists(fileName))) {
    throw new Error(`Failed to verify flat key in R2: ${fileName}`);
  }
  console.log(`  Verified flat key in R2: ${fileName}`);

  console.log("IBM Experience 2 R2 upload and verification complete!");
}

upload().catch((err) => {
  console.error("IBM Experience 2 R2 upload failed:", err);
  process.exit(1);
});
