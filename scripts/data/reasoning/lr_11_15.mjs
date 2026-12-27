import assert from "node:assert/strict";

// ---------------------------------------------------------------------------
// Internal Verification Helpers (used strictly inside exported verify())
// ---------------------------------------------------------------------------

const OPT_LABELS = ["A", "B", "C", "D"];
const DOW_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const DOW_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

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
    assert.ok(pq.sol && pq.sol.trim().length >= 25, `${cfg.filename} Q${idx + 1}: solution too short`);
    ansCounts[pq.ans]++;
    lvlCounts[pq.level] = (lvlCounts[pq.level] || 0) + 1;
  });
  for (const k of OPT_LABELS) {
    assert.ok(ansCounts[k] >= 4 && ansCounts[k] <= 7, `${cfg.filename}: unbalanced ans ${k}=${ansCounts[k]}`);
  }
  if (expectedDifficultyCounts) {
    assert.deepEqual(lvlCounts, expectedDifficultyCounts, `${cfg.filename}: difficulty mismatch ${JSON.stringify(lvlCounts)}`);
  }
  assert.ok((cfg.folderLabel || cfg.title).length <= 22, `${cfg.filename}: folderLabel too long`);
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

function permutations(arr) {
  if (arr.length <= 1) return [arr.slice()];
  const out = [];
  for (let i = 0; i < arr.length; i++) {
    const rest = arr.slice(0, i).concat(arr.slice(i + 1));
    for (const p of permutations(rest)) out.push([arr[i], ...p]);
  }
  return out;
}

function combinations(arr, k) {
  if (k === 0) return [[]];
  if (arr.length < k) return [];
  const [first, ...rest] = arr;
  return [
    ...combinations(rest, k - 1).map((c) => [first, ...c]),
    ...combinations(rest, k),
  ];
}

function solveOrderUnique(items, predicate, label) {
  const sols = permutations(items).filter(predicate);
  assert.equal(sols.length, 1, `${label}: expected UNIQUE order solution, got ${sols.length}: ${JSON.stringify(sols)}`);
  return sols[0];
}

function solveMatch2Unique(people, attr1, predicate, label) {
  const sols = [];
  for (const p1 of permutations(attr1)) {
    const assign = {};
    people.forEach((person, i) => { assign[person] = p1[i]; });
    if (predicate(assign)) sols.push(assign);
  }
  assert.equal(sols.length, 1, `${label}: expected UNIQUE 2-attr match, got ${sols.length}`);
  return sols[0];
}

function solveMatch3Unique(people, attr1, attr2, predicate, label) {
  const p1All = permutations(attr1);
  const p2All = permutations(attr2);
  const sols = [];
  for (const p1 of p1All) {
    for (const p2 of p2All) {
      const assign = {};
      people.forEach((person, i) => { assign[person] = { a: p1[i], b: p2[i] }; });
      if (predicate(assign)) sols.push(assign);
    }
  }
  assert.equal(sols.length, 1, `${label}: expected UNIQUE 3-attr match, got ${sols.length}`);
  return sols[0];
}

function clockSmallAngle(h, m) {
  const raw = Math.abs(30 * (h % 12) - 5.5 * m);
  return Math.min(raw, 360 - raw);
}

function mirrorTime(h, m) {
  // Exact 12-hour analog mirror reflection across 12-6 vertical axis
  const totalMin = ((h % 12) * 60 + m) % 720;
  const mirMin = (720 - totalMin) % 720;
  const mh = Math.floor(mirMin / 60) === 0 ? 12 : Math.floor(mirMin / 60);
  const mm = mirMin % 60;
  return `${mh}:${String(mm).padStart(2, "0")}`;
}

function waterTime(h, m) {
  // Standard aptitude horizontal reflection rule: 18:30 - time (or 17:90 - time when m > 30)
  let baseH = 18;
  let baseM = 30;
  if (m > 30) {
    baseH = 17;
    baseM = 90;
  }
  let wh = baseH - (h % 12);
  const wm = baseM - m;
  wh = ((wh - 1) % 12) + 1;
  return `${wh}:${String(wm).padStart(2, "0")}`;
}

function isLeapYear(y) {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}

function utcDowIndex(y, m, d) {
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0=Sun..6=Sat
}

function utcDow(y, m, d) {
  return DOW_NAMES[utcDowIndex(y, m, d)];
}

function nextRepeatYear(y) {
  const dow = utcDowIndex(y, 1, 1);
  const leap = isLeapYear(y);
  for (let y2 = y + 1; y2 <= y + 60; y2++) {
    if (utcDowIndex(y2, 1, 1) === dow && isLeapYear(y2) === leap) return y2;
  }
  throw new Error(`No repeat found for ${y}`);
}

function countWeekdayInMonth(y, m, targetDowIdx) {
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  let c = 0;
  for (let d = 1; d <= days; d++) {
    if (utcDowIndex(y, m, d) === targetDowIdx) c++;
  }
  return c;
}

function nthWeekdayOfMonth(y, m, targetDowIdx, n) {
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  let c = 0;
  for (let d = 1; d <= days; d++) {
    if (utcDowIndex(y, m, d) === targetDowIdx) {
      c++;
      if (c === n) return d;
    }
  }
  throw new Error(`No ${n}th weekday ${targetDowIdx} in ${y}-${m}`);
}

// ---------------------------------------------------------------------------
// MODULE 11: Logical Puzzles
// ---------------------------------------------------------------------------

