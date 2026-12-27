import assert from "node:assert/strict";

// ---------------------------------------------------------------------------
// Internal Verification Helpers (used strictly inside exported verify())
// ---------------------------------------------------------------------------

const OPT_LABELS = ["A", "B", "C", "D"];

function assertMcqMeta(cfg, expectedCount, expectedDifficultyCounts = null) {
  const pqs = cfg.practiceQuestions || [];
  assert.equal(pqs.length, expectedCount, `${cfg.filename}: expected ${expectedCount} MCQs, got ${pqs.length}`);
  const stems = new Set();
  const ansCounts = { A: 0, B: 0, C: 0, D: 0 };
  const lvlCounts = { Easy: 0, Medium: 0, Hard: 0 };
  pqs.forEach((pq, idx) => {
    const key = pq.q.trim().toLowerCase();
    assert.ok(!stems.has(key), `${cfg.filename} Q${idx + 1}: duplicate stem`);
    stems.add(key);
    assert.equal(pq.options.length, 4, `${cfg.filename} Q${idx + 1}: need 4 options`);
    const optSet = new Set(pq.options.map((o) => String(o).trim().toLowerCase()));
    assert.equal(optSet.size, 4, `${cfg.filename} Q${idx + 1}: options must be distinct`);
    assert.ok(OPT_LABELS.includes(pq.ans), `${cfg.filename} Q${idx + 1}: invalid ans ${pq.ans}`);
    assert.ok(pq.sol && pq.sol.trim().length >= 20, `${cfg.filename} Q${idx + 1}: solution too short`);
    ansCounts[pq.ans]++;
    lvlCounts[pq.level] = (lvlCounts[pq.level] || 0) + 1;
  });
  for (const k of OPT_LABELS) {
    assert.ok(ansCounts[k] >= 4 && ansCounts[k] <= 7, `${cfg.filename}: unbalanced ans ${k}=${ansCounts[k]}`);
  }
  if (expectedDifficultyCounts) {
    assert.deepEqual(lvlCounts, expectedDifficultyCounts, `${cfg.filename}: difficulty mismatch`);
  }
  // Check no nested == inside ** or ** inside ==
  const checkText = (val, loc) => {
    if (typeof val === "string") {
      assert.ok(!/\*\*[^*]*==[^*]*\*\*/.test(val), `${cfg.filename} ${loc}: nested == inside **`);
      assert.ok(!/==(?:(?!==).)*\*\*(?:(?!==).)*==/.test(val), `${cfg.filename} ${loc}: nested ** inside ==`);
    } else if (Array.isArray(val)) {
      val.forEach((v, i) => checkText(v, `${loc}[${i}]`));
    } else if (val && typeof val === "object") {
      Object.entries(val).forEach(([k, v]) => checkText(v, `${loc}.${k}`));
    }
  };
  checkText(cfg, "root");
}

function assertAnswerMatches(cfg, qNum, expectedOptionText) {
  const pq = cfg.practiceQuestions[qNum - 1];
  assert.ok(pq, `${cfg.filename}: missing Q${qNum}`);
  const idx = OPT_LABELS.indexOf(pq.ans);
  assert.equal(
    String(pq.options[idx]).trim(),
    String(expectedOptionText).trim(),
    `${cfg.filename} Q${qNum}: ans ${pq.ans} is "${pq.options[idx]}", expected "${expectedOptionText}"`
  );
}

function ord(n) {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  const mod10 = n % 10;
  if (mod10 === 1) return `${n}st`;
  if (mod10 === 2) return `${n}nd`;
  if (mod10 === 3) return `${n}rd`;
  return `${n}th`;
}

function alphaPos(ch) {
  return ch.toUpperCase().charCodeAt(0) - 64; // A=1..Z=26
}

function posToAlpha(p) {
  const wrapped = ((((p - 1) % 26) + 26) % 26) + 1;
  return String.fromCharCode(64 + wrapped);
}

function shiftWord(word, shifts) {
  return word
    .split("")
    .map((ch, i) => posToAlpha(alphaPos(ch) + (Array.isArray(shifts) ? shifts[i] : shifts)))
    .join("");
}

function reverseLetter(ch) {
  return posToAlpha(27 - alphaPos(ch));
}

function reverseWord(word) {
  return word.split("").map(reverseLetter).join("");
}

function digitSum(n) {
  return String(Math.abs(n)).split("").reduce((s, d) => s + Number(d), 0);
}

function permutations(arr) {
  if (arr.length <= 1) return [arr.slice()];
  const out = [];
  for (let i = 0; i < arr.length; i++) {
    const rest = arr.slice(0, i).concat(arr.slice(i + 1));
    for (const p of permutations(rest)) {
      out.push([arr[i], ...p]);
    }
  }
  return out;
}

function solveOrderChains(items, constraints) {
  // constraints: array of [higher, lower] pairs
  return permutations(items).filter((p) => constraints.every(([hi, lo]) => p.indexOf(hi) < p.indexOf(lo)));
}

// ---------------------------------------------------------------------------
// Exhaustive Finite-Set Syllogism Solver (non-empty terms, 2^k - 1 Venn regions)
// ---------------------------------------------------------------------------
function evalSyllogismAtom(mask, tA, tB, kind) {
  const bitA = 1 << tA;
  const bitB = 1 << tB;
  let hasAB = false;
  let hasANotB = false;
  let hasNotAB = false;
  for (let r = 1; r <= mask.maxR; r++) {
    if (!((mask.bits >> (r - 1)) & 1)) continue;
    const inA = (r & bitA) !== 0;
    const inB = (r & bitB) !== 0;
    if (inA && inB) hasAB = true;
    else if (inA && !inB) hasANotB = true;
    else if (!inA && inB) hasNotAB = true;
  }
  switch (kind) {
    case "all": return !hasANotB;
    case "some": return hasAB;
    case "no": return !hasAB;
    case "someNot": return hasANotB;
    case "only": {
      // Standard modern rule: "Only A are B" -> All B are A AND B cannot intersect any other category C
      for (let r = 1; r <= mask.maxR; r++) {
        if (!((mask.bits >> (r - 1)) & 1)) continue;
        if ((r & bitB) !== 0 && r !== (bitA | bitB)) return false;
      }
      return true;
    }
    case "onlyAFew": return hasAB && hasANotB;
    case "someNotAll": return hasAB && hasANotB;
    default: throw new Error(`Unknown syllogism kind: ${kind}`);
  }
}

function getValidSyllogismModels(terms, statements) {
  const k = terms.length;
  const idx = Object.fromEntries(terms.map((t, i) => [t, i]));
  const maxR = (1 << k) - 1; // 7 for k=3, 15 for k=4
  const totalModels = 1 << maxR;
  const parsed = statements.map((s) => ({ kind: s.kind, a: idx[s.a], b: idx[s.b] }));
  const valid = [];
  // Require every named category to be non-empty (standard aptitude convention)
  const termMasks = terms.map((_, ti) => {
    let m = 0;
    for (let r = 1; r <= maxR; r++) {
      if ((r >> ti) & 1) m |= 1 << (r - 1);
    }
    return m;
  });
  for (let bits = 1; bits < totalModels; bits++) {
    let allNonEmpty = true;
    for (let ti = 0; ti < k; ti++) {
      if ((bits & termMasks[ti]) === 0) { allNonEmpty = false; break; }
    }
    if (!allNonEmpty) continue;
    const state = { bits, maxR };
    let ok = true;
    for (const s of parsed) {
      if (!evalSyllogismAtom(state, s.a, s.b, s.kind)) { ok = false; break; }
    }
    if (ok) valid.push(state);
  }
  return { valid, idx };
}

function checkSyllogismVerdict(terms, statements, c1, c2) {
  const { valid, idx } = getValidSyllogismModels(terms, statements);
  assert.ok(valid.length > 0, `Inconsistent premises for terms [${terms.join(",")}]`);
  const evalConc = (c) => {
    const holdsAll = valid.every((st) => evalSyllogismAtom(st, idx[c.a], idx[c.b], c.kind));
    if (c.possible) {
      const holdsSome = valid.some((st) => evalSyllogismAtom(st, idx[c.a], idx[c.b], c.kind));
      return holdsSome && !holdsAll;
    }
    return holdsAll;
  };
  const c1Def = evalConc(c1);
  const c2Def = evalConc(c2);
  if (c1Def && c2Def) return "Both";
  if (c1Def && !c2Def) return "OnlyI";
  if (!c1Def && c2Def) return "OnlyII";
  // Neither holds definitely; check complementary Either-Or (only applies to definite pairs)
  if (!c1.possible && !c2.possible) {
    const alwaysAtLeastOne = valid.every((st) => evalSyllogismAtom(st, idx[c1.a], idx[c1.b], c1.kind) || evalSyllogismAtom(st, idx[c2.a], idx[c2.b], c2.kind));
    const canIOnly = valid.some((st) => evalSyllogismAtom(st, idx[c1.a], idx[c1.b], c1.kind) && !evalSyllogismAtom(st, idx[c2.a], idx[c2.b], c2.kind));
    const canIIOnly = valid.some((st) => !evalSyllogismAtom(st, idx[c1.a], idx[c1.b], c1.kind) && evalSyllogismAtom(st, idx[c2.a], idx[c2.b], c2.kind));
    if (alwaysAtLeastOne && canIOnly && canIIOnly) return "Either";
  }
  return "Neither";
}

function solveUniqueLinear(people, predicate) {
  const hits = permutations(people).filter(predicate);
  assert.equal(hits.length, 1, `Expected unique linear arrangement, found ${hits.length}`);
  return hits[0];
}

function solveUniqueParallel(topPeople, botPeople, predicate) {
  const topPerms = permutations(topPeople);
  const botPerms = permutations(botPeople);
  const hits = [];
  for (const t of topPerms) {
    for (const b of botPerms) {
      if (predicate(t, b)) hits.push({ top: t, bot: b });
    }
  }
  assert.equal(hits.length, 1, `Expected unique parallel arrangement, found ${hits.length}`);
  return hits[0];
}

function solveUniqueCircular(people, anchor, predicate, anchorSlot = 0) {
  const others = people.filter((p) => p !== anchor);
  const hits = [];
  for (const perm of permutations(others)) {
    const arr = new Array(people.length);
    let oi = 0;
    for (let i = 0; i < people.length; i++) {
      arr[i] = i === anchorSlot ? anchor : perm[oi++];
    }
    if (predicate(arr)) hits.push(arr);
  }
  assert.equal(hits.length, 1, `Expected unique circular arrangement, found ${hits.length}`);
  return hits[0];
}

// Left/Right index helpers for clockwise circle array (0 = top/12 o'clock)
// Facing INWARD: left is clockwise (+k), right is anticlockwise (-k)
// Facing OUTWARD: left is anticlockwise (-k), right is clockwise (+k)
function cLeft(arr, person, k, facing = "in") {
  const n = arr.length;
  const i = arr.indexOf(person);
  const dir = typeof facing === "function" ? facing(i) : facing;
  return dir === "in" ? arr[(i + k) % n] : arr[(i - k + n * 4) % n];
}
function cRight(arr, person, k, facing = "in") {
  const n = arr.length;
  const i = arr.indexOf(person);
  const dir = typeof facing === "function" ? facing(i) : facing;
  return dir === "in" ? arr[(i - k + n * 4) % n] : arr[(i + k) % n];
}
function cAdj(arr, a, b) {
  const n = arr.length;
  const ia = arr.indexOf(a);
  const ib = arr.indexOf(b);
  const d = Math.abs(ia - ib);
  return d === 1 || d === n - 1;
}
function cOpp(arr, person) {
  const n = arr.length;
  assert.equal(n % 2, 0, "Opposite only exists for even N");
  return arr[(arr.indexOf(person) + n / 2) % n];
}
// North row: left = -k, right = +k. South row: left = +k, right = -k.
function lLeft(arr, person, k, dir = "N") {
  const i = arr.indexOf(person);
  const target = dir === "N" ? i - k : i + k;
  return target >= 0 && target < arr.length ? arr[target] : null;
}
function lRight(arr, person, k, dir = "N") {
  const i = arr.indexOf(person);
  const target = dir === "N" ? i + k : i - k;
  return target >= 0 && target < arr.length ? arr[target] : null;
}
function lBetweenCount(arr, a, b) {
  return Math.abs(arr.indexOf(a) - arr.indexOf(b)) - 1;
}

// ===========================================================================
// MODULE 06: Order and Ranking
// ===========================================================================

