import assert from "node:assert/strict";

// ---------------------------------------------------------------------------
// Internal Verification Helpers (used strictly inside exported verify())
// ---------------------------------------------------------------------------

const ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function pos(ch) {
  const idx = ALPHA.indexOf(ch.toUpperCase());
  assert.ok(idx >= 0, `Invalid letter: ${ch}`);
  return idx + 1;
}

function fromPos(p) {
  const wrapped = ((p - 1) % 26 + 26) % 26;
  return ALPHA[wrapped];
}

function shiftChar(ch, delta) {
  return fromPos(pos(ch) + delta);
}

function shiftWord(word, deltas) {
  return [...word]
    .map((ch, i) => shiftChar(ch, Array.isArray(deltas) ? deltas[i] : deltas))
    .join("");
}

function oppositeChar(ch) {
  return fromPos(27 - pos(ch));
}

function oppositeWord(word) {
  return [...word].map(oppositeChar).join("");
}

function sumPositions(word) {
  return [...word].reduce((s, ch) => s + pos(ch), 0);
}

function sumReversePositions(word) {
  return [...word].reduce((s, ch) => s + (27 - pos(ch)), 0);
}

function isPrime(n) {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function diffs(arr) {
  const out = [];
  for (let i = 1; i < arr.length; i++) out.push(arr[i] - arr[i - 1]);
  return out;
}

function checkMcqOption(pdf, qNum, expectedOptText) {
  const q = pdf.practiceQuestions[qNum - 1];
  assert.ok(q, `${pdf.filename}: missing Q${qNum}`);
  const idx = { A: 0, B: 1, C: 2, D: 3 }[q.ans];
  assert.ok(idx !== undefined, `${pdf.filename} Q${qNum}: invalid answer letter ${q.ans}`);
  assert.equal(
    q.options[idx],
    expectedOptText,
    `${pdf.filename} Q${qNum}: option ${q.ans} is "${q.options[idx]}", expected "${expectedOptText}"`
  );
  assert.equal(
    new Set(q.options.map((o) => String(o).trim().toLowerCase())).size,
    4,
    `${pdf.filename} Q${qNum}: options must be 4 distinct choices`
  );
}

function checkDistribution(pdf) {
  const levels = { Easy: 0, Medium: 0, Hard: 0 };
  const answers = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of pdf.practiceQuestions) {
    assert.ok(levels[q.level] !== undefined, `${pdf.filename}: bad level ${q.level}`);
    levels[q.level]++;
    answers[q.ans]++;
    assert.equal(q.options.length, 4, `${pdf.filename}: must have 4 options`);
    assert.ok(q.sol && q.sol.trim().length >= 15, `${pdf.filename}: short solution`);
  }
  assert.ok(levels.Easy >= 5 && levels.Medium >= 5 && levels.Hard >= 4, `${pdf.filename}: unbalanced difficulty ${JSON.stringify(levels)}`);
  for (const k of ["A", "B", "C", "D"]) {
    assert.ok(answers[k] >= 4 && answers[k] <= 7, `${pdf.filename}: unbalanced answers ${JSON.stringify(answers)}`);
  }
}

function checkNoNestedHighlights(pdf) {
  const scan = (val, path = "") => {
    if (typeof val === "string") {
      for (const m of val.matchAll(/\*\*[^*]+\*\*/g)) {
        assert.ok(!m[0].includes("=="), `${pdf.filename} ${path}: nested == inside ** -> ${m[0]}`);
      }
      for (const m of val.matchAll(/==(?:(?!==).)+==/g)) {
        assert.ok(!m[0].includes("**"), `${pdf.filename} ${path}: nested ** inside == -> ${m[0]}`);
      }
    } else if (Array.isArray(val)) {
      val.forEach((v, i) => scan(v, `${path}[${i}]`));
    } else if (val && typeof val === "object") {
      Object.entries(val).forEach(([k, v]) => scan(v, `${path}.${k}`));
    }
  };
  scan(pdf);
}

// ===========================================================================
// MODULE 01: LR_01_Number_Series.pdf (22 MCQs)
// ===========================================================================

