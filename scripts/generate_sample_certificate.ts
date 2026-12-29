/**
 * Generate a sample BeeNext Certificate PDF ("Arif Ahmed") + long-name stress test
 * into the artifact directory for visual inspection.
 */
import fs from "node:fs";
import path from "node:path";
import { generateBeeNextCertificatePdf } from "../src/lib/certificatePdf";

const ARTIFACT_DIR =
  "/Users/skarifahmed/.gemini/antigravity/brain/c8b7009b-d510-4d67-847d-ce23023a07bb";

async function main() {
  const sampleBytes = await generateBeeNextCertificatePdf({
    recipientName: "Arif Ahmed",
    certificateId: "BN-CERT-284910-527",
    issuedAt: new Date("2026-12-29T10:00:00Z"),
    verificationBaseUrl: "https://beenext-seven.vercel.app", // verifies normalization -> beenext.runs-on.dev!
  });
  const outSample = path.join(ARTIFACT_DIR, "sample_certificate_arif_ahmed.pdf");
  fs.writeFileSync(outSample, sampleBytes);
  console.log(`Generated sample: ${outSample} (${(sampleBytes.length / 1024).toFixed(1)} KB)`);

  // Also test a very long recipient name to verify auto-scaling (no clipping/overlap)
  const longBytes = await generateBeeNextCertificatePdf({
    recipientName: "Mohammad Abdulrahman Venkatasubramanian",
    certificateId: "BN-CERT-999001-123",
    issuedAt: new Date("2026-12-29T10:00:00Z"),
  });
  const outLong = path.join(ARTIFACT_DIR, "sample_certificate_long_name.pdf");
  fs.writeFileSync(outLong, longBytes);
  console.log(`Generated long-name test: ${outLong} (${(longBytes.length / 1024).toFixed(1)} KB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