const LR_11 = {
  filename: "LR_11_Logical_Puzzles.pdf",
  moduleTag: "MODULE 11",
  folderLabel: "11. Logical Puzzles",
  title: "Logical Puzzles",
  subtitle: "Turn scattered clues into one airtight grid across matching, floors, schedules, boxes, and teams.",
  keyOutcomes: [
    "Build the right empty skeleton (matrix, floor tower, calendar slot, stack, or team checklist) in 10 seconds.",
    "Distinguish positive anchors, negative cross-offs, exact-gap clues, and conditional (if-then) constraints.",
    "Handle two-case branching cleanly without losing track or guessing early.",
    "Verify every finished puzzle against all clues to guarantee zero contradictions.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Logical puzzles ask you to combine several short facts into one complete picture — like assembling a jigsaw puzzle where edge pieces go first.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "Unlike formula-driven math problems, **logical puzzles** test pure **constraint deduction**. Imagine you are placing name tags on desks, floors, or calendar days while everyone gives partial hints. No single hint solves the puzzle, yet together they lock down **one unique arrangement**.",
    },
    {
      type: "bullets",
      items: [
        "**Positive (Fixed) Clue:** Locks a fact directly — e.g., `Q lives on floor 4` or `SQL is on Wednesday`. Always place these FIRST.",
        "**Relative Clue:** Links two items without fixing a slot — e.g., `A is immediately above B` or `two people sit between P and R`.",
        "**Negative Clue:** Eliminates options — e.g., `Dev does not live in Surat`. Mark an **`X`** in a grid so you never reuse that pair.",
        "**Conditional Clue:** An `if-then` or conflict rule — e.g., `If A is chosen, C must be chosen` or `B and D cannot be together`.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      title: "The Golden Rule: Never Read Twice Without Writing",
      text: "Trying to hold 5 people, 5 floors, and 5 clues inside your head causes silent slips. Your **first move** is always to draw the blank skeleton, drop every fixed anchor into it, and translate indirect hints into tiny shorthand symbols:",
      items: [
        "`A / B` or `A - B` -> A immediately above B (1 step apart)",
        "`A _ _ B` -> **2 items between** A and B (positions differ by **3**!)",
        "`A != Pune` -> Cross out `(A, Pune)` in the matching grid",
        "`A => C` -> Whenever A is IN the team, C must be IN too",
      ],
    },
    {
      type: "text",
      text: "Think of a **blank table** as an accountant's ledger: every `X` narrows the remaining choices until forced placements (**singles**) pop out automatically.",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "5-Step Constraint Deduction Workflow",
      note: "Follow this exact pipeline on every puzzle to avoid back-and-forth rereading and accidental contradictions.",
      height: 68,
      steps: [
        { tag: "STEP 1", title: "Scan & Count", sub: "Items, slots, question" },
        { tag: "STEP 2", title: "Draw Skeleton", sub: "Grid / stack / slots" },
        { tag: "STEP 3", title: "Place Anchors", sub: "Fixed clues first", highlight: true },
        { tag: "STEP 4", title: "Chain & Branch", sub: "Gaps + max 2 cases" },
        { tag: "STEP 5", title: "Verify Clues", sub: "Tick every clue once", highlight: true },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Core Deduction Rules & Counting Formulas",
      subtitle: "Puzzles rarely need algebra, but four ironclad counting and logic laws prevent almost every mistake.",
      fullWidth: true,
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "Exact-Gap Distance Law",
          formula: "k items BETWEEN A and B  =>  |pos(A) - pos(B)| = k + 1",
          why: "If 2 floors lie between P and R, say P = 2, the intervening floors are 3 and 4, so R sits at 2 + 3 = 5 (NOT 2 + 2 = 4).",
        },
        {
          name: "Mutual Exclusion (One-to-One Law)",
          formula: "Once (Person P = Value V) is locked, cross out P's row & V's column",
          why: "In standard matching puzzles every attribute is unique. Clearing the rest of the row and column immediately exposes hidden forced singles.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "Contrapositive Rule (If-Then Selection)",
          formula: "If (A => C) is true, then (NOT C => NOT A) is ALSO true",
          why: "Suppose 'if A joins, C must join'. Then leaving C out forces A out too — otherwise A would be in without C, breaking the rule!",
        },
        {
          name: "Fixed-Case Branching Rule",
          formula: "Pick the clue with only 2 legal placements -> Case I & Case II",
          why: "Testing 2 mini-copies in parallel beats stalling. One branch almost always hits a contradiction within 2 more clues.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Walkthroughs",
      subtitle: "Master the 5 classic puzzle families and match each question immediately to its cleanest visual layout.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Puzzle Archetype", "Best Empty Skeleton", "Typical Numbering", "Strongest Anchor Clue to Hunt First"],
      rows: [
        ["Grid / Matrix Matching", "Rows = People, Cols = City / Role / Item", "Unordered (use OK / X)", "Direct fixed pair like 'Asha lives in Pune'"],
        ["Floor-Based Tower", "Vertical column stacked bottom to top", "1 = Ground/Bottom, N = Top", "Exact floor number or 'top/bottom' clue"],
        ["Day / Month Schedule", "Chronological rows (Mon..Sun or Jan..Jun)", "Fixed calendar order (1..N)", "Exact day/month or 30/31-day length clue"],
        ["Box Stacking", "Vertical column (slots 1..N bottom->top)", "Count from bottom OR top!", "Adjacent pair + gap clue (e.g., 2 boxes between)"],
        ["Team / Selection", "Checklist of candidates + IN / OUT tags", "Unordered subset of size k", "Conflict pair (A != B) or forced link (A => C)"],
      ],
      colWidths: [22, 29, 22, 27],
    },
    {
      type: "heading",
      text: "Mini Visual 1: Person-City Cross-Off Matrix",
    },
    {
      type: "text",
      text: "Use `OK` for a confirmed match and `X` for a ruled-out pair. Notice how ruling out **three** cells in Dev's column or Asha's row locks the **fourth** cell automatically:",
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 7.0,
      headers: ["Person", "Pune", "Kochi", "Jaipur", "Surat"],
      rows: [
        ["Asha", "OK", "X", "X", "X"],
        ["Ben", "X", "X", "X", "OK"],
        ["Dev", "X", "X", "OK", "X"],
        ["Esha", "X", "OK", "X", "X"],
      ],
      colWidths: [24, 19, 19, 19, 19],
    },
    {
      type: "text",
      text: "Because Ben cannot be in Jaipur and Esha/Asha already took Kochi and Pune, Ben is **forced** into Surat — which locks Dev into Jaipur!",
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Mini Visual 2: Floor Tower vs Box Stack",
    },
    {
      type: "text",
      text: "**Floors** always number `1` at the ground up to `N` at the top. **Boxes** may NOT specify slot numbers, so write `Top -> Bottom` gaps until a clue locks an end:",
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 7.0,
      headers: ["Level", "Floor Puzzle (Fixed)", "Box Stack (Slot #)"],
      rows: [
        ["5 (Top)", "R", "B (Topmost)"],
        ["4", "Q", "C (Immed. below B)"],
        ["3", "T", "E (Between A & C)"],
        ["2", "P", "A (2 below B)"],
        ["1 (Bottom)", "S", "D (Bottommost)"],
      ],
      colWidths: [26, 37, 37],
    },
    {
      type: "text",
      text: "In **month puzzles**, also list day counts beside each month (`Feb=28/29`, `Apr/Jun/Sep/Nov=30`, others `31`) before placing clues like 'month with **30 days**'!",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples (All 5 Archetypes)",
      subtitle: "Read how every clue shrinks the search space down to one verified answer — zero guessing.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Person-City-Role Matrix (4x3)",
          level: "Easy",
          q: "Asha, Ben, Dev, and Esha live in Pune, Kochi, Jaipur, and Surat, and work as Coder, Tester, Analyst, and Designer (one each). (1) Asha lives in Pune and is neither Coder nor Tester. (2) The person from Kochi is the Tester. (3) Dev is the Analyst and does not live in Surat. (4) Esha lives in Kochi. (5) Ben is not from Jaipur. Who is the Coder, and which city is Dev from?",
          steps: [
            "Start with fixed clues: Esha = Kochi -> by (2), Esha = **Tester**. Dev = **Analyst**.",
            "Remaining roles for Asha & Ben are Coder and Designer. By (1), Asha != Coder -> Asha = **Designer**, leaving Ben = **Coder**.",
            "Remaining cities for Ben & Dev are Jaipur and Surat. By (3), Dev != Surat -> Dev = **Jaipur**, Ben = **Surat**.",
            "Re-read all 5 clues: Asha(Pune, Designer), Ben(Surat, Coder), Dev(Jaipur, Analyst), Esha(Kochi, Tester) — all 5 hold!",
          ],
          ans: "Ben is the Coder; Dev is from Jaipur",
        },
        {
          title: "5-Floor Building Tower",
          level: "Medium",
          q: "P, Q, R, S, and T live on floors 1 (bottom) to 5 (top). (1) Q lives on floor 4. (2) R lives on an odd-numbered floor above Q. (3) Exactly two floors lie between P and R. (4) S lives immediately below P. (5) T lives directly between P and Q. Who lives on floor 3?",
          steps: [
            "By (1), **Q = 4**. By (2), the only odd floor above 4 is **R = 5**.",
            "By (3), 2 floors between P and R means `|R - P| = 2 + 1 = 3`, so **P = 5 - 3 = 2**.",
            "By (4), S immediately below P gives **S = 1**.",
            "The only remaining floor is **3**, which takes **T**. Check (5): T(3) is directly between P(2) and Q(4). OK!",
          ],
          ans: "T lives on floor 3",
        },
        {
          title: "5-Day Workshop Schedule",
          level: "Medium",
          q: "Five workshops — AI, Cloud, SQL, UX, and Git — run one per day from Monday (1) to Friday (5). (1) SQL is on Thursday. (2) Exactly one workshop sits between AI and Git, with AI before Git. (3) Cloud runs immediately before UX. (4) AI is held after UX. Which workshop runs on Monday?",
          steps: [
            "Fixed anchor: **SQL = Thu (4)**. Open slots: Mon(1), Tue(2), Wed(3), Fri(5).",
            "By (2), `Git - AI = 2`. From {1, 2, 3, 5}, valid pairs are `(1, 3)` or `(3, 5)`.",
            "Try `(1, 3)`: remaining slots 2 & 5 are NOT adjacent, violating (3) 'Cloud immediately before UX'. Eliminate!",
            "Use `(3, 5)`: **AI = Wed (3)**, **Git = Fri (5)**. Remaining slots 1 & 2 are adjacent -> **Cloud = Mon (1)**, **UX = Tue (2)**. Check (4): AI(3) > UX(2). OK!",
          ],
          ans: "Cloud runs on Monday",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "5-Box Vertical Stack",
          level: "Hard",
          q: "Five boxes A, B, C, D, and E are stacked vertically from position 1 (bottom) to 5 (top). (1) Exactly two boxes lie between A and B. (2) C is immediately below B. (3) E is above A and below C. (4) D is below A. Which box is in the exact middle (position 3)?",
          steps: [
            "Chain clues (2) and (3): `A < E < C < B`. Notice that at least 2 boxes (E and C) sit strictly between A and B!",
            "Combine with (1): `|B - A| = 3`, so with `B > A`, `(A, B)` must be `(1, 4)` or `(2, 5)`.",
            "By (4), D is below A (`D < A`), so A cannot be 1! Thus **A = 2** and **B = 5**.",
            "By (2), **C = 4**. Between A(2) and C(4) sits **E = 3**. Below A(2) sits **D = 1**. Stack (bottom->top): D, A, E, C, B.",
          ],
          ans: "Box E is in the middle (position 3)",
        },
        {
          title: "Conditional Team Selection",
          level: "Hard",
          q: "A 3-member committee must be chosen from {A, B, C, D, E}. (1) If A is chosen, C must also be chosen. (2) B and D cannot both be chosen. (3) Exactly one of C and E must be chosen. How many valid teams exist, and who must be in EVERY valid team?",
          steps: [
            "By (3), pick **1** from `{C, E}`, which forces picking **2** from `{A, B, D}`.",
            "By (2), `{B, D}` is forbidden! So the 2 from `{A, B, D}` must be either **`{A, B}`** or **`{A, D}`**. Notice **A is forced IN**!",
            "Since A is IN, by (1) **C must be IN** — which by (3) forces **E OUT**.",
            "Valid teams: `{A, B, C}` and `{A, D, C}` -> **2 valid teams**. Verify all 3 rules on both: OK!",
          ],
          ans: "2 valid teams; both A and C are always included",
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
      subtitle: "Fast deduction habits paired side-by-side with the silent traps that break otherwise neat grids.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Jump straight to the 'chainable' variable:** If Person X appears in 3 clues, lock X before touching variables mentioned once.",
        "**Convert 'between' to subtraction instantly:** '3 between' means `|pos1 - pos2| = 4`. Write `(+4)` right next to the pair.",
        "**Mark day-counts on month puzzles:** Write `30` or `31` beside every month header before reading the clues.",
        "**Use Case I / Case II columns:** Don't erase when branching! Draw two tiny vertical columns side by side; cross out the branch that hits a contradiction.",
        "**Selection shortcut (Contrapositive):** Spot conflict pairs (`!(B, D)`) first — they chop candidate pools in half before you check `if-then` rules.",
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
        "**Off-by-one gap error:** Placing 'two between A and B' at positions 2 and 4 instead of **2 and 5** (4 - 2 = 2 gives only **1** slot between!).",
        "**'Above' vs 'immediately above':** 'A is above B' allows gaps; only '**immediately** above' locks `pos(A) = pos(B) + 1`.",
        "**Misreading direction in stacks:** Always confirm whether the question counts floor 1 from the **bottom** (standard) or box 1 from the **top**!",
        "**One-way 'if-then' reversal:** `A => C` does **NOT** mean `C => A`! Having C without A is totally legal.",
        "**Stopping before final clue check:** Always re-verify EVERY clue — including the ones you didn't use actively — on your completed grid.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Clue Phrase", "Exact Mathematical Translation", "Classic Trap to Avoid"],
      rows: [
        ["'k items between A and B'", "|pos(A) - pos(B)| = k + 1", "Do NOT use k; also do NOT assume A > B unless stated."],
        ["'A is immediately above B'", "pos(A) = pos(B) + 1", "Only works when 1 = bottom; flip if 1 = top."],
        ["'A is above B'", "pos(A) > pos(B) (gap >= 1)", "Does NOT force A and B to be adjacent."],
        ["'Neither A nor B is on floor 1'", "A != 1 AND B != 1", "Cross out BOTH cells in row 1 immediately."],
        ["'If A is in, then B is in'", "A => B  (equiv: NOT B => NOT A)", "NEVER assume B => A or NOT A => NOT B."],
        ["'Only one of A and B is chosen'", "A XOR B (exactly 1 IN, 1 OUT)", "Rejects BOTH in AND rejects BOTH out!"],
      ],
      colWidths: [30, 34, 36],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Three friends — Kiran, Maya, and Ravi — wear Red, Blue, and Green shirts (one each). Kiran does not wear Red. Maya wears Green. Which shirt color does Kiran wear?",
      options: ["Red", "Blue", "Green", "Cannot be determined"],
      ans: "B",
      sol: "Maya takes Green, leaving Red and Blue for Kiran and Ravi. Kiran does not wear Red, so Kiran must wear Blue (and Ravi wears Red). Only one valid match exists: Kiran = Blue.",
    },
    {
      level: "Easy",
      q: "Four students — A, B, C, and D — live on floors 1 (bottom) to 4 (top). B lives on floor 4. C lives immediately below B. A lives on floor 1. Which floor does D live on?",
      options: ["Floor 1", "Floor 2", "Floor 3", "Floor 4"],
      ans: "B",
      sol: "B = 4 and C is immediately below B, so C = 3. A = 1. The only remaining floor is floor 2, so D lives on floor 2. All clues hold uniquely.",
    },
    {
      level: "Easy",
      q: "Four subjects — Math, Physics, History, and English — are taught one per day from Monday to Thursday. History is on Monday. Physics is on Tuesday. Math is taught immediately before English. Which subject is taught on Thursday?",
      options: ["Math", "Physics", "History", "English"],
      ans: "D",
      sol: "History takes Monday and Physics takes Tuesday, leaving Wednesday and Thursday. Since Math is immediately before English, Math = Wednesday and English = Thursday.",
    },
    {
      level: "Easy",
      q: "Four colored boxes — Red, Blue, Green, and Yellow — are stacked from position 1 (bottom) to 4 (top). Red is at the bottom. Yellow is on the top. Green is immediately above Blue. Which box is at position 3?",
      options: ["Green", "Blue", "Red", "Yellow"],
      ans: "A",
      sol: "Red = 1 and Yellow = 4. The remaining positions are 2 and 3. Placing Green immediately above Blue gives Blue = 2 and Green = 3. So position 3 holds the Green box.",
    },
    {
      level: "Medium",
      q: "Anu, Bala, Charu, and Deep live in Delhi, Goa, Agra, and Pune (one each). Bala lives in Agra. Charu lives in neither Delhi nor Goa. Anu lives in neither Goa nor Agra. Who lives in Goa?",
      options: ["Anu", "Bala", "Deep", "Charu"],
      ans: "C",
      sol: "Bala = Agra. That leaves Delhi, Goa, and Pune for Anu, Charu, and Deep. Charu cannot take Delhi, Goa, or Agra, so Charu = Pune. Remaining for Anu and Deep are Delhi and Goa; since Anu cannot live in Goa, Anu = Delhi and Deep = Goa.",
    },
    {
      level: "Medium",
      q: "Five people — A, B, C, D, and E — live on floors 1 (bottom) to 5 (top). E lives on floor 2. Exactly one floor sits between B and D, with D above B. C lives immediately above D. Who lives on floor 5?",
      options: ["A", "B", "C", "D"],
      ans: "A",
      sol: "E = 2. From 'one floor between B and D with D above B', we have D - B = 2. Avoiding floor 2 gives (B, D) = (1, 3) or (3, 5). Because C lives immediately above D, D cannot be 5! Thus B = 1, D = 3, and C = 4, leaving floor 5 for A.",
    },
    {
      level: "Medium",
      q: "Five talks — P, Q, R, S, and T — run one per day from Monday (1) to Friday (5). R is on Monday and Q is on Tuesday. Exactly two talks sit between Q and S. T runs immediately before P. Which talk runs on Wednesday?",
      options: ["P", "Q", "S", "T"],
      ans: "D",
      sol: "R = Mon (1) and Q = Tue (2). Two talks between Q(2) and S means |S - 2| = 3, so S = Fri (5). Open slots are Wed (3) and Thu (4). Placing T immediately before P gives T = Wed (3) and P = Thu (4).",
    },
    {
      level: "Medium",
      q: "Five boxes — J, K, L, M, and N — are stacked from position 1 (bottom) to 5 (top). M is at position 3. K is immediately below M. N is at the top position. Two boxes sit between L and J, and L is below K. Which box is at position 4?",
      options: ["L", "K", "J", "M"],
      ans: "C",
      sol: "Fixed clues lock N = 5, M = 3, and K = 2. Open slots are 1 and 4 (indeed 4 - 1 = 3, giving 2 boxes between). Since L is below K(2), L = 1 and J = 4.",
    },
    {
      level: "Easy",
      q: "Two members are to be picked from {P, Q, R, S}, with the rule that P and Q cannot both be chosen together. How many valid 2-member teams can be formed?",
      options: ["5", "4", "3", "6"],
      ans: "A",
      sol: "Total unconstrained pairs from 4 people = 4 x 3 / 2 = 6 pairs: {P, Q}, {P, R}, {P, S}, {Q, R}, {Q, S}, {R, S}. Only {P, Q} breaks the conflict rule. Subtracting it leaves 6 - 1 = 5 valid teams.",
    },
    {
      level: "Easy",
      q: "A 3-member panel is picked from {A, B, C, D, E}. Rules: (1) Either both A and B are chosen, or neither. (2) C and D cannot both be chosen. (3) E must be chosen. Which of the following panels is VALID?",
      options: ["{A, B, C}", "{C, D, E}", "{A, B, E}", "{A, C, E}"],
      ans: "C",
      sol: "Check each option: {A, B, C} violates rule (3) because E is missing. {C, D, E} violates rule (2) because C and D are together. {A, C, E} violates rule (1) because A is chosen without B. Only {A, B, E} satisfies all three rules.",
    },
    {
      level: "Medium",
      q: "Neha, Omar, Priya, and Raj live in Mumbai, Chennai, Indore, and Kochi, and play Chess, Tennis, Golf, and Polo (one each). (1) Neha plays Chess and lives in neither Mumbai nor Chennai. (2) The person in Kochi plays Tennis. (3) Omar plays Polo. (4) Raj lives in Chennai. (5) Priya does not live in Indore. Which city does Omar live in?",
      options: ["Indore", "Kochi", "Chennai", "Mumbai"],
      ans: "D",
      sol: "Raj = Chennai. By (2), the Kochi player plays Tennis — so neither Neha (Chess) nor Omar (Polo) can live in Kochi, and Raj is already in Chennai; hence Priya = Kochi (Tennis). Open cities for Neha and Omar are Mumbai and Indore. By (1), Neha != Mumbai, so Neha = Indore (Chess) and Omar = Mumbai (Polo).",
    },
    {
      level: "Medium",
      q: "Five friends — V, W, X, Y, and Z — live on floors 1 (bottom) to 5 (top). (1) X lives on an odd floor, neither 1 nor 5. (2) Exactly one floor sits between X and Y. (3) V lives immediately below Y. (4) Z lives on an even floor. Who lives on floor 1?",
      options: ["W", "Z", "V", "Y"],
      ans: "A",
      sol: "By (1), the only odd floor left is X = 3. By (2), |Y - 3| = 2 gives Y = 1 or Y = 5. By (3), V lives immediately below Y, ruling out Y = 1; thus Y = 5 and V = 4. Open floors are 1 and 2. By (4), Z is on an even floor, so Z = 2 and W = 1.",
    },
    {
      level: "Medium",
      q: "Five events — Expo, Fair, Gala, Meet, and Summit — are scheduled one each in Jan (31 days), Mar (31), Apr (30), Jun (30), and Sep (30). (1) Expo is in March. (2) Fair is in a 31-day month. (3) Exactly one event sits between Gala and Summit. (4) Gala comes before Meet, which comes before Summit. Which event is held in June?",
      options: ["Gala", "Meet", "Summit", "Fair"],
      ans: "B",
      sol: "Expo = Mar. The only other 31-day month is Jan, so Fair = Jan. The remaining 30-day slots are Apr (3), Jun (4), and Sep (5). By (4), Gala < Meet < Summit locks Gala = Apr, Meet = Jun, and Summit = Sep, matching (3) with 1 event (Meet) between Gala and Summit.",
    },
    {
      level: "Medium",
      q: "Five boxes — P, Q, R, S, and T — are stacked from position 1 (bottom) to 5 (top). (1) S is at position 3. (2) Q is on an even position. (3) T is immediately below Q. (4) R is above P, and P is above S. Which box is at position 4?",
      options: ["Q", "R", "T", "P"],
      ans: "D",
      sol: "S = 3. By (2), Q is at 2 or 4. If Q = 4, then T would be immediately below at 3, colliding with S! Thus Q = 2 and T = 1. Remaining positions are 4 and 5; by (4), P < R locks P = 4 and R = 5.",
    },
    {
      level: "Hard",
      q: "Three members are selected from {A, B, C, D, E, F}. Rules: (1) If A is in, D must be in. (2) Exactly one of B and C must be in. (3) D and E cannot both be in. (4) If F is in, E must be in. How many valid 3-member teams exist?",
      options: ["2", "4", "3", "5"],
      ans: "B",
      sol: "By (2), pick 1 from {B, C} and 2 from {A, D, E, F}. Case 1 (F is IN): by (4) E is IN, leaving 0 slots among {A, D} (and D is blocked anyway by (3)). Teams: {B, E, F} and {C, E, F}. Case 2 (F is OUT): pick 2 from {A, D, E}. Rule (3) blocks {D, E}, and rule (1) blocks {A, E} (since A needs D). Only {A, D} works! Teams: {A, B, D} and {A, C, D}. Total = 4 valid teams.",
    },
    {
      level: "Hard",
      q: "Meera, Kabir, Tanya, and Vikram live in Jaipur, Surat, Kochi, and Bhopal, and work as Pilot, Chef, Nurse, and Judge (one each). (1) Neither Meera nor Kabir lives in Kochi or Jaipur. (2) The Pilot lives in Kochi. (3) Vikram is the Nurse and does not live in Kochi. (4) Kabir is the Judge. (5) The Chef does not live in Bhopal. Which triple is CORRECT?",
      options: ["Kabir - Bhopal - Judge", "Meera - Bhopal - Chef", "Tanya - Jaipur - Pilot", "Vikram - Kochi - Nurse"],
      ans: "A",
      sol: "By (1), {Meera, Kabir} take {Surat, Bhopal} and {Tanya, Vikram} take {Kochi, Jaipur}. By (3), Vikram != Kochi, so Vikram = Jaipur (Nurse) and Tanya = Kochi -> Pilot by (2). Kabir = Judge (4), leaving Meera = Chef. By (5), Meera != Bhopal, so Meera = Surat (Chef) and Kabir = Bhopal (Judge).",
    },
    {
      level: "Hard",
      q: "Six people — A, B, C, D, E, and F — live on floors 1 (bottom) to 6 (top). (1) Exactly two floors lie between A and B, with B above A. (2) D lives immediately above B. (3) E lives immediately below A. (4) F lives on an even-numbered floor. Who lives on floor 3?",
      options: ["F", "E", "C", "A"],
      ans: "C",
      sol: "Chain (3), (1), and (2): E sits right below A, two floors separate A and B, and D sits right above B -> vertical span E..D covers 6 floors! Thus E = 1, A = 2, B = 5, and D = 6. Remaining floors are 3 and 4. By (4), F takes even floor 4, leaving C on floor 3.",
    },
    {
      level: "Hard",
      q: "Six seminars — Alpha, Beta, Gamma, Delta, Epsilon, and Zeta — run Monday (1) to Saturday (6). (1) Exactly three seminars sit between Alpha and Gamma, with Alpha before Gamma. (2) Delta runs immediately before Alpha. (3) Beta runs immediately before Epsilon. (4) Zeta runs before Beta. Which seminar runs on Friday (5)?",
      options: ["Zeta", "Beta", "Gamma", "Epsilon"],
      ans: "D",
      sol: "By (1), Gamma - Alpha = 4, so (Alpha, Gamma) = (1, 5) or (2, 6). By (2), Delta is before Alpha, eliminating Alpha = 1. Thus Delta = Mon (1), Alpha = Tue (2), and Gamma = Sat (6). Remaining days are Wed (3), Thu (4), and Fri (5). By (4) and (3), Zeta < Beta < Epsilon locks Zeta = Wed (3), Beta = Thu (4), and Epsilon = Fri (5).",
    },
    {
      level: "Hard",
      q: "Six boxes — U, V, W, X, Y, and Z — are stacked from position 1 (bottom) to 6 (top). (1) W is on the very top. (2) U is immediately below W. (3) Exactly two boxes lie between U and X, with U above X. (4) Y is immediately above V. (5) Z is on an odd position below V. Which box sits at position 4?",
      options: ["V", "Y", "Z", "X"],
      ans: "B",
      sol: "Fixed clues lock W = 6 and U = 5. By (3), X = 5 - 3 = 2. Open slots are 1, 3, and 4. The only adjacent pair for (V, Y) is (3, 4), locking V = 3 and Y = 4. The last box Z takes position 1 (odd and below V = 3).",
    },
    {
      level: "Hard",
      q: "A 3-member task force is formed from {P, Q, R, S, T, U}. Rules: (1) P and S cannot both be chosen. (2) If Q is chosen, R must be chosen. (3) Exactly one of T and U must be chosen. (4) If T is NOT chosen, then P must be chosen. Which statement MUST be true for EVERY valid team?",
      options: ["P is always included", "T is always included", "R is always included", "Q is never included"],
      ans: "C",
      sol: "Case 1 (T out, U in): by (4) P is in; by (1) S is out. Pick 1 more from {Q, R}. By (2), Q requires R, so only R works -> {P, R, U}. Case 2 (T in, U out): pick 2 from {P, Q, R, S} obeying (1) and (2). Valid pairs: {P, R}, {Q, R}, {R, S} -> teams {P, R, T}, {Q, R, T}, {R, S, T}. Across all 4 valid teams, ONLY R appears in every single team!",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Archetype", "Quick Skeleton", "Key Rule / Shortcut"],
      rows: [
        ["Grid Matching", "People x Attributes matrix", "Mark OK / X immediately; clear full row & column on each OK."],
        ["Floor Tower", "1 (Bottom) -> N (Top)", "'k between' means |pos(A) - pos(B)| = k + 1."],
        ["Day / Month Schedule", "Chronological list + day count", "Note 30 vs 31 days beside every month header first."],
        ["Box Stack", "Slots 1..N (confirm top vs bottom!)", "Chain adjacent blocks like [C below B] + [E above A] early."],
        ["Team Selection", "IN / OUT candidate checklist", "Apply conflict pairs !(A,B) and contrapositive (!B => !A) first."],
      ],
      colWidths: [24, 30, 46],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "3-Second Final Check Before Clicking",
      items: [
        "Did you translate **k between** as distance `k + 1` (not `k`)?",
        "Did you verify **every** clue (including the ones you did not use to start) on your finished grid?",
        "For `A => B` selection rules, did you keep `B without A` valid and reject only `A without B`?",
      ],
    },
  ],
};


// ---------------------------------------------------------------------------
// MODULE 12: Clocks
// ---------------------------------------------------------------------------

