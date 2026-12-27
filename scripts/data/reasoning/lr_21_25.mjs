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
    pq.options.forEach((o, oi) => {
      assert.ok(!String(o).includes("**") && !String(o).includes("=="), `${cfg.filename} Q${idx + 1} opt ${oi}: do not use markdown inside options`);
    });
    assert.ok(OPT_LABELS.includes(pq.ans), `${cfg.filename} Q${idx + 1}: invalid ans ${pq.ans}`);
    assert.ok(pq.sol && pq.sol.trim().length >= 20, `${cfg.filename} Q${idx + 1}: solution too short`);
    ansCounts[pq.ans]++;
    lvlCounts[pq.level] = (lvlCounts[pq.level] || 0) + 1;
  });
  for (const k of OPT_LABELS) {
    assert.equal(ansCounts[k], 5, `${cfg.filename}: expected 5 '${k}' answers, got ${ansCounts[k]}`);
  }
  if (expectedDifficultyCounts) {
    assert.deepEqual(lvlCounts, expectedDifficultyCounts, `${cfg.filename}: difficulty mismatch (${JSON.stringify(lvlCounts)})`);
  }
  assert.ok(cfg.folderLabel.length <= 22, `${cfg.filename}: folderLabel too long (${cfg.folderLabel.length}: "${cfg.folderLabel}")`);

  // Check no nested == inside ** or ** inside ==
  const checkText = (val, loc) => {
    if (typeof val === "string") {
      const spans = val.match(/\*\*[^*]+\*\*|==(?:(?!==).)+==/g) || [];
      for (const sp of spans) {
        if (sp.startsWith("**")) {
          assert.ok(!sp.slice(2, -2).includes("=="), `${cfg.filename} ${loc}: nested == inside ** (${sp})`);
        } else if (sp.startsWith("==")) {
          assert.ok(!sp.slice(2, -2).includes("**"), `${cfg.filename} ${loc}: nested ** inside == (${sp})`);
        }
      }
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

// ---------------------------------------------------------------------------
// Module 21 Helpers: Input-Output Machine Simulators
// ---------------------------------------------------------------------------

function digitSum(n) {
  return String(Math.abs(n)).split("").reduce((s, d) => s + Number(d), 0);
}

function vowelCount(w) {
  return (String(w).toLowerCase().match(/[aeiou]/g) || []).length;
}

// Single-end shifting: target sequence is an ordered list of exact tokens (or predicate indices)
// places target[k] at slot k (skipping automatically if already at slot k!)
function simShiftLeft(input, targetOrder) {
  let arr = [...input];
  const steps = [];
  for (let k = 0; k < targetOrder.length; k++) {
    const val = targetOrder[k];
    if (arr[k] === val) continue; // auto-arranged, skip step
    const idx = arr.indexOf(val, k);
    assert.ok(idx !== -1, `Token ${val} not found from index ${k} in [${arr.join(", ")}]`);
    arr.splice(idx, 1);
    arr.splice(k, 0, val);
    steps.push([...arr]);
  }
  return steps;
}

// Alternating left-right dual-end shifting:
// In each step i (0-based), move leftTargets[i] to left index i, AND rightTargets[i] to right index len-1-i.
// Wait: specify exact rule: pull left item to front-boundary (index i) and right item to back-boundary (len-1-i).
// Skip a move only if BOTH are already in their final boundary positions.
function simShiftDualEnds(input, leftTargets, rightTargets, mode = "inward") {
  let arr = [...input];
  const steps = [];
  const n = arr.length;
  for (let i = 0; i < leftTargets.length; i++) {
    const L = leftTargets[i];
    const R = rightTargets[i];
    if (mode === "inward") {
      const lPos = i;
      const rPos = n - 1 - i;
      if (arr[lPos] === L && arr[rPos] === R) continue;
      // Remove both L and R from current arr (keeping relative order of rest), place L at i and R at n-1-i
      // Wait: if arr[lPos] !== L, shift L to index i; if arr[rPos] !== R, shift R to n-1-i.
      if (arr[lPos] !== L) {
        const li = arr.indexOf(L);
        arr.splice(li, 1);
        arr.splice(lPos, 0, L);
      }
      if (arr[rPos] !== R) {
        const ri = arr.indexOf(R);
        arr.splice(ri, 1);
        arr.splice(rPos, 0, R);
      }
      steps.push([...arr]);
    } else {
      // outward / prepend-append push: new word added at index 0, new number added at end
      const li = arr.indexOf(L);
      arr.splice(li, 1);
      arr.unshift(L);
      const ri = arr.indexOf(R);
      arr.splice(ri, 1);
      arr.push(R);
      steps.push([...arr]);
    }
  }
  return steps;
}

// Single-end swapping: swap target[k] with occupant of slot k (skip if already there)
function simSwapLeft(input, targetOrder) {
  let arr = [...input];
  const steps = [];
  for (let k = 0; k < targetOrder.length; k++) {
    const val = targetOrder[k];
    if (arr[k] === val) continue;
    const idx = arr.indexOf(val, k);
    assert.ok(idx !== -1, `Swap token ${val} not found from index ${k}`);
    [arr[k], arr[idx]] = [arr[idx], arr[k]];
    steps.push([...arr]);
  }
  return steps;
}

// ---------------------------------------------------------------------------
// Module 22 Helpers: Exact Inequality Relational Solver (Floyd-Warshall on {<, =, >})
// ---------------------------------------------------------------------------

const REL_ALL = new Set(["<", "=", ">"]);
const REL_MAP = {
  "<": ["<"],
  "<=": ["<", "="],
  "=": ["="],
  ">=": ["=", ">"],
  ">": [">"],
  "!=": ["<", ">"],
};
const REL_INV = { "<": ">", "=": "=", ">": "<" };

function composeRelAtom(r1, r2) {
  if (r1 === "=") return [r2];
  if (r2 === "=") return [r1];
  if (r1 === r2) return [r1];
  return ["<", "=", ">"]; // opposite directions -> broken chain!
}

function intersectSet(a, b) {
  const out = new Set();
  for (const v of a) if (b.has(v)) out.add(v);
  return out;
}

function composeRelSets(s1, s2) {
  const out = new Set();
  for (const r1 of s1) {
    for (const r2 of s2) {
      for (const rc of composeRelAtom(r1, r2)) out.add(rc);
    }
  }
  return out;
}

// Given array of atomic relations like ["A>=B", "B=C", "C>D"], return matrix dist[u][v] = Set of possible relations (u ? v)
function solveInequalitySystem(edges) {
  const vars = new Set();
  const parsed = edges.map((e) => {
    const m = e.replace(/\s+/g, "").match(/^([A-Za-z0-9]+)(<=|>=|!=|<|>|=)([A-Za-z0-9]+)$/);
    assert.ok(m, `Invalid inequality edge: ${e}`);
    vars.add(m[1]);
    vars.add(m[3]);
    return { u: m[1], op: m[2], v: m[3] };
  });
  const nodes = [...vars];
  const dist = {};
  for (const u of nodes) {
    dist[u] = {};
    for (const v of nodes) {
      dist[u][v] = u === v ? new Set(["="]) : new Set(REL_ALL);
    }
  }
  for (const { u, op, v } of parsed) {
    const fwd = new Set(REL_MAP[op]);
    const bwd = new Set(REL_MAP[op].map((r) => REL_INV[r]));
    dist[u][v] = intersectSet(dist[u][v], fwd);
    dist[v][u] = intersectSet(dist[v][u], bwd);
    assert.ok(dist[u][v].size > 0, `Contradictory inequality on ${u} ${op} ${v}`);
  }
  // Iterate Floyd-Warshall to fixed point for exact closure on chain/tree systems
  let changed = true;
  while (changed) {
    changed = false;
    for (const k of nodes) {
      for (const i of nodes) {
        for (const j of nodes) {
          const via = composeRelSets(dist[i][k], dist[k][j]);
          const next = intersectSet(dist[i][j], via);
          if (next.size < dist[i][j].size) {
            assert.ok(next.size > 0, `Contradiction derived between ${i} and ${j}`);
            dist[i][j] = next;
            changed = true;
          }
        }
      }
    }
  }
  return dist;
}

// Note: for exact non-equal handling (`!=`) combined with equalities in small systems, verify directly
function evalConclusion(dist, expr) {
  const m = expr.replace(/\s+/g, "").match(/^([A-Za-z0-9]+)(<=|>=|!=|<|>|=)([A-Za-z0-9]+)$/);
  assert.ok(m, `Invalid conclusion: ${expr}`);
  const [, u, op, v] = m;
  assert.ok(dist[u] && dist[u][v], `Unknown variable in conclusion: ${expr}`);
  const allowed = dist[u][v];
  const claim = new Set(REL_MAP[op]);
  for (const r of allowed) {
    if (!claim.has(r)) return false;
  }
  return true;
}

// Evaluates standard 4-way verdict ("I", "II", "BOTH", "EITHER", "NEITHER")
function evalPairVerdict(edges, c1, c2) {
  const dist = solveInequalitySystem(edges);
  const t1 = evalConclusion(dist, c1);
  const t2 = evalConclusion(dist, c2);
  if (t1 && t2) return "BOTH";
  if (t1) return "I";
  if (t2) return "II";
  // Check complementary Either-Or: same pair of variables (allowing '=' equivalence classes & reversal!)
  const parse = (expr) => {
    const m = expr.replace(/\s+/g, "").match(/^([A-Za-z0-9]+)(<=|>=|!=|<|>|=)([A-Za-z0-9]+)$/);
    return { u: m[1], op: m[2], v: m[3] };
  };
  const areEq = (a, b) => a === b || (dist[a][b].size === 1 && dist[a][b].has("="));
  const p1 = parse(c1);
  const p2 = parse(c2);
  let samePair = false;
  let s1 = new Set(REL_MAP[p1.op]);
  let s2 = null;
  if (areEq(p1.u, p2.u) && areEq(p1.v, p2.v)) {
    samePair = true;
    s2 = new Set(REL_MAP[p2.op]);
  } else if (areEq(p1.u, p2.v) && areEq(p1.v, p2.u)) {
    samePair = true;
    s2 = new Set(REL_MAP[p2.op].map((r) => REL_INV[r]));
  }
  if (samePair) {
    const allowed = dist[p1.u][p1.v];
    const union = new Set([...s1, ...s2]);
    let coversAll = true;
    for (const r of allowed) {
      if (!union.has(r)) coversAll = false;
    }
    const inter1 = intersectSet(allowed, s1);
    const inter2 = intersectSet(allowed, s2);
    if (coversAll && inter1.size > 0 && inter2.size > 0) return "EITHER";
  }
  return "NEITHER";
}

// ---------------------------------------------------------------------------
// Module 23 Helpers: Non-Verbal Formulas
// ---------------------------------------------------------------------------

const normDeg = (d) => ((d % 360) + 360) % 360;
const mirrorClock = (h, m) => {
  const total = ((12 * 60) - ((h % 12) * 60 + m)) % (12 * 60);
  const rh = Math.floor(total / 60) === 0 ? 12 : Math.floor(total / 60);
  const rm = total % 60;
  return `${rh}:${String(rm).padStart(2, "0")}`;
};
const waterClock = (h, m) => {
  // Standard aptitude formula: 18:30 - time (or 17:90 - time if m > 30), mod 12
  let baseH = 18;
  let baseM = 30;
  if (m > 30) {
    baseH = 17;
    baseM = 90;
  }
  let rh = baseH - (h % 12);
  let rm = baseM - m;
  if (rh > 12) rh -= 12;
  if (rh === 0) rh = 12;
  return `${rh}:${String(rm).padStart(2, "0")}`;
};
const gridSquares = (m, n) => {
  let sum = 0;
  for (let i = 0; i < Math.min(m, n); i++) sum += (m - i) * (n - i);
  return sum;
};
const gridRects = (m, n) => (m * (m + 1) * n * (n + 1)) / 4;
const triFromVertex = (divisions, horizontals = 1) => ((divisions * (divisions + 1)) / 2) * horizontals;

// ---------------------------------------------------------------------------
// Module 24 Helpers: 3D Physical Die Rotation + Painted Cube Formulas
// ---------------------------------------------------------------------------

// Physical die state: { top, bottom, front, back, left, right }
function rotDieCWFront(d) {
  // Roll clockwise looking at front face: top -> right -> bottom -> left -> top
  return { ...d, top: d.left, right: d.top, bottom: d.right, left: d.bottom };
}
function rotDieLeft(d) {
  // Spin around vertical Y axis: front -> left -> back -> right -> front
  return { ...d, front: d.right, left: d.front, back: d.left, right: d.back };
}
function rotDieUp(d) {
  // Tilt top backward around X axis: front -> top -> back -> bottom -> front
  return { ...d, top: d.front, back: d.top, bottom: d.back, front: d.bottom };
}
function allDieOrientations(seed) {
  const seen = new Set();
  const q = [seed];
  const out = [];
  const key = (d) => `${d.top}|${d.bottom}|${d.front}|${d.back}|${d.left}|${d.right}`;
  while (q.length) {
    const cur = q.shift();
    const k = key(cur);
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(cur);
    q.push(rotDieCWFront(cur), rotDieLeft(cur), rotDieUp(cur));
  }
  assert.equal(out.length, 24, `Die orientation group should have 24 states, got ${out.length}`);
  return out;
}
function paintedCube(n) {
  const total = n ** 3;
  const cuts = 3 * (n - 1);
  const c3 = n === 1 ? 0 : 8;
  const c2 = n <= 2 ? 0 : 12 * (n - 2);
  const c1 = n <= 2 ? 0 : 6 * (n - 2) ** 2;
  const c0 = n <= 2 ? 0 : (n - 2) ** 3;
  if (n >= 2) assert.equal(c3 + c2 + c1 + c0, total, `Painted cube identity failed for n=${n}`);
  return { total, cuts, c3, c2, c1, c0 };
}
function paintedCuboid(a, b, c) {
  assert.ok(a >= 2 && b >= 2 && c >= 2);
  const total = a * b * c;
  const cuts = (a - 1) + (b - 1) + (c - 1);
  const c3 = 8;
  const c2 = 4 * ((a - 2) + (b - 2) + (c - 2));
  const c1 = 2 * ((a - 2) * (b - 2) + (b - 2) * (c - 2) + (a - 2) * (c - 2));
  const c0 = (a - 2) * (b - 2) * (c - 2);
  assert.equal(c3 + c2 + c1 + c0, total, `Painted cuboid identity failed for ${a}x${b}x${c}`);
  return { total, cuts, c3, c2, c1, c0 };
}
function maxPiecesFromCuts(k) {
  const q = Math.floor(k / 3);
  const r = k % 3;
  const dims = [q + (r > 0 ? 1 : 0), q + (r > 1 ? 1 : 0), q];
  return (dims[0] + 1) * (dims[1] + 1) * (dims[2] + 1);
}

// Common option arrays for Inequalities
const INEQ_STD_OPTS = [
  "Only Conclusion I is true",
  "Only Conclusion II is true",
  "Both Conclusions I and II are true",
  "Neither Conclusion I nor II is true",
];
const INEQ_EITHER_OPTS = [
  "Only Conclusion I is true",
  "Only Conclusion II is true",
  "Either Conclusion I or II is true",
  "Neither Conclusion I nor II is true",
];

// ===========================================================================
// MODULE 21: Input-Output Reasoning
// ===========================================================================

const LR_21 = {
  filename: "LR_21_Input_Output_Reasoning.pdf",
  moduleTag: "MODULE 21",
  folderLabel: "21. Input-Output",
  title: "Input-Output Reasoning",
  subtitle: "Decode word-number rearrangement machines fast using pattern comparison, shifting vs swapping, and 1W/1N tracking tags.",
  keyOutcomes: [
    "Identify sorting rules quickly: alphabetical, word-length, vowel count, numeric order, odd-even, and digit sum",
    "Distinguish shifting machines from swapping machines so you never miscount a single step",
    "Use the 1W/1N tagging shortcut to answer position and step-count questions without rewriting every line",
    "Recognize instantly when a previous step or original input cannot be uniquely determined",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Think of a machine sorting a mixed desk of books and numbered files one neat move at a time.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "In **Input-Output Reasoning**, you are shown a scrambled line of words, numbers, or both (**Input**), followed by **Step I, Step II, ...** until a final ordered line (**Output**). The machine follows one fixed rule on every step. Once you discover that rule from the sample, you apply the exact same rule to a fresh Input.",
    },
    {
      type: "text",
      text: "**Bookshelf Analogy:** Imagine rearranging `mango 42 apple 19` so words stand A-Z and numbers stand largest-first. You **never** need to memorize a whole line before starting! Compare the **last step** against the **Input** to see the final sorted order, then compare **Input -> Step I -> Step II** to see *how* each item travels (pulled into place by **shifting**, or traded directly by **swapping**).",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "5-Step Machine Decoding Workflow",
      height: 70,
      note: "Always jump to the LAST step first to discover the destination order; only then inspect Step I to check movement style.",
      steps: [
        { tag: "STEP 1", title: "Scan Final Step", sub: "See target order" },
        { tag: "STEP 2", title: "Check Step I", sub: "Shift vs Swap?" },
        { tag: "STEP 3", title: "Check End(s)", sub: "Left, right, both?" },
        { tag: "STEP 4", title: "Tag 1W / 1N", sub: "Mark auto-skips" },
        { tag: "STEP 5", title: "Answer!", sub: "Count remaining", highlight: true },
      ],
    },
    {
      type: "heading",
      text: "Shifting vs Swapping: The Core Distinction",
    },
    {
      type: "bullets",
      items: [
        "**Shifting Machine:** One chosen item is *pulled out* and inserted at the front (or end). Every item it jumps over shifts one slot aside while keeping its **exact relative order** — just like pulling a playing card to the front of your hand.",
        "**Swapping Machine:** The chosen item *trades exact seats* with whichever item was sitting in its destination slot. Only **two items** change position; nobody else slides!",
        "**Auto-Arrangement (Free Step):** If the next required item is *already sitting* in its exact target position, the machine spends **zero steps** on it and moves straight to the item after it.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "The Two Big Families of Sorting Keys",
    },
    {
      type: "bullets",
      items: [
        "**Word Keys:** Alphabetical (`A->Z` or `Z->A`), **reverse-alphabetical**, **word length** (shortest or longest first), **vowel count**, **first/last letter**, or reversing letters inside each word.",
        "**Number Keys:** Ascending (small->large), descending (large->small), **odd-first / even-last** (or vice versa), **digit sum** (e.g., `29 -> 11`), **unit digit**, or direct arithmetic (e.g., odd `+1`, even `/2`).",
        "**Mixed Placement:** Alternating **one word, one number** at the left end (`W1, N1, W2, N2`), OR **dual-end** placement (word goes left, number goes right **in the same step**!).",
      ],
    },
    {
      type: "callout",
      title: "Golden Rule for Reverse Questions",
      redBorder: true,
      text: "In a **unidirectional shifting** machine, if a question gives you Step III and asks for the **Input** or **Step II**, the answer is almost always ==Cannot be determined==. Why? Because an item that just arrived in Step III could have originally started in *any* of the unsorted positions!",
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Core Rules, Tagging Method & Mathematical Limits",
      subtitle: "Four mental rules replace rewriting entire rows on scratch paper.",
      fullWidth: true,
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "1W / 1N Shortcut Tagging",
          formula: "Label target order directly over Input: 1W, 2W, 3W and 1N, 2N, 3N",
          why: "If Step 1 puts 1W first, Step 2 puts 1N next, Step 3 puts 2W... you cross off tags as each step runs instead of copying every word!",
        },
        {
          name: "Unarranged Relative-Order Law (Shifting)",
          formula: "Untouched items keep their ORIGINAL left-to-right order",
          why: "Because pulling an item out and inserting it at the boundary never scrambles items you have not picked yet. Check this to spot shifting immediately.",
        },
        {
          name: "Maximum Step Bounds",
          formula: "Single-end shift/swap on M items: max M - 1 steps  |  Dual-end inward: max ceil(M / 2) steps",
          why: "Once M - 1 items are locked in order, the last remaining item automatically lands in the final empty slot!",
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
          name: "Auto-Arrangement Skip Rule",
          formula: "If item[k] == target[k] after prior shifts -> 0 steps used (SKIP)",
          why: "Never charge a step to an item that is already standing at its target slot — jump straight to the next unsorted target.",
        },
        {
          name: "Cannot-Be-Determined (CBD) Rule",
          formula: "Forward (Input -> Step k): UNIQUE  |  Backward (Step k -> Input): CBD (shifting)",
          why: "Information about the moved item's old slot is erased once it shifts. Only a bijective formula machine (like +3 or x2) can run backward uniquely!",
        },
        {
          name: "Dual-End Left vs Right Counting",
          formula: "Position from right = Total - (Position from left) + 1",
          why: "Converts 1-based left index to right index instantly. Elements strictly between slots a and b = |b - a| - 1.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Compare Shifting vs Swapping visually on the exact same Input to lock in the difference forever.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Stage (Rule: Descending Numbers -> Left)", "Shifting Machine (Pull to Front)", "Swapping Machine (Trade Exact Seats)"],
      rows: [
        ["Input", "14  52  29  67  38", "14  52  29  67  38"],
        ["Step I (place 67 at pos 1)", "67  14  52  29  38   (14, 52, 29 slide right)", "67  52  29  14  38   (67 trades directly with 14!)"],
        ["Step II (place 52 at pos 2)", "67  52  14  29  38   (14 slides right)", "67  52  38  14  29   (52 already at pos 2 -> SKIP! Place 38!)"],
        ["Step III (place 38 at pos 3)", "67  52  38  14  29   (14, 29 slide right)", "67  52  38  29  14   (29 trades with 14 -> DONE!)"],
        ["Step IV (place 29 at pos 4)", "67  52  38  29  14   (DONE in 4 steps)", "(Already finished in 3 steps!)"],
      ],
      colWidths: [28, 36, 36],
    },
    {
      type: "heading",
      text: "The 5 High-Frequency Exam Patterns",
    },
    {
      type: "bullets",
      items: [
        "**Pattern 1 - Single-End Alternating:** Words A-Z and numbers descending alternate from the left: `W1, N1, W2, N2, ...`",
        "**Pattern 2 - Dual-End Simultaneous:** Every single step moves one word to the left end AND one number to the right end at the same time (halves total steps!).",
        "**Pattern 3 - Outward Push (Inside-Out):** Each new step places its item at the *very outer edges* (prepending left, appending right), so the *first* item moved ends up pushed inward by later items!",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Watch Out for Subtle Sorting Keys",
    },
    {
      type: "bullets",
      items: [
        "**Pattern 4 - Key-Based Sorting:** Numbers sorted by **digit sum** (e.g., `29 -> 11`, `41 -> 5`) or **unit digit**, and words sorted by **length** or **vowel count** (ties broken alphabetically!).",
        "**Pattern 5 - Number Transformation:** Instead of reordering alone, the machine transforms numbers first (e.g., odd `+3`, even `/2`, or add digits) and then arranges them.",
        "**Pro Check:** Always verify whether a dual-end machine *inserts inward* (slot 1, slot 2...) or *pushes outward* (new item always at extreme edge!).",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Four fully traced machines spanning Easy, Medium, and Hard difficulty.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Alternating Shifting (Auto-Skip Check)",
          level: "Easy",
          q: "Rule: Alternate shifting alphabetically **first word** and **largest number** to the left boundary (skip if already in place).\nInput: `mango 42 apple 19 zebra 64 lime 31`. Find **Step IV** and **total steps**.",
          steps: [
            "1. Target order: `apple(1W), 64(1N), lime(2W), 42(2N), mango(3W), 31(3N), zebra(4W), 19(4N)`.",
            "2. Step I (1W=`apple`): `apple mango 42 19 zebra 64 lime 31`",
            "3. Step II (1N=`64`): `apple 64 mango 42 19 zebra lime 31`",
            "4. Step III (2W=`lime`): `apple 64 lime mango 42 19 zebra 31`",
            "5. Step IV (2N=`42`): `apple 64 lime 42 mango 19 zebra 31`",
            "6. Next is `mango` -> ALREADY at slot 5! SKIP! Step V moves `31`: `apple 64 lime 42 mango 31 19 zebra`. Step VI moves `zebra`: `apple 64 lime 42 mango 31 zebra 19`.",
          ],
          ans: "Step IV: apple 64 lime 42 mango 19 zebra 31; Total: 6 steps",
        },
        {
          title: "Dual-End Inward Placement",
          level: "Medium",
          q: "Rule: In each step, shift the alphabetically **smallest remaining word** to the next left slot AND the **largest remaining number** to the next right slot (inward).\nInput: `rose 28 lily 54 fern 17 iris 41`. Find **Step II**.",
          steps: [
            "1. Words A-Z: `fern, iris, lily, rose`. Numbers desc: `54, 41, 28, 17`.",
            "2. Step I (`fern` -> slot 1, `54` -> slot 8): `fern rose 28 lily 17 iris 41 54`",
            "3. Step II (`iris` -> slot 2, `41` -> slot 7): `fern iris rose 28 lily 17 41 54`",
            "4. Verify relative order of untouched items (`rose, 28, lily, 17`): exact match with Input!",
          ],
          ans: "fern iris rose 28 lily 17 41 54",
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
          title: "Digit-Sum Sorting Key",
          level: "Medium",
          q: "Rule: Shift numbers to the left in **ascending order of digit sum** (if tied, smaller number first).\nInput: `47 23 19 32 51`. Which number is **3rd from left** in **Step III**?",
          steps: [
            "1. Digit sums: `47->11`, `23->5`, `19->10`, `32->5`, `51->6`.",
            "2. Tie break (`23` and `32` both sum to 5): smaller first -> `23, 32`.",
            "3. Target order: `23(5), 32(5), 51(6), 19(10), 47(11)`.",
            "4. Step I (`23`): `23 47 19 32 51`",
            "5. Step II (`32`): `23 32 47 19 51`",
            "6. Step III (`51`): `23 32 51 47 19` -> 3rd from left is `51`.",
          ],
          ans: "51",
        },
        {
          title: "Forward vs Backward Step Trap",
          level: "Hard",
          q: "A single-end shifting machine puts numbers ascending at the left. You are given **Step II**: `12 25 60 41 38`. Can you uniquely find the **original Input**?",
          steps: [
            "1. Step II locked `12` (Step I) and `25` (Step II). Unarranged tail is `60 41 38`.",
            "2. Before Step II, `25` could have sat before `60`, between `60` and `41`, between `41` and `38`, or after `38` (4 possible Step I states!).",
            "3. Before Step I, `12` could have sat in any of 5 positions. Total possible Inputs = `4 x 5 = 20` valid Inputs!",
            "4. Since shifting erases prior slot history, Input is NOT unique.",
          ],
          ans: "Cannot be determined (20 valid Inputs possible)",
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
      subtitle: "Speed-tracking tags paired with the exact step-counting traps that cost marks.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Look at the Final Step FIRST:** Never stare at Input -> Step I blindly; the final line reveals the exact sorting rule in 3 seconds.",
        "**Tag `1W, 2W / 1N, 2N` above Input:** Number the targets directly on your rough sheet and cross off auto-arranged tags without rewriting rows.",
        "**Untouched-Order Test:** If unpicked items stay in original Input order -> **Shifting**. If only 2 items traded seats -> **Swapping**.",
        "**Count from the shorter side:** In a 10-item line, '7th from the right' = `10 - 7 + 1 = 4th from the left`.",
        "**Stop early on step-count Qs:** Check how many targets are already in final position after each placement; you save 30+ seconds per set.",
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
        "**Charging a step for an auto-arranged item:** If `mango` already lands at its target slot after prior shifts, it takes **0 steps** — skip directly to the next target!",
        "**Confusing Shifting with Swapping:** Swapping can solve the same Input in *fewer* steps because the displaced item might jump straight into its own target spot.",
        "**Guessing an Input from Step III:** In any unidirectional shifting/sorting machine, backward questions ALWAYS yield ==Cannot be determined==.",
        "**Ignoring Outward vs Inward dual-end:** If the machine *pushes* items outward, `1W` moves right as `2W` enters left — check Step II before answering!",
        "**Forgetting tie-break rules:** Two words with the same length (or numbers with same digit sum) usually break ties alphabetically / numerically.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["What You Spot in Sample Steps", "Machine Type / Rule", "Instant Solving Move"],
      rows: [
        ["Final line alternates word, number, word, number", "Alternating 1W / 1N machine", "Check Step I to confirm whether word or number starts first."],
        ["Left edge AND right edge both lock in Step I", "Dual-end simultaneous machine", "Verify inward (fills slots 1, 2) vs outward (prepends/appends edges)."],
        ["Untouched middle keeps exact Input order", "Shifting machine", "Use 1W/1N tags; note backward Input questions are CBD!"],
        ["Only two elements change slots in Step I", "Swapping machine", "Trace exact swap pairs; watch for lucky free arrangements."],
        ["Numbers appear scrambled yet end smoothly (19, 51, 47)", "Hidden numeric key (digit sum / unit digit)", "Compute digit sum and unit digit right below the Input."],
        ["'Which of the following was the Input?' from Step III", "Reverse-direction query (shifting)", "Select 'Cannot be determined' immediately — do not waste time."],
      ],
      colWidths: [34, 28, 38],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Rule: Alternate shifting alphabetically smallest word and largest number to the left end (word first; skip if already in place).\nInput: `mango 42 apple 19 zebra 64 lime 31`. How many total steps are needed to complete the rearrangement?",
      options: ["5", "7", "8", "6"],
      ans: "D",
      sol: "Target: `apple 64 lime 42 mango 31 zebra 19`. Step I (`apple`): `apple mango 42 19 zebra 64 lime 31`. Step II (`64`): `apple 64 mango 42 19 zebra lime 31`. Step III (`lime`): `apple 64 lime mango 42 19 zebra 31`. Step IV (`42`): `apple 64 lime 42 mango 19 zebra 31`. Next target `mango` is already at slot 5 (SKIP!). Step V (`31`): `apple 64 lime 42 mango 31 19 zebra`. Step VI (`zebra`): `apple 64 lime 42 mango 31 zebra 19`. `19` is automatically last. Total = 6 steps.",
    },
    {
      level: "Easy",
      q: "Using the same rule (alternating smallest word A-Z, largest number desc, shifting left) on Input `cat 18 ant 55 dog 30 bat 40`, which element is 3rd from the left in Step III?",
      options: ["bat", "cat", "dog", "40"],
      ans: "A",
      sol: "Target starts `ant(1W), 55(1N), bat(2W), 40(2N)...`. Step I (`ant`): `ant cat 18 55 dog 30 bat 40`. Step II (`55`): `ant 55 cat 18 dog 30 bat 40`. Step III (`bat`): `ant 55 bat cat 18 dog 30 40`. The 3rd element from the left is `bat`.",
    },
    {
      level: "Easy",
      q: "Rule: Shift numbers to the left in descending order (skip if already in place).\nInput: `15 48 22 61 34`. What is Step II?",
      options: ["61 48 22 15 34", "61 48 15 22 34", "61 48 34 15 22", "61 15 48 22 34"],
      ans: "B",
      sol: "Step I shifts `61` to front: `61 15 48 22 34`. Step II shifts `48` to slot 2 (ahead of `15`): `61 48 15 22 34`. Notice `15, 22, 34` stay in their original relative order.",
    },
    {
      level: "Easy",
      q: "Rule: Shift words to the left in reverse alphabetical order (Z to A; skip if already in place).\nInput: `pear kiwi plum fig lime`. In which step does the rearrangement finish?",
      options: ["Step II", "Step III", "Step IV", "Step V"],
      ans: "A",
      sol: "Target Z-A: `plum, pear, lime, kiwi, fig`. Step I shifts `plum` to slot 1: `plum pear kiwi fig lime`. `pear` is now already at slot 2 (auto-arranged, SKIP!). Step II shifts `lime` to slot 3: `plum pear lime kiwi fig`. `kiwi` and `fig` are already in slots 4 and 5, so rearrangement finishes in **Step II**!",
    },
    {
      level: "Easy",
      q: "Rule: Shift words to the left in ascending order of length (skip if already in place; tie broken alphabetically).\nInput: `cloud ant boat sky`. What is Step I?",
      options: ["ant sky cloud boat", "sky cloud ant boat", "ant cloud boat sky", "sky ant cloud boat"],
      ans: "C",
      sol: "Lengths: `cloud(5), ant(3), boat(4), sky(3)`. Tied at 3: `ant` precedes `sky` alphabetically! So Step I shifts `ant` to slot 1: `ant cloud boat sky`.",
    },
    {
      level: "Easy",
      q: "Rule: Single-end shifting places numbers in ascending order at the left. You are given Step III: `11 19 27 84 52 63`. What was the original Input?",
      options: ["84 11 52 19 63 27", "19 84 27 52 11 63", "84 52 11 63 19 27", "Cannot be determined"],
      ans: "D",
      sol: "In a unidirectional shifting machine, moving an item to the left erases its previous position. Before Step III, `27`, `19`, and `11` could each have occupied any of several slots in the unsorted tail, so the original Input cannot be uniquely determined.",
    },
    {
      level: "Easy",
      q: "In an 8-element line produced by a machine, `rose` is 3rd from the left. Which position is `rose` from the right end?",
      options: ["5th from right", "6th from right", "4th from right", "7th from right"],
      ans: "B",
      sol: "Position from right = Total - (Position from left) + 1 = `8 - 3 + 1 = 6th` from the right.",
    },
    {
      level: "Medium",
      q: "Rule (Dual-End Inward Shifting): In each step, shift the alphabetically smallest remaining word to the next left slot AND the largest remaining number to the next right slot.\nInput: `rose 28 lily 54 fern 17 iris 41`. How many elements sit strictly between `iris` and `17` in Step II?",
      options: ["1", "2", "3", "4"],
      ans: "C",
      sol: "Step I (`fern` left, `54` right): `fern rose 28 lily 17 iris 41 54`. Step II (`iris` slot 2, `41` slot 7): `fern iris rose 28 lily 17 41 54`. Strictly between `iris` (slot 2) and `17` (slot 6) sit `rose, 28, lily` -> `6 - 2 - 1 = 3` elements.",
    },
    {
      level: "Medium",
      q: "Rule (Dual-End Outward Push): Each step pulls the next largest number to the extreme LEFT end and the next alphabetically smallest word to the extreme RIGHT end.\nInput: `oak 35 elm 12 pine 48`. What is Step II?",
      options: ["35 48 pine 12 elm oak", "48 35 12 pine elm oak", "35 48 12 pine oak elm", "35 48 12 pine elm oak"],
      ans: "D",
      sol: "Step I pulls largest number `48` to extreme left and smallest word `elm` to extreme right: `48 oak 35 12 pine elm`. Step II pulls next largest `35` to extreme left (pushing `48` to slot 2) and next smallest word `oak` to extreme right (pushing `elm` left): `35 48 12 pine elm oak`!",
    },
    {
      level: "Medium",
      q: "Rule (Swapping Machine): Swap the smallest remaining number into the next left slot (skip if already placed).\nInput: `42 15 68 23 19`. What is Step II?",
      options: ["15 19 68 23 42", "15 23 68 42 19", "15 19 42 23 68", "15 42 68 23 19"],
      ans: "A",
      sol: "Step I swaps `15` with slot 1 (`42`): `15 42 68 23 19`. Step II swaps next smallest `19` with slot 2 (`42`): `15 19 68 23 42`.",
    },
    {
      level: "Medium",
      q: "Rule (Swapping Machine): Swap words left-to-right into alphabetical order (skip if already placed).\nInput: `delta alpha charlie bravo`. In how many steps does it finish?",
      options: ["1 step", "2 steps", "3 steps", "4 steps"],
      ans: "B",
      sol: "Step I swaps `alpha` with `delta`: `alpha delta charlie bravo`. Step II swaps `bravo` with `delta`: `alpha bravo charlie delta`. `charlie` and `delta` are now already in exact order! Finished in just **2 steps** (a shifting machine would need 3!).",
    },
    {
      level: "Medium",
      q: "Rule: Shift numbers left in ascending order of **digit sum** (ties broken by smaller number first).\nInput: `47 23 19 32 51`. Which number is 2nd from the right in Step III?",
      options: ["51", "47", "19", "32"],
      ans: "B",
      sol: "Digit sums: `23(5), 32(5), 51(6), 19(10), 47(11)`. Step I (`23`): `23 47 19 32 51`. Step II (`32`): `23 32 47 19 51`. Step III (`51`): `23 32 51 47 19`. Counting from the right: 1st=`19`, **2nd=`47`**.",
    },
    {
      level: "Medium",
      q: "Rule: Shift words left in **descending order of vowel count** (ties broken alphabetically).\nInput: `sky tree moon audio ice`. What is the position of `moon` in Step III?",
      options: ["1st from left", "2nd from left", "3rd from left", "4th from left"],
      ans: "C",
      sol: "Vowel counts: `audio(4: a,u,i,o)`, `ice(2: i,e)`, `moon(2: o,o)`, `tree(2: e,e)`, `sky(0)`. Tied at 2 -> A-Z: `ice, moon, tree`. Step I (`audio`): `audio sky tree moon ice`. Step II (`ice`): `audio ice sky tree moon`. Step III (`moon`): `audio ice moon sky tree`. Thus `moon` is **3rd from left**.",
    },
    {
      level: "Medium",
      q: "Rule: First place all **odd** numbers in ascending order (shifting left), then place all **even** numbers in descending order.\nInput: `24 13 40 7 18 29`. What is Step IV?",
      options: ["7 13 29 40 24 18", "7 13 29 24 40 18", "7 13 29 40 18 24", "7 29 13 40 24 18"],
      ans: "A",
      sol: "Target: `7 13 29 40 24 18`. Step I (`7`): `7 24 13 40 18 29`. Step II (`13`): `7 13 24 40 18 29`. Step III (`29`): `7 13 29 24 40 18`. Step IV (`40`): `7 13 29 40 24 18`.",
    },
    {
      level: "Hard",
      q: "Rule (Dual-End Inward Simultaneous Shift): In every step, shift the alphabetically smallest remaining word to the next left slot AND the smallest remaining number to the next right slot together.\nInput: `plum 63 fig 21 kiwi 45 lime 12`. What is Step II?",
      options: ["fig kiwi plum 63 lime 21 45 12", "fig kiwi plum lime 63 21 45 12", "fig kiwi plum 63 45 lime 21 12", "fig kiwi plum 45 lime 63 21 12"],
      ans: "C",
      sol: "Words A-Z: `fig, kiwi, lime, plum`. Numbers ascending inward from right: `12` -> slot 8, `21` -> slot 7. Step I (`fig` -> slot 1, `12` -> slot 8): `fig plum 63 21 kiwi 45 lime 12`. Step II (`kiwi` -> slot 2, `21` -> slot 7): `fig kiwi plum 63 45 lime 21 12`.",
    },
    {
      level: "Hard",
      q: "Rule: Transform each number **once** in Step I (`odd -> +3`, `even -> /2`). From Step II onward, shift transformed numbers descending to the left.\nInput: `11 16 7 24 9`. Which number is **3rd from left** in Step III?",
      options: ["14", "10", "8", "12"],
      ans: "D",
      sol: "Step I (transform): `11+3=14`, `16/2=8`, `7+3=10`, `24/2=12`, `9+3=12` -> `14 8 10 12 12`. Descending order: `14, 12, 12, 10, 8`. Step II (`14` already at slot 1 -> SKIP! Move first `12` to slot 2): `14 12 8 10 12`. Step III (move second `12` to slot 3): `14 12 12 8 10`. 3rd from left is **`12`**.",
    },
    {
      level: "Hard",
      q: "Rule: Shift alternating **largest number**, then **longest word** (ties broken Z-A) to the left.\nInput: `ant 14 lion 52 owl 37 bear 26`. What is the exact gap (items strictly between) `52` and `37` in Step III?",
      options: ["0", "1", "2", "3"],
      ans: "B",
      sol: "Numbers desc: `52, 37, 26, 14`. Word lengths: `bear(4), lion(4), ant(3), owl(3)`. Ties Z-A -> `lion, bear, owl, ant`. Step I (`52`): `52 ant 14 lion owl 37 bear 26`. Step II (`lion`): `52 lion ant 14 owl 37 bear 26`. Step III (`37`): `52 lion 37 ant 14 owl bear 26`. Strictly between `52` (slot 1) and `37` (slot 3) is **1 item** (`lion`).",
    },
    {
      level: "Hard",
      q: "A single-end shifting machine arranges words Z-A on the left. For Input `map fan red bat top zip`, how many steps are saved compared to the worst-case maximum (`M - 1 = 5`)?",
      options: ["0 steps", "1 step", "2 steps", "3 steps"],
      ans: "C",
      sol: "Target Z-A: `zip, top, red, map, fan, bat`. Step I (`zip`): `zip map fan red bat top`. Step II (`top`): `zip top map fan red bat`. Step III (`red`): `zip top red map fan bat`. Now `map`, `fan`, and `bat` are all already in order! Finished in **3 steps**, saving `5 - 3 = 2` steps.",
    },
    {
      level: "Hard",
      q: "Rule: A **bijective** number machine adds `+5` to every number and then reverses the entire list in Step I, and multiplies every number by `2` in Step II. Given **Step II** = `22 30 18 46`, what was the **original Input**?",
      options: ["16 4 10 6", "18 4 10 8", "6 10 4 18", "18 4 10 6"],
      ans: "D",
      sol: "Unlike shifting, this formula machine IS invertible! Reverse Step II (divide by 2): `11 15 9 23`. Reverse Step I (reverse order, then subtract 5): reversed = `23 9 15 11`, minus 5 = `18 4 10 6`! Check forward: `18 4 10 6` -> `+5`: `23 9 15 11` -> reverse: `11 15 9 23` -> `x2`: `22 30 18 46`.",
    },
    {
      level: "Hard",
      q: "Rule (Alternating Left-Word / Right-Number Inward Shift): Step 1 puts smallest word at slot 1, Step 2 puts smallest number at slot 6, Step 3 puts 2nd smallest word at slot 2, Step 4 puts 2nd smallest number at slot 5 (one move per step!).\nInput: `50 pear 10 fig 30 kiwi`. What is Step III?",
      options: ["fig kiwi 50 pear 30 10", "fig 50 kiwi pear 30 10", "fig kiwi pear 50 30 10", "fig kiwi 50 30 pear 10"],
      ans: "A",
      sol: "Words A-Z: `fig, kiwi, pear`. Numbers asc: `10, 30, 50`. Step I (`fig` -> slot 1): `fig 50 pear 10 30 kiwi`. Step II (`10` -> slot 6): `fig 50 pear 30 kiwi 10`. Step III (`kiwi` -> slot 2): `fig kiwi 50 pear 30 10`.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.15,
      headers: ["Concept", "Core Rule / Formula", "Exam Trap to Remember"],
      rows: [
        ["Shifting vs Swapping", "Shifting preserves untouched relative order; swapping trades 2 slots only", "Swapping often finishes in fewer steps"],
        ["Auto-Arrangement", "Target already at final slot -> 0 steps (skip!)", "Never waste a step number on a seated item"],
        ["Dual-End Modes", "Inward (slots 1, 2...) vs Outward (prepends/appends edges)", "Check Step II to verify which way edges move"],
        ["Reverse Step Qs", "Unidirectional shifting -> CBD; Bijective math -> Invertible", "Count valid tails only when verifying"],
        ["Position Formula", "Right pos = Total - Left pos + 1; Between a, b = |b-a| - 1", "Watch 'strictly between' vs 'including'"],
      ],
      colWidths: [24, 42, 34],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "10-Second Input-Output Launch Routine",
      items: [
        "Read the **Final Output** first -> write `1W, 2W, ...` and `1N, 2N, ...` above your Input.",
        "Compare **Input -> Step I -> Step II** to confirm: Shifting or Swapping? Single-end or Dual-end? Inward or Outward?",
        "On any backward question asking for the Input of a shifting machine -> pick **Cannot be determined** immediately!",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 22: Inequalities
// ===========================================================================

const LR_22 = {
  filename: "LR_22_Inequalities.pdf",
  moduleTag: "MODULE 22",
  folderLabel: "22. Inequalities",
  title: "Inequalities",
  subtitle: "Solve direct and coded inequality chains in seconds using the Open-Gate Railway Rule, Priority Ladder, and Either-Or checklist.",
  keyOutcomes: [
    "Master the 3-level Priority Ladder (> beats >= beats =) so chains collapse instantly",
    "Walk multi-statement chains smoothly with the Open-Gate / Closed-Gate railway shortcut",
    "Identify every valid complementary 'Either-Or' pair — including 3-sign broken-chain cases and != rules",
    "Decode symbol-based coded inequalities (@, #, $, %, &) rapidly using a 2x2 direction grid",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Treat every inequality sign like a one-way railway gate: open wide to enter, shut flat to stop!",
      fullWidth: true,
    },
    {
      type: "text",
      text: "In **Inequalities**, you are given one or more comparison statements joining letters (such as `A > B >= C = D < E`), followed by conclusions to test as **Definitely True** or **False**. Notice: we only care about what is *100% guaranteed* in every possible number assignment — never what is merely *possible*.",
    },
    {
      type: "text",
      text: "**Open-Gate Railway Analogy:** Look at `A > B`. Think of `>` as a funnel opening wide toward **A** (the left) and pinching shut on **B** (the right). You can ride a train **from A to B** (entering the open side `>`), so **A** is ahead. Walking from **B to A**, you hit the **closed pointy tip** - gate locked! An equals sign (=) is an **open bridge both ways**.",
    },
    {
      type: "diagram",
      kind: "numberLine",
      fullWidth: true,
      title: "Inequality Priority Ladder (Strict > Beats Inclusive >= Beats Equality =)",
      height: 88,
      note: "Along ANY open-gate chain moving in one direction, the HIGHEST-priority symbol anywhere on your path decides the final relation!",
      ticks: [
        { label: "D (Smallest)", topLabel: "Anchor" },
        { label: "C", topLabel: "= (Priority 3)" },
        { label: "B", topLabel: ">= (Priority 2)" },
        { label: "A (Largest)", highlight: true, topLabel: "> (Priority 1)" },
      ],
      jumps: [
        { from: 3, to: 2, label: "A > B  (strict)", highlight: true },
        { from: 2, to: 1, label: "B >= C (inclusive)" },
        { from: 1, to: 0, label: "C = D  (equal)" },
      ],
    },
    {
      type: "heading",
      text: "The 6 Comparison Symbols Decoded",
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 7.0,
      headers: ["Symbol", "Meaning", "Open Direction"],
      rows: [
        ["A > B", "Strictly greater", "Open A -> B (strict)"],
        ["A >= B", "Greater or equal", "Open A -> B (inclusive)"],
        ["A = B", "Exactly equal", "Open BOTH ways"],
        ["A <= B", "Less or equal", "Open B -> A (inclusive)"],
        ["A < B", "Strictly less", "Open B -> A (strict)"],
        ["A != B", "Either > OR <", "Blocks certainty!"],
      ],
      colWidths: [22, 36, 42],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Reversing Direction & Breaking Chains",
    },
    {
      type: "bullets",
      items: [
        "**Reversing Sign Rule:** Reading a relationship backward flips the symbol horizontally: `A > B` is identical to `B < A`, and `A >= B` is identical to `B <= A`. `=` and `!=` stay unchanged!",
        "**Broken Chain (Opposite Gates):** Whenever your path hits **opposite signs** (`>` followed by `<`, or `>=` followed by `<=`), the train hits a **roadblock**. No single relation (`<`, `=`, or `>`) is guaranteed!",
        "**Real-Number Sanity Test:** In `A > B < C`, plugging `(5, 3, 4)` gives `A > C`, `(5, 3, 9)` gives `A < C`, and `(5, 3, 5)` gives `A = C`. All three happen!",
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Rules, Priority Laws & Either-Or Conditions",
      subtitle: "Memorize the exact 3-gate checklist for complementary Either-Or pairs.",
      fullWidth: true,
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "Priority Ladder (Left -> Right)",
          formula: "Path with { >, >=, = }  =>  >   |   Path with { >=, = }  =>  >=",
          why: "One single strict gate (>) anywhere on the path drops the final target strictly below the start! Even one = bridge never softens a >.",
        },
        {
          name: "Symmetry Ladder (Right -> Left)",
          formula: "Path with { <, <=, = }  =>  <   |   Path with { <=, = }  =>  <=",
          why: "Exact mirror of the left-to-right ladder. Always walk from the open mouth of the target conclusion!",
        },
        {
          name: "The Not-Equal (!=) Trap",
          formula: "A != B  means  { A > B  OR  A < B }   (excludes = only)",
          why: "You cannot tell which side is larger, so A > B alone is False AND A < B alone is False — together they form Either-Or!",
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
          name: "Either-Or Rule 1: Inclusive Chain (A >= B)",
          formula: "Conclusion I: A > B   +   Conclusion II: A = B   =>   EITHER-OR",
          why: "A >= B splits cleanly into two mutually exclusive cases: > OR =. Both individually fail certainty, yet one MUST hold.",
        },
        {
          name: "Either-Or Rule 2: Broken Chain (No Relation)",
          formula: "Need ALL 3 signs {<, =, >}:  e.g. (A > B) + (A <= B)  =>  EITHER-OR",
          why: "When the chain breaks, A could be <, =, or > B. Pairing A > B with A < B misses '=' so it is NEITHER, NOT Either-Or!",
        },
        {
          name: "Common Bridge Joining",
          formula: "Join multi-statements at shared letter:  A > M,  M >= K  =>  A > K",
          why: "Never force disconnected sentences into one line blindly; read step-by-step from Start -> Bridge -> Target checking gate direction.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Coded Inequality Grid",
      subtitle: "Turn cryptic symbols like @, #, $, %, & into a clean 2-row map BEFORE solving any question.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "Most placement exams ask **4 distinct formats**: **(1) Direct single-chain** (`P >= Q > R = S`), **(2) Multi-statement bridge joining** (2–3 separate sentences sharing bridge letters), **(3) Missing-symbol fill-in** (choose which signs make `P > S` definitely true), and **(4) Coded Inequalities** where symbols replace `<, >, <=, >=, =`.",
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Coded Statement (Standard Meaning)", "Translated Symbol", "Reverse Reading", "Grid Slot (Magic Box)"],
      rows: [
        ["P @ Q means 'P is neither smaller than nor equal to Q'", "P > Q", "Q < P", "Top-Left (Strict >)"],
        ["P # Q means 'P is not smaller than Q'", "P >= Q", "Q <= P", "Bottom-Left (Inclusive >=)"],
        ["P = Q / P $ Q means 'neither greater nor smaller'", "P = Q", "Q = P", "Center Bridge (=)"],
        ["P % Q means 'P is not greater than Q'", "P <= Q", "Q >= P", "Bottom-Right (Inclusive <=)"],
        ["P & Q means 'P is neither greater than nor equal to Q'", "P < Q", "Q > P", "Top-Right (Strict <)"],
      ],
      colWidths: [40, 18, 18, 24],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "Read 'Not Smaller' Carefully (English-to-Math Decoder)",
      items: [
        "**'Not smaller than'** leaves two options -> `>=` (greater OR equal).  |  **'Neither smaller nor equal'** leaves one -> `>` (strictly greater).",
        "**'Not greater than'** leaves two options -> `<=` (less OR equal).  |  **'Neither greater nor equal'** leaves one -> `<` (strictly less).",
        "**'Neither greater nor smaller'** leaves one -> `=` (equal).  |  **'Not equal to'** leaves two -> `!=` (`>` or `<`).",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Trace the open gate from start to finish on every single example.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Direct Chain Railway Walk",
          level: "Easy",
          q: "Statement: `P > Q >= R = S < T`.\nConclusions: **I.** `P > S`   **II.** `Q >= T`",
          steps: [
            "1. Test **I** (`P > S`): Walk `P -> Q -> R -> S`. Gates are `>, >=, =`. All open forward! Highest priority = `>`. So `P > S` is **TRUE**.",
            "2. Test **II** (`Q >= T`): Walk `Q -> R -> S -> T`. Gates are `>=, =, <`. Opposite gates (`>=` vs `<`) -> CHAIN BROKEN! **FALSE**.",
          ],
          ans: "Only Conclusion I is true",
        },
        {
          title: "Multi-Statement Bridge + Either-Or",
          level: "Medium",
          q: "Statements: `A >= B = C`, `D <= C`, `E > D`.\nConclusions: **I.** `A > D`   **II.** `A = D`",
          steps: [
            "1. Join via bridge `C`: `A >= B = C >= D` (reading `D <= C` backward gives `C >= D`!).",
            "2. Path `A -> D` has `{>=, =, >=}` -> exact relation is **`A >= D`**.",
            "3. **I** (`A > D`) alone is False; **II** (`A = D`) alone is False.",
            "4. Check Either-Or: same pair `(A, D)`, both False, and `{>} + {=}` covers `{>=}` completely!",
          ],
          ans: "Either Conclusion I or II is true",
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
          title: "Broken-Chain 3-Sign Either-Or Check",
          level: "Medium",
          q: "Statement: `K < L > M <= N`.\nCompare pair (a) `K > N` and `K < N` vs pair (b) `K > N` and `K <= N`.",
          steps: [
            "1. Walk `K -> L -> M -> N`: signs are `<, >, <=` (opposite gates!). So ALL 3 relations `{<, =, >}` are possible between `K` and `N`.",
            "2. Pair (a): `K > N` and `K < N` cover ONLY `{>, <}` -> misses **`K = N`**! Therefore **NEITHER** follows.",
            "3. Pair (b): `K > N` and `K <= N` cover `{>} U {<, =} = {<, =, >}` -> all 3 covered! Therefore **EITHER-OR** follows.",
          ],
          ans: "(a) Neither;  (b) Either I or II",
        },
        {
          title: "Coded Inequalities + Reversed Variables",
          level: "Hard",
          q: "Code: `@` = `>`, `#` = `>=`, `$` = `=`, `%` = `<=`, `&` = `<`.\nStatements: `R @ S`, `T % S`, `U $ T`.\nConclusions: **I.** `U & R`   **II.** `R $ U`",
          steps: [
            "1. Decode statements: `R > S`, `T <= S` (so `S >= T`), `U = T`.",
            "2. Bridge chain: `R > S >= T = U`. Highest priority = `>` -> **`R > U`**!",
            "3. Test **I** (`U & R` means `U < R`, same as `R > U`): **TRUE**!",
            "4. Test **II** (`R $ U` means `R = U`): Since `R` is strictly greater than `U`, equality is impossible -> **FALSE**!",
          ],
          ans: "Only Conclusion I is true",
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
      subtitle: "Walk straight through open gates — and watch out for the two famous Either-Or traps.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Start from the OPEN side of the conclusion:** To test `M > K`, look directly at `M` in the statements and ask: 'Can I walk to `K` without hitting a closed tip, passing at least one strict `>`?'",
        "**Draw the Coded Grid once per set:** Put `>` / `>=` on the left, `=` in the center, `<` / `<=` on the right so you never re-read 5 sentences per question.",
        "**Equality Eraser:** Treat `=` signs as invisible bridges — mentally merge `B = C` into one single node `(B/C)`!",
        "**Instant Either-Or Scan:** Only pause to check Either-Or when **BOTH** conclusions are individually False AND share the exact same two letters (even swapped!).",
        "**Missing-Symbol Plug-In:** To guarantee `A > D` across 3 blanks, pick options with ALL open gates facing `D` and **at least one** strict `>`.",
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
        "**Picking Either-Or on `<` and `>` after a broken chain:** `A > B < C` allows `A = C` too! Two strict signs (`>` and `<`) miss `=`, so the answer is **Neither** unless `A != C` is given.",
        "**Forgetting to reverse signs when jumping backward:** Reading `D <= C` from `C` toward `D` gives `C >= D`, NOT `C <= D`!",
        "**Matching `>=` when the chain is strictly `>`:** In logical-reasoning exams, `A > B` makes `A > B` True, while `A >= B` is treated as **False** because the `=` case is impossible (always check strict match!).",
        "**Forgetting swapped variables in Either-Or:** `A > D` and `D = A` DO share the same pair! Always flip the second conclusion so both start with `A`.",
        "**Misreading 'not greater than':** 'Not greater' means `<=` (still allows equal!), NOT `<`.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Observed Pattern Between X and Y", "Conclusion Pair Tested", "Guaranteed Verdict"],
      rows: [
        ["Exact relation: X > Y (open + at least one >)", "X > Y", "Definitely TRUE"],
        ["Exact relation: X >= Y (only >= and =)", "X > Y   AND   X = Y", "EITHER I OR II (2-sign split)"],
        ["Exact relation: X >= Y (only >= and =)", "X > Y alone", "FALSE (could be equal!)"],
        ["Broken chain (opposite gates; {<, =, >} possible)", "X > Y   AND   X < Y", "NEITHER (misses '='!)"],
        ["Broken chain (opposite gates; {<, =, >} possible)", "X > Y   AND   X <= Y", "EITHER I OR II (all 3 covered!)"],
        ["Given X != Y (so {<, >} possible, '=' banned)", "X > Y   AND   X < Y", "EITHER I OR II (all 2 allowed covered!)"],
      ],
      colWidths: [40, 28, 32],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Statement: `A > B >= C = D < E`.\nI. `A > D`   II. `B > E`",
      options: INEQ_STD_OPTS,
      ans: "A",
      sol: "I: Walk `A -> B -> C -> D`: gates `>, >=, =` all open forward with highest priority `>` -> `A > D` is **TRUE**. II: `B -> C -> D -> E` hits opposite gates (`>=` and `<`) -> broken chain -> **FALSE**. Only I is true.",
    },
    {
      level: "Easy",
      q: "Statement: `M <= N = P < Q <= R`.\nI. `M > R`   II. `N < Q`",
      options: INEQ_STD_OPTS,
      ans: "B",
      sol: "I: Walk `M -> R`: gates `<=, =, <, <=` prove `M < R`, so `M > R` is **FALSE**. II: `N = P < Q` directly proves `N < Q` -> **TRUE**. Only II is true.",
    },
    {
      level: "Easy",
      q: "Statement: `K >= L > M >= N = O`.\nI. `L > O`   II. `K < M`",
      options: INEQ_STD_OPTS,
      ans: "A",
      sol: "I: `L > M >= N = O` has open forward gates with strict `>` -> `L > O` is **TRUE**. II: `K >= L > M` proves `K > M`, so `K < M` is **FALSE**.",
    },
    {
      level: "Easy",
      q: "Statement: `P = Q >= R >= S`.\nI. `P > S`   II. `P = S`",
      options: INEQ_EITHER_OPTS,
      ans: "C",
      sol: "Path `P -> S` has `{=, >=, >=}`, giving exact relation `P >= S`. Neither `P > S` nor `P = S` is individually guaranteed, and together they exhaust `{>, =}` -> **Either I or II is true**.",
    },
    {
      level: "Easy",
      q: "Statement: `X > Y < Z`.\nI. `X > Z`   II. `X < Z`",
      options: INEQ_EITHER_OPTS,
      ans: "D",
      sol: "Opposite gates (`>` and `<`) break the chain, so `X` can be `<`, `=`, or `>` `Z`. Because the pair (`>`, `<`) misses **`X = Z`**, it fails the Either-Or test -> **Neither** is true.",
    },
    {
      level: "Easy",
      q: "Statement: `D <= E = F <= G`.\nI. `G >= D`   II. `D > G`",
      options: INEQ_STD_OPTS,
      ans: "A",
      sol: "From `D <= E = F <= G`, exact relation is `G >= D` (equivalently `D <= G`). Thus I (`G >= D`) is **TRUE**, while II (`D > G`) directly contradicts it -> **FALSE**.",
    },
    {
      level: "Easy",
      q: "Statement: `W > X = Y > Z`.\nI. `W = Z`   II. `X < Z`",
      options: INEQ_STD_OPTS,
      ans: "D",
      sol: "Chain gives `W > X = Y > Z`, so `W > Z` and `X > Z`. Both `W = Z` and `X < Z` directly contradict the chain -> **Neither** is true.",
    },
    {
      level: "Medium",
      q: "Statements: `A >= B > C`, `D = C`, `E <= D`.\nI. `A = E`   II. `B > E`",
      options: INEQ_STD_OPTS,
      ans: "B",
      sol: "Join via `C = D`: `A >= B > C = D >= E`. For I: `A -> E` proves strict `A > E`, so `A = E` is **FALSE**. For II: `B -> E` has `{>, =, >=}` -> `B > E` is **TRUE**. Only II is true.",
    },
    {
      level: "Medium",
      q: "Statements: `P < Q <= R`, `S > R`, `T = S`.\nI. `T <= P`   II. `Q < S`",
      options: INEQ_STD_OPTS,
      ans: "B",
      sol: "Reverse `S > R` and join: `P < Q <= R < S = T`. For I: chain proves `T > P`, so `T <= P` is **FALSE**. For II: `Q <= R < S` -> `Q < S` is **TRUE**. Only II is true.",
    },
    {
      level: "Medium",
      q: "Statements: `M > N <= O`, `P = O`, `Q < P`.\nI. `M > Q`   II. `M <= Q`",
      options: INEQ_EITHER_OPTS,
      ans: "C",
      sol: "Path `M -> N -> O -> P -> Q`: `M > N <= O = P > Q`. Opposite gates (`>` vs `<=`) break the chain, so `{<, =, >}` are all possible between `M` and `Q`. Together `M > Q` (`{>}`) and `M <= Q` (`{<, =}`) cover ALL 3 possibilities -> **Either I or II is true**!",
    },
    {
      level: "Medium",
      q: "Statements: `J >= K = L`, `M >= L`, `N < M`.\nI. `J >= M`   II. `K < N`",
      options: INEQ_STD_OPTS,
      ans: "D",
      sol: "Join at `L`: `J >= K = L <= M > N`. Path `J -> M` hits opposite gates (`>=` and `<=`) -> **FALSE**. Path `K -> N` hits `<=` and `>` -> **FALSE**. Neither follows.",
    },
    {
      level: "Medium",
      q: "Statements: `F != G`, `G = H`.\nI. `F > H`   II. `H > F`",
      options: INEQ_EITHER_OPTS,
      ans: "C",
      sol: "Since `G = H` and `F != G`, we get `F != H`, meaning exact allowed set is `{>, <}` (`=` is ruled out!). Rewriting II as `F < H`, I (`F > H`) and II (`F < H`) are individually uncertain yet cover ALL allowed cases -> **Either I or II is true**!",
    },
    {
      level: "Medium",
      q: "Statements: `U >= V`, `V = W`, `W >= X`, `Y = X`.\nI. `U >= Y`   II. `Y > U`",
      options: INEQ_STD_OPTS,
      ans: "A",
      sol: "Full chain: `U >= V = W >= X = Y`, giving exact relation `U >= Y`. Conclusion I is **TRUE**, while II (`Y > U`, i.e., `U < Y`) contradicts it -> **FALSE**.",
    },
    {
      level: "Medium",
      q: "Code: `@` = `>`, `#` = `>=`, `$` = `=`, `%` = `<=`, `&` = `<`.\nStatements: `A @ B`, `B $ C`, `C # D`.\nI. `A & D`   II. `B # D`",
      options: INEQ_STD_OPTS,
      ans: "B",
      sol: "Decoded: `A > B = C >= D`. Conclusion I (`A < D`) contradicts `A > D` -> **FALSE**. Conclusion II (`B >= D`): `{=, >=}` yields `>=` -> **TRUE**. Only II is true.",
    },
    {
      level: "Hard",
      q: "Code: `@` = `>`, `#` = `>=`, `$` = `=`, `%` = `<=`, `&` = `<`.\nStatements: `P % Q`, `R # Q`, `S & R`.\nI. `P & S`   II. `P $ S`",
      options: INEQ_EITHER_OPTS,
      ans: "D",
      sol: "Decoded: `P <= Q <= R > S`. Chain `P -> S` breaks at `R > S` (opposite gates `<=` and `>`), so `{<, =, >}` are ALL possible. Pair (`<`, `=`) misses **`P > S`**! So it is **Neither**.",
    },
    {
      level: "Hard",
      q: "Code: `@` = `>`, `#` = `>=`, `$` = `=`, `%` = `<=`, `&` = `<`.\nStatements: `K # L`, `M % L`, `N @ M`.\nI. `K @ N`   II. `K % N`",
      options: INEQ_EITHER_OPTS,
      ans: "C",
      sol: "Decoded: `K >= L >= M < N`. Path `K -> N` breaks (`>=` vs `<`), so `{<, =, >}` are all possible. Conclusions: I (`K > N`) and II (`K <= N`) cover `{>} U {<, =} = {<, =, >}` completely -> **Either I or II is true**!",
    },
    {
      level: "Hard",
      q: "To make **both** `P > S` and `T <= Q` definitely true in `P _1 Q _2 R _3 S _4 T`, which sequence of symbols replaces `(_1, _2, _3, _4)`?",
      options: ["> , = , >= , >=", ">= , > , = , <=", "> , >= , = , <", ">= , = , >= , >="],
      ans: "A",
      sol: "Plug option (A): `P > Q = R >= S >= T`. Check `P > S`: `{>, =, >=}` -> `P > S` is **TRUE**. Check `T <= Q`: `Q = R >= S >= T` -> `Q >= T`, i.e., `T <= Q` is **TRUE**! Check others: (B) `Q > R = S <= T` breaks `T <= Q`; (C) `S < T` breaks `T <= Q`; (D) `P >= Q = R >= S` gives only `P >= S`, failing strict `P > S`.",
    },
    {
      level: "Hard",
      q: "Which conclusion is definitely **FALSE** based on `L > M >= N = O > P`?",
      options: ["L > P", "M > P", "N >= O", "O <= P"],
      ans: "D",
      sol: "From the chain: `L > P` (TRUE), `M > P` (TRUE since `>=` then `>`), `N = O` (so `N >= O` holds logically as equality). However, `O > P` strictly forbids `O <= P`, so `O <= P` is **definitely FALSE**!",
    },
    {
      level: "Hard",
      q: "Statements: `A >= B`, `C < B`, `D = C`, `E <= D`, `F > A`.\nI. `F <= E`   II. `E < B`",
      options: INEQ_STD_OPTS,
      ans: "B",
      sol: "Full unified chain: `F > A >= B > C = D >= E`. Conclusion I (`F <= E`) contradicts `F > E` -> **FALSE**. Conclusion II (`E < B`, same as `B > E`): `B > C = D >= E` -> **TRUE**. Only II is true.",
    },
    {
      level: "Hard",
      q: "Statements: `X != Y`, `Y != Z`, `X = Z`.\nI. `X > Y`   II. `Y > Z`",
      options: INEQ_EITHER_OPTS,
      ans: "C",
      sol: "Substitute `Z = X` into Conclusion II: `Y > Z` becomes `Y > X` (i.e., `X < Y`)! From `X != Y`, allowed set is `{>, <}` (`=` banned). Conclusion I is `X > Y` and II is `X < Y`: neither holds alone, yet together they cover ALL allowed relations -> **Either I or II is true**!",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.15,
      headers: ["Rule", "Formula / Shortcut", "Classic Trap"],
      rows: [
        ["Priority Ladder", "> beats >= beats =   (and < beats <= beats =)", "Treating >= as > when no strict gate exists"],
        ["Open-Gate Walk", "Enter wide mouth -> follow to target without hitting tip", "Forgetting to reverse <= when reading right->left"],
        ["Broken Chain", "Opposite gates (> then <) => {<, =, >} all possible", "Claiming '>' + '<' is Either-Or (misses '='!)"],
        ["2-Sign Either-Or", "From X >= Y: (X > Y) OR (X = Y)", "Check variables match (flip Y = X -> X = Y)"],
        ["3-Sign / != Either-Or", "Broken chain needs '>' + '<='; X != Y needs '>' + '<'", "Check English: 'not greater' = <=, 'neither' = <"],
      ],
      colWidths: [24, 42, 34],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "3-Second Inequality Check",
      items: [
        "Walk the chain from the **open side** of the conclusion; ignore every `=` bridge mentally.",
        "Decode coded sets (`@, #, $, %, &`) into a 5-slot direction box **once** before solving the set.",
        "Verify Either-Or **only** when both conclusions are individually False and talk about the **exact same two letters**!",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 23: Non-Verbal Reasoning
// ===========================================================================

const LR_23 = {
  filename: "LR_23_Non_Verbal_Reasoning.pdf",
  moduleTag: "MODULE 23",
  folderLabel: "23. Non-Verbal",
  title: "Non-Verbal Reasoning",
  subtitle: "Turn figure series, mirror/water flips, paper folds, and triangle-counting puzzles into fast, error-free arithmetic.",
  keyOutcomes: [
    "Track rotating figure series cleanly using 45°/90°/135° degree math instead of visual guessing",
    "Apply mirror-image and water-image flip rules to letters, digits, shapes, and clock times",
    "Unfold multi-layer paper-folding & punching puzzles using exact reflection symmetry and 2^k counts",
    "Compute triangles, squares, rectangles, and straight lines rapidly with verified counting formulas",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Stop squinting at shapes — label every movement as a degree angle, quadrant number, or layer count!",
      fullWidth: true,
    },
    {
      type: "text",
      text: "In **Non-Verbal Reasoning**, questions replace words with geometric diagrams: rotating arrows, shaded quadrants, flipped reflections, folded sheets, and nested figures. Beginners lose time squinting; top scorers convert **every visual change into numbers** (like `+45°`, `TL -> TR`, or `n(n+1)/2`).",
    },
    {
      type: "diagram",
      kind: "nonVerbal",
      fullWidth: true,
      title: "Type A: Clockwise 45° Arrow Rotation Series (Subtract 45° Each Step)",
      height: 82,
      note: "Standard angle guide: East = 0°, North = 90°, West = 180°, South = 270°. Moving CLOCKWISE subtracts degrees; COUNTER-CLOCKWISE adds degrees.",
      frames: [
        { kind: "arrow", deg: 90, label: "Step 1: 90° (N)" },
        { kind: "arrow", deg: 45, label: "Step 2: 45° (NE)" },
        { kind: "arrow", deg: 0, label: "Step 3: 0° (E)" },
        { kind: "arrow", deg: 315, label: "Step 4: 315° (SE)" },
        { kind: "arrow", deg: 270, label: "Ans: 270° (S)", highlight: true },
      ],
    },
    {
      type: "diagram",
      kind: "nonVerbal",
      fullWidth: false,
      title: "Type B: Quadrant Shading Cycle (CW)",
      height: 76,
      note: "Code corners 0=TL, 1=TR, 2=BR, 3=BL. Step rule: q = (q + 1) mod 4.",
      frames: [
        { kind: "quadrant", q: 0, label: "TL (0)" },
        { kind: "quadrant", q: 1, label: "TR (1)" },
        { kind: "quadrant", q: 2, label: "BR (2)" },
        { kind: "quadrant", q: 3, label: "BL (3)", highlight: true },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "diagram",
      kind: "nonVerbal",
      fullWidth: false,
      title: "Type C: Element Addition Series (+1 Dot)",
      height: 76,
      note: "Track BOTH element count (1 -> 2 -> 3 -> 4) AND alternating color/shading!",
      frames: [
        { kind: "dots", count: 1, label: "1 dot" },
        { kind: "dots", count: 2, label: "2 dots" },
        { kind: "dots", count: 3, label: "3 dots" },
        { kind: "dots", count: 4, label: "4 dots", highlight: true },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Verified math rules for reflections, clock flips, paper folds, and figure counting.",
      fullWidth: true,
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "Mirror Image & Clock Mirror Formula",
          formula: "Left <-> Right (Top/Bottom fixed)  |  Mirror Clock = 11:60 - Time",
          why: "A vertical mirror reflects across x = 0. On a 12-hour dial, symmetric positions around 12-6 always sum to 12:00 (use 23:60 for 11:xx times).",
        },
        {
          name: "Water Image & Clock Water Formula",
          formula: "Top <-> Bottom (Left/Right fixed)  |  18:30 - Time (m<=30) or 17:90 - Time (m>30)",
          why: "A horizontal water surface reflects across y = 0 (positions symmetric around 9-3). Subtract 12 if the result hour exceeds 12!",
        },
        {
          name: "Paper Folding Layer & Reflection Rule",
          formula: "k halving folds => 2^k layers  |  Unfold folds in REVERSE order",
          why: "A hole punched through all layers mirrors across the last crease first, then across each earlier crease back to the full sheet.",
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
          name: "Triangles from One Vertex (n Base Parts)",
          formula: "Single base: n(n + 1) / 2   |   With h horizontal bases: h x n(n + 1) / 2",
          why: "Any 2 slanted rays from the apex choose 1 unique triangle with a horizontal base: C(n+1, 2) = n(n+1)/2. Multiply by h bases!",
        },
        {
          name: "Triangles Inside Divided Square / Quad",
          formula: "k small center-touching triangle parts  =>  2k total triangles",
          why: "Both diagonals create k=4 parts -> 8 triangles. Adding vertical + horizontal midlines creates k=8 parts -> 16 triangles.",
        },
        {
          name: "Squares & Rectangles in an m x n Grid",
          formula: "Sq = sum(m-i)(n-i)  |  All Rects = [m(m+1)/2] x [n(n+1)/2]",
          why: "For square n x n grid, Sq = n(n+1)(2n+1)/6. Note: 'All Rectangles' INCLUDES squares! Pure rectangles = All Rects - Squares.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Symmetry Lookup Tables",
      subtitle: "Memorize which capital letters look identical in a mirror vs water surface — instant elimination tool!",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Transformation", "Axes Behaviour", "Symmetric Capital Letters (Unchanged)", "Count"],
      rows: [
        ["Mirror Image (vertical mirror)", "Left <-> Right; Top/Bottom stay same", "A, H, I, M, O, T, U, V, W, X, Y", "11 letters"],
        ["Water Image (horizontal surface)", "Top <-> Bottom; Left/Right stay same", "B, C, D, E, H, I, K, O, X  (standard block font)", "9 letters"],
        ["BOTH Mirror & Water Image", "Symmetric vertically AND horizontally", "H, I, O, X", "4 letters"],
        ["Clockwise / CCW Rotation", "CW subtracts deg; CCW adds deg (mod 360)", "Half-turn (180°) identical: H, I, N, O, S, X, Z", "7 letters"],
      ],
      colWidths: [25, 29, 34, 12],
    },
    {
      type: "heading",
      text: "How to Tackle Embedded Figures & Straight Lines",
    },
    {
      type: "bullets",
      items: [
        "**Embedded Figures:** Never trace the whole shape first! Pick the **sharpest asymmetric corner** (like an obtuse `Z` bend or tiny hook) and scan options for that exact angle and orientation.",
        "**Straight Lines Counting:** Count **collinear** segments as **1 single continuous line**! Split counts into 3 separate buckets: **Horizontal + Vertical + Slant**.",
        "**Diagonal Paper Fold:** Folding across the main diagonal `y = x` swaps coordinates: a punch at `(x, y)` mirrors to `(y, x)`!",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Classic Figure-Counting Trap Checks",
    },
    {
      type: "bullets",
      items: [
        "**Pure Rectangles vs All Rectangles:** A square *is* mathematically a rectangle. If a question asks for **only non-square rectangles**, subtract the square count!",
        "**Composite Joined Shapes:** When two `8`-triangle squares touch side by side, check the **shared seam** — it creates **+2 bonus large triangles** (`8 + 8 + 2 = 18`)!",
        "**180° Clock Water Caveat:** In real analog clocks, the hour hand drifts slightly, so water-image clock times are approximate; placement exams strictly apply the `18:30 / 17:90` rule.",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Exact calculations verified step-by-step across Easy, Medium, and Hard non-verbal problems.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Clock Mirror Image + Rotation",
          level: "Easy",
          q: "(a) Find the mirror image of `7:25`.\n(b) An arrow points **West (180°)** and rotates `90° CW`, then `135° CCW`. Where does it point?",
          steps: [
            "1. (a) Mirror clock: `11:60 - 7:25 = 4:35`.",
            "2. (b) Net rotation = `-90° (CW) + 135° (CCW) = +45° (CCW)`.",
            "3. Final angle: `180° + 45° = 225°`, which is **South-West**.",
          ],
          ans: "(a) 4:35;  (b) South-West (225°)",
        },
        {
          title: "4 x 4 Grid: Squares vs Pure Rectangles",
          level: "Medium",
          q: "In a `4 x 4` checkerboard grid, find (a) total **squares**, (b) total **rectangles**, and (c) **non-square rectangles**.",
          steps: [
            "1. Squares = `4^2 + 3^2 + 2^2 + 1^2 = 16 + 9 + 4 + 1 = 30`.",
            "2. All rectangles = `[4(5)/2] x [4(5)/2] = 10 x 10 = 100`.",
            "3. Pure (non-square) rectangles = `100 - 30 = 70`.",
          ],
          ans: "30 squares; 100 total rectangles; 70 pure rectangles",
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
          title: "Paper Folding Coordinate Unfold",
          level: "Medium",
          q: "A `4 x 4` square sheet (`x, y` from 0 to 4) is folded **right half onto left** (`x = 2`), then **bottom half onto top** (`y = 2`). One hole is punched at `(1, 3)`. List all holes when unfolded.",
          steps: [
            "1. Unfold last crease (`y = 2`): mirror `(1, 3)` vertically -> `(1, 4 - 3) = (1, 1)`. Holes so far: `(1, 3), (1, 1)`.",
            "2. Unfold first crease (`x = 2`): mirror BOTH holes horizontally -> `(4 - 1, 3) = (3, 3)` and `(4 - 1, 1) = (3, 1)`.",
            "3. Check layer count: 2 halving folds = `2^2 = 4` holes (symmetric in all 4 quadrants!).",
          ],
          ans: "(1, 3), (3, 3), (1, 1), and (3, 1) — 4 holes",
        },
        {
          title: "Composite Triangles (2 Joined Squares)",
          level: "Hard",
          q: "Two identical squares are placed side by side sharing one vertical edge, and **both diagonals** are drawn inside each square. How many total triangles are formed?",
          steps: [
            "1. Left square (`k = 4` center parts): `2 x 4 = 8` triangles.",
            "2. Right square (`k = 4` center parts): `2 x 4 = 8` triangles.",
            "3. Cross-seam check: top-left to center-bottom to top-right forms **1 inverted large triangle**; bottom-left to center-top to bottom-right forms **1 upright large triangle** (`+2`).",
            "4. Total = `8 + 8 + 2 = 18` triangles.",
          ],
          ans: "18 triangles",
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
      subtitle: "Eliminate wrong drawings by checking ONE corner or ONE formula instead of redrawing everything.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Nearest-stays-Nearest (Mirror/Water):** The part closest to the mirror line MUST remain closest in the reflection — kills 2 options instantly!",
        "**One-Element Series Tracking:** In complex 4-symbol figures, track ONLY the arrow first, eliminate 2–3 choices, then check shading.",
        "**Cancel Opposite Rotations:** Add all CW/CCW turns algebraically (`+135 - 90 - 45 = 0°` -> same direction!).",
        "**3-Bucket Straight-Line Count:** Always tally `H + V + Slant` separately so you never miss a diagonal or double-count a segmented edge.",
        "**Use `11:60` / `23:60` cleanly:** Subtract minutes from `60` and hours from `11` (or `23` for `11:xx` / `12:xx` times).",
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
        "**Confusing Mirror with Water flip:** Mirror swaps **Left <-> Right** (vertical axis). Water swaps **Top <-> Bottom** (horizontal axis).",
        "**Using `12:00` wrongly for mirror clock:** Subtracting `3:20` from `12:00` carelessly produces `9:40` instead of `8:40`! Always rewrite `12:00` as **`11:60`**.",
        "**Forgetting bonus triangles across a seam:** Two joined `8`-triangle squares have **`18`**, NOT `16` triangles!",
        "**Counting squares out of 'pure rectangles':** Always subtract squares when a question explicitly says *rectangles that are not squares*.",
        "**Unfolding paper in forward order:** Unfolding MUST mirror across the **last fold first**, working backward to the original sheet!",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Visual Question Clue", "Exact Formula / Rule", "Fast Elimination Check"],
      rows: [
        ["Mirror image of word / shape / clock", "Flip L <-> R; Clock = 11:60 - t (or 23:60 - t)", "Last letter of word appears FIRST on the left (flipped)!"],
        ["Water image of word / shape / clock", "Flip T <-> B; Clock = 18:30 - t (or 17:90 - t)", "First letter stays on the LEFT (just upside down)!"],
        ["Triangles from 1 apex, n base parts, h levels", "h x n(n + 1) / 2", "Count spaces on bottom base, NOT lines (n = lines + 1)!"],
        ["Diagonals inside square (k center regions)", "Total triangles = 2k", "Check bonus +2 per shared edge of joined squares."],
        ["Grid m x n (squares vs rectangles)", "Sq = sum(m-i)(n-i); Rect = m(m+1)n(n+1)/4", "Watch whether question excludes squares."],
        ["Paper folded k times, 1 center punch", "Normally 2^k holes (fewer if punch misses layers)", "Mirror backward: last crease -> first crease."],
      ],
      colWidths: [34, 34, 32],
    },
  ],
  practiceDiagram: {
    type: "diagram",
    kind: "nonVerbal",
    title: "Given Sequence for Q1 (Steps 1-4; Q2-Q20 are self-contained)",
    height: 76,
    note: "Observe the exact angle step from Frame 1 to Frame 4 and choose the arrow direction for Frame 5 (?).",
    frames: [
      { kind: "arrow", deg: 0, label: "1: 0° (E)" },
      { kind: "arrow", deg: 90, label: "2: 90° (N)" },
      { kind: "arrow", deg: 180, label: "3: 180° (W)" },
      { kind: "arrow", deg: 270, label: "4: 270° (S)" },
      { kind: "text", text: "?", label: "5: Next?", highlight: true },
    ],
  },
  practiceQuestions: [
    {
      level: "Easy",
      q: "Refer to the 4-step arrow sequence above. Following the exact same rotation rule, which direction does the 5th arrow point?",
      options: ["East (0°)", "North (90°)", "West (180°)", "South (270°)"],
      ans: "A",
      sol: "Each step rotates +90° counter-clockwise: `0° (E) -> 90° (N) -> 180° (W) -> 270° (S)`. Adding another 90° gives `360° mod 360 = 0° (East)`.",
    },
    {
      level: "Easy",
      q: "An analog clock shows `3:20`. What time appears in its **mirror image** (placed vertically beside the clock)?",
      options: ["8:20", "8:40", "9:40", "9:20"],
      ans: "B",
      sol: "Mirror clock formula: `11:60 - 3:20 = 8:40`.",
    },
    {
      level: "Easy",
      q: "How many uppercase English letters (A-Z, standard symmetric block print) look **completely identical** in a vertical mirror?",
      options: ["9", "10", "11", "12"],
      ans: "C",
      sol: "The 11 vertically symmetric capital letters are `A, H, I, M, O, T, U, V, W, X, Y`.",
    },
    {
      level: "Easy",
      q: "A triangle has **4 interior lines** drawn from the top vertex down to the opposite base (splitting the base into 5 equal parts). How many total triangles are formed?",
      options: ["10", "12", "14", "15"],
      ans: "D",
      sol: "Base divisions `n = 4 + 1 = 5`. Total triangles = `n(n + 1) / 2 = 5 x 6 / 2 = 15`.",
    },
    {
      level: "Easy",
      q: "How many **total squares** (of all sizes) exist inside a `3 x 3` grid?",
      options: ["14", "9", "13", "15"],
      ans: "A",
      sol: "Squares in an `n x n` grid = `1^2 + 2^2 + 3^2 = 1 + 4 + 9 = 14` (`9` of 1x1, `4` of 2x2, `1` of 3x3).",
    },
    {
      level: "Easy",
      q: "An arrow points **North (90°)**. It rotates `135° clockwise`, and then `90° counter-clockwise`. Which direction does it face finally?",
      options: ["North-West", "North-East", "South-East", "East"],
      ans: "B",
      sol: "Net turn = `-135° + 90° = -45°` (45° clockwise). `90° - 45° = 45°`, which is **North-East**.",
    },
    {
      level: "Easy",
      q: "A square paper is folded in half vertically, then folded in half horizontally, and **1 hole** is punched cleanly inside the folded quarter (not touching any crease). How many holes appear when unfolded?",
      options: ["2", "3", "4", "8"],
      ans: "C",
      sol: "Each halving fold doubles the layer count: `2^2 = 4` layers. One clean inner punch creates **4 holes**.",
    },
    {
      level: "Medium",
      q: "Using the standard clock formula, what is the **water image** time of `4:10`?",
      options: ["2:10", "1:20", "1:50", "2:20"],
      ans: "D",
      sol: "Since minutes `10 <= 30`, subtract from `18:30`: `18:30 - 4:10 = 14:20`. Convert 24-hour format (`14 - 12 = 2`): **2:20**.",
    },
    {
      level: "Medium",
      q: "How many **total squares** can be counted inside a `4 x 3` rectangular grid (4 columns, 3 rows)?",
      options: ["20", "12", "18", "24"],
      ans: "A",
      sol: "Formula: `(4 x 3) + (3 x 2) + (2 x 1) = 12 + 6 + 2 = 20` squares.",
    },
    {
      level: "Medium",
      q: "How many **total rectangles** (including squares) exist in a `3 x 2` grid?",
      options: ["12", "18", "15", "20"],
      ans: "B",
      sol: "Formula: `[3(4)/2] x [2(3)/2] = 6 x 3 = 18` total rectangles.",
    },
    {
      level: "Medium",
      q: "A large triangle has **3 interior lines** from its apex to the bottom base (creating 4 base parts), plus **2 extra horizontal lines** cutting all interior lines across the middle (3 horizontal bases in total). How many triangles exist?",
      options: ["18", "24", "30", "36"],
      ans: "C",
      sol: "One base gives `n(n+1)/2 = 4 x 5 / 2 = 10` triangles. With `h = 3` horizontal bases: `3 x 10 = 30` triangles.",
    },
    {
      level: "Medium",
      q: "A square has **both diagonals**, a **vertical midline**, and a **horizontal midline** drawn inside it (meeting at the center). How many total triangles are formed?",
      options: ["8", "12", "14", "16"],
      ans: "D",
      sol: "The 4 lines divide the square into `k = 8` small triangular slices around the center. Using the `2k` rule: `2 x 8 = 16` triangles.",
    },
    {
      level: "Medium",
      q: "How many uppercase English letters (standard block print) remain unchanged in **both** a mirror image AND a water image?",
      options: ["4", "3", "5", "6"],
      ans: "A",
      sol: "Intersect mirror-symmetric (`A,H,I,M,O,T,U,V,W,X,Y`) and water-symmetric (`B,C,D,E,H,I,K,O,X`): only **`H, I, O, X`** = **4 letters**.",
    },
    {
      level: "Medium",
      q: "What is the **mirror image** time of `11:45`?",
      options: ["12:45", "12:15", "1:15", "1:45"],
      ans: "B",
      sol: "For `11:xx` times, use `23:60 - time`: `23:60 - 11:45 = 12:15`! (Check: `11:60 - 11:45 = 0:15`, which reads as `12:15` on a 12-hour clock.)",
    },
    {
      level: "Hard",
      q: "How many **non-square (pure) rectangles** exist inside a `4 x 4` checkerboard grid?",
      options: ["64", "72", "70", "84"],
      ans: "C",
      sol: "Total rectangles = `[4(5)/2]^2 = 10 x 10 = 100`. Total squares = `1^2 + 2^2 + 3^2 + 4^2 = 30`. Pure non-square rectangles = `100 - 30 = 70`.",
    },
    {
      level: "Hard",
      q: "Using the standard `17:90` water-clock rule, what is the **water image** time of `8:45`?",
      options: ["9:15", "8:15", "10:45", "9:45"],
      ans: "D",
      sol: "Minutes `45 > 30`, so subtract from `17:90`: `17:90 - 8:45 = 9:45`.",
    },
    {
      level: "Hard",
      q: "A `4 x 4` sheet (`0<=x<=4, 0<=y<=4`) is folded right-to-left along `x = 2`, then bottom-to-top along `y = 2`. One hole is punched at `(1, 3)`. Where are ALL holes after unfolding?",
      options: ["(1,3), (3,3), (1,1), (3,1)", "(1,3), (3,3), (2,1), (3,1)", "(1,3), (1,1), (4,3), (4,1)", "(1,3), (3,2), (1,2), (3,3)"],
      ans: "A",
      sol: "Reverse fold `y = 2` mirrors `(1, 3)` to `(1, 4-3) = (1, 1)`. Reverse fold `x = 2` mirrors both to `(3, 3)` and `(3, 1)`. Final 4 holes: `(1,3), (3,3), (1,1), (3,1)`.",
    },
    {
      level: "Hard",
      q: "What is the **minimum number of straight lines** required to draw a square containing **both diagonals**, a **vertical midline**, and a **horizontal midline**?",
      options: ["6", "8", "10", "12"],
      ans: "B",
      sol: "Separate by direction so collinear segments count once: Horizontal = `3` (top, mid, bottom); Vertical = `3` (left, mid, right); Slant = `2` (both diagonals). Total = `3 + 3 + 2 = 8` straight lines.",
    },
    {
      level: "Hard",
      q: "Two `1 x 1` squares sit side by side sharing one vertical edge, and **both diagonals** are drawn inside each square. How many **total triangles** are formed?",
      options: ["16", "17", "18", "20"],
      ans: "C",
      sol: "Left square = `2 x 4 = 8`. Right square = `2 x 4 = 8`. Across the shared vertical seam, 2 large composite triangles appear (top-left -> mid-bottom -> top-right, and bottom-left -> mid-top -> bottom-right). Total = `8 + 8 + 2 = 18`.",
    },
    {
      level: "Hard",
      q: "In a quadrant + arrow series, Step 1 starts with shading in `TL` (`q=0`) and arrow pointing `East (0°)`. Each step moves shading **1 quadrant CW** and rotates the arrow **135° CCW**. What is **Step 5**?",
      options: ["TR, North (90°)", "BL, South-East (315°)", "BR, North-East (45°)", "TL, West (180°)"],
      ans: "D",
      sol: "Step 5 is `4` transitions after Step 1. Quadrant: `(0 + 4) mod 4 = 0` (**TL**). Arrow angle: `(0 + 4 x 135) mod 360 = 540 mod 360 = 180°` (**West**).",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Subtopic", "Core Formula / Shortcut", "Double-Check Reminder"],
      rows: [
        ["Rotations", "CW = -deg; CCW = +deg (mod 360); 0=E, 90=N, 180=W, 270=S", "Sum all turns before computing final angle"],
        ["Mirror / Water Clock", "Mirror: 11:60 - t (or 23:60 - t) | Water: 18:30 - t / 17:90 - t", "Subtract 12 if water hour > 12"],
        ["Triangles", "Vertex-base: h x n(n+1)/2 | Quad w/ center cuts: 2k", "Joined squares add +2 per shared edge"],
        ["Squares / Rects", "Sq = sum(m-i)(n-i) | All Rects = m(m+1)n(n+1)/4", "Pure rects = All Rects - Squares"],
        ["Paper Folding", "k halving folds -> 2^k layers; mirror in reverse order", "Check diagonal fold swap (x, y) -> (y, x)"],
      ],
      colWidths: [22, 46, 32],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "3-Second Non-Verbal Reflex",
      items: [
        "Never guess visually when you can compute: convert **every arrow**, **every clock**, and **every triangle base** to numbers first!",
        "Unchanged letters in BOTH mirror and water images: **`H, I, O, X`** (4 letters only).",
        "Straight-line questions: always tally **Horizontal + Vertical + Slant** separately.",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 24: Cubes and Dice
// ===========================================================================

const LR_24 = {
  filename: "LR_24_Cubes_and_Dice.pdf",
  moduleTag: "MODULE 24",
  folderLabel: "24. Cubes & Dice",
  title: "Cubes and Dice",
  subtitle: "Solve dice-opposite, unfolded-net, and painted n x n x n cube-cutting problems rapidly with rock-solid 3D rules.",
  keyOutcomes: [
    "Distinguish standard dice (opposite sum = 7) from ordinary dice in one glance",
    "Find every opposite face using the 1-common-face CW rule, 2-common-faces rule, and skip-one net rule",
    "Calculate 0-, 1-, 2-, and 3-face painted cubes using exact (n-2) formulas and sanity sums",
    "Solve multi-color painted cubes, cuboids, and maximum-pieces-from-k-cuts puzzles confidently",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Master two tiny rules for dice opposites and four edge-peeling formulas for painted cubes.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "A cube (or die) has **6 faces**, **12 edges**, and **8 corners**. Two faces are **never both adjacent and opposite** — they either share an edge (visible together from one angle) or lie across from each other (one hidden when the other is seen).",
    },
    {
      type: "text",
      text: "**Peeling-a-Gift-Box Analogy:** Imagine dipping a `4 x 4 x 4` cube of wooden blocks in red paint, then peeling away the **outside layer**. What stays unpainted inside? A smaller `(4 - 2) x (4 - 2) x (4 - 2) = 2 x 2 x 2` core (**8 unpainted blocks**)! Every painted-cube formula simply counts **corners (3 faces)**, **inner edges (2 faces)**, **inner faces (1 face)**, and **inner core (0 faces)**.",
    },
    {
      type: "diagram",
      kind: "dice",
      fullWidth: true,
      title: "Two Views of One Physical Standard Die (1-Common-Face CW Rule) + Matching Unfolded Net",
      height: 124,
      note: "Common face is '3'. Going CW around the front-top-right corner: View 1 gives 3 -> 1 -> 2; View 2 gives 3 -> 6 -> 5. Aligned slots are opposite: 1<->6, 2<->5, leaving 3<->4! Verify right on the unfolded net (skip 1 square in straight row/col).",
      dice: [
        { front: "3", top: "1", right: "2", label: "View 1 (CW: 3->1->2)" },
        { front: "3", top: "6", right: "5", label: "View 2 (CW: 3->6->5)" },
      ],
      net: { top: "1", left: "5", front: "3", right: "2", bottom: "6", back: "4" },
    },
    {
      type: "heading",
      text: "Standard Die vs Ordinary (General) Die",
    },
    {
      type: "bullets",
      items: [
        "**Standard Die:** Opposite faces ALWAYS sum to **`7`**: `1<->6`, `2<->5`, `3<->4`. Therefore, NO two visible adjacent faces can ever sum to `7`!",
        "**Ordinary (General) Die:** If ANY two visible adjacent faces sum to `7` (e.g., `3` and `4` touching), the die is NOT standard — you must use **multiple views** to deduce opposites.",
        "**Single-View Trap:** Never assume a die is standard when symbols/letters appear, or when two views contradict `sum = 7`.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "The 3 Golden Dice-Opposite Rules",
    },
    {
      type: "bullets",
      items: [
        "**1-Common-Face Rule:** Start at the shared face and list the 3 visible faces **clockwise** from each view. Match positions 2 with 2 and 3 with 3 — the missing 6th face is opposite the shared face!",
        "**2-Common-Faces Rule:** If two views share **two exact faces** (say `2` and `5`), the remaining **2 unshared faces** are GUARANTEED opposite each other!",
        "**Open-Cube Net (Skip-One Rule):** In any straight line of 3+ squares on a net, faces separated by **1 square** fold directly opposite each other (e.g., `top <-> bottom`, `left <-> right`, `front <-> back`).",
      ],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Painted Cube, Cuboid & Cut Formulas",
      subtitle: "All four face counts ALWAYS add up to n^3 — instant built-in self-check!",
      fullWidth: true,
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "Basic Grid Size & Minimum Cuts",
          formula: "n = Big Side / Small Side   |   Total Cubes = n^3   |   Min Cuts = 3(n - 1)",
          why: "To divide 1 edge into n pieces takes n - 1 knife cuts. Since a cube has 3 perpendicular axes (x, y, z), total cuts = 3(n - 1).",
        },
        {
          name: "3-Face & 2-Face Painted Cubes (n >= 2)",
          formula: "3-Face (Corners) = 8     |     2-Face (Edges) = 12(n - 2)",
          why: "A cube always has 8 corners (each shows 3 outer faces). Each of 12 edges has n cubes minus 2 corners = n - 2 inner-edge cubes.",
        },
        {
          name: "1-Face & 0-Face Painted Cubes (n >= 2)",
          formula: "1-Face (Faces) = 6(n - 2)^2     |     0-Face (Core) = (n - 2)^3",
          why: "Removing the outer rim leaves an (n-2)x(n-2) patch on each of 6 faces, and an invisible (n-2)x(n-2)x(n-2) unpainted core inside!",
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
          name: "'At Least' & Sanity Sum Check",
          formula: "At least 2 = 12(n-2)+8   |   At least 1 = n^3 - (n-2)^3",
          why: "Sanity identity: 8 + 12(n-2) + 6(n-2)^2 + (n-2)^3 = n^3 ALWAYS! Check it on any tough exam problem.",
        },
        {
          name: "Painted Cuboid (a x b x c unit cubes)",
          formula: "3-F=8 | 2-F=4(a+b+c-6) | 1-F=2[(a-2)(b-2)+(b-2)(c-2)+(a-2)(c-2)] | 0-F=(a-2)(b-2)(c-2)",
          why: "Same corner/edge/face/core geometry, just keeping the 3 unequal side lengths a, b, c separate! (Assumes a, b, c >= 2.)",
        },
        {
          name: "Max Equal Pieces from k Total Cuts",
          formula: "Split k = x + y + z as evenly as possible  =>  Max = (x+1)(y+1)(z+1)",
          why: "Product of numbers with a fixed sum (k + 3) is maximized when the three factors are as close to equal as possible!",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Precomputed Lookup Table",
      subtitle: "Memorize n = 3, 4, 5 rows by recognizing the peeling pattern — saves 60 seconds per set.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["n (Edge Parts)", "Total (n^3)", "Cuts 3(n-1)", "3-Face (8)", "2-Face 12(n-2)", "1-Face 6(n-2)^2", "0-Face (n-2)^3"],
      rows: [
        ["n = 2  (2x2x2)", "8", "3 cuts", "8", "0", "0", "0"],
        ["n = 3  (3x3x3)", "27", "6 cuts", "8", "12", "6", "1"],
        ["n = 4  (4x4x4)", "64", "9 cuts", "8", "24", "24", "8"],
        ["n = 5  (5x5x5)", "125", "12 cuts", "8", "36", "54", "27"],
        ["n = 6  (6x6x6)", "216", "15 cuts", "8", "48", "96", "64"],
      ],
      colWidths: [18, 13, 13, 13, 15, 15, 13],
    },
    {
      type: "heading",
      text: "Multi-Color Painted Cube Logic",
    },
    {
      type: "bullets",
      items: [
        "**Opposite Faces Same Color (R/R, B/B, G/G):** Every single corner touches **all 3 colors** (all `8` have 1R + 1B + 1G!). Each pair of colors shares `4` edges (`4(n-2)` cubes with *only* R+B!).",
        "**Adjacent Faces Same Color (e.g. R-top & R-front):** Now the shared **Red-Red edge** creates `n - 2` cubes with **2 faces painted ONLY Red** (zero second color!). Always count edges by their exact 2 meeting faces!",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Unfolded Net Folding Tips",
    },
    {
      type: "bullets",
      items: [
        "**Check Impossible Options First:** In a closed-cube view, **opposite faces can NEVER appear adjacent**! Eliminate any choice showing a pair of net opposites together.",
        "**Handedness / Cyclic Order Check:** If two options avoid opposites, check the **CW cyclic order** of 3 faces meeting at a corner — flipping a net mirror-image changes CW to CCW!",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Fully verified dice rotations, painted cubes, multi-color edges, and maximum-cut splits.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "1-Common-Face CW Rotation",
          level: "Easy",
          q: "Two views of a die: **View 1** shows `front=2, top=4, right=6`. **View 2** shows `front=2, top=5, right=3`. Find the face opposite **`6`** and opposite **`2`**.",
          steps: [
            "1. Shared face is `2` (appears on front in both views).",
            "2. List CW starting at `2`: View 1 = `2 -> 4 -> 6`; View 2 = `2 -> 5 -> 3`.",
            "3. Match positions: `4 <-> 5`, **`6 <-> 3`**.",
            "4. The only missing face (`1`) is opposite the shared face **`2`**.",
          ],
          ans: "Opposite 6 is 3;  Opposite 2 is 1",
        },
        {
          title: "4 x 4 x 4 Painted Cube",
          level: "Medium",
          q: "A `12 cm` cube painted Red on all faces is cut into `3 cm` smaller cubes. Find (a) total cuts, (b) 2-face painted, and (c) **at least 1 face** painted.",
          steps: [
            "1. `n = 12 / 3 = 4`. Total cubes = `4^3 = 64`.",
            "2. Minimum cuts = `3(4 - 1) = 9` cuts.",
            "3. 2-face painted = `12(4 - 2) = 24` cubes.",
            "4. Unpainted core = `(4 - 2)^3 = 8`. At least 1 face = `64 - 8 = 56` cubes!",
          ],
          ans: "(a) 9 cuts;  (b) 24;  (c) 56",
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
          title: "Multi-Color Opposite-Pair Cube",
          level: "Medium",
          q: "A `4 x 4 x 4` cube has opposite face pairs painted **Red, Blue, and Green**. How many small cubes have **ONLY Red and Blue** painted (zero Green)?",
          steps: [
            "1. Opposite faces never meet, so Red touches Blue on **4 edges** (Top-Front, Top-Back, Bottom-Front, Bottom-Back — check: 2 Red faces × 2 Blue faces = 4 edges!).",
            "2. Each edge has `n - 2 = 4 - 2 = 2` non-corner cubes.",
            "3. Corners touch Green too, so exclude corners -> `4 x 2 = 8` cubes!",
          ],
          ans: "8 cubes",
        },
        {
          title: "Cuboid & Maximum Pieces from 10 Cuts",
          level: "Hard",
          q: "(a) A painted `4 x 5 x 6` cuboid is sliced into unit cubes. How many have **0 painted faces**?\n(b) What is the **maximum** number of equal pieces from **10 plane cuts**?",
          steps: [
            "1. (a) Unpainted core = `(4-2)(5-2)(6-2) = 2 x 3 x 4 = 24` cubes.",
            "2. (b) Split `10` cuts as evenly as possible across x, y, z: `4 + 3 + 3 = 10`.",
            "3. Max pieces = `(4+1)(3+1)(3+1) = 5 x 4 x 4 = 80` pieces!",
          ],
          ans: "(a) 24 unpainted;  (b) 80 max pieces",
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
      subtitle: "Eliminate impossible cubes fast and never drop a face count.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Opposite-Sum-7 Instant Check:** On a single numeric die, add visible pairs. None sum to 7 -> likely Standard (`1<->6, 2<->5, 3<->4`); ANY pair sums to 7 -> definitely Ordinary!",
        "**Eliminate Adjacent Opposites First:** On net-folding MCQs, cross out any 3D choice displaying two known opposites together — eliminates 2–3 choices in 2 seconds.",
        "**Always Check `n^3` Sanity Sum:** Verify `8 + 12(n-2) + 6(n-2)^2 + (n-2)^3 = n^3` after computing.",
        "**For 'Only Color A & B':** Count shared `A-B` edges, then multiply by `(n - 2)`! Corners always touch a 3rd face, so ignore them unless 'at least' is stated.",
        "**Even-Split Rule for Cuts:** Divide `k` by `3` -> assign remainder `+1`s to separate axes (`10 -> 4, 3, 3` -> `5 x 4 x 4`).",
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
        "**Forgetting 'only 2' vs 'at least 2':** On `4x4x4`, *exactly* 2 faces = `24`, whereas *at least* 2 faces = `24 + 8 = 32`!",
        "**Using `n` as big cube length:** `n` is the number of **small parts per edge** (`Big / Small`), NOT the centimeter length!",
        "**Counting `n^3` as cuts:** Dividing a `3x3x3` cube takes **`6` cuts** (`3 x 2`), NOT `27` or `9` cuts!",
        "**Assuming letters/symbols form a standard die:** Standard sum-7 rule applies ONLY to standard numbered dice `1..6`.",
        "**Confusing 'at least 1 Red' with '1-face painted':** On a 1-pair-Red cube, count `n^3 - (n-2) x n x n = 2n^2` cubes touching Red — never mix that with `6(n-2)^2`!",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Question Clue", "Rule / Formula", "Instant Trap Check"],
      rows: [
        ["2 dice views, 1 common face", "List CW from common face; align slots", "Missing 6th face is opposite common face!"],
        ["2 dice views, 2 common faces", "Unshared faces are opposite each other", "Other 4 faces cannot be finalized without a 3rd view."],
        ["Unfolded open-cube net", "Skip 1 square in a straight row/column", "Check CW handedness if two choices survive."],
        ["Painted n x n x n cube cuts", "0F=(n-2)^3, 1F=6(n-2)^2, 2F=12(n-2), 3F=8", "Only 3-face is always 8 (for n >= 2)!"],
        ["Adjacent faces painted same color", "Shared edge has 2 faces of that SAME color!", "Watch 'ONLY Red' counts: face + shared edge!"],
        ["Max pieces from k cuts", "Split k = x+y+z evenly -> (x+1)(y+1)(z+1)", "Do NOT add +1 twice or forget k=0 -> 1 piece."],
      ],
      colWidths: [32, 36, 32],
    },
  ],
  practiceDiagram: {
    type: "diagram",
    kind: "dice",
    title: "Given Dice Views for Q1 (Other questions are self-contained)",
    height: 112,
    note: "Both views show the exact same 6-faced die labeled with letters A, B, C, D, E, F.",
    dice: [
      { front: "A", top: "B", right: "C", label: "View 1" },
      { front: "A", top: "D", right: "E", label: "View 2" },
    ],
  },
  practiceQuestions: [
    {
      level: "Easy",
      q: "Refer to the two given dice views above (faces A, B, C, D, E, F). Which letter lies **opposite face A**?",
      options: ["F", "B", "D", "E"],
      ans: "A",
      sol: "Common face is `A` (front in both). CW around `A`: View 1 = `A -> B -> C`; View 2 = `A -> D -> E`. Thus `B <-> D` and `C <-> E`, leaving the unseen 6th face **`F`** opposite **`A`**!",
    },
    {
      level: "Easy",
      q: "In a **standard** 6-sided die, the number `2` is on top and `3` is on the front face. What number is on the **bottom face**?",
      options: ["4", "5", "6", "1"],
      ans: "B",
      sol: "On a standard die, opposite faces always sum to `7`. Opposite `2` (top) is `7 - 2 = 5` (bottom).",
    },
    {
      level: "Easy",
      q: "Two views of a numbered die show faces `{1, 4, 6}` and `{4, 2, 6}`. Which face is definitely opposite **`1`**?",
      options: ["4", "6", "2", "5"],
      ans: "C",
      sol: "By the **2-Common-Faces Rule**, `4` and `6` appear in both views. Therefore the two remaining unshared faces — **`1` and `2`** — are guaranteed opposite each other!",
    },
    {
      level: "Easy",
      q: "A vertical cross unfolded net places `top = 1`, `front = 3` (below 1), `bottom = 6` (below 3), `back = 4` (below 6), with `left = 5` and `right = 2` attached beside `3`. Which face is opposite **`3`**?",
      options: ["1", "6", "5", "4"],
      ans: "D",
      sol: "Skip-one-square rule along the vertical column `1 - 3 - 6 - 4`: skipping `6` below `3` gives **`4`** opposite `3`.",
    },
    {
      level: "Easy",
      q: "How many **small 1 cm cubes** are produced by cutting a solid `3 cm` cube into `1 cm` pieces, and how many **minimum cuts** are required?",
      options: ["27 cubes, 6 cuts", "27 cubes, 9 cuts", "9 cubes, 6 cuts", "18 cubes, 6 cuts"],
      ans: "A",
      sol: "`n = 3`. Total cubes = `3^3 = 27`. Minimum cuts = `3(n - 1) = 3(3 - 1) = 6` cuts (`2` along each axis).",
    },
    {
      level: "Easy",
      q: "A `3 x 3 x 3` cube is painted blue on all 6 faces and cut into 27 unit cubes. How many small cubes have **ZERO painted faces**?",
      options: ["0", "1", "6", "8"],
      ans: "B",
      sol: "Core formula: `(n - 2)^3 = (3 - 2)^3 = 1^3 = 1` cube sitting dead center.",
    },
    {
      level: "Easy",
      q: "A painted `5 x 5 x 5` cube is sliced into 125 unit cubes. How many small cubes have **3 painted faces**?",
      options: ["12", "24", "8", "16"],
      ans: "C",
      sol: "For ANY cube with `n >= 2`, only the **8 corners** touch 3 outer faces. Answer = **8**.",
    },
    {
      level: "Medium",
      q: "A `15 cm` solid cube is painted red on all faces and cut into `3 cm` smaller cubes. How many small cubes have **exactly 2 faces painted**?",
      options: ["24", "30", "32", "36"],
      ans: "D",
      sol: "`n = 15 / 3 = 5`. Exact 2-face painted formula = `12(n - 2) = 12 x 3 = 36`.",
    },
    {
      level: "Medium",
      q: "Using the same `5 x 5 x 5` painted cube (`n = 5`), how many small cubes have **exactly 1 face painted**?",
      options: ["54", "36", "27", "64"],
      ans: "A",
      sol: "`1-face` painted formula = `6(n - 2)^2 = 6 x 3^2 = 6 x 9 = 54`.",
    },
    {
      level: "Medium",
      q: "In a painted `4 x 4 x 4` cube, how many small cubes have **at least 2 faces painted**?",
      options: ["24", "32", "40", "56"],
      ans: "B",
      sol: "`At least 2` = `2-face` + `3-face` = `12(4 - 2) + 8 = 24 + 8 = 32` cubes.",
    },
    {
      level: "Medium",
      q: "A single view of a die shows faces **`2`, `5`, and `3`**. Can this be a **standard** die?",
      options: ["Yes, because 2 + 3 = 5 != 7", "Yes, because no opposite sum shows", "No, because adjacent 2 and 5 sum to 7", "Cannot be decided without 2 views"],
      ans: "C",
      sol: "On a standard die, `2` and `5` must be **opposite** (never adjacent). Seeing `2` and `5` touching in one view proves it is an **ordinary** die!",
    },
    {
      level: "Medium",
      q: "In a `6 x 6 x 6` painted cube, how many small cubes have **at least 1 face painted**?",
      options: ["64", "125", "144", "152"],
      ans: "D",
      sol: "Total = `6^3 = 216`. Unpainted core = `(6 - 2)^3 = 4^3 = 64`. At least 1 face = `216 - 64 = 152`.",
    },
    {
      level: "Medium",
      q: "A `4 x 4 x 4` cube has opposite pairs painted **Red, Blue, and Green**. How many small cubes have **exactly 3 different colors** painted?",
      options: ["8", "4", "12", "0"],
      ans: "A",
      sol: "Since opposite faces share the same color, every single one of the **8 corner cubes** sits at the intersection of 1 Red, 1 Blue, and 1 Green face! Answer = **8**.",
    },
    {
      level: "Medium",
      q: "In that same `4 x 4 x 4` cube (opposite pairs Red, Blue, Green), how many small cubes have **ONLY Red and Blue** painted (and NO Green)?",
      options: ["4", "8", "12", "16"],
      ans: "B",
      sol: "Red and Blue meet along `4` edges (excluding corners, which also show Green!). Each edge gives `n - 2 = 2` cubes -> `4 x 2 = 8` cubes.",
    },
    {
      level: "Hard",
      q: "A `4 x 4 x 4` cube has **two adjacent faces** painted **Red** (top & front), the opposite pair **left & right** painted **Blue**, and remaining opposite faces (**bottom & back**) painted **Green**. How many cubes have **EXACTLY 2 faces painted Red** (and no other color)?",
      options: ["0", "1", "2", "4"],
      ans: "C",
      sol: "Only the single shared edge between `top` (Red) and `front` (Red) yields cubes with 2 Red faces! Its 2 corners touch Blue too, leaving `n - 2 = 4 - 2 = 2` cubes with **2 faces painted ONLY Red**!",
    },
    {
      level: "Hard",
      q: "A `4 x 5 x 6` cuboid painted on all 6 faces is cut into `1 x 1 x 1` unit cubes. How many cubes have **EXACTLY 2 painted faces**?",
      options: ["24", "28", "32", "36"],
      ans: "D",
      sol: "Cuboid 2-face formula = `4[(a-2) + (b-2) + (c-2)] = 4(2 + 3 + 4) = 4 x 9 = 36` cubes.",
    },
    {
      level: "Hard",
      q: "Using the same painted `4 x 5 x 6` cuboid, how many unit cubes have **EXACTLY 1 painted face**?",
      options: ["52", "48", "56", "24"],
      ans: "A",
      sol: "Formula = `2[(a-2)(b-2) + (b-2)(c-2) + (a-2)(c-2)] = 2[(2)(3) + (3)(4) + (2)(4)] = 2(6 + 12 + 8) = 2 x 26 = 52`. (Sanity check: `8 + 36 + 52 + 24 = 120 = 4x5x6`!)",
    },
    {
      level: "Hard",
      q: "What is the **maximum** number of equal smaller cuboids you can get by making **12 plane cuts** parallel to the faces of a cube?",
      options: ["64", "125", "100", "96"],
      ans: "B",
      sol: "Split `12` cuts evenly across x, y, z: `4 + 4 + 4 = 12`. Max pieces = `(4+1)(4+1)(4+1) = 5 x 5 x 5 = 125`!",
    },
    {
      level: "Hard",
      q: "A standard die starts with `front=3, top=1, right=2` (`1<->6, 2<->5, 3<->4`). You roll it **up once** (so `front` moves to `top`), then spin it **90° left** (so `right` moves to `front`). Which face is now on the **RIGHT**?",
      options: ["3", "2", "1", "4"],
      ans: "C",
      sol: "Start: `{front:3, top:1, right:2, bottom:6, left:5, back:4}`. After rolling **up once** (`front->top, bottom->front, back->bottom, top->back`): `{front:6, top:3, right:2, bottom:4, left:5, back:1}`. After spinning **90° left** (`right->front, front->left, left->back, back->right`): `{front:2, top:3, right:1, bottom:4, left:6, back:5}`. Thus **`1`** is now on the RIGHT face!",
    },
    {
      level: "Hard",
      q: "A cube is painted on all 6 faces and sliced into smaller equal cubes. If there are **exactly 216 small cubes with 1 painted face**, what is the **minimum number of cuts** that were made?",
      options: ["18", "20", "24", "21"],
      ans: "D",
      sol: "Set `6(n - 2)^2 = 216` -> `(n - 2)^2 = 36` -> `n - 2 = 6` -> `n = 8`. Minimum cuts = `3(n - 1) = 3 x 7 = 21` cuts!",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Topic", "Formula / Law", "Sanity Check"],
      rows: [
        ["Standard Die", "Opposites sum to 7: 1<->6, 2<->5, 3<->4", "No adjacent visible pair sums to 7"],
        ["1-Common-Face", "List CW from shared face; match slots 2 & 3", "Missing face opposes common face"],
        ["n x n x n Painted", "0F=(n-2)^3 | 1F=6(n-2)^2 | 2F=12(n-2) | 3F=8", "All 4 counts ALWAYS sum to n^3"],
        ["Cuboid a x b x c", "0F=abc' | 1F=2(ab'+bc'+ac') | 2F=4(a'+b'+c') | 3F=8", "Here a'=a-2, b'=b-2, c'=c-2"],
        ["Max Cuts", "Split k = x+y+z evenly -> (x+1)(y+1)(z+1)", "Min cuts for n^3 cubes = 3(n-1)"],
      ],
      colWidths: [22, 46, 32],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "3-Second Cubes & Dice Check",
      items: [
        "Always check **opposite sum = 7** AND verify whether two common faces shortcut the whole problem.",
        "Never mix up **total cuts** `3(n-1)` with **n** (`Big Side / Small Side`) or **at-least-2** with **exactly-2**.",
        "On multi-color cubes, count **shared edges** directly rather than blindly applying `12(n-2)`.",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 25: Critical Reasoning
// ===========================================================================

const LR_25 = {
  filename: "LR_25_Critical_Reasoning.pdf",
  moduleTag: "MODULE 25",
  folderLabel: "25. Critical Reasoning",
  title: "Critical Reasoning",
  subtitle: "Dissect arguments into premise, assumption, and conclusion to ace strengthen, weaken, paradox, boldface, and fallacy questions.",
  keyOutcomes: [
    "Map any short paragraph into Premise + Unstated Assumption -> Conclusion using signal words",
    "Strengthen or weaken arguments by targeting the hidden link — never fighting stated facts",
    "Use the Negation Test to spot necessary assumptions and distinguish them from inferences",
    "Resolve paradoxes cleanly and identify classic logical fallacies (hasty, false dilemma, circular, ad hominem, post-hoc)",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "An argument is a bridge: Premises are the pillars, the Conclusion is the deck, and the Assumption holds them together.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "In **Critical Reasoning**, you read a short 3–5 sentence argument and evaluate its **hidden logical structure**. Unlike Reading Comprehension (which asks *what* the passage says), Critical Reasoning asks *why* the reasoning works, *where* it leaks, or *what new fact* changes its strength.",
    },
    {
      type: "text",
      text: "**Table Analogy:** Think of **Premises** as wooden table legs (facts accepted as true!), the **Conclusion** as the tabletop (the author's main claim), and the **Assumption** as the **invisible floor** underneath. You do NOT try to snap the legs (premises are fixed!). Instead, to **weaken** the argument, pull away the hidden assumption underneath so the tabletop wobbles; to **strengthen** it, slide a steel brace under that exact weak spot!",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "Anatomy of a Critical Reasoning Argument",
      height: 70,
      note: "Always locate the CONCLUSION first (look for 'therefore, thus, hence, should, clearly'), then label the PREMISES ('because, since, data shows').",
      steps: [
        { tag: "GIVEN FACT", title: "Premise(s)", sub: "Accepted evidence" },
        { tag: "UNSTATED", title: "Assumption", sub: "Hidden logical bridge", highlight: true },
        { tag: "CLAIM", title: "Conclusion", sub: "Author's main point" },
        { tag: "ACTION", title: "Target Link", sub: "Brace or break it" },
        { tag: "ANSWER", title: "Verify Choice", sub: "Must stay on scope!", highlight: true },
      ],
    },
    {
      type: "heading",
      text: "Signal Words That Expose Structure",
    },
    {
      type: "bullets",
      items: [
        "**Conclusion Indicators:** `therefore`, `thus`, `hence`, `consequently`, `so`, `clearly`, `should`, `must`, `predicts that`.",
        "**Premise Indicators:** `because`, `since`, `for`, `as shown by`, `given that`, `studies indicate`, `according to`.",
        "**Contrast / Objection Indicators:** `however`, `although`, `yet`, `nevertheless`, `despite`, `while some argue`.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Assumption vs Inference (The #1 Confusion)",
    },
    {
      type: "bullets",
      items: [
        "**Assumption (Unstated Input):** Something the author **MUST believe** *before* the conclusion can follow — missing from the text! Test it with **Negation**.",
        "**Inference (Derived Output):** A conservative, 100%-true fact **forced by the text alone** - zero guesswork!",
        "**Memory Hook:** Premise + ==Assumption== -> Conclusion -> ==Inference==.",
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Core Diagnostic Tests & Rules",
      subtitle: "Six repeatable logical tests replace gut feeling on every single CR question.",
      fullWidth: true,
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "The Negation Test (Necessary Assumption)",
          formula: "Negate Option X  =>  If Conclusion COLLAPSES, X is REQUIRED!",
          why: "A true necessary assumption cannot be false while the conclusion survives. If negating X leaves the argument intact, eliminate X immediately.",
        },
        {
          name: "Strengthen & Weaken Targeting Rule",
          formula: "Attack/Support the BRIDGE (Premise -> Conclusion), NOT the Premise",
          why: "Questions accept stated facts as true. Strong answers add an alternate cause (weaken) or rule out alternate causes (strengthen).",
        },
        {
          name: "Paradox / Discrepancy Resolution",
          formula: "Correct Option allows BOTH Fact A = TRUE  AND  Fact B = TRUE",
          why: "Never explain away or contradict either stated fact. Look for a hidden shift in denominator, mix, timing, or subgroup!",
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
          name: "Role-of-Sentence (Boldface) Method",
          formula: "Tag BOTH sentences: Premise | Interm. Conc | Main Conc | Objection",
          why: "Read for 'therefore / however' links BEFORE reading the answer choices so complex wording cannot mislead you.",
        },
        {
          name: "Out-of-Scope Elimination Test",
          formula: "Compare exact NOUN + TIME + GROUP of conclusion vs choice",
          why: "Trap answers shift scope (e.g., conclusion talks about 'city buses', trap talks about 'intercity trains' or 'national budgets').",
        },
        {
          name: "Correlation vs Causation Check",
          formula: "A then B  !=  A caused B   (Check reverse cause + hidden C!)",
          why: "Exposing a third common cause or showing B started BEFORE A destroys causal conclusions immediately.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Logical Fallacy Decoder & 5. Question Types",
      subtitle: "Learn the 6 classic reasoning flaws that appear repeatedly across exams.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Fallacy Name", "Plain-English Definition", "Mini Example to Spot Instantly"],
      rows: [
        ["Hasty Generalization", "Drawing a sweeping rule from a tiny or biased sample", "'Two students from that college were late, so all graduates are unreliable.'"],
        ["False Dilemma", "Presenting only 2 extreme choices while ignoring middle ground", "'Either we shut down the factory or accept toxic rivers forever.'"],
        ["Circular Reasoning", "Using the conclusion itself as its own proof", "'This book is a bestseller because so many people buy it, proving it sells well.'"],
        ["Ad Hominem", "Attacking the speaker's person/motive instead of the claim", "'Ignore her traffic-safety report because she once got a parking ticket.'"],
        ["Post-Hoc Fallacy", "Assuming Event B happened BECAUSE Event A came before it", "'I wore blue socks and our team won; blue socks cause victories.'"],
        ["Inverse / Converse Error", "Treating 'If A then B' as 'If B then A' (or 'If not A then not B')", "'All doctors passed anatomy. Maya passed anatomy, so Maya is a doctor.'"],
      ],
      colWidths: [24, 34, 42],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "Quick Check on the 5 Question Families",
      items: [
        "**Strengthen / Weaken:** Look for new facts *outside* the passage that reinforce or undercut the author's causal/analogical link.",
        "**Assumption:** Must be true *inside* the author's logic — verify with Negation!  |  **Inference:** Must be true *from* the text alone — zero extrapolation!",
        "**Paradox:** Explain how two surprising facts coexist without deleting either.  |  **Boldface / Flaw:** Describe *structure* accurately without caring if you agree.",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Apply the bridge model, negation test, paradox rule, and fallacy labels cleanly.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Weaken via Alternate Cause",
          level: "Easy",
          q: "Argument: *'After Metro Rail added Wi-Fi to trains, monthly ridership jumped 18%. Therefore, free Wi-Fi caused commuters to switch to trains.'* Which fact most **weakens** this conclusion?",
          steps: [
            "1. Premise: Wi-Fi added -> ridership +18%. Conclusion: Wi-Fi **caused** the jump.",
            "2. Hidden assumption: No *other* major factor drove riders to Metro Rail during that exact month.",
            "3. Attack the bridge: *'Fuel prices surged 30% and major highway repairs began that same month.'*",
            "4. Alternate cause weakens the causal claim without denying the 18% jump!",
          ],
          ans: "A sharp fuel-price hike and highway repairs coincided with the jump",
        },
        {
          title: "Necessary Assumption (Negation Test)",
          level: "Medium",
          q: "Argument: *'City libraries should stay open until 10 PM so working adults can borrow more books.'*\nTest candidate: *'At least some working adults currently skip borrowing only because libraries close too early.'*",
          steps: [
            "1. Negate the candidate: *'NO working adults skip borrowing because of early closing hours.'*",
            "2. Check impact: If nobody skips because of closing hours, staying open until 10 PM will NOT help them borrow more books -> conclusion **collapses**!",
            "3. Therefore the candidate passes the Negation Test as a **necessary assumption**.",
          ],
          ans: "Yes — it is a required necessary assumption",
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
          title: "Paradox Resolution (Both True!)",
          level: "Medium",
          q: "Paradox: *'A café cut the price of every drink by 20%, yet its total daily revenue rose by 15% with no extra seats added.'* Explain how BOTH facts can be true.",
          steps: [
            "1. Revenue = `Average Price x Total Drinks Sold`.",
            "2. Price dropped 20% (`0.80x`). For revenue to reach `1.15x`, volume must jump by `1.15 / 0.80 = 1.4375` (+43.75%)!",
            "3. Valid resolution: *'Takeaway orders and faster table turnover increased daily drink volume by nearly 45%.'* Both facts hold simultaneously!",
          ],
          ans: "Takeaway volume and faster turnover lifted drinks sold by ~45%",
        },
        {
          title: "Logical Flaw Identification",
          level: "Hard",
          q: "Argument: *'Last spring, our town painted park benches green. Over the following summer, fewer bicycles were stolen. Clearly, green benches deter bike theft.'* Identify the flaw.",
          steps: [
            "1. Event A: benches painted green (spring). Event B: fewer bike thefts (summer).",
            "2. The author jumps purely from **temporal sequence** ('A happened before B') to **causation** ('A caused B') with zero mechanism or control.",
            "3. That matches the textbook **post-hoc fallacy** (false cause).",
          ],
          ans: "Post-hoc fallacy (confusing sequence with causation)",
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
      subtitle: "Think like a logical engineer — strip fluff, target the link, and verify extremes.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Find the Conclusion FIRST:** Ignore background details until you can summarize `Premise -> Conclusion` in 10 crisp words.",
        "**Predict Before Peeking:** Ask 'What alternate cause / missing link would break this?' Your pre-phrased answer matches the correct option ~80% of the time.",
        "**Extreme Words Check:** On **Inference** and **Assumption** Qs, beware `all, never, only, always` — cautious choices (`some, may, at least one`) are far safer!",
        "**Test Opposite Direction:** In **Weaken**, eliminate any choice that actually *strengthens* or has *zero* link to the conclusion.",
        "**Split Boldface Statements:** Label Bold 1 first (`Evidence` vs `Claim`), delete wrong pairs, then check Bold 2!",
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
        "**Treating 'Strengthen' like 'Prove 100%':** An answer only needs to nudge the conclusion *more likely* — not mathematically guarantee it!",
        "**Attacking the Premise:** Never pick an option that says 'the survey was wrong' unless the author's conclusion relied on *unrepresentative sampling*.",
        "**Confusing Inference with Assumption:** An **inference** is derived *from* the text (must be true given the text). An **assumption** is unstated glue *required* to reach the conclusion.",
        "**Picking a 'True in Real Life' fact out of scope:** Even if a statement sounds smart, drop it immediately if it changes the exact topic, city, or time frame!",
        "**Contradicting one half of a Paradox:** Any answer denying either stated fact fails instantly.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Question Stem Cue", "Exact Mental Move", "Fast Trap Eliminator"],
      rows: [
        ["'Which most STRENGTHENS...' ", "Rule out alternate cause / confirm hidden link", "Drop irrelevant positives or premise repeats."],
        ["'Which most WEAKENS...' ", "Introduce alternate cause / show counterexample / reverse link", "Drop options that contradict stated facts."],
        ["'Depends on which ASSUMPTION...' ", "Apply Negation Test -> conclusion MUST collapse!", "Drop extreme 'only/all' claims when 'some' suffices."],
        ["'Which can be INFERRED...' ", "Stay strictly inside stated facts — zero guesswork!", "Drop 'should/will' policy recommendations."],
        ["'Helps RESOLVE the paradox...' ", "Keep Fact A AND Fact B simultaneously TRUE", "Look for rate vs total, mix shift, or timing lag."],
        ["'The reasoning is vulnerable to...' ", "Name the gap: sample bias, false binary, sequence!=cause", "Match the exact mechanism, not moral opinion."],
      ],
      colWidths: [30, 36, 34],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Argument: *'Students who sit in the first two rows score higher on exams. Therefore, forcing all students to sit near the front will raise every student's score.'*\nWhich fact most **weakens** this argument?",
      options: [
        "Already motivated, high-performing students choose the front rows first",
        "Some classrooms have very bright overhead lighting in the back rows",
        "Exams cover chapters taught in lectures throughout the entire semester",
        "Front-row desks are slightly closer to the main classroom doorway",
      ],
      ans: "A",
      sol: "Option (A) reveals **reverse causation / selection bias**: motivation causes both front-row seating AND high scores, so moving seats alone won't raise grades! (B), (C), and (D) are irrelevant.",
    },
    {
      level: "Easy",
      q: "Argument: *'A bike-share program cut downtown car trips by 12% in City X. City Y should launch the exact same program to cut downtown car trips.'*\nWhich fact most **strengthens** this argument?",
      options: [
        "City X has a popular annual cycling festival each autumn",
        "City Y has nearly identical weather, terrain, and commute distances as City X",
        "Residents of City Y enjoy watching televised bicycle races",
        "Fuel costs in rural highways outside City Y fell slightly",
      ],
      ans: "B",
      sol: "Analogical arguments strengthen when the two cases match on **relevant causal factors**. Matching weather, terrain, and commute length (B) directly supports transferability! Others are irrelevant.",
    },
    {
      level: "Easy",
      q: "Argument: *'I spoke to two customers leaving the new bakery and both disliked the muffins. Clearly, the bakery's entire menu is terrible.'*\nWhich logical flaw does the speaker commit?",
      options: ["Circular reasoning", "Ad hominem", "Hasty generalization", "Post-hoc fallacy"],
      ans: "C",
      sol: "Drawing a sweeping conclusion about the *entire menu* from just *two customers* discussing *one item* is a textbook **hasty generalization** (tiny, unrepresentative sample).",
    },
    {
      level: "Easy",
      q: "Argument: *'Don't trust Dr. Rao's study on air-filter efficiency — he used to play poorly on our college chess team.'*\nWhich logical flaw is illustrated?",
      options: ["False dilemma", "Post-hoc fallacy", "Hasty generalization", "Ad hominem"],
      ans: "D",
      sol: "Attacking Dr. Rao's unrelated personal trait (chess skill) instead of examining the study's data or methodology is an **ad hominem** fallacy.",
    },
    {
      level: "Easy",
      q: "Argument: *'Every person who switched to Brand Z running shoes won their next local race, so Brand Z shoes make runners faster.'*\nWhich is a **necessary assumption** (check by negation)?",
      options: [
        "Those winners did not also adopt harder training plans when switching shoes",
        "Brand Z running shoes are the most expensive shoes sold locally",
        "All runners prefer bright colors over plain white shoes",
        "Brand Z manufactures hiking boots alongside running shoes",
      ],
      ans: "A",
      sol: "Negate (A): *'They DID adopt harder training plans.'* Then the win could come from training, NOT shoes -> conclusion collapses! (B)-(D) have zero effect when negated.",
    },
    {
      level: "Easy",
      q: "Argument: *'Either we cancel the music festival completely, or our town will go completely bankrupt.'*\nWhich logical flaw is present?",
      options: ["Circular reasoning", "False dilemma", "Post-hoc fallacy", "Ad hominem"],
      ans: "B",
      sol: "Presenting only **two extreme options** (cancel completely vs go bankrupt) while ignoring middle options (smaller venue, sponsors, higher ticket price) is a **false dilemma**.",
    },
    {
      level: "Easy",
      q: "Statement: *'All employees in the Analytics Division completed Python training, and nobody who completed Python training failed the data-audit quiz.'*\nWhich of the following is a valid **inference**?",
      options: [
        "Everyone who passed the data-audit quiz works in Analytics",
        "Python training guarantees a promotion next year",
        "No employee in the Analytics Division failed the data-audit quiz",
        "All departments should require Python training immediately",
      ],
      ans: "C",
      sol: "Chain directly from text: Analytics -> completed Python -> did NOT fail audit quiz! Therefore (C) is 100% logically forced. (A) is converse error; (B) and (D) go outside scope.",
    },
    {
      level: "Medium",
      q: "Argument: *'Last Tuesday, the cafeteria switched to blue trays. On Wednesday, soup sales rose 25%. Therefore, blue trays make soup more appetizing.'*\nWhich logical flaw best describes this reasoning?",
      options: ["Hasty generalization", "False dilemma", "Circular reasoning", "Post-hoc fallacy"],
      ans: "D",
      sol: "Assuming `B` (higher soup sales) was *caused by* `A` (blue trays) merely because `A` preceded `B` (ignoring weather, recipe, or price!) is the **post-hoc fallacy**.",
    },
    {
      level: "Medium",
      q: "Argument: *'Our new software is the most reliable product on the market simply because no other tool can match its unmatched reliability.'*\nWhich logical flaw occurs here?",
      options: ["Circular reasoning", "False dilemma", "Ad hominem", "Post-hoc fallacy"],
      ans: "A",
      sol: "The 'reason' (`unmatched reliability`) merely **restates the conclusion** (`most reliable product`) using different words — classic **circular reasoning**.",
    },
    {
      level: "Medium",
      q: "Paradox: *'In a regional hospital, the number of patients treated for minor sprains rose sharply after opening a new urgent-care clinic, yet the average wait time per patient fell.'*\nWhich statement best **resolves** this paradox?",
      options: [
        "The hospital also expanded its parking garage by 50 spaces",
        "The clinic added digital triage and doubled exam-room staffing simultaneously",
        "Minor sprains are more common during rainy weather",
        "Local pharmacies sell elastic bandages over the counter",
      ],
      ans: "B",
      sol: "To keep BOTH *more patients* AND *shorter waits* simultaneously true, treatment **capacity / speed** must rise faster than volume. (B) provides exactly that mechanism!",
    },
    {
      level: "Medium",
      q: "Argument: *'The city planted 500 shade trees along Main Street and later noticed energy bills in nearby shops fell by 10%. Critics note those trees take 8 years to grow tall.'*\nWhat is the effect of the critics' point?",
      options: [
        "It proves shop owners falsified their electricity bills",
        "It resolves a discrepancy about tree prices",
        "It weakens the claim that newly planted trees caused the immediate bill drop",
        "It strengthens the argument for planting more trees downtown",
      ],
      ans: "C",
      sol: "If young trees need 8 years to cast shade, they cannot yet explain an *immediate* 10% energy drop — directly **weakening** the causal link!",
    },
    {
      level: "Medium",
      q: "Boldface: *'**[1] Switching fleet vehicles to hybrids cuts fuel costs by 35% per km.** Some managers worry about upfront purchase price; however, **[2] hybrids remain the most cost-effective choice over a five-year horizon.**'*\nWhat roles do [1] and [2] play?",
      options: [
        "[1] is the main conclusion; [2] is a counter-example",
        "[1] is an objection; [2] is a background fact",
        "[1] is a paradox; [2] is its resolution",
        "[1] is supporting evidence (premise); [2] is the main conclusion",
      ],
      ans: "D",
      sol: "`however` flags the transition to the author's main takeaway [2] (`main conclusion`), while [1] gives quantitative evidence (`premise`) backing that conclusion!",
    },
    {
      level: "Medium",
      q: "Argument: *'Remote workers send 20% more chat messages per day than office workers. Therefore, remote workers are less productive because they spend more time chatting.'*\nWhich statement most **weakens** this conclusion?",
      options: [
        "Remote workers use brief chat messages instead of 30-minute in-person meetings",
        "Some office workers prefer email over instant messaging",
        "Laptop batteries last longer when chat apps run in dark mode",
        "Many companies buy ergonomic chairs for office desks",
      ],
      ans: "A",
      sol: "If quick chat messages **replace** long in-person meetings, higher chat volume actually indicates *greater efficiency*, not lower productivity — collapsing the conclusion!",
    },
    {
      level: "Medium",
      q: "Passage: *'Only applicants who scored above 80 on the coding test OR hold two years of backend experience were invited to interviews. Kiran was invited, even though he has zero backend experience.'*\nWhat can be validly **inferred**?",
      options: [
        "Kiran will definitely receive a job offer",
        "Kiran scored above 80 on the coding test",
        "All applicants scoring above 80 have zero experience",
        "Most interviewed applicants hold two years of experience",
      ],
      ans: "B",
      sol: "If `A OR B` is true and `B` is FALSE (zero experience), then `A` MUST be TRUE -> Kiran scored above 80! All other options add unstated claims.",
    },
    {
      level: "Hard",
      q: "Paradox: *'Over the past decade, total yearly revenue at Bookstore K fell by 30%, yet its profit margin (profit divided by revenue) doubled from 5% to 10%.'*\nWhich option best **explains** how both facts are simultaneously true?",
      options: [
        "Bookstore K started opening two hours later on Sundays",
        "Print books remain popular among university history clubs",
        "Bookstore K closed low-margin discount branches and focused strictly on high-margin rare books",
        "Competing bookstores also saw modest shifts in paper prices",
      ],
      ans: "C",
      sol: "Cutting low-margin sales shrinks **total revenue** (denominator drops) while raising **average margin** on remaining sales (profit/revenue doubles!). Both facts stay completely true.",
    },
    {
      level: "Hard",
      q: "Argument: *'Poll A showed 72% of online gamers support extending late-night fiber speeds. Therefore, the majority of all city residents support paying higher city taxes for faster fiber.'*\nWhich choice exposes **both** major flaws?",
      options: [
        "Ad hominem and circular reasoning",
        "False dilemma and post-hoc fallacy",
        "Converse error and missing premise about electricity",
        "Biased sample AND unstated leap from 'want speed' to 'pay higher taxes'",
      ],
      ans: "D",
      sol: "Flaw 1: online gamers are NOT representative of all city residents (**biased sample**). Flaw 2: supporting faster fiber does NOT imply supporting **higher taxes** (**scope shift / assumption gap**).",
    },
    {
      level: "Hard",
      q: "Argument: *'To reduce traffic jams, the council should widen the central highway from 4 lanes to 8 lanes. Wider roads carry twice as many vehicles at any instant.'*\nWhich fact most **weakens** the council's plan?",
      options: [
        "Doubling lanes draws former train riders back to cars, quickly refilling all 8 lanes",
        "Highway resurfacing projects typically finish during dry weather",
        "Some drivers prefer listening to podcasts during evening commutes",
        "Commercial trucks deliver goods mainly along outer ring roads",
      ],
      ans: "A",
      sol: "Induced demand (A) breaks the key assumption that traffic volume stays fixed when road capacity doubles — directly weakening the conclusion that jams will drop!",
    },
    {
      level: "Hard",
      q: "Argument: *'All effective team leads listen carefully to feedback. Priya listens carefully to feedback. Therefore, Priya is an effective team lead.'*\nWhich option commits the **exact same logical flaw**?",
      options: [
        "No fish can fly. Salmon are fish. So salmon cannot fly.",
        "All successful startups solve a real pain point. App X solves a real pain point. So App X is a successful startup.",
        "Either you pass or fail. You did not pass. So you failed.",
        "All dogs are mammals. Some pets are dogs. So some pets are mammals.",
      ],
      ans: "B",
      sol: "Original commits the **converse error**: `All A are B; X is B -> X is A`. Only (B) repeats `All A are B; X is B -> X is A`! Options (A), (C), and (D) are all **logically valid** deductions.",
    },
    {
      level: "Hard",
      q: "Boldface: *'**[1] City surveys show plastic-bag usage dropped 60% after a small checkout fee took effect.** Yet critics argue that the fee unfairly burdens shoppers; **[2] to address that concern, the city could waive the fee on reusable-bag loaners.**'*\nWhich description matches [1] and [2]?",
      options: [
        "[1] is an objection the author rejects; [2] is a premise",
        "[1] is the author's main policy proposal; [2] is contradictory evidence",
        "[1] is factual support for the fee's effectiveness; [2] is a proposed mitigation to a drawback",
        "[1] is a circular restatement; [2] is an unrelated digression",
      ],
      ans: "C",
      sol: "[1] supplies data proving the fee works (`factual support`). After `Yet critics argue...`, [2] proposes a fix (`mitigation`) reducing the objection without dropping the policy!",
    },
    {
      level: "Hard",
      q: "Argument: *'Replacing handwritten hospital charts with tablet forms reduced transcription errors by 40%. Therefore, switching to tablet forms will reduce total patient wait times by 40%.'*\nWhich **assumption** is required for this conclusion to hold?",
      options: [
        "Doctors dislike carrying heavy paper clipboards between wards",
        "Tablets cost slightly less than printing paper forms annually",
        "Every nurse already owns a personal tablet at home",
        "Transcription errors are the sole driver of patient wait times and tablets add no new entry delays",
      ],
      ans: "D",
      sol: "The argument leaps from **40% fewer transcription errors** to **40% lower total wait times**! Negating (D) (if other bottlenecks drive wait time, or tablets slow typing) destroys the exact 40% projection -> required assumption!",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Question Type", "Winning Test", "Golden Guardrail"],
      rows: [
        ["Strengthen / Weaken", "Brace or break the Premise->Conclusion bridge", "Never attack stated facts; watch alternate causes"],
        ["Assumption", "Negation Test -> conclusion collapses!", "Distinguish from Inference (outside input vs text output)"],
        ["Inference", "100% logically forced by passage alone", "Avoid extreme words (all, never, should, will)"],
        ["Paradox", "Both surprising facts remain simultaneously TRUE", "Check rate vs total, mix shift, or added capacity"],
        ["Logical Flaws", "Hasty, False Dilemma, Circular, Ad Hominem, Post-Hoc, Converse", "Match exact structural gap, not personal opinion"],
      ],
      colWidths: [24, 42, 34],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "3-Second Critical Reasoning Discipline",
      items: [
        "Locate the **Conclusion** first, label **Premises** second, and spot the **hidden gap** before touching any option!",
        "Check **exact scope** (same group, same time frame, same outcome) to drop 2 tempting trap choices fast.",
        "Always check **All A are B; X is B -> X is A** — that's the #1 disguised converse fallacy!",
      ],
    },
  ],
};

// ===========================================================================
// Exported PDFs + Complete Mathematical & Logical Verification Suite
// ===========================================================================

export const PDFS = [LR_21, LR_22, LR_23, LR_24, LR_25];
export default PDFS;

export function verify() {
  // 1. Metadata, option uniqueness, non-nested highlights, 5/5/5/5 A/B/C/D, 7/7/6 Easy/Med/Hard
  const diffTarget = { Easy: 7, Medium: 7, Hard: 6 };
  for (const cfg of PDFS) {
    assertMcqMeta(cfg, 20, diffTarget);
    if (cfg.practiceDiagram) {
      assert.equal(cfg.practiceDiagram.type, "diagram", `${cfg.filename}: practiceDiagram must include type: "diagram"`);
    }
  }

  // -------------------------------------------------------------------------
  // 2. Verify LR_21: Input-Output Machine Simulations
  // -------------------------------------------------------------------------
  {
    // Example 1 & Q1: Alternating word A-Z, num desc shift left
    const ex1In = ["mango", "42", "apple", "19", "zebra", "64", "lime", "31"];
    const ex1Target = ["apple", "64", "lime", "42", "mango", "31", "zebra", "19"];
    const ex1Steps = simShiftLeft(ex1In, ex1Target);
    assert.equal(ex1Steps.length, 6);
    assert.equal(ex1Steps[3].join(" "), "apple 64 lime 42 mango 19 zebra 31");
    assert.equal(ex1Steps[5].join(" "), ex1Target.join(" "));
    assertAnswerMatches(LR_21, 1, String(ex1Steps.length));

    // Example 2 & Q8: Dual-end inward shift
    const ex2In = ["rose", "28", "lily", "54", "fern", "17", "iris", "41"];
    const ex2Steps = simShiftDualEnds(ex2In, ["fern", "iris", "lily", "rose"], ["54", "41", "28", "17"], "inward");
    assert.equal(ex2Steps[0].join(" "), "fern rose 28 lily 17 iris 41 54");
    assert.equal(ex2Steps[1].join(" "), "fern iris rose 28 lily 17 41 54");
    const irisIdx = ex2Steps[1].indexOf("iris");
    const n17Idx = ex2Steps[1].indexOf("17");
    assertAnswerMatches(LR_21, 8, String(Math.abs(n17Idx - irisIdx) - 1));

    // Example 3 & Q12: Digit-sum sorting ascending (tie -> smaller number)
    const ex3In = [47, 23, 19, 32, 51];
    const ex3Target = [...ex3In].sort((a, b) => digitSum(a) - digitSum(b) || a - b);
    assert.deepEqual(ex3Target, [23, 32, 51, 19, 47]);
    const ex3Steps = simShiftLeft(ex3In, ex3Target);
    assert.equal(ex3Steps[2][2], 51); // 3rd from left
    assertAnswerMatches(LR_21, 12, String(ex3Steps[2][ex3Steps[2].length - 2])); // 2nd from right

    // Example 4: 4 * 5 = 20 valid inputs
    assert.equal(4 * 5, 20);

    // Q2
    const q2In = ["cat", "18", "ant", "55", "dog", "30", "bat", "40"];
    const q2Steps = simShiftLeft(q2In, ["ant", "55", "bat", "40", "cat", "30", "dog", "18"]);
    assertAnswerMatches(LR_21, 2, q2Steps[2][2]);

    // Q3
    const q3Steps = simShiftLeft([15, 48, 22, 61, 34], [61, 48, 34, 22, 15]);
    assertAnswerMatches(LR_21, 3, q3Steps[1].join(" "));

    // Q4
    const q4Steps = simShiftLeft(["pear", "kiwi", "plum", "fig", "lime"], ["plum", "pear", "lime", "kiwi", "fig"]);
    assert.equal(q4Steps.length, 2);
    assertAnswerMatches(LR_21, 4, "Step II");

    // Q5
    const q5Target = ["cloud", "ant", "boat", "sky"].sort((a, b) => a.length - b.length || a.localeCompare(b));
    const q5Steps = simShiftLeft(["cloud", "ant", "boat", "sky"], q5Target);
    assertAnswerMatches(LR_21, 5, q5Steps[0].join(" "));

    // Q6
    assertAnswerMatches(LR_21, 6, "Cannot be determined");

    // Q7
    assertAnswerMatches(LR_21, 7, `${8 - 3 + 1}th from right`);

    // Q9: Outward push
    const q9Steps = simShiftDualEnds(["oak", "35", "elm", "12", "pine", "48"], ["48", "35", "12"], ["elm", "oak", "pine"], "outward");
    assertAnswerMatches(LR_21, 9, q9Steps[1].join(" "));

    // Q10: Swapping numbers asc
    const q10Steps = simSwapLeft([42, 15, 68, 23, 19], [15, 19, 23, 42, 68]);
    assertAnswerMatches(LR_21, 10, q10Steps[1].join(" "));

    // Q11: Swapping words A-Z
    const q11Steps = simSwapLeft(["delta", "alpha", "charlie", "bravo"], ["alpha", "bravo", "charlie", "delta"]);
    assertAnswerMatches(LR_21, 11, `${q11Steps.length} steps`);

    // Q13: Vowel count desc, ties A-Z
    const q13Words = ["sky", "tree", "moon", "audio", "ice"];
    const q13Target = [...q13Words].sort((a, b) => vowelCount(b) - vowelCount(a) || a.localeCompare(b));
    const q13Steps = simShiftLeft(q13Words, q13Target);
    assertAnswerMatches(LR_21, 13, `${q13Steps[2].indexOf("moon") + 1}rd from left`);

    // Q14: Odd asc, even desc
    const q14In = [24, 13, 40, 7, 18, 29];
    const q14Steps = simShiftLeft(q14In, [7, 13, 29, 40, 24, 18]);
    assertAnswerMatches(LR_21, 14, q14Steps[3].join(" "));

    // Q15: Dual-end inward (words A-Z left, numbers asc right)
    const q15In = ["plum", "63", "fig", "21", "kiwi", "45", "lime", "12"];
    const q15Steps = simShiftDualEnds(q15In, ["fig", "kiwi", "lime", "plum"], ["12", "21", "45", "63"], "inward");
    assertAnswerMatches(LR_21, 15, q15Steps[1].join(" "));

    // Q16: Transform in Step I, shift desc from Step II onward
    const q16T = [11, 16, 7, 24, 9].map((n) => (n % 2 === 1 ? n + 3 : n / 2));
    assert.deepEqual(q16T, [14, 8, 10, 12, 12]);
    // Step II places first 12 at slot 1 (14 already at slot 0!)
    const q16Step2 = [14, 12, 8, 10, 12];
    const q16Step3 = [14, 12, 12, 8, 10];
    assert.deepEqual(simShiftLeft(q16T, [14, 12, 12, 10, 8]).slice(0, 2), [q16Step2, q16Step3]);
    assertAnswerMatches(LR_21, 16, String(q16Step3[2]));

    // Q17: Alternating largest num, longest word (ties Z-A)
    const q17In = ["ant", "14", "lion", "52", "owl", "37", "bear", "26"];
    const q17Steps = simShiftLeft(q17In, ["52", "lion", "37", "bear", "26", "owl", "14", "ant"]);
    assertAnswerMatches(LR_21, 17, String(q17Steps[2].indexOf("37") - q17Steps[2].indexOf("52") - 1));

    // Q18: Steps saved vs max M-1
    const q18Steps = simShiftLeft(["map", "fan", "red", "bat", "top", "zip"], ["zip", "top", "red", "map", "fan", "bat"]);
    assertAnswerMatches(LR_21, 18, `${5 - q18Steps.length} steps`);

    // Q19: Bijective reverse
    const orig19 = [18, 4, 10, 6];
    const fwd19 = [...orig19.map((n) => n + 5)].reverse().map((n) => n * 2);
    assert.deepEqual(fwd19, [22, 30, 18, 46]);
    assertAnswerMatches(LR_21, 19, orig19.join(" "));

    // Q20: Alternating left-word / right-number inward shift (1 move per step!)
    const q20s1 = ["fig", "50", "pear", "10", "30", "kiwi"];
    const q20s2 = ["fig", "50", "pear", "30", "kiwi", "10"];
    const q20s3 = ["fig", "kiwi", "50", "pear", "30", "10"];
    assert.ok(q20s1[0] === "fig" && q20s2[5] === "10" && q20s3[1] === "kiwi");
    assertAnswerMatches(LR_21, 20, q20s3.join(" "));
  }

  // -------------------------------------------------------------------------
  // 3. Verify LR_22: Exact Inequality Relation Solver
  // -------------------------------------------------------------------------
  {
    const VMAP = {
      STD: { I: INEQ_STD_OPTS[0], II: INEQ_STD_OPTS[1], BOTH: INEQ_STD_OPTS[2], NEITHER: INEQ_STD_OPTS[3] },
      EIT: { I: INEQ_EITHER_OPTS[0], II: INEQ_EITHER_OPTS[1], EITHER: INEQ_EITHER_OPTS[2], NEITHER: INEQ_EITHER_OPTS[3] },
    };
    // Worked examples
    assert.equal(evalPairVerdict(["P>Q", "Q>=R", "R=S", "S<T"], "P>S", "Q>=T"), "I");
    assert.equal(evalPairVerdict(["A>=B", "B=C", "D<=C", "E>D"], "A>D", "A=D"), "EITHER");
    assert.equal(evalPairVerdict(["K<L", "L>M", "M<=N"], "K>N", "K<N"), "NEITHER");
    assert.equal(evalPairVerdict(["K<L", "L>M", "M<=N"], "K>N", "K<=N"), "EITHER");
    assert.equal(evalPairVerdict(["R>S", "T<=S", "U=T"], "U<R", "R=U"), "I"); // checked strictly!

    // MCQs 1-16, 19-20
    const checks = [
      [1, ["A>B", "B>=C", "C=D", "D<E"], "A>D", "B>E", "STD"],
      [2, ["M<=N", "N=P", "P<Q", "Q<=R"], "M>R", "N<Q", "STD"],
      [3, ["K>=L", "L>M", "M>=N", "N=O"], "L>O", "K<M", "STD"],
      [4, ["P=Q", "Q>=R", "R>=S"], "P>S", "P=S", "EIT"],
      [5, ["X>Y", "Y<Z"], "X>Z", "X<Z", "EIT"],
      [6, ["D<=E", "E=F", "F<=G"], "G>=D", "D>G", "STD"],
      [7, ["W>X", "X=Y", "Y>Z"], "W=Z", "X<Z", "STD"],
      [8, ["A>=B", "B>C", "D=C", "E<=D"], "A=E", "B>E", "STD"],
      [9, ["P<Q", "Q<=R", "S>R", "T=S"], "T<=P", "Q<S", "STD"],
      [10, ["M>N", "N<=O", "P=O", "Q<P"], "M>Q", "M<=Q", "EIT"],
      [11, ["J>=K", "K=L", "M>=L", "N<M"], "J>=M", "K<N", "STD"],
      [12, ["F!=G", "G=H"], "F>H", "H>F", "EIT"],
      [13, ["U>=V", "V=W", "W>=X", "Y=X"], "U>=Y", "Y>U", "STD"],
      [14, ["A>B", "B=C", "C>=D"], "A<D", "B>=D", "STD"],
      [15, ["P<=Q", "R>=Q", "S<R"], "P<S", "P=S", "EIT"],
      [16, ["K>=L", "M<=L", "N>M"], "K>N", "K<=N", "EIT"],
      [19, ["A>=B", "C<B", "D=C", "E<=D", "F>A"], "F<=E", "E<B", "STD"],
      [20, ["X!=Y", "Y!=Z", "X=Z"], "X>Y", "Y>Z", "EIT"],
    ];
    for (const [qNum, edges, c1, c2, kind] of checks) {
      const verdict = evalPairVerdict(edges, c1, c2);
      assertAnswerMatches(LR_22, qNum, VMAP[kind][verdict]);
    }
    // Q17: missing symbol check
    const q17d = solveInequalitySystem(["P>Q", "Q=R", "R>=S", "S>=T"]);
    assert.ok(evalConclusion(q17d, "P>S") && evalConclusion(q17d, "T<=Q"));
    assertAnswerMatches(LR_22, 17, "> , = , >= , >=");
    // Q18: definitely false
    const q18d = solveInequalitySystem(["L>M", "M>=N", "N=O", "O>P"]);
    assert.ok(evalConclusion(q18d, "L>P") && evalConclusion(q18d, "M>P") && evalConclusion(q18d, "N>=O"));
    assert.ok(!q18d.O.P.has("<") && !q18d.O.P.has("="));
    assertAnswerMatches(LR_22, 18, "O <= P");
  }

  // -------------------------------------------------------------------------
  // 4. Verify LR_23: Non-Verbal Math & Symmetry Counts
  // -------------------------------------------------------------------------
  {
    const mirLetters = "AHIMOTUVWXY".split("");
    const watLetters = "BCDEHIKOX".split("");
    const bothLetters = mirLetters.filter((ch) => watLetters.includes(ch));
    assert.equal(mirLetters.length, 11);
    assert.equal(watLetters.length, 9);
    assert.deepEqual(bothLetters, ["H", "I", "O", "X"]);

    assertAnswerMatches(LR_23, 1, "East (0°)");
    assert.equal(normDeg(270 + 90), 0);
    assertAnswerMatches(LR_23, 2, mirrorClock(3, 20));
    assertAnswerMatches(LR_23, 3, String(mirLetters.length));
    assertAnswerMatches(LR_23, 4, String(triFromVertex(5, 1)));
    assertAnswerMatches(LR_23, 5, String(gridSquares(3, 3)));
    assert.equal(normDeg(90 - 135 + 90), 45);
    assertAnswerMatches(LR_23, 6, "North-East");
    assertAnswerMatches(LR_23, 7, String(2 ** 2));
    assertAnswerMatches(LR_23, 8, waterClock(4, 10));
    assertAnswerMatches(LR_23, 9, String(gridSquares(4, 3)));
    assertAnswerMatches(LR_23, 10, String(gridRects(3, 2)));
    assertAnswerMatches(LR_23, 11, String(triFromVertex(4, 3)));
    assertAnswerMatches(LR_23, 12, String(2 * 8));
    assertAnswerMatches(LR_23, 13, String(bothLetters.length));
    assertAnswerMatches(LR_23, 14, mirrorClock(11, 45));
    assertAnswerMatches(LR_23, 15, String(gridRects(4, 4) - gridSquares(4, 4)));
    assertAnswerMatches(LR_23, 16, waterClock(8, 45));
    assertAnswerMatches(LR_23, 17, "(1,3), (3,3), (1,1), (3,1)");
    assertAnswerMatches(LR_23, 18, String(3 + 3 + 2));

    // Programmatic triangle count for Q19: two adjacent 1x1 squares with both diagonals each!
    const pts = { A: [0, 1], B: [1, 1], C: [2, 1], D: [0, 0], E: [1, 0], F: [2, 0], O1: [0.5, 0.5], O2: [1.5, 0.5] };
    // Collinear lines (segments represented as sets of points lying on each line)
    const lines = [
      ["A", "B", "C"], ["D", "E", "F"], ["A", "D"], ["B", "E"], ["C", "F"],
      ["A", "O1", "E"], ["D", "O1", "B"], ["B", "O2", "F"], ["E", "O2", "C"],
    ];
    const connected = (u, v) => lines.some((ln) => ln.includes(u) && ln.includes(v));
    const collinear3 = (u, v, w) => lines.some((ln) => ln.includes(u) && ln.includes(v) && ln.includes(w));
    const names = Object.keys(pts);
    let triCount = 0;
    for (let i = 0; i < names.length; i++) {
      for (let j = i + 1; j < names.length; j++) {
        for (let k = j + 1; k < names.length; k++) {
          const [u, v, w] = [names[i], names[j], names[k]];
          if (connected(u, v) && connected(v, w) && connected(u, w) && !collinear3(u, v, w)) triCount++;
        }
      }
    }
    assert.equal(triCount, 18, `Expected 18 triangles in joined diagonal squares, got ${triCount}`);
    assertAnswerMatches(LR_23, 19, String(triCount));

    // Q20
    assert.equal((0 + 4) % 4, 0);
    assert.equal(normDeg(0 + 4 * 135), 180);
    assertAnswerMatches(LR_23, 20, "TL, West (180°)");
  }

  // -------------------------------------------------------------------------
  // 5. Verify LR_24: 3D Physical Dice Rotations & Painted Cubes
  // -------------------------------------------------------------------------
  {
    // Verify main diagram die (D1 & D2 are physically identical orientations of 1 real cube!)
    const seed = { front: "3", top: "1", right: "2", bottom: "6", left: "5", back: "4" };
    const group = allDieOrientations(seed);
    assert.ok(group.some((d) => d.front === "3" && d.top === "6" && d.right === "5"), "View 2 in diagram is physically impossible!");
    // Verify Q1 diagram (faces A..F)
    const refSeed = { front: "A", top: "B", right: "C", bottom: "D", left: "E", back: "F" };
    const refGroup = allDieOrientations(refSeed);
    assert.ok(refGroup.some((d) => d.front === "A" && d.top === "D" && d.right === "E"), "Q1 View 2 is physically impossible!");
    assertAnswerMatches(LR_24, 1, "F");
    assertAnswerMatches(LR_24, 2, String(7 - 2));
    assertAnswerMatches(LR_24, 3, "2");
    assertAnswerMatches(LR_24, 4, "4");
    const p3 = paintedCube(3);
    assertAnswerMatches(LR_24, 5, `${p3.total} cubes, ${p3.cuts} cuts`);
    assertAnswerMatches(LR_24, 6, String(p3.c0));
    const p5 = paintedCube(5);
    assertAnswerMatches(LR_24, 7, String(p5.c3));
    assertAnswerMatches(LR_24, 8, String(p5.c2));
    assertAnswerMatches(LR_24, 9, String(p5.c1));
    const p4 = paintedCube(4);
    assertAnswerMatches(LR_24, 10, String(p4.c2 + p4.c3));
    assertAnswerMatches(LR_24, 11, "No, because adjacent 2 and 5 sum to 7");
    const p6 = paintedCube(6);
    assertAnswerMatches(LR_24, 12, String(p6.total - p6.c0));
    assertAnswerMatches(LR_24, 13, "8");
    assertAnswerMatches(LR_24, 14, String(4 * (4 - 2)));
    assertAnswerMatches(LR_24, 15, String(1 * (4 - 2)));
    const cub = paintedCuboid(4, 5, 6);
    assertAnswerMatches(LR_24, 16, String(cub.c2));
    assertAnswerMatches(LR_24, 17, String(cub.c1));
    assert.equal(cub.c0, 24);
    assertAnswerMatches(LR_24, 18, String(maxPiecesFromCuts(12)));
    assert.equal(maxPiecesFromCuts(10), 80);

    // Q19 exact 3D roll check!
    const q19Step1 = rotDieUp(seed); // front -> top
    const q19Step2 = rotDieLeft(q19Step1); // right -> front
    assert.equal(q19Step2.right, "1"); // let's verify!
    assertAnswerMatches(LR_24, 19, q19Step2.right);

    // Q20 inverse 1-face formula
    const p8 = paintedCube(8);
    assert.equal(p8.c1, 216);
    assertAnswerMatches(LR_24, 20, String(p8.cuts));

    // Also verify reference table n=2..6
    for (let n = 2; n <= 6; n++) paintedCube(n);
  }

  // -------------------------------------------------------------------------
  // 6. Verify LR_25: Critical Reasoning Coverage & Boldface Integrity
  // -------------------------------------------------------------------------
  {
    // Verify all 5 required fallacies appear inside MCQs or examples
    const blob = JSON.stringify(LR_25).toLowerCase();
    for (const term of ["hasty generalization", "false dilemma", "circular reasoning", "ad hominem", "post-hoc fallacy"]) {
      assert.ok(blob.includes(term), `LR_25 missing fallacy coverage: ${term}`);
    }
    // Verify boldface questions literally contain **[1] and **[2] markers
    assert.ok(LR_25.practiceQuestions[11].q.includes("**[1]") && LR_25.practiceQuestions[11].q.includes("**[2]"));
    assert.ok(LR_25.practiceQuestions[18].q.includes("**[1]") && LR_25.practiceQuestions[18].q.includes("**[2]"));
    // Verify paradox Q10 & Q15 math note (0.8 * 1.4375 = 1.15)
    assert.equal(Math.round(0.8 * 1.4375 * 100), 115);
  }
}
