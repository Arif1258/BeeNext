import fs from "fs";
import path from "path";
import os from "os";
import { execFileSync } from "child_process";

const DATA_DIR = path.resolve(process.cwd(), "scripts/tcs_nqt_data");

function checkAsciiWinAnsi(str, label) {
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    if (code === 10 || code === 13 || code === 9) continue;
    if (code < 32 || code > 126) {
      throw new Error(`Non-ASCII character U+${code.toString(16)} (${str[i]}) in ${label}`);
    }
  }
}

async function main() {
  const argFilter = process.argv[2]; // optional e.g. "01"
  const files = fs
    .readdirSync(DATA_DIR)
    .filter((f) => /^topic_\d{2}\.mjs$/.test(f))
    .filter((f) => (!argFilter ? true : f.includes(`topic_${argFilter}`)))
    .sort();

  if (files.length === 0) {
    throw new Error("No topic files found in " + DATA_DIR);
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "tcs-nqt-java-"));
  let totalQuestions = 0;
  let passed = 0;

  try {
    for (const file of files) {
      const mod = await import(path.join(DATA_DIR, file));
      const topic = mod.default;
      console.log(`\nVerifying Topic ${topic.topicNumber}: ${topic.title} (${topic.questions.length} questions)`);

      for (const q of topic.questions) {
        totalQuestions++;
        const tag = `T${topic.topicNumber}-Q${q.number} (${q.title})`;

        checkAsciiWinAnsi(q.title, `${tag} title`);
        checkAsciiWinAnsi(q.description, `${tag} description`);
        checkAsciiWinAnsi(q.inputFormat, `${tag} inputFormat`);
        checkAsciiWinAnsi(q.outputFormat, `${tag} outputFormat`);
        checkAsciiWinAnsi(q.constraints, `${tag} constraints`);
        checkAsciiWinAnsi(q.sampleInput, `${tag} sampleInput`);
        checkAsciiWinAnsi(q.sampleOutput, `${tag} sampleOutput`);
        checkAsciiWinAnsi(q.javaCode, `${tag} javaCode`);
        checkAsciiWinAnsi(q.timeComplexity, `${tag} timeComplexity`);
        checkAsciiWinAnsi(q.spaceComplexity, `${tag} spaceComplexity`);

        const qDir = path.join(tmpDir, `t${topic.topicNumber}_q${q.number}`);
        fs.mkdirSync(qDir, { recursive: true });
        const javaPath = path.join(qDir, "Main.java");
        fs.writeFileSync(javaPath, q.javaCode, "utf8");

        try {
          execFileSync("javac", ["Main.java"], { cwd: qDir, stdio: "pipe" });
        } catch (err) {
          console.error(`COMPILE FAILED for ${tag}:`);
          console.error(err.stderr?.toString() || err.message);
          process.exit(1);
        }

        const cases = [{ input: q.sampleInput, expected: q.sampleOutput, name: "sample" }];
        if (Array.isArray(q.extraTests)) {
          q.extraTests.forEach((t, idx) =>
            cases.push({ input: t.input, expected: t.output, name: `extra-${idx + 1}` })
          );
        }

        for (const tc of cases) {
          let actual;
          try {
            actual = execFileSync("java", ["Main"], {
              cwd: qDir,
              input: tc.input + "\n",
              timeout: 5000,
              stdio: ["pipe", "pipe", "pipe"],
            }).toString();
          } catch (err) {
            console.error(`RUNTIME FAILED for ${tag} [${tc.name}]:`);
            console.error(err.stderr?.toString() || err.message);
            process.exit(1);
          }

          const normActual = actual.trim().replace(/\r\n/g, "\n").replace(/[ \t]+\n/g, "\n");
          const normExpected = tc.expected.trim().replace(/\r\n/g, "\n").replace(/[ \t]+\n/g, "\n");

          if (normActual !== normExpected) {
            console.error(`OUTPUT MISMATCH for ${tag} [${tc.name}]:`);
            console.error(`Expected:\n${normExpected}`);
            console.error(`Actual:\n${normActual}`);
            process.exit(1);
          }
        }

        passed++;
      }
      console.log(`  OK: All ${topic.questions.length} Java solutions compiled and passed tests.`);
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  console.log(`\nVERIFIED ${passed}/${totalQuestions} questions across ${files.length} topic(s).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