const LR_06 = {
  filename: "LR_06_Order_and_Ranking.pdf",
  moduleTag: "MODULE 06",
  folderLabel: "6. Order & Ranking",
  title: "Order and Ranking",
  subtitle: "Master row positions, opposite-end ranks, overlap vs non-overlap cases, position swaps, and comparison chains.",
  keyOutcomes: [
    "Find total count or opposite-end rank reliably using T = L + R - 1",
    "Distinguish maximum (non-overlapping) and minimum (overlapping) totals between two positions",
    "Solve position-interchange problems in one step using the equal-shift principle",
    "Chain vertical inequalities (>, <) for height, marks, age, and weight puzzles",
    "Spot impossible overlap cases and hidden 'shifted position' traps immediately",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "How to count people accurately in rows, queues, and comparison chains without off-by-one errors.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "**Order and Ranking** tests your ability to track a person's **exact position** inside a horizontal row (left to right) or a vertical list (top to bottom), and to arrange objects using comparisons like taller, heavier, older, or higher-scoring. Every mistake in this chapter comes from one tiny habit: **double-counting** a person or **confusing 'ranks apart' with 'people between'**.",
    },
    {
      type: "bullets",
      items: [
        "**Position vs Gap:** If A is 3rd from the left and B is 7th from the left, they are `7 - 3 = 4` ranks apart, but only `7 - 3 - 1 = 3` people sit **strictly between** them (seats 4, 5, and 6).",
        "**Why we subtract 1 in T = L + R - 1:** Counting from the left includes the chosen person once; counting from the right includes the **same** person a second time. Subtracting `1` removes that duplicate count.",
        "**Direction default:** If a row question mentions no facing direction, assume everyone faces **North** (your own left is Left, your own right is Right). In vertical lists, **Top / Front / Ahead** is index 1 and **Bottom / Back / Behind** is index `T`.",
      ],
    },
    {
      type: "diagram",
      kind: "linearSeat",
      fullWidth: true,
      height: 102,
      title: "Visual Proof of T = L + R - 1 (Row of 9 Students Facing North)",
      note: "Riya is counted as 4th from the Left (1, 2, 3, [4]) AND 6th from the Right (9, 8, 7, 6, 5, [4]). Because Riya is counted twice, Total = 4 + 6 - 1 = 9.",
      rows: [
        {
          label: "North Row",
          facing: "up",
          seats: [
            { pos: "L1 / R9", name: "S1" },
            { pos: "L2 / R8", name: "S2" },
            { pos: "L3 / R7", name: "S3" },
            { pos: "L4 / R6", name: "Riya", sub: "Counted 2x", highlight: true },
            { pos: "L5 / R5", name: "S5" },
            { pos: "L6 / R4", name: "S6" },
            { pos: "L7 / R3", name: "S7" },
            { pos: "L8 / R2", name: "S8" },
            { pos: "L9 / R1", name: "S9" },
          ],
        },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.15,
      headers: ["Phrase in Question", "Meaning (Facing North / Top = 1)", "Quick Example", "Off-by-One Trap"],
      rows: [
        ["k-th from Left / Top", "Position index = k (k - 1 people strictly before)", "5th from left -> 4 people on left", "Never say 5 people are on the left."],
        ["k people ahead of A", "A's rank from front = k + 1", "17 ahead of Arjun -> rank 18th", "Rank includes Arjun himself (+1)."],
        ["k-th to the right of A", "pos(target) = pos(A) + k", "3rd right of seat 14 -> seat 17", "Only k - 1 people sit BETWEEN them."],
        ["k people strictly between A and B", "|pos(A) - pos(B)| = k + 1", "3 between seats 4 and 8", "Difference of ranks is k + 1, not k."],
        ["Exactly in the middle of A and B", "pos(M) = (pos(A) + pos(B)) / 2 (same end!)", "Mid of 8th and 26th -> 17th", "Convert BOTH ranks to the same end first!"],
        ["Interchange (Swap) seats", "A moves into B's exact seat; B into A's seat", "A_new shares B_old's opposite rank", "Use A_new + B_old - 1 for Total!"],
      ],
      colWidths: [24, 30, 24, 22],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Keep every ranking equation grounded in seat counting so you can reconstruct it in 2 seconds under pressure.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Total People in a Row",
          formula: "T = L + R - 1",
          why: "Both L and R include the anchor person, so subtract 1 to avoid double-counting.",
        },
        {
          name: "Rank from the Opposite End",
          formula: "R = T - L + 1    (and  L = T - R + 1)",
          why: "There are (T - L) people strictly on the right; add 1 for the person's own rank.",
        },
        {
          name: "Between Count (Non-Overlapping)",
          formula: "If L + R < T:   Between = T - (L + R)",
          why: "L people on the left and R people on the right do not cross, leaving T - L - R untouched seats.",
        },
        {
          name: "Between Count (Overlapping)",
          formula: "If L + R > T + 1:   Between = (L + R) - T - 2",
          why: "L + R exceeds T by the people counted twice (both anchors plus the people between them); subtract 2 anchors.",
        },
        {
          name: "Maximum Total (Simple / Non-Overlapping)",
          formula: "T_max = L + R + B    (always valid for any B >= 0)",
          why: "Place A from the left, B people in the middle, and C from the right with zero overlap.",
        },
        {
          name: "Minimum Total (Overlapping Case)",
          formula: "T_min = L + R - B - 2    (VALID ONLY IF  B <= min(L, R) - 2)",
          why: "When crossing over, the smaller rank must still fit all B between-people plus the other anchor inside it.",
        },
        {
          name: "Position Interchange (Swap) Total",
          formula: "T = A_new(from L) + B_old(from R) - 1",
          why: "After swapping, A sits in B's exact old chair, so both ranks describe the SAME physical chair.",
        },
        {
          name: "Swap Opposite Rank (Equal Shift)",
          formula: "B_new(from R) = B_old(from R) + [A_new(from L) - A_old(from L)]",
          why: "Moving from chair 1 to chair 2 changes A's left-rank by +d, which equals the shift in B's right-rank.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Deep walkthrough of all five high-frequency Order and Ranking patterns.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Single-Person Total & Rank Shifts",
      red: true,
    },
    {
      type: "text",
      text: "When a question gives a person's shift (for example, `moved 4 places back` or `5 places to the right`), **always apply the shift to the rank from the SAME end first**, and only then convert to the opposite end using `T - rank + 1`. Moving toward the **right** increases the Left-rank and decreases the Right-rank. Moving **ahead/front** decreases the Top-rank.",
    },
    {
      type: "heading",
      text: "Type B: Overlap vs Non-Overlap (Max vs Min Total)",
      red: true,
    },
    {
      type: "text",
      text: "Suppose `A` is `5th` from the left, `B` is `4th` from the right, and `1` person sits between them. Can they sit **without crossing**? Yes: `5 + 4 + 1 = 10`. Can they **cross over** so `B` sits to the left of `A`? Check the validity gate: `B <= min(L, R) - 2` -> `1 <= min(5, 4) - 2 = 2` (TRUE!). So minimum total = `5 + 4 - 1 - 2 = 6`. **What if `B = 3` instead?** Then `3 <= 2` is FALSE - `B` would fall off the left end of the row! So only the non-overlapping total (`5 + 4 + 3 = 12`) exists.",
    },
    {
      type: "diagram",
      kind: "linearSeat",
      fullWidth: true,
      height: 158,
      title: "Non-Overlapping (Maximum) vs Overlapping (Minimum) Case: A = 5th L, B = 4th R, 1 Between",
      note: "Both rows satisfy A = 5th from Left, B = 4th from Right, and exactly 1 person between them. Max = 5 + 4 + 1 = 10; Min = 5 + 4 - 1 - 2 = 6.",
      rows: [
        {
          label: "Max (10)",
          facing: "up",
          seats: [
            { pos: "1", name: "S1" },
            { pos: "2", name: "S2" },
            { pos: "3", name: "S3" },
            { pos: "4", name: "S4" },
            { pos: "5", name: "A", sub: "5L / 6R", highlight: true },
            { pos: "6", name: "Mid", sub: "between" },
            { pos: "7", name: "B", sub: "7L / 4R", highlight: true },
            { pos: "8", name: "S8" },
            { pos: "9", name: "S9" },
            { pos: "10", name: "S10" },
          ],
        },
        {
          label: "Min (6)",
          facing: "up",
          seats: [
            { pos: "1", name: "S1" },
            { pos: "2", name: "S2" },
            { pos: "3", name: "B", sub: "3L / 4R", highlight: true },
            { pos: "4", name: "Mid", sub: "between" },
            { pos: "5", name: "A", sub: "5L / 2R", highlight: true },
            { pos: "6", name: "S6" },
          ],
        },
      ],
    },
    {
      type: "heading",
      text: "Type C: Swapping Positions (Interchange)",
      red: true,
    },
    {
      type: "text",
      text: "Imagine **two physical chairs**: Chair X (`A`'s old seat) and Chair Y (`B`'s old seat). When `A` and `B` swap, **`A` moves into Chair Y**. Now you know Chair Y's **Left rank** (from `A`'s new rank) AND Chair Y's **Right rank** (from `B`'s old rank)! Instantly compute `T = A_new + B_old - 1`. Even better: the gap between the two chairs equals `|A_new - A_old| - 1`, and `B`'s new rank from `B`'s original end shifts by the **exact same signed amount** `(A_new - A_old)` (positive if moving apart, negative if overlapping!).",
    },
    {
      type: "heading",
      text: "Type D: Midpoint & Subgroup Counts",
      red: true,
    },
    {
      type: "text",
      text: "To find the exact middle person between `A` and `B`, convert **both** positions to the Left end (or both to Top), then average `(posA + posB) / 2`. Note that an exact single middle person exists only when `posA + posB` is **even** (meaning an odd number of people sit strictly between them). For **boys/girls rank puzzles**, remember: `Total ahead of X = rank(X) - 1 = (boys ahead) + (girls ahead)`.",
    },
    {
      type: "heading",
      text: "Type E: Vertical Comparison Chains",
      red: true,
    },
    {
      type: "text",
      text: "Turn every sentence into a short inequality arrow using **`>`** (`taller / heavier / older / higher marks`). Always **chain pieces together by matching common letters**: from `P > Q`, `S > P`, and `T > S`, build `T > S > P > Q`. If a letter floats unconnected on one side (e.g., `Q > R` and `Q > M` with no link between `R` and `M`), then the exact shortest item **cannot be determined** — never invent an order!",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples progressing from foundational counting to overlap validity and swaps.",
      fullWidth: true,
    },
    {
      type: "examples",
      items: [
        {
          title: "Total Students in a Row",
          level: "Easy",
          q: "Rahul stands 12th from the left end and 19th from the right end of a row. How many students are in the row?",
          steps: [
            "Identify both ranks for the same person (Rahul): `L = 12`, `R = 19`.",
            "Apply `T = L + R - 1` (subtract 1 because Rahul is counted from both ends).",
            "`T = 12 + 19 - 1 = 30`.",
          ],
          ans: "30 students",
        },
        {
          title: "Rank from the Opposite End",
          level: "Easy",
          q: "In a class of 45 students, Maya ranks 16th from the top. What is her rank from the bottom?",
          steps: [
            "Given `T = 45` and `Top = 16`.",
            "There are `45 - 16 = 29` students ranked strictly below Maya.",
            "Therefore her rank from the bottom is `29 + 1 = 30th`.",
          ],
          ans: "30th from the bottom",
        },
        {
          title: "People Between (Checking Overlap First)",
          level: "Medium",
          q: "In a row of 40 students, Kavya is 14th from the left and Dev is 18th from the right. How many students sit between them?",
          steps: [
            "Sum the two ranks: `L + R = 14 + 18 = 32`.",
            "Compare with total `T = 40`: since `32 < 40`, this is a **non-overlapping** case.",
            "Between = `T - (L + R) = 40 - 32 = 8`.",
          ],
          ans: "8 students",
        },
        {
          title: "Maximum vs Minimum Total Students",
          level: "Medium",
          q: "Anu is 15th from the left, Rohit is 12th from the right, and 4 students sit between them. Find both the maximum and minimum possible totals.",
          steps: [
            "**Maximum (non-overlapping):** `T_max = 15 + 12 + 4 = 31`.",
            "**Validity check for Minimum:** Is `B <= min(L, R) - 2`? Check `4 <= min(15, 12) - 2 = 10` -> **Yes!**",
            "**Minimum (overlapping):** `T_min = 15 + 12 - 4 - 2 = 21`.",
            "Verify: at `T = 21`, Rohit is `21 - 12 + 1 = 10th` from left, Anu is `15th` from left -> between `{11,12,13,14}` = `4`!",
          ],
          ans: "Maximum = 31, Minimum = 21",
        },
        {
          title: "Position Interchange (Swap) — Complete Breakdown",
          level: "Hard",
          q: "In a row, A is 11th from the left and B is 16th from the right. After swapping places, A becomes 20th from the left. Find (a) total students, (b) B's new rank from the right, and (c) students between them.",
          steps: [
            "Chair Y (B's old chair) is now occupied by A: `L = 20` and `R = 16`.",
            "(a) Total: `T = 20 + 16 - 1 = 35`.",
            "(b) Shift in A's left rank: `20 - 11 = +9`. Apply the same signed shift to B: `B_new = 16 + 9 = 25th` from right.",
            "(c) Students between old A (`11L`) and new A (`20L`): `20 - 11 - 1 = 8`.",
          ],
          ans: "Total = 35, B's new rank = 25th, Between = 8",
        },
        {
          title: "Vertical Height Comparison Chain",
          level: "Hard",
          q: "Five friends P, Q, R, S, and T have distinct heights. P is taller than Q and R. S is taller than P but shorter than T. R is taller than Q. Who is the second shortest?",
          steps: [
            "From 'S taller than P, shorter than T': `T > S > P`.",
            "From 'P taller than Q and R' and 'R taller than Q': `P > R > Q`.",
            "Merge on the common letter `P`: `T > S > P > R > Q`.",
            "Shortest is `Q`; **second shortest** is `R`.",
          ],
          ans: "R",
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
      subtitle: "High-speed ranking reflexes paired side-by-side with the traps that cause off-by-one losses.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Same-chair swap hack:** Never draw the full row for swap questions — pair `New rank of A` with `Old rank of B`, add them, and subtract `1`.",
        "**Instant overlap test:** Compare `L + R` directly against `T`. Smaller than `T` means gap (`T - L - R`). Bigger than `T + 1` means overlap (`L + R - T - 2`). Equal to `T` or `T + 1` means `0` between!",
        "**Signed-shift trick:** A moved from `11L` to `20L` (`+9`)? Add `+9` to `B`'s right rank. Moved from `18L` to `12L` (`-6`)? Subtract `6` from `B`'s right rank!",
        "**Convert once for midpoints:** Turn Right-rank into Left-rank, then take the plain average `(L1 + L2) / 2`.",
        "**Subgroup anchor:** When total ahead = `R - 1`, split it immediately into `(Group A ahead) + (Group B ahead)` before touching the tail.",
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
        "**Forgetting the -1 in T = L + R - 1:** Giving `12 + 19 = 31` instead of `30` double-counts the anchor person.",
        "**Blindly applying T_min formula:** `T_min = L + R - B - 2` fails whenever `B > min(L, R) - 2`! Always check the gate first.",
        "**Confusing 'between' with rank difference:** Between seats `11` and `20` there are `8` seats, NOT `9`.",
        "**Averaging opposite ends:** Never compute `(Left + Right) / 2` for a midpoint — always convert both to the SAME end first.",
        "**Treating '17 ahead of Arjun' as rank 17:** 17 people ahead means Arjun is **18th**.",
        "**Assuming unlinked ranks:** In comparison chains, if two items have no path connecting them, pick 'Cannot be determined' rather than guessing.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Question Trigger", "Immediate Action / Formula", "Validity Condition / Sanity Check"],
      rows: [
        ["Single person, both ends given", "T = L + R - 1", "Verify both ranks refer to the SAME person."],
        ["Total + one end -> opposite end", "Opposite = T - Given + 1", "Sum of both ends must equal T + 1."],
        ["Total + L + R -> find Between", "Gap: T - L - R  |  Overlap: L + R - T - 2", "If L + R = T or T + 1, Between = 0 (adjacent!)."],
        ["L + R + Between -> Min / Max Total", "Max = L+R+B  |  Min = L+R-B-2", "Min valid ONLY when B <= min(L, R) - 2."],
        ["Two people swap chairs", "T = A_new + B_old - 1  |  B_new = B_old + (A_new - A_old)", "Works for both non-overlap (+shift) and overlap (-shift)!"],
        ["Exact middle of A and B", "Convert both to Left -> (L_A + L_B) / 2", "Requires (L_A + L_B) to be even for 1 unique seat."],
      ],
      colWidths: [28, 38, 34],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "In a merit list, Aarav ranks 9th from the top and 24th from the bottom. How many students are on the list?",
      options: ["31", "32", "33", "34"],
      ans: "B",
      sol: "Both ranks refer to Aarav, so he is counted twice if we simply add them. Total = L + R - 1 = 9 + 24 - 1 = 32 students.",
    },
    {
      level: "Easy",
      q: "In a class of 52 students, Priya ranks 18th from the top. What is her rank from the bottom?",
      options: ["33rd", "34th", "35th", "36th"],
      ans: "C",
      sol: "Students strictly below Priya = 52 - 18 = 34. Her rank from the bottom = 34 + 1 = 35th. Check: 18 + 35 - 1 = 52.",
    },
    {
      level: "Easy",
      q: "In a row of 38 students facing North, Kiran is 14th from the left. Mohan sits 3rd to the right of Kiran. What is Mohan's rank from the right end?",
      options: ["22nd", "21st", "23rd", "24th"],
      ans: "A",
      sol: "3rd to the right of 14th from the left puts Mohan at 14 + 3 = 17th from the left. From the right end: 38 - 17 + 1 = 22nd.",
    },
    {
      level: "Easy",
      q: "In a morning assembly line, there are 17 students strictly ahead of Arjun and 12 students strictly behind him. How many students are in the line?",
      options: ["27", "28", "29", "30"],
      ans: "D",
      sol: "Count ahead + Arjun himself + behind = 17 + 1 + 12 = 30 students. (Arjun's rank from the front is 18th, and from the back is 13th.)",
    },
    {
      level: "Easy",
      q: "In a ticket queue of 29 people, Sneha is 11th from the front. If she shifts 4 places further back in the queue, what is her new position from the back?",
      options: ["14th", "15th", "16th", "13th"],
      ans: "B",
      sol: "Shifting 4 places back increases her front rank: 11 + 4 = 15th from the front. Her new position from the back = 29 - 15 + 1 = 15th.",
    },
    {
      level: "Easy",
      q: "Five books A, B, C, D, and E have different thicknesses. A is thicker than B, C is thicker than A, D is thicker than C, and E is thinner than B. Which book is in the exact middle when arranged by thickness?",
      options: ["B", "C", "A", "D"],
      ans: "C",
      sol: "Chain the comparisons: D > C > A > B > E. Out of 5 books, the 3rd (middle) book is A.",
    },
    {
      level: "Medium",
      q: "In a row of 48 students, Neha is 19th from the left and Vikram is 15th from the right. How many students sit strictly between them?",
      options: ["14", "13", "15", "12"],
      ans: "A",
      sol: "Check L + R = 19 + 15 = 34. Since 34 < 48, they do not overlap. Students strictly between = 48 - 34 = 14.",
    },
    {
      level: "Medium",
      q: "In a row of 30 students, Tara is 21st from the left and Omar is 18th from the right. How many students sit strictly between them?",
      options: ["9", "8", "6", "7"],
      ans: "D",
      sol: "Check L + R = 21 + 18 = 39. Since 39 > 30 + 1, they overlap! Students strictly between = (L + R) - T - 2 = 39 - 30 - 2 = 7. Check: Omar is 30 - 18 + 1 = 13th from left; between 13 and 21 are seats 14..20 (7 students).",
    },
    {
      level: "Medium",
      q: "In a row, Meera is 13th from the left, Zaid is 16th from the right, and exactly 5 students sit between them. What is the MINIMUM possible number of students in the row?",
      options: ["21", "22", "24", "34"],
      ans: "B",
      sol: "First check if overlap is possible: B = 5 <= min(13, 16) - 2 = 11 (valid!). So T_min = L + R - B - 2 = 13 + 16 - 5 - 2 = 22. Check: at T = 22, Zaid is 7th from left, Meera is 13th -> 5 seats (8..12) between them.",
    },
    {
      level: "Medium",
      q: "Rohit is 8th from the left, Pooja is 14th from the right, and 3 students sit between them. What is the MAXIMUM possible number of students in the row?",
      options: ["17", "22", "25", "26"],
      ans: "C",
      sol: "Maximum total happens in the non-overlapping arrangement: T_max = L + R + B = 8 + 14 + 3 = 25 students.",
    },
    {
      level: "Medium",
      q: "In a row, Dev is 10th from the left and Ritu is 13th from the right. After they swap positions, Dev becomes 19th from the left. How many people are in the row?",
      options: ["31", "32", "30", "29"],
      ans: "A",
      sol: "After swapping, Dev occupies Ritu's old chair. That single chair is 19th from the left and 13th from the right. Total = 19 + 13 - 1 = 31 people.",
    },
    {
      level: "Medium",
      q: "In a row, Varun is 14th from the left and Ananya is 17th from the right. When they interchange positions, Varun becomes 23rd from the left. What is Ananya's new rank from the right end?",
      options: ["23rd", "24th", "25th", "26th"],
      ans: "D",
      sol: "Varun's left rank shifts from 14 to 23 (a change of +9). By the equal-shift principle, Ananya's right rank shifts by the same +9: 17 + 9 = 26th from the right. (Check: Total = 23 + 17 - 1 = 39; Ananya's new left = 14 -> right = 39 - 14 + 1 = 26th.)",
    },
    {
      level: "Medium",
      q: "In a row of 37 students facing North, Kabir is 8th from the left and Dia is 12th from the right. If Nisha sits exactly in the middle of Kabir and Dia, what is Nisha's position from the left end?",
      options: ["16th", "17th", "18th", "19th"],
      ans: "B",
      sol: "Convert Dia to the left end: 37 - 12 + 1 = 26th from the left. Since Kabir is 8th and Dia is 26th, the exact midpoint is (8 + 26) / 2 = 34 / 2 = 17th from the left.",
    },
    {
      level: "Medium",
      q: "Five students P, Q, R, S, and T scored distinct marks. P scored more than Q, R scored more than S, Q scored more than R, and T scored more than P. Who scored the highest marks?",
      options: ["P", "Q", "T", "R"],
      ans: "C",
      sol: "Chain all clues: T > P, P > Q, Q > R, and R > S gives T > P > Q > R > S. Therefore T scored the highest marks.",
    },
    {
      level: "Hard",
      q: "In a row, A is 16th from the left, B is 14th from the right, and exactly 15 people sit between them. Which of the following is the ONLY valid total number of people in the row?",
      options: ["45", "13", "14", "44"],
      ans: "A",
      sol: "Test the overlap gate: B = 15 <= min(16, 14) - 2 = 12 is FALSE! So A and B cannot overlap (15 people cannot fit inside a 14-seat span). Only the non-overlapping total is valid: T = 16 + 14 + 15 = 45.",
    },
    {
      level: "Hard",
      q: "In a class of 60 students, there are twice as many girls as boys. Rohan (a boy) ranks 17th from the top overall. If 9 girls are ranked ahead of Rohan, how many boys are ranked strictly behind Rohan?",
      options: ["10", "11", "13", "12"],
      ans: "D",
      sol: "Total girls = 40, total boys = 20. Students strictly ahead of Rohan = 17 - 1 = 16. Since 9 are girls, boys ahead = 16 - 9 = 7. Including Rohan himself makes 8 boys accounted for, leaving 20 - 8 = 12 boys strictly behind him.",
    },
    {
      level: "Hard",
      q: "In a row facing North, Amit is 22nd from the left and Sona is 22nd from the right. After they swap places, Amit becomes 15th from the left. How many students sit strictly between Amit and Sona?",
      options: ["5", "6", "7", "8"],
      ans: "B",
      sol: "Amit's new seat (Sona's old seat) is 15th from the left AND 22nd from the right, so Total = 15 + 22 - 1 = 36. Amit moved from 22nd left to 15th left, so the two seats are 22 and 15 from the left. Strictly between them are seats 16, 17, 18, 19, 20, 21 -> 22 - 15 - 1 = 6 students.",
    },
    {
      level: "Hard",
      q: "In a row of 41 students facing North, Tina shifts 5 places to her right and becomes 19th from the left end. What was Tina's ORIGINAL position from the right end?",
      options: ["26th", "27th", "28th", "29th"],
      ans: "C",
      sol: "Moving 5 places to the right increased Tina's left rank by 5. So her original left rank was 19 - 5 = 14th. Convert to the right end: 41 - 14 + 1 = 28th from the right.",
    },
    {
      level: "Hard",
      q: "Six boxes P, Q, R, S, T, and U have distinct weights. P is heavier than Q, S is heavier than T, U is heavier than P, T is heavier than U, and Q is heavier than R. How many boxes are heavier than P?",
      options: ["3", "2", "4", "1"],
      ans: "A",
      sol: "Chain the clues: S > T > U > P > Q > R. The boxes strictly heavier than P are S, T, and U -> exactly 3 boxes.",
    },
    {
      level: "Hard",
      q: "In a row, X is 18th from the left and Y is 20th from the right. After they interchange seats, X becomes 12th from the left. What are (total people in the row, Y's new rank from the right)?",
      options: ["31, 26th", "37, 14th", "31, 13th", "31, 14th"],
      ans: "D",
      sol: "X's new seat (Y's old seat) is 12th from left and 20th from right, so Total = 12 + 20 - 1 = 31. X's left rank shifted by 12 - 18 = -6 (overlapping swap). Apply -6 to Y's right rank: 20 - 6 = 14th from the right. Check: Y's new left = 18 -> right = 31 - 18 + 1 = 14th.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Formula", "Expression", "Watch Out For"],
      rows: [
        ["Total from both ends", "T = L + R - 1", "Only for the same person."],
        ["Opposite end", "R = T - L + 1", "Verify L + R = T + 1."],
        ["Between (given T)", "T - L - R (gap)  OR  L + R - T - 2 (overlap)", "0 when L + R is T or T + 1."],
        ["Max / Min Total", "Max = L + R + B  |  Min = L + R - B - 2", "Min needs B <= min(L, R) - 2."],
        ["Swap Shortcut", "T = A_new + B_old - 1  |  shift = A_new - A_old", "Negative shift = overlapping swap!"],
      ],
      colWidths: [25, 42, 33],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "3-Second Final Check Before Clicking",
      items: [
        "Did you check whether `L + R` exceeds `T + 1` before subtracting for 'between'?",
        "Did you convert both ranks to the **same end** before taking a midpoint or difference?",
        "For swaps, verify the two seats give the exact same `T` from both perspectives!",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 07: Analogy and Classification
// ===========================================================================

const LR_07 = {
  filename: "LR_07_Analogy_and_Classification.pdf",
  moduleTag: "MODULE 07",
  folderLabel: "7. Analogy & Classif.",
  title: "Analogy and Classification",
  subtitle: "Decode semantic, number, and letter analogies and master Odd-One-Out elimination systematically.",
  keyOutcomes: [
    "Build a tight 'Bridge Sentence' to crack word-pair analogies without guessing",
    "Recognize 10 high-frequency semantic categories (synonym, tool-worker, capital, currency, etc.)",
    "Test number analogies in priority order: squares, cubes, primes, factors, and digit sums",
    "Convert letter analogies quickly using EJOTY (5-10-15-20-25) and opposite pairs (sum = 27)",
    "Solve Odd-One-Out questions by confirming a single rule shared by exactly 3 of 4 options",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "How to spot hidden relationships between words, numbers, and letter clusters in seconds.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "Two closely related skills drive this module. In **Analogy** (`A : B :: C : D`, read as `'A is to B as C is to D'`), you discover the exact relationship connecting `A` and `B` and apply the **same relationship in the same direction** to find `D`. In **Classification (Odd-One-Out)**, four options are given: **three share one clear rule** and the **fourth breaks that rule**.",
    },
    {
      type: "bullets",
      items: [
        "**The Bridge-Sentence Method:** Never jump straight to the options. Write a crisp sentence linking `A` and `B` (for example: `'A SCALPEL is the primary cutting tool used by a SURGEON'`). Plug `C` and each option into that exact blank.",
        "**Order Matters:** `Tool : Worker` is NOT equal to `Worker : Tool`. If `A` is the cause and `B` is the effect, `C` must be the cause and `D` must be the effect.",
        "**The 3-of-4 Rule for Classification:** Never pick an odd item just because it 'feels different'. State a **single positive rule** that is true for ALL three other choices and false only for the odd one.",
      ],
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 78,
      title: "4-Step Bridge-Sentence Workflow for Analogies",
      note: "If two options both fit your first bridge sentence, make the bridge more specific (for example, add 'cutting', 'capital city', or 'female/young').",
      steps: [
        { tag: "STEP 1", title: "Read A : B", sub: "Ignore options first" },
        { tag: "STEP 2", title: "Build Bridge", sub: "1 exact sentence rule", highlight: true },
        { tag: "STEP 3", title: "Lock Direction", sub: "Check A->B vs B->A" },
        { tag: "STEP 4", title: "Test C : ?", sub: "Match 1 option cleanly", highlight: true },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.0,
      headers: ["Semantic Category", "Bridge Template", "Original Examples", "Direction / Fact Trap"],
      rows: [
        ["Synonym", "A means nearly the same as B", "BRIEF : CONCISE  |  VALID : SOUND", "Check degree (mild vs extreme)."],
        ["Antonym", "A is the direct opposite of B", "EXPAND : CONTRACT  |  RIGID : FLEXIBLE", "Avoid near-opposites that differ in part of speech."],
        ["Part : Whole", "A is one component of B", "PETAL : FLOWER  |  RUNG : LADDER", "Do not flip Whole : Part with Part : Whole."],
        ["Tool : Worker", "A is a tool used by B", "SCALPEL : SURGEON  |  CHISEL : SCULPTOR", "Worker : Tool swaps the order!"],
        ["Worker : Workplace", "A primarily works in B", "JUDGE : COURTROOM  |  CHEF : KITCHEN", "Match the standard professional workplace."],
        ["Cause : Effect", "A produces or leads to B", "FRICTION : HEAT  |  DROUGHT : FAMINE", "Check which event happens first."],
        ["Country : Capital", "B is the official capital of A", "CANADA : OTTAWA  |  AUSTRALIA : CANBERRA", "Largest city is often NOT the capital!"],
        ["Country : Currency", "B is the currency used in A", "JAPAN : YEN  |  THAILAND : BAHT", "Check South Korea (Won) vs Japan (Yen)."],
        ["Animal : Sound / Young", "B is the sound or young of A", "CAT : KITTEN  |  HORSE : NEIGH", "Distinguish young one vs male/female."],
        ["Study : Subject", "A is the scientific study of B", "BOTANY : PLANTS  |  ORNITHOLOGY : BIRDS", "Notice -logy (study) vs -meter (measuring tool)."],
      ],
      colWidths: [19, 27, 30, 24],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Priority ladders and alphabet shortcuts that turn number and letter questions into instant mental checks.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Number Analogy Priority Ladder",
          formula: "1) n^2 ± k  ->  2) n^3 ± k  ->  3) Prime / Composite  ->  4) (a × n) ± b  ->  5) Digit Sum / Product",
          why: "Always check powers and primes before custom arithmetic so you spot standard rules in under 5 seconds.",
        },
        {
          name: "EJOTY Letter Position Anchor",
          formula: "E = 5  |  J = 10  |  O = 15  |  T = 20  |  Y = 25",
          why: "Every letter from A(1) to Z(26) is at most 2 steps away from an EJOTY landmark.",
        },
        {
          name: "Opposite (Reverse) Letter Pair Rule",
          formula: "Position(L1) + Position(L2) = 27    (A<->Z, B<->Y, C<->X, ..., M<->N)",
          why: "Reversing A=1..Z=26 swaps position p with (27 - p), so every opposite pair always sums to 27.",
        },
        {
          name: "Circular Alphabet Wrap (Shift Mod 26)",
          formula: "Z + 1 -> A   |   A - 1 -> Z   |   newPos = ((pos - 1 + shift) mod 26) + 1",
          why: "When a shift goes past Z(26) or below A(1), loop around the 26-letter ring cleanly.",
        },
        {
          name: "Classification Priority Rule",
          formula: "Specific rule (prime / exact cube / alloy) beats vague rule (even/odd or vowel count)",
          why: "When a number fits a structural math property, test all 4 options against it before falling back.",
        },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.95,
      headers: ["Letter", "A", "B", "C", "D", "E*", "F", "G", "H", "I", "J*", "K", "L", "M"],
      rows: [
        ["Forward #", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13"],
        ["Opposite", "Z", "Y", "X", "W", "V", "U", "T", "S", "R", "Q", "P", "O", "N"],
        ["Opp #", "26", "25", "24", "23", "22", "21", "20", "19", "18", "17", "16", "15", "14"],
      ],
      colWidths: [14, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Deep walkthrough of semantic analogies, numeric transformations, letter coding, and Odd-One-Out elimination.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Semantic / Word Analogies",
      red: true,
    },
    {
      type: "text",
      text: "Word analogies reward **precision**. Suppose the prompt asks `AUTHOR : BOOK :: ?`. Both `PAINTER : BRUSH` and `COMPOSER : SYMPHONY` involve creative workers, so refine the bridge: `'An author creates the finished work called a book'`. Now `PAINTER : BRUSH` fails (a brush is a tool, not the finished work), while `COMPOSER : SYMPHONY` matches 100%!",
    },
    {
      type: "heading",
      text: "Type B: Number & Number-Pair Analogies",
      red: true,
    },
    {
      type: "text",
      text: "Look at the **growth ratio** from `A` to `B`. If `B` is roughly `A^2`, test `n^2`, `n^2 + n`, or `(n + 1)^2`. If `B` jumps much faster (`3 -> 24`, `4 -> 60`, `5 -> 120`), immediately test `n^3 - n` or `n^3 + n`! If `B` is much **smaller** than `A` (`348 -> 15`, `23 -> 25`), test **digit operations**: sum of digits, product of digits, or `(sum of digits)^2`.",
    },
    {
      type: "heading",
      text: "Type C: Letter & Cluster Analogies",
      red: true,
    },
    {
      type: "text",
      text: "Convert EVERY letter into its `1..26` number immediately — never eyeball gaps! Check three common templates in order: (1) **Constant shift** (`+2, +2, +2`), (2) **Progressive or alternating shift** (`+1, +2, +3` or `+2, -1, +2, -1`), and (3) **Opposite-pair replacement** where every paired letter adds to `27` (`A<->Z`, `C<->X`, `E<->V`).",
    },
    {
      type: "heading",
      text: "Type D: Odd-One-Out (Words, Numbers & Letter Clusters)",
      red: true,
    },
    {
      type: "text",
      text: "In **Word Classification**, test category membership first (metal vs alloy, planet vs moon, mammal vs reptile, capital vs non-capital city). In **Number Classification**, test (1) prime vs composite, (2) square/cube `± k`, (3) divisibility by a common factor (`3, 4, 7, 9, 11`), and (4) digit sum. In **Letter-Cluster Classification**, write out the step differences between consecutive letters (`+2, +2` vs `+2, +3`), vowel/consonant count, or opposite-pair sum `= 27`.",
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Odd-One-Out Type", "Check 1 (Fastest)", "Check 2", "Check 3 (Fallback)"],
      rows: [
        ["Words", "Exact scientific/real-world category (3 same, 1 outside)", "Function / part / state (solid, liquid, gas)", "Letter count or vowel pattern (only if no meaning link!)"],
        ["Numbers", "Prime vs composite (remember 51 = 3 × 17, 57 = 3 × 19!)", "Powers: n^2 ± k  or  n^3 ± k", "Common divisor, odd/even, or sum of digits"],
        ["Number Pairs (a, b)", "b = a^2 ± k  or  b = a^3 ± k", "b = m × a ± c", "Digit sum relationship or HCF / co-prime"],
        ["Letter Clusters", "Step differences between letters (+2, +2 vs +2, +3)", "Opposite-pair sum = 27 check", "Number of vowels or alphabetical order"],
      ],
      colWidths: [19, 30, 26, 25],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples covering bridge sentences, facts, number powers, letter shifts, and Odd-One-Out traps.",
      fullWidth: true,
    },
    {
      type: "examples",
      items: [
        {
          title: "Precision Bridge Sentence",
          level: "Easy",
          q: "Select the word that best completes the analogy: THERMOMETER : TEMPERATURE :: HYGROMETER : ?",
          steps: [
            "Build bridge: `'A THERMOMETER is an instrument used to measure TEMPERATURE.'`",
            "Plug in HYGROMETER: `'A HYGROMETER is an instrument used to measure ___.'`",
            "Recall standard scientific instruments: barometer = pressure, anemometer = wind speed, **hygrometer = humidity**.",
          ],
          ans: "HUMIDITY",
        },
        {
          title: "Simple Letter-Shift Analogy",
          level: "Easy",
          q: "Complete the analogy: MAP : OCQ :: SUN : ?",
          steps: [
            "Convert first pair to numbers: `M(13), A(1), P(16)` -> `O(15), C(3), Q(17)`.",
            "Find shifts: `13->15 (+2)`, `1->3 (+2)`, `16->17 (+1)`.",
            "Apply `(+2, +2, +1)` to `SUN = S(19), U(21), N(14)`: `21(U), 23(W), 15(O)` -> `UWO`.",
          ],
          ans: "UWO",
        },
        {
          title: "Number Analogy Using n^2 + n",
          level: "Medium",
          q: "Complete the number analogy: 6 : 42 :: 9 : ?",
          steps: [
            "Check squares near `42`: `6^2 = 36`, and `42 - 36 = 6`! So rule is `n^2 + n = n(n + 1)`.",
            "Apply to `9`: `9^2 + 9 = 81 + 9 = 90` (equivalently `9 × 10 = 90`).",
            "Note why `n × 7` is weaker than `n(n + 1)`: `n(n + 1)` uses only the input `n` itself.",
          ],
          ans: "90",
        },
        {
          title: "Word Odd-One-Out (Largest City Trap)",
          level: "Medium",
          q: "Find the odd one out: Ottawa, Canberra, Sydney, Bern.",
          steps: [
            "Test the category 'Capital city of a country'.",
            "Ottawa = capital of Canada; Canberra = capital of Australia; Bern = capital of Switzerland.",
            "Sydney is Australia's largest city, NOT its capital.",
          ],
          ans: "Sydney",
        },
        {
          title: "Number Analogy Using n^3 + n",
          level: "Hard",
          q: "Find the missing term: 4 : 68 :: 6 : ?",
          steps: [
            "`68` is much larger than `4^2 = 16`, so check cubes: `4^3 = 64`.",
            "Difference: `68 - 64 = 4`, giving the clean rule `n -> n^3 + n`.",
            "Apply to `6`: `6^3 + 6 = 216 + 6 = 222`.",
          ],
          ans: "222",
        },
        {
          title: "Letter-Cluster Odd-One-Out (Opposite Pairs)",
          level: "Hard",
          q: "Find the odd cluster out: AZ, CX, EV, GT, IR, KP, MW.",
          steps: [
            "Compute `pos(L1) + pos(L2)` for every pair.",
            "`A+Z = 1+26 = 27`, `C+X = 3+24 = 27`, `E+V = 5+22 = 27`, `G+T = 7+20 = 27`, `I+R = 9+18 = 27`, `K+P = 11+16 = 27`.",
            "Check `MW`: `M(13) + W(23) = 36 != 27` (the opposite of M is N, `13 + 14 = 27`).",
          ],
          ans: "MW",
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
      subtitle: "Speed rules for spotting numeric, letter, and semantic patterns without overthinking.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Memorize cubes 1 to 10:** `1, 8, 27, 64, 125, 216, 343, 512, 729, 1000`. Spot `n^3 ± 1` (`26, 28, 63, 65, 124, 126`) in half a second!",
        "**Suspicious odd composites:** Numbers like `51 (3×17)`, `57 (3×19)`, `87 (3×29)`, `91 (7×13)`, and `119 (7×17)` are classic 'fake primes' in Odd-One-Out!",
        "**Use 27-subtraction for opposites:** Need the opposite of `H(8)`? Compute `27 - 8 = 19 -> S` immediately!",
        "**Check first & last letter only first:** In long letter-cluster MCQs, checking letter 1 narrows 4 choices down to 1 or 2 rapidly.",
        "**Read capitals & currencies together:** Pair tricky capitals (`Australia-Canberra`, `Canada-Ottawa`, `Brazil-Brasilia`, `Switzerland-Bern`) so largest-city traps never fool you.",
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
        "**Reversing the pair order:** `HAMMER : CARPENTER` corresponds to `SCALPEL : SURGEON`, NOT `SURGEON : SCALPEL`.",
        "**Treating 51 or 91 as prime:** Always run divisibility checks by `3, 7, 11, 13` up to `sqrt(n)` before calling an odd number prime.",
        "**Forgetting alphabet wraparound:** `Z + 2` is `B` (not `28` or blank); `A - 1` is `Z`.",
        "**Using spelling quirks before meaning:** Never pick a word Odd-One-Out for 'starts with a vowel' when three words are mammals and one is a bird!",
        "**Accepting a vague rule:** Saying 'all are numbers > 10' fails — the shared rule must cleanly unite 3 choices while excluding the 4th.",
        "**Confusing 'multiply by constant' with 'n^2 + n':** Check both; structural rules using `n` alone (`n^2 + n`, `n^3 - n`) are standard.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["What You See", "First Pattern to Test", "Example"],
      rows: [
        ["Number near 4, 9, 16, 25, 36, 49, 64, 81", "n^2 ± 1  or  n^2 ± n", "5 : 30 (5^2+5), 8 : 72 (8^2+8)"],
        ["Number near 8, 27, 64, 125, 216, 343", "n^3 ± 1  or  n^3 ± n", "3 : 24 (3^3-3), 5 : 120 (5^3-5)"],
        ["Big number -> tiny 1-2 digit number", "Sum/product of digits or (sum)^2", "23 : 25 ((2+3)^2), 42 : 36 ((4+2)^2)"],
        ["3 odd numbers + 1 sneaky odd composite", "Prime vs composite (3, 7, 11, 13 check)", "29, 37, 43, 51 (51 = 3 × 17)"],
        ["2-letter pairs like AZ, BY, DW", "Sum of positions = 27 (opposite pair)", "HR fails: 8 + 18 = 26 != 27"],
        ["Words (city, metal, organ, tool)", "Exact category / capital / element vs alloy", "Sydney != capital; Brass = alloy"],
      ],
      colWidths: [34, 34, 32],
    },
  ],
  practiceNoteTitle: "Exam Strategy for Q1 - Q20",
  practiceNote: "For **word analogies**, write a 1-sentence **Bridge** and verify direction (`A -> B` vs `B -> A`) before reading options. For **number items**, run the priority ladder (`n^2 ± k`, `n^3 ± k`, prime vs composite, digit sum). For **letter clusters**, write `A=1..Z=26` positions using `EJOTY` (5, 10, 15, 20, 25) and check opposite-pair sum `= 27`. In **Odd-One-Out**, confirm ONE positive rule shared by 3 items before picking the 4th.",
  practiceQuestions: [
    {
      level: "Easy",
      q: "EXPAND : CONTRACT :: ASCEND : ?",
      options: ["RISE", "CLIMB", "DESCEND", "FLOAT"],
      ans: "C",
      sol: "Bridge sentence: 'EXPAND is the direct antonym (opposite) of CONTRACT.' The direct antonym of ASCEND (go up) is DESCEND (go down).",
    },
    {
      level: "Easy",
      q: "SCALPEL : SURGEON :: CHISEL : ?",
      options: ["SCULPTOR", "TAILOR", "PILOT", "PHARMACIST"],
      ans: "A",
      sol: "Bridge sentence (Tool : Worker): 'A SCALPEL is a precision cutting tool used by a SURGEON.' A CHISEL is a carving tool used by a SCULPTOR.",
    },
    {
      level: "Easy",
      q: "JUDGE : COURTROOM :: ASTRONOMER : ?",
      options: ["GARAGE", "BAKERY", "HANGAR", "OBSERVATORY"],
      ans: "D",
      sol: "Bridge sentence (Worker : Workplace): 'A JUDGE primarily works in a COURTROOM.' An ASTRONOMER primarily works in an OBSERVATORY.",
    },
    {
      level: "Easy",
      q: "CANADA : OTTAWA :: AUSTRALIA : ?",
      options: ["SYDNEY", "CANBERRA", "MELBOURNE", "PERTH"],
      ans: "B",
      sol: "Bridge sentence (Country : Capital): 'OTTAWA is the capital city of CANADA.' The capital of AUSTRALIA is CANBERRA (Sydney and Melbourne are larger cities, not the capital).",
    },
    {
      level: "Easy",
      q: "Find the odd one out: Copper, Iron, Aluminium, Brass.",
      options: ["Brass", "Copper", "Iron", "Aluminium"],
      ans: "A",
      sol: "Copper, Iron, and Aluminium are pure metallic elements on the periodic table. Brass is an alloy (a mixture of copper and zinc).",
    },
    {
      level: "Easy",
      q: "7 : 49 :: 11 : ?",
      options: ["110", "111", "121", "144"],
      ans: "C",
      sol: "Rule: n -> n^2. Since 7^2 = 49, applying the same rule to 11 gives 11^2 = 121.",
    },
    {
      level: "Medium",
      q: "JAPAN : YEN :: THAILAND : ?",
      options: ["WON", "BAHT", "PESO", "FRANC"],
      ans: "B",
      sol: "Bridge sentence (Country : Currency): 'The official currency of JAPAN is the YEN.' The official currency of THAILAND is the BAHT. (Won = South Korea, Franc = Switzerland.)",
    },
    {
      level: "Medium",
      q: "PETAL : FLOWER :: RUNG : ?",
      options: ["WHEEL", "BOOK", "FOREST", "LADDER"],
      ans: "D",
      sol: "Bridge sentence (Part : Whole): 'A PETAL is a structural part of a FLOWER.' A RUNG (horizontal step bar) is a structural part of a LADDER.",
    },
    {
      level: "Medium",
      q: "FRICTION : HEAT :: SPARK : ?",
      options: ["FLAME", "FLOOD", "DROUGHT", "FROST"],
      ans: "A",
      sol: "Bridge sentence (Cause : Effect): 'FRICTION generates HEAT.' A SPARK ignites a FLAME.",
    },
    {
      level: "Medium",
      q: "5 : 30 :: 8 : ?",
      options: ["64", "68", "72", "80"],
      ans: "C",
      sol: "Rule: n -> n^2 + n = n(n + 1). Check: 5^2 + 5 = 25 + 5 = 30. Apply to 8: 8^2 + 8 = 64 + 8 = 72.",
    },
    {
      level: "Medium",
      q: "CAT : DCW :: DOG : ?",
      options: ["EPJ", "EQJ", "FQJ", "ERI"],
      ans: "B",
      sol: "Convert to positions: C(3)->D(4) is +1, A(1)->C(3) is +2, T(20)->W(23) is +3. Apply (+1, +2, +3) to DOG = D(4), O(15), G(7): 5(E), 17(Q), 10(J) -> EQJ.",
    },
    {
      level: "Medium",
      q: "ACE : ZXV :: BAD : ?",
      options: ["XZW", "YZX", "YXW", "YZW"],
      ans: "D",
      sol: "Each letter is replaced by its opposite letter (sum = 27): A(1)->Z(26), C(3)->X(24), E(5)->V(22). Apply to BAD: B(2)->Y(25), A(1)->Z(26), D(4)->W(23) -> YZW.",
    },
    {
      level: "Medium",
      q: "Find the odd number out: 29, 37, 43, 51.",
      options: ["51", "29", "37", "43"],
      ans: "A",
      sol: "29, 37, and 43 are all prime numbers. 51 = 3 × 17 (digit sum 5 + 1 = 6, divisible by 3), so 51 is composite and the odd one out.",
    },
    {
      level: "Medium",
      q: "Find the odd letter cluster out: FHJ, JLN, BDG, PRT.",
      options: ["FHJ", "JLN", "BDG", "PRT"],
      ans: "C",
      sol: "Check consecutive gaps: FHJ = 6, 8, 10 (+2, +2); JLN = 10, 12, 14 (+2, +2); PRT = 16, 18, 20 (+2, +2). BDG = 2, 4, 7 (+2, +3), breaking the (+2, +2) rule.",
    },
    {
      level: "Hard",
      q: "3 : 24 :: 5 : ?",
      options: ["115", "120", "125", "130"],
      ans: "B",
      sol: "Rule: n -> n^3 - n. Check: 3^3 - 3 = 27 - 3 = 24. Apply to 5: 5^3 - 5 = 125 - 5 = 120.",
    },
    {
      level: "Hard",
      q: "23 : 25 :: 42 : ?",
      options: ["32", "34", "38", "36"],
      ans: "D",
      sol: "The second number is the square of the sum of digits of the first number: (2 + 3)^2 = 5^2 = 25. Apply to 42: (4 + 2)^2 = 6^2 = 36.",
    },
    {
      level: "Hard",
      q: "LAMP : NZOO :: NOTE : ?",
      options: ["PNVD", "PMVD", "PNWD", "QNVD"],
      ans: "A",
      sol: "Find alternating shifts on LAMP (12, 1, 13, 16) -> NZOO (14, 26, 15, 15): (+2, -1, +2, -1) with A - 1 wrapping around to Z! Apply to NOTE (14, 15, 20, 5): 16(P), 14(N), 22(V), 4(D) -> PNVD.",
    },
    {
      level: "Hard",
      q: "Find the odd number out: 9, 28, 65, 127.",
      options: ["9", "28", "127", "65"],
      ans: "C",
      sol: "Test n^3 + 1: 9 = 2^3 + 1, 28 = 3^3 + 1, 65 = 4^3 + 1. The next term should be 5^3 + 1 = 126, NOT 127.",
    },
    {
      level: "Hard",
      q: "Find the odd number pair out: (4, 18), (6, 38), (7, 51), (9, 80).",
      options: ["(4, 18)", "(9, 80)", "(6, 38)", "(7, 51)"],
      ans: "B",
      sol: "Test (n, n^2 + 2): 4^2 + 2 = 18; 6^2 + 2 = 38; 7^2 + 2 = 51. For 9, 9^2 + 2 = 83, NOT 80 (= 9^2 - 1).",
    },
    {
      level: "Hard",
      q: "Find the odd letter pair out: BY, DW, FU, HR.",
      options: ["BY", "DW", "FU", "HR"],
      ans: "D",
      sol: "Sum the letter positions (A=1..Z=26): BY = 2 + 25 = 27; DW = 4 + 23 = 27; FU = 6 + 21 = 27. All three are opposite pairs summing to 27. HR = 8 + 18 = 26 (the opposite of H is S, 19), so HR is the odd one out.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Toolkit", "Key Anchor / Rule", "Example"],
      rows: [
        ["Word Analogy", "Bridge sentence + strict left-to-right order", "Scalpel : Surgeon :: Chisel : Sculptor"],
        ["Number Ladder", "n^2 ± k -> n^3 ± k -> prime -> (a×n) ± b -> digits", "3 : 24 :: 5 : 120 (n^3 - n)"],
        ["Letter Positions", "EJOTY = 5, 10, 15, 20, 25  |  wrap Z+1=A, A-1=Z", "CAT (+1,+2,+3) -> DCW"],
        ["Opposite Pairs", "pos(1) + pos(2) = 27", "A-Z, B-Y, D-W, F-U, H-S"],
        ["Odd-One-Out", "Confirm 1 positive rule shared by 3 items", "51 = 3×17 breaks prime group"],
      ],
      colWidths: [22, 46, 32],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "3-Second Sanity Check",
      items: [
        "Did you lock the exact **direction** (`Part : Whole` vs `Whole : Part`, `Tool : Worker` vs `Worker : Tool`)?",
        "For odd numbers like `51, 57, 87, 91`, did you check divisibility by `3` and `7` before assuming prime?",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 08: Syllogisms
// ===========================================================================

const LR_08 = {
  filename: "LR_08_Syllogisms.pdf",
  moduleTag: "MODULE 08",
  folderLabel: "8. Syllogisms",
  title: "Syllogisms",
  subtitle: "Master All/Some/No/Some-not deductions, possibilities, Either-Or pairs, Only, and Only-a-few patterns with Venn diagrams.",
  keyOutcomes: [
    "Draw minimum-overlap Venn diagrams for every standard categorical statement",
    "Separate definite conclusions (always true) from possibilities (sometimes true, not certain)",
    "Verify the 3 exact conditions for an 'Either I or II follows' complementary pair",
    "Decode modern exam phrases: 'Only A are B' and 'Only a few A are B' accurately",
    "Eliminate the classic All + No trap and positive-to-negative conclusion errors",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Deductive logic using circles: judge only what MUST follow from the given statements, never real-world facts.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "In **Syllogisms**, you are given two or more short statements (premises) such as `'All pens are books'` or `'No dog is a cat'` — even if they sound absurd in real life — and asked which **conclusions logically follow**. Treat every statement as **100% true**, assume every named category contains at least one element (**non-empty sets**), and test every conclusion across **all possible Venn diagrams** consistent with the statements.",
    },
    {
      type: "bullets",
      items: [
        "**Universal vs Particular:** `'All'` and `'No'` talk about **100%** of a group (Universal). `'Some'` and `'Some not'` talk about **at least one** member (Particular — even 1 member out of 100 counts as 'Some'!).",
        "**Affirmative vs Negative:** `'All'` and `'Some'` are **Positive (Affirmative)**; `'No'` and `'Some not'` are **Negative**.",
        "**Minimum-Overlap Method:** Draw circles touching/overlapping as **little** as the statements force. If a **definite positive** conclusion fails in that minimal diagram, it is FALSE immediately. To test a **definite negative** conclusion, try to **force an overlap** (maximizing overlap) — if you can break it without violating any statement, it is FALSE.",
      ],
    },
    {
      type: "diagram",
      kind: "venn",
      fullWidth: true,
      height: 128,
      title: "The 4 Standard Venn Building Blocks",
      note: "For 'All A are B', A lies completely inside B (B may be larger or equal). For 'Some A are not B', mark at least one definite dot in the A-only region.",
      panels: [
        { kind: "subset", labels: ["A", "B"], caption: "All A are B (A inside B)" },
        { kind: "overlap", labels: ["A", "B"], mid: "x", caption: "Some A are B (shared x)" },
        { kind: "disjoint", labels: ["A", "B"], caption: "No A are B (separate)" },
        { kind: "overlap", labels: ["A", "B"], mid: "?", caption: "Some A are not B (A-only)" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Core laws of validity, direct conversions, possibilities, Either-Or pairs, and modern quantifiers.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Definite Conclusion Test",
          formula: "Follows DEFINITELY  <=>  True in EVERY valid Venn diagram",
          why: "A single valid counter-diagram makes a definite conclusion FALSE.",
        },
        {
          name: "Possibility Test (Standard Exam Rule)",
          formula: "Possibility Follows  <=>  True in >=1 valid diagram AND NOT already definitely true",
          why: "If a fact is already 100% certain, calling it a mere 'possibility' is treated as FALSE.",
        },
        {
          name: "Positive Premises Rule",
          formula: "Only positive premises ('All' / 'Some')  =>  NO definite negative conclusion",
          why: "Because you can always overlap all positive circles completely, no 'No' or 'Some not' is forced.",
        },
        {
          name: "Two 'No' Premises Rule",
          formula: "No A is B  +  No B is C  =>  NO definite relation between A and C",
          why: "A and C can either stay disjoint or overlap freely while both remain separate from B.",
        },
        {
          name: "Modern Rule: 'Only A are B'",
          formula: "'Only A are B'  =>  All B are A  AND  B cannot overlap any other category C",
          why: "B belongs exclusively to A; therefore 'No B is C' is definitely true for every unrelated term C.",
        },
        {
          name: "Modern Rule: 'Only a few A are B'",
          formula: "'Only a few A are B'  =>  (Some A are B)  AND  (Some A are NOT B)",
          why: "It blocks 'All A being B is a possibility', while 'All B being A is a possibility' can still hold!",
        },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Type", "Statement", "Keyword Synonyms", "Guaranteed Direct Reverse (Conversion)", "NOT Guaranteed"],
      rows: [
        ["A", "All A are B", "Every, Each, 100%, Any", "Some B are A  (and Some A are B)", "All B are A; Some B are not A"],
        ["E", "No A is B", "None, 0%, Not a single", "No B is A  (and Some A/B are not B/A)", "Any overlap between A and B"],
        ["I", "Some A are B", "At least, Few, Many, Mostly, 1-99%", "Some B are A", "Some A are not B; All A are B"],
        ["O", "Some A are not B", "Few are not, Not all, Seldom", "NO guaranteed reverse!", "Some B are not A; No A is B"],
      ],
      colWidths: [6, 17, 26, 29, 22],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "From basic chains to Possibility diagrams, complementary Either-Or checks, and Only-a-few traps.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Definite vs Possibility Diagrams",
      red: true,
    },
    {
      type: "text",
      text: "Suppose `'All A are B'` and `'Some B are C'`. In the **minimum-overlap** diagram, `C` touches only the outer ring of `B`, keeping `A` and `C` separate. That immediately proves `'Some A are C'` is **NOT definite**. However, you CAN slide circle `C` slightly left so it touches `A` without breaking either premise! Therefore `'Some A being C is a possibility'` IS **true** — because it holds in at least one valid diagram and is not already definite.",
    },
    {
      type: "diagram",
      kind: "venn",
      fullWidth: true,
      height: 128,
      title: "Comparing Basic vs Alternative Diagrams (All A are B, Some B are C) & Only-a-Few",
      note: "Left: minimal diagram leaves A and C separate. Middle: sliding C inside A breaks no rule, so A-C overlap is possible. Right: 'Only a few A are B' locks BOTH a shared dot (Y) and an A-only dot.",
      panels: [
        { kind: "three", labels: ["A", "B", "C"], caption: "Min: A & C can stay apart", values: [{ text: "All", dx: -0.35, dy: 0.1 }, { text: "S", dx: 0.3, dy: -0.25, red: true }] },
        { kind: "overlap", labels: ["A/B", "C"], mid: "x", caption: "Alt: A-C overlap possible!" },
        { kind: "overlap", labels: ["A", "B"], mid: "Y", caption: "Only a few A are B (Y + A-only)" },
      ],
    },
    {
      type: "heading",
      text: "Type B: Complementary 'Either I or II follows' Pairs",
      red: true,
    },
    {
      type: "text",
      text: "Select **'Either I or II follows'** ONLY when **ALL three** conditions pass: (1) **Both conclusions are individually FALSE** as definite conclusions. (2) **Same pair of terms** appear in both conclusions (`A` and `B`). (3) **One is affirmative and one is negative**, forming a **complementary pair** so that they **cannot both be false at the same time**.",
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Conclusion Pair (Same Terms A, B)", "Valid Either-Or?", "Subject-Predicate Order Matters?", "Why"],
      rows: [
        ["Some A are B  +  No A is B", "YES (if both individually false)", "NO (both are symmetric!)", "If no A is B is false, at least one A is B."],
        ["All A are B  +  Some A are not B", "YES (if both individually false)", "YES (both must start with A!)", "Direct logical opposites (cannot both fail)."],
        ["Some A are B  +  Some A are not B", "YES (if both individually false)", "Usually same order (safer)", "Valid when non-empty A has some in or out of B."],
        ["All A are B  +  No A is B", "NO — NEVER Either-Or!", "N/A (always fails!)", "BOTH fail when Some A are B and Some A are not B!"],
      ],
      colWidths: [28, 22, 22, 28],
    },
    {
      type: "heading",
      text: "Type C: 'Only' and 'Only a few' (Modern Exam Patterns)",
      red: true,
    },
    {
      type: "bullets",
      items: [
        "**Only teachers are mentors:** Swap the terms to get `'All mentors are teachers'`, AND lock `'mentors'` inside the exclusive part of `'teachers'` — so `'No mentor is an author'` holds automatically whenever `'author'` is another category!",
        "**Only a few clouds are dark:** Notice it implies **two facts at once**: (a) `Some clouds are dark`, AND (b) `Some clouds are NOT dark`. Therefore `'All clouds being dark is a possibility'` is **FALSE**, while `'All dark being clouds is a possibility'` stays **TRUE** (unless blocked by another statement).",
        "**Hidden 'Some' words:** `'At least some'`, `'few'`, `'nearly all'`, `'mostly'`, `'many'`, and `'60% of A are B'` all translate to plain `'Some A are B'`.",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples covering chains, No+Some deductions, possibilities, Either-Or, Only, and Only-a-few.",
      fullWidth: true,
    },
    {
      type: "examples",
      items: [
        {
          title: "Simple All + All Chain",
          level: "Easy",
          q: "Statements: All dogs are mammals. All mammals are warm-blooded. Conclusions: I. All dogs are warm-blooded. II. All warm-blooded are dogs.",
          steps: [
            "Nest the circles: `dogs` inside `mammals` inside `warm-blooded`.",
            "I. `dogs` lies completely inside `warm-blooded` -> **TRUE**.",
            "II. The outer ring (`warm-blooded`) can be larger than `dogs` -> **FALSE**.",
          ],
          ans: "Only I follows",
        },
        {
          title: "Some + No Producing 'Some Not'",
          level: "Easy",
          q: "Statements: Some lamps are bulbs. No bulb is a wire. Conclusions: I. Some lamps are not wires. II. Some wires are lamps.",
          steps: [
            "Mark a dot `x` shared by `lamps` and `bulbs`. Keep `bulbs` completely disjoint from `wires`.",
            "I. Dot `x` is inside `bulbs`, so `x` can NEVER be inside `wires` -> `Some lamps are not wires` is **TRUE**.",
            "II. `wires` need not touch `lamps` at all -> **FALSE**.",
          ],
          ans: "Only I follows",
        },
        {
          title: "Definite vs Possibility Check",
          level: "Medium",
          q: "Statements: All keys are locks. Some locks are doors. Conclusions: I. Some keys are doors. II. All doors being keys is a possibility.",
          steps: [
            "Minimal diagram: `keys` inside `locks`, `doors` touching only the outer part of `locks` -> I is **FALSE**.",
            "Alternative diagram: place `doors` completely inside `keys` (which lies inside `locks`). Neither statement breaks!",
            "Since II holds in a valid alternative and is not already definite -> **TRUE**.",
          ],
          ans: "Only II follows",
        },
        {
          title: "Complementary Either-Or Pair",
          level: "Medium",
          q: "Statements: Some stars are moons. Some moons are planets. Conclusions: I. Some stars are planets. II. No star is a planet.",
          steps: [
            "Check individually: `stars` and `planets` have no direct link -> I is FALSE, II is FALSE.",
            "Check 3 conditions: both false? Yes. Same terms (`stars`, `planets`)? Yes. Complementary pair (`Some + No`)? Yes!",
            "At least one of them MUST hold in every possible diagram.",
          ],
          ans: "Either I or II follows",
        },
        {
          title: "'Only' Exclusivity Deduction",
          level: "Hard",
          q: "Statements: Only doctors are surgeons. Some doctors are authors. Conclusions: I. No surgeon is an author. II. Some authors being surgeons is a possibility.",
          steps: [
            "Translate `'Only doctors are surgeons'`: `All surgeons are doctors`, and `surgeons` CANNOT overlap any other category (`authors`).",
            "I. `No surgeon is an author` -> **TRUE** (forced by exclusivity).",
            "II. Calling an impossible overlap a 'possibility' -> **FALSE**.",
          ],
          ans: "Only I follows",
        },
        {
          title: "'Only a few' Dual-Fact Trap",
          level: "Hard",
          q: "Statements: Only a few rivers are deep. No deep body is a pond. Conclusions: I. All rivers being deep is a possibility. II. All deep bodies being rivers is a possibility.",
          steps: [
            "`'Only a few rivers are deep'` = `Some rivers are deep` AND `Some rivers are NOT deep`.",
            "I. Because some rivers are definitely NOT deep, `All rivers being deep` is impossible -> **FALSE**.",
            "II. Nothing stops all `deep` bodies from lying inside `rivers` (and outside `ponds`) -> **TRUE**.",
          ],
          ans: "Only II follows",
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
      subtitle: "Instant elimination rules side-by-side with the biggest syllogism score-killers.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Positive-premise filter:** No `No`/`Not`/`Only` in premises? Rule out every definite negative conclusion!",
        "**One counter-example kills 'definite':** One legal diagram breaking a claim eliminates it instantly.",
        "**Reject 'All + No' Either-Or:** `All X are Y` with `No X is Y` is NEVER Either-Or — pick `Neither`.",
        "**Split 'Only a few' immediately:** Mark `Some+` and `Some-` so you spot blocked `All X being Y`.",
        "**Check 'No' reversal:** `No A is B` equals `No B is A`, so Either-Or works even when order flips.",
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
        "**Real-world bias:** Treat every premise as 100% true inside the puzzle.",
        "**Quantifier slips:** `'Some'` allows `'All'`; `'Some A not B'` != `'Some B not A'`.",
        "**'All + No' trap:** Both fail together when only some A are B.",
        "**Certainty as possibility:** Definite truths fail `'is a possibility'`.",
        "**Missing 'Only' lock:** `'Only A are B'` also blocks `B` from touching any `C`.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.7,
      headers: ["Phrase in Statement", "Exact Logic Translation", "Key Blocked / Forced Fact"],
      rows: [
        ["Every / Each / 100% A are B", "All A are B", "Forces: Some B are A (not All B are A)"],
        ["Few / At least / Mostly A are B", "Some A are B", "Does NOT force Some A are not B"],
        ["None / Not a single A is B", "No A is B", "Forces: No B is A & Some A/B are not B/A"],
        ["Only A are B", "All B are A + B exclusive to A", "Forces: No B is C (for every other term C)"],
        ["Only a few A are B", "Some A are B AND Some A are not B", "Blocks: All A being B is a possibility"],
        ["All A are B + No B is C", "A inside B, B disjoint from C", "Forces: No A is C & No C is A"],
      ],
      colWidths: [30, 34, 36],
    },
  ],
  practiceNoteTitle: "Standard Conventions for Q1 - Q22",
  practiceNote: "Treat every given statement as **100% true** (even if it disagrees with real-world facts), and assume all named categories are **non-empty**. Standard modern rules apply: **'Only A are B'** means `All B are A` and `B` cannot overlap any other category; **'Only a few A are B'** means BOTH `Some A are B` AND `Some A are not B`; a **possibility** conclusion follows only if it is valid in at least one model and NOT already definitely true.",
  practiceQuestions: [
    {
      level: "Easy",
      q: "Statements: All pens are books. All books are bags.\nConclusions: I. All pens are bags.  II. Some bags are pens.",
      options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
      ans: "B",
      sol: "Draw nested circles: Pens inside Books inside Bags. I: Every pen lies inside Bags, so 'All pens are bags' is TRUE. II: Since pens are non-empty and inside Bags, 'Some bags are pens' is TRUE. Both follow.",
    },
    {
      level: "Easy",
      q: "Statements: Some cats are dogs. All dogs are birds.\nConclusions: I. Some cats are birds.  II. All cats are birds.",
      options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
      ans: "A",
      sol: "The shared Cats-Dogs region lies entirely inside Birds, so at least one cat is a bird -> I is TRUE. However, cats outside the Dogs circle need not be birds -> II is FALSE.",
    },
    {
      level: "Easy",
      q: "Statements: Some tables are chairs. Some chairs are desks.\nConclusions: I. Some tables are desks.  II. All tables are desks.",
      options: ["Only I follows", "Only II follows", "Either I or II follows", "Neither I nor II follows"],
      ans: "D",
      sol: "In the minimum-overlap diagram, Tables and Desks do not intersect at all. Neither 'Some tables are desks' nor 'All tables are desks' holds. (Both are positive, so they cannot form an Either-Or pair either.)",
    },
    {
      level: "Easy",
      q: "Statements: All apples are fruits. No fruit is a stone.\nConclusions: I. Some stones are apples.  II. No apple is a stone.",
      options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
      ans: "C",
      sol: "Apples sit completely inside Fruits, and Fruits are completely disjoint from Stones. Thus Apples cannot touch Stones at all: I is FALSE and II is TRUE.",
    },
    {
      level: "Easy",
      q: "Statements: All roses are flowers. All lilies are flowers.\nConclusions: I. Some roses are lilies.  II. All roses are lilies.",
      options: ["Neither I nor II follows", "Only I follows", "Only II follows", "Either I or II follows"],
      ans: "A",
      sol: "Both Roses and Lilies sit inside Flowers, but no clue links Roses to Lilies. Draw them disjoint inside Flowers: both I and II fail immediately.",
    },
    {
      level: "Easy",
      q: "Statements: No car is a bike. All bikes are cycles.\nConclusions: I. Some cycles are bikes.  II. Some cycles are not cars.",
      options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
      ans: "C",
      sol: "I: 'All bikes are cycles' converts directly to 'Some cycles are bikes' (TRUE). II: Those cycles that are bikes can never be cars (since no car is a bike), so 'Some cycles are not cars' is TRUE. Both follow.",
    },
    {
      level: "Easy",
      q: "Statements: Some cups are plates. No plate is a bowl.\nConclusions: I. Some cups are not bowls.  II. Some bowls are cups.",
      options: ["Only II follows", "Both I and II follow", "Neither I nor II follows", "Only I follows"],
      ans: "D",
      sol: "The Cups that are also Plates cannot be Bowls (since no plate is a bowl), proving 'Some cups are not bowls' (I is TRUE). Bowls need not touch Cups at all (II is FALSE).",
    },
    {
      level: "Medium",
      q: "Statements: All doctors are engineers. No engineer is a poet.\nConclusions: I. Some doctors are poets.  II. No poet is a doctor.",
      options: ["Only I follows", "Only II follows", "Either I or II follows", "Neither I nor II follows"],
      ans: "B",
      sol: "Doctors lie inside Engineers, which are completely separate from Poets. Therefore no doctor is a poet — and by conversion, 'No poet is a doctor' (II is TRUE, I is FALSE).",
    },
    {
      level: "Medium",
      q: "Statements: Some stars are moons. Some moons are planets.\nConclusions: I. Some stars are planets.  II. No star is a planet.",
      options: ["Only I follows", "Only II follows", "Either I or II follows", "Neither I nor II follows"],
      ans: "C",
      sol: "Stars and Planets have no direct constraint, so individually I is FALSE and II is FALSE. However, both share the same terms (Stars, Planets) and form a valid complementary pair ('Some + No'): one must hold in every possible diagram. Thus Either I or II follows.",
    },
    {
      level: "Medium",
      q: "Statements: All keys are locks. Some locks are doors.\nConclusions: I. All doors being keys is a possibility.  II. No key is a door.",
      options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
      ans: "A",
      sol: "I: Placing the entire Doors circle inside Keys (which sits inside Locks) satisfies both premises, and it is not definitely forced -> TRUE possibility! II: Doors could overlap Keys, so 'No key is a door' is FALSE.",
    },
    {
      level: "Medium",
      q: "Statements: All mangoes are fruits. Some fruits are sour.\nConclusions: I. All fruits are mangoes.  II. No mango is sour.",
      options: ["Only I follows", "Only II follows", "Either I or II follows", "Neither I nor II follows"],
      ans: "D",
      sol: "I: 'All mangoes are fruits' does NOT imply 'All fruits are mangoes' (FALSE). II: The sour part of Fruits could overlap Mangoes, so 'No mango is sour' is FALSE. Different terms, so no Either-Or.",
    },
    {
      level: "Medium",
      q: "Statements: Some books are novels. Some novels are comics.\nConclusions: I. All books are comics.  II. Some books are not comics.",
      options: ["Only I follows", "Either I or II follows", "Only II follows", "Neither I nor II follows"],
      ans: "B",
      sol: "Individually, neither conclusion is forced (Books can sit completely inside Comics OR completely outside). Both share the exact same subject-predicate order (Books -> Comics) and form the complementary pair 'All + Some not'. Either I or II follows.",
    },
    {
      level: "Medium",
      q: "Statements: All A are B. Some B are C. No C is D.\nConclusions: I. Some A are D.  II. Some B are not D.",
      options: ["Only II follows", "Only I follows", "Both I and II follow", "Neither I nor II follows"],
      ans: "A",
      sol: "I: A and D have no forced overlap -> FALSE. II: The B's that are C cannot be D (since no C is D), so 'Some B are not D' is definitely TRUE.",
    },
    {
      level: "Medium",
      q: "Statements: Some trains are buses. Some buses are ships.\nConclusions: I. All trains are ships.  II. No train is a ship.",
      options: ["Either I or II follows", "Only I follows", "Neither I nor II follows", "Only II follows"],
      ans: "C",
      sol: "Classic trap! Neither I nor II follows individually. And 'All + No' is NEVER an Either-Or pair: in a valid diagram where SOME trains are ships and SOME trains are not ships, BOTH I and II are false simultaneously!",
    },
    {
      level: "Medium",
      q: "Statements: Only a few metals are shiny. All shiny objects are costly.\nConclusions: I. Some metals are costly.  II. All metals being shiny is a possibility.",
      options: ["Only II follows", "Both I and II follow", "Neither I nor II follows", "Only I follows"],
      ans: "D",
      sol: "'Only a few metals are shiny' means 'Some metals are shiny' AND 'Some metals are NOT shiny'. I: Metals that are shiny are costly -> TRUE. II: Since some metals are definitely NOT shiny, 'All metals being shiny' is impossible -> FALSE.",
    },
    {
      level: "Hard",
      q: "Statements: Only a few rivers are deep. No deep body is a pond.\nConclusions: I. All rivers being deep is a possibility.  II. All deep bodies being rivers is a possibility.",
      options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
      ans: "B",
      sol: "I: Blocked by the 'Some rivers are NOT deep' half of 'Only a few' -> FALSE. II: Nothing prevents the entire Deep circle from lying strictly inside Rivers (and separate from Ponds), and it is not already guaranteed -> TRUE possibility!",
    },
    {
      level: "Hard",
      q: "Statements: Only teachers are mentors. Some teachers are authors.\nConclusions: I. No mentor is an author.  II. All mentors are teachers.",
      options: ["Both I and II follow", "Only II follows", "Only I follows", "Neither I nor II follows"],
      ans: "A",
      sol: "By the modern 'Only' rule, 'Only teachers are mentors' means 'All mentors are teachers' (so II is TRUE) AND mentors belong exclusively to teachers, forbidding overlap with any third group like Authors (so 'No mentor is an author', I is TRUE). Both follow.",
    },
    {
      level: "Hard",
      q: "Statements: Only engineers are coders. Some engineers are designers.\nConclusions: I. Some coders being designers is a possibility.  II. Some designers are not coders.",
      options: ["Only I follows", "Both I and II follow", "Only II follows", "Neither I nor II follows"],
      ans: "C",
      sol: "'Only engineers are coders' locks Coders exclusively inside Engineers, so Coders can NEVER overlap Designers. Thus I (possibility of overlap) is FALSE, and II (all non-empty Designers are not Coders) is definitely TRUE.",
    },
    {
      level: "Hard",
      q: "Statements: Some hills are valleys. No valley is a desert.\nConclusions: I. Some hills are deserts.  II. No desert is a hill.",
      options: ["Only I follows", "Only II follows", "Neither I nor II follows", "Either I or II follows"],
      ans: "D",
      sol: "Hills outside Valleys may or may not touch Deserts, so I and II are each FALSE individually. Because 'No desert is a hill' is logically identical to 'No hill is a desert', I and II form a valid 'Some + No' complementary pair! Either I or II follows.",
    },
    {
      level: "Hard",
      q: "Statements: All files are folders. No folder is a virus. Some viruses are links.\nConclusions: I. Some links are not files.  II. Some files are links.",
      options: ["Only II follows", "Only I follows", "Both I and II follow", "Neither I nor II follows"],
      ans: "B",
      sol: "I: The Links that are Viruses cannot be Folders, and since all Files are Folders, those Links cannot be Files -> TRUE! II: Links need not overlap Files at all -> FALSE.",
    },
    {
      level: "Hard",
      q: "Statements: All pens are inks. All inks are liquids.\nConclusions: I. All pens being liquids is a possibility.  II. Some liquids are not pens.",
      options: ["Only I follows", "Both I and II follow", "Neither I nor II follows", "Only II follows"],
      ans: "C",
      sol: "I: 'All pens are liquids' is ALREADY definitely true from the chain! Under standard exam rules, calling a guaranteed fact a mere 'possibility' is FALSE. II: Pens, Inks, and Liquids could all be the exact same set, so 'Some liquids are not pens' is NOT definitely true -> FALSE.",
    },
    {
      level: "Hard",
      q: "Statements: Only a few clouds are dark. All dark things are heavy. No heavy thing is light.\nConclusions: I. Some clouds are not light.  II. No dark thing is light.",
      options: ["Both I and II follow", "Only I follows", "Only II follows", "Neither I nor II follows"],
      ans: "A",
      sol: "From 'Only a few clouds are dark', some clouds are dark. Because all dark things are heavy and no heavy thing is light, NO dark thing is light (II is TRUE). Those clouds that are dark can therefore never be light -> 'Some clouds are not light' (I is TRUE). Both follow.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.15,
      headers: ["Statement", "Venn Picture", "Direct Conversion", "Modern Note"],
      rows: [
        ["All A are B", "A inside B", "Some B are A", "Possibility of All A being B = FALSE (already definite!)"],
        ["Some A are B", "Overlap x", "Some B are A", "Allows All A are B (does NOT mean Some not!)"],
        ["No A is B", "Disjoint circles", "No B is A", "Two 'No' links give NO chain conclusion"],
        ["Only A are B", "B inside A-only", "All B are A + No B is C", "Blocks all B-C overlap possibilities"],
        ["Only a few A are B", "Overlap + A-only", "Some A are B & Some A not B", "Blocks All A being B possibility"],
      ],
      colWidths: [22, 18, 28, 32],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "3 Conditions for 'Either I or II follows'",
      items: [
        "1) Both conclusions are individually **FALSE** as definite conclusions.",
        "2) Both talk about the **exact same two terms**.",
        "3) They form a true complementary pair: **`Some + No`**, **`All + Some not`** (same order!), or **`Some + Some not`** — **NEVER `All + No`**!",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 09: Linear Seating Arrangements
// ===========================================================================

const LR_09 = {
  filename: "LR_09_Linear_Seating_Arrangements.pdf",
  moduleTag: "MODULE 09",
  folderLabel: "9. Linear Seating",
  title: "Linear Seating Arrangements",
  subtitle: "Solve North/South single rows, dual parallel rows, and mixed-direction linear puzzles with zero off-by-one errors.",
  keyOutcomes: [
    "Flip Left and Right directions accurately between North-facing and South-facing rows",
    "Anchor the grid with definite clues first before connecting floating pairs",
    "Distinguish '2nd to the right of', '2 people between', 'adjacent', 'who', and 'and'",
    "Set up aligned parallel two-row grids where opposite pairs share the same column",
    "Branch cleanly into at most 2 cases and eliminate the invalid case using negative clues",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Think in fixed slot numbers (0, 1, 2, ...) and seated viewpoints so clues snap together like puzzle pieces.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "In **Linear Seating Arrangements**, people sit in a straight row — facing **North** (up), **South** (down), **mixed directions**, or in **two parallel rows facing each other**. Clues are intentionally given out of order, so reading from line 1 to line 6 blindly wastes time. Instead, number the blank seats from left to right (`1, 2, 3, ...`), lock **definite clues** first, and link every floating clue onto the anchor.",
    },
    {
      type: "bullets",
      items: [
        "**Facing North (up the page):** Your own Left and Right match the seated person's Left and Right! Left = smaller index (`-k`); Right = larger index (`+k`).",
        "**Facing South (down the page):** Rotate the person 180 degrees! Their **RIGHT** points toward the left edge of your page (`-k`), and their **LEFT** points toward the right edge of your page (`+k`).",
        "**Parallel Rows Facing Each Other:** Row 1 sits at the top facing **South** (down); Row 2 sits at the bottom facing **North** (up). People directly opposite share the exact same column index (`1 <-> 1`, `2 <-> 2`, ...).",
      ],
    },
    {
      type: "diagram",
      kind: "linearSeat",
      fullWidth: true,
      height: 158,
      title: "Dual Parallel Rows: Why Left & Right Flip Between Row 1 (South) and Row 2 (North)",
      note: "Row 1 (P, Q, R, S) faces DOWN (South): P's LEFT is toward Q (+1, page-right) and Q's RIGHT is toward P (-1, page-left). Row 2 (A, B, C, D) faces UP (North): A's RIGHT is toward B (+1, page-right). Columns align directly: P faces A, Q faces B, R faces C, S faces D.",
      rows: [
        {
          label: "Row 1 (S)",
          facing: "down",
          seats: [
            { pos: "Col 1", name: "P", sub: "R:end | L->Q", highlight: true },
            { pos: "Col 2", name: "Q", sub: "R->P | L->R" },
            { pos: "Col 3", name: "R", sub: "R->Q | L->S" },
            { pos: "Col 4", name: "S", sub: "R->R | L:end", highlight: true },
          ],
        },
        {
          label: "Row 2 (N)",
          facing: "up",
          seats: [
            { pos: "Col 1", name: "A", sub: "L:end | R->B", highlight: true },
            { pos: "Col 2", name: "B", sub: "L->A | R->C" },
            { pos: "Col 3", name: "C", sub: "L->B | R->D" },
            { pos: "Col 4", name: "D", sub: "L->C | R:end", highlight: true },
          ],
        },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Exact index math and grammar connectors that eliminate 90% of seating mistakes.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "North-Facing Index Math",
          formula: "k-th Right of i = i + k    |    k-th Left of i = i - k",
          why: "Facing upward matches the reader's left-to-right page axis.",
        },
        {
          name: "South-Facing Index Math",
          formula: "k-th Right of i = i - k    |    k-th Left of i = i + k",
          why: "Facing downward reverses both left and right hands relative to the page.",
        },
        {
          name: "'k-th Right/Left' vs 'k Between'",
          formula: "k-th away => |pos(B) - pos(A)| = k    |    k strictly between => |pos(B) - pos(A)| = k + 1",
          why: "'2nd to the right' skips 1 seat in between; '2 people between' lands on the 3rd seat away!",
        },
        {
          name: "Connector Rule: 'who / whom / whose'",
          formula: "A is 2nd left of B, WHO sits at an end  =>  B is at an end",
          why: "Relative pronouns always attach to the immediately preceding person (B).",
        },
        {
          name: "Connector Rule: 'and / but / while'",
          formula: "A is 2nd left of B, AND sits at an end  =>  A is at an end",
          why: "Coordinating conjunctions always refer back to the sentence subject (A).",
        },
        {
          name: "Parallel Diagonal Opposite",
          formula: "In equal rows of N: Column 1 opposite-end = Column N in the other row",
          why: "Diagonally opposite people sit at opposite ends of opposite rows.",
        },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Clue Phrase", "North Facing (idx 0..N-1)", "South Facing (idx 0..N-1)", "Common Misread"],
      rows: [
        ["B is immediate right of A", "pos(B) = pos(A) + 1", "pos(B) = pos(A) - 1", "Mixing up page-right with person's right."],
        ["B is 2nd to the left of A", "pos(B) = pos(A) - 2", "pos(B) = pos(A) + 2", "Leaving 2 empty seats instead of 1!"],
        ["2 people sit between A and B", "|pos(B) - pos(A)| = 3", "|pos(B) - pos(A)| = 3", "Doesn't tell you whether A or B is left!"],
        ["A is adjacent to B", "|pos(A) - pos(B)| = 1", "|pos(A) - pos(B)| = 1", "Allows A on either side of B (2 cases)."],
        ["A sits at an extreme end", "pos(A) in {0, N-1}", "pos(A) in {0, N-1}", "Extreme LEFT end of South row = index N-1!"],
        ["C sits between A and B", "C strictly between A & B", "C strictly between A & B", "Usually immediate middle unless 'only' says otherwise."],
      ],
      colWidths: [25, 24, 24, 27],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "How to handle single rows, mixed directions, parallel rows, and 2-case branching cleanly.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Definite Anchor First (North & South Single Rows)",
      red: true,
    },
    {
      type: "text",
      text: "Always sort clues into three buckets mentally: **(1) Definite / Fixed** (`'A sits 3rd from right end'`, `'E sits at an end'`), **(2) Connected Relative** (`'B sits 2nd left of A'`), and **(3) Negative** (`'D is not adjacent to E'`). Draw the row blanks FIRST, place bucket (1), chain bucket (2), and finally run bucket (3) to wipe out any invalid branch.",
    },
    {
      type: "diagram",
      kind: "linearSeat",
      fullWidth: true,
      height: 102,
      title: "Sample 7-Seat North Row: Reading Every Phrase Precisely",
      note: "A is 2nd to the right of D (gap of 1 seat: G). B is immediate left of D. F is at the extreme right end, immediate right of C. E is at the extreme left end.",
      rows: [
        {
          label: "North (7)",
          facing: "up",
          seats: [
            { pos: "1", name: "E", sub: "Left end" },
            { pos: "2", name: "B", sub: "Imm L of D" },
            { pos: "3", name: "D", sub: "Anchor", highlight: true },
            { pos: "4", name: "G", sub: "Between D,A" },
            { pos: "5", name: "A", sub: "2nd R of D", highlight: true },
            { pos: "6", name: "C", sub: "Imm L of F" },
            { pos: "7", name: "F", sub: "Right end" },
          ],
        },
      ],
    },
    {
      type: "heading",
      text: "Type B: Parallel Two-Row Facing Each Other",
      red: true,
    },
    {
      type: "text",
      text: "Never draw Row 1 and Row 2 separately! Stack them directly vertically inside **one aligned grid** of `N` columns (`Col 1..Col N`). Clearly label `Row 1 (S - down)` above and `Row 2 (N - up)` below with arrows facing each other. Whenever a clue says `'X faces Y'`, place `X` and `Y` in the same column immediately. Also verify **which row** each person belongs to from the opening sentence before touching the clues!",
    },
    {
      type: "heading",
      text: "Type C: Mixed North & South Directions in One Row",
      red: true,
    },
    {
      type: "text",
      text: "Write a tiny **`^`** (North) or **`v`** (South) arrow directly above every person's seat box as soon as you know their direction! Never rely on memory for who faces which way — one flipped arrow ruins an entire puzzle. Always interpret `'immediate left of X'` using **`X`'s arrow**, NOT the listener's arrow!",
    },
    {
      type: "heading",
      text: "Type D: Smart Case-Branching & Elimination",
      red: true,
    },
    {
      type: "text",
      text: "If an anchor has **2 possible seats** (for example, `'E sits at one of the extreme ends'`), **draw Case 1 and Case 2 stacked one below the other** immediately instead of erasing back and forth. Keep filling both cases in parallel; the very next conflicting clue or negative constraint kills one case decisively, leaving **one guaranteed unique answer**!",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six fully verified puzzles progressing from 5-seat single rows to 8-seat parallel and mixed-direction rows.",
      fullWidth: true,
    },
    {
      type: "examples",
      items: [
        {
          title: "5-Person Single Row Facing North",
          level: "Easy",
          q: "Five friends A, B, C, D, and E sit facing North. A sits 2nd from the left end. B sits at the extreme right end. E sits immediately to the right of A. D sits between E and B. Who sits in the exact middle?",
          steps: [
            "Slots `1 2 3 4 5`: place definite clues -> `A = 2`, `B = 5`.",
            "`E` immediately right of `A` (North `+1`) -> `E = 3`.",
            "`D` between `E(3)` and `B(5)` -> `D = 4`. Remaining seat `1` goes to `C`.",
            "Final row: `[C, A, E, D, B]`. Exact middle (seat 3) = **`E`**.",
          ],
          ans: "E",
        },
        {
          title: "5-Person Single Row Facing South",
          level: "Easy",
          q: "Five friends P, Q, R, S, and T sit facing South. P sits in the exact middle. R sits immediately to the right of P. S sits immediately to the left of P. Q sits to the left of S. Who sits at the page-left end (seat 1)?",
          steps: [
            "Facing South: **RIGHT = `-1` (page-left)**, **LEFT = `+1` (page-right)**.",
            "Place `P = 3`. `R` immediately right of `P` -> `R = 2`. `S` immediately left of `P` -> `S = 4`.",
            "`Q` to the left of `S` (`+`) -> `Q = 5`. Remaining seat `1` goes to `T`.",
            "Final row (left to right on page): `[T, R, P, S, Q]`. Seat 1 = **`T`**.",
          ],
          ans: "T",
        },
        {
          title: "6-Person North Row with 'who' & 'and'",
          level: "Medium",
          q: "Six friends A, B, C, D, E, and F sit facing North. B sits 2nd to the left of A, who sits 3rd from the right end. C sits immediately right of A. F sits between B and A. D sits 2nd to the left of F. Who sits at the extreme right end?",
          steps: [
            "`'who'` refers to `A`: 3rd from right end of 6 seats is seat `4` (`A = 4`).",
            "`B` 2nd left of `A(4)` -> `B = 2`. `C` immediate right of `A(4)` -> `C = 5`.",
            "`F` between `B(2)` and `A(4)` -> `F = 3`. `D` 2nd left of `F(3)` -> `D = 1`.",
            "Only seat `6` remains -> `E = 6`. Final row: `[D, B, F, A, C, E]`.",
          ],
          ans: "E",
        },
        {
          title: "6-Person Parallel Two-Row (3 Facing South, 3 Facing North)",
          level: "Medium",
          q: "Row 1 (P, Q, R) faces South; Row 2 (A, B, C) faces North. P sits in the exact middle and faces C. Q sits immediately right of P. A sits opposite R. B sits immediately left of C. Who faces Q?",
          steps: [
            "Row 1 (South, cols 1-3): `P = 2`. `Q` immediate right of `P` (South `-1`) -> `Q = 1`. Remaining `R = 3`.",
            "Row 2 (North, cols 1-3): `C` faces `P(2)` -> `C = 2`. `A` faces `R(3)` -> `A = 3`. `B` immediate left of `C(2)` -> `B = 1`.",
            "Aligned grid: Row 1 `[Q, P, R]` facing Row 2 `[B, C, A]`. Column 1 pairs `Q` with **`B`**.",
          ],
          ans: "B",
        },
        {
          title: "5-Person Mixed North & South Row",
          level: "Hard",
          q: "P and Q face South; R, S, and T face North. T sits in the exact middle. P sits immediately left of T. R sits immediately right of P. Q sits immediately right of T. S sits immediately left of Q. List the row from page-left to page-right.",
          steps: [
            "Place `T(N) = 3`. `P(S)` imm. left of `T(N)` (`-1`) -> `P(S) = 2`.",
            "`R(N)` imm. right of `P(S)` (South right is `-1`!) -> `R(N) = 1`.",
            "`Q(S)` imm. right of `T(N)` (North right is `+1`) -> `Q(S) = 4`.",
            "`S(N)` imm. left of `Q(S)` (South left is `+1`!) -> `S(N) = 5` (confirms everything!).",
          ],
          ans: "[R(N), P(S), T(N), Q(S), S(N)]",
        },
        {
          title: "8-Person Parallel Two-Row (4x2)",
          level: "Hard",
          q: "Row 1 (P, Q, R, S) faces South; Row 2 (A, B, C, D) faces North. R sits at an end and 2nd to the right of S. P sits adjacent to R and faces B. A sits 2nd to the right of D. C sits opposite Q. Who faces A?",
          steps: [
            "Row 1 (South, right = `-`): `R` is 2nd right of `S` and at an end -> `R = 1, S = 3` (cannot be `R = 4` since `S` would be at `6`!).",
            "`P` adjacent to `R(1)` -> `P = 2`. Remaining seat `4` -> `Q = 4`. Row 1 = `[R, P, S, Q]`.",
            "Row 2 (North, right = `+`): `B` faces `P(2)` -> `B = 2`. `C` faces `Q(4)` -> `C = 4`.",
            "`A` 2nd right of `D` in remaining seats `{1, 3}` -> `D = 1, A = 3`. Row 2 = `[D, B, A, C]`. Column 3 pairs `A` with **`S`**.",
          ],
          ans: "S",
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
      subtitle: "Disciplined habits for cracking linear grids fast alongside the exact errors that break whole sets.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Start with the most-mentioned person:** Count which letter appears in the most clues — anchoring that letter collapses the whole puzzle twice as fast.",
        "**Always draw slots 1..N first:** Never write floating letters in empty space; fixed boxes expose end-overflows immediately.",
        "**Tag every South person with a `v` arrow:** Visually glancing at `v` stops you from accidentally reading North-left.",
        "**Two-case stack trick:** Whenever an end clue allows Left End OR Right End, stack Case 1 and Case 2 vertically — never erase and re-read.",
        "**Re-verify every clue once finished:** Spend 8 seconds checking every single sentence against your final line before answering Q1-Q4!",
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
        "**Using YOUR left/right for South-facing rows:** Facing South reverses Left and Right completely! Page-left end is actually South's **RIGHT** end.",
        "**Confusing 'who' with 'and':** In `'A is left of B, who is at an end'`, **`B`** is at the end — NOT `A`!",
        "**Off-by-one between '2nd right' and '2 between':** `2nd right` means `1` seat between (`+2`), while `2 between` means `2` seats between (`+3`).",
        "**Placing a person in the wrong parallel row:** Double-check which 3 or 4 names sit in Row 1 (South) vs Row 2 (North) before starting.",
        "**Forgetting symmetric cases for 'between':** `'P sits between Q and R'` does NOT fix whether `Q` is left or right of `R`.",
        "**Stopping after finding ONE valid fit:** When a question asks 'Who sits...', always verify no clue contradicts your final row.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Solve Step", "Action", "Time-Saving Rule"],
      rows: [
        ["Step 1", "List people, row assignments, and N/S facing arrows", "Check row names once; write ^ or v on every box."],
        ["Step 2", "Place ALL definite / fixed end & middle clues", "Ignore vague negative clues temporarily."],
        ["Step 3", "Chain relative clues touching your placed letters", "Apply `who -> nearest` and `and -> subject` carefully."],
        ["Step 4", "Split into Case 1 / Case 2 if an end or side stays open", "Stack both cases; cross out the broken one cleanly."],
        ["Step 5", "Apply negative clues & re-read all clues left to right", "One 8-second audit guarantees all 3-4 MCQs score 100%!"],
      ],
      colWidths: [12, 46, 42],
    },
  ],
  practiceNoteTitle: "Standard Conventions for Q1 - Q20",
  practiceNote: "All directions (**left** / **right**) are from the **seated person's own viewpoint** unless the question explicitly says `'from the reader's left'`. **North** faces up (`right = +1, left = -1`); **South** faces down (`right = -1, left = +1`). **`who / whom`** refers to the immediately preceding person; **`and / but`** refers to the first subject.",
  practiceQuestions: [
    {
      level: "Easy",
      q: "Set 1 (Q1-Q3): Five friends A, B, C, D, and E sit in a single row facing North. A sits in the exact middle. C sits 2nd to the right of A. D sits immediately to the left of A. B sits immediately to the left of D. Who sits at the extreme left end?",
      options: ["D", "B", "E", "A"],
      ans: "B",
      sol: "Slots 1..5 (North): A = 3 (middle). C = 3 + 2 = 5. D = 3 - 1 = 2. B = 2 - 1 = 1. Remaining seat 4 goes to E. Final row: [B, D, A, E, C]. Extreme left end (seat 1) is B.",
    },
    {
      level: "Easy",
      q: "Refer to Set 1 (Q1-Q3): Who sits immediately to the right of A?",
      options: ["D", "B", "C", "E"],
      ans: "D",
      sol: "From Set 1's verified row [B, D, A, E, C] facing North, A is at seat 3, so seat 3 + 1 = seat 4 is E.",
    },
    {
      level: "Easy",
      q: "Refer to Set 1 (Q1-Q3): How many people sit strictly between B and E?",
      options: ["2", "1", "3", "0"],
      ans: "A",
      sol: "From [B, D, A, E, C], B is at seat 1 and E is at seat 4. Strictly between them sit D and A -> 2 people.",
    },
    {
      level: "Easy",
      q: "Set 2 (Q4-Q6): Five friends P, Q, R, S, and T sit in a single row facing South. T sits in the exact middle. Q sits immediately to the right of T. P sits 2nd to the left of T. R sits between T and P. Who sits at the extreme RIGHT end from their own viewpoint?",
      options: ["P", "Q", "S", "T"],
      ans: "C",
      sol: "Facing South: right = -1, left = +1. T = 3. Q = 3 - 1 = 2. P = 3 + 2 = 5. R sits between T(3) and P(5) -> R = 4. Remaining seat 1 is S. Row (page-left to page-right): [S, Q, T, R, P]. South's extreme RIGHT end is seat 1 = S.",
    },
    {
      level: "Easy",
      q: "Refer to Set 2 (Q4-Q6): Who sits immediately to the LEFT of Q?",
      options: ["S", "T", "R", "P"],
      ans: "B",
      sol: "In [S, Q, T, R, P] facing South, Q is at seat 2. South's LEFT is +1 -> seat 3 = T.",
    },
    {
      level: "Easy",
      q: "Refer to Set 2 (Q4-Q6): Who sits 2nd to the RIGHT of R?",
      options: ["Q", "P", "T", "S"],
      ans: "A",
      sol: "In [S, Q, T, R, P] facing South, R is at seat 4. South's RIGHT is -2 -> seat 2 = Q.",
    },
    {
      level: "Medium",
      q: "Set 3 (Q7-Q9): Six friends A, B, C, D, E, and F sit in a row facing North. B sits 2nd to the left of A, who sits 3rd from the right end. F sits 2nd to the right of A, and is an immediate neighbor of C. E sits immediately to the left of B. Who sits strictly between B and A?",
      options: ["E", "C", "F", "D"],
      ans: "D",
      sol: "'who' attaches to A: 3rd from right end of 6 seats is seat 4 (A = 4). B = 4 - 2 = 2. 'and' attaches to F: F = 4 + 2 = 6, adjacent to C so C = 5. E = 2 - 1 = 1. Remaining seat 3 goes to D. Row: [E, B, D, A, C, F]. Between B and A is D.",
    },
    {
      level: "Medium",
      q: "Refer to Set 3 (Q7-Q9): Which pair of friends sits at the two extreme ends?",
      options: ["B and F", "E and C", "E and F", "D and F"],
      ans: "C",
      sol: "From Set 3's row [E, B, D, A, C, F], seat 1 is E and seat 6 is F -> E and F.",
    },
    {
      level: "Medium",
      q: "Refer to Set 3 (Q7-Q9): Who sits 2nd to the right of D?",
      options: ["C", "A", "F", "B"],
      ans: "A",
      sol: "In [E, B, D, A, C, F] facing North, D is at seat 3. 2nd to the right = 3 + 2 = seat 5 = C.",
    },
    {
      level: "Medium",
      q: "Set 4 (Q10-Q13): Six people sit in two aligned parallel rows. Row 1 (P, Q, R) faces South; Row 2 (A, B, C) faces North. Q sits at the extreme left end of Row 1 (from Q's viewpoint) and faces A. P sits immediately right of Q. B sits opposite R. C sits immediately left of A. Who faces P?",
      options: ["A", "C", "B", "R"],
      ans: "B",
      sol: "Row 1 (South, cols 1-3): Q's own left end is col 3 (Q = 3). P imm. right of Q (South -1) -> P = 2. Remaining R = 1. Row 2 (North, cols 1-3): A faces Q(3) -> A = 3. B faces R(1) -> B = 1. C imm. left of A(3) -> C = 2. Grid: Row 1 [R, P, Q] opposite Row 2 [B, C, A]. P (col 2) faces C (col 2).",
    },
    {
      level: "Medium",
      q: "Refer to Set 4 (Q10-Q13): Who sits at the extreme right end of Row 1 (facing South), together with the person facing them?",
      options: ["Q and A", "P and C", "R and A", "R and B"],
      ans: "D",
      sol: "In Row 1 [R, P, Q] facing South, the extreme RIGHT end is col 1 = R. Directly opposite R in Row 2 [B, C, A] is B -> R and B.",
    },
    {
      level: "Medium",
      q: "Refer to Set 4 (Q10-Q13): Who sits diagonally opposite B (in Row 2)?",
      options: ["Q", "R", "P", "C"],
      ans: "A",
      sol: "B sits at col 1 of Row 2. The opposite end of the opposite row (col 3 of Row 1) is Q.",
    },
    {
      level: "Medium",
      q: "Refer to Set 4 (Q10-Q13): Who sits immediately to the LEFT of P?",
      options: ["R", "C", "Q", "A"],
      ans: "C",
      sol: "P sits at col 2 of Row 1 facing South. South's LEFT is +1 -> col 3 = Q.",
    },
    {
      level: "Hard",
      q: "Set 5 (Q14-Q16): Six friends J, K, L, M, N, and O sit in a single row. J, L, and N face North; K, M, and O face South. L and N sit at the two extreme ends, with N sitting to the right of L. K sits immediately right of L. M sits 2nd to the left of K. J sits immediately left of M. Who sits immediately to the RIGHT of O?",
      options: ["M", "K", "L", "J"],
      ans: "B",
      sol: "L(N) = 1, N(N) = 6 (since N is to L's right). K(S) imm. right of L(N) -> K(S) = 2. M(S) 2nd left of K(S) (South left = +2) -> M(S) = 4. J(N) imm. left of M(S) (South left = +1) -> J(N) = 5. Remaining seat 3 goes to O(S). Row: [L(N), K(S), O(S), M(S), J(N), N(N)]. O faces South, so O's RIGHT is 3 - 1 = seat 2 = K.",
    },
    {
      level: "Hard",
      q: "Refer to Set 5 (Q14-Q16): How many people sit strictly between K and J?",
      options: ["0", "1", "3", "2"],
      ans: "D",
      sol: "From [L(N), K(S), O(S), M(S), J(N), N(N)], K is at seat 2 and J is at seat 5. Strictly between them sit O and M -> 2 people.",
    },
    {
      level: "Hard",
      q: "Refer to Set 5 (Q14-Q16): Who sits 2nd to the LEFT of N?",
      options: ["O", "K", "M", "J"],
      ans: "C",
      sol: "N is at seat 6 facing North. North's LEFT is -2 -> seat 6 - 2 = seat 4 = M.",
    },
    {
      level: "Hard",
      q: "Set 6 (Q17-Q20): Eight people sit in two aligned parallel rows. Row 1 (P, Q, R, S) faces South; Row 2 (A, B, C, D) faces North. P faces D and sits 2nd to the left of S. R sits immediately left of P. A sits 2nd to the left of B. Who faces Q?",
      options: ["A", "B", "C", "D"],
      ans: "A",
      sol: "Row 1 (South, cols 1-4): P is 2nd left of S (left = +2) and R is imm. left of P (+1), so S, _, P, R forces S=1, P=3, R=4! Remaining col 2 goes to Q -> Row 1 = [S, Q, P, R]. Row 2 (North, cols 1-4): D faces P(3) -> D=3. Remaining cols {1, 2, 4}. For A to be 2nd left of B (left = -2), only B=4, A=2 fits (since col 3 is occupied by D)! Remaining col 1 goes to C -> Row 2 = [C, A, D, B]. Thus Q (col 2) faces A (col 2).",
    },
    {
      level: "Hard",
      q: "Refer to Set 6 (Q17-Q20): Who sits diagonally opposite C (in Row 2)?",
      options: ["S", "Q", "P", "R"],
      ans: "D",
      sol: "C sits at col 1 of Row 2. Diagonally opposite (col 4 of Row 1) is R.",
    },
    {
      level: "Hard",
      q: "Refer to Set 6 (Q17-Q20): Who sits 2nd to the LEFT of D?",
      options: ["A", "C", "B", "D"],
      ans: "B",
      sol: "D sits at col 3 of Row 2 facing North. North's LEFT is -2 -> col 3 - 2 = col 1 = C.",
    },
    {
      level: "Hard",
      q: "Refer to Set 6 (Q17-Q20): Which opposite pair occupies column 1 (the left-most column from the reader's view)?",
      options: ["Q and A", "P and D", "S and C", "R and B"],
      ans: "C",
      sol: "Row 1 is [S, Q, P, R] and Row 2 is [C, A, D, B]. Column 1 contains S (top) facing C (bottom) -> S and C.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Setup", "Left Movement", "Right Movement", "Key Tip"],
      rows: [
        ["Single Row (North ^)", "index - k (page left)", "index + k (page right)", "Matches your own hands"],
        ["Single Row (South v)", "index + k (page right)", "index - k (page left)", "Left end = highest index!"],
        ["Parallel Rows (S vs N)", "Row 1: +k | Row 2: -k", "Row 1: -k | Row 2: +k", "Same column = opposite pair"],
        ["Connectors", "who/whom = nearest person", "and/but = first subject", "Underline connectors first!"],
      ],
      colWidths: [24, 25, 25, 26],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "5-Step Final Verification",
      items: [
        "1) Confirm row membership & arrows (`^`/`v`)  2) Place definite clues  3) Chain relatives  4) Stack 2 cases if needed  5) Re-read every clue once against the finished grid!",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 10: Circular Seating Arrangements
// ===========================================================================

const LR_10 = {
  filename: "LR_10_Circular_Seating_Arrangements.pdf",
  moduleTag: "MODULE 10",
  folderLabel: "10. Circular Seating",
  title: "Circular Seating Arrangements",
  subtitle: "Master inward, outward, mixed-direction, opposite-seat, odd-circle, and square-table seating puzzles.",
  keyOutcomes: [
    "Apply clockwise vs anticlockwise Left/Right rules accurately for inward and outward seats",
    "Use the opposite-seat formula (i + N/2) mod N for even circular and square tables",
    "Break rotational symmetry cleanly by placing the most-connected anchor at 12 or 6 o'clock",
    "Solve mixed inward/outward circles without losing track of each person's facing arrow",
    "Map square/rectangular corner-vs-side layouts straight onto circular indices 0..7",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Think in clock positions (clockwise vs anticlockwise) — there are no extreme ends on a circle.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "In **Circular Seating Arrangements**, friends sit around a round, square, or rectangular table. Unlike a straight row, **nobody sits at an end** — rotating the whole table produces the **exact same arrangement**! Fix your first anchor person at one spot (say, **12 o'clock** or **6 o'clock**) to lock out duplicate rotations, then translate every Left/Right clue into **clockwise (CW)** or **anticlockwise (ACW)** movement.",
    },
    {
      type: "bullets",
      items: [
        "**Facing the Center (Inward):** Imagine sitting at **6 o'clock** looking upward toward the table center! Your **LEFT** moves toward 7, 8, 9 o'clock (**CLOCKWISE**), and your **RIGHT** moves toward 5, 4, 3 o'clock (**ANTICLOCKWISE**).",
        "**Facing Outside (Away from Center):** Turn your chair around at **6 o'clock** looking outward! Now your **LEFT** moves toward 5, 4, 3 o'clock (**ANTICLOCKWISE**), and your **RIGHT** moves toward 7, 8, 9 o'clock (**CLOCKWISE**).",
        "**Opposite Seat Exists Only for Even N:** On a 6-seat or 8-seat circle, every person has a unique seat directly across the center (`+N/2` steps). On a **5-seat or 7-seat circle**, NO one sits directly opposite anyone!",
      ],
    },
    {
      type: "diagram",
      kind: "circularSeat",
      fullWidth: true,
      height: 208,
      centerLabel: "Facing IN",
      facing: "in",
      title: "8-Seat Circle Facing Center (Clockwise Index 0..7): Left = CW, Right = ACW",
      note: "Sit at E (bottom, 6 o'clock) looking toward the center: E's LEFT goes clockwise to F (5), E's RIGHT goes anticlockwise to D (3), and directly opposite E (+4 steps) sits A (0).",
      seats: [
        { name: "A", sub: "0 (Opp E)", highlight: true },
        { name: "B", sub: "1" },
        { name: "C", sub: "2" },
        { name: "D", sub: "3 (R)" },
        { name: "E", sub: "4 (L:F | R:D)", highlight: true },
        { name: "F", sub: "5 (L)" },
        { name: "G", sub: "6" },
        { name: "H", sub: "7" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Exact modular index rules that prevent clockwise/anticlockwise reversals on every exam set.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Inward (Facing Center) — Clockwise Array",
          formula: "k-th Left = (i + k) mod N  [CW]    |    k-th Right = (i - k + N) mod N  [ACW]",
          why: "Looking inward at 6 o'clock sends your left hand clockwise (6->7->8) and right hand anticlockwise (6->5->4).",
        },
        {
          name: "Outward (Facing Away) — Clockwise Array",
          formula: "k-th Left = (i - k + N) mod N  [ACW]    |    k-th Right = (i + k) mod N  [CW]",
          why: "Turning 180 degrees outward swaps CW and ACW exactly.",
        },
        {
          name: "Opposite Seat Rule (Even N Only)",
          formula: "Opposite(i) = (i + N/2) mod N    (N = 6 -> +3  |  N = 8 -> +4)",
          why: "Halfway around the circle lands directly across the center, independent of facing direction!",
        },
        {
          name: "Distinct Circular Arrangements",
          formula: "Total rotations eliminated => (N - 1)! unique seatings (fix anchor at slot 0)",
          why: "Rotating all N people together preserves every left, right, neighbor, and opposite relation.",
        },
        {
          name: "Square / Rectangular Table Mapping",
          formula: "8-seat square: Corners = {0, 2, 4, 6}    |    Mid-Sides = {1, 3, 5, 7}",
          why: "Corners and mid-sides alternate evenly around the perimeter, so circular index math works unchanged!",
        },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Facing Direction", "Left Hand Goes...", "Right Hand Goes...", "6 o'clock Sanity Check", "Opposite Seat?"],
      rows: [
        ["All Facing Center (IN)", "Clockwise (+k)", "Anticlockwise (-k)", "Left -> 7, Right -> 5", "Only if N even (+N/2)"],
        ["All Facing Outside (OUT)", "Anticlockwise (-k)", "Clockwise (+k)", "Left -> 5, Right -> 7", "Only if N even (+N/2)"],
        ["Mixed IN & OUT", "Read person's OWN arrow", "Read person's OWN arrow", "Draw tiny in/out arrow per seat", "Still +N/2 if N even!"],
        ["Square (Corners IN, Sides OUT)", "Corner: CW | Side: ACW", "Corner: ACW | Side: CW", "Even idx = corner, Odd = side", "Corner opp Corner; Side opp Side"],
      ],
      colWidths: [24, 19, 19, 21, 17],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "From classic inward circles to mixed-direction traps, odd seat counts, and square tables.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: All Facing Center vs All Facing Outside",
      red: true,
    },
    {
      type: "text",
      text: "When **everyone faces the center**, lock your anchor (the most-mentioned name) at **6 o'clock** — your own eyes face UP just like that person! When **everyone faces outside**, mentally **mirror** the clockwise arrows (`Left = ACW`, `Right = CW`), or place your anchor at **12 o'clock** facing outward (so UP matches their face, making their Left/Right match your own hands directly!).",
    },
    {
      type: "heading",
      text: "Type B: Mixed Inward & Outward Seats",
      red: true,
    },
    {
      type: "text",
      text: "Never guess a person's left/right from the **neighbor's** direction! Always look strictly at the **target person's own arrow** (pointed inward toward the center or outward away from it). Note that **opposite** and **adjacent** do NOT change with facing direction — only `Left` and `Right` flip!",
    },
    {
      type: "diagram",
      kind: "circularSeat",
      fullWidth: true,
      height: 206,
      centerLabel: "Mixed In/Out",
      title: "6-Seat Mixed-Direction Circle: Check the Target Person's Own Arrow!",
      note: "P, R, T face INWARD (Left = CW, Right = ACW). Q, S, U face OUTWARD (Left = ACW, Right = CW). Notice how P(IN)'s LEFT is Q, AND Q(OUT)'s LEFT is P!",
      seats: [
        { name: "P", sub: "0 (IN)", facing: "in", highlight: true },
        { name: "Q", sub: "1 (OUT)", facing: "out" },
        { name: "R", sub: "2 (IN)", facing: "in" },
        { name: "S", sub: "3 (OUT)", facing: "out", highlight: true },
        { name: "T", sub: "4 (IN)", facing: "in" },
        { name: "U", sub: "5 (OUT)", facing: "out" },
      ],
    },
    {
      type: "heading",
      text: "Type C: Odd-Sized Circles (5 or 7 Seats) & 'Between' Precision",
      red: true,
    },
    {
      type: "text",
      text: "On a 5-seat circle, seat `0` has `1` and `4` as immediate neighbors, and `2` and `3` as non-adjacent seats — **there is NO opposite seat**. When a clue says `'between X and Y'` on a circle of 6 or 8, it means the **shorter arc** (for example, 1 seat directly between them) unless `'clockwise from X'` explicitly specifies the direction!",
    },
    {
      type: "heading",
      text: "Type D: Square & Rectangular Tables",
      red: true,
    },
    {
      type: "text",
      text: "Stop drawing awkward square boxes where names get crammed into corners! Map the 8 seats of a square table directly onto a circle labeled **`C`** (corner: `0, 2, 4, 6`) and **`S`** (mid-side: `1, 3, 5, 7`). Draw IN arrows on corners and OUT arrows on sides (or whatever the prompt states), and solve it with the **exact same circular index rules**!",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six verified arrangements spanning inward, outward, 8-seat opposite pairs, mixed arrows, odd 5-seat, and square tables.",
      fullWidth: true,
    },
    {
      type: "examples",
      items: [
        {
          title: "6-Person Circle Facing Center",
          level: "Easy",
          q: "A, B, C, D, E, and F sit around a circle facing the center. B sits immediately right of A. D sits opposite A. C sits immediately right of D. E sits immediately left of A. Who sits opposite E?",
          steps: [
            "Fix `A = 0` (CW seats `0..5`; inward: `L = +1`, `R = -1`).",
            "`B = 0 - 1 = 5`. `D = 0 + 3 = 3` (opposite `A`). `C = 3 - 1 = 2`. `E = 0 + 1 = 1`.",
            "Remaining seat `4` goes to `F`. Clockwise circle: `[A, E, C, D, F, B]`.",
            "Opposite `E(1)` = `(1 + 3) mod 6 = 4` -> **`F`**.",
          ],
          ans: "F",
        },
        {
          title: "6-Person Circle Facing Outside",
          level: "Easy",
          q: "P, Q, R, S, T, and U face OUTSIDE around a circle. R sits immediately right of P. Q sits immediately left of P. S sits opposite P. T sits immediately right of R. Who sits immediately right of S?",
          steps: [
            "Fix `P = 0` (outward: **`L = -1`**, **`R = +1`**).",
            "`R = 0 + 1 = 1`. `Q = 0 - 1 = 5`. `S = 0 + 3 = 3`. `T = 1 + 1 = 2`.",
            "Remaining seat `4` goes to `U`. Clockwise circle: `[P, R, T, S, U, Q]`.",
            "Immediately right of `S(3)` (outward `+1`) = seat `4` -> **`U`**.",
          ],
          ans: "U",
        },
        {
          title: "8-Person Circle Facing Center (Opposite Pairs)",
          level: "Medium",
          q: "A..H face the center. E sits opposite A. C sits 2nd left of A. B sits immediately right of A. G sits opposite C. D sits immediately right of G. F sits between A and C. Who sits opposite B?",
          steps: [
            "Fix `A = 0` (`0..7` CW, inward: `L = +k`, `R = -k`, opp = `+4`).",
            "`E = 4`, `C = 2`, `B = 7`, `G = (2 + 4) = 6`, `D = 6 - 1 = 5`.",
            "`F` between `A(0)` and `C(2)` -> `F = 1`. Remaining seat `3` -> `H = 3`.",
            "Circle: `[A, F, C, H, E, D, G, B]`. Opposite `B(7)` = `(7 + 4) mod 8 = 3` -> **`H`**.",
          ],
          ans: "H",
        },
        {
          title: "6-Person Mixed Inward/Outward Circle",
          level: "Medium",
          q: "A, C, E face INWARD; B, D, F face OUTWARD. F sits opposite A. D sits immediately left of A. C sits immediately right of D. B sits immediately right of A. Who sits immediately left of E?",
          steps: [
            "Fix `A(in) = 0`. `F(out) = 3` (opp `A`).",
            "`D(out)` imm. left of `A(in)` (`+1`) -> `D = 1`.",
            "`C(in)` imm. right of `D(out)` (outward right = `+1`!) -> `C = 2`.",
            "`B(out)` imm. right of `A(in)` (`-1`) -> `B = 5`. Remaining `E(in) = 4`.",
            "Immediately left of `E(in)` (`+1`) = seat `5` -> **`B`**.",
          ],
          ans: "B",
        },
        {
          title: "5-Person Odd Circle (Facing Center)",
          level: "Hard",
          q: "Five friends P, Q, R, S, and T face the center. R sits immediately left of P. S sits 2nd to the left of R. T is NOT adjacent to P. Who sits immediately right of P?",
          steps: [
            "Fix `P = 0` (`0..4` CW, inward: `L = +k`, `R = -k`).",
            "`R = 0 + 1 = 1`. `S = 1 + 2 = 3`.",
            "Remaining seats are `{2, 4}`. Seat `4` is adjacent to `P(0)`, so `T` cannot sit at `4` -> `T = 2`!",
            "Remaining seat `4` -> `Q = 4`. Immediately right of `P(0)` (`-1`) = **`Q`**.",
          ],
          ans: "Q",
        },
        {
          title: "8-Person Square Table (Corners IN, Sides OUT)",
          level: "Hard",
          q: "A, B, C, D sit at corners facing INWARD; E, F, G, H sit at mid-sides facing OUTWARD. B sits opposite A. C sits 2nd left of A. D sits opposite C. E sits immediately left of A. G sits immediately left of B. F sits immediately right of B. Who sits opposite E?",
          steps: [
            "Map corners to `{0, 2, 4, 6}` (IN) and sides to `{1, 3, 5, 7}` (OUT). Fix `A = 0`.",
            "`B = 4` (opp `A`). `C = 0 + 2 = 2` (`A` faces IN). `D = 6` (opp `C`).",
            "`E = 0 + 1 = 1` (`A` faces IN). `G = 4 + 1 = 5` (`B` faces IN). `F = 4 - 1 = 3` (`B` faces IN).",
            "Remaining mid-side `7` -> `H = 7`. Opposite `E(1)` = `(1 + 4) mod 8 = 5` -> **`G`**.",
          ],
          ans: "G",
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
      subtitle: "High-speed circular reflexes paired with the direction mistakes that flip whole sets wrong.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Place outward-facing anchor at 12 o'clock:** Sitting at the top looking outward makes Left = page-left and Right = page-right (zero mental flipping!).",
        "**Place inward-facing anchor at 6 o'clock:** Sitting at the bottom looking inward ALSO makes Left = page-left and Right = page-right!",
        "**Use '+N/2' for opposite pairs:** Lock opposite pairs immediately before placing single neighbor clues — they cut remaining spaces in half!",
        "**Flatten squares into 8-slot circles:** Label even slots `C` (corner) and odd slots `S` (mid-side) so geometry never distracts you.",
        "**Double-check 'facing each other':** In circular puzzles, 'A faces B' means A and B are **opposite** AND looking inward at each other.",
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
        "**Forgetting to flip CW/ACW for outward seats:** Facing outward turns Left into **anticlockwise** — always draw the arrow!",
        "**Reading neighbor's direction instead of target person's:** In mixed circles, `'right of X'` depends 100% on **`X`'s own arrow**.",
        "**Looking for an 'opposite' on 5- or 7-seat circles:** Odd circles have **no** opposite seats — skip that assumption completely.",
        "**Drawing a duplicate rotation as a 'second case':** Fixing your anchor at seat `0` eliminates `(N - 1)` fake duplicate cases immediately.",
        "**Forgetting corner vs mid-side alternation:** On an 8-seat square table, two corners are NEVER adjacent — a mid-side always separates them!",
        "**Skipping the final clue audit:** Re-verify every single clue against your finished circle once before answering Q1-Q4!",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Circle Clue Trigger", "Fastest Action", "Watch Out For"],
      rows: [
        ["'A sits opposite B' (even N)", "Place B at (idx(A) + N/2) mod N", "Doesn't depend on IN vs OUT facing!"],
        ["'B sits 2nd left of A' (IN)", "Move 2 steps CLOCKWISE from A", "1 seat sits strictly between A and B."],
        ["'B sits 2nd left of A' (OUT)", "Move 2 steps ANTICLOCKWISE from A", "Never use A's neighbor's direction."],
        ["'A sits at a corner' (square)", "Fix A at index 0 (even = corner)", "Corners are {0, 2, 4, 6}; sides {1, 3, 5, 7}."],
        ["'A is between B and C' (6/8 seats)", "Use shorter arc unless CW/ACW stated", "Check whether B and C can swap sides!"],
      ],
      colWidths: [30, 35, 35],
    },
  ],
  practiceNoteTitle: "Standard Conventions for Q1 - Q20",
  practiceNote: "All seat positions are indexed **clockwise starting from the top (12 o'clock)**. **Left / Right** always follow the **seated person's own viewpoint**: facing **center (IN)** => Left = clockwise, Right = anticlockwise; facing **outside (OUT)** => Left = anticlockwise, Right = clockwise. **Opposite** means directly across the center (`+N/2`, valid only for even `N`).",
  practiceQuestions: [
    {
      level: "Easy",
      q: "Set 1 (Q1-Q3): Six friends A, B, C, D, E, and F sit around a circular table facing the center. B sits directly opposite A. D sits immediately left of A. C sits immediately right of A. E sits immediately left of B. F sits between D and B. Who sits immediately to the RIGHT of B?",
      options: ["E", "F", "D", "C"],
      ans: "B",
      sol: "Fix A = 0 (CW 0..5, IN: L = +1, R = -1). B = 3 (opp A). D = 1 (L of A). C = 5 (R of A). E = 4 (L of B). F = 2 (between D and B). Clockwise circle: [A, D, F, B, E, C]. Immediately right of B(3) is 3 - 1 = 2 -> F.",
    },
    {
      level: "Easy",
      q: "Refer to Set 1 (Q1-Q3): Who sits directly opposite D?",
      options: ["C", "F", "B", "E"],
      ans: "D",
      sol: "From [A, D, F, B, E, C], D is at slot 1. Opposite seat = (1 + 3) mod 6 = slot 4 -> E.",
    },
    {
      level: "Easy",
      q: "Refer to Set 1 (Q1-Q3): Who sits 2nd to the LEFT of C?",
      options: ["D", "A", "B", "F"],
      ans: "A",
      sol: "C is at slot 5 facing INWARD. 2nd to the left = (5 + 2) mod 6 = slot 1 -> D.",
    },
    {
      level: "Easy",
      q: "Set 2 (Q4-Q6): Six friends P, Q, R, S, T, and U sit around a circular table facing OUTSIDE. T sits directly opposite P. R sits immediately left of P. S sits immediately right of P. Q sits immediately right of S. U sits between T and R. Who sits immediately to the RIGHT of T?",
      options: ["Q", "R", "U", "S"],
      ans: "C",
      sol: "Fix P = 0 (CW 0..5, OUT: L = -1, R = +1). T = 3 (opp P). R = 5 (L of P). S = 1 (R of P). Q = 2 (R of S). U = 4 (between T and R). Clockwise circle: [P, S, Q, T, U, R]. Immediately right of T(3) (OUT: +1) = slot 4 -> U.",
    },
    {
      level: "Easy",
      q: "Refer to Set 2 (Q4-Q6): Who sits 2nd to the LEFT of P?",
      options: ["Q", "U", "R", "T"],
      ans: "B",
      sol: "P is at slot 0 facing OUTWARD. 2nd to the left (OUT: -2) = (0 - 2 + 6) mod 6 = slot 4 -> U.",
    },
    {
      level: "Easy",
      q: "Refer to Set 2 (Q4-Q6): Who sits directly opposite Q?",
      options: ["R", "S", "T", "U"],
      ans: "A",
      sol: "From [P, S, Q, T, U, R], Q is at slot 2. Opposite seat = (2 + 3) mod 6 = slot 5 -> R.",
    },
    {
      level: "Medium",
      q: "Set 3 (Q7-Q10): Eight friends A, B, C, D, E, F, G, and H sit around a circular table facing the center. D sits directly opposite A. C sits immediately right of A. G sits 2nd to the left of A, and H sits directly opposite G. B sits 3rd to the left of A. E sits between A and G. Who sits directly opposite E?",
      options: ["G", "H", "C", "F"],
      ans: "D",
      sol: "Fix A = 0 (CW 0..7, IN: L = +k, R = -k, opp = +4). D = 4, C = 7, G = 2, H = 6 (opp G), B = 3, E = 1 (between A and G). Remaining slot 5 goes to F. Circle: [A, E, G, B, D, F, H, C]. Opposite E(1) = (1 + 4) mod 8 = slot 5 -> F.",
    },
    {
      level: "Medium",
      q: "Refer to Set 3 (Q7-Q10): Who sits 2nd to the RIGHT of D?",
      options: ["F", "H", "G", "B"],
      ans: "C",
      sol: "D is at slot 4 facing INWARD. 2nd to the right (IN: -2) = 4 - 2 = slot 2 -> G.",
    },
    {
      level: "Medium",
      q: "Refer to Set 3 (Q7-Q10): Who sits immediately to the LEFT of F?",
      options: ["H", "D", "C", "B"],
      ans: "A",
      sol: "F is at slot 5 facing INWARD. Immediate left (IN: +1) = slot 6 -> H.",
    },
    {
      level: "Medium",
      q: "Refer to Set 3 (Q7-Q10): How many people sit strictly between A and B moving clockwise from A (the shorter arc)?",
      options: ["1", "2", "3", "4"],
      ans: "B",
      sol: "Clockwise from A(0) to B(3) passes E(1) and G(2) -> exactly 2 people.",
    },
    {
      level: "Medium",
      q: "Set 4 (Q11-Q13): Six friends A, B, C, D, E, and F sit around a circular table. A, C, and E face INWARD; B, D, and F face OUTWARD. D sits directly opposite A. B sits immediately left of A. F sits immediately right of A. E sits immediately right of B. Who sits immediately to the LEFT of D?",
      options: ["C", "B", "E", "F"],
      ans: "C",
      sol: "Fix A(in) = 0 (CW 0..5). D(out) = 3 (opp A). B(out) = 0 + 1 = 1 (L of A-in). F(out) = 0 - 1 = 5 (R of A-in). E(in) = 1 + 1 = 2 (R of B-out!). Remaining slot 4 goes to C(in). Circle: [A(in), B(out), E(in), D(out), C(in), F(out)]. D(3) faces OUTWARD, so D's LEFT is 3 - 1 = slot 2 -> E.",
    },
    {
      level: "Medium",
      q: "Refer to Set 4 (Q11-Q13): Who sits 2nd to the RIGHT of F?",
      options: ["B", "D", "E", "C"],
      ans: "A",
      sol: "F is at slot 5 facing OUTWARD (R = +k). 2nd to the right = (5 + 2) mod 6 = slot 1 -> B.",
    },
    {
      level: "Medium",
      q: "Refer to Set 4 (Q11-Q13): Who sits directly opposite B?",
      options: ["D", "F", "E", "C"],
      ans: "D",
      sol: "B is at slot 1. Opposite seat = (1 + 3) mod 6 = slot 4 -> C.",
    },
    {
      level: "Hard",
      q: "Set 5 (Q14-Q16): Five friends P, Q, R, S, and T sit around a circular table facing the center. R sits immediately right of P. Q sits 2nd to the right of P, and is NOT adjacent to P. S sits 2nd to the right of Q. Who sits 2nd to the LEFT of R?",
      options: ["T", "S", "Q", "P"],
      ans: "B",
      sol: "Fix P = 0 (CW 0..4, IN: L = +k, R = -k). R = (0 - 1 + 5) = 4. Q = (0 - 2 + 5) = 3 (not adjacent to P: confirmed!). S = (3 - 2) = 1. Remaining slot 2 goes to T. Circle: [P, S, T, Q, R]. 2nd to the left of R(4) = (4 + 2) mod 5 = slot 1 -> S.",
    },
    {
      level: "Hard",
      q: "Refer to Set 5 (Q14-Q16): Moving clockwise from P to Q, who sits immediately after S?",
      options: ["P", "R", "S", "T"],
      ans: "D",
      sol: "Clockwise order from P(0) is P(0) -> S(1) -> T(2) -> Q(3) -> R(4). Immediately after S sits T.",
    },
    {
      level: "Hard",
      q: "Refer to Set 5 (Q14-Q16): Who sits strictly between P and T along the shorter path?",
      options: ["R", "Q", "S", "None"],
      ans: "C",
      sol: "From P(0) to T(2), the shorter path passes through slot 1 (1 seat) -> S. (The longer path passes R and Q, 2 seats.)",
    },
    {
      level: "Hard",
      q: "Set 6 (Q17-Q20): Eight friends sit around a square table. A, B, C, and D sit at the 4 corners facing INWARD; P, Q, R, and S sit at the middle of the 4 sides facing OUTWARD. B sits directly opposite A. D sits 2nd to the left of A, and C sits directly opposite D. P sits immediately right of A. R sits directly opposite P. Q sits immediately left of A. S sits immediately right of C. Who sits immediately to the RIGHT of Q?",
      options: ["D", "A", "B", "C"],
      ans: "A",
      sol: "Map corners to {0, 2, 4, 6} (IN) and mid-sides to {1, 3, 5, 7} (OUT). Fix A = 0. B = 4 (opp A). D = 0 + 2 = 2 (2nd L of A-in). C = 6 (opp D). P = 7 (imm R of A-in). R = 3 (opp P). Q = 1 (imm L of A-in). S = 5 (imm R of C-in: 6 - 1 = 5, verified!). Circle: [A, Q, D, R, B, S, C, P]. Q(1) faces OUT (R = +1) -> slot 2 = D.",
    },
    {
      level: "Hard",
      q: "Refer to Set 6 (Q17-Q20): Who sits directly opposite Q?",
      options: ["P", "R", "B", "S"],
      ans: "D",
      sol: "Q is at mid-side slot 1. Opposite seat = (1 + 4) mod 8 = mid-side slot 5 -> S.",
    },
    {
      level: "Hard",
      q: "Refer to Set 6 (Q17-Q20): Who sits 2nd to the LEFT of B?",
      options: ["D", "C", "A", "S"],
      ans: "B",
      sol: "B is at corner slot 4 facing INWARD (L = +k). 2nd to the left = 4 + 2 = slot 6 -> C.",
    },
    {
      level: "Hard",
      q: "Refer to Set 6 (Q17-Q20): Who sits immediately to the LEFT of R?",
      options: ["B", "P", "D", "A"],
      ans: "C",
      sol: "R is at mid-side slot 3 facing OUTWARD (L = -1). Immediate left = 3 - 1 = slot 2 -> D.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Layout", "Left Movement", "Right Movement", "Opposite Seat"],
      rows: [
        ["Circle Facing Center (IN)", "Clockwise (+k)", "Anticlockwise (-k)", "(i + N/2) mod N (even N only)"],
        ["Circle Facing Outside (OUT)", "Anticlockwise (-k)", "Clockwise (+k)", "(i + N/2) mod N (even N only)"],
        ["Mixed IN & OUT", "Follow person's own arrow", "Follow person's own arrow", "Unchanged (+N/2 for even N)"],
        ["Square (Corners IN, Sides OUT)", "Even: CW  |  Odd: ACW", "Even: ACW  |  Odd: CW", "Corner opp Corner; Side opp Side"],
      ],
      colWidths: [29, 24, 24, 23],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "6 o'Clock Golden Memory Check",
      items: [
        "Sit at **6 o'clock looking IN** -> your Left goes CW (7 o'clock), your Right goes ACW (5 o'clock). Flip outward -> Left goes ACW, Right goes CW!",
      ],
    },
  ],
};

// ===========================================================================
// Exports
// ===========================================================================

export default [LR_06, LR_07, LR_08, LR_09, LR_10];

export function verify() {
  // 1) Structural + Policy-safe markup + Balance checks
  assertMcqMeta(LR_06, 20, { Easy: 6, Medium: 8, Hard: 6 });
  assertMcqMeta(LR_07, 20, { Easy: 6, Medium: 8, Hard: 6 });
  assertMcqMeta(LR_08, 22, { Easy: 7, Medium: 8, Hard: 7 });
  assertMcqMeta(LR_09, 20, { Easy: 6, Medium: 7, Hard: 7 });
  assertMcqMeta(LR_10, 20, { Easy: 6, Medium: 7, Hard: 7 });

  // -------------------------------------------------------------------------
  // 2) Verify LR_06: Order and Ranking (examples + all 20 MCQs)
  // -------------------------------------------------------------------------
  assert.equal(12 + 19 - 1, 30); // Ex 1
  assert.equal(45 - 16 + 1, 30); // Ex 2
  assert.equal(40 - (14 + 18), 8); // Ex 3
  assert.equal(15 + 12 + 4, 31); // Ex 4 max
  assert.ok(4 <= Math.min(15, 12) - 2);
  assert.equal(15 + 12 - 4 - 2, 21); // Ex 4 min
  assert.equal(20 + 16 - 1, 35); // Ex 5 total
  assert.equal(16 + (20 - 11), 25); // Ex 5 B new rank
  assert.equal(20 - 11 - 1, 8); // Ex 5 between
  const ex6_06 = solveOrderChains(["P", "Q", "R", "S", "T"], [["P", "Q"], ["P", "R"], ["S", "P"], ["T", "S"], ["R", "Q"]]);
  assert.equal(ex6_06.length, 1);
  assert.deepEqual(ex6_06[0], ["T", "S", "P", "R", "Q"]);
  assert.equal(ex6_06[0][3], "R"); // 2nd shortest
  // Diagram 2 check: A=5L, B=4R, between=1 -> max=10, min=6
  assert.equal(5 + 4 + 1, 10);
  assert.equal(5 + 4 - 1 - 2, 6);

  assertAnswerMatches(LR_06, 1, String(9 + 24 - 1));
  assertAnswerMatches(LR_06, 2, ord(52 - 18 + 1));
  assertAnswerMatches(LR_06, 3, ord(38 - (14 + 3) + 1));
  assertAnswerMatches(LR_06, 4, String(17 + 1 + 12));
  assertAnswerMatches(LR_06, 5, ord(29 - (11 + 4) + 1));
  const q6_06 = solveOrderChains(["A", "B", "C", "D", "E"], [["A", "B"], ["C", "A"], ["D", "C"], ["B", "E"]]);
  assert.equal(q6_06.length, 1);
  assertAnswerMatches(LR_06, 6, q6_06[0][2]);
  assertAnswerMatches(LR_06, 7, String(48 - (19 + 15)));
  assert.ok(21 + 18 > 30 + 1);
  assertAnswerMatches(LR_06, 8, String(21 + 18 - 30 - 2));
  assert.ok(5 <= Math.min(13, 16) - 2);
  assertAnswerMatches(LR_06, 9, String(13 + 16 - 5 - 2));
  assertAnswerMatches(LR_06, 10, String(8 + 14 + 3));
  assertAnswerMatches(LR_06, 11, String(19 + 13 - 1));
  assertAnswerMatches(LR_06, 12, ord(17 + (23 - 14)));
  const q13_l = 8;
  const q13_r_as_l = 37 - 12 + 1;
  assert.equal((q13_l + q13_r_as_l) % 2, 0);
  assertAnswerMatches(LR_06, 13, ord((q13_l + q13_r_as_l) / 2));
  const q14_06 = solveOrderChains(["P", "Q", "R", "S", "T"], [["P", "Q"], ["R", "S"], ["Q", "R"], ["T", "P"]]);
  assert.equal(q14_06.length, 1);
  assertAnswerMatches(LR_06, 14, q14_06[0][0]);
  assert.ok(15 > Math.min(16, 14) - 2); // overlap impossible!
  assertAnswerMatches(LR_06, 15, String(16 + 14 + 15));
  const q16_boys = 60 / 3;
  const q16_boysAhead = (17 - 1) - 9;
  assertAnswerMatches(LR_06, 16, String(q16_boys - q16_boysAhead - 1));
  const q17_T = 15 + 22 - 1;
  assert.equal(q17_T, 36);
  assertAnswerMatches(LR_06, 17, String(22 - 15 - 1));
  assertAnswerMatches(LR_06, 18, ord(41 - (19 - 5) + 1));
  const q19_06 = solveOrderChains(["P", "Q", "R", "S", "T", "U"], [["P", "Q"], ["S", "T"], ["U", "P"], ["T", "U"], ["Q", "R"]]);
  assert.equal(q19_06.length, 1);
  assertAnswerMatches(LR_06, 19, String(q19_06[0].indexOf("P")));
  const q20_T = 12 + 20 - 1;
  const q20_Ynew = 20 + (12 - 18);
  assert.equal(q20_Ynew, q20_T - 18 + 1);
  assertAnswerMatches(LR_06, 20, `${q20_T}, ${ord(q20_Ynew)}`);

  // -------------------------------------------------------------------------
  // 3) Verify LR_07: Analogy and Classification (examples + numeric/letter/semantic MCQs)
  // -------------------------------------------------------------------------
  const isPrime = (n) => {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
    return true;
  };
  assert.equal(shiftWord("MAP", [2, 2, 1]), "OCQ");
  assert.equal(shiftWord("SUN", [2, 2, 1]), "UWO");
  assert.equal(6 ** 2 + 6, 42);
  assert.equal(9 ** 2 + 9, 90);
  assert.equal(4 ** 3 + 4, 68);
  assert.equal(6 ** 3 + 6, 222);
  for (const pair of ["AZ", "CX", "EV", "GT", "IR", "KP"]) {
    assert.equal(alphaPos(pair[0]) + alphaPos(pair[1]), 27);
  }
  assert.notEqual(alphaPos("M") + alphaPos("W"), 27);

  assertAnswerMatches(LR_07, 1, "DESCEND");
  assertAnswerMatches(LR_07, 2, "SCULPTOR");
  assertAnswerMatches(LR_07, 3, "OBSERVATORY");
  assertAnswerMatches(LR_07, 4, "CANBERRA");
  assertAnswerMatches(LR_07, 5, "Brass");
  assert.equal(7 ** 2, 49);
  assertAnswerMatches(LR_07, 6, String(11 ** 2));
  assertAnswerMatches(LR_07, 7, "BAHT");
  assertAnswerMatches(LR_07, 8, "LADDER");
  assertAnswerMatches(LR_07, 9, "FLAME");
  assert.equal(5 ** 2 + 5, 30);
  assertAnswerMatches(LR_07, 10, String(8 ** 2 + 8));
  assert.equal(shiftWord("CAT", [1, 2, 3]), "DCW");
  assertAnswerMatches(LR_07, 11, shiftWord("DOG", [1, 2, 3]));
  assert.equal(reverseWord("ACE"), "ZXV");
  assertAnswerMatches(LR_07, 12, reverseWord("BAD"));
  assert.deepEqual([29, 37, 43, 51].filter((n) => !isPrime(n)), [51]);
  assertAnswerMatches(LR_07, 13, "51");
  const gapsOf = (w) => [alphaPos(w[1]) - alphaPos(w[0]), alphaPos(w[2]) - alphaPos(w[1])];
  assert.deepEqual(gapsOf("FHJ"), [2, 2]);
  assert.deepEqual(gapsOf("JLN"), [2, 2]);
  assert.deepEqual(gapsOf("PRT"), [2, 2]);
  assert.deepEqual(gapsOf("BDG"), [2, 3]);
  assertAnswerMatches(LR_07, 14, "BDG");
  assert.equal(3 ** 3 - 3, 24);
  assertAnswerMatches(LR_07, 15, String(5 ** 3 - 5));
  assert.equal(digitSum(23) ** 2, 25);
  assertAnswerMatches(LR_07, 16, String(digitSum(42) ** 2));
  assert.equal(shiftWord("LAMP", [2, -1, 2, -1]), "NZOO");
  assertAnswerMatches(LR_07, 17, shiftWord("NOTE", [2, -1, 2, -1]));
  assert.deepEqual([2, 3, 4, 5].map((n) => n ** 3 + 1), [9, 28, 65, 126]);
  assertAnswerMatches(LR_07, 18, "127");
  assert.deepEqual([[4, 18], [6, 38], [7, 51], [9, 80]].filter(([a, b]) => b !== a ** 2 + 2), [[9, 80]]);
  assertAnswerMatches(LR_07, 19, "(9, 80)");
  assert.deepEqual(["BY", "DW", "FU", "HR"].filter((p) => alphaPos(p[0]) + alphaPos(p[1]) !== 27), ["HR"]);
  assertAnswerMatches(LR_07, 20, "HR");

  // -------------------------------------------------------------------------
  // 4) Verify LR_08: Syllogisms (exhaustive finite-set Venn-region proofs!)
  // -------------------------------------------------------------------------
  const verdictText = {
    OnlyI: "Only I follows",
    OnlyII: "Only II follows",
    Both: "Both I and II follow",
    Either: "Either I or II follows",
    Neither: "Neither I nor II follows",
  };
  const checkSylQ = (qNum, terms, stmts, c1, c2, expected) => {
    const got = checkSyllogismVerdict(terms, stmts, c1, c2);
    assert.equal(got, expected, `LR_08 Q${qNum}: solver returned ${got}, expected ${expected}`);
    assertAnswerMatches(LR_08, qNum, verdictText[expected]);
  };
  // Worked examples
  assert.equal(checkSyllogismVerdict(["D", "M", "W"], [{ kind: "all", a: "D", b: "M" }, { kind: "all", a: "M", b: "W" }], { kind: "all", a: "D", b: "W" }, { kind: "all", a: "W", b: "D" }), "OnlyI");
  assert.equal(checkSyllogismVerdict(["L", "B", "W"], [{ kind: "some", a: "L", b: "B" }, { kind: "no", a: "B", b: "W" }], { kind: "someNot", a: "L", b: "W" }, { kind: "some", a: "W", b: "L" }), "OnlyI");
  assert.equal(checkSyllogismVerdict(["K", "L", "D"], [{ kind: "all", a: "K", b: "L" }, { kind: "some", a: "L", b: "D" }], { kind: "some", a: "K", b: "D" }, { kind: "all", a: "D", b: "K", possible: true }), "OnlyII");
  assert.equal(checkSyllogismVerdict(["S", "M", "P"], [{ kind: "some", a: "S", b: "M" }, { kind: "some", a: "M", b: "P" }], { kind: "some", a: "S", b: "P" }, { kind: "no", a: "S", b: "P" }), "Either");
  assert.equal(checkSyllogismVerdict(["D", "S", "A"], [{ kind: "only", a: "D", b: "S" }, { kind: "some", a: "D", b: "A" }], { kind: "no", a: "S", b: "A" }, { kind: "some", a: "A", b: "S", possible: true }), "OnlyI");
  assert.equal(checkSyllogismVerdict(["R", "D", "P"], [{ kind: "onlyAFew", a: "R", b: "D" }, { kind: "no", a: "D", b: "P" }], { kind: "all", a: "R", b: "D", possible: true }, { kind: "all", a: "D", b: "R", possible: true }), "OnlyII");

  // All 22 MCQs
  checkSylQ(1, ["P", "B", "G"], [{ kind: "all", a: "P", b: "B" }, { kind: "all", a: "B", b: "G" }], { kind: "all", a: "P", b: "G" }, { kind: "some", a: "G", b: "P" }, "Both");
  checkSylQ(2, ["C", "D", "B"], [{ kind: "some", a: "C", b: "D" }, { kind: "all", a: "D", b: "B" }], { kind: "some", a: "C", b: "B" }, { kind: "all", a: "C", b: "B" }, "OnlyI");
  checkSylQ(3, ["T", "C", "D"], [{ kind: "some", a: "T", b: "C" }, { kind: "some", a: "C", b: "D" }], { kind: "some", a: "T", b: "D" }, { kind: "all", a: "T", b: "D" }, "Neither");
  checkSylQ(4, ["A", "F", "S"], [{ kind: "all", a: "A", b: "F" }, { kind: "no", a: "F", b: "S" }], { kind: "some", a: "S", b: "A" }, { kind: "no", a: "A", b: "S" }, "OnlyII");
  checkSylQ(5, ["R", "F", "L"], [{ kind: "all", a: "R", b: "F" }, { kind: "all", a: "L", b: "F" }], { kind: "some", a: "R", b: "L" }, { kind: "all", a: "R", b: "L" }, "Neither");
  checkSylQ(6, ["C", "B", "Y"], [{ kind: "no", a: "C", b: "B" }, { kind: "all", a: "B", b: "Y" }], { kind: "some", a: "Y", b: "B" }, { kind: "someNot", a: "Y", b: "C" }, "Both");
  checkSylQ(7, ["C", "P", "B"], [{ kind: "some", a: "C", b: "P" }, { kind: "no", a: "P", b: "B" }], { kind: "someNot", a: "C", b: "B" }, { kind: "some", a: "B", b: "C" }, "OnlyI");
  checkSylQ(8, ["D", "E", "P"], [{ kind: "all", a: "D", b: "E" }, { kind: "no", a: "E", b: "P" }], { kind: "some", a: "D", b: "P" }, { kind: "no", a: "P", b: "D" }, "OnlyII");
  checkSylQ(9, ["S", "M", "P"], [{ kind: "some", a: "S", b: "M" }, { kind: "some", a: "M", b: "P" }], { kind: "some", a: "S", b: "P" }, { kind: "no", a: "S", b: "P" }, "Either");
  checkSylQ(10, ["K", "L", "D"], [{ kind: "all", a: "K", b: "L" }, { kind: "some", a: "L", b: "D" }], { kind: "all", a: "D", b: "K", possible: true }, { kind: "no", a: "K", b: "D" }, "OnlyI");
  checkSylQ(11, ["M", "F", "S"], [{ kind: "all", a: "M", b: "F" }, { kind: "some", a: "F", b: "S" }], { kind: "all", a: "F", b: "M" }, { kind: "no", a: "M", b: "S" }, "Neither");
  checkSylQ(12, ["B", "N", "C"], [{ kind: "some", a: "B", b: "N" }, { kind: "some", a: "N", b: "C" }], { kind: "all", a: "B", b: "C" }, { kind: "someNot", a: "B", b: "C" }, "Either");
  checkSylQ(13, ["A", "B", "C", "D"], [{ kind: "all", a: "A", b: "B" }, { kind: "some", a: "B", b: "C" }, { kind: "no", a: "C", b: "D" }], { kind: "some", a: "A", b: "D" }, { kind: "someNot", a: "B", b: "D" }, "OnlyII");
  checkSylQ(14, ["T", "B", "S"], [{ kind: "some", a: "T", b: "B" }, { kind: "some", a: "B", b: "S" }], { kind: "all", a: "T", b: "S" }, { kind: "no", a: "T", b: "S" }, "Neither");
  checkSylQ(15, ["M", "S", "C"], [{ kind: "onlyAFew", a: "M", b: "S" }, { kind: "all", a: "S", b: "C" }], { kind: "some", a: "M", b: "C" }, { kind: "all", a: "M", b: "S", possible: true }, "OnlyI");
  checkSylQ(16, ["R", "D", "P"], [{ kind: "onlyAFew", a: "R", b: "D" }, { kind: "no", a: "D", b: "P" }], { kind: "all", a: "R", b: "D", possible: true }, { kind: "all", a: "D", b: "R", possible: true }, "OnlyII");
  checkSylQ(17, ["T", "M", "A"], [{ kind: "only", a: "T", b: "M" }, { kind: "some", a: "T", b: "A" }], { kind: "no", a: "M", b: "A" }, { kind: "all", a: "M", b: "T" }, "Both");
  checkSylQ(18, ["E", "C", "D"], [{ kind: "only", a: "E", b: "C" }, { kind: "some", a: "E", b: "D" }], { kind: "some", a: "C", b: "D", possible: true }, { kind: "someNot", a: "D", b: "C" }, "OnlyII");
  checkSylQ(19, ["H", "V", "D"], [{ kind: "some", a: "H", b: "V" }, { kind: "no", a: "V", b: "D" }], { kind: "some", a: "H", b: "D" }, { kind: "no", a: "D", b: "H" }, "Either");
  checkSylQ(20, ["F", "O", "V", "L"], [{ kind: "all", a: "F", b: "O" }, { kind: "no", a: "O", b: "V" }, { kind: "some", a: "V", b: "L" }], { kind: "someNot", a: "L", b: "F" }, { kind: "some", a: "F", b: "L" }, "OnlyI");
  checkSylQ(21, ["P", "I", "L"], [{ kind: "all", a: "P", b: "I" }, { kind: "all", a: "I", b: "L" }], { kind: "all", a: "P", b: "L", possible: true }, { kind: "someNot", a: "L", b: "P" }, "Neither");
  checkSylQ(22, ["C", "D", "H", "L"], [{ kind: "onlyAFew", a: "C", b: "D" }, { kind: "all", a: "D", b: "H" }, { kind: "no", a: "H", b: "L" }], { kind: "someNot", a: "C", b: "L" }, { kind: "no", a: "D", b: "L" }, "Both");

  // -------------------------------------------------------------------------
  // 5) Verify LR_09: Linear Seating (exhaustive unique permutation proofs!)
  // -------------------------------------------------------------------------
  // Worked examples
  const lEx1 = solveUniqueLinear(["A", "B", "C", "D", "E"], (r) => r.indexOf("A") === 1 && r.indexOf("B") === 4 && lRight(r, "A", 1, "N") === "E" && r.indexOf("D") === 3);
  assert.deepEqual(lEx1, ["C", "A", "E", "D", "B"]);
  const lEx2 = solveUniqueLinear(["P", "Q", "R", "S", "T"], (r) => r.indexOf("P") === 2 && lRight(r, "P", 1, "S") === "R" && lLeft(r, "P", 1, "S") === "S" && r.indexOf("Q") > r.indexOf("S"));
  assert.deepEqual(lEx2, ["T", "R", "P", "S", "Q"]);
  const lEx3 = solveUniqueLinear(["A", "B", "C", "D", "E", "F"], (r) => r.indexOf("A") === 3 && lLeft(r, "A", 2, "N") === "B" && lRight(r, "A", 1, "N") === "C" && r.indexOf("F") > r.indexOf("B") && r.indexOf("F") < r.indexOf("A") && lLeft(r, "F", 2, "N") === "D");
  assert.deepEqual(lEx3, ["D", "B", "F", "A", "C", "E"]);
  const lEx4 = solveUniqueParallel(["P", "Q", "R"], ["A", "B", "C"], (t, b) => t.indexOf("P") === 1 && b[1] === "C" && lRight(t, "P", 1, "S") === "Q" && b[t.indexOf("R")] === "A" && lLeft(b, "C", 1, "N") === "B");
  assert.deepEqual(lEx4, { top: ["Q", "P", "R"], bot: ["B", "C", "A"] });
  const ex5Dir = { P: "S", Q: "S", R: "N", S: "N", T: "N" };
  const lEx5 = solveUniqueLinear(["P", "Q", "R", "S", "T"], (r) => r.indexOf("T") === 2 && lLeft(r, "T", 1, ex5Dir.T) === "P" && lRight(r, "P", 1, ex5Dir.P) === "R" && lRight(r, "T", 1, ex5Dir.T) === "Q" && lLeft(r, "Q", 1, ex5Dir.Q) === "S");
  assert.deepEqual(lEx5, ["R", "P", "T", "Q", "S"]);
  const lEx6 = solveUniqueParallel(["P", "Q", "R", "S"], ["A", "B", "C", "D"], (t, b) => (t[0] === "R" || t[3] === "R") && lRight(t, "S", 2, "S") === "R" && Math.abs(t.indexOf("P") - t.indexOf("R")) === 1 && b[t.indexOf("P")] === "B" && lRight(b, "D", 2, "N") === "A" && b[t.indexOf("Q")] === "C");
  assert.deepEqual(lEx6, { top: ["R", "P", "S", "Q"], bot: ["D", "B", "A", "C"] });

  // MCQ Sets 1..6 (all 20 MCQs)
  const lS1 = solveUniqueLinear(["A", "B", "C", "D", "E"], (r) => r.indexOf("A") === 2 && lRight(r, "A", 2, "N") === "C" && lLeft(r, "A", 1, "N") === "D" && lLeft(r, "D", 1, "N") === "B");
  assert.deepEqual(lS1, ["B", "D", "A", "E", "C"]);
  assertAnswerMatches(LR_09, 1, lS1[0]);
  assertAnswerMatches(LR_09, 2, lRight(lS1, "A", 1, "N"));
  assertAnswerMatches(LR_09, 3, String(lBetweenCount(lS1, "B", "E")));

  const lS2 = solveUniqueLinear(["P", "Q", "R", "S", "T"], (r) => r.indexOf("T") === 2 && lRight(r, "T", 1, "S") === "Q" && lLeft(r, "T", 2, "S") === "P" && r.indexOf("R") > r.indexOf("T") && r.indexOf("R") < r.indexOf("P"));
  assert.deepEqual(lS2, ["S", "Q", "T", "R", "P"]);
  assertAnswerMatches(LR_09, 4, lS2[0]); // South extreme RIGHT end = index 0
  assertAnswerMatches(LR_09, 5, lLeft(lS2, "Q", 1, "S"));
  assertAnswerMatches(LR_09, 6, lRight(lS2, "R", 2, "S"));

  const lS3 = solveUniqueLinear(["A", "B", "C", "D", "E", "F"], (r) => r.indexOf("A") === 3 && lLeft(r, "A", 2, "N") === "B" && lRight(r, "A", 2, "N") === "F" && Math.abs(r.indexOf("F") - r.indexOf("C")) === 1 && lLeft(r, "B", 1, "N") === "E");
  assert.deepEqual(lS3, ["E", "B", "D", "A", "C", "F"]);
  assertAnswerMatches(LR_09, 7, lS3[2]);
  assertAnswerMatches(LR_09, 8, `${lS3[0]} and ${lS3[5]}`);
  assertAnswerMatches(LR_09, 9, lRight(lS3, "D", 2, "N"));

  const lS4 = solveUniqueParallel(["P", "Q", "R"], ["A", "B", "C"], (t, b) => t.indexOf("Q") === 2 && b[2] === "A" && lRight(t, "Q", 1, "S") === "P" && b[t.indexOf("R")] === "B" && lLeft(b, "A", 1, "N") === "C");
  assert.deepEqual(lS4, { top: ["R", "P", "Q"], bot: ["B", "C", "A"] });
  assertAnswerMatches(LR_09, 10, lS4.bot[lS4.top.indexOf("P")]);
  assertAnswerMatches(LR_09, 11, `${lS4.top[0]} and ${lS4.bot[0]}`);
  assertAnswerMatches(LR_09, 12, lS4.top[2]);
  assertAnswerMatches(LR_09, 13, lLeft(lS4.top, "P", 1, "S"));

  const s5Dir = { J: "N", L: "N", N: "N", K: "S", M: "S", O: "S" };
  const lS5 = solveUniqueLinear(["J", "K", "L", "M", "N", "O"], (r) => r.indexOf("L") === 0 && r.indexOf("N") === 5 && lRight(r, "L", 1, s5Dir.L) === "K" && lLeft(r, "K", 2, s5Dir.K) === "M" && lLeft(r, "M", 1, s5Dir.M) === "J");
  assert.deepEqual(lS5, ["L", "K", "O", "M", "J", "N"]);
  assertAnswerMatches(LR_09, 14, lRight(lS5, "O", 1, s5Dir.O));
  assertAnswerMatches(LR_09, 15, String(lBetweenCount(lS5, "K", "J")));
  assertAnswerMatches(LR_09, 16, lLeft(lS5, "N", 2, s5Dir.N));

  const lS6 = solveUniqueParallel(["P", "Q", "R", "S"], ["A", "B", "C", "D"], (t, b) => b[t.indexOf("P")] === "D" && lLeft(t, "S", 2, "S") === "P" && lLeft(t, "P", 1, "S") === "R" && lLeft(b, "B", 2, "N") === "A");
  assert.deepEqual(lS6, { top: ["S", "Q", "P", "R"], bot: ["C", "A", "D", "B"] });
  assertAnswerMatches(LR_09, 17, lS6.bot[lS6.top.indexOf("Q")]);
  assertAnswerMatches(LR_09, 18, lS6.top[3]);
  assertAnswerMatches(LR_09, 19, lLeft(lS6.bot, "D", 2, "N"));
  assertAnswerMatches(LR_09, 20, `${lS6.top[0]} and ${lS6.bot[0]}`);

  // -------------------------------------------------------------------------
  // 6) Verify LR_10: Circular Seating (exhaustive unique permutation proofs!)
  // -------------------------------------------------------------------------
  // Worked examples
  const cEx1 = solveUniqueCircular(["A", "B", "C", "D", "E", "F"], "A", (c) => cRight(c, "A", 1, "in") === "B" && cOpp(c, "A") === "D" && cRight(c, "D", 1, "in") === "C" && cLeft(c, "A", 1, "in") === "E");
  assert.deepEqual(cEx1, ["A", "E", "C", "D", "F", "B"]);
  assert.equal(cOpp(cEx1, "E"), "F");

  const cEx2 = solveUniqueCircular(["P", "Q", "R", "S", "T", "U"], "P", (c) => cRight(c, "P", 1, "out") === "R" && cLeft(c, "P", 1, "out") === "Q" && cOpp(c, "P") === "S" && cRight(c, "R", 1, "out") === "T");
  assert.deepEqual(cEx2, ["P", "R", "T", "S", "U", "Q"]);
  assert.equal(cRight(cEx2, "S", 1, "out"), "U");

  const cEx3 = solveUniqueCircular(["A", "B", "C", "D", "E", "F", "G", "H"], "A", (c) => cOpp(c, "A") === "E" && cLeft(c, "A", 2, "in") === "C" && cRight(c, "A", 1, "in") === "B" && cOpp(c, "C") === "G" && cRight(c, "G", 1, "in") === "D" && cAdj(c, "F", "A") && cAdj(c, "F", "C"));
  assert.deepEqual(cEx3, ["A", "F", "C", "H", "E", "D", "G", "B"]);
  assert.equal(cOpp(cEx3, "B"), "H");

  const ex4Dir = { A: "in", C: "in", E: "in", B: "out", D: "out", F: "out" };
  const cEx4 = solveUniqueCircular(["A", "B", "C", "D", "E", "F"], "A", (c) => cOpp(c, "A") === "F" && cLeft(c, "A", 1, ex4Dir.A) === "D" && cRight(c, "D", 1, ex4Dir.D) === "C" && cRight(c, "A", 1, ex4Dir.A) === "B");
  assert.deepEqual(cEx4, ["A", "D", "C", "F", "E", "B"]);
  assert.equal(cLeft(cEx4, "E", 1, ex4Dir.E), "B");

  const cEx5 = solveUniqueCircular(["P", "Q", "R", "S", "T"], "P", (c) => cLeft(c, "P", 1, "in") === "R" && cLeft(c, "R", 2, "in") === "S" && !cAdj(c, "T", "P"));
  assert.deepEqual(cEx5, ["P", "R", "T", "S", "Q"]);
  assert.equal(cRight(cEx5, "P", 1, "in"), "Q");

  const sqDir = (i) => (i % 2 === 0 ? "in" : "out");
  const cEx6 = solveUniqueCircular(["A", "B", "C", "D", "E", "F", "G", "H"], "A", (c) => cOpp(c, "A") === "B" && cLeft(c, "A", 2, sqDir) === "C" && cOpp(c, "C") === "D" && cLeft(c, "A", 1, sqDir) === "E" && cLeft(c, "B", 1, sqDir) === "G" && cRight(c, "B", 1, sqDir) === "F", 0);
  assert.deepEqual(cEx6, ["A", "E", "C", "F", "B", "G", "D", "H"]);
  assert.equal(cOpp(cEx6, "E"), "G");

  // MCQ Sets 1..6 (all 20 MCQs)
  const cS1 = solveUniqueCircular(["A", "B", "C", "D", "E", "F"], "A", (c) => cOpp(c, "A") === "B" && cLeft(c, "A", 1, "in") === "D" && cRight(c, "A", 1, "in") === "C" && cLeft(c, "B", 1, "in") === "E" && cAdj(c, "F", "D") && cAdj(c, "F", "B"));
  assert.deepEqual(cS1, ["A", "D", "F", "B", "E", "C"]);
  assertAnswerMatches(LR_10, 1, cRight(cS1, "B", 1, "in"));
  assertAnswerMatches(LR_10, 2, cOpp(cS1, "D"));
  assertAnswerMatches(LR_10, 3, cLeft(cS1, "C", 2, "in"));

  const cS2 = solveUniqueCircular(["P", "Q", "R", "S", "T", "U"], "P", (c) => cOpp(c, "P") === "T" && cLeft(c, "P", 1, "out") === "R" && cRight(c, "P", 1, "out") === "S" && cRight(c, "S", 1, "out") === "Q" && cAdj(c, "U", "T") && cAdj(c, "U", "R"));
  assert.deepEqual(cS2, ["P", "S", "Q", "T", "U", "R"]);
  assertAnswerMatches(LR_10, 4, cRight(cS2, "T", 1, "out"));
  assertAnswerMatches(LR_10, 5, cLeft(cS2, "P", 2, "out"));
  assertAnswerMatches(LR_10, 6, cOpp(cS2, "Q"));

  const cS3 = solveUniqueCircular(["A", "B", "C", "D", "E", "F", "G", "H"], "A", (c) => cOpp(c, "A") === "D" && cRight(c, "A", 1, "in") === "C" && cLeft(c, "A", 2, "in") === "G" && cOpp(c, "G") === "H" && cLeft(c, "A", 3, "in") === "B" && cAdj(c, "E", "A") && cAdj(c, "E", "G"));
  assert.deepEqual(cS3, ["A", "E", "G", "B", "D", "F", "H", "C"]);
  assertAnswerMatches(LR_10, 7, cOpp(cS3, "E"));
  assertAnswerMatches(LR_10, 8, cRight(cS3, "D", 2, "in"));
  assertAnswerMatches(LR_10, 9, cLeft(cS3, "F", 1, "in"));
  assertAnswerMatches(LR_10, 10, String(cS3.indexOf("B") - cS3.indexOf("A") - 1));

  const s4Dir = { A: "in", C: "in", E: "in", B: "out", D: "out", F: "out" };
  const cS4 = solveUniqueCircular(["A", "B", "C", "D", "E", "F"], "A", (c) => cOpp(c, "A") === "D" && cLeft(c, "A", 1, s4Dir.A) === "B" && cRight(c, "A", 1, s4Dir.A) === "F" && cRight(c, "B", 1, s4Dir.B) === "E");
  assert.deepEqual(cS4, ["A", "B", "E", "D", "C", "F"]);
  assertAnswerMatches(LR_10, 11, cLeft(cS4, "D", 1, s4Dir.D));
  assertAnswerMatches(LR_10, 12, cRight(cS4, "F", 2, s4Dir.F));
  assertAnswerMatches(LR_10, 13, cOpp(cS4, "B"));

  const cS5 = solveUniqueCircular(["P", "Q", "R", "S", "T"], "P", (c) => cRight(c, "P", 1, "in") === "R" && cRight(c, "P", 2, "in") === "Q" && !cAdj(c, "Q", "P") && cRight(c, "Q", 2, "in") === "S");
  assert.deepEqual(cS5, ["P", "S", "T", "Q", "R"]);
  assertAnswerMatches(LR_10, 14, cLeft(cS5, "R", 2, "in"));
  assertAnswerMatches(LR_10, 15, cS5[(cS5.indexOf("S") + 1) % 5]);
  assertAnswerMatches(LR_10, 16, cS5[1]);

  const cS6 = solveUniqueCircular(["A", "B", "C", "D", "P", "Q", "R", "S"], "A", (c) => cOpp(c, "A") === "B" && cLeft(c, "A", 2, sqDir) === "D" && cOpp(c, "D") === "C" && cRight(c, "A", 1, sqDir) === "P" && cOpp(c, "P") === "R" && cLeft(c, "A", 1, sqDir) === "Q" && cRight(c, "C", 1, sqDir) === "S" && ["A", "B", "C", "D"].every((x) => c.indexOf(x) % 2 === 0), 0);
  assert.deepEqual(cS6, ["A", "Q", "D", "R", "B", "S", "C", "P"]);
  assertAnswerMatches(LR_10, 17, cRight(cS6, "Q", 1, sqDir));
  assertAnswerMatches(LR_10, 18, cOpp(cS6, "Q"));
  assertAnswerMatches(LR_10, 19, cLeft(cS6, "B", 2, sqDir));
  assertAnswerMatches(LR_10, 20, cLeft(cS6, "R", 1, sqDir));
}