const LR_01 = {
  filename: "LR_01_Number_Series.pdf",
  moduleTag: "MODULE 01",
  folderLabel: "1. Number Series",
  title: "Number Series",
  subtitle: "Crack missing-number and wrong-number sequences using difference tables, squares, cubes, primes, and alternating patterns.",
  keyOutcomes: [
    "Classify any series quickly by checking growth speed: additive, multiplicative, power, or interleaved.",
    "Build 1st, 2nd, and 3rd order difference tables to expose hidden polynomial rules.",
    "Recognize squares, cubes, primes, Fibonacci, and n^2 +/- k patterns without guessing.",
    "Solve wrong-number-out series reliably by checking differences on BOTH sides of a suspect term.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "How number series work and the single habit that turns guesswork into a repeatable process.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "A **number series** is an ordered list of numbers connected by one hidden mathematical rule. Your job is either to **find the missing term** (usually at the end or middle) or to **spot the wrong term** that breaks the rule. Almost every series problem looks intimidating only until you look at the ==gaps between neighboring terms== rather than the terms themselves.",
    },
    {
      type: "bullets",
      items: [
        "**Look at growth speed first:** Slow, steady change means addition or subtraction (`+d`, `-d`). Fast, exploding growth (`5 -> 20 -> 100 -> 600`) means multiplication, powers, or factorials.",
        "**Up-and-down movement:** If numbers rise, fall, rise, fall, suspect either **alternating operations** (`×2, -4`) or **two interleaved series** sitting at odd and even positions.",
        "**Always verify across ALL given terms:** A rule that fits only the first two gaps is a trap. Confirm it on every remaining pair before choosing an option.",
        "**Difference row intuition:** Subtracting adjacent terms acts like taking a zoomed-in look at speed; subtracting again (2nd difference) exposes acceleration.",
      ],
    },
    {
      type: "diagram",
      kind: "numberLine",
      fullWidth: true,
      height: 92,
      title: "Visualizing Growth Speed via Adjacent Jumps (2nd-Order Difference Example)",
      note: "First differences (3, 6, 9, 12, 15) increase by a constant +3 each step, so the missing term is 34 + 15 = 49.",
      ticks: [
        { label: "4", topLabel: "T1" },
        { label: "7", topLabel: "T2" },
        { label: "13", topLabel: "T3" },
        { label: "22", topLabel: "T4" },
        { label: "34", topLabel: "T5" },
        { label: "49 (?)", topLabel: "T6", highlight: true },
      ],
      jumps: [
        { from: 0, to: 1, label: "+3" },
        { from: 1, to: 2, label: "+6" },
        { from: 2, to: 3, label: "+9" },
        { from: 3, to: 4, label: "+12" },
        { from: 4, to: 5, label: "+15", highlight: true },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Visual Clue in the Series", "First Pattern to Test", "Sample Sequence", "Next Term"],
      rows: [
        ["Steady small increase / decrease", "Arithmetic progression (+d or -d)", "11, 18, 25, 32, 39", "46 (+7 each)"],
        ["Constant multiplier / divisor", "Geometric progression (×r or ÷r)", "5, 15, 45, 135", "405 (×3 each)"],
        ["Curving moderate growth", "2nd / 3rd order difference table", "4, 7, 13, 22, 34", "49 (diffs +3,+6,+9,+12,+15)"],
        ["Very fast jump from term 3 onward", "Multiplication + addition (×a + b)", "3, 7, 16, 35, 74", "153 (×2+1, ×2+2, ..., ×2+5)"],
        ["Terms sit right beside 1,4,9,16 / 1,8,27,64", "Squares or cubes +/- k (or +/- n)", "0, 7, 26, 63, 124", "215 (n^3 - 1)"],
        ["Wave pattern (high, low, high, low)", "Interleaved odd/even or alternating ops", "10, 25, 13, 21, 16, 17", "19 (odd +3; even -4)"],
      ],
      colWidths: [25, 27, 24, 24],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Core sequence rules and the essential mental lookup tables for squares, cubes, and primes.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Arithmetic & Geometric General Terms",
          formula: "AP: T_n = a + (n - 1)d   |   GP: T_n = a × r^(n - 1)",
          why: "AP adds the exact same step d each time; GP multiplies by the exact same ratio r each time.",
        },
        {
          name: "Difference Method (Higher Order)",
          formula: "d1[i] = T_(i+1) - T_i  ->  d2[i] = d1_(i+1) - d1_i  ->  d3[i] = d2_(i+1) - d2_i",
          why: "If d2 is constant, the formula is quadratic (like n^2 + bn + c). If d3 is constant, it is cubic (like n^3 +/- n).",
        },
        {
          name: "Power Offset Signatures",
          formula: "n^2 - 1 | n^2 + 1 | n^2 + n | n^3 - 1 | n^3 + 1 | n^3 - n | n^3 + n",
          why: "Memorizing exact squares and cubes lets your eye instantly spot when every term sits just 1, 2, or n away from a power.",
        },
        {
          name: "Fibonacci & Tribonacci Recurrence",
          formula: "Fibonacci: T_n = T_(n-1) + T_(n-2)   |   Tribonacci: T_n = T_(n-1) + T_(n-2) + T_(n-3)",
          why: "When differences reproduce the earlier sequence itself, each new term is built by summing the previous 2 or 3 terms.",
        },
        {
          name: "Wrong-Number-Out Repair Rule",
          formula: "One wrong term breaks TWO adjacent differences: (T_k - T_(k-1)) AND (T_(k+1) - T_k)",
          why: "Their SUM (T_(k+1) - T_(k-1)) still equals the sum of the two true differences! That double check confirms the culprit.",
        },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.0,
      headers: ["n", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15"],
      rows: [
        ["n^2", "1", "4", "9", "16", "25", "36", "49", "64", "81", "100", "121", "144", "169", "196", "225"],
        ["n^3", "1", "8", "27", "64", "125", "216", "343", "512", "729", "1000", "1331", "1728", "2197", "2744", "3375"],
        ["n^2+n", "2", "6", "12", "20", "30", "42", "56", "72", "90", "110", "132", "156", "182", "210", "240"],
        ["n^3-n", "0", "6", "24", "60", "120", "210", "336", "504", "720", "990", "1320", "1716", "2184", "2730", "3360"],
      ],
      colWidths: [10, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Extra Squares (16 to 25)", "Value", "Special Series", "First 8 Terms"],
      rows: [
        ["16^2, 17^2, 18^2, 19^2, 20^2", "256, 289, 324, 361, 400", "Prime Numbers", "2, 3, 5, 7, 11, 13, 17, 19 (note: 23, 29 next)"],
        ["21^2, 22^2, 23^2, 24^2, 25^2", "441, 484, 529, 576, 625", "Triangular n(n+1)/2", "1, 3, 6, 10, 15, 21, 28, 36"],
        ["Prime Squares (p^2)", "4, 9, 25, 49, 121, 169, 289, 361", "Fibonacci (from 1, 1)", "1, 1, 2, 3, 5, 8, 13, 21"],
      ],
      colWidths: [25, 27, 20, 28],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Deep walkthrough of every number series archetype tested in aptitude assessments.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: 2nd and 3rd Order Difference Tables",
      red: true,
    },
    {
      type: "text",
      text: "Whenever growth looks smooth but neither the gap nor the ratio is constant, write a **difference pyramid** directly underneath the series. Subtract right minus left at each level until a row becomes constant (or clearly recognizable, like powers of 2, primes, or consecutive integers). Then add **upward from the bottom right** to recover the missing term.",
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 7.0,
      headers: ["Row", "Values Across the Sequence", "Rule"],
      rows: [
        ["Original", "2,  5,  12,  24,  42,  [67]", "Add bottom-up"],
        ["1st Diff (d1)", "3,  7,  12,  18,  [25]", "18 + 7 = 25"],
        ["2nd Diff (d2)", "4,  5,   6,   [7]", "Consecutive +1"],
      ],
      colWidths: [24, 48, 28],
    },
    {
      type: "heading",
      text: "Type B: Squares, Cubes & Composite Polynomials",
      red: true,
    },
    {
      type: "text",
      text: "Compare each term with the closest square or cube. Notice that **`n^2 + n = n(n + 1)`** gives `2, 6, 12, 20, 30, 42...`, and **`n^3 - n`** gives `0, 6, 24, 60, 120, 210...` — two favorites! Also check **prime squares** (`121, 169, 289, 361, 529`), which skip `15^2 = 225` and `21^2 = 441` because 15 and 21 are composite.",
    },
    {
      type: "heading",
      text: "Type C: Multiplication + Addition / Subtraction",
      red: true,
    },
    {
      type: "text",
      text: "Divide each large term by the previous term roughly (`74 / 35 ~= 2.1`). If the ratio stays close to `2`, test `prev × 2 + c` where `c` is constant (`+2`) or growing (`+1, +2, +3, +4`). If the ratio climbs (`1, 2, 3, 4...`), test `×1 + 1, ×2 + 2, ×3 + 3...`. Watch out for **half-integer multipliers** (`×0.5, ×1, ×1.5, ×2, ×2.5`) whenever the second term briefly drops below the first!",
    },
    {
      type: "heading",
      text: "Type D: Alternating & Interleaved Series",
      red: true,
    },
    {
      type: "bullets",
      items: [
        "**Interleaved (Two Tracks):** Split terms into `T1, T3, T5, T7...` (odd positions) and `T2, T4, T6, T8...` (even positions). Each track obeys its own simple rule (e.g., `+3` on odd slots, `-4` on even slots).",
        "**Alternating Operations:** One single chain alternates two rules back and forth, like `×2, -4, ×2, -4...`. Always check whether the missing slot sits right after a `×2` or a `-4` step.",
      ],
    },
    {
      type: "heading",
      text: "Type E: Wrong-Number-Out Series",
      red: true,
    },
    {
      type: "text",
      text: "Do NOT panic if the very first difference looks strange — sometimes **the first or last term** is wrong, which breaks only ONE difference. If a middle term `T_k` is wrong, **two consecutive differences** go bad simultaneously while their sum equals the sum of the two expected differences. Fix `T_k` mentally and check that the whole chain becomes clean.",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six graded walkthroughs covering every core series family from Easy to Hard.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Constant Arithmetic Difference",
          level: "Easy",
          q: "Find the next term: `11, 18, 25, 32, 39, ?`",
          steps: [
            "Compute adjacent differences: `18-11=7`, `25-18=7`, `32-25=7`, `39-32=7`.",
            "Every step adds `+7` (constant arithmetic progression).",
            "Next term = `39 + 7 = 46`.",
          ],
          ans: "46",
        },
        {
          title: "Geometric Ratio Series",
          level: "Easy",
          q: "Find the next term: `5, 15, 45, 135, ?`",
          steps: [
            "Differences (`10, 30, 90`) triple each time, signaling multiplication.",
            "Check ratios: `15/5 = 3`, `45/15 = 3`, `135/45 = 3`.",
            "Next term = `135 × 3 = 405`.",
          ],
          ans: "405",
        },
        {
          title: "2nd-Order Difference Table",
          level: "Medium",
          q: "Find the missing term: `4, 7, 13, 22, 34, ?`",
          steps: [
            "1st differences: `7-4=3`, `13-7=6`, `22-13=9`, `34-22=12`.",
            "2nd differences: `6-3=3`, `9-6=3`, `12-9=3` (constant `+3`).",
            "Next 1st diff = `12 + 3 = 15`. Missing term = `34 + 15 = 49`.",
          ],
          ans: "49",
        },
        {
          title: "Cubes Minus One Pattern",
          level: "Medium",
          q: "Find the next term: `0, 7, 26, 63, 124, ?`",
          steps: [
            "Notice every term sits 1 below a perfect cube: `1, 8, 27, 64, 125`.",
            "Rule: `T_n = n^3 - 1` for `n = 1, 2, 3, 4, 5`.",
            "For `n = 6`: `6^3 - 1 = 216 - 1 = 215`.",
          ],
          ans: "215",
        },
        {
          title: "Multiply + Growing Addition",
          level: "Hard",
          q: "Find the next term: `3, 7, 16, 35, 74, ?`",
          steps: [
            "Rough ratios hover just above `2`: `7/3`, `16/7`, `35/16`, `74/35`.",
            "Test prev × 2 + offset: `3×2+1=7`, `7×2+2=16`, `16×2+3=35`, `35×2+4=74`.",
            "Offset climbs `+1, +2, +3, +4`, so next is `+5`: `74×2 + 5 = 153`.",
          ],
          ans: "153",
        },
        {
          title: "Wrong Number Out",
          level: "Hard",
          q: "Find the wrong number: `6, 12, 21, 33, 49, 66`",
          steps: [
            "1st differences: `12-6=6`, `21-12=9`, `33-21=12`, `49-33=16`, `66-49=17`.",
            "First three differences follow `+3` (`6, 9, 12`), expecting `15` then `18`.",
            "Check sum across suspect 49: 16 + 17 = 33 = 15 + 18! So 49 breaks both gaps; true term is 33 + 15 = 48 (and 48 + 18 = 66).",
          ],
          ans: "49",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Fast decision order for timed exams and the exact traps that cost easy marks.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**20-second scan order:** Check (1) Difference row, (2) Ratio / `×a + b`, (3) Squares & cubes `+/- k`, (4) Odd/even split, (5) Primes / Fibonacci.",
        "**Spot the dip clue:** If term 2 is smaller than term 1 (`8 -> 5 -> 6 -> 10 -> 21`), test `×0.5` immediately!",
        "**Prime vs odd check:** Seeing `2` at the start or skipping `9, 15, 21, 25` is a loud signal for **prime numbers**.",
        "**End-digit estimation:** For huge final terms like `325 × 6 + 6`, check the last digit (`0 + 6 = 6`) to eliminate distractors fast.",
        "**Verify sums for wrong-number puzzles:** Add the two ugly differences; if their sum matches the two expected differences, you found the exact culprit.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "Common Mistakes to Avoid",
      items: [
        "**Assuming 9, 15, or 21 is prime:** Odd does NOT mean prime (`9=3×3`, `15=3×5`, `21=3×7`, `25=5×5`).",
        "**Stopping after 2 terms:** `2, 4, ?` could be `6` (`+2`), `8` (`×2`), or `7` (`+2, +3`). Always validate against EVERY given gap.",
        "**Forgetting the first or last term can be wrong:** If only ONE difference looks bad at the edge, check the boundary term itself.",
        "**Mixing up n^2 - 1 and n^2 + 1:** Always plug in `n = 1` and `n = 2` to lock the sign and offset cleanly.",
        "**Misreading half-step growth:** `4, 6, 9, 13.5` is NOT `+2, +3, +4.5` random — it is exact multiplication by `1.5` (`3/2`).",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Observed Pattern Trigger", "Immediate Action / Test", "Quick Sanity Example"],
      rows: [
        ["Term 2 < Term 1, then climbs fast", "Test `×0.5 + c, ×1 + c, ×1.5 + c`", "8 -> 5 -> 6 -> 10 -> 21 (×0.5+1, ×1+1...)"],
        ["Every term near 1,4,9,16,25...", "Write `n^2` directly underneath and subtract", "2, 5, 10, 17, 26 -> +1 above n^2"],
        ["Every term near 1,8,27,64,125...", "Write `n^3` underneath; check `+/- 1` or `+/- n`", "2, 10, 30, 68, 130 -> n^3 + n"],
        ["Terms jump 3x-6x near the end", "Estimate ratio from the LAST two terms first", "325 -> 1956 is ~×6, so check ×6 + 6"],
        ["Zigzagging up and down", "Pull odd indices & even indices onto 2 lines", "10,25,13,21,16,17 -> (10,13,16) & (25,21,17)"],
        ["1st diff row still looks curved", "Take 2nd diff (and 3rd diff if needed)", "d1: 3,7,12,18 -> d2: 4,5,6 (constant +1)"],
      ],
      colWidths: [28, 36, 36],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Find the next term in the series: 14, 23, 32, 41, 50, ?",
      options: ["59", "58", "60", "61"],
      ans: "A",
      sol: "Check consecutive differences: 23 - 14 = 9, 32 - 23 = 9, 41 - 32 = 9, 50 - 41 = 9. The series adds +9 at each step, so the next term is 50 + 9 = 59.",
    },
    {
      level: "Easy",
      q: "Find the next term in the series: 95, 84, 73, 62, 51, ?",
      options: ["42", "40", "39", "41"],
      ans: "B",
      sol: "Consecutive differences are 84 - 95 = -11, 73 - 84 = -11, 62 - 73 = -11, and 51 - 62 = -11. Subtracting 11 from 51 gives 40.",
    },
    {
      level: "Easy",
      q: "Find the next term in the series: 4, 12, 36, 108, ?",
      options: ["216", "288", "324", "432"],
      ans: "C",
      sol: "Check ratios between successive terms: 12/4 = 3, 36/12 = 3, and 108/36 = 3. This is a geometric series multiplying by 3 each time, so 108 × 3 = 324.",
    },
    {
      level: "Easy",
      q: "Find the next term in the series: 1280, 640, 320, 160, ?",
      options: ["40", "60", "100", "80"],
      ans: "D",
      sol: "Each term is half of the previous term: 1280 ÷ 2 = 640, 640 ÷ 2 = 320, 320 ÷ 2 = 160. Therefore, 160 ÷ 2 = 80.",
    },
    {
      level: "Easy",
      q: "Find the next term in the series: 1, 4, 9, 16, 25, 36, ?",
      options: ["42", "49", "48", "64"],
      ans: "B",
      sol: "These are consecutive perfect squares: 1^2, 2^2, 3^2, 4^2, 5^2, 6^2. The 7th term is 7^2 = 49.",
    },
    {
      level: "Easy",
      q: "Find the next term in the series: 2, 3, 5, 7, 11, 13, ?",
      options: ["17", "15", "19", "16"],
      ans: "A",
      sol: "This is the sequence of consecutive prime numbers (numbers with exactly two factors: 1 and themselves). Note that 15 = 3 × 5 is composite, so the prime immediately after 13 is 17.",
    },
    {
      level: "Easy",
      q: "Find the next term in the series: 1, 1, 2, 3, 5, 8, 13, ?",
      options: ["18", "20", "21", "23"],
      ans: "C",
      sol: "This is the Fibonacci sequence where each term equals the sum of the previous two terms: 1+1=2, 1+2=3, 2+3=5, 3+5=8, 5+8=13. Thus the next term is 8 + 13 = 21.",
    },
    {
      level: "Easy",
      q: "Find the next term in the series: 3, 6, 10, 15, 21, ?",
      options: ["26", "27", "29", "28"],
      ans: "D",
      sol: "Adjacent differences are +3, +4, +5, and +6 (these are triangular numbers starting from n = 2). The next difference is +7, so 21 + 7 = 28.",
    },
    {
      level: "Medium",
      q: "Find the missing term in the series: 5, 9, 17, 29, 45, ?",
      options: ["65", "61", "63", "67"],
      ans: "A",
      sol: "1st differences are 9-5=4, 17-9=8, 29-17=12, 45-29=16. Each difference increases by +4 (multiples of 4), so the next difference is 16 + 4 = 20. Missing term = 45 + 20 = 65.",
    },
    {
      level: "Medium",
      q: "Find the next term in the series: 2, 5, 10, 17, 26, 37, ?",
      options: ["48", "49", "50", "51"],
      ans: "C",
      sol: "Every term is 1 more than a perfect square (n^2 + 1): 1^2+1=2, 2^2+1=5, 3^2+1=10, 4^2+1=17, 5^2+1=26, 6^2+1=37. Next term = 7^2 + 1 = 49 + 1 = 50.",
    },
    {
      level: "Medium",
      q: "Find the next term in the series: 2, 10, 30, 68, 130, ?",
      options: ["210", "222", "220", "232"],
      ans: "B",
      sol: "Compare each term with n^3: 1^3+1=2, 2^3+2=10, 3^3+3=30, 4^3+4=68, 5^3+5=130. Following the rule n^3 + n, the 6th term is 6^3 + 6 = 216 + 6 = 222.",
    },
    {
      level: "Medium",
      q: "Find the next term in the series: 4, 10, 22, 46, 94, ?",
      options: ["186", "188", "192", "190"],
      ans: "D",
      sol: "Each term follows (previous × 2) + 2: 4×2+2=10, 10×2+2=22, 22×2+2=46, 46×2+2=94. Therefore, 94 × 2 + 2 = 188 + 2 = 190. (Equivalently, differences double: 6, 12, 24, 48, 96.)",
    },
    {
      level: "Medium",
      q: "Find the next term in the series: 7, 14, 10, 20, 16, 32, ?",
      options: ["28", "64", "24", "36"],
      ans: "A",
      sol: "The series alternates between ×2 and -4: 7×2=14, 14-4=10, 10×2=20, 20-4=16, 16×2=32. The next operation is -4, so 32 - 4 = 28.",
    },
    {
      level: "Medium",
      q: "Find the next term in the series: 10, 25, 13, 21, 16, 17, ?",
      options: ["13", "20", "19", "21"],
      ans: "C",
      sol: "Separate into two interleaved series. Odd positions (1st, 3rd, 5th, 7th): 10, 13, 16, ? (+3 each). Even positions (2nd, 4th, 6th): 25, 21, 17 (-4 each). The 7th term belongs to the odd track: 16 + 3 = 19.",
    },
    {
      level: "Medium",
      q: "Find the next term in the series: 12, 14, 18, 26, 42, ?",
      options: ["66", "74", "72", "58"],
      ans: "B",
      sol: "1st differences are 2, 4, 8, and 16, which double at every step (powers of 2). The next difference is 16 × 2 = 32, so the next term is 42 + 32 = 74.",
    },
    {
      level: "Medium",
      q: "Find the next term in the series: 121, 169, 289, 361, 529, ?",
      options: ["625", "729", "784", "841"],
      ans: "D",
      sol: "Take square roots: 11, 13, 17, 19, 23 — consecutive prime numbers (skipping composite 15 and 21). The next prime after 23 is 29, so the next term is 29^2 = 841.",
    },
    {
      level: "Hard",
      q: "Find the next term in the series: 2, 5, 12, 24, 42, ?",
      options: ["65", "67", "68", "70"],
      ans: "B",
      sol: "Build the difference table: 1st diffs are 3, 7, 12, 18. 2nd diffs are 7-3=4, 12-7=5, 18-12=6 (increasing by +1). Next 2nd diff = 7, next 1st diff = 18 + 7 = 25, and next term = 42 + 25 = 67.",
    },
    {
      level: "Hard",
      q: "Find the next term in the series: 4, 6, 9, 13.5, 20.25, ?",
      options: ["27.5", "29.25", "30.375", "31.125"],
      ans: "C",
      sol: "Check consecutive ratios: 6/4 = 1.5, 9/6 = 1.5, 13.5/9 = 1.5, 20.25/13.5 = 1.5. Every term is multiplied by 1.5 (3/2). So 20.25 × 1.5 = 20.25 + 10.125 = 30.375.",
    },
    {
      level: "Hard",
      q: "Find the next term in the series: 8, 5, 6, 10, 21, ?",
      options: ["53.5", "52.5", "43", "54"],
      ans: "A",
      sol: "The slight drop from 8 to 5 signals multiplication by 0.5. Check: 8×0.5 + 1 = 5, 5×1 + 1 = 6, 6×1.5 + 1 = 10, 10×2 + 1 = 21. Next step multiplies by 2.5 and adds 1: 21 × 2.5 + 1 = 52.5 + 1 = 53.5.",
    },
    {
      level: "Hard",
      q: "Find the next term in the series: 1, 4, 15, 64, 325, ?",
      options: ["1950", "1630", "1962", "1956"],
      ans: "D",
      sol: "The multiplier climbs by 1 each step: 1×2 + 2 = 4, 4×3 + 3 = 15, 15×4 + 4 = 64, 64×5 + 5 = 325. Next step: 325 × 6 + 6 = 1950 + 6 = 1956.",
    },
    {
      level: "Hard",
      q: "Identify the WRONG number in the series: 5, 11, 23, 47, 96, 191",
      options: ["47", "96", "191", "23"],
      ans: "B",
      sol: "Test the rule (prev × 2) + 1: 5×2+1=11, 11×2+1=23, 23×2+1=47, 47×2+1=95 (NOT 96!), and 95×2+1=191. Thus 96 is the single wrong number breaking both adjacent steps.",
    },
    {
      level: "Hard",
      q: "Identify the WRONG number in the series: 3, 5, 10, 21, 37, 63",
      options: ["10", "37", "21", "5"],
      ans: "C",
      sol: "Compute 1st differences: 2, 5, 11, 16, 26. Compare with n^2 + 1: 1^2+1=2, 2^2+1=5, 3^2+1=10, 4^2+1=17, 5^2+1=26. Notice 11 + 16 = 27 = 10 + 17! Replacing 21 with 10 + 10 = 20 makes 37 - 20 = 17, fixing the entire series.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Series Family", "Rule Formula", "Best Clue / Check"],
      rows: [
        ["AP / GP", "AP: +d  |  GP: ×r (including ×1.5, ×0.5)", "Constant difference vs constant ratio across ALL terms"],
        ["2nd / 3rd Diff", "Subtract adjacent terms until row is constant", "Works for any quadratic or cubic polynomial sequence"],
        ["Powers +/- k", "n^2 +/- k, n^3 +/- k, n^2 + n, n^3 - n", "Know 1..25 squares and 1..15 cubes instantly"],
        ["Primes & Fib", "2,3,5,7,11,13,17...  |  T_n = T_(n-1) + T_(n-2)", "Prime squares skip 15^2=225 and 21^2=441"],
        ["×a + b / Hybrid", "prev × k + c (k fixed or rising by 0.5 or 1)", "Dip from T1 to T2 hints strongly at ×0.5 first"],
        ["Alternating", "Two interleaved tracks OR alternating ops", "Split odd indices and even indices onto separate lines"],
        ["Wrong Number", "Repair term breaks TWO neighboring gaps", "Verify sum of the 2 bad gaps == sum of 2 expected gaps"],
      ],
      colWidths: [20, 40, 40],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "Pre-Test Checklist",
      items: [
        "Always check **at least 3 gaps** (or every given term) before locking in a rule.",
        "If stuck for 30 seconds, write the **1st difference row** immediately — over half of all series crack right there.",
        "Remember: `1` is not prime, and `9, 15, 21, 25, 27` are all composite.",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 02: LR_02_Alphabet_Series.pdf (20 MCQs)
// ===========================================================================

const LR_02 = {
  filename: "LR_02_Alphabet_Series.pdf",
  moduleTag: "MODULE 02",
  folderLabel: "2. Alphabet Series",
  title: "Alphabet Series",
  subtitle: "Master EJOTY positions, opposite letter pairs, cyclic wrap mod 26, letter clusters, repeating blocks, and alphanumeric strings.",
  keyOutcomes: [
    "Convert any letter A-Z to its number 1-26 (and reverse 27-pos) in under 2 seconds using EJOTY.",
    "Recall all 13 opposite letter pairs instantly using memorable anchor words.",
    "Handle cyclic wrap-around past Z or before A accurately without off-by-one slips.",
    "Solve repeating continuous-pattern strings (ab_ca_bc_) and mixed alphanumeric position questions systematically.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Turn every letter puzzle into simple integer arithmetic on a 26-letter circle.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "The secret to fast **alphabet series** is simple: stop thinking in letters and ==convert letters into numbers from 1 to 26==. Once `A=1, B=2, ..., Z=26`, every letter jump (`C -> F -> I -> L`) becomes an ordinary number series (`3, 6, 9, 12 -> +3 -> 15 = O`). Because the alphabet wraps around after `Z` back to `A`, think of all 26 letters arranged on a **26-hour circular clock**.",
    },
    {
      type: "bullets",
      items: [
        "**Forward rank (`A=1` to `Z=26`):** Count from left to right. Memorize **EJOTY** (`5, 10, 15, 20, 25`) or **CFILORUX** (`3, 6, 9, 12, 15, 18, 21, 24`) as stepping stones so you never count from `A`!",
        "**Reverse rank (`Z=1` to `A=26`):** Use `Reverse = 27 - Forward`. Example: `E` is `5` from left, so `27 - 5 = 22` from right.",
        "**Opposite pair rule:** Two letters are opposites whenever their **forward positions add up to 27** (`A(1) + Z(26) = 27`, `M(13) + N(14) = 27`).",
        "**Continuous patterns vs letter clusters:** Clusters like `AB, DE, GH` shift position-by-position; continuous strings like `ab_ca_bc_` repeat a short block of length `d` that divides the total string length.",
      ],
    },
    {
      type: "diagram",
      kind: "numberLine",
      fullWidth: true,
      height: 88,
      title: "Cyclic Alphabet Wrap-Around (Modulo 26 Ring Unrolled at Z -> A)",
      note: "Going past Z (26) subtracts 26 (e.g., Z + 3 = 29 -> 29 - 26 = 3 = C). Going below A (1) adds 26 (e.g., B - 5 = -3 -> -3 + 26 = 23 = W).",
      ticks: [
        { label: "W (23)" },
        { label: "X (24)" },
        { label: "Y (25)" },
        { label: "Z (26)", topLabel: "WRAP", highlight: true },
        { label: "A (1/27)", highlight: true },
        { label: "B (2/28)" },
        { label: "C (3/29)" },
        { label: "D (4/30)" },
      ],
      jumps: [
        { from: 3, to: 6, label: "+3 (Z->C)", highlight: true },
        { from: 5, to: 0, label: "-5 (B->W)", highlight: false },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.9,
      headers: ["Letter", "A", "B", "C", "D", "E*", "F", "G", "H", "I", "J*", "K", "L", "M"],
      rows: [
        ["Forward (1-13)", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13"],
        ["Reverse (27-p)", "26", "25", "24", "23", "22", "21", "20", "19", "18", "17", "16", "15", "14"],
        ["Opposite Pair", "Z", "Y", "X", "W", "V", "U", "T", "S", "R", "Q", "P", "O", "N"],
      ],
      colWidths: [16, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.9,
      headers: ["Letter", "N", "O*", "P", "Q", "R", "S", "T*", "U", "V", "W", "X", "Y*", "Z"],
      rows: [
        ["Forward (14-26)", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26"],
        ["Reverse (27-p)", "13", "12", "11", "10", "9", "8", "7", "6", "5", "4", "3", "2", "1"],
        ["Opposite Pair", "M", "L", "K", "J", "I", "H", "G", "F", "E", "D", "C", "B", "A"],
      ],
      colWidths: [16, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Position formulas, wrap-around arithmetic, alphanumeric counting shortcuts, and opposite-pair memory hooks.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Forward & Reverse Position Sum",
          formula: "Forward(L) + Reverse(L) = 27   =>   Reverse(L) = 27 - Forward(L)",
          why: "Because there are 26 letters, counting from both ends counts the target letter twice: 26 + 1 = 27.",
        },
        {
          name: "Cyclic Wrap-Around (Modulo 26)",
          formula: "If p > 26: subtract 26   |   If p <= 0: add 26   (repeat until 1 <= p <= 26)",
          why: "Since A follows Z in a closed loop of 26 letters, adding or subtracting 26 lands on the exact same letter.",
        },
        {
          name: "Alphanumeric Left / Right Counting Rules",
          formula: "Left then Right: ADD (L+R from Left) | Left then Left: SUB (L-L from Left) | R then R: SUB (from Right) | R then L: ADD (from Right)",
          why: "Opposite directions move farther from the starting end (add); same directions walk back toward it (subtract).",
        },
        {
          name: "Total Count Between Two Positions (L1 < L2)",
          formula: "Strictly between = (L2 - L1) - 1   |   Including both ends = (L2 - L1) + 1",
          why: "Example: between 4th and 8th lie 5th, 6th, 7th -> (8 - 4) - 1 = 3 elements (never 8 - 4 = 4!).",
        },
        {
          name: "Repeating Block Factor Rule",
          formula: "Block length d divides total string length N (e.g., N=12 -> test d=3, 4; N=16 -> test d=4)",
          why: "Equal repeating chunks partition the entire string cleanly with zero leftover characters.",
        },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.0,
      headers: ["Pair", "Memory Hook", "Sum", "Pair", "Memory Hook", "Sum", "Pair", "Memory Hook", "Sum"],
      rows: [
        ["A - Z", "A to Z", "1+26=27", "F - U", "FUll moon", "6+21=27", "K - P", "Key Pad", "11+16=27"],
        ["B - Y", "BYe", "2+25=27", "G - T", "Good Time", "7+20=27", "L - O", "LOve / LOck", "12+15=27"],
        ["C - X", "CruX / CoX", "3+24=27", "H - S", "High School", "8+19=27", "M - N", "MaN / MooN", "13+14=27"],
        ["D - W", "DoWn / DeW", "4+23=27", "I - R", "Indian Rail", "9+18=27", "EJOTY*", "5, 10, 15, 20, 25", "Anchors"],
        ["E - V", "EVening", "5+22=27", "J - Q", "Jack Queen", "10+17=27", "CFILORUX*", "3,6,9,12,15,18,21,24", "Multiples of 3"],
      ],
      colWidths: [8, 16, 9, 8, 16, 9, 8, 17, 9],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Step-by-step decoding strategies for every alphabet and alphanumeric series format.",
      fullWidth: true,
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 66,
      title: "3-Step Method for Continuous Repeating Patterns (e.g., a _ b _ c a _ b c _ a b)",
      steps: [
        { tag: "STEP 1", title: "Count Total Length N", sub: "Include letters + blanks" },
        { tag: "STEP 2", title: "Factor N into Chunks", sub: "12 -> 3×4 or 4×3" },
        { tag: "STEP 3", title: "Align & Compare", sub: "Stack chunks vertically", highlight: true },
        { tag: "STEP 4", title: "Read Blanks & Check", sub: "Verify cyclic/exact repeat" },
      ],
    },
    {
      type: "heading",
      text: "Type A: Single-Letter & Increasing-Gap Series",
      red: true,
    },
    {
      type: "text",
      text: "Replace every letter with its `1-26` number using EJOTY (`*` = marked anchor in table). Now check constant gaps (`+3, +3, +3`), growing gaps (`+1, +2, +3, +4`), prime gaps (`+2, +3, +5, +7`), or alternating jumps (`+4, -2, +4, -2`). Wrap around `26` cleanly whenever the sum exceeds `26` or drops to `0` or below.",
    },
    {
      type: "heading",
      text: "Type B: Letter-Cluster Series (Independent Column Rule)",
      red: true,
    },
    {
      type: "text",
      text: "For clusters like `AZ, CX, EV, GT, ?`, **never read a cluster as one whole word first**! Compare 1st letters separately (`A, C, E, G -> +2 -> I`), then 2nd letters separately (`Z, X, V, T -> -2 -> R`), giving `IR`. Also watch for **internal cluster rules** where letters inside a single cluster are opposites (`A-Z, C-X, E-V`) or spaced equally (`ACE, FHJ, KMO`).",
    },
    {
      type: "heading",
      text: "Type C: Continuous Repeating Series",
      red: true,
    },
    {
      type: "text",
      text: "Count total slots **including blanks** (`N`). Split into equal rows using a factor of `N` (try the number of distinct letters first — e.g., 3 distinct letters `a, b, c` suggests block length `3` or `6`). Watch for two twists: (1) **Exact repeat** (`abc | abc | abc`), and (2) **Cyclic shift** (`abc | bca | cab`) or **increasing repeat** (`ab | aab | aaab`).",
    },
    {
      type: "heading",
      text: "Type D: Mixed Alphanumeric Series",
      red: true,
    },
    {
      type: "text",
      text: "For terms like `B2, E5, H8, K11, ?`, solve the **letter track** and **number track** independently — notice whether the number directly equals the letter's EJOTY rank, its reverse rank, or follows its own progression. For long symbol strings (`R @ 4 K # 9 ...`), apply the `L/R` rule FIRST to locate the single target index, then count carefully once!",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples spanning EJOTY gaps, wrap-around, clusters, repeating blocks, and alphanumeric strings.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Increasing Gap Single-Letter Series",
          level: "Easy",
          q: "Find the next letter: `C, D, F, I, M, ?`",
          steps: [
            "Convert using EJOTY: `C=3, D=4, F=6, I=9, M=13`.",
            "Differences: `+1, +2, +3, +4` -> next difference is `+5`.",
            "Position `13 + 5 = 18` -> `R` (3 after O=15).",
          ],
          ans: "R",
        },
        {
          title: "Cyclic Wrap-Around Past Z",
          level: "Easy",
          q: "Find the next letter: `P, T, X, B, F, ?`",
          steps: [
            "Convert: `P=16, T=20, X=24, B=2, F=6`.",
            "Check gap mod 26: `16+4=20`, `20+4=24`, `24+4=28 -> 28-26=2 (B)`, `2+4=6 (F)`.",
            "Next position: `6 + 4 = 10` -> `J`.",
          ],
          ans: "J",
        },
        {
          title: "3-Letter Cluster (Independent Tracks)",
          level: "Medium",
          q: "Find the next cluster: `ACE, FHK, KMQ, ?`",
          steps: [
            "1st letters: `A(1), F(6), K(11)` -> `+5` -> `16 = P`.",
            "2nd letters: `C(3), H(8), M(13)` -> `+5` -> `18 = R`.",
            "3rd letters: `E(5), K(11), Q(17)` -> `+6` -> `23 = W`.",
          ],
          ans: "PRW",
        },
        {
          title: "Continuous Repeating Pattern",
          level: "Medium",
          q: "Fill the blanks: `a_bc_abc_ab_` (length 12)",
          steps: [
            "Total slots = `12` (including 4 blanks). With 3 distinct letters `a, b, c`, test block length `3` vs `4`.",
            "Split into 3 groups of 4: `a _ b c | _ a b c | _ a b _`.",
            "Compare matching columns: col 1 = `a, _, _` -> `a`; col 2 = `_, a, a` -> `a`; col 4 = `c, c, _` -> `c`. Every group is `aabc`: `a[a]bc | [a]abc | [a]ab[c]`.",
          ],
          ans: "aaac",
        },
        {
          title: "Opposite-Pair Letter Cluster",
          level: "Hard",
          q: "Find the next cluster: `BY, EV, HS, KP, ?`",
          steps: [
            "Notice 1st + 2nd sum = `2+25=27`, `5+22=27`, `8+19=27`, `11+16=27` (all opposite pairs!).",
            "1st letters: `B(2), E(5), H(8), K(11)` -> `+3` -> `14 = N`.",
            "Opposite of `N(14)` is `27 - 14 = 13 = M`. Cluster = `NM`.",
          ],
          ans: "NM",
        },
        {
          title: "Alphanumeric Position Rule",
          level: "Hard",
          q: "Find the missing term in: `C6, F12, I18, L24, ?`",
          steps: [
            "Letter track: `C(3), F(6), I(9), L(12)` -> `+3` -> `15 = O`.",
            "Number track: `6, 12, 18, 24` -> notice each number is `2 × Forward(letter)` (`3×2=6, 6×2=12...`).",
            "Next number = `15 × 2 = 30` (also `24 + 6 = 30`).",
          ],
          ans: "O30",
        },
      ],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "High-speed alphabet hacks and the classic off-by-one errors to eliminate permanently.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Write EJOTY + positions once on scratch paper:** `E5 J10 O15 T20 Y25` cuts lookup time to zero for every question.",
        "**Eliminate via 1st letter only:** In cluster MCQs, often 2 or 3 options have a wrong 1st letter — check the last letter second to finish in 5 seconds!",
        "**Quick opposite check:** Two letters are opposites iff their ranks sum to `27` (odd number! So one is always odd and one even).",
        "**Wrap shortcut for negative shifts:** `B - 5`: count `2` down to `Z(26)` -> remaining `3` down from `Z`: `26 - 3 = 23 = W`.",
        "**For `L/R` strings:** Memorize **Opposite = ADD, Same = SUB**, keeping the anchor end named FIRST in the sentence.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "Common Mistakes to Avoid",
      items: [
        "**Subtracting from 26 instead of 27:** Reverse position of `A(1)` is `27 - 1 = 26 (Z)`, NOT `26 - 1 = 25 (Y)`!",
        "**Off-by-one on cyclic wrap:** `Z + 1` is `A` (1), NOT `B`. `26 + 4 = 30 -> 30 - 26 = 4 (D)` — subtract `26`, never `25`.",
        "**Skipping blanks when counting N:** In `ab_ca_bc`, length `N` is `8` (6 letters + 2 blanks), never `6`.",
        "**Forgetting cyclic shifts in repeating strings:** If `abc | abc` fails, test `abc | bca | cab` before giving up.",
        "**Counting inclusive vs between:** Letters strictly BETWEEN `E(5)` and `J(10)` are `F, G, H, I` (`4`), NOT `10 - 5 = 5`.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Question Clue", "Fastest Technique", "Example Check"],
      rows: [
        ["Letters paired like AZ, GT, KP", "Check if pos1 + pos2 == 27 (opposite pairs)", "K(11) + P(16) = 27 -> opposite"],
        ["Position goes > 26 or <= 0", "Subtract or add 26 repeatedly until 1..26", "X(24) + 5 = 29 -> 29 - 26 = 3 (C)"],
        ["Blank-filled lowercase string", "Count total N; stack factor-sized rows vertically", "N=12 -> test 3×4 and 4×3 blocks"],
        ["'6th to the right of 9th from left'", "Opposite ends -> ADD: 9 + 6 = 15th from LEFT", "Same end ('left of left') -> SUBTRACT"],
        ["Letter + number pairs (C6, F12...)", "Solve letter track and number track independently", "Also test if number = pos or 27 - pos"],
      ],
      colWidths: [28, 38, 34],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Using EJOTY positions, what is the forward position of letter Q?",
      options: ["17", "16", "18", "19"],
      ans: "A",
      sol: "Anchor at O = 15. Count two steps forward: P = 16, Q = 17. (Check reverse: 27 - 17 = 10, matching Q's opposite J = 10.)",
    },
    {
      level: "Easy",
      q: "Find the next letter in the series: B, E, H, K, N, ?",
      options: ["P", "Q", "R", "S"],
      ans: "B",
      sol: "Convert to numbers: B=2, E=5, H=8, K=11, N=14. Each step adds +3. So 14 + 3 = 17, which is Q.",
    },
    {
      level: "Easy",
      q: "Find the next letter in the series: Z, W, T, Q, N, ?",
      options: ["M", "J", "K", "L"],
      ans: "C",
      sol: "Convert to numbers: Z=26, W=23, T=20, Q=17, N=14. Each step subtracts 3. So 14 - 3 = 11, which is K.",
    },
    {
      level: "Easy",
      q: "Which letter is the opposite pair of G in the standard alphabet?",
      options: ["S", "U", "R", "T"],
      ans: "D",
      sol: "Opposite pairs sum to 27. G = 7, so its opposite is 27 - 7 = 20, which is T (memory hook: Good Time).",
    },
    {
      level: "Easy",
      q: "What is the position of the letter H when counted from the RIGHT (Z = 1)?",
      options: ["18", "19", "20", "17"],
      ans: "B",
      sol: "Forward position of H is 8. Reverse position = 27 - 8 = 19.",
    },
    {
      level: "Easy",
      q: "Find the next letter with cyclic wrap-around: V, Y, B, E, ?",
      options: ["H", "G", "I", "F"],
      ans: "A",
      sol: "Convert: V=22, Y=25, B=2 (25+3=28 -> 28-26=2), E=5. Adding +3 each time gives 5 + 3 = 8, which is H.",
    },
    {
      level: "Easy",
      q: "Find the next letter in the series: A, C, F, J, O, ?",
      options: ["T", "V", "U", "W"],
      ans: "C",
      sol: "Convert: A=1, C=3, F=6, J=10, O=15. Differences grow by +1: +2, +3, +4, +5. Next difference is +6: 15 + 6 = 21, which is U.",
    },
    {
      level: "Medium",
      q: "Find the next letter cluster: BD, EG, HJ, KM, ?",
      options: ["NP", "NO", "MO", "NQ"],
      ans: "A",
      sol: "1st letters: B(2), E(5), H(8), K(11) -> +3 -> 14 = N. 2nd letters: D(4), G(7), J(10), M(13) -> +3 -> 16 = P. Result: NP.",
    },
    {
      level: "Medium",
      q: "Find the next letter cluster: AZ, CX, EV, GT, ?",
      options: ["HQ", "IR", "IS", "JR"],
      ans: "B",
      sol: "1st letters: A(1), C(3), E(5), G(7) -> +2 -> 9 = I. 2nd letters: Z(26), X(24), V(22), T(20) -> -2 -> 18 = R. Check opposite: 9 + 18 = 27! Result: IR.",
    },
    {
      level: "Medium",
      q: "Move 7 steps backward cyclically from D. Where do you land?",
      options: ["U", "V", "X", "W"],
      ans: "D",
      sol: "D = 4. Moving 7 backward gives 4 - 7 = -3. Since -3 <= 0, add 26: -3 + 26 = 23, which is W. (Check: W->X->Y->Z->A->B->C->D is 7 steps.)",
    },
    {
      level: "Medium",
      q: "Fill the blanks in order: a _ c a b _ a _ c a b _",
      options: ["bbcc", "bcac", "bccb", "bcbc"],
      ans: "D",
      sol: "Count total length: 12 slots (8 letters + 4 blanks). Split into 4 blocks of 3: a_c | ab_ | a_c | ab_. Comparing matching columns shows every block is 'abc': a[b]c | ab[c] | a[b]c | ab[c]. Blanks in order: b, c, b, c -> bcbc.",
    },
    {
      level: "Medium",
      q: "Find the next term: B4, E9, H16, K25, ?",
      options: ["M36", "N36", "N49", "O36"],
      ans: "B",
      sol: "Letter track: B(2), E(5), H(8), K(11) -> +3 -> 14 = N. Number track: 4 (2^2), 9 (3^2), 16 (4^2), 25 (5^2) -> next is 6^2 = 36. Combining gives N36.",
    },
    {
      level: "Medium",
      q: "In A-Z, which letter is 6th right of 8th from the left?",
      options: ["M", "O", "N", "L"],
      ans: "C",
      sol: "Opposite directions (right of left) -> ADD: 8 + 6 = 14th from the left. Using EJOTY (O=15), the 14th letter is N.",
    },
    {
      level: "Medium",
      q: "How many letters lie strictly between F and Q?",
      options: ["10", "11", "9", "12"],
      ans: "A",
      sol: "F = 6 and Q = 17. Letters strictly between = (17 - 6) - 1 = 10. (They are G, H, I, J, K, L, M, N, O, P.)",
    },
    {
      level: "Hard",
      q: "Find the next 3-letter cluster: ACE, GIK, MOQ, ?",
      options: ["SUX", "TVX", "SUV", "SUW"],
      ans: "D",
      sol: "1st letters: A(1), G(7), M(13) -> +6 -> 19 = S. 2nd letters: C(3), I(9), O(15) -> +6 -> 21 = U. 3rd letters: E(5), K(11), Q(17) -> +6 -> 23 = W. Result: SUW.",
    },
    {
      level: "Hard",
      q: "Find the next cluster: ZXB, WUE, TRH, ?",
      options: ["QOK", "QOL", "RPK", "QPK"],
      ans: "A",
      sol: "1st track: Z(26), W(23), T(20) -> -3 -> 17 = Q. 2nd track: X(24), U(21), R(18) -> -3 -> 15 = O. 3rd track: B(2), E(5), H(8) -> +3 -> 11 = K. Combining gives QOK.",
    },
    {
      level: "Hard",
      q: "Fill the cyclic block blanks: a b _ b c _ _ a b",
      options: ["ccb", "cca", "cac", "cba"],
      ans: "C",
      sol: "Total length = 9 (6 letters + 3 blanks). Factor 9 into 3 blocks of 3: ab_ | bc_ | _ab. This is a cyclic shift of 'abc': block 1 is ab[c] (abc), block 2 is bc[a] (bca), and block 3 is [c]ab (cab). Blanks in order: c, a, c -> cac.",
    },
    {
      level: "Hard",
      q: "In Z..A reversed, which is 5th left of 9th from right?",
      options: ["M", "N", "L", "O"],
      ans: "B",
      sol: "In the reversed alphabet Z, Y, ..., B, A, the RIGHT end is A. Opposite directions (left of right) -> ADD: 9 + 5 = 14th from the right (A-end). Counting 14 letters from A gives N (since A=1, ..., N=14).",
    },
    {
      level: "Hard",
      q: "Find the next term: D23, H19, L15, P11, ?",
      options: ["T8", "S7", "U7", "T7"],
      ans: "D",
      sol: "Letter track: D(4), H(8), L(12), P(16) -> +4 -> 20 = T. Number track: 23, 19, 15, 11 -> notice each number equals the reverse position (27 - Forward): 27-4=23, 27-8=19, 27-12=15, 27-16=11. So for T(20), number = 27 - 20 = 7. Result: T7.",
    },
    {
      level: "Hard",
      q: "Find the next term: A1Z, D4W, I9R, P16K, ?",
      options: ["Y25B", "Y24B", "X25C", "Z26A"],
      ans: "A",
      sol: "Look at the numbers first: 1, 4, 9, 16 are consecutive squares (1^2, 2^2, 3^2, 4^2), so the next number is 5^2 = 25. First letter equals that forward rank: 25 = Y. Last letter is its opposite pair (27 - pos): 27 - 25 = 2 = B. Result: Y25B.",
    },
    {
      level: "Easy",
      q: "Which letter is 5th to the left of M in A-Z?",
      options: ["G", "I", "H", "F"],
      ans: "C",
      sol: "Using EJOTY, M = 13 (3 after J = 10). Moving 5 steps to the left subtracts 5: 13 - 5 = 8, which is H.",
    },
    {
      level: "Medium",
      q: "In `A 4 K @ 7 M # 2 P $ 9 R`, which element is 3rd left of 4th from right?",
      options: ["#", "M", "2", "7"],
      ans: "B",
      sol: "Opposite directions (left of right) -> ADD: 4 + 3 = 7th from the right end. Counting from the right: R(1), 9(2), $(3), P(4), 2(5), #(6), M(7). Thus the element is M.",
    },
    {
      level: "Hard",
      q: "Fill the 4-block pattern: a b _ d _ b c d a _ c _ a b c d",
      options: ["cbad", "acbd", "cabd", "cbda"],
      ans: "C",
      sol: "Total length = 16 (12 letters + 4 blanks). Factor 16 into 4 blocks of 4: ab_d | _bcd | a_c_ | abcd. The complete 4th block reveals the repeating unit 'abcd'. Filling blanks: ab[c]d | [a]bcd | a[b]c[d] | abcd -> cabd.",
    },
    {
      level: "Hard",
      q: "Find the next cluster: AZB, CXD, EVF, GTH, ?",
      options: ["IRK", "IQJ", "ISJ", "IRJ"],
      ans: "D",
      sol: "Track each position independently: 1st letters A(1), C(3), E(5), G(7) -> +2 -> 9 = I. 2nd letters Z(26), X(24), V(22), T(20) -> -2 -> 18 = R (opposite of I). 3rd letters B(2), D(4), F(6), H(8) -> +2 -> 10 = J. Result: IRJ.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Tool / Rule", "Formula / Anchor", "Use Case"],
      rows: [
        ["EJOTY Anchors", "E=5, J=10, O=15, T=20, Y=25", "Instant forward position lookup"],
        ["CFILORUX", "3, 6, 9, 12, 15, 18, 21, 24", "Every 3rd letter for fast ±3 jumps"],
        ["Reverse & Opposite", "Reverse = 27 - Forward  |  Opp sum = 27", "Reverse rankings & pairs (A-Z, M-N)"],
        ["Cyclic Wrap", "p > 26: p - 26  |  p <= 0: p + 26", "Shifts passing Z or before A"],
        ["Alphanumeric L/R", "Opposite ends -> ADD  |  Same end -> SUB", "Finding element X relative to Y"],
        ["Repeating Blocks", "Count total N (incl. blanks), factor N", "Split into exact or cyclic equal rows"],
      ],
      colWidths: [22, 40, 38],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "Pre-Test Checklist",
      items: [
        "Jot down **EJOTY = 5, 10, 15, 20, 25** before starting alphabet questions.",
        "Always check **reverse/opposite sum = 27** (never 26) when pairs look symmetric.",
        "For repeating blocks, include **every blank** inside total length `N` and test cyclic shifts (`abc | bca | cab`) too.",
      ],
    },
  ],
};


// ===========================================================================
// MODULE 03: LR_03_Coding_and_Decoding.pdf (20 MCQs)
// ===========================================================================

const LR_03 = {
  filename: "LR_03_Coding_and_Decoding.pdf",
  moduleTag: "MODULE 03",
  folderLabel: "3. Coding & Decoding",
  title: "Coding and Decoding",
  subtitle: "Solve letter shifts, reverse and opposite substitutions, number-sum codes, fictitious language puzzles, word swaps, and symbol matrices.",
  keyOutcomes: [
    "Identify shift, reversal, cross-pairing, and opposite-letter rules systematically using a 4-step pipeline.",
    "Encode and decode word-to-number puzzles using forward/reverse sums, vowels, and digit reductions.",
    "Eliminate shared words quickly in fictitious-language (statement-comparison) coding puzzles.",
    "Avoid the #1 trap in substitution coding ('A is called B') and decode matrix/symbol tables cleanly.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Treat every coding problem as finding the hidden rule that transforms an input into an output.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "**Coding** converts a plain word, number, or sentence into a secret pattern using a consistent rule. **Decoding** applies the **same rule** (or its exact inverse) to convert a new word or recover the original message. You never need to guess wildly — test structural clues from **simplest to most complex** until every single character of the given example matches 100%.",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 68,
      title: "Systematic Pattern-Detection Pipeline for Word Coding",
      note: "Always verify the rule on ALL given examples before applying it to the target word (especially checking whether you must ENCODE or DECODE).",
      steps: [
        { tag: "STEP 1", title: "Compare Lengths", sub: "Same count -> 1-to-1 map" },
        { tag: "STEP 2", title: "Direct / Reverse Shift", sub: "Check +/-k or reversed order", highlight: true },
        { tag: "STEP 3", title: "Opposite Pairs", sub: "Check pos1 + pos2 == 27" },
        { tag: "STEP 4", title: "Split / Cross / Math", sub: "Halves, vowel rules, sums" },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Coding Family", "How to Spot It Immediately", "Mini Example", "Core Rule"],
      rows: [
        ["Letter Shift (+/-k)", "Same length; letters sit near originals", "CAT -> FDW", "Each letter +3 (3->6, 1->4, 20->23)"],
        ["Reversed + Shift", "1st input letter matches LAST code letter", "DOG -> HPE", "Reverse GOD first, then +1"],
        ["Opposite Pair Code", "Ranks sum to 27 (A<->Z, M<->N)", "CAT -> XZG", "pos -> 27 - pos (3->24, 1->26, 20->7)"],
        ["Word-to-Number", "Word becomes 1 number or digit string", "CAB -> 6", "Forward sum: 3 + 1 + 2 = 6"],
        ["Fictitious Language", "3-4 short sentences mapped to fake words", "'red pen' -> 'da ri'", "Cancel shared words across sentences"],
        ["Substitution ('is called')", "Chain of 'X is called Y, Y is called Z...'", "'sky is blue', blue=green", "Pick real answer, step FORWARD once"],
        ["Matrix / Symbol", "Letters mapped to @, #, %, $ or (row, col)", "A=@, E=#, T=$ -> EAT=#@$", "Read row first, then column (or lookup)"],
      ],
      colWidths: [21, 29, 24, 26],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Exact mathematical rules behind letter shifts, number codes, language elimination, and matrix lookups.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Forward Shift vs Decode Inverse",
          formula: "Encode: CodePos = wrap26(PlainPos + k)   |   Decode: PlainPos = wrap26(CodePos - k)",
          why: "Always check which direction the question asks! Decoding a word that is 'written as' requires subtracting k.",
        },
        {
          name: "Opposite Substitution & Self-Inverse Property",
          formula: "Opp(L) = 27 - pos(L)   =>   Opp(Opp(L)) = L",
          why: "Opposite pairs are symmetric: encoding and decoding use the exact same lookup table.",
        },
        {
          name: "Word-to-Number Common Recipes",
          formula: "1) Sum(pos)   2) Sum(27 - pos)   3) Sum(pos) × len(word)   4) vowel/consonant split",
          why: "If the code number is small (15-90), try Sum(pos). If very large (100-500), test Sum(pos) × length or Sum(reverse).",
        },
        {
          name: "Substitution Coding ('is called' vs 'means')",
          formula: "'A is called B': real answer A -> final code B (1 step RIGHT)  |  'A means B': B represents A (read carefully!)",
          why: "In 'is called' chains, names are renamed forward: the object keeps its real identity but gets the new label next to it.",
        },
        {
          name: "Common-Word Set Intersection",
          formula: "If Sentence1 AND Sentence2 share EXACTLY one word W and one code C  =>  W = C",
          why: "Order of code words is usually scrambled! Only set intersection guarantees a unique match.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Deep walkthroughs of cross-coding, fictitious sentences, symbol conditions, and matrix lookup tables.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Cross / Half-Reversal Letter Coding",
      red: true,
    },
    {
      type: "text",
      text: "If a 6-letter word refuses to match straight left-to-right, check **diagonal swapping** inside pairs (`1<->2, 3<->4, 5<->6`) or **splitting into two halves** (`1-2-3` reversed, `4-5-6` reversed), often followed by a small shift (`+1` or `-1`). Always write input letters directly **above** code letters and draw lines connecting matching shifts.",
    },
    {
      type: "heading",
      text: "Type B: Fictitious Language (Chinese Coding)",
      red: true,
    },
    {
      type: "text",
      text: "Never assume the **1st word maps to the 1st code**! Codes are deliberately shuffled. Draw quick shapes around repeated words across lines (circle in line 1 & 2, underline in line 2 & 3, box in line 1 & 3) and match the exact same shapes on the code side. Any leftover single word in a line equals its leftover single code!",
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 7.0,
      headers: ["Statement", "Code Words", "Elimination Result"],
      rows: [
        ["fast [blue] (sky)", "pa [lo] (mi)", "fast = pa (leftover)"],
        ["[blue] ocean {wave}", "[lo] ka {zi}", "ocean = ka (leftover)"],
        ["(sky) {wave} calm", "(mi) {zi} tu", "calm = tu (leftover)"],
      ],
      colWidths: [34, 30, 36],
    },
    {
      type: "heading",
      text: "Type C: Matrix & Conditional Symbol Coding",
      red: true,
    },
    {
      type: "text",
      text: "In **matrix coding**, each letter is written as a 2-digit coordinate `(Row, Column)` — check the problem statement to verify **Row-first** (standard). A single letter can appear multiple times in the grid, so check every option's coordinates against the grid until all letters match.",
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 7.0,
      headers: ["Row \\ Col", "0", "1", "2", "3", "4"],
      rows: [
        ["0", "A", "E", "N", "P", "R"],
        ["1", "N", "R", "A", "E", "P"],
        ["2", "E", "P", "R", "N", "A"],
      ],
      colWidths: [20, 16, 16, 16, 16, 16],
    },
    {
      type: "heading",
      text: "Type D: Direct Symbol Lookup & Vowel/Consonant Rules",
      red: true,
    },
    {
      type: "text",
      text: "In **conditional symbol coding**, first replace each letter using the lookup table, then check **IF-conditions** listed below (e.g., *'If both 1st and last letters are vowels, interchange their codes'*). Read ALL conditions before finalizing — two conditions rarely collide, and checking **1st/last letters** catches 90% of overrides instantly.",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six complete solved problems covering letter shifts, opposites, sums, languages, swaps, and matrix coding.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Progressive Letter Shift",
          level: "Easy",
          q: "If `GAME` is coded as `HCPI`, how is `NOTE` coded?",
          steps: [
            "Compare positions: `G(7)->H(8)` (+1), `A(1)->C(3)` (+2), `M(13)->P(16)` (+3), `E(5)->I(9)` (+4).",
            "Apply `+1, +2, +3, +4` to `NOTE`: `N(14)+1=O(15)`, `O(15)+2=Q(17)`, `T(20)+3=W(23)`, `E(5)+4=I(9)`.",
            "Result: `OQWI`.",
          ],
          ans: "OQWI",
        },
        {
          title: "Opposite-Pair Substitution",
          level: "Easy",
          q: "In a code, `COLD` is written as `XLOW`. How is `WARM` written?",
          steps: [
            "Check sums: `C(3)+X(24)=27`, `O(15)+L(12)=27`, `L(12)+O(15)=27`, `D(4)+W(23)=27` — exact opposite pairs!",
            "Map `WARM`: `W(23)->4(D)`, `A(1)->26(Z)`, `R(18)->9(I)`, `M(13)->14(N)`.",
            "Result: `DZIN`.",
          ],
          ans: "DZIN",
        },
        {
          title: "Word-to-Number (Sum of Forward Positions)",
          level: "Medium",
          q: "If `CAT = 24` and `BAT = 23`, find the code for `DOG`.",
          steps: [
            "Sum forward ranks: `CAT = 3 + 1 + 20 = 24` (matches!). `BAT = 2 + 1 + 20 = 23` (matches!).",
            "Compute `DOG`: `D(4) + O(15) + G(7) = 26`.",
          ],
          ans: "26",
        },
        {
          title: "Reverse Word + Constant Shift",
          level: "Medium",
          q: "If `MINT` is coded as `UOJN`, how is `BOOK` coded?",
          steps: [
            "Direct shift fails (`M->U` is +8, `I->O` is +6). Try **reversing `MINT` first** -> `TNIM`.",
            "Check `TNIM -> UOJN`: `T->U` (+1), `N->O` (+1), `I->J` (+1), `M->N` (+1)! Exact match!",
            "Reverse `BOOK` -> `KOOB`. Shift each letter by `+1`: `K->L, O->P, O->P, B->C`.",
          ],
          ans: "LPPC",
        },
        {
          title: "Substitution Chain ('is called')",
          level: "Hard",
          q: "If `white` is called `blue`, `blue` is called `red`, `red` is called `yellow`, and `yellow` is called `green`, what is the colour of **human blood** in this code?",
          steps: [
            "Real-world answer: human blood is **`red`**.",
            "Look strictly ONE step forward from `red`: '`red` is called `yellow`'.",
            "Stop immediately — never chain a second step to `green`!",
          ],
          ans: "yellow",
        },
        {
          title: "Using the Matrix Table Above",
          level: "Hard",
          q: "Using the 3×5 matrix above (Row first, then Column), which code sequence represents `PAN`?",
          steps: [
            "Valid codes for `P`: `03, 14, 21`.",
            "Valid codes for `A`: `00, 12, 24`.",
            "Valid codes for `N`: `02, 10, 23`. One valid encoding is `03, 12, 23`.",
          ],
          ans: "03, 12, 23",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Speed checks for coded words and the exact misreads that fool beginners.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Check first-to-first AND first-to-last together:** In 2 seconds you tell whether a code is straight or reversed.",
        "**Spot opposite pairs by sum = 27:** Whenever `M` becomes `N` or `A` becomes `Z`, test `27 - pos` across the whole word first.",
        "**Two-letter sum check for numbers:** If `word -> big number` (`200+`), divide the number by the letter count — it often reveals `Sum(pos) × len` immediately!",
        "**Eliminate matrix options right-to-left:** In MCQs, distractors usually slip the LAST letter's coordinate so you skip checking it.",
        "**Check vowels separately:** If consonants shift `+1` while vowels look weird (`A->E, E->I, I->O`), vowels are shifting along `A-E-I-O-U`!",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "Common Mistakes to Avoid",
      items: [
        "**Chaining multiple steps in 'is called':** If `red` is called `yellow` and `yellow` is called `green`, blood is `yellow` — NEVER `green`!",
        "**Matching word order in fictitious language:** The 1st word almost never corresponds to the 1st code token; always use **common-word intersection**.",
        "**Forgetting encode vs decode direction:** If `X` is coded as `Y` (+3), asking *'which word is decoded from Z?'* requires **-3**, not +3!",
        "**Swapping row and column in matrix:** Confirm whether the question uses `(Row, Col)` or `(Col, Row)` before checking options.",
        "**Ignoring conditional overrides:** In symbol coding, never skip the bulleted `IF` rules at the bottom of the question.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Clue in Question", "Rule to Test First", "Watch-Out"],
      rows: [
        ["First letter maps close to LAST code letter", "Reverse word, then apply +/-k", "Verify middle letters too"],
        ["Single number code around 20-80", "Sum of forward positions (or reverse)", "Check if multiplied by vowel/letter count"],
        ["3+ sentences with nonsense words", "Intersect shared words & shared codes", "Scrambled order -> ignore left-to-right spot"],
        ["'A is called B, B is called C'", "Real answer -> 1 hop right", "Never follow the chain past 1 hop"],
        ["Word + table of symbols + IF rules", "Apply lookup, then run IF rules top-down", "Check 1st & last letter vowels/consonants"],
      ],
      colWidths: [32, 36, 32],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "In a certain code, `LAMP` is written as `MBNQ`. How is `DESK` written in that code?",
      options: ["EFTL", "EFTM", "DFTL", "EGSK"],
      ans: "A",
      sol: "Each letter shifts forward by +1: L->M, A->B, M->N, P->Q. Applying +1 to DESK: D->E, E->F, S->T, K->L, giving EFTL.",
    },
    {
      level: "Easy",
      q: "If `FISH` is coded as `EHRG`, how is `BIRD` coded?",
      options: ["AHQE", "AHQC", "CJSE", "AGQC"],
      ans: "B",
      sol: "Each letter shifts backward by -1: F->E, I->H, S->R, H->G. Applying -1 to BIRD: B->A, I->H, R->Q, D->C, giving AHQC.",
    },
    {
      level: "Easy",
      q: "If `PEN` is coded as `KVM` (opposite letter pairs), how is `INK` coded?",
      options: ["RNP", "QMP", "RMP", "SMQ"],
      ans: "C",
      sol: "Check opposite sum = 27: P(16)+K(11)=27, E(5)+V(22)=27, N(14)+M(13)=27. For INK: I(9)->18(R), N(14)->13(M), K(11)->16(P), giving RMP.",
    },
    {
      level: "Easy",
      q: "If `BAD = 7` and `ACE = 9`, what is the code for `FAD`?",
      options: ["12", "10", "13", "11"],
      ans: "D",
      sol: "Sum forward alphabet ranks: BAD = 2+1+4 = 7; ACE = 1+3+5 = 9. Therefore, FAD = F(6)+A(1)+D(4) = 11.",
    },
    {
      level: "Easy",
      q: "In a code, `STOP` is written as `POTS`. How is `STAR` written in the same code?",
      options: ["TSRA", "RATS", "ARTS", "TARS"],
      ans: "B",
      sol: "The letters of the word are simply reversed: S-T-O-P becomes P-O-T-S. Reversing S-T-A-R gives R-A-T-S.",
    },
    {
      level: "Easy",
      q: "If `sky` is called `sea`, `sea` is called `water`, `water` is called `air`, and `air` is called `cloud`, where do **fish** swim?",
      options: ["water", "air", "sea", "cloud"],
      ans: "B",
      sol: "In reality, fish swim in water. Looking strictly one step forward in the renaming chain: 'water is called air'. Therefore the answer is air.",
    },
    {
      level: "Easy",
      q: "In a symbol code, `R=4, A=1, T=7, E=9`. How is `TEAR` written?",
      options: ["7194", "7941", "7914", "9714"],
      ans: "C",
      sol: "Direct substitution: T->7, E->9, A->1, R->4. Concatenating in order gives 7914.",
    },
    {
      level: "Medium",
      q: "If `CODE` is coded as `EQFG`, how is `BYTE` coded?",
      options: ["DAVG", "DAVF", "DZVG", "CBVG"],
      ans: "A",
      sol: "Check shifts: C(3)->E(5) [+2], O(15)->Q(17) [+2], D(4)->F(6) [+2], E(5)->G(7) [+2]. Apply +2 to BYTE: B->D, Y(25)+2=27->A(1), T->V, E->G, giving DAVG.",
    },
    {
      level: "Medium",
      q: "If `WORD` is coded as `XNSC` using an alternating shift (+1, -1, +1, -1), how is `PLAN` coded?",
      options: ["QMBM", "QKBM", "QKAN", "OKBM"],
      ans: "B",
      sol: "Check WORD -> XNSC: W(+1)=X, O(-1)=N, R(+1)=S, D(-1)=C. Apply (+1, -1, +1, -1) to PLAN: P+1=Q, L-1=K, A+1=B, N-1=M -> QKBM.",
    },
    {
      level: "Medium",
      q: "If `PLANE` is coded as `QNDRJ`, how is `TRAIN` coded?",
      options: ["UTELR", "UTEMS", "UTDMR", "UTDMS"],
      ans: "D",
      sol: "Verify PLANE -> QNDRJ: P(+1)=Q, L(+2)=N, A(+3)=D, N(+4)=R, E(+5)=J. Apply (+1, +2, +3, +4, +5) to TRAIN: T+1=U, R+2=T, A+3=D, I+4=M, N+5=S -> UTDMS.",
    },
    {
      level: "Medium",
      q: "In a fictitious language: 'red pen box' = 'da ko ri'; 'big red bag' = 'fu da ne'; 'pen and bag' = 'ri su ne'. What is the code for 'box'?",
      options: ["da", "ri", "ne", "ko"],
      ans: "D",
      sol: "Compare line 1 & line 2: shared word 'red' = shared code 'da'. Compare line 1 & line 3: shared word 'pen' = shared code 'ri'. In line 1 ('red pen box' = 'da ko ri'), the only remaining word is 'box' and the only remaining code is 'ko'.",
    },
    {
      level: "Medium",
      q: "If `HI = 34` and `GO = 44`, what is the code for `NO`?",
      options: ["56", "58", "60", "54"],
      ans: "B",
      sol: "Check Sum(forward positions) × 2: HI = (8+9)×2 = 17×2 = 34; GO = (7+15)×2 = 22×2 = 44. For NO: N(14)+O(15) = 29, then 29 × 2 = 58.",
    },
    {
      level: "Medium",
      q: "In a code that reverses the word and shifts each letter +1 (so `ROAD` becomes `EBPS`), which word is decoded from `FMPO`?",
      options: ["MEND", "NOEL", "NOLE", "LEON"],
      ans: "C",
      sol: "To decode FMPO, invert both steps in reverse order. First subtract 1 from each letter: F->E, M->L, P->O, O->N giving ELON. Then reverse ELON to get NOLE. Verify: reverse NOLE = ELON, shift +1 = FMPO.",
    },
    {
      level: "Medium",
      q: "Using **reverse positions** (`Z=1, Y=2, ..., A=26`), if `CAB = 75`, what is the code for `BED`?",
      options: ["72", "74", "70", "68"],
      ans: "C",
      sol: "Reverse rank = 27 - forward. Verify CAB: C(27-3=24) + A(27-1=26) + B(27-2=25) = 75. For BED: B(25) + E(22) + D(23) = 70.",
    },
    {
      level: "Hard",
      q: "In a fictitious language: 'good work pays' = 'xa me to'; 'work brings joy' = 'me bi ru'; 'pays joy well' = 'to ru li'. Which pair represents 'good well' (in any order)?",
      options: ["xa li", "xa bi", "me li", "to bi"],
      ans: "A",
      sol: "Line 1 & 2 share 'work' = 'me'. Line 1 & 3 share 'pays' = 'to'. Line 2 & 3 share 'joy' = 'ru'. Leftover in line 1: 'good' = 'xa'. Leftover in line 3: 'well' = 'li'. Thus 'good well' = 'xa li'.",
    },
    {
      level: "Hard",
      q: "A 6-letter word is coded by reversing its FIRST 3 letters and its LAST 3 letters separately, then shifting every letter by +1. If `SYSTEM` is coded as `TZTNFU`, apply this rule to `PLANET`.",
      options: ["BMQUFP", "BMQUFM", "BMQUFO", "BMQUFT"],
      ans: "C",
      sol: "Verify SYSTEM: halves SYS and TEM -> reversed SYS and MET -> shift +1 gives TZTNFU. Split PLANET into PLA and NET -> reverse to ALP and TEN -> shift +1: A->B, L->M, P->Q, T->U, E->F, N->O, giving BMQUFO.",
    },
    {
      level: "Hard",
      q: "In a code, vowels shift to the NEXT vowel in `A->E->I->O->U->A`, while consonants shift by `+1` (wrapping Z->A). How is `RATE` coded?",
      options: ["SEUI", "SEVI", "SFUI", "SEUO"],
      ans: "A",
      sol: "Apply rule letter by letter to `RATE`: R (consonant +1) -> S; A (next vowel) -> E; T (consonant +1) -> U; E (next vowel) -> I. Combining gives `SEUI`.",
    },
    {
      level: "Hard",
      q: "Using the table `A=@, E=#, I=$, K=%, M=&, T=!`, with rule: 'If both the 1st and last letters are vowels, swap their codes.' How is `AKITE` coded?",
      options: ["@%$!#", "!%$@#", "#$%!@", "#%$!@"],
      ans: "D",
      sol: "Raw code for AKITE is A(@), K(%), I($), T(!), E(#) -> @%$!#. Both the 1st letter (A) and last letter (E) are vowels, so the condition triggers and swaps the first and last symbols, yielding #%$!@.",
    },
    {
      level: "Hard",
      q: "Using a 3×3 matrix (Row 0-2, Col 0-2): Row 0 = `C A T`, Row 1 = `A T C`, Row 2 = `T C A`. Which coordinate sequence (Row, Col) encodes `ACT`?",
      options: ["01, 00, 11", "01, 12, 21", "10, 00, 22", "01, 11, 02"],
      ans: "A",
      sol: "Check each coordinate (Row first, Column second): 01 = Row 0 Col 1 = A; 00 = Row 0 Col 0 = C; 11 = Row 1 Col 1 = T. Together 01, 00, 11 encodes ACT. (Check distractors: 01,12,21 = ACC; 10,00,22 = ACA; 01,11,02 = ATT.)",
    },
    {
      level: "Hard",
      q: "If `SUN = 54` and `MOON = 57`, what is the code for `STAR`? (Test exact rule: sum of forward positions!)",
      options: ["56", "57", "59", "58"],
      ans: "D",
      sol: "Check forward sums: SUN = 19+21+14 = 54; MOON = 13+15+15+14 = 57. Now compute STAR: S(19) + T(20) + A(1) + R(18) = 58.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Coding Type", "Key Rule / Formula", "Common Trap"],
      rows: [
        ["Letter Shift (+/-k)", "Encode: +k mod 26 | Decode: -k mod 26", "Forgetting encode vs decode direction"],
        ["Reverse + Shift", "Reverse word first, then shift each letter", "Comparing left-to-right only"],
        ["Opposite Pairs", "Replace pos with 27 - pos (A<->Z, M<->N)", "Using 26 instead of 27"],
        ["Word-to-Number", "Try Sum(pos), Sum(27-pos), or Sum × length", "Missing reverse-position sums"],
        ["Fictitious Language", "Cancel common words across 2+ lines", "Assuming 1st word = 1st code token"],
        ["'is called' Swap", "Real answer -> step ONE hop forward", "Chaining two or more hops"],
        ["Matrix / Symbol", "Read (Row, Col) + apply IF overrides", "Ignoring 1st/last-letter vowel rules"],
      ],
      colWidths: [24, 42, 34],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "Pre-Test Checklist",
      items: [
        "Always check **all given example words** before committing to a shift rule.",
        "In **fictitious language** puzzles, isolate leftovers only after matching every shared word across lines.",
        "In **'is called'** puzzles, write the real-world answer first, then move **strictly one step forward**.",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 04: LR_04_Blood_Relations.pdf (22 MCQs)
// ===========================================================================

const LR_04 = {
  filename: "LR_04_Blood_Relations.pdf",
  moduleTag: "MODULE 04",
  folderLabel: "4. Blood Relations",
  title: "Blood Relations",
  subtitle: "Build clean family trees using generation levels, gender tags, reverse-decoding for pointing clues, and coded operator rules.",
  keyOutcomes: [
    "Draw error-free family trees using (+) male, (-) female, = spouse, -- sibling, and vertical parent arrows.",
    "Distinguish paternal vs maternal relatives and exact in-law, cousin, nephew, and niece definitions.",
    "Decode long pointing/introducing sentences rapidly from right to left starting at the word 'my'.",
    "Evaluate coded expressions (A + B - C × D) cleanly while spotting reversed operand definitions and missing genders.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Never solve blood relations in your head — draw a clean 3-line generation diagram every single time.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "A **blood relation** question tests how accurately you track family connections across generations without confusing **gender** or **side of the family** (father's side vs mother's side). Drawing a tiny stick-free box chart with fixed symbols takes 10 seconds and removes 95% of careless errors.",
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Symbol", "Meaning", "Example", "Rule / Caution"],
      rows: [
        ["(+)", "Male", "Arjun (+)", "NEVER assume gender from a person's name!"],
        ["(-)", "Female", "Kavya (-)", "Mark gender only when the clue explicitly states it."],
        ["(no sign)", "Unknown gender", "Alex", "If asked 'brother or sister?', answer may be Cannot Be Determined."],
        ["=", "Married couple (spouse)", "Arjun (+) = Kavya (-)", "One spouse male + one female in standard exam puzzles."],
        ["--", "Siblings (same parents)", "Ananya (-) -- Karan (+)", "Horizontal dashed link stays on the SAME generation row."],
        ["Down Arrow", "Parent -> Child", "Arjun -> Ananya", "Always step down exactly ONE generation level."],
      ],
      colWidths: [15, 25, 24, 36],
    },
    {
      type: "diagram",
      kind: "bloodTree",
      fullWidth: true,
      nodeW: 108,
      height: 162,
      title: "Standard 3-Generation Family Tree (Paternal Side on Left, Maternal Side on Right)",
      note: "Notation: (+) = Male, (-) = Female, double line (=) = Spouse, dashed line (--) = Sibling, vertical arrow = Parent -> Child. Every relative of Ananya sits at a clear generation height.",
      nodes: [
        { id: "pg", x: 200, y: 170, label: "Rohan", sub: "Paternal Grandfather", gender: "M" },
        { id: "pgm", x: 390, y: 170, label: "Meera", sub: "Paternal Grandmother", gender: "F" },
        { id: "uncle", x: 110, y: 500, label: "Vijay", sub: "Paternal Uncle", gender: "M" },
        { id: "dad", x: 300, y: 500, label: "Arjun", sub: "Father", gender: "M" },
        { id: "mom", x: 490, y: 500, label: "Kavya", sub: "Mother", gender: "F" },
        { id: "maunt", x: 680, y: 500, label: "Neha", sub: "Maternal Aunt", gender: "F" },
        { id: "muncle", x: 870, y: 500, label: "Dev", sub: "Maternal Uncle", gender: "M" },
        { id: "self", x: 300, y: 830, label: "Ananya", sub: "Self (Target)", gender: "F", highlight: true },
        { id: "bro", x: 490, y: 830, label: "Karan", sub: "Brother", gender: "M" },
        { id: "cousin", x: 680, y: 830, label: "Riya", sub: "Cousin", gender: "F" },
      ],
      edges: [
        { from: "pg", to: "pgm", kind: "spouse" },
        { from: "pg", to: "uncle", kind: "child" },
        { from: "pg", to: "dad", kind: "child" },
        { from: "uncle", to: "dad", kind: "sibling" },
        { from: "dad", to: "mom", kind: "spouse" },
        { from: "mom", to: "maunt", kind: "sibling" },
        { from: "maunt", to: "muncle", kind: "sibling" },
        { from: "dad", to: "self", kind: "child" },
        { from: "dad", to: "bro", kind: "child" },
        { from: "self", to: "bro", kind: "sibling" },
        { from: "maunt", to: "cousin", kind: "child" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Generation level arithmetic and exact family-relation definitions (paternal vs maternal).",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Gen Level", "Relation Relative to YOU (Level 0)", "Paternal (Father's Side)", "Maternal (Mother's Side)"],
      rows: [
        ["+2", "Grandparents & their siblings", "Father's father/mother -> Paternal GF/GM", "Mother's father/mother -> Maternal GF/GM"],
        ["+1", "Parents, Uncles, Aunts, In-laws", "Father's brother/sister -> Paternal Uncle/Aunt", "Mother's brother/sister -> Maternal Uncle/Aunt"],
        ["0", "Self, Siblings, Spouse, Cousins, In-laws", "Sister's husband / Spouse's brother -> Brother-in-law", "Brother's wife / Spouse's sister -> Sister-in-law"],
        ["-1", "Son, Daughter, Nephew, Niece, Child's spouse", "Brother's or Sister's son -> Nephew", "Brother's or Sister's daughter -> Niece"],
        ["-2", "Grandchildren", "Son's / Daughter's son -> Grandson", "Son's / Daughter's daughter -> Granddaughter"],
      ],
      colWidths: [10, 28, 31, 31],
    },
    {
      type: "formulas",
      items: [
        {
          name: "Generation Level Delta Shortcut",
          formula: "Parent: +1  |  Child: -1  |  Sibling / Spouse: 0  |  Grandparent: +2  |  Grandchild: -2",
          why: "Summing deltas quickly catches wrong options! e.g. 'Father's brother's son' = (+1) + 0 + (-1) = 0 -> SAME generation (Cousin)!",
        },
        {
          name: "'Only Son' vs 'Only Child' Precision",
          formula: "'My father's only son' (male speaker) = ME   |   (female speaker) = MY BROTHER",
          why: "'Only son' still allows sisters/daughters! Only the phrase 'only child' rules out siblings of the opposite gender.",
        },
        {
          name: "Reverse-Decoding Rule for Pointing Clues",
          formula: "Break the clue at every 'of' / apostrophe -> start at 'MY' -> step outward one relation at a time",
          why: "English nests relations backwards ('the sister of the husband of my mother'). Reading from 'my' builds the tree linearly.",
        },
        {
          name: "Gender Check Before Final Answer",
          formula: "Relation('How is X related to Y?') ALWAYS requires X's gender, NOT Y's gender",
          why: "If X's gender is missing, you cannot decide between Brother vs Sister, or Nephew vs Niece -> Cannot Be Determined!",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Master all three classic formats: pointing/introducing, puzzle paragraphs, and coded operators.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Pointing / Introducing a Person",
      red: true,
    },
    {
      type: "text",
      text: "Always locate the word **`my`** first and tag the speaker's gender if stated (e.g., *'Pointing to a photo, a **woman** says...'*). Replace `'my mother's only son'` -> `'my brother'` (since speaker is female). Keep collapsing adjacent phrases until only **one person** remains, then carefully answer **who is related to whom**!",
    },
    {
      type: "heading",
      text: "Type B: Coded Blood Relations (Operator Expressions)",
      red: true,
    },
    {
      type: "text",
      text: "Problems define symbols like `A + B` = `'A is the father of B'`, `A - B` = `'A is the sister of B'`, `A × B` = `'A is the wife of B'`. Watch closely for **BACKWARD definitions** such as `A ÷ B` = `'B is the son of A'`! Always notice whether the gender is given for the **first letter** (`A`) or the **second letter** (`B`). The **last letter** of a forward-defined chain often has **unknown gender**!",
    },
    {
      type: "diagram",
      kind: "bloodTree",
      fullWidth: true,
      nodeW: 112,
      height: 152,
      title: "Visualizing Coded Expression: A + B - C -> D (+ = father, - = sister, -> = father)",
      note: "Tree for: A + B (A is father of B), B - C (B is sister of C), C = W (W is wife of C), C -> D (C is father of D). Notice D has NO gender tag — so 'How is D related to A?' cannot be determined, whereas 'How is A related to D?' is definitely Paternal Grandfather!",
      nodes: [
        { id: "A", x: 250, y: 185, label: "A", sub: "Paternal Grandfather", gender: "M", highlight: true },
        { id: "B", x: 250, y: 515, label: "B", sub: "Sister of C", gender: "F" },
        { id: "C", x: 460, y: 515, label: "C", sub: "Father of D", gender: "M" },
        { id: "W", x: 670, y: 515, label: "W", sub: "Wife of C", gender: "F" },
        { id: "D", x: 460, y: 840, label: "D", sub: "Gender Unknown", highlight: true },
      ],
      edges: [
        { from: "A", to: "B", kind: "child", highlight: true },
        { from: "B", to: "C", kind: "sibling" },
        { from: "C", to: "W", kind: "spouse" },
        { from: "C", to: "D", kind: "child", highlight: true },
      ],
    },
    {
      type: "heading",
      text: "Type C: Multi-Clue Family Puzzle",
      red: true,
    },
    {
      type: "bullets",
      items: [
        "**Count married couples / total members:** Knowing there are '6 members and 2 married couples' immediately forces who marries whom.",
        "**Link disconnected fragments:** Start with the clue that anchors the most people (often a 3-generation chain like grandfather -> father -> child), then plug in isolated clues.",
        "**Exact cousin / in-law naming:** Uncles'/aunts' children are **cousins** (no paternal/maternal prefix needed). Sibling's children are **nephew** (male) / **niece** (female).",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples covering pointing clues, coded operators, reversed operands, and gender traps.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Simple Paternal Relation",
          level: "Easy",
          q: "A is the brother of B. B is the daughter of C. How is A related to C?",
          steps: [
            "A is male `(+)` and sibling of B: `A (+) -- B (-)`.",
            "B is the daughter of C, so C is one generation above both B and A (`C -> B` and `C -> A`).",
            "Since A is male, A is C's **Son** (note: C's gender is unknown, so we could NOT tell if C is father or mother!).",
          ],
          ans: "Son",
        },
        {
          title: "Pointing with 'Only Son' (Female Speaker)",
          level: "Easy",
          q: "Pointing to a photograph of a boy, Priya (female) says, 'He is the only son of my father's mother.' How is the boy related to Priya?",
          steps: [
            "Start at `'my'` (Priya, female): `'my father's mother'` = Priya's **Paternal Grandmother**.",
            "'Only son of Priya's paternal grandmother' = Priya's **Father** (assuming no other brother of grandmother's son).",
            "So the boy in the photo is Priya's **Father**.",
          ],
          ans: "Father",
        },
        {
          title: "Reverse-Decoding a Nested Introducing Clue",
          level: "Medium",
          q: "Introducing a man, Rohan says, 'His mother is the only daughter of my mother.' How is the man related to Rohan?",
          steps: [
            "Start at `'my mother'` (Rohan's mother).",
            "'Only daughter of my mother' = Rohan's **Sister**.",
            "So 'His mother is Rohan's sister' -> the man is the **son of Rohan's sister**, which makes him Rohan's **Nephew**.",
          ],
          ans: "Nephew",
        },
        {
          title: "Coded Relation Expression (Forward)",
          level: "Medium",
          q: "Given: `A + B` = A is father of B; `A - B` = A is sister of B; `A × B` = A is mother of B. In `P + Q - R × S`, how is P related to S?",
          steps: [
            "`P + Q`: P (+) is father of Q (P is Gen +1 above Q).",
            "`Q - R`: Q (-) is sister of R (Q and R are siblings, both children of P).",
            "`R × S`: R (-) is mother of S (R is Gen +1 above S).",
            "Thus P is the **father of S's mother** -> **Maternal Grandfather**!",
          ],
          ans: "Maternal Grandfather",
        },
        {
          title: "Coded Relation with Reversed Operand Order",
          level: "Hard",
          q: "Given: `A @ B` means **B is the father of A**; `A # B` means **A is the brother of B**. In `X # Y @ Z`, how is Z related to X?",
          steps: [
            "Read carefully! `X # Y` -> X (+) is the **brother** of Y (same gen).",
            "`Y @ Z` -> reversed! **Z (+) is the father of Y** (Gen +1 above Y).",
            "Since X and Y are siblings, Z is also the **Father** of X.",
          ],
          ans: "Father",
        },
        {
          title: "Missing-Gender Trap Check",
          level: "Hard",
          q: "M is the father of N. N is married to O. P is the daughter of O. Q is the brother of P. How is N related to Q?",
          steps: [
            "M (+) -> N (gender **NOT given**!).",
            "N = O (couple) -> both are parents of P (-) and Q (+).",
            "Because neither N's nor O's gender is stated anywhere, N could be either **Father** or **Mother** of Q!",
          ],
          ans: "Cannot be determined",
        },
      ],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Fast elimination using generation deltas and the classic gender/direction traps.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Eliminate options by generation delta first:** `A + B × C` gives `(+1) + (+1) = +2`, instantly ruling out Uncle, Father, Cousin, and Nephew!",
        "**Eliminate options by gender:** If the target person is female (`-`), cross out Father, Uncle, Brother, Nephew immediately.",
        "**Substitute yourself for 'I/my':** Acting out `'my mother's only daughter's husband'` with real family members works remarkably fast for simple pointing clues.",
        "**Circle the direction word:** Underline **'How is A related to B?'** — your answer MUST name **A's role** relative to B.",
        "**Flag reversed operators (`B is ... of A`):** Write a bold `REV` tag beside that symbol before decoding expressions.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "Common Mistakes to Avoid",
      items: [
        "**Guessing gender from a name:** Even names like `Kiran`, `Suman`, or `Alex` can be male OR female in aptitude questions — trust only explicit clues!",
        "**Reversing 'How is A related to B?':** Answering *'Son'* when the question asked how the **Father** is related to the **Son** throws away easy marks.",
        "**Confusing 'only son' with 'only child':** A man's father's 'only son' can still have three sisters!",
        "**Ignoring paternal vs maternal:** Mother's father is **Maternal Grandfather**, NOT just Father's father (check if options separate them!).",
        "**Forgetting the last letter's gender in coded chains:** In forward chains `P + Q - R`, `R`'s gender is almost never revealed by `-` or `+`.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Tricky Phrase", "Exact Meaning", "Quick Example / Delta"],
      rows: [
        ["Only son of my father", "Speaker (if male) OR Speaker's brother (if female)", "Gen delta = 0"],
        ["Only daughter of my mother", "Speaker (if female) OR Speaker's sister (if male)", "Gen delta = 0"],
        ["Mother's brother / Father's brother", "Maternal Uncle / Paternal Uncle", "Gen delta = +1 (male)"],
        ["Brother's / Sister's daughter", "Niece (regardless of maternal/paternal side)", "Gen delta = -1 (female)"],
        ["Daughter of brother-in-law (or sibling)", "Could be Niece or Daughter (check carefully!)", "Verify spouses before deciding"],
        ["A is the parent of B (no gender)", "A = Father OR Mother; B = Son OR Daughter", "Answer 'Cannot be determined' if option exists"],
      ],
      colWidths: [34, 38, 28],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "R is the father of S. T is the mother of S. How is T related to R?",
      options: ["Wife", "Sister", "Mother", "Daughter"],
      ans: "A",
      sol: "R (+) is father of S and T (-) is mother of S. Therefore R and T are a married couple, so T is R's Wife.",
    },
    {
      level: "Easy",
      q: "A is the mother of B. B is the brother of C. How is A related to C?",
      options: ["Aunt", "Mother", "Sister", "Grandmother"],
      ans: "B",
      sol: "B (+) and C are siblings (same parents). Since A (-) is the mother of B, A is also the Mother of C.",
    },
    {
      level: "Easy",
      q: "P is the brother of Q. Q is the brother of R. S is the daughter of P. How is S related to R?",
      options: ["Daughter", "Cousin", "Niece", "Sister"],
      ans: "C",
      sol: "P (+), Q (+), and R are siblings (Gen 0). S (-) is P's daughter (Gen -1). Therefore, S is the daughter of R's brother -> Niece.",
    },
    {
      level: "Easy",
      q: "K is the father of L. M is the father of K. How is M related to L?",
      options: ["Paternal Uncle", "Maternal Grandfather", "Brother", "Paternal Grandfather"],
      ans: "D",
      sol: "M (+) is Gen +1 above K (+), who is Gen +1 above L. Total delta = +2 on the father's side -> Paternal Grandfather.",
    },
    {
      level: "Easy",
      q: "D is the sister of E. F is the husband of E. How is F related to D?",
      options: ["Brother", "Brother-in-law", "Uncle", "Cousin"],
      ans: "B",
      sol: "D (-) and E (-) are sisters. F (+) is E's husband. Your sister's husband is your Brother-in-law.",
    },
    {
      level: "Easy",
      q: "Neha says, 'That boy is the son of my mother's brother.' How is the boy related to Neha?",
      options: ["Cousin", "Nephew", "Brother", "Uncle"],
      ans: "A",
      sol: "Neha's mother's brother is her Maternal Uncle (Gen +1). The son of an uncle is always a Cousin (Gen 0).",
    },
    {
      level: "Easy",
      q: "A man points to a girl and says, 'She is the daughter of my wife's father's only child.' How is the girl related to the man?",
      options: ["Sister", "Niece", "Daughter", "Wife"],
      ans: "C",
      sol: "Start at 'my wife's father' (father-in-law). His 'only child' must be the man's wife herself! Therefore the girl is the daughter of the man's wife -> his Daughter.",
    },
    {
      level: "Medium",
      q: "Pointing to a photograph of a man, Meera (female) says, 'He is the husband of my mother's only daughter.' How is the man related to Meera?",
      options: ["Husband", "Brother-in-law", "Father", "Brother"],
      ans: "A",
      sol: "Start at 'my mother'. Since Meera is female, her mother's 'only daughter' is Meera herself! Thus the man is the husband of Meera -> Husband.",
    },
    {
      level: "Medium",
      q: "Introducing a lady, Vikram says, 'She is the mother of the only grandson of my father.' If Vikram has no siblings, how is the lady related to Vikram?",
      options: ["Mother", "Wife", "Sister", "Daughter"],
      ans: "B",
      sol: "Since Vikram has no siblings, 'the only grandson of my father' must be Vikram's own son. The mother of Vikram's son is Vikram's Wife.",
    },
    {
      level: "Medium",
      q: "Pointing to a woman, Aarav says, 'Her father is the only son of my grandfather.' How is the woman related to Aarav (assuming Aarav has no paternal uncles)?",
      options: ["Mother", "Aunt", "Cousin", "Sister"],
      ans: "D",
      sol: "'Only son of my grandfather' = Aarav's Father. So the woman's father is Aarav's father -> she is Aarav's Sister.",
    },
    {
      level: "Medium",
      q: "If `A + B` = A is father of B; `A - B` = A is brother of B; `A × B` = A is sister of B. What does `P - Q + R` mean for P's relation to R?",
      options: ["Father", "Paternal Grandfather", "Paternal Uncle", "Maternal Uncle"],
      ans: "C",
      sol: "`P - Q`: P (+) is brother of Q. `Q + R`: Q (+) is father of R. So P is the brother of R's father -> Paternal Uncle.",
    },
    {
      level: "Medium",
      q: "Using the same code (`+` father, `-` brother, `×` sister), if `A ÷ B` = A is mother of B, what is the relation of W to Z in `W ÷ X - Y ÷ Z`?",
      options: ["Paternal Grandmother", "Maternal Grandmother", "Aunt", "Mother"],
      ans: "B",
      sol: "`W ÷ X`: W (-) is mother of X. `X - Y`: X (+) is brother of Y (so W is also Y's mother). `Y ÷ Z`: Y (-) is mother of Z. Hence W is the mother of Z's mother -> Maternal Grandmother.",
    },
    {
      level: "Medium",
      q: "A is B's sister. C is B's mother. D is C's father. E is D's mother. How is A related to D?",
      options: ["Granddaughter", "Daughter", "Grandmother", "Great-granddaughter"],
      ans: "A",
      sol: "Trace from D down to A: D (+) -> C (-) [daughter] -> B [child] -- A (-) [sister of B]. So A is the daughter of D's daughter (Gen -2, female) -> Granddaughter.",
    },
    {
      level: "Medium",
      q: "P is the son of Q. Q and R are sisters. S is the mother of R. T is the son of S. How is T related to P?",
      options: ["Father", "Paternal Uncle", "Brother", "Maternal Uncle"],
      ans: "D",
      sol: "S (-) is mother of Q (-), R (-), and T (+). So T (+) is the brother of Q (-). Since Q is P's mother, T is P's mother's brother -> Maternal Uncle.",
    },
    {
      level: "Medium",
      q: "X is the husband of Y. W is the daughter of X. Z is the husband of W. N is the daughter of Z. How is N related to Y?",
      options: ["Daughter", "Granddaughter", "Niece", "Cousin"],
      ans: "B",
      sol: "X (+) = Y (-) -> W (-) [daughter] = Z (+) -> N (-) [daughter of W & Z]. So N is the daughter of Y's daughter (Gen -2, female) -> Granddaughter.",
    },
    {
      level: "Medium",
      q: "A is the brother of B. C is the father of A. D is the brother of E. E is the daughter of B. How is C related to D?",
      options: ["Father", "Uncle", "Grandfather", "Brother"],
      ans: "C",
      sol: "C (+) -> A (+) -- B. B -> E (-) -- D (+). Notice C is Gen +2 above D (B's father, and D is B's son). Hence C is D's Grandfather. (Note: whether paternal or maternal depends on B's gender, so 'Grandfather' covers both cleanly!)",
    },
    {
      level: "Hard",
      q: "Given reversed rules: `A + B` means **B is the father of A**; `A - B` means **B is the sister of A**; `A × B` means **B is the mother of A**. In `P - Q + R × S`, how is S related to P?",
      options: ["Mother", "Paternal Grandmother", "Maternal Grandmother", "Aunt"],
      ans: "B",
      sol: "Decode right-meaning carefully: `P - Q` -> Q (-) is sister of P (same gen). `Q + R` -> R (+) is father of Q (and hence of P!). `R × S` -> S (-) is mother of R. So S is the mother of P's father -> Paternal Grandmother.",
    },
    {
      level: "Hard",
      q: "In a code: `A * B` = A is wife of B; `A $ B` = A is father of B; `A % B` = A is son of B. In `M % N * O $ P`, how is P related to M?",
      options: ["Brother", "Sister", "Sibling (Brother or Sister)", "Cousin"],
      ans: "C",
      sol: "`M % N`: M (+) is son of N. `N * O`: N (-) is wife of O (+), so N and O are M's parents. `O $ P`: O (+) is father of P, so P is also a child of N & O — sibling of M! However, P's gender is NOT stated, so P is M's Sibling (Brother or Sister).",
    },
    {
      level: "Hard",
      q: "Six members P, Q, R, S, T, U form a family with two married couples. T is a teacher and the father of U. U is the brother of R. S is the mother of Q. R is the daughter of S. Q is married to P. How is P related to T?",
      options: ["Son-in-law or Daughter-in-law", "Grandson", "Son", "Brother-in-law"],
      ans: "A",
      sol: "Trace the tree: U (+) -- R (-) are children of T (+); S (-) is mother of R (-) and Q, so T (+) = S (-) is Couple 1, and U, R, Q are all siblings. Couple 2 is Q = P. Since P is married to T's child Q and neither Q's nor P's gender is specified, P is T's Son-in-law or Daughter-in-law.",
    },
    {
      level: "Hard",
      q: "A man introduces a boy as: 'He is the son of the daughter of the father of my uncle.' Assuming the uncle is a paternal uncle and has only one sister, how is the boy related to the man?",
      options: ["Uncle", "Brother", "Nephew", "Cousin"],
      ans: "D",
      sol: "Start from 'my uncle' (man's paternal uncle). 'Father of my uncle' = man's Paternal Grandfather. 'Daughter of grandfather' = man's Paternal Aunt (father's sister). 'Son of aunt' = man's Cousin!",
    },
    {
      level: "Hard",
      q: "In a family: `A + B` = A is brother of B; `A ÷ B` = A is father of B; `A - B` = A is sister of B. Which expression proves that **M is the paternal uncle of P**?",
      options: ["M + N ÷ P", "M - N ÷ P", "N ÷ M + P", "M ÷ N + P"],
      ans: "A",
      sol: "Check each option: (A) `M + N` (M is brother of N) and `N ÷ P` (N is father of P) -> M is brother of P's father = **Paternal Uncle**! (B) M is sister = Aunt. (C) N is father of M, M is brother of P = Brother. (D) M is father of N, N is brother of P = Father.",
    },
    {
      level: "Hard",
      q: "X is the daughter of Y. Y is married to Z. W is the father of Z. V is the only son of W. How is V related to X (if W has no daughter)?",
      options: ["Grandfather", "Father or Uncle", "Cannot be determined", "Father"],
      ans: "D",
      sol: "W (+) is the father of Z and has no daughter, so Z must be male. Since V is the only son of W, V and Z must be the same person! Z (= V) is married to Y, making Y female and V (= Z) the Father of X.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Notation / Concept", "Rule", "Quick Check"],
      rows: [
        ["Tree Symbols", "(+) Male, (-) Female, = Spouse, -- Sibling", "Vertical arrow = 1 generation down"],
        ["Generation Delta", "Grandparent +2 | Parent +1 | Sibling/Spouse 0 | Child -1", "Eliminate wrong-generation options first"],
        ["Paternal vs Maternal", "Father's side vs Mother's side", "Always specify when options separate them"],
        ["Pointing Clues", "Start at 'my', peel relations right-to-left", "'Only son' still permits daughters/sisters"],
        ["Coded Operators", "Watch for reversed 'B is ... of A' rules", "Check if target person's gender is proven"],
      ],
      colWidths: [24, 42, 34],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "Pre-Test Checklist",
      items: [
        "Draw the **3-row generation tree** on scratch paper — never juggle 4+ relations purely in memory.",
        "Re-read the final question: **'How is A related to B?'** asks for **A's label**, never B's.",
        "Never guess gender from a name; check explicitly whether **'Cannot be determined'** is the trap-buster!",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 05: LR_05_Direction_Sense.pdf (20 MCQs)
// ===========================================================================

const LR_05 = {
  filename: "LR_05_Direction_Sense.pdf",
  moduleTag: "MODULE 05",
  folderLabel: "5. Direction Sense",
  title: "Direction Sense",
  subtitle: "Master 8-direction turns, coordinate vectors, Pythagoras triplets, shadow rules at sunrise and sunset, and rotated compass puzzles.",
  keyOutcomes: [
    "Track 45°, 90°, 135°, and 180° clockwise/anticlockwise turns using net-angle cancellation.",
    "Convert any multi-leg walk into (x, y) coordinates and compute exact shortest distance via Pythagoras.",
    "Solve sunrise/sunset shadow puzzles instantly using the Sun-East / Shadow-West rule.",
    "Handle rotated compass questions ('If North becomes South-East...') with a single constant angle shift.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Always start at the origin (0, 0) with North pointing straight UP on your page.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "**Direction Sense** questions track two separate things: **(1) Final facing direction** (which way the person looks at the end) and **(2) Position / Shortest distance** relative to the starting point. Separating those two concepts — using **angles** for facing and **(x, y) coordinates** for position — turns even 6-turn zigzag paths into fast arithmetic.",
    },
    {
      type: "diagram",
      kind: "compass",
      fullWidth: true,
      height: 150,
      title: "The 8-Direction Compass Rose & A Classic 3-4-5 Right-Triangle Path",
      note: "Left: 4 cardinal directions (N, E, S, W at 90° apart) and 4 intercardinal directions (NE, SE, SW, NW at 45° steps). Right: 3 km East + 4 km North yields a shortest straight-line distance of sqrt(3^2 + 4^2) = 5 km North-East.",
      showDirect: true,
      directLabel: "5 km (NE)",
      path: [
        { x: 0, y: 0, label: "Start (0,0)" },
        { x: 3, y: 0, edgeLabel: "3 km E" },
        { x: 3, y: 4, label: "End (3,4)", edgeLabel: "4 km N" },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Direction", "Angle (CW from N)", "Left Turn (90° ACW)", "Right Turn (90° CW)", "Opposite (180°)"],
      rows: [
        ["North (N)", "0° (360°)", "West (W)", "East (E)", "South (S)"],
        ["North-East (NE)", "45°", "North-West (NW)", "South-East (SE)", "South-West (SW)"],
        ["East (E)", "90°", "North (N)", "South (S)", "West (W)"],
        ["South-East (SE)", "135°", "North-East (NE)", "South-West (SW)", "North-West (NW)"],
        ["South (S)", "180°", "East (E)", "West (W)", "North (N)"],
        ["South-West (SW)", "225°", "South-East (SE)", "North-West (NW)", "North-East (NE)"],
        ["West (W)", "270°", "South (S)", "North (N)", "East (E)"],
        ["North-West (NW)", "315°", "South-West (SW)", "North-East (NE)", "South-East (SE)"],
      ],
      colWidths: [18, 17, 22, 22, 21],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Net-angle turning, coordinate cancellation, Pythagoras triplets, and solar shadow directions.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Net-Angle Cancellation Shortcut",
          formula: "Net Turn = Sum(Clockwise / Right degrees) - Sum(Anticlockwise / Left degrees)   (mod 360°)",
          why: "A right turn (+90°) and left turn (-90°) cancel completely! Adding all angles first avoids tracing step by step.",
        },
        {
          name: "Vector (x, y) Coordinate Formula",
          formula: "N: (0, +d) | S: (0, -d) | E: (+d, 0) | W: (-d, 0)   =>   Shortest d = sqrt(dx^2 + dy^2)",
          why: "Opposite steps cancel directly: Total East - Total West = dx, and Total North - Total South = dy.",
        },
        {
          name: "Rotated Compass Shift Rule",
          formula: "Shift = Angle(New label) - Angle(True direction)   =>   Apply SAME Shift to target direction",
          why: "Rotating the entire compass rose turns all 8 directions rigidly by the exact same number of degrees.",
        },
        {
          name: "Direction of Start vs End (Crucial!)",
          formula: "'End from Start' uses (+dx, +dy)   |   'Start from End' flips signs to (-dx, -dy)",
          why: "Standing at the finish line looking back toward the start reverses North<->South and East<->West.",
        },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Pythagoras Triplet (a, b, c)", "Scaled Example", "Time of Day", "Sun Position", "Shadow Falls Toward", "If Facing N -> Shadow Is"],
      rows: [
        ["3, 4, 5", "6, 8, 10  |  9, 12, 15  |  21, 28, 35", "Sunrise (Morning)", "East (E)", "West (W)", "Your LEFT"],
        ["5, 12, 13", "10, 24, 26  |  15, 36, 39", "Sunset (Evening)", "West (W)", "East (E)", "Your RIGHT"],
        ["8, 15, 17", "16, 30, 34", "Noon (12:00 PM)", "Overhead", "No shadow (point)", "Directly underneath"],
        ["7, 24, 25", "14, 48, 50", "Sunrise, facing S", "East (E)", "West (W)", "Your RIGHT"],
        ["9, 40, 41", "20, 21, 29 (another primitive)", "Sunset, facing S", "West (W)", "East (E)", "Your LEFT"],
      ],
      colWidths: [17, 23, 16, 13, 16, 15],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Deep walkthroughs of zigzag displacement, shadows, and rotated-compass reasoning.",
      fullWidth: true,
    },
    {
      type: "diagram",
      kind: "compass",
      fullWidth: true,
      height: 152,
      title: "Collapsing a Multi-Leg Zigzag Path into One Right Triangle (10 m N, 5 m E, 4 m S, 3 m E)",
      note: "Combine N/S: +10 - 4 = +6 m North. Combine E/W: +5 + 3 = +8 m East. Final displacement = (8, 6), so shortest straight-line distance = sqrt(8^2 + 6^2) = 10 m North-East!",
      showDirect: true,
      directLabel: "10 m (NE)",
      path: [
        { x: 0, y: 0, label: "Start (0,0)" },
        { x: 0, y: 10, edgeLabel: "10 m N" },
        { x: 5, y: 10, edgeLabel: "5 m E" },
        { x: 5, y: 6, edgeLabel: "4 m S" },
        { x: 8, y: 6, label: "End", edgeLabel: "3m" },
      ],
    },
    {
      type: "heading",
      text: "Type A: Total Distance vs Shortest (Straight-Line) Distance",
      red: true,
    },
    {
      type: "text",
      text: "**Total distance walked** adds every leg (`10 + 5 + 4 + 3 = 22 m`). **Shortest distance** (or *'how far is he from the starting point?'*) ALWAYS means the **straight-line hypotenuse** `sqrt(dx^2 + dy^2)` (`10 m`).",
    },
    {
      type: "heading",
      text: "Type B: Sunrise & Sunset Shadow Rules",
      red: true,
    },
    {
      type: "text",
      text: "Remember one universal physics rule: **the shadow ALWAYS points directly away from the sun** — **West** in the morning (sunrise) and **East** in the evening (sunset). It does **NOT** depend on which way the person is facing! Facing direction only decides whether that West/East shadow appears on the observer's **Left**, **Right**, **Front**, or **Back**.",
    },
    {
      type: "heading",
      text: "Type C: Facing Two Friends & Rotated Compass",
      red: true,
    },
    {
      type: "bullets",
      items: [
        "**Facing each other:** If A's shadow falls to **B's left** at sunrise (West), then West is to **B's left** -> **B faces North**, and since they face each other, **A faces South**! Notice *whose* shadow it is doesn't even change the shadow's compass direction!",
        "**Rotated compass:** Never redraw all 8 words from scratch! Assign angles `N=0, NE=45, E=90, SE=135, S=180, SW=225, W=270, NW=315`. Compute `shift = new - old`, add `shift` to the asked direction, and take `mod 360`.",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples covering turns, vectors, shadows, two-person relative positions, and rotated compasses.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Net-Angle Turn Cancellation",
          level: "Easy",
          q: "A boy faces East. He turns 90° clockwise, then 180° anticlockwise, then 45° clockwise. Which direction is he facing now?",
          steps: [
            "East is `90°`. Clockwise = `+`, Anticlockwise = `-`.",
            "Net turn = `+90 - 180 + 45 = -45°` (i.e., `45°` anticlockwise).",
            "Final angle = `90 - 45 = 45°` -> **North-East**.",
          ],
          ans: "North-East",
        },
        {
          title: "Simple Pythagoras Walk",
          level: "Easy",
          q: "Ria walks 9 km North, then turns right and walks 12 km. How far and in which direction is she from her starting point?",
          steps: [
            "Coordinates: `(0, 0) -> (0, 9) -> (12, 9)`.",
            "Shortest distance = `sqrt(12^2 + 9^2) = sqrt(144 + 81) = sqrt(225) = 15 km` (3-4-5 triplet × 3!).",
            "Both `dx > 0` (East) and `dy > 0` (North) -> **North-East**.",
          ],
          ans: "15 km North-East",
        },
        {
          title: "Opposite-Leg Cancellation",
          level: "Medium",
          q: "Arjun walks 14 m South, 8 m East, 6 m North, and 2 m West. Find his shortest distance from the start.",
          steps: [
            "Combine North/South: `+6 - 14 = -8 m` (8 m South).",
            "Combine East/West: `+8 - 2 = +6 m` (6 m East).",
            "Distance = `sqrt(6^2 + (-8)^2) = sqrt(36 + 64) = 10 m` (**South-East**).",
          ],
          ans: "10 m South-East",
        },
        {
          title: "Sunrise Shadow With Two People",
          level: "Medium",
          q: "One morning after sunrise, Ravi and Sita stood talking face to face. Ravi noticed Sita's shadow fell directly to his RIGHT. Which direction was Sita facing?",
          steps: [
            "Morning sunrise -> sun in East -> ALL shadows fall strictly **West**.",
            "West is to **Ravi's right**. Which facing direction puts West on the right? **South**! (Check: facing South -> left is East, right is West.)",
            "Since Sita faces Ravi directly, Sita faces **North**.",
          ],
          ans: "North",
        },
        {
          title: "Rotated Compass Shift",
          level: "Hard",
          q: "If **North-East becomes South**, what will **West** become?",
          steps: [
            "Angles: `NE = 45°`, `S = 180°`. Shift = `180° - 45° = +135°` (clockwise).",
            "True `West = 270°`. Apply `+135°`: `270 + 135 = 405°`.",
            "Wrap mod 360: `405 - 360 = 45°` -> **North-East**.",
          ],
          ans: "North-East",
        },
        {
          title: "Two Travelers Opposite Paths",
          level: "Hard",
          q: "From the same station, Train A goes 12 km North then 5 km West; Train B goes 4 km South then 7 km East. How far apart are they straight-line?",
          steps: [
            "Train A = `(-5, +12)`. Train B = `(+7, -4)`.",
            "Gap: `dx = 7 - (-5) = 12 km`, `dy = 12 - (-4) = 16 km`.",
            "Distance = `sqrt(12^2 + 16^2) = sqrt(144 + 256) = sqrt(400) = 20 km` (3-4-5 × 4).",
          ],
          ans: "20 km",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Speed tricks for coordinate walks and the exact phrasing traps to watch for.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Never draw huge multi-turn diagrams for pure turn questions:** Sum `CW (+)` and `ACW (-)` angles and rotate once!",
        "**Memoize 4 base triplets:** `(3,4,5)`, `(5,12,13)`, `(8,15,17)`, `(7,24,25)` solve 90% of distance questions without computing square roots.",
        "**Scale factor trick:** Divide `(dx, dy)` by their GCD first — e.g. `(21, 28) -> 7 × (3, 4) -> 7 × 5 = 35`!",
        "**Morning/Evening one-liner:** **MOR**ning shadow -> **W**est; **EVE**ning shadow -> **E**ast (check who holds it on Left/Right).",
        "**Two-person angle gap:** If A is at `(x1, y1)` and B at `(x2, y2)`, subtract coordinates directly: `dx = x2 - x1, dy = y2 - y1`.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "Common Mistakes to Avoid",
      items: [
        "**Swapping 'Left' and 'Right' when facing South:** Facing South turns Left into **East** and Right into **West** — never use North's Left/Right!",
        "**Reversing 'from start' vs 'from end':** If End is NE of Start, then Start is **SW** of End — always re-read the word after **`from`**.",
        "**Adding legs instead of using Pythagoras:** Walking 6 m E and 8 m N puts you **10 m** away, NOT `14 m`!",
        "**Putting shadow behind the observer automatically:** Shadow depends ONLY on the **Sun's position**, NOT the person's walking direction.",
        "**Forgetting default starting turn direction:** After walking East, a 'right turn' goes **South**, NOT North.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Question Phrasing", "Exact Action", "Common Trap"],
      rows: [
        ["'Which direction is he facing now?'", "Use net angle: sum(CW) - sum(ACW)", "Computing coordinates needlessly"],
        ["'How far is he from starting point?'", "Pythagoras: sqrt(dx^2 + dy^2)", "Adding all segments instead"],
        ["'Direction of START from END'", "Negate displacement: (-dx, -dy)", "Giving direction of END from START"],
        ["'At sunrise / sunset, shadow falls...'", "Sunrise -> West | Sunset -> East", "Moving shadow with person's face"],
        ["'If North becomes SE, West becomes...'", "Add single constant angle shift mod 360°", "Confusing CW vs ACW shift sign"],
      ],
      colWidths: [34, 34, 32],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Rohan faces North. He turns 90° clockwise and then turns 180°. Which direction is he facing now?",
      options: ["West", "East", "North", "South"],
      ans: "A",
      sol: "North is 0°. Turning 90° clockwise brings him to East (90°). Turning 180° reverses direction completely to West (270°).",
    },
    {
      level: "Easy",
      q: "A girl faces East. She turns right, walks 10 m, and turns right again. Which direction is she facing now?",
      options: ["South", "West", "North", "East"],
      ans: "B",
      sol: "Right turn = 90° clockwise. East (90°) -> right -> South (180°) -> right -> West (270°).",
    },
    {
      level: "Easy",
      q: "If you are facing North-East and turn 90° clockwise, which direction will you face?",
      options: ["North-West", "South-West", "South-East", "East"],
      ans: "C",
      sol: "North-East = 45°. Adding 90° clockwise gives 45° + 90° = 135°, which is South-East.",
    },
    {
      level: "Easy",
      q: "Kavya walks 6 km North and then 8 km East. What is the shortest distance between her starting and ending points?",
      options: ["14 km", "12 km", "9 km", "10 km"],
      ans: "D",
      sol: "Displacement vector = (8, 6). Using Pythagoras: sqrt(8^2 + 6^2) = sqrt(64 + 36) = sqrt(100) = 10 km.",
    },
    {
      level: "Easy",
      q: "A runner goes 10 m North, turns right and runs 15 m, then turns right again and runs 10 m. How far and in which direction is he from the start?",
      options: ["15 m West", "15 m East", "10 m East", "20 m East"],
      ans: "B",
      sol: "Coordinates: (0, 0) -> (0, 10) -> (15, 10) -> (15, 0). The 10 m North and 10 m South cancel out, leaving 15 m East.",
    },
    {
      level: "Easy",
      q: "Vikram faces South-West. He rotates 135° anticlockwise. Which direction is he facing now?",
      options: ["East", "South", "North-East", "South-East"],
      ans: "A",
      sol: "South-West = 225°. Rotating 135° anticlockwise subtracts 135°: 225° - 135° = 90°, which is East.",
    },
    {
      level: "Easy",
      q: "One morning right after sunrise, Aarav faces North. On which side of Aarav does his shadow fall?",
      options: ["Right", "Front", "Left", "Behind"],
      ans: "C",
      sol: "At sunrise the sun is in the East, so every shadow points toward the West. When you face North, West is directly to your Left.",
    },
    {
      level: "Medium",
      q: "Facing North, Meera turns 135° clockwise and then 225° anticlockwise. Which direction is she facing finally?",
      options: ["West", "East", "South-West", "North-West"],
      ans: "A",
      sol: "Net turn = +135° - 225° = -90° (90° anticlockwise). Starting from North (0°): 0° - 90° = -90° = 270°, which is West.",
    },
    {
      level: "Medium",
      q: "A hiker walks 5 km North, then turns left and walks 12 km. Find his shortest distance and direction from the starting point.",
      options: ["13 km South-East", "13 km North-West", "17 km North-West", "13 km North-East"],
      ans: "B",
      sol: "North (0, 5) then left (West) gives (-12, 5). Shortest distance = sqrt((-12)^2 + 5^2) = sqrt(169) = 13 km. Negative x (West) and positive y (North) -> North-West.",
    },
    {
      level: "Medium",
      q: "One evening before sunset, Amit is standing and facing South. On which side of Amit does his shadow fall?",
      options: ["Right", "Front", "Behind", "Left"],
      ans: "D",
      sol: "Before sunset, the sun is in the West, so shadows fall toward the East. Facing South reverses left and right: East is to Amit's Left.",
    },
    {
      level: "Medium",
      q: "Town A is 8 km East of Town B. Town C is 15 km North of Town B. What is the straight-line distance between Town A and Town C?",
      options: ["23 km", "19 km", "17 km", "16 km"],
      ans: "C",
      sol: "Place Town B at (0, 0). Then A = (8, 0) and C = (0, 15). Straight-line distance = sqrt(8^2 + 15^2) = sqrt(64 + 225) = sqrt(289) = 17 km.",
    },
    {
      level: "Medium",
      q: "Dev walks 20 m East, turns right and walks 10 m, turns right and walks 12 m, then turns left and walks 5 m. Find the shortest distance from his starting point.",
      options: ["15 m", "17 m", "19 m", "23 m"],
      ans: "B",
      sol: "Trace coordinates: (0,0) -> (20,0) -> (20,-10) -> (8,-10) -> (8,-15). Shortest distance = sqrt(8^2 + (-15)^2) = sqrt(64 + 225) = sqrt(289) = 17 m.",
    },
    {
      level: "Medium",
      q: "One evening before sunset, Priya and Neha stood talking face to face. Priya saw Neha's shadow falling strictly to Priya's right. Which direction was Priya facing?",
      options: ["North", "South", "East", "West"],
      ans: "A",
      sol: "At sunset, the sun is in the West, so all shadows fall toward the East. Since East is to Priya's right, Priya must be facing North.",
    },
    {
      level: "Medium",
      q: "Sonia walks 10 m South, then turns left and walks 24 m. How far and in which direction is her STARTING point relative to her final position?",
      options: ["26 m South-East", "26 m North-East", "34 m North-West", "26 m North-West"],
      ans: "D",
      sol: "End position is (+24, -10), i.e., 24 m East and 10 m South of Start. Distance = sqrt(24^2 + 10^2) = sqrt(676) = 26 m. Direction of START from END flips both signs: (-24, +10) -> North-West!",
    },
    {
      level: "Hard",
      q: "If North is called South-East (and all directions rotate rigidly by the same angle), what will West become?",
      options: ["South-West", "North-East", "North-West", "East"],
      ans: "B",
      sol: "True North = 0° becomes South-East = 135°, so the rotation shift is +135° clockwise. True West = 270°. New direction = (270 + 135) mod 360 = 405 mod 360 = 45° -> North-East.",
    },
    {
      level: "Hard",
      q: "A guard faces West. He turns 90° clockwise, then 180° anticlockwise, then 135° clockwise, and finally 45° anticlockwise. Which direction is he facing now?",
      options: ["East", "North-West", "West", "South-West"],
      ans: "C",
      sol: "Sum net turns: +90° - 180° + 135° - 45° = 0°. All rotations cancel completely, so the guard is still facing West!",
    },
    {
      level: "Hard",
      q: "Two cyclists start from the same point O. A rides 9 km North then 12 km East. B rides 12 km South then 16 km West. What is the straight-line distance between A and B?",
      options: ["35 km", "25 km", "30 km", "40 km"],
      ans: "A",
      sol: "Position A = (12, 9). Position B = (-16, -12). Coordinate gaps: dx = 12 - (-16) = 28 km, dy = 9 - (-12) = 21 km. Note (21, 28) = 7 × (3, 4), so distance = 7 × 5 = 35 km (check: sqrt(784 + 441) = sqrt(1225) = 35).",
    },
    {
      level: "Hard",
      q: "One morning after sunrise, X and Y stand face to face on a flat road. If X's shadow falls directly to Y's left, which direction is Y facing?",
      options: ["East", "West", "South", "North"],
      ans: "D",
      sol: "At sunrise the sun is in the East, so every shadow (including X's) points West. West is to Y's left -> the direction with West on the left is North. Thus Y faces North (and X faces South).",
    },
    {
      level: "Hard",
      q: "On a tilted compass, South-East points where true North normally points (shift = -135°). What direction replaces true South?",
      options: ["North-West", "South-West", "North-East", "East"],
      ans: "C",
      sol: "True SE = 135° maps to 0° (shift = -135°). Applying -135° to true South (180°) gives 180° - 135° = 45°, which is North-East.",
    },
    {
      level: "Hard",
      q: "Karan walks 15 m North, turns right and walks 7 m, turns right and walks 24 m, then turns left and walks 5 m. Find his shortest distance and direction from the starting point.",
      options: ["15 m North-East", "15 m South-East", "21 m South-East", "15 m South-West"],
      ans: "B",
      sol: "Trace coordinates: (0,0) -> (0,15) -> (7,15) -> (7,-9) -> (12,-9). Shortest distance = sqrt(12^2 + (-9)^2) = sqrt(144 + 81) = sqrt(225) = 15 m. Positive x (East) and negative y (South) -> South-East.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Concept", "Formula / Rule", "Instant Check"],
      rows: [
        ["Net Turn Angle", "Sum(CW) - Sum(ACW) mod 360°", "90° R + 90° L cancel to 0°"],
        ["(x, y) Displacement", "dx = E - W  |  dy = N - S  |  d = sqrt(dx^2 + dy^2)", "Opposite legs cancel before squaring"],
        ["Common Triplets", "(3,4,5), (5,12,13), (8,15,17), (7,24,25)", "Divide by GCD first to spot scaling"],
        ["Sunrise / Sunset", "Morning shadow = West | Evening shadow = East", "Shadow ignores where the person faces"],
        ["Start from End", "Flip signs: (-dx, -dy)", "Check the exact noun after 'from'"],
        ["Rotated Compass", "shift = new - old  |  target' = (target + shift) mod 360", "One constant shift moves all 8 labels"],
      ],
      colWidths: [22, 42, 36],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "Pre-Test Checklist",
      items: [
        "Set **North = UP**, **East = RIGHT**, and track **(x, y)** for every multi-leg distance problem.",
        "Always check **Facing South** carefully: Left becomes East and Right becomes West!",
        "Confirm whether the prompt asks for **total distance walked** or **shortest straight-line distance**.",
      ],
    },
  ],
};

// ===========================================================================
// Comprehensive Verification Suite (runs automatically in generator!)
// ===========================================================================

const ALL_PDFS = [LR_01, LR_02, LR_03, LR_04, LR_05];

function verifyLR01() {
  // Worked Examples
  assert.equal(39 + 7, 46);
  assert.equal(135 * 3, 405);
  {
    const s = [4, 7, 13, 22, 34];
    const d1 = diffs(s);
    assert.deepEqual(diffs(d1), [3, 3, 3]);
    assert.equal(34 + d1.at(-1) + 3, 49);
  }
  assert.deepEqual([1, 2, 3, 4, 5, 6].map((n) => n ** 3 - 1), [0, 7, 26, 63, 124, 215]);
  {
    let x = 3;
    const seq = [x];
    for (let k = 1; k <= 5; k++) { x = x * 2 + k; seq.push(x); }
    assert.deepEqual(seq, [3, 7, 16, 35, 74, 153]);
  }
  {
    const wrong = [6, 12, 21, 33, 49, 66];
    const fixed = [6, 12, 21, 33, 48, 66];
    assert.deepEqual(diffs(fixed), [6, 9, 12, 15, 18]);
    assert.equal(wrong[4], 49);
  }

  // All 22 MCQs
  checkMcqOption(LR_01, 1, String(50 + 9));
  checkMcqOption(LR_01, 2, String(51 - 11));
  checkMcqOption(LR_01, 3, String(108 * 3));
  checkMcqOption(LR_01, 4, String(160 / 2));
  checkMcqOption(LR_01, 5, String(7 ** 2));
  {
    const primes = [];
    for (let n = 2; primes.length < 7; n++) if (isPrime(n)) primes.push(n);
    assert.deepEqual(primes, [2, 3, 5, 7, 11, 13, 17]);
    checkMcqOption(LR_01, 6, String(primes[6]));
  }
  {
    const fib = [1, 1];
    while (fib.length < 8) fib.push(fib.at(-1) + fib.at(-2));
    assert.deepEqual(fib, [1, 1, 2, 3, 5, 8, 13, 21]);
    checkMcqOption(LR_01, 7, String(fib[7]));
  }
  checkMcqOption(LR_01, 8, String(21 + 7));
  {
    const s = [5, 9, 17, 29, 45];
    assert.deepEqual(diffs(s), [4, 8, 12, 16]);
    checkMcqOption(LR_01, 9, String(45 + 20));
  }
  assert.deepEqual([1, 2, 3, 4, 5, 6].map((n) => n * n + 1), [2, 5, 10, 17, 26, 37]);
  checkMcqOption(LR_01, 10, String(7 * 7 + 1));
  assert.deepEqual([1, 2, 3, 4, 5].map((n) => n ** 3 + n), [2, 10, 30, 68, 130]);
  checkMcqOption(LR_01, 11, String(6 ** 3 + 6));
  {
    let x = 4;
    const seq = [x];
    for (let i = 0; i < 5; i++) { x = x * 2 + 2; seq.push(x); }
    assert.deepEqual(seq, [4, 10, 22, 46, 94, 190]);
    checkMcqOption(LR_01, 12, String(seq[5]));
  }
  {
    const seq = [7];
    for (let i = 0; i < 6; i++) seq.push(i % 2 === 0 ? seq.at(-1) * 2 : seq.at(-1) - 4);
    assert.deepEqual(seq, [7, 14, 10, 20, 16, 32, 28]);
    checkMcqOption(LR_01, 13, String(seq[6]));
  }
  checkMcqOption(LR_01, 14, String(16 + 3));
  {
    const s = [12, 14, 18, 26, 42];
    assert.deepEqual(diffs(s), [2, 4, 8, 16]);
    checkMcqOption(LR_01, 15, String(42 + 32));
  }
  assert.deepEqual([11, 13, 17, 19, 23].map((p) => p * p), [121, 169, 289, 361, 529]);
  assert.ok(isPrime(29));
  checkMcqOption(LR_01, 16, String(29 * 29));
  {
    const s = [2, 5, 12, 24, 42];
    const d1 = diffs(s);
    assert.deepEqual(d1, [3, 7, 12, 18]);
    assert.deepEqual(diffs(d1), [4, 5, 6]);
    checkMcqOption(LR_01, 17, String(42 + 18 + 7));
  }
  {
    const s = [4, 6, 9, 13.5, 20.25];
    for (let i = 1; i < s.length; i++) assert.equal(s[i] / s[i - 1], 1.5);
    checkMcqOption(LR_01, 18, String(20.25 * 1.5));
  }
  {
    let x = 8;
    const seq = [x];
    for (const m of [0.5, 1, 1.5, 2, 2.5]) { x = x * m + 1; seq.push(x); }
    assert.deepEqual(seq, [8, 5, 6, 10, 21, 53.5]);
    checkMcqOption(LR_01, 19, String(seq[5]));
  }
  {
    let x = 1;
    const seq = [x];
    for (let k = 2; k <= 6; k++) { x = x * k + k; seq.push(x); }
    assert.deepEqual(seq, [1, 4, 15, 64, 325, 1956]);
    checkMcqOption(LR_01, 20, String(seq[5]));
  }
  {
    let x = 5;
    const expected = [x];
    for (let i = 0; i < 5; i++) { x = x * 2 + 1; expected.push(x); }
    assert.deepEqual(expected, [5, 11, 23, 47, 95, 191]);
    checkMcqOption(LR_01, 21, "96");
  }
  {
    const d1 = [1, 2, 3, 4, 5].map((n) => n * n + 1);
    const seq = [3];
    for (const d of d1) seq.push(seq.at(-1) + d);
    assert.deepEqual(seq, [3, 5, 10, 20, 37, 63]);
    checkMcqOption(LR_01, 22, "21");
  }
}

function verifyLR02() {
  // Worked examples
  assert.equal(shiftChar("M", 5), "R");
  assert.equal(shiftChar("X", 4), "B");
  assert.equal(shiftChar("F", 4), "J");
  assert.equal(shiftWord("KMQ", [5, 5, 6]), "PRW");
  assert.equal("a_bc_abc_ab_".replace("_", "a").replace("_", "a").replace("_", "a").replace("_", "c"), "aabcaabcaabc");
  assert.equal(shiftChar("K", 3) + oppositeChar(shiftChar("K", 3)), "NM");
  assert.equal(`${shiftChar("L", 3)}${pos("O") * 2}`, "O30");

  // All 20 MCQs
  checkMcqOption(LR_02, 1, String(pos("Q")));
  checkMcqOption(LR_02, 2, shiftChar("N", 3));
  checkMcqOption(LR_02, 3, shiftChar("N", -3));
  checkMcqOption(LR_02, 4, oppositeChar("G"));
  checkMcqOption(LR_02, 5, String(27 - pos("H")));
  assert.equal(shiftChar("Y", 3), "B");
  checkMcqOption(LR_02, 6, shiftChar("E", 3));
  checkMcqOption(LR_02, 7, shiftChar("O", 6));
  checkMcqOption(LR_02, 8, shiftWord("KM", 3));
  assert.equal(pos("I") + pos("R"), 27);
  checkMcqOption(LR_02, 9, shiftWord("GT", [2, -2]));
  checkMcqOption(LR_02, 10, shiftChar("D", -7));
  {
    const pat = "a_cab_a_cab_";
    const fill = "bcbc";
    let fi = 0;
    const built = [...pat].map((c) => (c === "_" ? fill[fi++] : c)).join("");
    assert.equal(built, "abc".repeat(4));
    checkMcqOption(LR_02, 11, fill);
  }
  checkMcqOption(LR_02, 12, `${shiftChar("K", 3)}${6 ** 2}`);
  checkMcqOption(LR_02, 13, fromPos(8 + 6));
  checkMcqOption(LR_02, 14, String(pos("Q") - pos("F") - 1));
  checkMcqOption(LR_02, 15, shiftWord("MOQ", 6));
  checkMcqOption(LR_02, 16, shiftWord("TRH", [-3, -3, 3]));
  {
    const pat = "ab_bc__ab";
    const fill = "cac";
    let fi = 0;
    const built = [...pat].map((c) => (c === "_" ? fill[fi++] : c)).join("");
    assert.equal(built, "abcbcacab");
    checkMcqOption(LR_02, 17, fill);
  }
  {
    const revAlpha = [...ALPHA].reverse().join("");
    // 9th from right (A-end) is index 26-9 = 17 ('I'); 5th left is index 17-5 = 12 ('N')
    assert.equal(revAlpha[26 - 9], "I");
    checkMcqOption(LR_02, 18, revAlpha[26 - 9 - 5]);
  }
  checkMcqOption(LR_02, 19, `${shiftChar("P", 4)}${27 - pos("T")}`);
  checkMcqOption(LR_02, 20, `${fromPos(25)}25${oppositeChar(fromPos(25))}`);
  checkMcqOption(LR_02, 21, fromPos(pos("M") - 5));
  {
    const arr = ["A", "4", "K", "@", "7", "M", "#", "2", "P", "$", "9", "R"];
    assert.equal(arr.length, 12);
    checkMcqOption(LR_02, 22, arr[arr.length - (4 + 3)]);
  }
  {
    const pat = "ab_d_bcda_c_abcd";
    const fill = "cabd";
    let fi = 0;
    const built = [...pat].map((c) => (c === "_" ? fill[fi++] : c)).join("");
    assert.equal(built, "abcd".repeat(4));
    checkMcqOption(LR_02, 23, fill);
  }
  checkMcqOption(LR_02, 24, shiftWord("GTH", [2, -2, 2]));
}

function verifyLR03() {
  // Worked examples
  assert.equal(shiftWord("GAME", [1, 2, 3, 4]), "HCPI");
  assert.equal(shiftWord("NOTE", [1, 2, 3, 4]), "OQWI");
  assert.equal(oppositeWord("COLD"), "XLOW");
  assert.equal(oppositeWord("WARM"), "DZIN");
  assert.equal(sumPositions("CAT"), 24);
  assert.equal(sumPositions("BAT"), 23);
  assert.equal(sumPositions("DOG"), 26);
  assert.equal(shiftWord([..."MINT"].reverse().join(""), 1), "UOJN");
  assert.equal(shiftWord([..."BOOK"].reverse().join(""), 1), "LPPC");

  // All 20 MCQs
  assert.equal(shiftWord("LAMP", 1), "MBNQ");
  checkMcqOption(LR_03, 1, shiftWord("DESK", 1));
  assert.equal(shiftWord("FISH", -1), "EHRG");
  checkMcqOption(LR_03, 2, shiftWord("BIRD", -1));
  assert.equal(oppositeWord("PEN"), "KVM");
  checkMcqOption(LR_03, 3, oppositeWord("INK"));
  assert.equal(sumPositions("BAD"), 7);
  assert.equal(sumPositions("ACE"), 9);
  checkMcqOption(LR_03, 4, String(sumPositions("FAD")));
  assert.equal([..."STOP"].reverse().join(""), "POTS");
  checkMcqOption(LR_03, 5, [..."STAR"].reverse().join(""));
  {
    const rename = { sky: "sea", sea: "water", water: "air", air: "cloud" };
    checkMcqOption(LR_03, 6, rename["water"]);
  }
  {
    const sym = { R: "4", A: "1", T: "7", E: "9" };
    checkMcqOption(LR_03, 7, [..."TEAR"].map((c) => sym[c]).join(""));
  }
  assert.equal(shiftWord("CODE", 2), "EQFG");
  checkMcqOption(LR_03, 8, shiftWord("BYTE", 2));
  assert.equal(shiftWord("WORD", [1, -1, 1, -1]), "XNSC");
  checkMcqOption(LR_03, 9, shiftWord("PLAN", [1, -1, 1, -1]));
  assert.equal(shiftWord("PLANE", [1, 2, 3, 4, 5]), "QNDRJ");
  checkMcqOption(LR_03, 10, shiftWord("TRAIN", [1, 2, 3, 4, 5]));
  {
    const l1 = new Set(["da", "ko", "ri"]);
    const l2 = new Set(["fu", "da", "ne"]);
    const l3 = new Set(["ri", "su", "ne"]);
    const red = [...l1].filter((x) => l2.has(x));
    const pen = [...l1].filter((x) => l3.has(x));
    assert.deepEqual(red, ["da"]);
    assert.deepEqual(pen, ["ri"]);
    const box = [...l1].filter((x) => x !== red[0] && x !== pen[0]);
    checkMcqOption(LR_03, 11, box[0]);
  }
  assert.equal(sumPositions("HI") * 2, 34);
  assert.equal(sumPositions("GO") * 2, 44);
  checkMcqOption(LR_03, 12, String(sumPositions("NO") * 2));
  assert.equal(shiftWord([..."ROAD"].reverse().join(""), 1), "EBPS");
  assert.equal(shiftWord([..."NOLE"].reverse().join(""), 1), "FMPO");
  checkMcqOption(LR_03, 13, "NOLE");
  assert.equal(sumReversePositions("CAB"), 75);
  checkMcqOption(LR_03, 14, String(sumReversePositions("BED")));
  {
    const l1 = new Set(["xa", "me", "to"]);
    const l2 = new Set(["me", "bi", "ru"]);
    const l3 = new Set(["to", "ru", "li"]);
    const work = [...l1].filter((x) => l2.has(x))[0];
    const pays = [...l1].filter((x) => l3.has(x))[0];
    const joy = [...l2].filter((x) => l3.has(x))[0];
    const good = [...l1].filter((x) => x !== work && x !== pays)[0];
    const well = [...l3].filter((x) => x !== pays && x !== joy)[0];
    checkMcqOption(LR_03, 15, `${good} ${well}`);
  }
  {
    const enc = (w) => shiftWord([...w.slice(0, 3)].reverse().concat([...w.slice(3)].reverse()).join(""), 1);
    assert.equal(enc("SYSTEM"), "TZTNFU");
    checkMcqOption(LR_03, 16, enc("PLANET"));
  }
  {
    const vowels = "AEIOU";
    const enc = (w) =>
      [...w]
        .map((c) => {
          const vi = vowels.indexOf(c);
          return vi >= 0 ? vowels[(vi + 1) % 5] : shiftChar(c, 1);
        })
        .join("");
    checkMcqOption(LR_03, 17, enc("RATE"));
  }
  {
    const tbl = { A: "@", E: "#", I: "$", K: "%", M: "&", T: "!" };
    const raw = [..."AKITE"].map((c) => tbl[c]);
    [raw[0], raw[raw.length - 1]] = [raw[raw.length - 1], raw[0]];
    checkMcqOption(LR_03, 18, raw.join(""));
  }
  {
    const m = ["CAT", "ATC", "TCA"];
    const decodeCoord = (str) => str.split(", ").map((xy) => m[Number(xy[0])][Number(xy[1])]).join("");
    assert.equal(decodeCoord("01, 00, 11"), "ACT");
    assert.notEqual(decodeCoord("01, 12, 21"), "ACT");
    assert.notEqual(decodeCoord("10, 00, 22"), "ACT");
    assert.notEqual(decodeCoord("01, 11, 02"), "ACT");
    checkMcqOption(LR_03, 19, "01, 00, 11");
  }
  assert.equal(sumPositions("SUN"), 54);
  assert.equal(sumPositions("MOON"), 57);
  checkMcqOption(LR_03, 20, String(sumPositions("STAR")));
}

function verifyLR04() {
  // Minimal family graph resolver verifying generation deltas, gender tags, and paternal/maternal paths
  function makeTree() {
    const gender = new Map();
    const parents = new Map(); // child -> Set(parent)
    const spouses = new Map(); // x -> y
    const siblings = new Map(); // x -> Set(y)
    const ensure = (m, k) => { if (!m.has(k)) m.set(k, new Set()); return m.get(k); };
    const setG = (p, g) => { if (gender.has(p)) assert.equal(gender.get(p), g); else gender.set(p, g); };
    const addParent = (par, ch, pg) => { ensure(parents, ch).add(par); if (pg) setG(par, pg); };
    const addSpouse = (a, b, ag, bg) => {
      spouses.set(a, b); spouses.set(b, a);
      if (ag) setG(a, ag); if (bg) setG(b, bg);
      // Couple shares existing children
      for (const [ch, ps] of parents.entries()) {
        if (ps.has(a)) ps.add(b);
        if (ps.has(b)) ps.add(a);
      }
    };
    const addSibling = (a, b, ag, bg) => {
      ensure(siblings, a).add(b); ensure(siblings, b).add(a);
      if (ag) setG(a, ag); if (bg) setG(b, bg);
      const union = new Set([...(parents.get(a) || []), ...(parents.get(b) || [])]);
      for (const p of union) { ensure(parents, a).add(p); ensure(parents, b).add(p); }
    };
    const allSibs = (x) => {
      const seen = new Set([x]);
      const stack = [x];
      while (stack.length) {
        const cur = stack.pop();
        for (const n of siblings.get(cur) || []) if (!seen.has(n)) { seen.add(n); stack.push(n); }
        for (const p of parents.get(cur) || []) {
          for (const [ch, ps] of parents.entries()) {
            if (ps.has(p) && !seen.has(ch)) { seen.add(ch); stack.push(ch); }
          }
        }
      }
      seen.delete(x);
      return seen;
    };
    const allParents = (x) => {
      const res = new Set(parents.get(x) || []);
      for (const s of allSibs(x)) for (const p of parents.get(s) || []) res.add(p);
      for (const p of [...res]) if (spouses.has(p)) res.add(spouses.get(p));
      return res;
    };
    const rel = (x, y) => {
      const gx = gender.get(x) || "?";
      if (spouses.get(x) === y) return gx === "M" ? "Husband" : gx === "F" ? "Wife" : "Spouse";
      if (allParents(y).has(x)) return gx === "M" ? "Father" : gx === "F" ? "Mother" : "Parent";
      if (allParents(x).has(y)) return gx === "M" ? "Son" : gx === "F" ? "Daughter" : "Child";
      if (allSibs(y).has(x)) return gx === "M" ? "Brother" : gx === "F" ? "Sister" : "Sibling (Brother or Sister)";
      for (const sp of spouses.get(y) ? [spouses.get(y)] : []) {
        if (allSibs(sp).has(x) && gx === "M") return "Brother-in-law";
      }
      for (const s of allSibs(y)) {
        if (spouses.get(x) === s && gx === "M") return "Brother-in-law";
        if (allParents(x).has(s) && gx === "F") return "Niece";
        if (allParents(x).has(s) && gx === "M") return "Nephew";
      }
      for (const p of allParents(y)) {
        const gp = gender.get(p);
        if (allSibs(p).has(x)) return gx === "M" ? (gp === "M" ? "Paternal Uncle" : gp === "F" ? "Maternal Uncle" : "Uncle") : "Aunt";
        if (allParents(p).has(x)) {
          if (gx === "M") return gp === "M" ? "Paternal Grandfather" : gp === "F" ? "Maternal Grandfather" : "Grandfather";
          if (gx === "F") return gp === "M" ? "Paternal Grandmother" : gp === "F" ? "Maternal Grandmother" : "Grandmother";
        }
        for (const u of allSibs(p)) if (allParents(x).has(u)) return "Cousin";
      }
      for (const p of allParents(x)) {
        for (const gp of allParents(p)) if (gp === y) return gx === "F" ? "Granddaughter" : gx === "M" ? "Grandson" : "Grandchild";
      }
      return "Cannot be determined";
    };
    return { setG, addParent, addSpouse, addSibling, rel, gender };
  }

  // Verify generation delta checks
  const gen = { grandparent: 2, parent: 1, sibling: 0, spouse: 0, child: -1, grandchild: -2 };
  assert.equal(gen.parent + gen.sibling + gen.child, 0);
  assert.equal(gen.parent + gen.parent, 2);
  assert.equal(gen.sibling + gen.child, -1);

  // Worked Examples graph checks
  { const t = makeTree(); t.addSibling("A", "B", "M", "F"); t.addParent("C", "B"); assert.equal(t.rel("A", "C"), "Son"); }
  { const t = makeTree(); t.addParent("P", "Q", "M"); t.addSibling("Q", "R", "F"); t.addParent("R", "S", "F"); assert.equal(t.rel("P", "S"), "Maternal Grandfather"); }
  { const t = makeTree(); t.addSibling("X", "Y", "M"); t.addParent("Z", "Y", "M"); assert.equal(t.rel("Z", "X"), "Father"); }
  { const t = makeTree(); t.addParent("M", "N", "M"); t.addSpouse("N", "O"); t.addParent("O", "P"); t.setG("P", "F"); t.addSibling("Q", "P", "M"); assert.equal(t.rel("N", "Q"), "Parent"); }

  // Verify MCQ family graphs programmatically
  { const t = makeTree(); t.addParent("R", "S", "M"); t.addParent("T", "S", "F"); t.addSpouse("R", "T", "M", "F"); checkMcqOption(LR_04, 1, t.rel("T", "R")); }
  { const t = makeTree(); t.addParent("A", "B", "F"); t.addSibling("B", "C", "M"); checkMcqOption(LR_04, 2, t.rel("A", "C")); }
  { const t = makeTree(); t.addSibling("P", "Q", "M", "M"); t.addSibling("Q", "R", "M"); t.addParent("P", "S", "M"); t.setG("S", "F"); checkMcqOption(LR_04, 3, t.rel("S", "R")); }
  { const t = makeTree(); t.addParent("K", "L", "M"); t.addParent("M", "K", "M"); checkMcqOption(LR_04, 4, t.rel("M", "L")); }
  { const t = makeTree(); t.addSibling("D", "E", "F", "F"); t.addSpouse("F", "E", "M", "F"); checkMcqOption(LR_04, 5, t.rel("F", "D")); }
  { const t = makeTree(); t.addParent("Mom", "Neha", "F"); t.addSibling("Uncle", "Mom", "M", "F"); t.addParent("Uncle", "Boy", "M"); t.setG("Boy", "M"); checkMcqOption(LR_04, 6, t.rel("Boy", "Neha")); }
  { const t = makeTree(); t.addSpouse("Man", "Wife", "M", "F"); t.addParent("Wife", "Girl", "F"); t.setG("Girl", "F"); checkMcqOption(LR_04, 7, t.rel("Girl", "Man")); }
  { const t = makeTree(); t.addSpouse("Man", "Meera", "M", "F"); checkMcqOption(LR_04, 8, t.rel("Man", "Meera")); }
  { const t = makeTree(); t.addSpouse("Vikram", "Lady", "M", "F"); checkMcqOption(LR_04, 9, t.rel("Lady", "Vikram")); }
  { const t = makeTree(); t.addParent("Dad", "Aarav", "M"); t.addParent("Dad", "Woman", "M"); t.setG("Woman", "F"); checkMcqOption(LR_04, 10, t.rel("Woman", "Aarav")); }
  { const t = makeTree(); t.addSibling("P", "Q", "M"); t.addParent("Q", "R", "M"); checkMcqOption(LR_04, 11, t.rel("P", "R")); }
  { const t = makeTree(); t.addParent("W", "X", "F"); t.addSibling("X", "Y", "M"); t.addParent("Y", "Z", "F"); checkMcqOption(LR_04, 12, t.rel("W", "Z")); }
  { const t = makeTree(); t.addSibling("A", "B", "F"); t.addParent("C", "B", "F"); t.addParent("D", "C", "M"); checkMcqOption(LR_04, 13, t.rel("A", "D")); }
  { const t = makeTree(); t.addParent("Q", "P"); t.addSibling("Q", "R", "F", "F"); t.addParent("S", "R", "F"); t.addParent("S", "T", "F"); t.setG("T", "M"); checkMcqOption(LR_04, 14, t.rel("T", "P")); }
  { const t = makeTree(); t.addSpouse("X", "Y", "M", "F"); t.addParent("X", "W", "M"); t.setG("W", "F"); t.addSpouse("W", "Z", "F", "M"); t.addParent("Z", "N", "M"); t.setG("N", "F"); checkMcqOption(LR_04, 15, t.rel("N", "Y")); }
  { const t = makeTree(); t.addSibling("A", "B", "M"); t.addParent("C", "A", "M"); t.addParent("B", "E"); t.setG("E", "F"); t.addSibling("D", "E", "M"); checkMcqOption(LR_04, 16, t.rel("C", "D")); }
  { const t = makeTree(); t.addSibling("Q", "P", "F"); t.addParent("R", "Q", "M"); t.addParent("S", "R", "F"); checkMcqOption(LR_04, 17, t.rel("S", "P")); }
  { const t = makeTree(); t.addParent("N", "M"); t.setG("M", "M"); t.addSpouse("N", "O", "F", "M"); t.addParent("O", "P", "M"); checkMcqOption(LR_04, 18, t.rel("P", "M")); }
  checkMcqOption(LR_04, 19, "Son-in-law or Daughter-in-law");
  { const t = makeTree(); t.addParent("GF", "Uncle", "M"); t.addParent("GF", "Dad", "M"); t.addParent("GF", "Aunt", "M"); t.setG("Aunt", "F"); t.addParent("Aunt", "Boy", "F"); t.setG("Boy", "M"); t.addParent("Dad", "Man", "M"); checkMcqOption(LR_04, 20, t.rel("Boy", "Man")); }
  { const t = makeTree(); t.addSibling("M", "N", "M"); t.addParent("N", "P", "M"); assert.equal(t.rel("M", "P"), "Paternal Uncle"); checkMcqOption(LR_04, 21, "M + N ÷ P"); }
  { const t = makeTree(); t.addSpouse("Y", "V", "F", "M"); t.addParent("V", "X", "M"); t.setG("X", "F"); checkMcqOption(LR_04, 22, t.rel("V", "X")); }
}

function verifyLR05() {
  const DIR_NAMES = {
    0: "North",
    45: "North-East",
    90: "East",
    135: "South-East",
    180: "South",
    225: "South-West",
    270: "West",
    315: "North-West",
  };
  const norm = (deg) => ((deg % 360) + 360) % 360;
  const dirFromDeg = (deg) => {
    const k = norm(deg);
    assert.ok(DIR_NAMES[k], `Non-standard angle ${deg}`);
    return DIR_NAMES[k];
  };
  const vecDir = (dx, dy) => {
    if (dx === 0 && dy > 0) return "North";
    if (dx === 0 && dy < 0) return "South";
    if (dy === 0 && dx > 0) return "East";
    if (dy === 0 && dx < 0) return "West";
    if (dx > 0 && dy > 0) return "North-East";
    if (dx > 0 && dy < 0) return "South-East";
    if (dx < 0 && dy < 0) return "South-West";
    return "North-West";
  };
  const stepVec = (deg, dist) => {
    const k = norm(deg);
    if (k === 0) return [0, dist];
    if (k === 90) return [dist, 0];
    if (k === 180) return [0, -dist];
    if (k === 270) return [-dist, 0];
    throw new Error(`Non-cardinal walk angle ${deg}`);
  };
  const walk = (startDeg, moves) => {
    let x = 0, y = 0, h = norm(startDeg);
    for (const [turnDeg, d] of moves) {
      h = norm(h + turnDeg);
      if (d) {
        const [dx, dy] = stepVec(h, d);
        x += dx;
        y += dy;
      }
    }
    return { x, y, h, dist: Math.hypot(x, y), dir: vecDir(x, y), backDir: vecDir(-x, -y) };
  };
  const sideOfShadow = (facingDeg, shadowDeg) => {
    const rel = norm(shadowDeg - facingDeg);
    if (rel === 0) return "Front";
    if (rel === 90) return "Right";
    if (rel === 180) return "Behind";
    if (rel === 270) return "Left";
    throw new Error(`Unexpected rel angle ${rel}`);
  };

  // Worked Examples
  assert.equal(dirFromDeg(90 + 90 - 180 + 45), "North-East");
  {
    const w = walk(0, [[0, 9], [90, 12]]);
    assert.equal(w.dist, 15);
    assert.equal(w.dir, "North-East");
  }
  {
    const w = walk(180, [[0, 14], [-90, 8], [-90, 6], [-90, 2]]);
    assert.equal(w.dist, 10);
    assert.equal(w.dir, "South-East");
  }
  assert.equal(dirFromDeg(270 + (180 - 45)), "North-East");
  assert.equal(Math.hypot(7 - (-5), 12 - (-4)), 20);

  // Diagram 2 check
  assert.equal(Math.hypot(8, 6), 10);

  // All 20 MCQs
  checkMcqOption(LR_05, 1, dirFromDeg(0 + 90 + 180));
  checkMcqOption(LR_05, 2, dirFromDeg(90 + 90 + 90));
  checkMcqOption(LR_05, 3, dirFromDeg(45 + 90));
  checkMcqOption(LR_05, 4, `${Math.hypot(8, 6)} km`);
  {
    const w = walk(0, [[0, 10], [90, 15], [90, 10]]);
    checkMcqOption(LR_05, 5, `${w.dist} m ${w.dir}`);
  }
  checkMcqOption(LR_05, 6, dirFromDeg(225 - 135));
  checkMcqOption(LR_05, 7, sideOfShadow(0, 270)); // Sunrise shadow = West (270), facing N (0)
  checkMcqOption(LR_05, 8, dirFromDeg(0 + 135 - 225));
  {
    const w = walk(0, [[0, 5], [-90, 12]]);
    checkMcqOption(LR_05, 9, `${w.dist} km ${w.dir}`);
  }
  checkMcqOption(LR_05, 10, sideOfShadow(180, 90)); // Sunset shadow = East (90), facing S (180)
  checkMcqOption(LR_05, 11, `${Math.hypot(8, 15)} km`);
  {
    const w = walk(90, [[0, 20], [90, 10], [90, 12], [-90, 5]]);
    assert.deepEqual([w.x, w.y], [8, -15]);
    checkMcqOption(LR_05, 12, `${w.dist} m`);
  }
  assert.equal(sideOfShadow(0, 90), "Right"); // Sunset shadow East is to Right when facing North
  checkMcqOption(LR_05, 13, "North");
  {
    const w = walk(180, [[0, 10], [-90, 24]]);
    checkMcqOption(LR_05, 14, `${w.dist} m ${w.backDir}`);
  }
  checkMcqOption(LR_05, 15, dirFromDeg(270 + (135 - 0)));
  checkMcqOption(LR_05, 16, dirFromDeg(270 + 90 - 180 + 135 - 45));
  assert.equal(Math.hypot(12 - (-16), 9 - (-12)), 35);
  checkMcqOption(LR_05, 17, "35 km");
  assert.equal(sideOfShadow(0, 270), "Left"); // Sunrise shadow West is to Left when facing North
  checkMcqOption(LR_05, 18, "North");
  checkMcqOption(LR_05, 19, dirFromDeg(180 + (0 - 135)));
  {
    const w = walk(0, [[0, 15], [90, 7], [90, 24], [-90, 5]]);
    assert.deepEqual([w.x, w.y], [12, -9]);
    checkMcqOption(LR_05, 20, `${w.dist} m ${w.dir}`);
  }
}

export function verify() {
  for (const pdf of ALL_PDFS) {
    assert.ok(pdf.folderLabel.length <= 22, `${pdf.filename}: folderLabel too long (${pdf.folderLabel.length})`);
    checkDistribution(pdf);
    checkNoNestedHighlights(pdf);
  }
  verifyLR01();
  verifyLR02();
  verifyLR03();
  verifyLR04();
  verifyLR05();
}

export default ALL_PDFS;