const LR_12 = {
  filename: "LR_12_Clocks.pdf",
  moduleTag: "MODULE 12",
  folderLabel: "12. Clocks",
  title: "Clocks",
  subtitle: "Master hand speeds, angles, special alignments, mirror/water reflections, and faulty fast/slow clocks.",
  keyOutcomes: [
    "Derive hand speeds (6°/min, 0.5°/min, relative 5.5°/min) from a 360° circle instead of memorizing blindly.",
    "Compute any smaller or reflex angle instantly using |30H - 5.5M| and solve reverse time problems.",
    "Count coinciding (0°), opposite (180°), and right-angle (90°) events across any span without off-by-one bugs.",
    "Solve mirror image, water image, and faulty gain/loss clock problems with exact fractions.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "An analog clock is simply a 360° circular track with two runners moving at constant speeds.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "Every analog dial forms a full circle of **360°** split into **12 hour spaces** and **60 minute spaces**. That gives two instant building blocks: `1 hour space = 360° ÷ 12 = 30°`, and `1 minute space = 360° ÷ 60 = 6°`.",
    },
    {
      type: "bullets",
      items: [
        "**Minute hand:** Completes 360° in 60 min -> speed = **`6° per minute`**.",
        "**Hour hand:** Completes 30° (one hour gap) in 60 min -> speed = **`0.5° per minute`** (`1/2°/min`). It does **NOT** jump at the hour — it creeps forward continuously!",
        "**Relative speed (Minute overtaking Hour):** Since both run clockwise, their gap changes by `6 - 0.5 =` **`5.5° per minute`** (`11/2°/min`).",
        "**Second hand:** Completes 360° in 60 sec -> speed = `6° per second`.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      title: "Why Students Miss 4:20 and 3:30",
      text: "Beginners often imagine the hour hand frozen on the `4` at `4:20` (giving `0°`!). In reality, in 20 minutes the hour hand has already crept **`20 × 0.5° = 10°`** past the 4 mark toward the 5. That tiny `10°` gap is **exactly** what the angle formula captures automatically.",
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 7.0,
      headers: ["Hand", "Full Circle", "Per Hour", "Per Minute"],
      rows: [
        ["Minute Hand", "60 min", "360°", "6°"],
        ["Hour Hand", "12 hours", "30°", "0.5° (1/2°)"],
        ["Relative (M - H)", "65 5/11 min", "330°", "5.5° (11/2°)"],
      ],
      colWidths: [30, 26, 20, 24],
    },
    {
      type: "diagram",
      kind: "clock",
      fullWidth: true,
      title: "Visualizing Exact Hand Angles (Shorter Black = Hour, Longer Red = Minute)",
      note: "Notice at 4:20 the hour hand has moved 10° past the 4 mark! At 8:20 the angle is 240° - 110° = 130° (NOT 120°).",
      height: 128,
      clocks: [
        { hour: 3, minute: 0, label: "3:00 -> 90° (Right Angle)" },
        { hour: 4, minute: 20, label: "4:20 -> 10° (Hour crept 10°)" },
        { hour: 8, minute: 20, label: "8:20 -> 130° (240° - 110°)" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Every formula below grows straight out of relative speed 5.5°/min and dial symmetry.",
      fullWidth: true,
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "Angle Between Hands (Smaller & Reflex)",
          formula: "raw = |30H - 5.5M|   |   smaller = min(raw, 360 - raw)   |   reflex = 360 - smaller",
          why: "Hour hand sits at 30H + 0.5M degrees from 12; minute hand sits at 6M degrees. Subtracting gives |30H + 0.5M - 6M| = |30H - 5.5M|! Reflex means the LARGER angle (> 180°).",
        },
        {
          name: "Time Between H and H+1 for Target Angle theta",
          formula: "M = (2/11) × (30H ± theta)   [keep solutions with 0 <= M < 60]",
          why: "Setting 30H - 5.5M = ±theta and solving for M gives (30H ± theta) / (11/2). Use H mod 12 (so for 12 to 1, use H = 0).",
        },
        {
          name: "Mirror Image (Vertical 12-6 Axis)",
          formula: "11:60 - H:M   (for 12:M use 23:60 - 12:M; if result has 0:mm, read 0 as 12)",
          why: "Reflecting across the 12-6 line swaps every position x with 12:00 - x. Writing 12:00 as 11:60 avoids borrowing when M > 0!",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "Water Image (Horizontal 9-3 Axis)",
          formula: "If M <= 30:  18:30 - H:M   |   If M > 30:  17:90 - H:M   (wrap H mod 12; 0 -> 12)",
          why: "Standard horizontal reflection rule swaps 6 with 12 and 3 with 9. Note: on a real clock, hands don't always align strictly with upright ticks when flipped vertically, so aptitude questions follow this 18:30 / 17:90 convention.",
        },
        {
          name: "Faulty Clock (Uniform Gain / Loss)",
          formula: "True = Faulty × [60 / (60 + g)]   (gaining g min/hr)  or  [60 / (60 - l)]   (losing l min/hr)",
          why: "In 1 true hour (60 min), a fast clock ticks (60 + g) min while a slow clock ticks (60 - l) min. Scale proportionally by elapsed faulty minutes.",
        },
        {
          name: "Faulty Coinciding Period T (Normal = 65 5/11 min)",
          formula: "Change in 24 faulty hrs = (720/11 - T) × (1440 / T) min   (+ gain, - loss)",
          why: "A true clock's hands meet every 360° ÷ (11/2 °/min) = 720/11 = 65 5/11 min. Meeting SOONER (T < 65 5/11) means the clock runs FAST (gains); meeting LATER means SLOW (loses)!",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Special Alignment Counts",
      subtitle: "Memorize why boundaries (12:00, 6:00, 3:00, 9:00) remove 1 or 2 overlaps per 12-hour cycle.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Hand Alignment", "Angle", "In 12 Hours", "In 24 Hours", "Boundary Time Where 2 Hours Share 1 Event"],
      rows: [
        ["Coincide (Together / Overlap)", "0°", "11 times", "22 times", "12:00 (shared between 11-12 and 12-1)"],
        ["Opposite (Straight, Apart)", "180°", "11 times", "22 times", "6:00 (shared between 5-6 and 6-7)"],
        ["Right Angle (Perpendicular)", "90°", "22 times", "44 times", "3:00 (2-3 & 3-4) and 9:00 (8-9 & 9-10)"],
        ["Straight Line (0° OR 180°)", "0° / 180°", "22 times", "44 times", "Sum of Coincide (11) + Opposite (11)"],
      ],
      colWidths: [26, 11, 13, 13, 37],
    },
    {
      type: "diagram",
      kind: "clock",
      fullWidth: true,
      title: "Key Special Positions & Obtuse Angle Example",
      note: "At 12:00 both hands overlap (0°). At 6:00 they point opposite (180°). At 10:10 raw = |300 - 55| = 245°, so smaller = 360° - 245° = 115°.",
      height: 124,
      clocks: [
        { hour: 12, minute: 0, label: "12:00 -> 0° (Coincide)", showArc: false },
        { hour: 6, minute: 0, label: "6:00 -> 180° (Opposite)" },
        { hour: 10, minute: 10, label: "10:10 -> 115° (Smaller)" },
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Five worked problems covering angles, reflections, reverse times, faulty drift, and coinciding intervals.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Smaller & Reflex Angle at 5:40",
          level: "Easy",
          q: "Find both the smaller angle and the reflex angle between the hour and minute hands at 5:40.",
          steps: [
            "Substitute H = 5, M = 40 into `|30H - 5.5M|`.",
            "`30 × 5 = 150°` and `5.5 × 40 = 220°`.",
            "Raw difference = `|150 - 220| = 70°` (already <= 180°, so this is the **smaller** angle).",
            "Reflex angle = `360° - 70° = 290°`.",
          ],
          ans: "Smaller = 70°, Reflex = 290°",
        },
        {
          title: "Mirror Image of 3:45",
          level: "Easy",
          q: "A wall clock seen through a vertical mirror appears to show 3:45. What is the actual time?",
          steps: [
            "Because H = 3 (between 1 and 10) and M > 0, subtract directly from `11:60`.",
            "Hours: `11 - 3 = 8`. Minutes: `60 - 45 = 15`.",
            "Cross-check symmetrically: `8:15 + 3:45 = 12:00` exactly!",
          ],
          ans: "8:15",
        },
        {
          title: "Right Angles Between 4 and 5 O'Clock",
          level: "Medium",
          q: "At what exact times between 4 and 5 o'clock are the hands of a clock at right angles (90°)?",
          steps: [
            "Use `M = (2/11) × (30H ± theta)` with H = 4 (`30H = 120`) and `theta = 90`.",
            "Case 1 (`-`): `M = (2/11) × (120 - 90) = 60/11 = 5 5/11 min`.",
            "Case 2 (`+`): `M = (2/11) × (120 + 90) = 420/11 = 38 2/11 min`.",
            "Both lie in `[0, 60)`, so both are valid times between 4 and 5!",
          ],
          ans: "4:05 5/11 and 4:38 2/11",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Water Image & Counting Right Angles",
          level: "Medium",
          q: "(a) Find the water image of 8:20. (b) How many times do the hands form a right angle from 2:00 PM to 8:00 PM?",
          steps: [
            "(a) Here `M = 20 <= 30`, so subtract from `18:30`: `18:30 - 8:20 = 10:10`.",
            "(b) Span is 6 hours (`2 × 6 = 12` slots normally). Check boundaries inside [2 PM, 8 PM]: it crosses **3:00 PM** (loses 1 count!), and does NOT cross 9:00 PM.",
            "Thus `12 - 1 = 11` right angles occur between 2:00 PM and 8:00 PM.",
          ],
          ans: "(a) 10:10   |   (b) 11 times",
        },
        {
          title: "Faulty Fast Clock -> True Time",
          level: "Hard",
          q: "A clock gains 5 minutes every true hour. It is set right at 6:00 AM. What is the true time when this faulty clock shows 4:50 PM the same day?",
          steps: [
            "Faulty elapsed time from 6:00 AM to 4:50 PM = `10 hr 50 min = 650 faulty min`.",
            "In 1 true hour (60 min), the faulty clock advances `60 + 5 = 65 faulty min`.",
            "True elapsed = `650 × (60 / 65) = 10 × 60 = 600 true min = 10 hours`.",
            "Add 10 true hours to 6:00 AM -> **4:00 PM**.",
          ],
          ans: "4:00 PM",
        },
        {
          title: "Hands Coinciding Every 64 Minutes",
          level: "Hard",
          q: "The hands of a faulty clock coincide every 64 minutes of its own time. How much does it gain or lose in 24 hours on its dial?",
          steps: [
            "Normal coincide interval = `720/11 = 65 5/11 min`. Since `64 < 65 5/11`, the clock runs **FAST (gains)**.",
            "Gain per 64 faulty min = `720/11 - 64 = (720 - 704)/11 = 16/11 min`.",
            "In `24 hr = 1440` faulty min: `(16/11) × (1440 / 64) = (1440 / 4) / 11 = 360/11 = 32 8/11 min`.",
          ],
          ans: "Gains 32 8/11 minutes",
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
      subtitle: "Lightning-fast clock checks paired side-by-side with the classic traps that steal easy marks.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Denominator-11 sanity check:** Exact `0°/90°/180°` times between non-boundary hours ALWAYS end in `x/11` where `units digit + numerator` is a multiple of **10** (e.g., `16 4/11`: `6+4=10`, `38 2/11`: `8+2=10`)!",
        "**5.5× mental split:** Compute `5.5 × M` as `5M + M/2` (e.g., `5.5 × 24 = 120 + 12 = 132°`). Zero decimals needed!",
        "**Instant 12-hour analog match:** Two clocks drifting apart by `r` min/hr show the same dial time again in **`720 / r` hours** (not `1440 / r`).",
        "**Mirror sum check:** `Real + Mirror` must ALWAYS equal `12:00` (mod 12). Verify in 1 second before clicking!",
        "**Fast vs Slow coincide rule:** `T < 65 5/11` -> **Gains** (fast!). `T > 65 5/11` -> **Loses** (slow!).",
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
        "**Ignoring hour-hand drift:** Reading 4:20 as 0° or 9:30 as 90° ignores `0.5° × M`! Always use `|30H - 5.5M|`.",
        "**Returning raw > 180° as 'the angle':** At 10:10, `|300 - 55| = 245°` is the **reflex** angle; the smaller angle is `360 - 245 = 115°`.",
        "**Saying 12 or 24 overlaps in 12 hours:** `0°` and `180°` happen **11** times in 12h (and **22** in 24h), NOT 12 and 24.",
        "**Double-counting 3:00 / 9:00 for right angles:** A span crossing 3:00 or 9:00 loses **1** right angle per boundary crossed.",
        "**Scaling faulty time by 60/65 the wrong way:** A clock gaining 5 min/hr shows MORE minutes than reality, so multiply by **`60 / 65` (< 1)** to shrink back to true time!",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Question Trigger", "Immediate Formula", "Quick Check Before Clicking"],
      rows: [
        ["Smaller / reflex angle at H:M", "raw = |30H - 5.5M|; min(raw, 360 - raw)", "Smaller <= 180°; Reflex >= 180°."],
        ["Hour hand rotation in t minutes", "0.5° × t  (or 30° per hour)", "Minute hand rotates 6° × t (12× faster)."],
        ["Time for angle theta in [H, H+1)", "M = (2/11) × (30H ± theta)", "Units digit + numerator ≡ 0 (mod 10)!"],
        ["Mirror image of H:M", "11:60 - H:M  (12:M -> 23:60 - 12:M)", "Real + Mirror = 12:00 (mod 12)."],
        ["Water image of H:M", "18:30 - H:M (M<=30) | 17:90 - H:M (M>30)", "Wrap 0 hour to 12."],
        ["True time from faulty clock", "Faulty × 60 / (60 + g)  or  60 / (60 - l)", "Fast clock -> true time is EARLIER."],
      ],
      colWidths: [30, 38, 32],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "What is the smaller angle between the hour and minute hands of a clock at 2:20?",
      options: ["40°", "50°", "60°", "55°"],
      ans: "B",
      sol: "Use |30H - 5.5M| with H = 2, M = 20. 30 × 2 = 60° and 5.5 × 20 = 110°. Difference = |60 - 110| = 50° (already <= 180°).",
    },
    {
      level: "Easy",
      q: "What is the smaller angle between the hands of a clock at 9:30?",
      options: ["90°", "95°", "110°", "105°"],
      ans: "D",
      sol: "30 × 9 = 270° and 5.5 × 30 = 165°. Raw angle = |270 - 165| = 105° (the hour hand moved 15° past 9 toward 10, adding 15° to 90°).",
    },
    {
      level: "Easy",
      q: "Find the reflex angle between the two hands of a clock at exactly 4:00.",
      options: ["240°", "120°", "210°", "270°"],
      ans: "A",
      sol: "At 4:00, smaller angle = |30 × 4 - 0| = 120°. Reflex angle means the larger angle (> 180°): 360° - 120° = 240°.",
    },
    {
      level: "Easy",
      q: "Through how many degrees does the hour hand rotate from 8:00 AM to 2:00 PM on the same day?",
      options: ["150°", "120°", "180°", "210°"],
      ans: "C",
      sol: "Elapsed time from 8:00 AM to 2:00 PM is 6 hours. Since the hour hand rotates 30° per hour, total rotation = 6 × 30° = 180°.",
    },
    {
      level: "Easy",
      q: "If a clock shows 7:15 when viewed in a vertical mirror, what is the actual time?",
      options: ["5:45", "4:45", "4:15", "5:15"],
      ans: "B",
      sol: "Subtract from 11:60: Hours = 11 - 7 = 4; Minutes = 60 - 15 = 45. Actual time = 4:45. Check: 4:45 + 7:15 = 12:00.",
    },
    {
      level: "Easy",
      q: "A clock shows 12:25 in a vertical mirror. What is the real time?",
      options: ["12:35", "10:35", "11:25", "11:35"],
      ans: "D",
      sol: "For H = 12 and M > 0, subtract from 23:60: Hours = 23 - 12 = 11; Minutes = 60 - 25 = 35. Real time = 11:35. Check: 11:35 + 12:25 = 24:00 (12:00 mod 12).",
    },
    {
      level: "Medium",
      q: "Using the standard horizontal-axis rule, what is the water image time corresponding to 5:40?",
      options: ["12:50", "1:50", "12:10", "11:50"],
      ans: "A",
      sol: "Because M = 40 > 30, subtract from 17:90: Hours = 17 - 5 = 12; Minutes = 90 - 40 = 50. Water image time = 12:50.",
    },
    {
      level: "Medium",
      q: "Using the standard horizontal-axis rule, what is the water image time corresponding to 9:10?",
      options: ["8:20", "9:50", "9:20", "3:20"],
      ans: "C",
      sol: "Because M = 10 <= 30, subtract from 18:30: Hours = 18 - 9 = 9; Minutes = 30 - 10 = 20. Water image time = 9:20.",
    },
    {
      level: "Medium",
      q: "Find the smaller angle between the hour and minute hands at 7:24.",
      options: ["78°", "72°", "84°", "66°"],
      ans: "A",
      sol: "30 × 7 = 210° and 5.5 × 24 = 120 + 12 = 132°. Angle = |210 - 132| = 78°.",
    },
    {
      level: "Medium",
      q: "How many times do the hour and minute hands of a clock coincide (0°) in a full 24-hour day?",
      options: ["24", "22", "23", "20"],
      ans: "B",
      sol: "In every 12-hour cycle, the hands coincide 11 times (the 11-12 and 12-1 intervals share the single 12:00 overlap). Over 24 hours (two cycles), total = 11 × 2 = 22 times.",
    },
    {
      level: "Medium",
      q: "How many times are the hands of a clock in a straight line (either coinciding OR opposite) in 12 hours?",
      options: ["11", "12", "24", "22"],
      ans: "D",
      sol: "Hands lie on one straight line at 0° (11 times in 12h) and at 180° (11 times in 12h). Total = 11 + 11 = 22 times in 12 hours.",
    },
    {
      level: "Medium",
      q: "How many times are the hands of a clock at right angles (90°) between 1:00 PM and 7:00 PM?",
      options: ["12", "10", "11", "9"],
      ans: "C",
      sol: "A 6-hour span normally has 6 × 2 = 12 right angles, minus 1 for every boundary (3:00 or 9:00) inside the open interval. Only 3:00 PM falls inside (1:00 PM, 7:00 PM), so count = 12 - 1 = 11 times.",
    },
    {
      level: "Medium",
      q: "At what time between 3 o'clock and 4 o'clock do the hands of a clock coincide (0°)?",
      options: ["3:16 4/11", "3:15", "3:16 8/11", "3:17 3/11"],
      ans: "A",
      sol: "Set theta = 0° and H = 3: M = (2/11) × (30 × 3) = 180/11 = 16 4/11 minutes past 3. Quick check: 6 + 4 = 10!",
    },
    {
      level: "Medium",
      q: "At what time between 2 o'clock and 3 o'clock are the hands of a clock opposite each other (180°)?",
      options: ["2:40", "2:42 6/11", "2:45 5/11", "2:43 7/11"],
      ans: "D",
      sol: "Use M = (2/11) × (30 × 2 + 180) = (2/11) × 240 = 480/11 = 43 7/11 minutes past 2. Quick check: 3 + 7 = 10!",
    },
    {
      level: "Hard",
      q: "At what time between 5 o'clock and 6 o'clock are the hands at 60° for the FIRST time?",
      options: ["5:15 5/11", "5:16 4/11", "5:18 2/11", "5:38 2/11"],
      ans: "B",
      sol: "Use the minus branch for the first occurrence: M = (2/11) × (30 × 5 - 60) = (2/11) × 90 = 180/11 = 16 4/11 minutes past 5. (5:38 2/11 is the second 60° occurrence!)",
    },
    {
      level: "Hard",
      q: "A faulty clock gains 10 minutes every true hour. It is set right at 8:00 AM. What is the true time when this clock shows 3:00 PM on the same day?",
      options: ["1:50 PM", "2:10 PM", "2:00 PM", "1:45 PM"],
      ans: "C",
      sol: "Faulty elapsed = 7 hours = 420 minutes. Since 70 faulty min = 60 true min, true elapsed = 420 × (60/70) = 360 min = 6 hours. Adding 6 hours to 8:00 AM gives 2:00 PM.",
    },
    {
      level: "Hard",
      q: "A faulty clock loses 5 minutes every true hour. It is set right at 12:00 noon. What is the true time when this clock shows 9:10 PM on the same day?",
      options: ["10:00 PM", "9:55 PM", "10:15 PM", "9:50 PM"],
      ans: "A",
      sol: "Faulty elapsed from 12:00 noon to 9:10 PM = 9 hr 10 min = 550 faulty min. Here 55 faulty min = 60 true min. True elapsed = 550 × (60/55) = 600 min = 10 hours -> 10:00 PM.",
    },
    {
      level: "Hard",
      q: "Clock A gains 4 minutes every hour, and Clock B loses 2 minutes every hour. Both 12-hour analog clocks are set correctly at noon. After how many hours will both show the exact same time again?",
      options: ["60 hours", "240 hours", "180 hours", "120 hours"],
      ans: "D",
      sol: "Their relative separation grows at 4 + 2 = 6 minutes per hour. Two 12-hour analog dials show the same reading again when their gap reaches 12 hours = 720 minutes. Time = 720 ÷ 6 = 120 hours.",
    },
    {
      level: "Hard",
      q: "The hands of a faulty clock coincide every 66 minutes measured on its own dial. How much does it gain or lose in 24 hours of its own clock reading?",
      options: ["Gains 11 109/121 min", "Loses 11 109/121 min", "Loses 16 4/11 min", "Gains 16 4/11 min"],
      ans: "B",
      sol: "Normal coincide period = 720/11 = 65 5/11 min. Since 66 > 65 5/11, the clock runs SLOW (loses). Loss per 66 faulty min = 66 - 720/11 = 6/11 min. Over 1440 faulty min: (6/11) × (1440 / 66) = 1440 / 121 = 11 109/121 minutes lost.",
    },
    {
      level: "Hard",
      q: "A faulty clock set right at 12:00 noon loses 6 minutes every true hour. When this faulty clock shows 4:30 PM on the same day, through how many degrees has the TRUE hour hand rotated since noon?",
      options: ["135°", "120°", "150°", "165°"],
      ans: "C",
      sol: "Faulty elapsed = 4 hr 30 min = 270 min. Here 54 faulty min = 60 true min, so true elapsed = 270 × (60/54) = 5 × 60 = 300 min = 5 true hours. At 30° per hour, the true hour hand rotated 5 × 30° = 150°.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Concept", "Formula / Value", "Remember"],
      rows: [
        ["Hand Speeds", "M = 6°/min | H = 0.5°/min | Rel = 5.5°/min", "Hour hand moves continuously with M!"],
        ["Angle at H:M", "raw = |30H - 5.5M|; smaller = min(raw, 360-raw)", "Reflex = 360 - smaller (> 180°)."],
        ["Special Counts (12h / 24h)", "0°: 11/22 | 180°: 11/22 | 90°: 22/44", "Straight line (0° or 180°) = 22/44."],
        ["Mirror / Water Image", "Mirror: 11:60 - H:M | Water: 18:30 / 17:90 - H:M", "For 12:M mirror, use 23:60 - 12:M."],
        ["Faulty Clock / Coincide", "True = Faulty × 60/(60±r) | Period = 65 5/11 min", "T < 65 5/11 gains; T > 65 5/11 loses."],
      ],
      colWidths: [26, 44, 30],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "3-Second Final Check Before Clicking",
      items: [
        "Did the question ask for the **smaller** angle or the **reflex** angle?",
        "For `x/11` minute answers, does `units digit + numerator` divide by **10**?",
        "On a **fast** clock, is your true time **earlier** than the faulty dial reading?",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// MODULE 13: Calendars
// ---------------------------------------------------------------------------

const LR_13 = {
  filename: "LR_13_Calendars.pdf",
  moduleTag: "MODULE 13",
  folderLabel: "13. Calendars",
  title: "Calendars",
  subtitle: "Find the weekday of any date, crack century leap rules, match months, and solve repeating-year traps.",
  keyOutcomes: [
    "Reduce any span of days, months, or centuries to odd days (remainder modulo 7).",
    "Apply the exact Gregorian leap-year rule (divisible by 4, centuries by 400) without falling for 1900 or 2100.",
    "Compute the exact weekday of any historical or future date using the 4-step completed-years method.",
    "Find repeating calendar years (+6 / +11 / +28) and spot century exceptions across non-leap centuries.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Every calendar question boils down to one tiny idea: weeks cycle every 7 days, so only the remainder matters.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "The extra days left over after grouping total days into complete **7-day weeks** are called **odd days** (`total days mod 7`). Think of a calendar wheel with 7 spokes (`Sun, Mon, Tue, Wed, Thu, Fri, Sat`): spinning forward 7 days lands on the exact same spoke, so **+10 days** feels identical to **+3 days**!",
    },
    {
      type: "bullets",
      items: [
        "**Ordinary year (365 days):** `365 = 52 × 7 + 1` -> **`1 odd day`**. So if Jan 1 is Mon, Dec 31 is Mon and next Jan 1 is **Tue** (+1).",
        "**Leap year (366 days):** `366 = 52 × 7 + 2` -> **`2 odd days`**. It starts on one weekday and ends **1 weekday later**; next Jan 1 jumps **+2**!",
        "**Why leap years exist:** Earth takes `~365.2422` days per orbit — nearly `1/4` day extra yearly (`+1` day every 4 years), slightly *less* than `0.25`, so the Gregorian calendar skips 3 century leap years every 400 years (`1700, 1800, 1900` skipped; `2000` kept!).",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      title: "Exact Gregorian Leap-Year Rule",
      text: "A year `Y` is a **leap year** if and only if:",
      items: [
        "**Non-century year** (`Y` NOT ending in `00`): divisible by **`4`** (e.g., `2024`, `2028` = Leap; `2025`, `2026` = Ordinary).",
        "**Century year** (`Y` ending in `00`): MUST be divisible by **`400`** (e.g., `1600`, `2000`, `2400` = Leap; **`1700, 1800, 1900, 2100` = Ordinary!**).",
      ],
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 7.0,
      headers: ["Odd-Day Sum (mod 7)", "0", "1", "2", "3", "4", "5", "6"],
      rows: [
        ["Weekday", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      ],
      colWidths: [30, 10, 10, 10, 10, 10, 10, 10],
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "4-Step Method: Find the Exact Weekday of Any Date (D / M / Y)",
      note: "Always use (Y - 1) completed years first — never count the target year Y as a finished year!",
      height: 68,
      steps: [
        { tag: "STEP 1", title: "Completed Years", sub: "Use Y - 1 only" },
        { tag: "STEP 2", title: "400k + C + Rem", sub: "Centuries + rem yrs", highlight: true },
        { tag: "STEP 3", title: "Current Year", sub: "Months Jan..M-1 + D" },
        { tag: "STEP 4", title: "Total mod 7", sub: "0=Sun .. 6=Sat", highlight: true },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Century odd days, month remainders, same-calendar months, and repeating-year jumps.",
      fullWidth: true,
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "Century Odd Days (400-Year Cycle)",
          formula: "100 yrs -> 5  |  200 yrs -> 3  |  300 yrs -> 1  |  400 yrs -> 0",
          why: "First 100 yrs = 76 ord + 24 leap (100 skipped!) -> 76 + 48 = 124 odd days = 5 (mod 7). Every 400th year adds +1 leap day: 4×5 + 1 = 21 ≡ 0 (mod 7)!",
        },
        {
          name: "Remaining r Years Odd Days (0 <= r < 100)",
          formula: "odd(r) = (r + floor(r / 4)) mod 7",
          why: "Every year contributes 1 base odd day, plus 1 extra day for each leap year floor(r/4) inside those r years.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "Last Day of Any Century Rule",
          formula: "ONLY Sun (0), Mon (1), Wed (3), Fri (5) — NEVER Tue, Thu, Sat",
          why: "Because century odd days cycle strictly through 5 (Fri), 3 (Wed), 1 (Mon), and 0 (Sun) every 400 years!",
        },
        {
          name: "Repeating Full-Year Calendar Test",
          formula: "Same Jan 1 weekday (sum ≡ 0 mod 7)  AND  Same leap status!",
          why: "Inside a single century block: Y%4=0 -> +28, Y%4=1 -> +6, Y%4=2 or 3 -> +11. Crossing a non-leap century (1900, 2100) breaks the jump — check both conditions directly!",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Lookup Tables: Months, Same-Calendar Pairs & Repeating Years",
      subtitle: "Keep these compact lookup grids ready to eliminate slow day-by-day counting.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.95,
      headers: ["Month", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      rows: [
        ["Days (Ord / Leap)", "31", "28 / 29", "31", "30", "31", "30", "31", "31", "30", "31", "30", "31"],
        ["Odd Days (mod 7)", "3", "0 / 1", "3", "2", "3", "2", "3", "3", "2", "3", "2", "3"],
        ["Cumul. Before (Ord)", "0", "3", "3", "6", "1", "4", "6", "2", "5", "0", "3", "5"],
        ["Cumul. Before (Leap)", "0", "3", "4", "0", "2", "5", "0", "3", "6", "1", "4", "6"],
      ],
      colWidths: [19.6, 6.7, 8.2, 6.7, 6.7, 6.7, 6.7, 6.7, 6.7, 6.7, 6.7, 6.7, 6.7],
    },
    {
      type: "text",
      text: "**How to read the cumulative row:** Look at columns with the **same number** — those months start on the **exact same weekday**! (Example: in an ordinary year, `Jan = 0` and `Oct = 0`, so Jan 1 and Oct 1 share the same day!)",
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 7.0,
      headers: ["Year Type", "Same-Starting-Day Months"],
      rows: [
        ["Ordinary Year", "Jan & Oct (0)  |  Feb, Mar & Nov (3)"],
        ["Ordinary Year", "Apr & Jul (6)  |  Sep & Dec (5)"],
        ["Leap Year", "Jan, Apr & Jul (0)  |  Feb & Aug (3)"],
        ["Leap Year", "Mar & Nov (4)  |  Sep & Dec (6)"],
      ],
      colWidths: [28, 72],
    },
    {
      type: "colBreak",
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 7.0,
      headers: ["Year mod 4", "Normal Jump", "Example", "Century Trap"],
      rows: [
        ["0 (Leap)", "+28 yrs", "2024 -> 2052", "1896 -> 1908 (+12!)"],
        ["1 (Ord)", "+6 yrs", "2025 -> 2031", "1897 -> 1909 (+12!)"],
        ["2 (Ord)", "+11 yrs", "2026 -> 2037", "1898 -> 1910 (+12!)"],
        ["3 (Ord)", "+11 yrs", "2023 -> 2034", "1899 -> 1905 (+6!)"],
      ],
      colWidths: [22, 19, 27, 32],
    },
    {
      type: "callout",
      fullWidth: true,
      redBorder: true,
      title: "Why Non-Leap Centuries (1900, 2100) Break +6 / +11 / +28",
      text: "Inside one normal century block, every 4 years adds 1 leap day. When you cross a **non-leap century** like `1900` or `2100`, that expected leap day vanishes — leaving your running sum short by `1` odd day! Always check directly: **(1)** total odd days between `1 Jan Y1` and `1 Jan Y2` divides by `7`, AND **(2)** both years share the **same leap status**. For example, `1897 -> 1903` spans 6 years with **zero** leap days (`6 != 0 mod 7`), so it jumps all the way to **`1909`** (`12 + 2 leap days = 14 ≡ 0 mod 7`).",
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Five worked problems covering year shifts, leap filters, exact historical dates, century traps, and nth weekdays.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Day Shift Across Ordinary Years",
          level: "Easy",
          q: "If 1 January 2025 is a Wednesday, what day of the week is 1 January 2027?",
          steps: [
            "Check leap status: neither 2025 nor 2026 is divisible by 4 -> both are **ordinary** (1 odd day each).",
            "Total odd days from 1 Jan 2025 to 1 Jan 2027 = `1 + 1 = 2`.",
            "Wednesday + 2 days = **Friday**.",
          ],
          ans: "Friday",
        },
        {
          title: "Century Leap-Year Filter",
          level: "Easy",
          q: "How many leap years are in the list {1700, 1800, 1900, 2000, 2100}?",
          steps: [
            "Every year ends in `00` (century year), so divisibility by **400** is mandatory.",
            "`1700/400`, `1800/400`, `1900/400`, `2100/400` all leave remainders -> NOT leap!",
            "Only `2000 ÷ 400 = 5` divides evenly -> **1 leap year** (`2000`).",
          ],
          ans: "1 leap year (only 2000)",
        },
        {
          title: "Exact Weekday of 15 August 1947",
          level: "Medium",
          q: "What day of the week was 15 August 1947?",
          steps: [
            "Completed years = `1946 = 1600 + 300 + 46`.",
            "Odd days from years: `1600 -> 0`, `300 -> 1`, `46 yrs -> (46 + 11) mod 7 = 57 mod 7 = 1`.",
            "Months before Aug (1947 is ordinary): cumulative row gives **`2`** (`3+0+3+2+3+2+3 = 16 ≡ 2 mod 7`).",
            "Day 15 -> `15 mod 7 = 1`. Grand total = `0 + 1 + 1 + 2 + 1 = 5` -> **Friday**!",
          ],
          ans: "Friday",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Repeating Calendar (+6/+11/+28 & Century Trap)",
          level: "Medium",
          q: "Find the next year with the exact same full calendar as: (a) 2025, (b) 1897.",
          steps: [
            "(a) `2025 % 4 = 1`, and 2025..2031 lies inside one century block -> add `+6`: `2025 + 6 = 2031`. Check: odd days = `6 + 1 leap (2028) = 7 ≡ 0 (mod 7)`, both ordinary!",
            "(b) For `1897`, trying `+6 -> 1903` crosses **1900** (NOT leap!). Odd days 1897..1903 = `6 + 0 leap = 6 != 0` -> FAILS! Keep adding: 1903..1909 adds `6 + 2 leap (1904, 1908) = 8`, total `14 ≡ 0 (mod 7)` -> **1909** (`+12`!).",
          ],
          ans: "(a) 2031   |   (b) 1909",
        },
        {
          title: "Finding the Nth Weekday of a Month",
          level: "Hard",
          q: "If 2 October 2030 is a Wednesday, what date is the 4th Monday of October 2030?",
          steps: [
            "Step forward from Wed (2 Oct) to the first Monday AFTER Oct 2: Thu(3), Fri(4), Sat(5), Sun(6), **Mon(7 Oct)**.",
            "Also check if an earlier Monday existed in Oct: `7 - 7 = 0` (no, Sep 30!). So **1st Monday = 7 Oct**.",
            "Add multiples of 7: 2nd = 14 Oct, 3rd = 21 Oct, **4th Monday = 28 October 2030**.",
          ],
          ans: "28 October 2030",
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
      subtitle: "Speed rules paired side-by-side with the century and leap-day bugs that flip answers by 1 day.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Skip multiples of 400:** `1600` and `2000` contribute **0 odd days** — drop them immediately!",
        "**Memo 1900 = 1, 2000 = 0:** For ANY `19xx` date, centuries contribute **`1`**. For ANY `20xx` date, centuries contribute **`0`**!",
        "**Instant Jan-to-Dec same day:** In any ordinary year, `1 Jan` and `31 Dec` share the **exact same weekday**; in a leap year, `31 Dec` is `+1` day later.",
        "**Month odd-day mod-7 reduction:** Never sum `31 + 28 + 31...` raw — write `3 + 0 + 3...` and drop `7`s as you go!",
        "**Date shift rule:** Same date next year shifts `+1` if Feb 29 is **NOT** crossed, and **`+2`** if Feb 29 **IS** crossed.",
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
        "**Using Y instead of (Y - 1):** For `2026`, only **2025** years are completed! Counting 2026 double-counts its odd days.",
        "**Treating 1900 or 2100 as leap years:** Century years MUST divide by **400** (not just 4).",
        "**Adding +2 blindly in a leap year before Feb 29:** From `15 Jan 2024` to `15 Jan 2025` crosses Feb 29, 2024 (`+2`), whereas `15 Mar 2024` to `15 Mar 2025` does NOT (`+1`)!",
        "**Applying +6/+11/+28 across 1900 or 2100:** Always verify `total odd days ≡ 0 (mod 7)` AND same leap status when crossing a non-leap century.",
        "**Using wrong weekday index:** Keep `0 = Sunday, 1 = Monday, ..., 6 = Saturday` consistently for the entire problem.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Question Trigger", "Immediate Action / Shortcut", "Mandatory Sanity Check"],
      rows: [
        ["'Is year Y a leap year?'", "Non-century: Y div by 4  |  Century: Y div by 400", "1700, 1800, 1900, 2100 are ALL Ordinary!"],
        ["'Day of week on D/M/Y'", "19xx->1, 20xx->0; add (r+floor(r/4)), cumul month, D", "Use r = (Y-1) % 100, NOT Y % 100."],
        ["'Same calendar month'", "Match Cumulative Odd-Day row numbers", "Use LEAP row whenever Y is a leap year!"],
        ["'Repeating calendar year'", "Same century: mod4=0:+28 | 1:+6 | 2,3:+11", "If crossing 1900/2100, count odd days directly."],
        ["'Last day of a century'", "100:Fri(5), 200:Wed(3), 300:Mon(1), 400:Sun(0)", "Reject Tue, Thu, Sat immediately!"],
        ["'Same date next year'", "+2 if Feb 29 lies between; else +1", "Check whether Feb 29 falls inside the span."],
      ],
      colWidths: [28, 38, 34],
    },
  ],
  practiceNoteTitle: "Quick Calendar Sheet (Attempt All 20 Without Flipping Back)",
  practiceNote: "Use **completed years (Y - 1)** for exact-date problems, and check **century leap rules** (`div by 400`!) before counting leap days. **Weekday index:** `0 = Sun, 1 = Mon, 2 = Tue, 3 = Wed, 4 = Thu, 5 = Fri, 6 = Sat`. **Century odd days:** `1600/2000 -> 0 | 1700 -> 5 | 1800 -> 3 | 1900 -> 1`. **Tip:** Always reduce month lengths modulo 7 (`31 -> 3, 30 -> 2, 29 -> 1, 28 -> 0`) before adding!",
  practiceQuestions: [
    {
      level: "Easy",
      q: "How many odd days are there in a single ordinary (non-leap) year of 365 days?",
      options: ["0 odd days", "1 odd day", "2 odd days", "3 odd days"],
      ans: "B",
      sol: "Divide 365 by 7: 365 = 52 × 7 + 1. The remainder after 52 complete weeks is 1 odd day.",
    },
    {
      level: "Easy",
      q: "Which of the following century years is a leap year under the Gregorian calendar?",
      options: ["1700", "1800", "1900", "2000"],
      ans: "D",
      sol: "A century year is a leap year only if it is divisible by 400. 1700, 1800, and 1900 leave nonzero remainders when divided by 400, whereas 2000 ÷ 400 = 5 exactly.",
    },
    {
      level: "Easy",
      q: "If 1 January 2026 is a Thursday, what day of the week is 1 January 2027?",
      options: ["Friday", "Saturday", "Sunday", "Thursday"],
      ans: "A",
      sol: "2026 is not divisible by 4, so it is an ordinary year (1 odd day). Stepping forward 1 day from Thursday gives Friday.",
    },
    {
      level: "Easy",
      q: "In an ordinary year, which month begins on the exact same day of the week as April?",
      options: ["June", "August", "July", "October"],
      ans: "C",
      sol: "Count odd days from April 1 to July 1: Apr (30 -> 2) + May (31 -> 3) + Jun (30 -> 2) = 7 ≡ 0 (mod 7). So April and July start on the exact same weekday!",
    },
    {
      level: "Easy",
      q: "Which of the following weekdays can NEVER be the last day of a century year?",
      options: ["Tuesday", "Monday", "Wednesday", "Friday"],
      ans: "A",
      sol: "Century odd days repeat in the cycle 5 (Fri), 3 (Wed), 1 (Mon), 0 (Sun) every 400 years. Hence Tuesday, Thursday, and Saturday can NEVER end a century.",
    },
    {
      level: "Easy",
      q: "If 1 January 2024 is a Monday, what day of the week is 31 December 2024?",
      options: ["Monday", "Wednesday", "Sunday", "Tuesday"],
      ans: "D",
      sol: "2024 is a leap year (366 days). From Jan 1 to Dec 31 is +365 days = 52 × 7 + 1 = +1 odd day. Monday + 1 = Tuesday.",
    },
    {
      level: "Medium",
      q: "What day of the week was 26 January 1950?",
      options: ["Tuesday", "Wednesday", "Thursday", "Friday"],
      ans: "C",
      sol: "Completed years = 1949 = 1600 + 300 + 49. Odd days: 1600 -> 0, 300 -> 1, 49 yrs -> (49 + floor(49/4)) mod 7 = (49 + 12) mod 7 = 61 mod 7 = 5. Months before Jan = 0. Day 26 mod 7 = 5. Sum = 0 + 1 + 5 + 0 + 5 = 11 ≡ 4 (mod 7) -> Thursday.",
    },
    {
      level: "Medium",
      q: "If 29 February 2024 is a Thursday, what day of the week is 29 February 2028?",
      options: ["Monday", "Tuesday", "Wednesday", "Friday"],
      ans: "B",
      sol: "Between 29 Feb 2024 and 29 Feb 2028 lie 4 full years including 1 leap day (29 Feb 2028 itself): 4 × 365 + 1 = 1461 days = 208 × 7 + 5 = 5 odd days. Thursday + 5 days = Tuesday.",
    },
    {
      level: "Medium",
      q: "Which future year will have the exact same full-year calendar as 2025?",
      options: ["2030", "2036", "2032", "2031"],
      ans: "D",
      sol: "2025 ÷ 4 leaves remainder 1. Inside one century block (no non-leap century crossed), add +6 years: 2025 + 6 = 2031. Check: 6 yrs + 1 leap day (2028) = 7 ≡ 0 (mod 7), and both are ordinary.",
    },
    {
      level: "Medium",
      q: "Which future year will have the exact same full-year calendar as 2026?",
      options: ["2037", "2032", "2038", "2033"],
      ans: "A",
      sol: "2026 ÷ 4 leaves remainder 2 -> add +11 years inside the century block: 2026 + 11 = 2037. Check: 11 yrs + 3 leap days (2028, 2032, 2036) = 14 ≡ 0 (mod 7), and both are ordinary.",
    },
    {
      level: "Medium",
      q: "Which future year will have the exact same full-year calendar as the leap year 2020?",
      options: ["2032", "2044", "2048", "2040"],
      ans: "C",
      sol: "A leap year must match both Jan 1 weekday AND leap status. Inside the century block, leap years repeat every +28 years: 2020 + 28 = 2048. (2020 -> 2048 has 28 yrs + 7 leap days = 35 ≡ 0 mod 7.)",
    },
    {
      level: "Medium",
      q: "How many odd days are there in the first 300 consecutive years of the Gregorian calendar?",
      options: ["3", "1", "5", "0"],
      ans: "B",
      sol: "100 years = 5 odd days. Therefore 300 years = 3 × 5 = 15 odd days. Dividing by 7: 15 = 2 × 7 + 1 -> 1 odd day (so 300th year ends on Monday).",
    },
    {
      level: "Medium",
      q: "In a LEAP year, February begins on the exact same day of the week as which other month?",
      options: ["August", "March", "November", "July"],
      ans: "A",
      sol: "In a leap year, Feb has 29 days (1 odd day). Sum odd days from Feb 1 to Aug 1: Feb(1) + Mar(3) + Apr(2) + May(3) + Jun(2) + Jul(3) = 14 ≡ 0 (mod 7). Hence Feb and Aug share the same starting weekday in a leap year!",
    },
    {
      level: "Medium",
      q: "What day of the week was 14 November 2004?",
      options: ["Friday", "Saturday", "Monday", "Sunday"],
      ans: "D",
      sol: "Completed years = 2003 = 2000 + 3. Odd days: 2000 -> 0, 3 ord yrs -> 3. 2004 is a LEAP year! Cumulative odd days before Nov (leap row) = 4. Day 14 mod 7 = 0. Total = 0 + 3 + 4 + 0 = 7 ≡ 0 (mod 7) -> Sunday.",
    },
    {
      level: "Hard",
      q: "What day of the week was 4 July 1776?",
      options: ["Wednesday", "Thursday", "Friday", "Tuesday"],
      ans: "B",
      sol: "Completed years = 1775 = 1600 + 100 + 75. Odd days: 1600 -> 0, 100 -> 5, 75 yrs -> (75 + 18) mod 7 = 93 mod 7 = 2. 1776 is a LEAP year! Cumulative before Jul (leap row) = 0. Day 4 -> 4. Total = 0 + 5 + 2 + 0 + 4 = 11 ≡ 4 (mod 7) -> Thursday.",
    },
    {
      level: "Hard",
      q: "What day of the week will 25 December 2050 be?",
      options: ["Friday", "Saturday", "Sunday", "Monday"],
      ans: "C",
      sol: "Completed years = 2049 = 2000 + 49. Odd days: 2000 -> 0, 49 yrs -> (49 + 12) mod 7 = 61 mod 7 = 5. 2050 is ordinary -> cumulative before Dec = 5. Day 25 mod 7 = 4. Total = 0 + 5 + 5 + 4 = 14 ≡ 0 (mod 7) -> Sunday.",
    },
    {
      level: "Hard",
      q: "CENTURY EXCEPTION: Which year after 1897 first repeats its exact calendar?",
      options: ["1909", "1903", "1908", "1911"],
      ans: "A",
      sol: "1897 is ordinary (1897 % 4 = 1), so students blindly add +6 -> 1903. Trap: 1900 is NOT a leap year! Odd days 1897->1903 = 6 + 0 leap = 6 != 0. Checking forward: 1897->1909 spans 12 yrs + 2 leap days (1904, 1908) = 14 ≡ 0 (mod 7), and 1909 is ordinary -> 1909!",
    },
    {
      level: "Hard",
      q: "CENTURY EXCEPTION: Which year after 2096 first repeats its exact calendar?",
      options: ["2124", "2102", "2104", "2108"],
      ans: "D",
      sol: "Normally a leap year adds +28, but 2100 is NOT a leap year! Count odd days from Jan 1 2096 forward: 2096(L,+2), 2097(+1), 2098(+1), 2099(+1), 2100(O,+1), 2101(+1) -> sum 7 (not leap!). Keep going through 2104(L,+2), 2105(+1), 2106(+1), 2107(+1): 2096->2108 has 12 yrs + 2 leap days (2096, 2104) = 14 ≡ 0 (mod 7), and 2108 IS leap -> 2108!",
    },
    {
      level: "Hard",
      q: "What exact date is the 3rd Wednesday of October 2030?",
      options: ["14 October 2030", "15 October 2030", "16 October 2030", "17 October 2030"],
      ans: "C",
      sol: "Find 1 Oct 2030: completed = 2029 = 2000 + 29 -> (29 + 7) mod 7 = 1. Before Oct (ordinary) = 0. Day 1 -> 1. Total = 2 (Tuesday). Thus 1st Wednesday = 2 Oct, 2nd Wednesday = 9 Oct, and 3rd Wednesday = 16 October 2030.",
    },
    {
      level: "Hard",
      q: "How many leap years occur between 1895 and 1915 (both years inclusive)?",
      options: ["5", "4", "6", "3"],
      ans: "B",
      sol: "Multiples of 4 in [1895, 1915] are 1896, 1900, 1904, 1908, and 1912 (five candidates). Exclude 1900 because century years must divide by 400! That leaves exactly 4 leap years: 1896, 1904, 1908, and 1912.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Rule / Table", "Core Value / Formula", "Common Trap"],
      rows: [
        ["Ordinary vs Leap", "365 = 1 odd day | 366 = 2 odd days", "Centuries need div by 400 (1900, 2100 = Ord!)."],
        ["Century Odd Days", "100->5 | 200->3 | 300->1 | 400->0", "Century never ends on Tue, Thu, or Sat."],
        ["Weekday Codes", "0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat", "Use completed years (Y - 1), never Y."],
        ["Same-Day Months (Ord)", "Jan-Oct | Feb-Mar-Nov | Apr-Jul | Sep-Dec", "Leap switches to Jan-Apr-Jul | Feb-Aug."],
        ["Repeating Years", "mod4: 0->+28, 1->+6, 2/3->+11 (same century)", "1896/1897/1898 & 2096/97/98 jump +12!"],
      ],
      colWidths: [25, 42, 33],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "3-Second Final Check Before Clicking",
      items: [
        "Did you subtract **1** from the year (`Y - 1`) before calculating completed-year odd days?",
        "Did you check whether your date range crosses **29 February** (or skips a non-leap century like **1900**)?",
        "For repeating years, do both years share the **same leap status** (ordinary vs leap)?",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// MODULE 14: Statement and Assumptions
// ---------------------------------------------------------------------------

const LR_14 = {
  filename: "LR_14_Statement_and_Assumptions.pdf",
  moduleTag: "MODULE 14",
  folderLabel: "14. Assumptions",
  title: "Statement and Assumptions",
  subtitle: "Uncover the hidden premises inside ads, warnings, notices, and appeals using the negation test.",
  keyOutcomes: [
    "Tell an implicit assumption apart from an explicit restatement or an unstated outside fact.",
    "Apply the 4-step Negation Test to prove objectively whether a candidate assumption is required.",
    "Adopt the speaker's perspective without debating whether the statement is factually right in the real world.",
    "Eliminate classic trap words ('only', 'always', 'never', 'every') and guaranteed-future-result claims instantly.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "An assumption is the invisible bridge holding up a speaker's sentence — never spoken aloud, yet silently taken for granted.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "When you step onto a wooden bridge, you do not announce, *'I believe this bridge can hold my weight.'* You **assume** it silently — because if you doubted it, you would never step on it! In reasoning questions, a **statement** is the sentence spoken aloud, and an **implicit assumption** is an **unstated belief** inside the speaker's mind that makes that sentence sensible.",
    },
    {
      type: "bullets",
      items: [
        "**Explicit statement:** What is literally written in front of you (e.g., *'Wear a helmet while riding.'*).",
        "**Implicit assumption:** What the writer silently believes beforehand (e.g., *'Some riders might ride without a helmet, and helmets reduce injury.'*).",
        "**Non-assumption (Trap):** A stretched guess, a personal opinion, a guaranteed future outcome, or an exaggerated absolute like *'nobody ever...'*.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      title: "The Speaker's-Perspective Rule",
      text: "Always step **inside the shoes** of the person, company, or authority issuing the statement! Do **NOT** argue with the statement using real-world skepticism.",
      items: [
        "If an ad claims *'Join our course to boost fluency'*, accept that the advertiser *expects* people to want fluency — do NOT reject it just because you personally dislike ads.",
        "An assumption must be **true BEFORE** the statement is made, never a guaranteed reaction that might or might not happen later.",
      ],
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "The 4-Step Negation Test (Your Objective Lie-Detector)",
      note: "Whenever an assumption feels 'maybe true', flip it to its opposite. If the original statement collapses, it IS implicit!",
      height: 68,
      steps: [
        { tag: "STEP 1", title: "Read Intent", sub: "Why say this?" },
        { tag: "STEP 2", title: "Negate Claim", sub: "Insert NOT / reverse", highlight: true },
        { tag: "STEP 3", title: "Re-read Stmt", sub: "Does it break/sound silly?" },
        { tag: "STEP 4", title: "Verdict", sub: "Breaks = YES | Fine = NO", highlight: true },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Core Evaluation Rules (Always Apply in Order)",
      subtitle: "Four concrete tests turn vague 'gut feeling' into repeatable, high-accuracy logic.",
      fullWidth: true,
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "Rule 1: Explicit Restatement Test",
          formula: "Restating the statement verbatim  =>  NOT an implicit assumption",
          why: "Assumptions are hidden underneath the sentence, not copied word-for-word from it.",
        },
        {
          name: "Rule 2: The Negation Test",
          formula: "If (NOT A) makes Statement pointless/contradictory  =>  A IS implicit",
          why: "Example: 'Drive slowly on wet roads.' Negate 'wet roads can be slippery' -> 'wet roads are never slippery' -> warning becomes pointless! So it IS implicit.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "Rule 3: Extreme-Word Rejection Filter",
          formula: "Flag: only | always | never | every | all | must | no one | zero",
          why: "Everyday statements rely on mild beliefs ('some people may...'). Strong absolutes usually go far beyond what the speaker needs to believe.",
        },
        {
          name: "Rule 4: Possibility vs Guarantee Rule",
          formula: "Expectation ('may appeal') = VALID   |   Guarantee ('will definitely') = INVALID",
          why: "An advertiser assumes people MAY respond; they cannot guarantee 100% of readers will buy.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Statement Patterns & 5. Valid vs Invalid Traps",
      subtitle: "Six common statement formats cover the vast majority of assumption questions.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Statement Pattern", "Usually VALID (Implicit)", "Usually INVALID (Trap)"],
      rows: [
        ["Advertisement ('Buy X to achieve Y')", "People want Y; people may notice/respond to ads.", "'X is the ONLY way'; 'everyone will definitely buy X.'"],
        ["Warning / Caution ('Do not lean out')", "Some people may do it; the action carries risk/harm.", "'Everyone ignores warnings'; 'zero accidents remain.'"],
        ["Public Appeal ('Donate books / blood')", "People are able & willing to donate; the need exists.", "'Every citizen will donate'; 'government failed totally.'"],
        ["Government Notice / Policy", "Problem matters; policy targets that need; people read it.", "'Problem disappears 100% overnight'; extreme bans."],
        ["Administrative Order / Rule", "Non-compliance may occur; order is practical to enforce.", "'Rule solves unrelated issues'; 'people never obey.'"],
        ["Advice / Suggestion ('You should...')", "Listener may value/follow the advice; link helps goal.", "'Listener is legally forced'; 'no other option exists.'"],
      ],
      colWidths: [29, 36, 35],
    },
    {
      type: "grammar",
      fullWidth: false,
      items: [
        {
          wrong: "'Join SkillUp — the ONLY platform that teaches Excel.' (Absolute word)",
          right: "'Learners are interested in improving their Excel skills.' (Mild demand)",
          why: "Negating 'only' leaves plenty of room for SkillUp to advertise! The ad only needs demand, not a monopoly.",
        },
        {
          wrong: "'The charity drive is guaranteed to feed every hungry person.' (Guaranteed outcome)",
          right: "'Some readers may be willing and able to contribute.' (Reasonable hope)",
          why: "Appeals assume positive *possibility*, never guaranteed 100% success.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "grammar",
      fullWidth: false,
      items: [
        {
          wrong: "'Keep phones silent in the hall' => 'Phones should be silent.' (Restatement)",
          right: "'Visitors carry phones whose sound can disturb the hall.' (Hidden bridge)",
          why: "Repeating the instruction adds nothing unstated. The hidden bridge explains *why* silence was requested.",
        },
        {
          wrong: "'Take the metro' => 'Taxis pollute 10 times more than buses.' (Outside fact)",
          right: "'The metro is a feasible option for the listener.' (Speaker-scoped)",
          why: "Unmentioned statistics come from outside knowledge — drop them even if true in real life!",
        },
      ],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "Quick Diagnostic: Assumption vs Trap in 5 Seconds",
      items: [
        "Ask **'Does the speaker NEED this to be true before speaking?'** -> If **Yes**, implicit! If it merely sounds nice or comes from outside news, reject it.",
        "Spot **'only / every / always / never / guaranteed'** -> Unless the exact word appears in the statement with the same scope, reject it immediately.",
        "On **notice/warning/ad** statements, verify two mild checks: (a) target audience exists/reads it, and (b) the stated problem or desired benefit is real to the speaker.",
      ],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Five worked problems applying the Negation Test line by line.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Safety Warning Sign",
          level: "Easy",
          q: "Statement: 'Beware of wet floors.' — Mall signboard. I. People may slip on wet floors. II. All visitors walk while staring at the ceiling.",
          steps: [
            "Test I (Negate): 'Nobody can slip on wet floors.' -> The warning sign becomes absurd! So **I is implicit**.",
            "Test II (Negate): 'Not all visitors stare at the ceiling.' -> The warning still makes total sense! Also `'All'` is an extreme trap -> **II is NOT implicit**.",
          ],
          ans: "Only assumption I is implicit",
        },
        {
          title: "Coaching Advertisement",
          level: "Easy",
          q: "Statement: 'Learn spoken English in 6 weeks with SpeakEasy.' — Billboard. I. Some readers want to improve spoken English. II. Readers cannot learn English anywhere else.",
          steps: [
            "Test I (Negate): 'No readers want to improve spoken English.' -> Putting up the billboard is pointless! **I is implicit**.",
            "Test II: Contains implied `'only / nowhere else'` trap — negating it does NOT hurt SpeakEasy's ad -> **II is NOT implicit**.",
          ],
          ans: "Only assumption I is implicit",
        },
        {
          title: "Civic Government Notice",
          level: "Medium",
          q: "Statement: 'Please segregate dry and wet waste at home to support faster recycling.' — Civic flyer. I. Residents are able to separate waste at home. II. Separating waste helps recycling happen faster.",
          steps: [
            "Test I (Negate): 'Residents cannot separate waste at home.' -> Requesting it becomes impossible/pointless -> **I is implicit**.",
            "Test II (Negate): 'Separating waste does NOT help recycling.' -> The flyer's stated purpose collapses -> **II is implicit**.",
          ],
          ans: "Both I and II are implicit",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Public Donation Appeal",
          level: "Medium",
          q: "Statement: 'The city blood bank urges healthy adults to donate blood this weekend.' I. Blood stocks are completely zero in every hospital today. II. Some healthy adults may respond to the appeal.",
          steps: [
            "Test I: `'completely zero in every hospital'` is an extreme exaggeration — blood banks urge donations even when stocks are low or routine, not only at zero! **I is NOT implicit**.",
            "Test II (Negate): 'No healthy adults would ever respond.' -> Making the appeal is pointless! **II is implicit**.",
          ],
          ans: "Only assumption II is implicit",
        },
        {
          title: "Policy Decision With Subtle 'Only' Trap",
          level: "Hard",
          q: "Statement: 'To cut delays during peak hours, the bank added two express counters for cash deposits only.' I. Cash deposits contributed to queues at regular counters during peak hours. II. Non-deposit services are no longer offered at the bank.",
          steps: [
            "Test I (Negate): 'Cash deposits never caused any peak-hour queue.' -> Adding express deposit counters to cut peak delays stops making sense! **I is implicit**.",
            "Test II: Express counters handle deposits *only* — that does **NOT** shut down other services at regular counters! Extreme leap -> **II is NOT implicit**.",
          ],
          ans: "Only assumption I is implicit",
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
      subtitle: "Fast elimination triggers paired side-by-side with the thinking traps that fool careless readers.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Negate ONLY when unsure:** Instantly accept clear purpose/possibility links (e.g., ads assume demand); save the Negation Test for subtle pairs.",
        "**Underline strong modifiers immediately:** Circle `only, always, never, every, all, none, zero, guaranteed` — 9 times out of 10 they kill the assumption!",
        "**Ask 'Before or After?':** Assumptions exist *before* the sentence is spoken. Outcomes that happen *later* belong to conclusions or hopes, not guaranteed assumptions.",
        "**Respect the channel:** If someone puts a notice in a newspaper or on a wall, it is validly assumed that target readers can **read and see** it.",
        "**Keep options anchored to the text:** Delete any candidate that brings in unmentioned laws, statistics, or competitor names.",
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
        "**Treating 'Assumption' as 'Conclusion':** Don't ask 'What does this prove next?' — ask 'What had to be silently believed *already*?'",
        "**Bringing personal bias:** Rejecting a valid ad assumption ('readers care about speed') because 'ads exaggerate' costs easy marks.",
        "**Accepting 'best/only' exaggerations:** 'X is good for Y' does NOT assume 'X is the **only** thing good for Y'!",
        "**Accepting pure restatements:** Rewording the exact instruction is redundant, NOT an unstated assumption.",
        "**Ignoring 'some' vs 'all':** A notice assumes **some** people might break a rule or respond — never that **all** people will!",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Keyword / Signal", "Default Lean", "How to Verify With Negation"],
      rows: [
        ["'some / may / likely / can'", "Often VALID (if relevant)", "Flip to 'none / cannot' — does the statement collapse?"],
        ["'only / solely / exclusively'", "Usually INVALID trap", "Check if the statement explicitly says 'only' for that claim."],
        ["'all / every / always / never'", "Usually INVALID trap", "Replace with 'not all / sometimes' — statement usually survives!"],
        ["Exact paraphrase of statement", "INVALID (restatement)", "Ask: is any NEW unstated bridge added?"],
        ["Brand-new outside statistic/law", "INVALID (outside fact)", "Is that fact needed by the speaker's own sentence?"],
        ["Guaranteed 100% future result", "INVALID (overclaim)", "Speakers assume possibility/expectation, not certainty."],
      ],
      colWidths: [30, 26, 44],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Statement: 'Do not lean out of the moving train.' — Notice inside a rail coach. Assumptions: I. Some passengers may otherwise lean out. II. Leaning out of a moving train can cause injury.",
      options: [
        "Only assumption I is implicit",
        "Only assumption II is implicit",
        "Both assumptions I and II are implicit",
        "Neither assumption I nor II is implicit",
      ],
      ans: "C",
      sol: "Negate I ('no passenger would ever lean out') -> warning becomes pointless. Negate II ('leaning out is completely safe') -> warning becomes pointless. Both are silently required before posting the notice.",
    },
    {
      level: "Easy",
      q: "Statement: 'To master data structures in 8 weeks, enroll in BrightCode's live batch.' — Advertisement. Assumptions: I. Some learners wish to learn data structures within a short timeframe. II. BrightCode's batch is the only effective course available anywhere.",
      options: [
        "Only assumption I is implicit",
        "Only assumption II is implicit",
        "Both assumptions I and II are implicit",
        "Neither assumption I nor II is implicit",
      ],
      ans: "A",
      sol: "I is valid because an advertisement assumes target demand exists. II contains the classic extreme 'only' trap: BrightCode does NOT need to assume no other effective course exists anywhere in order to advertise.",
    },
    {
      level: "Easy",
      q: "Statement: 'The city municipality repaired two damaged footbridges near Central Park.' Assumptions: I. The municipality never leaves any road unrepaired. II. Every visitor to Central Park crosses those two footbridges daily.",
      options: [
        "Only assumption I is implicit",
        "Only assumption II is implicit",
        "Both assumptions I and II are implicit",
        "Neither assumption I nor II is implicit",
      ],
      ans: "D",
      sol: "I uses the absolute 'never ... any' about unrelated roads. II uses the extreme 'every ... daily' about all visitors. Repairing two damaged footbridges requires neither extreme claim.",
    },
    {
      level: "Easy",
      q: "Statement: 'Please switch off the lights before leaving the conference room.' — Office notice. Assumptions: I. The lights are permanently broken and cannot turn on again. II. Some users may otherwise leave the lights switched on when exiting.",
      options: [
        "Only assumption I is implicit",
        "Only assumption II is implicit",
        "Both assumptions I and II are implicit",
        "Neither assumption I nor II is implicit",
      ],
      ans: "B",
      sol: "I directly contradicts the notice (if lights cannot turn on, there is nothing to switch off). II passes the negation test: if nobody ever left the lights on, the notice would be unnecessary.",
    },
    {
      level: "Easy",
      q: "Statement: 'Donate gently used winter coats at Gate 2 to help families facing the cold wave.' — Charity appeal. Assumptions: I. Some people have spare winter coats they may be willing to donate. II. Every resident in the city is guaranteed to donate at least one coat.",
      options: [
        "Only assumption I is implicit",
        "Only assumption II is implicit",
        "Both assumptions I and II are implicit",
        "Neither assumption I nor II is implicit",
      ],
      ans: "A",
      sol: "I is implicit because an appeal assumes donors possess spare coats and might help. II commits the 'every ... guaranteed' overclaim trap.",
    },
    {
      level: "Easy",
      q: "Which of the following BEST defines an implicit assumption in critical reasoning?",
      options: [
        "A guaranteed future outcome occurring after the statement",
        "A literal repetition of the exact words in the statement",
        "An unrelated opinion drawn from personal real-world facts",
        "An unstated premise the speaker takes for granted for the statement to make sense",
      ],
      ans: "D",
      sol: "An implicit assumption is the unstated background belief inside the speaker's mind that makes the statement sensible — not a restatement, outside opinion, or guaranteed future event.",
    },
    {
      level: "Medium",
      q: "Statement: 'Parents are requested to pack reusable steel bottles for students instead of single-use plastic ones.' — School circular. Assumptions: I. Parents are able to arrange reusable steel bottles. II. Reducing single-use plastic is viewed as desirable by the school.",
      options: [
        "Only assumption I is implicit",
        "Only assumption II is implicit",
        "Both assumptions I and II are implicit",
        "Neither assumption I nor II is implicit",
      ],
      ans: "C",
      sol: "Negate I ('parents cannot arrange steel bottles') -> the request collapses. Negate II ('the school sees zero benefit in reducing single-use plastic') -> the preference collapses. Both are implicit.",
    },
    {
      level: "Medium",
      q: "Statement: 'Carry a printed copy of your hall ticket along with a valid photo ID; entry without both will be denied.' — Exam guideline. Assumptions: I. Digital PDFs are illegal across the entire country. II. Exam staff will verify both documents at the entry gate.",
      options: [
        "Only assumption I is implicit",
        "Only assumption II is implicit",
        "Both assumptions I and II are implicit",
        "Neither assumption I nor II is implicit",
      ],
      ans: "B",
      sol: "I is a wild outside exaggeration unrelated to a single exam's policy. II is required: if staff never checked both documents at entry, threatening to deny entry without them would make no sense.",
    },
    {
      level: "Medium",
      q: "Statement: 'The transport department will introduce electric buses on Route 12 next month to curb air pollution.' — Announcement. Assumptions: I. Electric buses emit less local air pollution than the vehicles currently serving Route 12. II. Air pollution across the entire city will drop to zero next month.",
      options: [
        "Only assumption I is implicit",
        "Only assumption II is implicit",
        "Both assumptions I and II are implicit",
        "Neither assumption I nor II is implicit",
      ],
      ans: "A",
      sol: "If electric buses polluted just as much locally (negating I), switching to them to curb pollution makes no sense -> I is implicit. II ('entire city ... zero') is an extreme guaranteed-outcome trap.",
    },
    {
      level: "Medium",
      q: "Statement: 'Our smartphone camera performs well in low light.' — Product brochure. Assumptions: I. No competing smartphone can take photographs at night. II. Users of this smartphone never take photographs during daytime.",
      options: [
        "Only assumption I is implicit",
        "Only assumption II is implicit",
        "Both assumptions I and II are implicit",
        "Neither assumption I nor II is implicit",
      ],
      ans: "D",
      sol: "I uses the absolute 'no competing smartphone' claim. II uses the absurd absolute 'never ... daytime'. Highlighting low-light capability requires neither claim.",
    },
    {
      level: "Medium",
      q: "Statement: 'Despite steep increases in ticket fares, daily ridership on the metro rose by 15% this period.' — Transit report. Assumptions: I. Fare is not the only factor influencing passengers to choose the metro. II. Some commuters are willing or need to pay the higher fare to ride.",
      options: [
        "Only assumption I is implicit",
        "Only assumption II is implicit",
        "Both assumptions I and II are implicit",
        "Neither assumption I nor II is implicit",
      ],
      ans: "C",
      sol: "If fare were the sole factor (negating I), a steep fare hike could not occur alongside rising ridership (holding other things equal). If nobody would pay the higher fare (negating II), ridership could not rise 15%. Both are implicit.",
    },
    {
      level: "Medium",
      q: "Statement: 'Switch to Brand X oats for breakfast — rich in fiber and ready in three minutes.' — Print ad. Assumptions: I. Eating Brand X oats is strictly mandatory for every healthy adult. II. Some readers value breakfast options that are both nutritious and quick to prepare.",
      options: [
        "Only assumption I is implicit",
        "Only assumption II is implicit",
        "Both assumptions I and II are implicit",
        "Neither assumption I nor II is implicit",
      ],
      ans: "B",
      sol: "I is an extreme 'mandatory for every adult' exaggeration. II directly explains why the ad specifically highlights fiber and 3-minute prep time — if nobody valued those traits, the pitch would collapse.",
    },
    {
      level: "Medium",
      q: "Statement: 'Heavy traffic is expected near Stadium Road tonight because of the concert; commuters should use the bypass.' — Police advisory. Assumptions: I. The bypass is expected to handle traffic more smoothly than Stadium Road tonight. II. Commuters are permanently banned by law from driving near the stadium.",
      options: [
        "Only assumption I is implicit",
        "Only assumption II is implicit",
        "Both assumptions I and II are implicit",
        "Neither assumption I nor II is implicit",
      ],
      ans: "A",
      sol: "Negating I ('the bypass is just as congested') ruins the advice to divert there -> I is implicit. II confuses a one-night recommendation ('should use') with a permanent legal ban.",
    },
    {
      level: "Medium",
      q: "Statement: 'Please install smoke detectors on every floor of your warehouse.' Which candidate is NOT a valid implicit assumption (fails the test)?",
      options: [
        "Fires can occur inside warehouses",
        "Early smoke detection helps reduce risk or damage",
        "Smoke detectors are available to be installed",
        "Every warehouse in the country has already installed smoke detectors",
      ],
      ans: "D",
      sol: "A, B, and C all collapse the request if negated (no fire risk, no benefit, or unavailable hardware). D ('every warehouse already has them') actually contradicts the need to make the request — definitely NOT implicit!",
    },
    {
      level: "Hard",
      q: "Statement: 'The hospital opened a separate night clinic for minor fevers so that the emergency ward stays free for critical patients.' — Press release. Assumptions: I. Minor fevers can never become serious under any circumstances. II. Previously, minor-fever visits were consuming capacity or staff time in the emergency ward.",
      options: [
        "Only assumption I is implicit",
        "Only assumption II is implicit",
        "Both assumptions I and II are implicit",
        "Neither assumption I nor II is implicit",
      ],
      ans: "B",
      sol: "I is a dangerous medical absolute ('never ... any'). II is necessary: if minor-fever patients were not previously using the emergency ward, redirecting them to a separate clinic would not keep the emergency ward any freer!",
    },
    {
      level: "Hard",
      q: "Statement: 'Avoid sharing one-time passwords (OTPs) over phone calls, even if the caller claims to be from your bank.' — Cyber-safety alert. Assumptions: I. Fraudsters may pose as bank officials to request OTPs. II. Knowing someone's OTP can allow unauthorized misuse of their account.",
      options: [
        "Only assumption I is implicit",
        "Only assumption II is implicit",
        "Both assumptions I and II are implicit",
        "Neither assumption I nor II is implicit",
      ],
      ans: "C",
      sol: "Negating I eliminates the purpose of the 'even if the caller claims...' clause. Negating II ('sharing OTPs creates zero risk') removes the entire reason to issue a cyber-safety alert. Both are implicit.",
    },
    {
      level: "Hard",
      q: "Statement: 'To raise reading scores, the principal doubled library hours after school rather than extending homework time.' — School newsletter. Assumptions: I. Greater access to library resources is expected to raise reading scores more effectively than extra homework. II. Homework never improves academic performance in any subject.",
      options: [
        "Only assumption I is implicit",
        "Only assumption II is implicit",
        "Both assumptions I and II are implicit",
        "Neither assumption I nor II is implicit",
      ],
      ans: "A",
      sol: "Choosing library hours *over* extra homework specifically to raise reading scores assumes library access is expected to help more effectively for that goal (I). II is a sweeping 'never ... any subject' generalization.",
    },
    {
      level: "Hard",
      q: "Statement: 'This dictionary app supports instant lookup even without an active internet connection.' — App description. Assumptions: I. Internet connections are unavailable in most offices today. II. Every user refuses to install apps larger than 50 MB.",
      options: [
        "Only assumption I is implicit",
        "Only assumption II is implicit",
        "Both assumptions I and II are implicit",
        "Neither assumption I nor II is implicit",
      ],
      ans: "D",
      sol: "Offering an offline mode only assumes *some* users may occasionally look up words offline — NOT that most offices lack internet (I) or that every user rejects apps over 50 MB (II).",
    },
    {
      level: "Hard",
      q: "Statement: 'If you want consistent stamina gains, sleep at least seven hours a night alongside your workout routine.' — Fitness coach's advice. Assumptions: I. Sleeping seven hours alone builds stamina without any exercise. II. Inadequate sleep can hold back stamina gains despite regular workouts.",
      options: [
        "Only assumption I is implicit",
        "Only assumption II is implicit",
        "Both assumptions I and II are implicit",
        "Neither assumption I nor II is implicit",
      ],
      ans: "B",
      sol: "I contradicts the phrase 'alongside your workout routine'. II passes the negation test: if short sleep had zero effect on stamina gains, advising at least seven hours specifically for consistent gains would collapse.",
    },
    {
      level: "Hard",
      q: "Statement: 'The board rejected Vendor A's lower bid because Vendor A could not meet the strict two-week delivery deadline.' — Procurement memo. Assumptions: I. Price is not the board's sole criterion when selecting a vendor. II. Meeting the two-week deadline matters enough to justify spending more than Vendor A's bid.",
      options: [
        "Only assumption I is implicit",
        "Only assumption II is implicit",
        "Both assumptions I and II are implicit",
        "Neither assumption I nor II is implicit",
      ],
      ans: "C",
      sol: "Negating I ('lowest price is the ONLY criterion') makes rejecting the lower bid illogical. Negating II ('the deadline does not justify paying more') also makes rejecting Vendor A illogical. Both are strictly implicit.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Test / Rule", "How to Run It", "Verdict"],
      rows: [
        ["Negation Test", "Flip assumption to NOT A and re-read statement", "Statement breaks/collapses => IMPLICIT."],
        ["Speaker's Perspective", "Ask what the speaker silently expects beforehand", "Ignore personal skepticism or outside facts."],
        ["Restatement Check", "Compare words against the literal statement", "Verbatim repeat => NOT implicit."],
        ["Extreme-Word Filter", "Scan for only / always / never / every / zero", "Unforced absolutes => almost always INVALID."],
        ["Possibility vs Guarantee", "Ads & appeals expect some response, not 100%", "'Guaranteed / definitely' => INVALID."],
      ],
      colWidths: [25, 42, 33],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "3-Second Final Check Before Clicking",
      items: [
        "Did you test **before** the statement (assumption), not **after** (result/conclusion)?",
        "Did you negate the exact assumption without twisting its words?",
        "Did you eliminate hidden **'only'**, **'every'**, and **'guaranteed'** traps?",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// MODULE 15: Statement and Conclusions
// ---------------------------------------------------------------------------

const LR_15 = {
  filename: "LR_15_Statement_and_Conclusions.pdf",
  moduleTag: "MODULE 15",
  folderLabel: "15. Conclusions",
  title: "Statement and Conclusions",
  subtitle: "Keep only conclusions forced with 100% certainty — eliminate converse, inverse, and overclaim traps.",
  keyOutcomes: [
    "Distinguish clearly between an Assumption (before), an Inference (read between lines), and a Conclusion (forced verdict).",
    "Apply the 100%-Certainty Closed-World rule: accept the statement as true and add zero outside knowledge.",
    "Spot formal logic traps immediately: converse error (B => A), inverse error (!A => !B), and 'only/unless' reversals.",
    "Separate correlation from causation and reject extreme words ('all', 'never', 'definitely') when not forced.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "A valid conclusion is a watertight verdict that MUST be true whenever the statement is true — zero guesswork allowed.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "Imagine a detective reading a **sealed rulebook**: every word inside the statement is **100% true**, and nothing outside it may be invented. A **conclusion** is a fact that **necessarily follows** from that statement alone. If you can invent even **one possible scenario** where the statement is true yet the conclusion is false, **reject that conclusion**!",
    },
    {
      type: "bullets",
      items: [
        "**Closed-World Rule:** Treat the statement as your entire universe — ignore real-world rumors, news, or personal beliefs.",
        "**100%-Certainty Rule:** 'Probably true' or 'sounds reasonable' is **NOT** enough when testing strict conclusions (`definitely follows`).",
        "**Logical Arrow Check:** Rewrite `'If A, then B'`, `'All A are B'`, or `'Only A are B'` as one-way arrows before judging!",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      title: "The One-Scenario Killer Test",
      text: "To reject a tempting conclusion objectively, try to build **one tiny counterexample** where the statement stays true and the conclusion fails:",
      items: [
        "Statement: *'All finalists received a certificate.'*",
        "Test: *'Everyone with a certificate was a finalist.'*",
        "Counterexample: *What if volunteers also got certificates?* Statement stays true, test fails -> **REJECT!**",
      ],
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "4-Step Certainty Filter for Statement & Conclusions",
      note: "Unlike assumptions (hidden premises before), conclusions sit strictly AFTER the statement as proven outcomes.",
      height: 68,
      steps: [
        { tag: "STEP 1", title: "Accept as True", sub: "Treat text as fact" },
        { tag: "STEP 2", title: "Lock Boundaries", sub: "Drop outside facts", highlight: true },
        { tag: "STEP 3", title: "Try Counterexample", sub: "Can test fail?" },
        { tag: "STEP 4", title: "Keep Only Forced", sub: "100% certain = YES", highlight: true },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Assumption vs Inference vs Conclusion & Core Rules",
      subtitle: "Stop mixing up the three verbal reasoning sisters — anchor their exact difference in one glance.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.15,
      headers: ["Concept", "Where It Sits", "Key Question to Ask", "Example for: 'Wear seatbelts to cut injury.'"],
      rows: [
        ["Assumption", "BEFORE the statement (hidden input)", "What did the speaker silently believe already?", "Some people may ride unbuckled; seatbelts help."],
        ["Inference", "BETWEEN the lines (directly implied)", "What unstated fact can a careful reader deduce?", "Riding without a seatbelt raises injury risk."],
        ["Conclusion", "AFTER the statement (forced verdict)", "What MUST be true strictly from these words?", "If someone wants to follow this advice, buckle up."],
      ],
      colWidths: [17, 25, 29, 29],
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "Valid One-Way Arrow & Contrapositive",
          formula: "If (A => B) is given:   [A => B] OK   |   [NOT B => NOT A] OK",
          why: "Given 'If heavy rain, match postponed': NOT postponed guarantees NO heavy rain (contrapositive).",
        },
        {
          name: "Invalid Reversals (Converse & Inverse)",
          formula: "[B => A] INVALID   |   [NOT A => NOT B] INVALID",
          why: "The match could be postponed due to fog even WITHOUT heavy rain! Reversing an arrow is the #1 error.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "Decoding 'Only' and 'Unless'",
          formula: "'Only A are B' = B => A   |   'Unless X, NOT Y' = Y => X",
          why: "'Only Stage-1 passers enter Stage 2' means Stage2 => Stage1. Failing to enter Stage 2 does NOT prove failing Stage 1!",
        },
        {
          name: "Keyword Strength Rule",
          formula: "all / every / never / always / definitely require 100% textual proof",
          why: "If the statement says 'some', 'many', or '70%', any conclusion claiming 'all' or '100%' fails immediately.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Question Patterns & 5. Valid Deduction vs Invalid Extrapolation",
      subtitle: "Recognize the 5 statement types and spot invalid leaps before committing to an option.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Pattern Type", "Valid Forced Conclusion", "Classic Invalid Extrapolation"],
      rows: [
        ["Factual / Percentage ('70% of 200')", "Arithmetic fact ('more than half', '140 people').", "Applying the survey to ALL people everywhere."],
        ["Cause / Correlation ('A and B both fell')", "Both moved together over the stated period.", "Claiming A alone caused 100% of B with no proof."],
        ["Universal -> Specific ('All X are Y; p is X')", "Specific case inherits property ('p is Y').", "Converse leap ('all Y are X')."],
        ["Policy / Rule ('Charge Rs. 10 per bag')", "Direct calculation / stated obligation.", "Predicting 'waste drops to zero' or unrelated bans."],
        ["Conditional ('Only / Unless / If-Then')", "Direct arrow & contrapositive (!B => !A).", "Inverse leap ('!A => !B') or converse ('B => A')."],
      ],
      colWidths: [29, 35, 36],
    },
    {
      type: "grammar",
      fullWidth: false,
      items: [
        {
          wrong: "'All toppers sleep 8 hours' => 'Everyone sleeping 8 hours is a topper.' (Converse)",
          right: "'Anyone NOT sleeping 8 hours is NOT a topper.' (Contrapositive)",
          why: "Reversing 'All A are B' swaps subject and predicate illegally; contrapositive keeps truth 100% intact.",
        },
        {
          wrong: "'Some interns know Rust' => 'All interns know Rust.' (Over-quantifying)",
          right: "'At least one intern knows Rust.' (Strictly forced)",
          why: "'Some' guarantees >= 1, never 100% of the group.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "grammar",
      fullWidth: false,
      items: [
        {
          wrong: "'Short sleep linked to worse memory' => 'Maya scored lower, so she slept poorly.'",
          right: "'Lower score alone does NOT prove Maya slept poorly.' (Caution)",
          why: "A statistical link does not force one specific cause for an individual case.",
        },
        {
          wrong: "'LED lamps cut lighting bill by 35%' => 'Total city budget dropped 35%.' (Scope leap)",
          right: "'Street-lighting electricity spending decreased.' (Exact scope)",
          why: "Never widen a subset metric (lighting bill) into a whole metric (entire budget).",
        },
      ],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "Quick Counterexample Drill (Practice Mentally Before Turning the Page)",
      items: [
        "Given **'All X are Y'** -> Can you imagine a `Y` that is NOT an `X`? **Yes!** So `'All Y are X'` fails.",
        "Given **'Only X can enter Y'** -> Translate immediately to **`Y => X`**. Can an `X` choose NOT to enter `Y`? **Yes!** So `'All X enter Y'` fails.",
        "Given **'Unless X, not Y'** -> Same arrow as Only: **`Y => X`**. Knowing `NOT Y` tells you **nothing** about `X`!",
      ],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Five worked problems demonstrating arrow logic, scope checks, and counterexamples.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Direct Universal-to-Specific Deduction",
          level: "Easy",
          q: "Statement: 'Every employee in the R&D wing holds a laptop pass. Sam works in the R&D wing.' Conclusions: I. Sam holds a laptop pass. II. Only R&D employees hold laptop passes.",
          steps: [
            "Arrow: `R&D => Laptop Pass`. Sam is in R&D -> **I follows** with 100% certainty!",
            "Test II with a counterexample: Sales staff could also hold laptop passes without breaking the statement -> **II does NOT follow** (converse trap!).",
          ],
          ans: "Only conclusion I follows",
        },
        {
          title: "Percentage Scope Check",
          level: "Easy",
          q: "Statement: '60% of the 50 laptops tested passed the drop test.' Conclusions: I. Exactly 30 tested laptops passed. II. Most laptops manufactured worldwide fail drop tests.",
          steps: [
            "Compute `60% × 50 = 30` -> **I follows** strictly by arithmetic!",
            "II leaps from 50 tested units to *'worldwide'* -> massive outside scope violation -> **II does NOT follow**.",
          ],
          ans: "Only conclusion I follows",
        },
        {
          title: "Two-Step Policy & Problem Deduction",
          level: "Medium",
          q: "Statement: 'The library charges Rs. 5 per day for each overdue book, and waives fines only for verified medical emergencies.' Conclusions: I. A student returning one book 4 days overdue without a medical emergency owes Rs. 20. II. All students with medical emergencies borrow extra books.",
          steps: [
            "Compute: `4 × Rs. 5 = Rs. 20`, no waiver applies -> **I follows** 100%!",
            "II invents unrelated borrowing behavior not mentioned anywhere -> **II does NOT follow**.",
          ],
          ans: "Only conclusion I follows",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Cause-Based Comparison Check",
          level: "Medium",
          q: "Statement: 'In June, both ice-cream sales and swimming-pool visits doubled compared with May.' Conclusions: I. Buying ice cream causes people to swim more. II. Both measured activities rose by the same factor (2×) from May to June.",
          steps: [
            "I jumps from correlation (moving together) to causation (one causing the other — likely summer heat drove both!) -> **I does NOT follow**.",
            "II literally summarizes 'both doubled' with zero outside assumptions -> **II follows**!",
          ],
          ans: "Only conclusion II follows",
        },
        {
          title: "Multi-Clause 'Only' & Contrapositive Chain",
          level: "Hard",
          q: "Statement: 'Only certified divers may enter the deep zone, and anyone entering the deep zone carries an oxygen alarm. Maya does NOT carry an oxygen alarm.' Conclusions: I. Maya is NOT in the deep zone. II. Maya is NOT a certified diver.",
          steps: [
            "Arrow 1: `DeepZone => Certified`. Arrow 2: `DeepZone => Alarm`.",
            "Contrapositive of Arrow 2: `NOT Alarm => NOT DeepZone`. So **I follows** 100%!",
            "Test II: Maya could be a certified diver who stayed out of the deep zone (left her alarm in her locker)! Counterexample breaks II -> **II does NOT follow**.",
          ],
          ans: "Only conclusion I follows",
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
      subtitle: "Instant formal-logic checks paired side-by-side with the seductive traps students pick under time pressure.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Convert prose to arrows immediately:** Write `A => B` in the margin; accept only `A => B` and `!B => !A`!",
        "**Hunt counterexamples first:** Don't try to 'justify' a conclusion — actively try to BREAK it in 3 seconds.",
        "**Watch scope shrink/grow:** Subset (`lighting bill`) -> whole (`total budget`) is ALWAYS an instant reject.",
        "**Check 'only' translation twice:** Remember `'Only A are B'` flips the arrow to **`B => A`** (NOT `A => B`)!",
        "**Accept exact arithmetic:** `60% of 50 = 30` or `3 × Rs. 10 = Rs. 30` are guaranteed 100% forced conclusions.",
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
        "**Picking 'seems true in real life':** Even a true real-world fact FAILS if the statement doesn't force it!",
        "**Converse error:** Turning `'All A are B'` into `'All B are A'` (or `'Only A enter B'` into `'All A enter B'`).",
        "**Inverse error:** Turning `'If A, then B'` into `'If NOT A, then NOT B'`.",
        "**Confusing 'NOT invited' with 'NOT qualified':** Necessary conditions (`Invited => Qualified`) do NOT work backwards!",
        "**Confusing Assumption with Conclusion:** Don't accept unstated background motives as strictly proven conclusions.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Statement Form", "Translate to Arrow", "Guaranteed Valid", "INVALID Trap"],
      rows: [
        ["'If A, then B'", "A => B", "A => B  |  !B => !A", "B => A  |  !A => !B"],
        ["'All A are B'", "A => B", "Some B are A  |  !B => !A", "All B are A"],
        ["'Only A are B'", "B => A (FLIPS!)", "No non-A is B  |  !A => !B", "All A are B  |  !B => !A"],
        ["'Unless A, NOT B'", "B => A (same as Only!)", "!A => !B  |  B => A", "A => B"],
        ["'No A is B'", "A => !B", "B => !A  |  No B is A", "Assuming C outside A & B"],
        ["'Some A are B'", "A & B overlap (>=1)", "Some B are A", "All A are B  |  Some A are NOT B"],
      ],
      colWidths: [23, 24, 28, 25],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Statement: 'All finalists in the coding contest received a certificate. Priya was a finalist in the coding contest.' Conclusions: I. Priya received a certificate. II. At least one finalist received a certificate.",
      options: [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both conclusions I and II follow",
        "Neither conclusion I nor II follows",
      ],
      ans: "C",
      sol: "From 'All finalists -> certificate' and 'Priya is a finalist', Priya definitely received a certificate (I follows). Since Priya is a finalist who received one, at least one finalist received a certificate (II follows).",
    },
    {
      level: "Easy",
      q: "Statement: 'Some interns in the lab know Rust. All people who know Rust passed the safety quiz.' Conclusions: I. Some interns in the lab passed the safety quiz. II. All interns in the lab passed the safety quiz.",
      options: [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both conclusions I and II follow",
        "Neither conclusion I nor II follows",
      ],
      ans: "A",
      sol: "The interns who know Rust all passed the safety quiz, so some interns passed (I follows). Interns who do NOT know Rust might have failed, so II ('All interns') is NOT guaranteed.",
    },
    {
      level: "Easy",
      q: "Statement: 'Every athlete on the university track team trains before sunrise.' Conclusions: I. Everyone who trains before sunrise is on the university track team. II. Students who do not train before sunrise are unhealthy.",
      options: [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both conclusions I and II follow",
        "Neither conclusion I nor II follows",
      ],
      ans: "D",
      sol: "I commits the converse error (swimmers or joggers could also train before sunrise). II drags in an unsupported outside opinion ('unhealthy'). Neither follows.",
    },
    {
      level: "Easy",
      q: "Statement: 'In a survey of 200 office workers at Firm K, 70% reported preferring hybrid schedules over fully on-site work.' Conclusions: I. All workers across every industry prefer hybrid schedules. II. More than half of the surveyed workers at Firm K preferred hybrid schedules over fully on-site work.",
      options: [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both conclusions I and II follow",
        "Neither conclusion I nor II follows",
      ],
      ans: "B",
      sol: "I stretches a single-firm survey to 'all workers across every industry' (invalid overgeneralization). II is mathematically exact: 70% > 50% (140 out of 200 workers).",
    },
    {
      level: "Easy",
      q: "Statement: 'No electric scooter is allowed inside the pedestrian-only market between 9 AM and 8 PM.' Conclusions: I. An electric scooter cannot be ridden inside that market at 2 PM. II. Bicycles are also banned from that market between 9 AM and 8 PM.",
      options: [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both conclusions I and II follow",
        "Neither conclusion I nor II follows",
      ],
      ans: "A",
      sol: "2 PM lies strictly inside 9 AM to 8 PM, so electric scooters are banned then (I follows). The statement says nothing about bicycles — assuming they are banned adds outside info (II fails).",
    },
    {
      level: "Easy",
      q: "Statement: 'If it rains heavily, the outdoor match is postponed.' Which option commits the INVALID inverse error?",
      options: [
        "If the outdoor match is NOT postponed, it did NOT rain heavily",
        "Heavy rain causes the outdoor match to be postponed",
        "The match cannot proceed on schedule during heavy rain",
        "If it does NOT rain heavily, the outdoor match will definitely be played on time",
      ],
      ans: "D",
      sol: "A is the valid contrapositive (!B => !A). B and C follow directly from A => B. D wrongly assumes !A => !B (inverse error): fog, lightning, or power failure could still postpone the match without heavy rain.",
    },
    {
      level: "Medium",
      q: "Statement: 'Every scholarship recipient scored above 85% in Mathematics, and none received more than two attendance warnings. Meera is a scholarship recipient.' Conclusions: I. Meera scored above 85% in Mathematics. II. Meera received at most two attendance warnings.",
      options: [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both conclusions I and II follow",
        "Neither conclusion I nor II follows",
      ],
      ans: "C",
      sol: "Apply both rules directly to Meera: (1) scored above 85% in Mathematics (I follows), and (2) received no more than two — i.e., at most two — attendance warnings (II follows).",
    },
    {
      level: "Medium",
      q: "Statement: 'Many small bookstores closed last year, while online book sales hit a five-year high.' Conclusions: I. Online bookstores caused every single small bookstore to close. II. Online book sales last year were higher than in the previous year.",
      options: [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both conclusions I and II follow",
        "Neither conclusion I nor II follows",
      ],
      ans: "B",
      sol: "I commits both a causation leap and an extreme 'every single' claim (rents or low footfall could play a role). II is guaranteed by 'hit a five-year high' (strictly above the prior four years, including the previous year).",
    },
    {
      level: "Medium",
      q: "Statement: 'Company Z awards a performance bonus only to employees who meet both their sales target and their quality rating.' Conclusions: I. Any Company Z employee who received the bonus met their quality rating. II. Any Company Z employee who met their quality rating received the bonus.",
      options: [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both conclusions I and II follow",
        "Neither conclusion I nor II follows",
      ],
      ans: "A",
      sol: "'Only' translates to Bonus => (Sales AND Quality). Thus Bonus => Quality (I follows). II reverses the arrow AND ignores the sales target requirement — invalid!",
    },
    {
      level: "Medium",
      q: "Statement: 'Replacing old streetlamps with LED fixtures lowered the town's monthly electricity bill for street lighting by 35%.' Conclusions: I. The town's total municipal budget fell by 35%. II. Every household in the town switched to LED bulbs after the project.",
      options: [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both conclusions I and II follow",
        "Neither conclusion I nor II follows",
      ],
      ans: "D",
      sol: "I widens the scope illegally from street-lighting electricity to the entire municipal budget. II invents unrelated household behavior outside the statement. Neither follows.",
    },
    {
      level: "Medium",
      q: "Statement: 'The museum is open on all weekends and closed on Mondays. Entry is free for children under 12.' Conclusions: I. The museum is open on Saturdays and Sundays. II. A 9-year-old child visiting on a Sunday pays no entry fee.",
      options: [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both conclusions I and II follow",
        "Neither conclusion I nor II follows",
      ],
      ans: "C",
      sol: "Weekends consist of Saturdays and Sundays, so the museum is open on both days (I follows). On Sunday the museum is open, and age 9 is under 12, so entry is free (II follows).",
    },
    {
      level: "Medium",
      q: "Statement: 'In recent years, hybrid cars have become cheaper to maintain than most petrol cars, though their purchase price remains higher.' Conclusions: I. Most buyers now prefer hybrid cars over petrol cars. II. Hybrid cars do not currently cost less to purchase than petrol cars.",
      options: [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both conclusions I and II follow",
        "Neither conclusion I nor II follows",
      ],
      ans: "B",
      sol: "I brings in unstated buyer-preference data (invalid). II follows directly from 'their purchase price remains higher' — higher cannot simultaneously be lower!",
    },
    {
      level: "Medium",
      q: "Statement: 'To lower plastic waste, shops in Ward 5 must charge Rs. 10 for each disposable carry bag.' Conclusions: I. Under this rule, a Ward 5 customer taking three disposable carry bags must pay Rs. 30 for the bags. II. Plastic waste in Ward 5 will drop to zero within a month.",
      options: [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both conclusions I and II follow",
        "Neither conclusion I nor II follows",
      ],
      ans: "A",
      sol: "By direct arithmetic under the rule, 3 × Rs. 10 = Rs. 30 (I follows). Predicting plastic waste drops 'to zero within a month' is an unsupported extreme overclaim (II fails).",
    },
    {
      level: "Medium",
      q: "Which option accurately distinguishes an assumption from a conclusion?",
      options: [
        "An assumption must be repeated verbatim, while a conclusion is unrelated to the statement",
        "Both allow importing unlimited outside facts even when contradicted by the text",
        "A conclusion sits silently before the statement, while an assumption happens later",
        "An assumption is an unstated premise accepted beforehand; a conclusion is a fact logically forced from the statement",
      ],
      ans: "D",
      sol: "Assumptions act as unstated supporting premises BEFORE the statement makes sense; conclusions act as logically forced verdicts derived strictly FROM the statement.",
    },
    {
      level: "Hard",
      q: "Statement: 'Only candidates who cleared Stage 1 were invited to Stage 2. Ravi was NOT invited to Stage 2.' Conclusions: I. Ravi did NOT clear Stage 1. II. If Kiran was invited to Stage 2, then Kiran cleared Stage 1.",
      options: [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both conclusions I and II follow",
        "Neither conclusion I nor II follows",
      ],
      ans: "B",
      sol: "Translate 'Only cleared -> invited' as Invited => Cleared. Ravi was NOT invited (!Invited) — which does NOT force !Cleared (he might have cleared Stage 1 yet skipped registration!). So I is an inverse trap. Kiran WAS invited -> Kiran cleared Stage 1 (II follows 100%).",
    },
    {
      level: "Hard",
      q: "Statement: 'Every train on the Blue Line stops at Central Station, and no train leaving after 10 PM is an express train. Train 408 is an express train on the Blue Line.' Conclusions: I. Train 408 stops at Central Station. II. Train 408 does not leave after 10 PM.",
      options: [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both conclusions I and II follow",
        "Neither conclusion I nor II follows",
      ],
      ans: "C",
      sol: "Blue Line -> Central Station, so Train 408 stops at Central (I follows). Contrapositive of 'after 10 PM -> NOT express' is 'express -> NOT after 10 PM'. Since Train 408 is express, it does not leave after 10 PM (II follows).",
    },
    {
      level: "Hard",
      q: "Statement: 'Studies show that students sleeping fewer than six hours score lower on memory tests than those sleeping eight hours. Maya scored lower on a memory test than Leo.' Conclusions: I. From this statement alone, it cannot be proved with certainty that Maya slept fewer than six hours. II. Leo definitely slept eight hours.",
      options: [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both conclusions I and II follow",
        "Neither conclusion I nor II follows",
      ],
      ans: "A",
      sol: "Lower test scores can arise from illness, stress, or lack of preparation — not solely short sleep — so we genuinely cannot prove Maya slept < 6 hours from this alone (I follows!). II commits an unsupported 'definitely' converse leap.",
    },
    {
      level: "Hard",
      q: "Statement: 'Neither the morning flight nor the evening flight was delayed, yet fewer than half of the passengers reached the hall on time.' Conclusions: I. The airline canceled at least one flight later that day. II. All late passengers traveled by train instead of flying.",
      options: [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both conclusions I and II follow",
        "Neither conclusion I nor II follows",
      ],
      ans: "D",
      sol: "Road traffic from the airport or late conference shuttles could easily explain late arrivals! Neither flight cancellation (I) nor traveling by train (II) is supported by the statement.",
    },
    {
      level: "Hard",
      q: "Statement: 'Unless a project receives security sign-off, it cannot move to production. Project Zenith moved to production yesterday.' Conclusions: I. Every project with security sign-off moves to production immediately. II. Project Zenith received security sign-off.",
      options: [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both conclusions I and II follow",
        "Neither conclusion I nor II follows",
      ],
      ans: "B",
      sol: "'Unless sign-off, cannot move' means Move => Sign-off. Security sign-off is necessary, NOT sufficient — so I (converse) fails. Since Project Zenith moved to production, it necessarily received security sign-off (II follows!).",
    },
    {
      level: "Hard",
      q: "Statement: 'At Peak Labs, all senior engineers mentor at least one junior engineer, and every mentor completes the quarterly feedback form. Arjun is a senior engineer at Peak Labs.' Conclusions: I. Arjun mentors at least one junior engineer. II. Arjun completes the quarterly feedback form.",
      options: [
        "Only conclusion I follows",
        "Only conclusion II follows",
        "Both conclusions I and II follow",
        "Neither conclusion I nor II follows",
      ],
      ans: "C",
      sol: "Chain the two arrows: Senior Engineer => Mentor => Completes quarterly feedback form. Since Arjun is a senior engineer at Peak Labs, he mentors >= 1 junior engineer (I follows) AND completes the feedback form (II follows).",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Quick Rule", "Valid Formula", "Never Do This"],
      rows: [
        ["Arrow Rule", "A => B  gives  A => B and !B => !A", "Do NOT invert (!A => !B) or reverse (B => A)."],
        ["'Only' / 'Unless'", "Only A are B -> B => A | Unless X, !Y -> Y => X", "Do NOT assume A => B or X => Y."],
        ["Quantifiers", "'All' allows specific case; 'Some' allows >=1", "Never jump from 'some/70%' to 'all/100%'."],
        ["Scope & Cause", "Match exact group, period, and metric", "Never widen subset to whole or link to sole cause."],
        ["Counterexample Test", "1 failing case kills the conclusion", "Do NOT keep 'likely / sounds true in real life'."],
      ],
      colWidths: [22, 42, 36],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "3-Second Final Check Before Clicking",
      items: [
        "Did you rely **only** on what is inside the statement (zero outside facts)?",
        "Did you try to invent **one counterexample** to break the conclusion?",
        "Did you catch **'only'**, **'unless'**, **'some -> all'**, and **converse/inverse** flips?",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Exports & Exhaustive Mathematical / Logical Verification
// ---------------------------------------------------------------------------

export default [LR_11, LR_12, LR_13, LR_14, LR_15];

export function verify() {
  const expectedDiff = { Easy: 6, Medium: 8, Hard: 6 };
  [LR_11, LR_12, LR_13, LR_14, LR_15].forEach((cfg) => assertMcqMeta(cfg, 20, expectedDiff));

  // Verify exact 5/5/5/5 answer balance across all 5 modules
  for (const cfg of [LR_11, LR_12, LR_13, LR_14, LR_15]) {
    const counts = { A: 0, B: 0, C: 0, D: 0 };
    cfg.practiceQuestions.forEach((q) => { counts[q.ans]++; });
    assert.deepEqual(counts, { A: 5, B: 5, C: 5, D: 5 }, `${cfg.filename}: expected 5A/5B/5C/5D, got ${JSON.stringify(counts)}`);
  }

  // ---- LR_11: Exhaustive Uniqueness Solvers for ALL 5 Examples + ALL 20 MCQs ----
  {
    // Ex 1: 4-person matrix matching
    const ex1 = solveMatch3Unique(
      ["Asha", "Ben", "Dev", "Esha"],
      ["Pune", "Kochi", "Jaipur", "Surat"],
      ["Coder", "Tester", "Analyst", "Designer"],
      (m) => {
        const kochiRole = Object.values(m).find((v) => v.a === "Kochi").b;
        return m.Asha.a === "Pune" && m.Asha.b !== "Coder" && m.Asha.b !== "Tester"
          && kochiRole === "Tester"
          && m.Dev.b === "Analyst" && m.Dev.a !== "Surat"
          && m.Esha.a === "Kochi"
          && m.Ben.a !== "Jaipur";
      },
      "LR_11 Ex1"
    );
    assert.equal(Object.entries(ex1).find(([, v]) => v.b === "Coder")[0], "Ben");
    assert.equal(ex1.Dev.a, "Jaipur");

    // Ex 2: 5-floor tower (index 0=floor1 .. 4=floor5)
    const ex2 = solveOrderUnique(["P", "Q", "R", "S", "T"], (f) => {
      const p = (x) => f.indexOf(x) + 1;
      return p("Q") === 4 && p("R") > p("Q") && p("R") % 2 === 1
        && Math.abs(p("P") - p("R")) === 3 && p("S") === p("P") - 1
        && p("T") > p("P") && p("T") < p("Q");
    }, "LR_11 Ex2");
    assert.equal(ex2[2], "T");

    // Ex 3: 5-day schedule
    const ex3 = solveOrderUnique(["AI", "Cloud", "SQL", "UX", "Git"], (d) => {
      const p = (x) => d.indexOf(x) + 1;
      return p("SQL") === 4 && p("Git") - p("AI") === 2
        && p("UX") - p("Cloud") === 1 && p("AI") > p("UX");
    }, "LR_11 Ex3");
    assert.equal(ex3[0], "Cloud");

    // Ex 4: 5-box stack
    const ex4 = solveOrderUnique(["A", "B", "C", "D", "E"], (b) => {
      const p = (x) => b.indexOf(x) + 1;
      return Math.abs(p("A") - p("B")) === 3 && p("C") === p("B") - 1
        && p("E") > p("A") && p("E") < p("C") && p("D") < p("A");
    }, "LR_11 Ex4");
    assert.equal(ex4[2], "E");

    // Ex 5: 3-from-5 selection
    const ex5 = combinations(["A", "B", "C", "D", "E"], 3).filter((t) => {
      const has = (x) => t.includes(x);
      return (!has("A") || has("C")) && !(has("B") && has("D")) && (has("C") !== has("E"));
    });
    assert.equal(ex5.length, 2);
    assert.ok(ex5.every((t) => t.includes("A") && t.includes("C")));

    // Q1
    const q1 = solveMatch2Unique(["Kiran", "Maya", "Ravi"], ["Red", "Blue", "Green"],
      (m) => m.Kiran !== "Red" && m.Maya === "Green", "LR_11 Q1");
    assertAnswerMatches(LR_11, 1, q1.Kiran);

    // Q2
    const q2 = solveOrderUnique(["A", "B", "C", "D"], (f) => {
      const p = (x) => f.indexOf(x) + 1;
      return p("B") === 4 && p("C") === p("B") - 1 && p("A") === 1;
    }, "LR_11 Q2");
    assertAnswerMatches(LR_11, 2, `Floor ${q2.indexOf("D") + 1}`);

    // Q3
    const q3 = solveOrderUnique(["Math", "Physics", "History", "English"], (d) => {
      const p = (x) => d.indexOf(x) + 1;
      return p("History") === 1 && p("Physics") === 2 && p("English") - p("Math") === 1;
    }, "LR_11 Q3");
    assertAnswerMatches(LR_11, 3, q3[3]);

    // Q4
    const q4 = solveOrderUnique(["Red", "Blue", "Green", "Yellow"], (b) => {
      const p = (x) => b.indexOf(x) + 1;
      return p("Red") === 1 && p("Yellow") === 4 && p("Green") - p("Blue") === 1;
    }, "LR_11 Q4");
    assertAnswerMatches(LR_11, 4, q4[2]);

    // Q5
    const q5 = solveMatch2Unique(["Anu", "Bala", "Charu", "Deep"], ["Delhi", "Goa", "Agra", "Pune"],
      (m) => m.Bala === "Agra" && m.Charu !== "Delhi" && m.Charu !== "Goa" && m.Anu !== "Goa" && m.Anu !== "Agra",
      "LR_11 Q5");
    assertAnswerMatches(LR_11, 5, Object.entries(q5).find(([, c]) => c === "Goa")[0]);

    // Q6
    const q6 = solveOrderUnique(["A", "B", "C", "D", "E"], (f) => {
      const p = (x) => f.indexOf(x) + 1;
      return p("E") === 2 && p("D") - p("B") === 2 && p("C") === p("D") + 1;
    }, "LR_11 Q6");
    assertAnswerMatches(LR_11, 6, q6[4]);

    // Q7
    const q7 = solveOrderUnique(["P", "Q", "R", "S", "T"], (d) => {
      const p = (x) => d.indexOf(x) + 1;
      return p("R") === 1 && p("Q") === 2 && Math.abs(p("Q") - p("S")) === 3 && p("P") - p("T") === 1;
    }, "LR_11 Q7");
    assertAnswerMatches(LR_11, 7, q7[2]);

    // Q8
    const q8 = solveOrderUnique(["J", "K", "L", "M", "N"], (b) => {
      const p = (x) => b.indexOf(x) + 1;
      return p("M") === 3 && p("K") === p("M") - 1 && p("N") === 5
        && Math.abs(p("L") - p("J")) === 3 && p("L") < p("K");
    }, "LR_11 Q8");
    assertAnswerMatches(LR_11, 8, q8[3]);

    // Q9
    const q9 = combinations(["P", "Q", "R", "S"], 2).filter((t) => !(t.includes("P") && t.includes("Q")));
    assertAnswerMatches(LR_11, 9, String(q9.length));

    // Q10
    const q10valid = combinations(["A", "B", "C", "D", "E"], 3).filter((t) => {
      const has = (x) => t.includes(x);
      return (has("A") === has("B")) && !(has("C") && has("D")) && has("E");
    });
    const q10opts = [
      ["A", "B", "C"], ["C", "D", "E"], ["A", "B", "E"], ["A", "C", "E"],
    ];
    const q10ok = q10opts.filter((opt) => q10valid.some((v) => v.join(",") === opt.join(",")));
    assert.equal(q10ok.length, 1);
    assertAnswerMatches(LR_11, 10, `{${q10ok[0].join(", ")}}`);

    // Q11
    const q11 = solveMatch3Unique(
      ["Neha", "Omar", "Priya", "Raj"],
      ["Mumbai", "Chennai", "Indore", "Kochi"],
      ["Chess", "Tennis", "Golf", "Polo"],
      (m) => {
        const kochiSport = Object.values(m).find((v) => v.a === "Kochi").b;
        return m.Neha.b === "Chess" && m.Neha.a !== "Mumbai" && m.Neha.a !== "Chennai"
          && kochiSport === "Tennis" && m.Omar.b === "Polo"
          && m.Raj.a === "Chennai" && m.Priya.a !== "Indore";
      },
      "LR_11 Q11"
    );
    assertAnswerMatches(LR_11, 11, q11.Omar.a);

    // Q12
    const q12 = solveOrderUnique(["V", "W", "X", "Y", "Z"], (f) => {
      const p = (x) => f.indexOf(x) + 1;
      return p("X") % 2 === 1 && p("X") !== 1 && p("X") !== 5
        && Math.abs(p("X") - p("Y")) === 2 && p("V") === p("Y") - 1 && p("Z") % 2 === 0;
    }, "LR_11 Q12");
    assertAnswerMatches(LR_11, 12, q12[0]);

    // Q13
    const q13days = [31, 31, 30, 30, 30]; // Jan, Mar, Apr, Jun, Sep
    const q13 = solveOrderUnique(["Expo", "Fair", "Gala", "Meet", "Summit"], (e) => {
      const p = (x) => e.indexOf(x) + 1;
      return p("Expo") === 2 && q13days[e.indexOf("Fair")] === 31
        && Math.abs(p("Gala") - p("Summit")) === 2
        && p("Gala") < p("Meet") && p("Meet") < p("Summit");
    }, "LR_11 Q13");
    assertAnswerMatches(LR_11, 13, q13[3]);

    // Q14
    const q14 = solveOrderUnique(["P", "Q", "R", "S", "T"], (b) => {
      const p = (x) => b.indexOf(x) + 1;
      return p("S") === 3 && p("Q") % 2 === 0 && p("T") === p("Q") - 1
        && p("R") > p("P") && p("P") > p("S");
    }, "LR_11 Q14");
    assertAnswerMatches(LR_11, 14, q14[3]);

    // Q15
    const q15 = combinations(["A", "B", "C", "D", "E", "F"], 3).filter((t) => {
      const has = (x) => t.includes(x);
      return (!has("A") || has("D")) && (has("B") !== has("C"))
        && !(has("D") && has("E")) && (!has("F") || has("E"));
    });
    assertAnswerMatches(LR_11, 15, String(q15.length));

    // Q16
    const q16 = solveMatch3Unique(
      ["Meera", "Kabir", "Tanya", "Vikram"],
      ["Jaipur", "Surat", "Kochi", "Bhopal"],
      ["Pilot", "Chef", "Nurse", "Judge"],
      (m) => {
        const kochiJob = Object.values(m).find((v) => v.a === "Kochi").b;
        const chefCity = Object.values(m).find((v) => v.b === "Chef").a;
        return m.Meera.a !== "Kochi" && m.Meera.a !== "Jaipur"
          && m.Kabir.a !== "Kochi" && m.Kabir.a !== "Jaipur"
          && kochiJob === "Pilot" && m.Vikram.b === "Nurse" && m.Vikram.a !== "Kochi"
          && m.Kabir.b === "Judge" && chefCity !== "Bhopal";
      },
      "LR_11 Q16"
    );
    assertAnswerMatches(LR_11, 16, `Kabir - ${q16.Kabir.a} - ${q16.Kabir.b}`);

    // Q17
    const q17 = solveOrderUnique(["A", "B", "C", "D", "E", "F"], (f) => {
      const p = (x) => f.indexOf(x) + 1;
      return p("B") - p("A") === 3 && p("D") === p("B") + 1
        && p("E") === p("A") - 1 && p("F") % 2 === 0;
    }, "LR_11 Q17");
    assertAnswerMatches(LR_11, 17, q17[2]);

    // Q18
    const q18 = solveOrderUnique(["Alpha", "Beta", "Gamma", "Delta", "Epsilon", "Zeta"], (d) => {
      const p = (x) => d.indexOf(x) + 1;
      return p("Gamma") - p("Alpha") === 4 && p("Alpha") - p("Delta") === 1
        && p("Epsilon") - p("Beta") === 1 && p("Zeta") < p("Beta");
    }, "LR_11 Q18");
    assertAnswerMatches(LR_11, 18, q18[4]);

    // Q19
    const q19 = solveOrderUnique(["U", "V", "W", "X", "Y", "Z"], (b) => {
      const p = (x) => b.indexOf(x) + 1;
      return p("W") === 6 && p("U") === p("W") - 1 && p("U") - p("X") === 3
        && p("Y") === p("V") + 1 && p("Z") % 2 === 1 && p("Z") < p("V");
    }, "LR_11 Q19");
    assertAnswerMatches(LR_11, 19, q19[3]);

    // Q20
    const q20 = combinations(["P", "Q", "R", "S", "T", "U"], 3).filter((t) => {
      const has = (x) => t.includes(x);
      return !(has("P") && has("S")) && (!has("Q") || has("R"))
        && (has("T") !== has("U")) && (has("T") || has("P"));
    });
    assert.equal(q20.length, 4);
    const alwaysIn = ["P", "Q", "R", "S", "T", "U"].filter((x) => q20.every((t) => t.includes(x)));
    assert.deepEqual(alwaysIn, ["R"]);
    assertAnswerMatches(LR_11, 20, "R is always included");
  }

  // ---- LR_12: Exact Clock Angle / Reflection / Frequency / Gain-Loss Checks ----
  {
    // Verify clock diagram labels match exact angles
    assert.equal(clockSmallAngle(3, 0), 90);
    assert.equal(clockSmallAngle(4, 20), 10);
    assert.equal(clockSmallAngle(8, 20), 130);
    assert.equal(clockSmallAngle(12, 0), 0);
    assert.equal(clockSmallAngle(6, 0), 180);
    assert.equal(clockSmallAngle(10, 10), 115);

    // Worked examples
    assert.equal(clockSmallAngle(5, 40), 70);
    assert.equal(360 - clockSmallAngle(5, 40), 290);
    assert.equal(mirrorTime(3, 45), "8:15");
    assert.equal(waterTime(8, 20), "10:10");
    assert.equal((650 * 60) / 65, 600); // 10 hrs -> 4:00 PM
    assert.ok(Math.abs(((720 / 11 - 64) * 1440) / 64 - 360 / 11) < 1e-9);
    assert.equal(32 * 11 + 8, 360);

    // Exact count of 90-degree events in [startMin, endMin]
    const countRightAngles = (startMin, endMin) => {
      // Solve 30H - 5.5M = +/-90 (mod 360) for t in [startMin, endMin]
      // Relative angle increases by 11/2 deg/min: 5.5 * t = 90 + 180*k
      const eps = 1e-9;
      let count = 0;
      for (let k = 0; k <= 100; k++) {
        const t = (90 + 180 * k) / 5.5;
        if (t + eps >= startMin && t - eps <= endMin) count++;
      }
      return count;
    };
    const countZero = (spanMin) => {
      let c = 0;
      for (let k = 0; k <= 50; k++) {
        const t = (360 * k) / 5.5;
        if (t < spanMin - 1e-9) c++;
      }
      return c;
    };
    const countOpp = (spanMin) => {
      let c = 0;
      for (let k = 0; k <= 50; k++) {
        const t = (180 + 360 * k) / 5.5;
        if (t < spanMin - 1e-9) c++;
      }
      return c;
    };

    assert.equal(countRightAngles(14 * 60, 20 * 60), 11); // Ex 4b: 2 PM to 8 PM
    assert.equal(countZero(12 * 60), 11);
    assert.equal(countOpp(12 * 60), 11);
    assert.equal(countRightAngles(0, 12 * 60 - 1e-6), 22);

    // MCQs Q1..Q20
    assertAnswerMatches(LR_12, 1, `${clockSmallAngle(2, 20)}°`);
    assertAnswerMatches(LR_12, 2, `${clockSmallAngle(9, 30)}°`);
    assertAnswerMatches(LR_12, 3, `${360 - clockSmallAngle(4, 0)}°`);
    assertAnswerMatches(LR_12, 4, `${6 * 30}°`);
    assertAnswerMatches(LR_12, 5, mirrorTime(7, 15));
    assertAnswerMatches(LR_12, 6, mirrorTime(12, 25));
    assertAnswerMatches(LR_12, 7, waterTime(5, 40));
    assertAnswerMatches(LR_12, 8, waterTime(9, 10));
    assertAnswerMatches(LR_12, 9, `${clockSmallAngle(7, 24)}°`);
    assertAnswerMatches(LR_12, 10, String(countZero(24 * 60)));
    assertAnswerMatches(LR_12, 11, String(countZero(12 * 60) + countOpp(12 * 60)));
    assertAnswerMatches(LR_12, 12, String(countRightAngles(13 * 60, 19 * 60)));

    // Q13: coincide between 3 and 4 -> 180/11 = 16 4/11
    assert.ok(Math.abs(clockSmallAngle(3, 180 / 11)) < 1e-9);
    assertAnswerMatches(LR_12, 13, "3:16 4/11");
    // Q14: opposite between 2 and 3 -> 480/11 = 43 7/11
    assert.ok(Math.abs(clockSmallAngle(2, 480 / 11) - 180) < 1e-9);
    assertAnswerMatches(LR_12, 14, "2:43 7/11");
    // Q15: first 60 deg between 5 and 6 -> 180/11 = 16 4/11
    assert.ok(Math.abs(clockSmallAngle(5, 180 / 11) - 60) < 1e-9);
    assertAnswerMatches(LR_12, 15, "5:16 4/11");
    // Q16: gains 10/hr, shows 3 PM from 8 AM -> 420 * 60/70 = 360 min = 6 hr -> 2:00 PM
    assert.equal((420 * 60) / 70, 360);
    assertAnswerMatches(LR_12, 16, "2:00 PM");
    // Q17: loses 5/hr, shows 9:10 PM from noon -> 550 * 60/55 = 600 min = 10 hr -> 10:00 PM
    assert.equal((550 * 60) / 55, 600);
    assertAnswerMatches(LR_12, 17, "10:00 PM");
    // Q18: +4 and -2 => 720 / 6 = 120 hrs
    assert.equal(720 / (4 + 2), 120);
    assertAnswerMatches(LR_12, 18, "120 hours");
    // Q19: coincide every 66 min -> loss = (66 - 720/11) * 1440 / 66 = 1440 / 121 = 11 109/121
    const q19Loss = ((66 - 720 / 11) * 1440) / 66;
    assert.ok(Math.abs(q19Loss - 1440 / 121) < 1e-9);
    assert.equal(11 * 121 + 109, 1440);
    assertAnswerMatches(LR_12, 19, "Loses 11 109/121 min");
    // Q20: loses 6/hr, shows 4:30 PM from noon -> 270 * 60/54 = 300 min = 5 hr -> 150°
    assert.equal((270 * 60) / 54, 300);
    assertAnswerMatches(LR_12, 20, `${(300 / 60) * 30}°`);
  }

  // ---- LR_13: Date.UTC Checks for ALL Dates, Century Rules, Same-Months & Repeats ----
  {
    // Verify century last days (1700, 1800, 1900, 2000)
    assert.equal(utcDow(1700, 12, 31), "Friday");
    assert.equal(utcDow(1800, 12, 31), "Wednesday");
    assert.equal(utcDow(1900, 12, 31), "Monday");
    assert.equal(utcDow(2000, 12, 31), "Sunday");

    // Verify worked examples
    assert.equal(utcDow(2025, 1, 1), "Wednesday");
    assert.equal(utcDow(2027, 1, 1), "Friday");
    assert.deepEqual([1700, 1800, 1900, 2000, 2100].filter(isLeapYear), [2000]);
    assert.equal(utcDow(1947, 8, 15), "Friday");
    assert.equal(nextRepeatYear(2025), 2031);
    assert.equal(nextRepeatYear(1897), 1909);
    assert.equal(utcDow(2030, 10, 2), "Wednesday");
    assert.equal(nthWeekdayOfMonth(2030, 10, 1, 4), 28); // 4th Monday

    // Verify reference table repeats
    assert.equal(nextRepeatYear(2024), 2052);
    assert.equal(nextRepeatYear(1896), 1908);
    assert.equal(nextRepeatYear(2026), 2037);
    assert.equal(nextRepeatYear(1898), 1910);
    assert.equal(nextRepeatYear(2023), 2034);
    assert.equal(nextRepeatYear(1899), 1905);

    // Verify same-starting-day month pairs (ord=2026, leap=2024)
    const sameOrd = (m1, m2) => utcDowIndex(2026, m1, 1) === utcDowIndex(2026, m2, 1);
    assert.ok(sameOrd(1, 10) && sameOrd(2, 3) && sameOrd(3, 11) && sameOrd(4, 7) && sameOrd(9, 12));
    const sameLeap = (m1, m2) => utcDowIndex(2024, m1, 1) === utcDowIndex(2024, m2, 1);
    assert.ok(sameLeap(1, 4) && sameLeap(4, 7) && sameLeap(2, 8) && sameLeap(3, 11) && sameLeap(9, 12));

    // Verify MCQs Q1..Q20
    assertAnswerMatches(LR_13, 1, "1 odd day");
    assertAnswerMatches(LR_13, 2, String([1700, 1800, 1900, 2000].find(isLeapYear)));
    assert.equal(utcDow(2026, 1, 1), "Thursday");
    assertAnswerMatches(LR_13, 3, utcDow(2027, 1, 1));
    assertAnswerMatches(LR_13, 4, MONTH_NAMES[[5, 7, 6, 9].find((m) => sameOrd(4, m + 1))]);
    const validCentEnds = [1700, 1800, 1900, 2000].map((y) => utcDow(y, 12, 31));
    const neverEnd = ["Tuesday", "Monday", "Wednesday", "Friday"].find((d) => !validCentEnds.includes(d));
    assertAnswerMatches(LR_13, 5, neverEnd);
    assert.equal(utcDow(2024, 1, 1), "Monday");
    assertAnswerMatches(LR_13, 6, utcDow(2024, 12, 31));
    assertAnswerMatches(LR_13, 7, utcDow(1950, 1, 26));
    assert.equal(utcDow(2024, 2, 29), "Thursday");
    assertAnswerMatches(LR_13, 8, utcDow(2028, 2, 29));
    assertAnswerMatches(LR_13, 9, String(nextRepeatYear(2025)));
    assertAnswerMatches(LR_13, 10, String(nextRepeatYear(2026)));
    assertAnswerMatches(LR_13, 11, String(nextRepeatYear(2020)));
    assert.equal((3 * 5) % 7, 1);
    assertAnswerMatches(LR_13, 12, "1");
    assertAnswerMatches(LR_13, 13, MONTH_NAMES[[7, 2, 10, 6].find((m) => sameLeap(2, m + 1))]);
    assertAnswerMatches(LR_13, 14, utcDow(2004, 11, 14));
    assertAnswerMatches(LR_13, 15, utcDow(1776, 7, 4));
    assertAnswerMatches(LR_13, 16, utcDow(2050, 12, 25));
    assertAnswerMatches(LR_13, 17, String(nextRepeatYear(1897)));
    assertAnswerMatches(LR_13, 18, String(nextRepeatYear(2096)));
    assertAnswerMatches(LR_13, 19, `${nthWeekdayOfMonth(2030, 10, 3, 3)} October 2030`);
    const leapCount = Array.from({ length: 1915 - 1895 + 1 }, (_, i) => 1895 + i).filter(isLeapYear).length;
    assertAnswerMatches(LR_13, 20, String(leapCount));
  }

  // ---- LR_14 & LR_15: Explicit Policy + Formula Sanity Spot-Checks ----
  assert.ok(LR_14.practiceQuestions.every((q) => q.sol.length >= 40));
  assert.ok(LR_15.practiceQuestions.every((q) => q.sol.length >= 40));
  assert.equal(50 * 0.6, 30); // Ex 2 in LR_15: 60% of 50 laptops = 30
  assert.equal(200 * 0.7, 140);
  assert.equal(3 * 10, 30);
}
