import assert from "node:assert/strict";

const ANS_IDX = { A: 0, B: 1, C: 2, D: 3 };

function gcd(a, b) {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

function lcm3(a, b, c) {
  return lcm(lcm(a, b), c);
}

function assertClose(actual, expected, msg, eps = 1e-6) {
  assert.ok(Math.abs(actual - expected) <= eps, `${msg}: expected ${expected}, got ${actual}`);
}

function assertMcqOption(pdf, qNum, expectedSubstring) {
  const q = pdf.practiceQuestions[qNum - 1];
  assert.ok(q, `${pdf.filename}: missing Q${qNum}`);
  const idx = ANS_IDX[q.ans];
  assert.ok(idx !== undefined, `${pdf.filename} Q${qNum}: invalid ans ${q.ans}`);
  const chosen = q.options[idx];
  assert.ok(
    chosen.includes(expectedSubstring),
    `${pdf.filename} Q${qNum}: option ${q.ans} ("${chosen}") does not match expected "${expectedSubstring}"`
  );
  // Ensure no duplicate options
  assert.equal(new Set(q.options.map((o) => o.trim().toLowerCase())).size, 4, `${pdf.filename} Q${qNum}: duplicate options`);
}

// =====================================================================
// MODULE 14: TIME AND WORK (22 MCQs)
// =====================================================================
const QA_14 = {
  filename: "QA_14_Time_and_Work.pdf",
  moduleTag: "MODULE 14",
  folderLabel: "14. Time & Work",
  title: "Time and Work",
  subtitle: "Master LCM work units, efficiency ratios, MDH/W scaling, alternate days, and work-based wages.",
  keyOutcomes: [
    "Replace clumsy fractions with clean integer units using the LCM total-work method.",
    "Link efficiency ratios, worker counts, hours per day, and task size via MDH/W.",
    "Handle people joining or leaving mid-job without getting lost in algebra.",
    "Solve alternate-day schedules cleanly by reserving the decisive final turn.",
    "Split total wages fairly by actual work completed, never by days spent alone.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Think of work as a fixed stack of bricks and rate as bricks laid per day.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "**Time and Work** asks a simple everyday question: if one person paints a wall in 12 days and another paints it in 18 days, how fast do they finish together? You never add 12 + 18 = 30 days because two helpers finish **faster**, not slower. Instead, you add their **daily speeds (rates)**.",
    },
    {
      type: "text",
      text: "Imagine every job as a fixed pile of identical bricks (**Total Work**). A worker's **Efficiency (Rate)** is simply how many bricks they lay in 1 day (or 1 hour). When total work stays fixed, faster workers take fewer days — so efficiency and time are **inversely proportional**.",
    },
    {
      type: "heading",
      text: "Fraction Method vs. LCM Total-Work Method",
      red: true,
    },
    {
      type: "table",
      headers: ["Feature", "Fraction Method", "LCM Unit Method (Preferred)"],
      rows: [
        ["Total Work", "Always assumed as 1", "LCM of all given day counts"],
        ["Daily Rate", "1/12 + 1/18 = 5/36", "36/12 = 3 units, 36/18 = 2 units"],
        ["Error Risk", "Easy to slip adding fractions", "Pure integers until final step"],
        ["Mid-job Splits", "Cumbersome remaining fractions", "Subtract integers directly"],
      ],
      colWidths: [24, 38, 38],
      fullWidth: false,
    },
    {
      type: "callout",
      title: "Analogy: Why Total Work = LCM Works",
      text: "Suppose A takes 12 days and B takes 18 days. Pretend the job is to assemble **36 toys** (LCM of 12 and 18). A builds **3 toys/day** and B builds **2 toys/day**. Together they build **5 toys/day**, so 36 toys take `36 / 5 = 7.2 days`. Choosing any multiple of 12 and 18 gives the exact same final answer — LCM simply picks the smallest clean integer.",
      redBorder: false,
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "Universal 4-Step LCM Workflow",
      note: "Use this exact sequence for pairs, trios, leaving mid-work, alternate days, and wage-splitting questions.",
      height: 68,
      steps: [
        { tag: "STEP 1", title: "Take LCM", sub: "Total Work (units)" },
        { tag: "STEP 2", title: "Divide by Days", sub: "1-day Rate per person" },
        { tag: "STEP 3", title: "Combine / Track", sub: "Add active rates each phase", highlight: true },
        { tag: "STEP 4", title: "Work / Rate", sub: "Final time or wage share" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Memorize the meaning behind each rule so you can rebuild it under exam pressure.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Core Identity",
          formula: "Work = Efficiency × Time   =>   Time = Work / Efficiency",
          why: "If you lay 4 bricks/day for 10 days, you lay 40 bricks. Every Time & Work question rearranges this one relation.",
        },
        {
          name: "Two-Worker Shortcut",
          formula: "T_together = (A × B) / (A + B)",
          why: "Combining 1/A + 1/B gives (A + B)/(A × B); flipping it returns the combined time. Works only for exactly 2 workers finishing the whole job.",
        },
        {
          name: "Chain Rule (MDH/W)",
          formula: "(M1 × D1 × H1) / W1 = (M2 × D2 × H2) / W2",
          why: "More men (M), more days (D), or more hours/day (H) produce proportionally more work (W), so worker-hours per unit of work stays constant.",
        },
        {
          name: "Efficiency-Time Inverse Ratio",
          formula: "If Eff(A) : Eff(B) = p : q, then Time(A) : Time(B) = q : p",
          why: "A worker who is twice as fast needs half the time to complete the exact same pile of work.",
        },
        {
          name: "Wages Split Rule",
          formula: "Share of A = (Work done by A / Total Work) × Total Wage",
          why: "Pay rewards output, not attendance. If everyone works for the exact same duration, work ratio equals efficiency ratio.",
        },
        {
          name: "Paired Totals Identity",
          formula: "A + B + C = [(A+B) + (B+C) + (C+A)] / 2",
          why: "Adding the three pair rates counts every worker twice, so divide the summed rate by 2 to recover the trio's true combined rate.",
        },
      ],
      fullWidth: false,
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Six recurring problem patterns and the exact mindset to solve each one cleanly.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Joining or Leaving Mid-Work",
      red: false,
    },
    {
      type: "bullets",
      items: [
        "**Leaves after X days:** Multiply the combined rate by X, subtract from Total Work, then divide remaining units by the staying worker's rate.",
        "**Leaves X days BEFORE completion (Phantom Work Trick):** Instead of introducing variable `t`, pretend the departing worker *never left* and add `X × their rate` to Total Work. Divide the boosted total by the **combined** rate — you get the exact total duration instantly.",
        "Always check whether the question asks for **remaining days** or **total days from the start**.",
      ],
    },
    {
      type: "heading",
      text: "Type B: Alternate Days (Final-Turn Handling)",
      red: false,
    },
    {
      type: "text",
      text: "When A and B work on alternate days (A on Day 1, B on Day 2, and so on), group one full round (`2 days`) as a **cycle**. Never just compute `Total Work / Cycle Work × 2` blindly — if the job ends on A's turn partway through a cycle, multiplying by 2 smears out the fraction incorrectly.",
    },
    {
      type: "bullets",
      items: [
        "Compute **whole cycles** whose work stays `<= Total Work` (strictly below if the remainder is smaller than a full cycle).",
        "Advance day by day on the leftover units, subtracting **Day 1 worker's rate** first, then **Day 2 worker's rate**.",
        "Only if a worker needs part of their day, express that final turn as `Leftover / That worker's 1-day rate`.",
      ],
    },
    {
      type: "heading",
      text: "Type C: Men, Women & Children Equivalence",
      red: false,
    },
    {
      type: "bullets",
      items: [
        "**OR statements** (`10 men OR 15 women take 24 days`): directly equate total capacity, `10m = 15w`, so `2m = 3w`. Convert the entire target team into one unit (say women) and apply `M1 × D1 = M2 × D2`.",
        "**AND statements** (`2m + 3w take 10 days; 3m + 2w take 8 days`): equate total work `(2m + 3w) × 10 = (3m + 2w) × 8`, solve the ratio `m : w`, substitute back to get Total Work, then divide by the asked team's rate.",
      ],
    },
    {
      type: "heading",
      text: "Type D: Wages & Contractor Workforce",
      red: false,
    },
    {
      type: "bullets",
      items: [
        "**Helper joins to finish faster:** Calculate `units done by A`, `units done by B`, and deduce `units done by C = Total - (A + B)`. Split rupees strictly by those units.",
        "**Contractor on-time check:** Split work into `done so far` and `remaining`. Compute `man-days per fraction` from actual progress, never from the initial schedule plan.",
      ],
    },
    {
      type: "diagram",
      kind: "numberLine",
      fullWidth: true,
      title: "Visualizing Alternate-Day Progress (Example: Total = 60 units, A = 5/day, B = 4/day)",
      note: "6 complete cycles (12 days) finish 54 units. Never divide 60/9 directly — trace Day 13 (A) and Day 14 (B) separately!",
      height: 82,
      ticks: [
        { label: "Start", topLabel: "0 u" },
        { label: "Day 2", topLabel: "9 u" },
        { label: "Day 6", topLabel: "27 u" },
        { label: "Day 12", topLabel: "54 u", highlight: true },
        { label: "Day 13", topLabel: "59 u", highlight: true },
        { label: "Day 13.25", topLabel: "60 u", highlight: true },
      ],
      jumps: [
        { from: 0, to: 3, label: "6 full cycles (+54 u)" },
        { from: 3, to: 4, label: "A: +5 u", highlight: true },
        { from: 4, to: 5, label: "B: 1/4 d", highlight: true },
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples moving from foundational pairs to alternate turns and MDH/W scaling.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "Basic Pair Together (LCM Method)",
          level: "Easy",
          q: "A finishes a job in 12 days and B finishes it in 18 days. How long will they take working together?",
          steps: [
            "1. Total Work = LCM(12, 18) = **36 units**.",
            "2. Daily rates: A = 36 / 12 = **3 u/day**; B = 36 / 18 = **2 u/day**.",
            "3. Combined rate = 3 + 2 = **5 u/day**.",
            "4. Time together = 36 / 5 = **7.2 days** (7 1/5 days).",
          ],
          ans: "7.2 days",
        },
        {
          title: "Finding a Partner's Alone Time",
          level: "Easy",
          q: "A and B together finish a task in 10 days. A alone takes 15 days. How long does B alone take?",
          steps: [
            "1. Total Work = LCM(10, 15) = **30 units**.",
            "2. Rates: (A + B) = 30 / 10 = **3 u/day**; A = 30 / 15 = **2 u/day**.",
            "3. B's rate = 3 - 2 = **1 u/day**.",
            "4. B alone = 30 / 1 = **30 days**.",
          ],
          ans: "30 days",
        },
        {
          title: "Leaving Mid-Work",
          level: "Medium",
          q: "A finishes a job in 15 days and B in 20 days. They work together for 4 days, then A leaves. How many more days does B need to finish?",
          steps: [
            "1. Total Work = LCM(15, 20) = **60 units**.",
            "2. Rates: A = 4 u/day, B = 3 u/day -> together = **7 u/day**.",
            "3. Work done in first 4 days = 4 × 7 = **28 units**.",
            "4. Remaining work = 60 - 28 = **32 units**.",
            "5. Extra days for B = 32 / 3 = **10 2/3 days**.",
          ],
          ans: "10 2/3 days",
        },
        {
          title: "Splitting Wages with a Helper",
          level: "Medium",
          q: "A does a job in 10 days and B in 15 days. With C's help they finish in 5 days for a total wage of Rs. 3,000. Find C's share.",
          steps: [
            "1. Total Work = LCM(10, 15, 5) = **30 units**.",
            "2. Rates: A = 3 u/day, B = 2 u/day, (A + B + C) = 6 u/day.",
            "3. C's rate = 6 - (3 + 2) = **1 u/day**.",
            "4. All three worked 5 days, so C's work fraction = 1 / 6.",
            "5. C's share = (1 / 6) × Rs. 3,000 = **Rs. 500**.",
          ],
          ans: "Rs. 500",
        },
        {
          title: "Alternate Days with Partial Final Turn",
          level: "Hard",
          q: "A finishes in 12 days and B in 15 days. Working on alternate days with A starting on Day 1, how many days to finish?",
          steps: [
            "1. Total Work = LCM(12, 15) = **60 units**. A = 5 u/day, B = 4 u/day.",
            "2. One 2-day cycle (A then B) = 5 + 4 = **9 units**.",
            "3. Full cycles: 6 cycles (12 days) complete 6 × 9 = **54 units**. Left = 6 units.",
            "4. Day 13: A does 5 units -> remaining = **1 unit**.",
            "5. Day 14: B needs 1 / 4 = **0.25 day**. Total = 13 + 0.25 = **13.25 days**.",
          ],
          ans: "13.25 days (13 1/4 days)",
        },
        {
          title: "Scaling Using MDH / W",
          level: "Hard",
          q: "12 workers build a 180 m wall in 15 days working 6 h/day. How many workers build a 300 m wall in 10 days working 9 h/day?",
          steps: [
            "1. Set up `(M1 × D1 × H1) / W1 = (M2 × D2 × H2) / W2`.",
            "2. `(12 × 15 × 6) / 180 = (M × 10 × 9) / 300`.",
            "3. LHS = 1080 / 180 = **6**. RHS = 90M / 300 = **0.3M**.",
            "4. M = 6 / 0.3 = **20 workers**.",
          ],
          ans: "20 workers",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Shave seconds off routine setups while steering clear of classic placement traps.",
      fullWidth: true,
    },
    {
      type: "callout",
      title: "Speed Shortcuts",
      items: [
        "**'More efficient by k%'** means multiply baseline rate: 50% more efficient = `1.5×` rate = ratio `3 : 2` (NOT `2 : 1`!).",
        "**Phantom Work Trick:** If X leaves `d` days before the end, add `d × rate(X)` to Total Work and divide by the full team rate.",
        "**Equal-time wages:** Skip computing days — split rupees straight in the ratio of `1 / Time` (same as efficiency ratio).",
        "**Check unit consistency in MDH/W:** Convert half-days or minutes to the same unit on both sides before cancelling.",
      ],
      fullWidth: false,
    },
    {
      type: "callout",
      title: "Common Mistakes to Avoid",
      redBorder: true,
      items: [
        "**Adding days directly:** Saying A (10 d) + B (10 d) = 20 d or averaging to 10 d. Combined time is ALWAYS less than the fastest worker's time.",
        "**Blindly scaling alternate cycles:** `60 / 9 × 2 = 13.33 days` is WRONG for A=5, B=4 because A does 5 on Day 13 and B finishes 1 in 1/4 day -> **13.25**!",
        "**Confusing 'remaining days' with 'total days':** Always re-read the final sentence of a leaving-mid-work question.",
        "**Splitting wages by days instead of work:** A faster worker doing more units in fewer days still earns more money.",
      ],
      fullWidth: false,
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "A can complete a project in 20 days and B can complete it in 30 days. Working together, how many days will they take?",
      options: ["10 days", "12 days", "15 days", "25 days"],
      ans: "B",
      sol: "Take LCM(20, 30) = 60 units. A's rate = 60/20 = 3 u/day and B's rate = 60/30 = 2 u/day. Combined rate = 5 u/day. Time = 60/5 = 12 days.",
    },
    {
      level: "Easy",
      q: "A and B together finish a task in 6 days, while A alone finishes it in 10 days. How many days would B alone take?",
      options: ["12 days", "14 days", "16 days", "15 days"],
      ans: "D",
      sol: "LCM(6, 10) = 30 units. (A + B) = 30/6 = 5 u/day; A = 30/10 = 3 u/day. B = 5 - 3 = 2 u/day. Time for B alone = 30/2 = 15 days.",
    },
    {
      level: "Easy",
      q: "A, B, and C individually finish a job in 10, 12, and 15 days. How long do they take working together?",
      options: ["4 days", "5 days", "3.5 days", "6 days"],
      ans: "A",
      sol: "LCM(10, 12, 15) = 60 units. Rates: A = 6, B = 5, C = 4 u/day. Combined rate = 6 + 5 + 4 = 15 u/day. Time = 60/15 = 4 days.",
    },
    {
      level: "Easy",
      q: "A is twice as efficient as B. Together they finish a job in 14 days. How many days would A alone take?",
      options: ["28 days", "18 days", "21 days", "42 days"],
      ans: "C",
      sol: "Efficiency ratio A : B = 2 : 1, so combined rate = 3 u/day. Total work = 3 × 14 = 42 units. Time for A alone = 42/2 = 21 days.",
    },
    {
      level: "Easy",
      q: "8 men can dig a trench in 15 days. Working at the same rate, how many days will 12 men take to dig the same trench?",
      options: ["8 days", "10 days", "12 days", "9 days"],
      ans: "B",
      sol: "Using M1 × D1 = M2 × D2: 8 × 15 = 12 × D2 => 120 = 12 × D2 => D2 = 10 days.",
    },
    {
      level: "Easy",
      q: "A completes 3/5 of a task in 12 days. At this constant rate, how many days does A need to complete the entire task?",
      options: ["18 days", "15 days", "24 days", "20 days"],
      ans: "D",
      sol: "Full task = 12 × (5/3) = 4 × 5 = 20 days. (Check: 1/5 takes 4 days, so 5/5 takes 20 days.)",
    },
    {
      level: "Easy",
      q: "A finishes a job in 8 days and B in 24 days. If they work together from start to finish, in what ratio should the wages be split (A : B)?",
      options: ["3 : 1", "1 : 3", "2 : 1", "4 : 1"],
      ans: "A",
      sol: "Since both work for the exact same duration, wages follow efficiency ratio = (1/8) : (1/24) = 3 : 1.",
    },
    {
      level: "Medium",
      q: "A finishes a job in 12 days and B in 18 days. They work together for 3 days, then A leaves. How many total days are spent from start to finish?",
      options: ["10.5 days", "12.5 days", "13.5 days", "14 days"],
      ans: "C",
      sol: "LCM(12, 18) = 36 units. A = 3, B = 2 u/day. In 3 days together: 3 × 5 = 15 units. Left = 21 units. B finishes remaining in 21/2 = 10.5 days. Total = 3 + 10.5 = 13.5 days.",
    },
    {
      level: "Medium",
      q: "A takes 12 days and B takes 24 days to paint a house. They start together, but B leaves 3 days before completion. Find total days taken.",
      options: ["8 days", "9 days", "10 days", "11 days"],
      ans: "B",
      sol: "LCM(12, 24) = 24 units. A = 2, B = 1 u/day. Phantom work trick: add B's missed 3 days (3 × 1 = 3 units) => 27 units. Divide by combined rate 3 => 27/3 = 9 days. Check: 6 days together (18 u) + 3 days A alone (6 u) = 24 u.",
    },
    {
      level: "Medium",
      q: "A is 50% more efficient than B. If B alone takes 30 days to finish a job, how many days will A alone take?",
      options: ["15 days", "18 days", "24 days", "20 days"],
      ans: "D",
      sol: "50% more efficient means A : B = 1.5 : 1 = 3 : 2. Time ratio is inverse = 2 : 3. Since 3 parts = 30 days, 1 part = 10 days, so A = 2 parts = 20 days.",
    },
    {
      level: "Medium",
      q: "A and B together finish a task in 12 days, B and C in 15 days, and C and A in 20 days. How long will A, B, and C take working together?",
      options: ["10 days", "8 days", "9 days", "12 days"],
      ans: "A",
      sol: "LCM(12, 15, 20) = 60 units. (A+B) = 5, (B+C) = 4, (C+A) = 3 u/day. Summing gives 2(A+B+C) = 12 => (A+B+C) = 6 u/day. Time = 60/6 = 10 days.",
    },
    {
      level: "Medium",
      q: "Using paired rates (A+B) = 12 days, (B+C) = 15 days, and (C+A) = 20 days, how many days does A alone need to finish the job?",
      options: ["20 days", "24 days", "30 days", "40 days"],
      ans: "C",
      sol: "From LCM = 60 units: (A+B+C) = 6 u/day and (B+C) = 4 u/day. So A's rate = 6 - 4 = 2 u/day. Time for A alone = 60/2 = 30 days.",
    },
    {
      level: "Medium",
      q: "15 carpenters build 200 chairs in 12 days working 8 h/day. How many chairs can 18 carpenters build in 10 days working 6 h/day?",
      options: ["150 chairs", "160 chairs", "180 chairs", "140 chairs"],
      ans: "A",
      sol: "By MDH/W: (15 × 12 × 8) / 200 = (18 × 10 × 6) / W2 => 1440/200 = 1080/W2 => 7.2 = 1080/W2 => W2 = 1080/7.2 = 150 chairs.",
    },
    {
      level: "Medium",
      q: "A finishes a work in 12 days and B in 18 days. With C's help they complete it in 6 days and earn Rs. 4,200 total. What is A's share?",
      options: ["Rs. 1,400", "Rs. 2,100", "Rs. 1,800", "Rs. 2,400"],
      ans: "B",
      sol: "LCM(12, 18, 6) = 36 units. A = 3, B = 2, (A+B+C) = 6 u/day => C = 1 u/day. All work for 6 days, so A completes 3/6 = 1/2 of the work. A's share = 1/2 × Rs. 4,200 = Rs. 2,100.",
    },
    {
      level: "Medium",
      q: "The work done by A in 3 days equals the work done by B in 4 days. If B alone takes 28 days, how many days do they take together?",
      options: ["10 days", "14 days", "16 days", "12 days"],
      ans: "D",
      sol: "3 × Eff(A) = 4 × Eff(B) => Eff(A) : Eff(B) = 4 : 3. Total work = 3 × 28 = 84 units. Combined rate = 4 + 3 = 7 u/day. Time = 84/7 = 12 days.",
    },
    {
      level: "Hard",
      q: "A can finish a task in 9 days and B in 12 days. They work on alternate days starting with A on Day 1. In how many days is the work finished?",
      options: ["10 days", "10 1/2 days", "10 1/4 days", "10 1/3 days"],
      ans: "C",
      sol: "LCM(9, 12) = 36 units. A = 4 u/day, B = 3 u/day. One 2-day cycle = 7 units. 5 cycles (10 days) finish 35 units. Remaining = 1 unit. On Day 11, A needs 1/4 day. Total = 10 1/4 days.",
    },
    {
      level: "Hard",
      q: "A, B, and C finish a work in 20, 15, and 12 days respectively. A works every day, assisted by B on odd days and C on even days. Total days needed?",
      options: ["8 days", "7 days", "9 days", "7.5 days"],
      ans: "A",
      sol: "LCM(20, 15, 12) = 60 units. A = 3, B = 4, C = 5 u/day. Day 1 (A+B) = 7 units; Day 2 (A+C) = 8 units. Each 2-day cycle = 15 units. Total cycles = 60/15 = 4 cycles = 8 days.",
    },
    {
      level: "Hard",
      q: "2 men and 3 women finish a job in 10 days, while 3 men and 2 women finish it in 8 days. How many days will 2 men and 1 woman take?",
      options: ["10 days", "12.5 days", "14 days", "11.5 days"],
      ans: "B",
      sol: "Equate total work: 10(2m + 3w) = 8(3m + 2w) => 20m + 30w = 24m + 16w => 4m = 14w => 2m = 7w. Total work = (7w + 3w) × 10 = 100w. Team (2m + 1w) = 8w. Time = 100/8 = 12.5 days.",
    },
    {
      level: "Hard",
      q: "10 men or 15 women can finish a project in 24 days. In how many days can 8 men and 12 women finish the same project?",
      options: ["12 days", "18 days", "16 days", "15 days"],
      ans: "D",
      sol: "Since 10m = 15w, we get 2m = 3w, so 8m = 12w. Therefore 8m + 12w = 24w. Total work = 15w × 24 days. Time = (15 × 24) / 24 = 15 days.",
    },
    {
      level: "Hard",
      q: "A takes 6 days less than B to finish a job. Working together they finish it in 4 days. How many days does B alone take?",
      options: ["10 days", "15 days", "12 days", "14 days"],
      ans: "C",
      sol: "Let B = b days, A = b - 6 days. 1/(b - 6) + 1/b = 1/4 => 4(2b - 6) = b^2 - 6b => b^2 - 14b + 24 = 0 => (b - 12)(b - 2) = 0. Since b > 6, B = 12 days (A = 6; check 1/6 + 1/12 = 1/4).",
    },
    {
      level: "Hard",
      q: "A contractor employs 30 workers to finish a road in 40 days. After 25 days, only half of the road is done. How many extra workers must join to finish on time?",
      options: ["20 workers", "15 workers", "25 workers", "30 workers"],
      ans: "A",
      sol: "Half the work required 30 × 25 = 750 worker-days. So the remaining half also needs 750 worker-days. Remaining time = 40 - 25 = 15 days. Workers needed = 750/15 = 50. Extra workers = 50 - 30 = 20.",
    },
    {
      level: "Hard",
      q: "A, B, and C can finish a job in 10, 15, and 30 days. A works 2 days alone, then B works 3 days alone, then all three finish the rest together. If total pay is Rs. 3,600, find B's share.",
      options: ["Rs. 1,200", "Rs. 1,800", "Rs. 1,080", "Rs. 1,440"],
      ans: "D",
      sol: "LCM(10, 15, 30) = 30 units. A = 3, B = 2, C = 1 u/day. Phase 1 (A, 2 d) = 6 u. Phase 2 (B, 3 d) = 6 u. Left = 18 u. Phase 3 (A+B+C = 6 u/day) = 3 days. B's total work = 6 + 3×2 = 12 u. B's share = (12/30) × Rs. 3,600 = Rs. 1,440.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      headers: ["Situation", "Formula / Action", "Quick Trap Check"],
      rows: [
        ["Standard pair / trio", "Total = LCM(days); Time = Total / Sum of rates", "Never add or average days"],
        ["Leaves d days BEFORE end", "Add d × rate to Total, divide by full team", "Confirm total vs extra days"],
        ["Alternate days", "Whole cycles first, then trace remaining turns", "Don't divide Total/Cycle blindly"],
        ["Scaling teams/size", "(M1×D1×H1)/W1 = (M2×D2×H2)/W2", "Work W goes in denominator"],
        ["Wages distribution", "Pay ratio = Total units completed by each", "Not time spent alone"],
      ],
      colWidths: [28, 42, 30],
      fullWidth: true,
    },
    {
      type: "callout",
      title: "10-Second Pre-Test Mental Check",
      text: "Verify your answer against common sense: a team's combined time MUST be strictly less than the fastest individual's time; adding workers cuts days; splitting wages must always sum back to the exact rupee total.",
      fullWidth: true,
      redBorder: true,
    },
  ],
};

// =====================================================================
// MODULE 15: PIPES AND CISTERNS (20 MCQs)
// =====================================================================
const QA_15 = {
  filename: "QA_15_Pipes_and_Cisterns.pdf",
  moduleTag: "MODULE 15",
  folderLabel: "15. Pipes & Cisterns",
  title: "Pipes and Cisterns",
  subtitle: "Treat inlets as positive rates and leaks as negative rates to solve every tank puzzle effortlessly.",
  keyOutcomes: [
    "Apply the exact LCM work-unit method to tanks by assigning signed (+ / -) pipe rates.",
    "Distinguish net filling vs net emptying when outlets run alongside inlets.",
    "Calculate leak-emptying times and tank capacities in liters from extra fill hours.",
    "Avoid the famous alternate-opening trap where the tank tops out before the outlet runs.",
    "Solve partial-fill, broken-tap, mid-height leak, and pipe-diameter scaling questions.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Pipes and Cisterns is simply Time & Work — except some pipes undo the work.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "Every **Pipes and Cisterns** problem uses the same machinery as Time and Work. The tank capacity is **Total Work** (measured in abstract units via LCM), an **inlet pipe** adds units (**positive rate `+`**), and an **outlet pipe or leak** removes units (**negative rate `-`**).",
    },
    {
      type: "text",
      text: "Imagine filling a bucket while a small hole drains it at the bottom. If the tap pours **+5 L/min** and the hole leaks **-2 L/min**, the water level still rises at **+3 L/min** (net filling). If the hole drains **-7 L/min**, the bucket actually drops at **-2 L/min** (net emptying).",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "Signed-Rate Tank Model",
      note: "Always write + for filling inlets and - for emptying outlets/leaks before combining rates.",
      height: 68,
      steps: [
        { tag: "INLET (+)", title: "Adds Water", sub: "+Capacity / fill time" },
        { tag: "OUTLET (-)", title: "Removes Water", sub: "-Capacity / empty time" },
        { tag: "NET RATE", title: "Sum of Rates", sub: ">0 fills  |  <0 empties", highlight: true },
        { tag: "TIME", title: "Water / |Net|", sub: "Check current level first!" },
      ],
    },
    {
      type: "heading",
      text: "Understanding Leak vs. Outlet",
      red: true,
    },
    {
      type: "bullets",
      items: [
        "If an inlet alone fills in **A** hours, and *with a leak* fills in **B** hours (`B > A`), the difference in rates **is the leak's rate**: `Inlet - (Inlet - Leak) = Leak`.",
        "If a tank is **already partially full** (say 2/5 full) and net rate is negative, time to empty uses only the **water currently inside** (`2/5` of capacity), NOT the empty space above it.",
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Keep signs strict and reserve the final fill surge on alternate-opening questions.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Net Rate (Inlet + Outlet)",
          formula: "Net = (+1/A) + (-1/B) = (B - A) / (A × B)",
          why: "If B > A (fills faster than it drains), Net > 0 and tank fills in AB/(B - A). If B < A, Net < 0 and a full tank empties in AB/(A - B).",
        },
        {
          name: "Leak Rate from Extra Time",
          formula: "T_leak = (T_inlet × T_with_leak) / (T_with_leak - T_inlet)",
          why: "Subtracting the slower net rate `1/T_with_leak` from the pure inlet rate `1/T_inlet` isolates the leak's exact emptying rate.",
        },
        {
          name: "Cross-Section Flow Scaling",
          formula: "Flow Rate proportional to Area = pi × r^2  (i.e., d^2)",
          why: "Assuming equal water speed, doubling a pipe's diameter quadruples (2^2 = 4) the water it delivers per minute.",
        },
        {
          name: "Tank Capacity from Flow Rate",
          formula: "Capacity (L) = (Inlet fill time in min) × (Flow in L/min)",
          why: "First find how long the inlet *alone* takes to fill the empty tank using LCM, convert hours to minutes, then multiply by its liter/min rate.",
        },
        {
          name: "Alternate Opening Reserve Rule",
          formula: "Reserve = Sum of consecutive filling turns before outlet",
          why: "A tank stops the instant it hits 100% capacity. Do not force an outlet turn after the tank is already full!",
        },
        {
          name: "Two-Stage Emptying / Filling",
          formula: "Time = (Delta Units in Stage 1) / Rate1 + (Delta Units in Stage 2) / Rate2",
          why: "A leak halfway up the wall drains zero water until the surface rises above half height, so always split at the leak level.",
        },
      ],
      fullWidth: false,
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Master the four traps examiners test most heavily in Pipes & Cisterns.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "The Famous Alternate-Opening Trap",
      red: true,
    },
    {
      type: "text",
      text: "Suppose Inlet A fills **+3 u/h** and Outlet B empties **-2 u/h** into a **12-unit** tank, running alternately with A first. The 2-hour cycle gains `+1 u`. A rushed student writes `12 cycles × 2 h = 24 hours` — **completely wrong!** Why? Because at the end of hour 18 (9 cycles), the tank already holds **9 units**. On hour 19, A pours in **+3 units** and hits `9 + 3 = 12 units` — **FULL!** The cycle ends right there at **19 hours**; B never opens to undo it.",
    },
    {
      type: "diagram",
      kind: "numberLine",
      fullWidth: true,
      title: "Alternate-Opening Reserve Trick (Tank = 12 u, A = +3/h, B = -2/h)",
      note: "Always subtract the inlet peak (+3 u) first: fill safely to 9 u via full cycles, then watch A top out the tank at Hour 19!",
      height: 82,
      ticks: [
        { label: "0 h", topLabel: "0 u" },
        { label: "2 h", topLabel: "1 u" },
        { label: "10 h", topLabel: "5 u" },
        { label: "18 h", topLabel: "9 u", highlight: true },
        { label: "19 h (STOP!)", topLabel: "12 u", highlight: true },
        { label: "24 h (Trap)", topLabel: "Wrong!" },
      ],
      jumps: [
        { from: 0, to: 3, label: "9 cycles (+9 u)" },
        { from: 3, to: 4, label: "A: +3 u FULL!", highlight: true },
      ],
    },
    {
      type: "heading",
      text: "Other High-Frequency Question Patterns",
      red: false,
    },
    {
      type: "bullets",
      items: [
        "**Closing one pipe mid-way:** Compute units filled while both ran, subtract from LCM capacity, divide remainder by the pipe left open.",
        "**Closing B so tank fills in exactly T minutes:** Calculate how much A fills in the full T minutes (`T × rate_A`). B only needs to contribute the leftover `Capacity - A's work`, so `B_duration = Leftover / rate_B`.",
        "**Mid-height leak:** Treat the tank as two stacked boxes. Bottom box fills at pure inlet rate; top box fills at `(inlet - leak)` net rate.",
        "**Capacity in liters:** Whenever an inlet's rate is given in `L/min` alongside emptying times in `hours`, isolate the inlet's pure fill time first, then convert hours to minutes (`× 60`).",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six complete solutions spanning signed rates, leak diagnostics, alternate traps, and capacity.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "One Inlet & One Outlet",
          level: "Easy",
          q: "Pipe A fills a tank in 10 hours and Pipe B empties a full tank in 15 hours. Opened together, how long to fill an empty tank?",
          steps: [
            "1. Capacity = LCM(10, 15) = **30 units**.",
            "2. Rates: A = **+3 u/h**, B = **-2 u/h**.",
            "3. Net rate = 3 - 2 = **+1 u/h**.",
            "4. Time to fill = 30 / 1 = **30 hours**.",
          ],
          ans: "30 hours",
        },
        {
          title: "Two Inlets (Hours & Seconds Conversion)",
          level: "Easy",
          q: "Pipe A fills a cistern in 12 minutes and Pipe B in 18 minutes. Opened together, find the exact fill time.",
          steps: [
            "1. Capacity = LCM(12, 18) = **36 units**.",
            "2. Rates: A = +3 u/min, B = +2 u/min -> Net = **+5 u/min**.",
            "3. Time = 36 / 5 = **7.2 minutes**.",
            "4. 0.2 min × 60 = 12 seconds -> **7 min 12 sec**.",
          ],
          ans: "7 min 12 sec (7.2 min)",
        },
        {
          title: "Leak-Induced Extra Time",
          level: "Medium",
          q: "A tap fills an empty tank in 6 hours, but because of a leak at the bottom it takes 8 hours. How long will the leak take to empty a full tank?",
          steps: [
            "1. Capacity = LCM(6, 8) = **24 units**.",
            "2. Tap alone = **+4 u/h**; Tap + Leak = **+3 u/h**.",
            "3. Leak rate = 3 - 4 = **-1 u/h**.",
            "4. Time to empty 24 units = 24 / 1 = **24 hours**.",
          ],
          ans: "24 hours",
        },
        {
          title: "Closing the Outlet Mid-Way",
          level: "Medium",
          q: "Inlets A and B fill in 15 h and 20 h; outlet C empties in 30 h. All three open for 5 h, then C is closed. Find total time to fill.",
          steps: [
            "1. Capacity = LCM(15, 20, 30) = **60 units**.",
            "2. Rates: A = +4, B = +3, C = -2 -> all three = **+5 u/h**.",
            "3. First 5 h: 5 × 5 = **25 units**. Left = 35 units.",
            "4. After C closes: A + B = 4 + 3 = **+7 u/h** -> 35 / 7 = **5 more h**.",
            "5. Total time = 5 + 5 = **10 hours**.",
          ],
          ans: "10 hours",
        },
        {
          title: "Alternate Opening (Avoiding the Trap)",
          level: "Hard",
          q: "Inlet A fills in 4 h and outlet B empties in 6 h. They open alternately for 1 h each, starting with A. When is the tank full?",
          steps: [
            "1. Capacity = LCM(4, 6) = **12 units**. A = +3 u/h, B = -2 u/h.",
            "2. Reserve A's final fill surge: 12 - 3 = **9 units** target.",
            "3. Net gain per 2-h cycle = +3 - 2 = **+1 unit**.",
            "4. 9 cycles = **18 hours** -> tank reaches **9 units**.",
            "5. Hour 19: A adds +3 units -> **12 units (FULL!)**. Stop immediately.",
          ],
          ans: "19 hours",
        },
        {
          title: "Finding Capacity in Liters",
          level: "Hard",
          q: "A leak empties a full tank in 12 h. An inlet pouring 4 L/min is turned on, and now the full tank empties in 18 h. Find tank capacity.",
          steps: [
            "1. Capacity = LCM(12, 18) = **36 units**.",
            "2. Leak = **-3 u/h**; (Inlet - Leak) = **-2 u/h**.",
            "3. Inlet rate = -2 - (-3) = **+1 u/h** -> alone fills in **36 hours**.",
            "4. 36 hours = 36 × 60 = **2,160 minutes**.",
            "5. Capacity = 2,160 × 4 L = **8,640 liters**.",
          ],
          ans: "8,640 liters",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Quick sanity rules so negative signs never trip you up.",
      fullWidth: true,
    },
    {
      type: "callout",
      title: "Speed Shortcuts",
      items: [
        "**Decimal minutes to seconds:** `0.2 min = 12 s`, `0.25 min = 15 s`, `0.4 min = 24 s`, `0.6 min = 36 s`, `0.75 min = 45 s`.",
        "**For diameter comparisons:** Never waste time multiplying by `pi` or dividing by 2 — `(d1 / d2)^2` gives the exact flow-rate ratio!",
        "**Target-time shutoff:** When asked when to close B for total time T, calculate A's output across ALL T minutes first, then divide leftover by B.",
      ],
      fullWidth: false,
    },
    {
      type: "callout",
      title: "Common Mistakes to Avoid",
      redBorder: true,
      items: [
        "**Forgetting the minus sign:** Adding outlet rate instead of subtracting produces impossibly fast fill times.",
        "**Mixing hours and minutes:** Always multiply hours by `60` before multiplying by a `L/min` inlet flow rate.",
        "**Running outlet after 100% full:** On alternate turns, once the tank reaches LCM capacity, the clock stops immediately.",
        "**Ignoring existing water level:** If a tank starts 2/5 full and drains out, only `2/5` of the tank empties — NOT `3/5`.",
      ],
      fullWidth: false,
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Pipe A fills a tank in 20 hours and Pipe B fills it in 30 hours. If both are opened together, how long will it take to fill the tank?",
      options: ["12 hours", "10 hours", "15 hours", "25 hours"],
      ans: "A",
      sol: "LCM(20, 30) = 60 units. A = +3 u/h, B = +2 u/h. Net rate = +5 u/h. Time = 60/5 = 12 hours.",
    },
    {
      level: "Easy",
      q: "An inlet fills a cistern in 12 hours, while an outlet empties a full cistern in 24 hours. Opened together, when does an empty cistern fill?",
      options: ["16 hours", "18 hours", "24 hours", "36 hours"],
      ans: "C",
      sol: "LCM(12, 24) = 24 units. Inlet = +2 u/h, Outlet = -1 u/h. Net rate = +1 u/h. Time = 24/1 = 24 hours.",
    },
    {
      level: "Easy",
      q: "Pipes A and B fill a tank in 15 min and 20 min respectively, while drain C empties it in 10 min. All three open together. Find fill time.",
      options: ["45 min", "60 min", "50 min", "30 min"],
      ans: "B",
      sol: "LCM(15, 20, 10) = 60 units. A = +4, B = +3, C = -6 u/min. Net = 4 + 3 - 6 = +1 u/min. Time = 60/1 = 60 minutes.",
    },
    {
      level: "Easy",
      q: "A tap can fill an entire tank in 18 minutes. What fraction of the tank does it fill in 6 minutes?",
      options: ["1/2", "2/3", "1/4", "1/3"],
      ans: "D",
      sol: "Fraction filled = 6 / 18 = 1/3 of the tank.",
    },
    {
      level: "Easy",
      q: "A pipe fills 2/3 of a water drum in 10 minutes. How many more minutes are needed to fill the remaining part?",
      options: ["5 min", "6 min", "4 min", "7.5 min"],
      ans: "A",
      sol: "If 2 parts take 10 min, 1 part takes 5 min. Remaining fraction = 1 - 2/3 = 1/3, which takes 5 minutes.",
    },
    {
      level: "Easy",
      q: "An inlet fills a tank in 8 hours, but due to a leak it takes 12 hours. In how many hours will the leak empty a full tank?",
      options: ["16 hours", "20 hours", "24 hours", "18 hours"],
      ans: "C",
      sol: "LCM(8, 12) = 24 units. Inlet = +3 u/h; (Inlet - Leak) = +2 u/h. Leak = -1 u/h. Time to empty = 24/1 = 24 hours.",
    },
    {
      level: "Medium",
      q: "Pipes A and B fill in 12 h and 16 h, and outlet C empties in 24 h. If all three are opened together, how long to fill the empty tank?",
      options: ["8 h 24 min", "9 h 36 min", "10 h 12 min", "9 h 12 min"],
      ans: "B",
      sol: "LCM(12, 16, 24) = 48 units. A = +4, B = +3, C = -2 -> Net = +5 u/h. Time = 48/5 = 9.6 h = 9 h + (0.6 × 60) min = 9 h 36 min.",
    },
    {
      level: "Medium",
      q: "Pipes A and B fill a cistern in 15 min and 20 min. Both are opened, and after 4 min A is closed. How many more minutes does B need?",
      options: ["9 min 20 sec", "11 min 15 sec", "10 min 20 sec", "10 min 40 sec"],
      ans: "D",
      sol: "LCM(15, 20) = 60 units. A = +4, B = +3 u/min. In 4 min: 4 × 7 = 28 u. Remaining = 32 u. B needs 32/3 = 10 2/3 min = 10 min 40 sec.",
    },
    {
      level: "Medium",
      q: "Pipe A fills 3/4 of a tank in 18 minutes. Pipe B fills twice as fast as Pipe A. Opened together, how long to fill the empty tank?",
      options: ["8 min", "9 min", "6 min", "10 min"],
      ans: "A",
      sol: "A fills full tank in 18 × (4/3) = 24 min. B is twice as fast, so B fills in 12 min. LCM(24, 12) = 24 u. A = +1, B = +2 -> Net = +3 u/min. Time = 24/3 = 8 min.",
    },
    {
      level: "Medium",
      q: "A fills a tank in 10 h, B fills in 12 h, and an outlet empties half the tank in 10 h. Opened together, find fill time.",
      options: ["6.5 hours", "8 hours", "7.5 hours", "9 hours"],
      ans: "C",
      sol: "Outlet empties full tank in 20 h. LCM(10, 12, 20) = 60 u. A = +6, B = +5, Outlet = -3 -> Net = +8 u/h. Time = 60/8 = 7.5 hours.",
    },
    {
      level: "Medium",
      q: "A leak empties a full tank in 8 hours. An inlet delivers 6 liters/min. When full, the inlet is opened and the tank empties in 12 hours. Find capacity.",
      options: ["6,480 L", "8,640 L", "7,200 L", "9,600 L"],
      ans: "B",
      sol: "LCM(8, 12) = 24 u. Leak = -3 u/h; (Inlet - Leak) = -2 u/h => Inlet = +1 u/h (fills alone in 24 h). 24 h = 1,440 min. Capacity = 1,440 × 6 = 8,640 L.",
    },
    {
      level: "Medium",
      q: "A tank is already 2/5 full. Inlet A can fill an empty tank in 10 min, while outlet B can empty a full tank in 6 min. If both are opened, how long to empty it?",
      options: ["8 min", "5 min", "4 min", "6 min"],
      ans: "D",
      sol: "LCM(10, 6) = 30 u. A = +3, B = -5 -> Net = -2 u/min (empties). Water currently inside = (2/5) × 30 = 12 u. Time to empty = 12/2 = 6 minutes.",
    },
    {
      level: "Medium",
      q: "3 identical taps fill a tank in 15 minutes. After 3 minutes, 1 tap breaks. What is the total time taken to fill the tank?",
      options: ["21 min", "18 min", "20 min", "22.5 min"],
      ans: "A",
      sol: "Assume 1 tap = +1 u/min. Capacity = 3 × 15 = 45 u. First 3 min: 3 × 3 = 9 u. Left = 36 u. Remaining 2 taps take 36/2 = 18 min. Total = 3 + 18 = 21 min.",
    },
    {
      level: "Medium",
      q: "Pipes A and B fill in 20 h and 30 h, and leak C empties in 60 h. A and B run with C open for 6 h, then C is sealed. Total time to fill?",
      options: ["12 h", "12 h 36 min", "13 h 12 min", "14 h"],
      ans: "C",
      sol: "LCM(20, 30, 60) = 60 u. A = +3, B = +2, C = -1 -> first 6 h net = +4 u/h => 24 u filled. Left = 36 u. A + B = +5 u/h => 36/5 = 7.2 h. Total = 6 + 7.2 = 13.2 h = 13 h 12 min.",
    },
    {
      level: "Hard",
      q: "Inlet A fills a tank in 6 hours and outlet B empties it in 12 hours. Opened alternately for 1 hour each starting with A, when is the tank filled?",
      options: ["24 hours", "21 hours", "22 hours", "20 hours"],
      ans: "B",
      sol: "LCM(6, 12) = 12 u. A = +2 u/h, B = -1 u/h. Reserve A's peak (+2 u) -> target 10 u. Cycle (2 h) = +1 u. After 10 cycles (20 h) tank has 10 u. Hour 21: A adds +2 -> 12 u (FULL!).",
    },
    {
      level: "Hard",
      q: "A fills in 12 min, B fills in 15 min, and drain C empties in 10 min. They open 1 minute each in order A, B, C repeatedly. When is the tank full?",
      options: ["60 min", "55 min", "51 min", "53 min"],
      ans: "D",
      sol: "LCM(12, 15, 10) = 60 u. A = +5, B = +4, C = -6. Cycle (3 min) = +3 u. Reserve A+B peak (+9 u) -> target 51 u. 17 cycles (51 min) = 51 u. Min 52: A (+5) -> 56 u. Min 53: B (+4) -> 60 u (FULL!).",
    },
    {
      level: "Hard",
      q: "Pipe A fills an empty tank in 12 hours. A hole halfway up the tank wall empties water at half of A's filling rate once water rises above half height. Total fill time?",
      options: ["18 hours", "16 hours", "20 hours", "24 hours"],
      ans: "A",
      sol: "Bottom half (no leak): 12/2 = 6 hours. Top half: net rate = A - 0.5A = 0.5A (half speed), so top half takes 2 × 6 = 12 hours. Total = 6 + 12 = 18 hours.",
    },
    {
      level: "Hard",
      q: "Pipes A and B fill a cistern in 18 min and 24 min. Both are opened together. After how many minutes must B be turned off so the cistern fills in exactly 12 min?",
      options: ["6 min", "7 min", "8 min", "9 min"],
      ans: "C",
      sol: "LCM(18, 24) = 72 u. A = +4 u/min, B = +3 u/min. A runs all 12 min -> 48 u. B must supply 72 - 48 = 24 u -> 24/3 = 8 minutes.",
    },
    {
      level: "Hard",
      q: "Pipe A takes 5 hours longer than Pipe B to fill a tank. Together they fill it in 6 hours. How many hours does Pipe B alone take?",
      options: ["12 hours", "10 hours", "8 hours", "15 hours"],
      ans: "B",
      sol: "Let B = b, A = b + 5. 1/b + 1/(b + 5) = 1/6 => 6(2b + 5) = b^2 + 5b => b^2 - 7b - 30 = 0 => (b - 10)(b + 3) = 0 => b = 10 hours (A = 15 h; check 1/10 + 1/15 = 1/6).",
    },
    {
      level: "Hard",
      q: "Two pipes have diameters 2 cm and 4 cm. Water speed is the same in both, so flow rate is proportional to cross-sectional area (d^2). If the smaller pipe fills in 40 min, how long together?",
      options: ["10 min", "12 min", "6 min", "8 min"],
      ans: "D",
      sol: "Rate ratio = 2^2 : 4^2 = 4 : 16 = 1 : 4. Smaller pipe = 1 u/min -> capacity = 40 u. Combined rate = 1 + 4 = 5 u/min. Time = 40/5 = 8 minutes.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      headers: ["Concept", "Core Rule", "Trap to Remember"],
      rows: [
        ["Inlet vs Outlet", "Inlet +, Outlet/Leak -, Net = sum", "Always check sign before dividing"],
        ["Leak time from delay", "Leak = (T_in × T_both) / (T_both - T_in)", "Leak empties FULL tank from 100%"],
        ["Alternate open/drain", "Reserve peak fill before first drain turn", "Stop the instant tank hits capacity"],
        ["Partial tank level", "Use current water level (not full cap)", "Check filling vs emptying direction"],
        ["Diameter scaling", "Rate ratio = (d1 / d2)^2", "Doubling diameter gives 4× flow"],
      ],
      colWidths: [28, 40, 32],
      fullWidth: true,
    },
    {
      type: "callout",
      title: "Quick Verification Habit",
      text: "Check `inlet rate > outlet rate` whenever a problem claims an empty tank fills. On capacity questions, double-check that you multiplied `L/min` by **minutes**, not hours.",
      fullWidth: true,
      redBorder: false,
    },
  ],
};

// =====================================================================
// MODULE 16: TIME, SPEED AND DISTANCE (22 MCQs)
// =====================================================================
const QA_16 = {
  filename: "QA_16_Time_Speed_and_Distance.pdf",
  moduleTag: "MODULE 16",
  folderLabel: "16. Speed & Distance",
  title: "Time, Speed and Distance",
  subtitle: "From 5/18 conversions and harmonic average speed to relative motion, races, and circular tracks.",
  keyOutcomes: [
    "Convert km/h <-> m/s instantaneously using 5/18 and 18/5 and know why it works.",
    "Use inverse speed-time ratios for fixed distances and solve early/late arrival puzzles.",
    "Never confuse arithmetic mean with harmonic mean 2xy/(x+y) for equal-distance trips.",
    "Apply relative speed (sum vs difference) for chase, meeting, and circular track problems.",
    "Solve linear race head-starts and the post-crossing speed-ratio shortcut.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "One triangle connects every motion question: Distance = Speed × Time.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "**Speed** measures how much ground you cover per unit of time. If a scooter moves at `40 km/h` for `3 hours`, it travels `40 × 3 = 120 km`. Almost every mistake in this chapter happens not from hard algebra, but from **mixing units** (like km/h paired with seconds or minutes) or averaging speeds wrongly.",
    },
    {
      type: "heading",
      text: "Why 5/18 and 18/5 Work",
      red: true,
    },
    {
      type: "text",
      text: "One kilometer equals **1,000 meters**, and one hour equals **3,600 seconds**. Therefore, `1 km/h = 1000 m / 3600 s`. Divide top and bottom by `200`, and you get **`5 / 18 m/s`**! Multiply by `5/18` when shrinking to **m/s** (smaller number, smaller numerator 5), and multiply by `18/5` when growing to **km/h** (larger number, larger numerator 18).",
    },
    {
      type: "table",
      headers: ["km/h", "18", "36", "54", "72", "90", "108"],
      rows: [["m/s", "5", "10", "15", "20", "25", "30"]],
      colWidths: [16, 14, 14, 14, 14, 14, 14],
      fullWidth: false,
    },
    {
      type: "diagram",
      kind: "numberLine",
      fullWidth: true,
      title: "Relative Speed Intuition: Opposite vs Same Direction",
      note: "Opposite movers shrink the gap by (S1 + S2) every second. Same-direction chasers shrink the gap by |S1 - S2| every second.",
      height: 82,
      ticks: [
        { label: "0 m", topLabel: "A (8 m/s)", highlight: true },
        { label: "200 m", topLabel: "After 10 s" },
        { label: "400 m", topLabel: "Meet (25 s)" },
        { label: "500 m", topLabel: "B (12 m/s)", highlight: true },
      ],
      jumps: [
        { from: 0, to: 2, label: "A -> (+8 m/s)", highlight: true },
        { from: 2, to: 3, label: "<- B (12 m/s)", highlight: false },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Learn the exact condition that unlocks each shortcut.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Core Motion & Unit Conversion",
          formula: "D = S × T   |   km/h × (5/18) = m/s   |   m/s × (18/5) = km/h",
          why: "1,000 m / 3,600 s simplifies to 5/18. Quick check: 72 km/h -> 20 m/s (smaller number).",
        },
        {
          name: "Average Speed (General vs Equal Distance)",
          formula: "Avg = Total D / Total T   |   Equal D: 2xy / (x + y)",
          why: "You spend MORE time at the slower speed, dragging the average down below (x+y)/2! For 3 equal stretches: 3xyz / (xy + yz + zx).",
        },
        {
          name: "Early / Late Arrival Distance",
          formula: "D = [(S1 × S2) / |S1 - S2|] × (delta_T in hours)",
          why: "If one trip is late and the other early, add their offsets to get delta_T. If both are late (or both early), subtract them.",
        },
        {
          name: "Relative Speed",
          formula: "Opposite: S1 + S2   |   Same direction: |S1 - S2|",
          why: "Closing speed determines how fast the initial gap collapses to zero: Meeting Time = Initial Gap / Relative Speed.",
        },
        {
          name: "Circular Track (Length L)",
          formula: "First meet: L / S_rel   |   At start: LCM(L/S1, L/S2, ...)",
          why: "First meeting happens when the gap changes by 1 full lap. All return to start together only after whole lap multiples.",
        },
        {
          name: "After-Crossing Speed Theorem",
          formula: "S_A / S_B = sqrt(T_B / T_A)",
          why: "When two vehicles cross and take T_A and T_B more hours to finish, their distances swap — producing the square-root ratio.",
        },
      ],
      fullWidth: false,
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Five high-yield patterns tested across aptitude exams.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Constant Distance = Inverse Speed-Time Ratio",
      red: false,
    },
    {
      type: "text",
      text: "If distance stays identical and your speed drops to **`3/4`** of normal, your travel time rises to **`4/3`** of normal. The extra time is `4/3 - 1 = 1/3` of your usual time. So if `3/4` speed makes you **20 min late**, `1` part = 20 min, and usual time (`3` parts) = **60 minutes** — zero equations required!",
    },
    {
      type: "heading",
      text: "Stoppage Speed, Distinct Meetings & Linear Races",
      red: false,
    },
    {
      type: "bullets",
      items: [
        "**Bus stoppage minutes per hour:** `(Speed_without_stops - Speed_with_stops) / Speed_without_stops × 60`. The lost distance each hour equals the time spent stopped.",
        "**Distinct meeting points on a circle:** Simplify `S1 : S2` to lowest integers `a : b`. Same direction gives `|a - b|` distinct points; opposite direction gives `a + b` distinct points.",
        "**Linear Races ('beats by x m' vs 'starts x m ahead'):** Compare distances covered in the **exact same instant**. If A beats B by 200 m in a 1000 m race, `S_A : S_B = 1000 : 800 = 5 : 4` — chain ratios for 3-runner races!",
        "**Staggered start times:** Before applying relative speed, advance the earlier traveler alone until BOTH clocks read the exact same minute.",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six solved examples covering conversions, harmonic means, early/late, tracks, and races.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "Unit Conversion (km/h to m/s)",
          level: "Easy",
          q: "A car travels at 72 km/h. How many meters does it cover in 25 seconds?",
          steps: [
            "1. Convert speed: 72 × (5 / 18) = **20 m/s**.",
            "2. Distance = Speed × Time = 20 × 25 = **500 m**.",
          ],
          ans: "500 m",
        },
        {
          title: "Harmonic Mean Average Speed",
          level: "Easy",
          q: "A cyclist rides to a town at 40 km/h and returns along the same route at 60 km/h. Find the average speed for the round trip.",
          steps: [
            "1. Distances are equal, so use `2xy / (x + y)` (NOT `(40 + 60)/2 = 50`).",
            "2. Avg = (2 × 40 × 60) / (40 + 60) = 4,800 / 100 = **48 km/h**.",
          ],
          ans: "48 km/h",
        },
        {
          title: "Early / Late Arrival Problem",
          level: "Medium",
          q: "Walking at 5 km/h, Maya reaches her office 6 minutes late. At 6 km/h, she arrives 4 minutes early. Find the distance.",
          steps: [
            "1. Late + Early => delta_T = 6 + 4 = **10 min = 1/6 hour**.",
            "2. D = [(5 × 6) / (6 - 5)] × (1 / 6) = 30 × (1 / 6) = **5 km**.",
            "3. Verify: 5 km at 5 km/h = 60 min; at 6 km/h = 50 min -> diff 10 min!",
          ],
          ans: "5 km",
        },
        {
          title: "Inverse Speed-Time Ratio",
          level: "Medium",
          q: "Walking at 3/4 of his usual speed, Rahul is 20 minutes late. Find his usual travel time.",
          steps: [
            "1. Speed ratio (new : usual) = **3 : 4**.",
            "2. Same distance => Time ratio (new : usual) = **4 : 3**.",
            "3. Difference = 4 - 3 = **1 part = 20 minutes**.",
            "4. Usual time = 3 parts = 3 × 20 = **60 minutes**.",
          ],
          ans: "60 minutes",
        },
        {
          title: "Circular Track First Meeting",
          level: "Hard",
          q: "On a 1,200 m circular track, A (8 m/s) and B (12 m/s) start together. When do they first meet (a) opposite, (b) same direction?",
          steps: [
            "1. (a) Opposite: S_rel = 8 + 12 = **20 m/s** -> 1,200 / 20 = **60 s**.",
            "2. (b) Same direction: S_rel = 12 - 8 = **4 m/s** -> 1,200 / 4 = **300 s**.",
          ],
          ans: "60 s (opposite), 300 s (same)",
        },
        {
          title: "Chained 3-Runner Linear Race",
          level: "Hard",
          q: "In a 1,000 m race, A beats B by 200 m and B beats C by 125 m. By how many meters does A beat C?",
          steps: [
            "1. When A = 1,000 m, B = **800 m**.",
            "2. Ratio B : C = 1,000 : 875 = **8 : 7**.",
            "3. When B = 800 m, C = 800 × (7 / 8) = **700 m**.",
            "4. Gap A - C = 1,000 - 700 = **300 m**.",
          ],
          ans: "300 m",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Instant checks that protect you against unit and averaging traps.",
      fullWidth: true,
    },
    {
      type: "callout",
      title: "Speed Shortcuts",
      items: [
        "**Notice `a/b` speed fraction:** If new speed is `a/b` of usual, extra/saved time = `|b - a| / a × usual_time` — invert directly!",
        "**Equal TIME (not equal distance):** If you travel for 2 h at 40 km/h and 2 h at 60 km/h, average speed IS `(40 + 60) / 2 = 50 km/h`.",
        "**18-times-table speeds:** `18, 36, 54, 72, 90, 108 km/h` map directly to `5, 10, 15, 20, 25, 30 m/s`.",
      ],
      fullWidth: false,
    },
    {
      type: "callout",
      title: "Common Mistakes to Avoid",
      redBorder: true,
      items: [
        "**Blindly averaging speeds:** Round-trip at 40 and 60 km/h is **48 km/h**, never 50! Harmonic mean always lies closer to the slower speed.",
        "**Adding instead of subtracting race distances:** If A beats B by 200 m and B beats C by 125 m, A does NOT beat C by 325 m — B ran less than 1,000 m when A finished!",
        "**Late + Late trap:** Two late arrivals (say 10 min late and 4 min late) have a gap of `10 - 4 = 6 min`, NOT 14 min.",
        "**Skipping head-start alignment:** Never apply relative speed until both travelers start moving at the same timestamp.",
      ],
      fullWidth: false,
    },
    {
      type: "table",
      fullWidth: true,
      headers: ["Question Clue", "Fastest Formula / Setup", "Watch Out For"],
      rows: [
        ["Same distance, speeds x and y", "Average speed = 2xy / (x + y)", "Never use (x + y) / 2 unless TIMES are equal"],
        ["Early/late arrival by dT minutes", "D = [x × y / |x - y|] × (dT / 60)", "Convert minutes to hours; same sign -> subtract"],
        ["Two objects moving opposite / same", "v_rel = x + y (opposite) | |x - y| (same)", "Align starting times before using relative speed"],
        ["Stoppages reduce S -> S_stop", "Stoppage min/hr = [(S - S_stop) / S] × 60", "Divide by non-stop speed S, not S_stop"],
        ["Circular track length L, first meet", "Start point: LCM(L/x, L/y) | Anywhere: L / v_rel", "Distinct meeting points = |x - y| / gcd(x, y) (same dir)"],
      ],
      colWidths: [34, 38, 28],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Convert a speed of 90 km/h into meters per second (m/s).",
      options: ["20 m/s", "25 m/s", "30 m/s", "15 m/s"],
      ans: "B",
      sol: "90 × (5/18) = 5 × 5 = 25 m/s.",
    },
    {
      level: "Easy",
      q: "Convert a speed of 15 m/s into kilometers per hour (km/h).",
      options: ["45 km/h", "48 km/h", "60 km/h", "54 km/h"],
      ans: "D",
      sol: "15 × (18/5) = 3 × 18 = 54 km/h.",
    },
    {
      level: "Easy",
      q: "A car covers 240 km in 4 hours at constant speed. What is its speed?",
      options: ["60 km/h", "55 km/h", "65 km/h", "50 km/h"],
      ans: "A",
      sol: "Speed = Distance / Time = 240 / 4 = 60 km/h.",
    },
    {
      level: "Easy",
      q: "Moving at 45 km/h, how far does a delivery van travel in 40 minutes?",
      options: ["25 km", "35 km", "30 km", "28 km"],
      ans: "C",
      sol: "40 minutes = 40/60 = 2/3 hour. Distance = 45 × (2/3) = 30 km.",
    },
    {
      level: "Easy",
      q: "A driver goes from A to B at 30 km/h and returns from B to A at 60 km/h. What is the average speed for the round trip?",
      options: ["45 km/h", "40 km/h", "42 km/h", "48 km/h"],
      ans: "B",
      sol: "Equal distances => harmonic mean = (2 × 30 × 60) / (30 + 60) = 3,600 / 90 = 40 km/h.",
    },
    {
      level: "Easy",
      q: "Two joggers start 500 m apart and run directly toward each other at 6 m/s and 4 m/s. After how many seconds do they meet?",
      options: ["40 s", "60 s", "100 s", "50 s"],
      ans: "D",
      sol: "Opposite direction => relative speed = 6 + 4 = 10 m/s. Meeting time = 500 / 10 = 50 seconds.",
    },
    {
      level: "Easy",
      q: "Riding at 4/5 of his usual speed, Arun takes 15 minutes more than normal. What is his usual travel time?",
      options: ["60 min", "45 min", "75 min", "50 min"],
      ans: "A",
      sol: "Speed ratio (new : usual) = 4 : 5 => Time ratio = 5 : 4. Gap = 1 part = 15 min. Usual time = 4 × 15 = 60 minutes.",
    },
    {
      level: "Medium",
      q: "A car travels for 2 hours at 40 km/h and then for 3 hours at 60 km/h. What is its overall average speed?",
      options: ["50 km/h", "48 km/h", "52 km/h", "54 km/h"],
      ans: "C",
      sol: "Total distance = (2 × 40) + (3 × 60) = 80 + 180 = 260 km. Total time = 2 + 3 = 5 h. Average speed = 260 / 5 = 52 km/h.",
    },
    {
      level: "Medium",
      q: "Walking at 4 km/h, Meera reaches school 10 minutes late. Walking at 5 km/h, she arrives 5 minutes early. Find the distance to school.",
      options: ["4 km", "5 km", "6 km", "4.5 km"],
      ans: "B",
      sol: "Late + Early => delta_T = 10 + 5 = 15 min = 1/4 h. D = [(4 × 5) / (5 - 4)] × (1/4) = 20 × 1/4 = 5 km. (Check: 75 min vs 60 min.)",
    },
    {
      level: "Medium",
      q: "Excluding stoppages, a bus averages 54 km/h; including stoppages, it averages 45 km/h. For how many minutes does it stop per hour?",
      options: ["9 min", "12 min", "8 min", "10 min"],
      ans: "D",
      sol: "Distance lost per hour = 54 - 45 = 9 km. Time to cover 9 km at 54 km/h = (9/54) × 60 = 10 minutes per hour.",
    },
    {
      level: "Medium",
      q: "A thief running at 10 km/h is 200 m ahead of a policeman chasing at 12 km/h. How many minutes until the policeman catches him?",
      options: ["6 min", "5 min", "8 min", "10 min"],
      ans: "A",
      sol: "Gap = 200 m = 0.2 km. Relative speed (same direction) = 12 - 10 = 2 km/h. Time = 0.2 / 2 = 0.1 h = 6 minutes.",
    },
    {
      level: "Medium",
      q: "A truck covers the first 120 km at 60 km/h and the next 180 km at 45 km/h. Find the overall average speed.",
      options: ["52.5 km/h", "48 km/h", "50 km/h", "54 km/h"],
      ans: "C",
      sol: "Time 1 = 120/60 = 2 h; Time 2 = 180/45 = 4 h. Total D = 300 km; Total T = 6 h. Average speed = 300 / 6 = 50 km/h.",
    },
    {
      level: "Medium",
      q: "Walking at 6/5 of her usual speed, Priya reaches the office 10 minutes early. What is her usual travel time?",
      options: ["50 min", "60 min", "48 min", "72 min"],
      ans: "B",
      sol: "Speed ratio (new : usual) = 6 : 5 => Time ratio = 5 : 6. Saved time = 1 part = 10 min. Usual time = 6 × 10 = 60 minutes.",
    },
    {
      level: "Medium",
      q: "Car A leaves City X at 8:00 AM at 50 km/h. Car B leaves City X at 9:00 AM at 75 km/h in the same direction. When does Car B overtake Car A?",
      options: ["10:30 AM", "11:30 AM", "12:00 PM", "11:00 AM"],
      ans: "D",
      sol: "By 9:00 AM, Car A has a head start of 50 km. Relative speed = 75 - 50 = 25 km/h. Time to catch up = 50 / 25 = 2 hours after 9:00 AM => 11:00 AM.",
    },
    {
      level: "Medium",
      q: "In a 400 m race, A runs at 8 m/s, gives B a 40 m head start, and still beats B by 10 seconds. Find B's speed.",
      options: ["6 m/s", "6.4 m/s", "5.5 m/s", "7 m/s"],
      ans: "A",
      sol: "A finishes 400 m in 400/8 = 50 s. So B takes 50 + 10 = 60 s to cover 400 - 40 = 360 m. B's speed = 360 / 60 = 6 m/s.",
    },
    {
      level: "Hard",
      q: "Cities X and Y are 450 km apart. Train A leaves X at 7:00 AM at 60 km/h, and Train B leaves Y at 8:00 AM at 70 km/h toward X. When do they meet?",
      options: ["10:30 AM", "11:30 AM", "11:00 AM", "12:00 PM"],
      ans: "C",
      sol: "By 8:00 AM, Train A travels 60 km, leaving 450 - 60 = 390 km. Opposite relative speed = 60 + 70 = 130 km/h. Time = 390 / 130 = 3 h after 8:00 AM => 11:00 AM.",
    },
    {
      level: "Hard",
      q: "On a 1,800 m circular track, A (10 m/s), B (15 m/s), and C (25 m/s) start together in the same direction. When do all three first meet back at the starting point?",
      options: ["240 s", "360 s", "180 s", "480 s"],
      ans: "B",
      sol: "Individual lap times: T_A = 1800/10 = 180 s, T_B = 1800/15 = 120 s, T_C = 1800/25 = 72 s. All meet at start at LCM(180, 120, 72) = 360 seconds (6 minutes).",
    },
    {
      level: "Hard",
      q: "A (6 m/s) and B (10 m/s) run in the same direction around a 600 m circular track from the same start point. At how many distinct points on the track do they meet?",
      options: ["3 points", "4 points", "5 points", "2 points"],
      ans: "D",
      sol: "Simplify speed ratio 6 : 10 = 3 : 5. For same-direction runners, distinct meeting points = |5 - 3| = 2 points (at 300 m mark and starting point 0 m).",
    },
    {
      level: "Hard",
      q: "A traveler covers 360 km in 7 hours, partly by train at 60 km/h and partly by bus at 40 km/h. What distance was traveled by train?",
      options: ["240 km", "180 km", "210 km", "200 km"],
      ans: "A",
      sol: "Let train time = t hours, bus time = (7 - t) hours. 60t + 40(7 - t) = 360 => 20t + 280 = 360 => t = 4 h. Distance by train = 60 × 4 = 240 km.",
    },
    {
      level: "Hard",
      q: "In a 1,000 m race, A beats B by 100 m and beats C by 190 m. By how many meters does B beat C in a 1,000 m race?",
      options: ["90 m", "110 m", "100 m", "120 m"],
      ans: "C",
      sol: "When A finishes 1,000 m, B = 900 m and C = 810 m. Ratio B : C = 900 : 810 = 10 : 9. So when B runs 1,000 m, C runs 900 m. B beats C by 100 m.",
    },
    {
      level: "Hard",
      q: "A scooter covers three equal consecutive stretches at 20 km/h, 30 km/h, and 60 km/h. What is the average speed?",
      options: ["36 km/h", "30 km/h", "33 km/h", "40 km/h"],
      ans: "B",
      sol: "Assume each stretch = LCM(20, 30, 60) = 60 km. Total D = 180 km. Times = 3 h + 2 h + 1 h = 6 h. Average speed = 180 / 6 = 30 km/h.",
    },
    {
      level: "Hard",
      q: "Two cars leave A and B toward each other simultaneously. After crossing, the car from A takes 4 hours to reach B, and the car from B takes 9 hours to reach A. If A's car moves at 60 km/h, find B's speed.",
      options: ["45 km/h", "50 km/h", "36 km/h", "40 km/h"],
      ans: "D",
      sol: "By the post-crossing theorem: S_A / S_B = sqrt(T_B / T_A) = sqrt(9 / 4) = 3 / 2. So 60 / S_B = 3 / 2 => S_B = 60 × (2/3) = 40 km/h.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      headers: ["Topic", "Formula", "Condition / Tip"],
      rows: [
        ["Unit change", "km/h × 5/18 = m/s", "m/s number is smaller (× 5/18)"],
        ["Equal-distance avg", "2xy / (x + y)", "Always less than (x + y) / 2"],
        ["Early / Late gap", "D = [S1×S2 / |S1-S2|] × delta_T", "Opp signs add; same signs subtract"],
        ["Circular track", "Meet: L/S_rel | Start: LCM(L/Si)", "Distinct pts: |a-b| same, a+b opp"],
        ["Post-crossing ratio", "S1 / S2 = sqrt(T2 / T1)", "Only after meeting, same start time"],
      ],
      colWidths: [28, 38, 34],
      fullWidth: true,
    },
    {
      type: "callout",
      title: "Unit Audit Before Marking Any Option",
      text: "Check three things in 2 seconds: (1) Are speed and time in matching units (km+h or m+s)? (2) Did I align staggered start times? (3) For average speed, did I divide TOTAL distance by TOTAL time?",
      fullWidth: true,
      redBorder: true,
    },
  ],
};

// =====================================================================
// MODULE 17: PROBLEMS ON TRAINS (20 MCQs)
// =====================================================================
const QA_17 = {
  filename: "QA_17_Problems_on_Trains.pdf",
  moduleTag: "MODULE 17",
  folderLabel: "17. Problems on Trains",
  title: "Problems on Trains",
  subtitle: "Why train length matters, relative crossing speeds, man-inside-train traps, and meeting times.",
  keyOutcomes: [
    "Calculate exact crossing distance for poles/people (L), platforms (L+P), and two trains (L1+L2).",
    "Combine train length sums cleanly with opposite (S1+S2) and same-direction (|S1-S2|) relative speeds.",
    "Deduce train length and speed simultaneously from pole-time and platform-time pairs.",
    "Spot and defeat the classic 'passenger sitting inside a moving train' trap every time.",
    "Solve stoppage minutes/hour, station meetings, and pole-time crossing shortcuts.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Unlike a tiny car treated as a dot, a train has length — it starts crossing at its nose and finishes at its tail.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "Imagine watching a **200 m train** pass a lamp post. Crossing begins the instant the **front engine** touches the post and ends only when the **last coach** clears it. That means the engine traveled **200 m** forward! Now replace the thin post with a **300 m platform**: the engine travels `200 m` (to clear its own body) **plus** `300 m` (length of the platform) = **`500 m` total**.",
    },
    {
      type: "diagram",
      kind: "geometry",
      fullWidth: true,
      title: "Visualizing Total Crossing Distance (Nose-to-Tail Rule)",
      note: "Point object (pole/tree/standing person) => D = L.  Extended object (platform/bridge/tunnel) => D = L + P.  Two trains => D = L1 + L2.",
      height: 82,
      shapes: [
        { kind: "rect", caption: "Pole / Person => D = L", labels: { bottom: "Train (L)" } },
        { kind: "rect", caption: "Platform / Bridge => D = L + P", labels: { bottom: "Length L + P" } },
        { kind: "rect", caption: "Two Trains => D = L1 + L2", labels: { bottom: "L1 + L2  (Use S_rel)" } },
      ],
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "4-Step Train Problem Blueprint",
      note: "Always convert speeds to m/s FIRST whenever lengths are in meters and times are in seconds.",
      height: 54,
      steps: [
        { tag: "STEP 1", title: "Find Total D", sub: "L, L+P, or L1+L2" },
        { tag: "STEP 2", title: "Find S_rel", sub: "Sum (opp) or Diff (same)" },
        { tag: "STEP 3", title: "Convert Units", sub: "km/h × 5/18 = m/s", highlight: true },
        { tag: "STEP 4", title: "Apply D = S × T", sub: "Solve for L, S, or T" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Six compact equations handle every train problem in placement tests.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Crossing Pole / Standing Man",
          formula: "Time = L / S",
          why: "A pole, tree, or standing person has negligible width compared to the train, so total distance equals train length L.",
        },
        {
          name: "Crossing Platform / Bridge / Tunnel",
          formula: "Time = (L + P) / S",
          why: "From front entering to rear leaving, the engine covers both the stationary structure P and its own body length L.",
        },
        {
          name: "Pole + Platform Difference Trick",
          formula: "S = P / (T_platform - T_pole)   |   L = S × T_pole",
          why: "Subtracting pole time from platform time cancels the train length L, isolating the exact time needed to travel P alone!",
        },
        {
          name: "Two Trains Crossing Each Other",
          formula: "Opp: (L1 + L2) / (S1 + S2)   |   Same: (L1 + L2) / |S1 - S2|",
          why: "Both trains must clear each other completely (tail to tail), so distances ALWAYS add regardless of direction.",
        },
        {
          name: "Passing a Man INSIDE Another Train",
          formula: "Time = L_observed / S_rel  (IGNORE observer's train length!)",
          why: "A seated passenger is simply a moving point! Only the length of the train being *watched/passed* enters the numerator.",
        },
        {
          name: "Equal-Length Trains (Pole-Time Shortcut)",
          formula: "Opp: 2×t1×t2 / (t1 + t2)   |   Same: 2×t1×t2 / |t1 - t2|",
          why: "Putting L = L1 = L2 gives S1 = L/t1 and S2 = L/t2; plugging into 2L / (S1 ± S2) cancels L completely!",
        },
      ],
      fullWidth: false,
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Notice the exact wording that decides whether to add or ignore a train length.",
      fullWidth: true,
    },
    {
      type: "table",
      headers: ["What the Train Passes", "Distance (Numerator)", "Speed (Denominator)"],
      rows: [
        ["Pole, signal, tree, standing person", "L", "S_train"],
        ["Bridge, tunnel, platform, parked train", "L + P", "S_train"],
        ["Jogger / cyclist running opposite", "L", "S_train + S_person"],
        ["Jogger / cyclist running same way", "L", "S_train - S_person"],
        ["Another moving train (opposite)", "L1 + L2", "S1 + S2"],
        ["Another moving train (same direction)", "L1 + L2", "|S1 - S2|"],
        ["Man seated inside another moving train", "L_other (only!)", "S1 ± S2"],
      ],
      colWidths: [40, 28, 32],
      fullWidth: true,
    },
    {
      type: "heading",
      text: "The Two-Bridge Trick & Stoppage Time",
      red: false,
    },
    {
      type: "bullets",
      items: [
        "**Crossing two bridges P1 and P2:** Subtract the two equations! `Speed = |P2 - P1| / |T2 - T1|`, then substitute back into `L = S × T1 - P1`. Zero simultaneous-equation mess.",
        "**Stoppage minutes per hour:** If a train runs at `S_run` nonstop and averages `S_stop` including stops, it halts for `((S_run - S_stop) / S_run) × 60` minutes every hour.",
        "**Station meetings (km & hours):** Keep speeds in `km/h` and distances in `km`. Advance the earlier train alone first so both share one common clock time before adding speeds.",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples highlighting nose-to-tail distance, pole-platform pairs, and seated-passenger traps.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "Crossing a Pole",
          level: "Easy",
          q: "A 180 m train runs at 54 km/h. How long does it take to cross an electric pole?",
          steps: [
            "1. Convert speed: 54 × (5 / 18) = **15 m/s**.",
            "2. Pole has negligible width => Distance = **180 m**.",
            "3. Time = 180 / 15 = **12 seconds**.",
          ],
          ans: "12 seconds",
        },
        {
          title: "Crossing a Platform",
          level: "Easy",
          q: "A 200 m train moves at 72 km/h. Find the time needed to cross a 300 m platform.",
          steps: [
            "1. Convert speed: 72 × (5 / 18) = **20 m/s**.",
            "2. Total distance = 200 + 300 = **500 m**.",
            "3. Time = 500 / 20 = **25 seconds**.",
          ],
          ans: "25 seconds",
        },
        {
          title: "Length & Speed from Pole + Platform",
          level: "Medium",
          q: "A train crosses a pole in 10 s and a 150 m platform in 20 s. Find its speed (km/h) and length.",
          steps: [
            "1. Extra time for the 150 m platform = 20 - 10 = **10 s**.",
            "2. Speed = 150 / 10 = **15 m/s** = 15 × (18/5) = **54 km/h**.",
            "3. Length = Speed × Pole time = 15 × 10 = **150 m**.",
          ],
          ans: "54 km/h, 150 m",
        },
        {
          title: "Two Trains Passing Opposite",
          level: "Medium",
          q: "Trains of lengths 140 m (50 km/h) and 160 m (58 km/h) travel toward each other. Find crossing time.",
          steps: [
            "1. Total distance = 140 + 160 = **300 m**.",
            "2. Relative speed = 50 + 58 = **108 km/h** = 108 × (5/18) = **30 m/s**.",
            "3. Time = 300 / 30 = **10 seconds**.",
          ],
          ans: "10 seconds",
        },
        {
          title: "Man Sitting Inside a Moving Train (Trap!)",
          level: "Hard",
          q: "A faster 200 m train at 72 km/h overtakes a slower train at 36 km/h in the same direction. How long does it take to pass a man sitting inside the slower train?",
          steps: [
            "1. Treat the seated man as a moving point — **do NOT add the slower train's length!**",
            "2. Distance = **200 m** (faster train's length only).",
            "3. S_rel = 72 - 36 = 36 km/h = **10 m/s**.",
            "4. Time = 200 / 10 = **20 seconds**.",
          ],
          ans: "20 seconds",
        },
        {
          title: "Meeting Between Two Stations",
          level: "Hard",
          q: "Stations X and Y are 320 km apart. Train A leaves X at 8 AM (50 km/h) and Train B leaves Y at 9 AM (40 km/h). When and how far from X do they meet?",
          steps: [
            "1. By 9 AM, Train A covers 50 km -> gap = 320 - 50 = **270 km**.",
            "2. S_rel = 50 + 40 = **90 km/h**.",
            "3. Time = 270 / 90 = **3 hours after 9 AM => 12:00 noon**.",
            "4. Train A ran for 4 h total => 50 × 4 = **200 km from X**.",
          ],
          ans: "12:00 noon, 200 km from X",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Protect your marks from the top four errors students make on train questions.",
      fullWidth: true,
    },
    {
      type: "callout",
      title: "Speed Shortcuts",
      items: [
        "**Combine speeds BEFORE converting:** Adding `50 + 58 = 108 km/h` and then multiplying by `5/18` gives an exact integer `30 m/s` (avoiding ugly fractions!).",
        "**Remember equal-length harmonic trick:** Pole times `t1, t2` -> opposite crossing = `2 t1 t2 / (t1 + t2)`; same direction = `2 t1 t2 / |t1 - t2|`.",
        "**Always verify nose-to-tail mental check:** Crossing a platform MUST take longer than crossing a pole at the same speed.",
      ],
      fullWidth: false,
    },
    {
      type: "callout",
      title: "Common Mistakes to Avoid",
      redBorder: true,
      items: [
        "**Subtracting train lengths in same direction:** Even when moving the same way, overtaking covers **`L1 + L2`** — only **speeds** subtract, never lengths!",
        "**Using L1 + L2 for a seated passenger:** A man inside Train B is a point; use ONLY the length of the train passing past his window.",
        "**Leaving speeds in km/h with meters:** A 200 m train divided by 72 km/h yields nonsense. Convert to m/s first.",
        "**Forgetting to subtract bridge length:** When solving for train length from `S × T`, subtract the platform/bridge length `P` at the end.",
      ],
      fullWidth: false,
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "A 150 m long train runs at 54 km/h. How long does it take to pass a pole?",
      options: ["8 s", "12 s", "10 s", "15 s"],
      ans: "C",
      sol: "54 km/h = 54 × (5/18) = 15 m/s. Time = L / S = 150 / 15 = 10 seconds.",
    },
    {
      level: "Easy",
      q: "A 240 m train passes a telegraph post in 16 seconds. What is its speed in km/h?",
      options: ["54 km/h", "48 km/h", "60 km/h", "72 km/h"],
      ans: "A",
      sol: "Speed = 240 / 16 = 15 m/s. In km/h = 15 × (18/5) = 54 km/h.",
    },
    {
      level: "Easy",
      q: "A 180 m train moving at 36 km/h crosses a 220 m platform. How many seconds does it take?",
      options: ["30 s", "36 s", "45 s", "40 s"],
      ans: "D",
      sol: "36 km/h = 10 m/s. Total distance = 180 + 220 = 400 m. Time = 400 / 10 = 40 seconds.",
    },
    {
      level: "Easy",
      q: "A 300 m long train runs at 90 km/h. Find the time required to cross a 200 m bridge.",
      options: ["25 s", "20 s", "18 s", "24 s"],
      ans: "B",
      sol: "90 km/h = 25 m/s. Total distance = 300 + 200 = 500 m. Time = 500 / 25 = 20 seconds.",
    },
    {
      level: "Easy",
      q: "A train running at 72 km/h crosses a lamp post in 12 seconds. Find the length of the train.",
      options: ["200 m", "220 m", "240 m", "260 m"],
      ans: "C",
      sol: "72 km/h = 20 m/s. Length = Speed × Time = 20 × 12 = 240 m.",
    },
    {
      level: "Easy",
      q: "Moving at 18 m/s, a train completely crosses a 120 m tunnel in 15 seconds. What is the train's length?",
      options: ["150 m", "130 m", "180 m", "160 m"],
      ans: "A",
      sol: "Total distance = 18 × 15 = 270 m. Since L + 120 = 270, train length L = 270 - 120 = 150 m.",
    },
    {
      level: "Medium",
      q: "A 160 m train crosses a pole in 8 s and a platform in 20 s. What is the length of the platform?",
      options: ["200 m", "220 m", "260 m", "240 m"],
      ans: "D",
      sol: "Speed = 160 / 8 = 20 m/s. Total distance in 20 s = 20 × 20 = 400 m. Platform = 400 - 160 = 240 m.",
    },
    {
      level: "Medium",
      q: "Two trains of lengths 150 m and 210 m run on parallel tracks in opposite directions at 45 km/h and 63 km/h. How long to cross completely?",
      options: ["10 s", "12 s", "15 s", "14 s"],
      ans: "B",
      sol: "Total distance = 150 + 210 = 360 m. Relative speed = 45 + 63 = 108 km/h = 30 m/s. Time = 360 / 30 = 12 seconds.",
    },
    {
      level: "Medium",
      q: "Two trains 180 m and 220 m long run in the same direction at 72 km/h and 54 km/h. How long does the faster train take to overtake the slower?",
      options: ["60 s", "72 s", "80 s", "90 s"],
      ans: "C",
      sol: "Total distance = 180 + 220 = 400 m. Relative speed = 72 - 54 = 18 km/h = 5 m/s. Time = 400 / 5 = 80 seconds.",
    },
    {
      level: "Medium",
      q: "A 160 m train running at 64 km/h passes a jogger running toward it at 8 km/h. How many seconds does it take to cross him?",
      options: ["8 s", "10 s", "9 s", "7.5 s"],
      ans: "A",
      sol: "Opposite direction => S_rel = 64 + 8 = 72 km/h = 20 m/s. Distance = 160 m. Time = 160 / 20 = 8 seconds.",
    },
    {
      level: "Medium",
      q: "A 150 m train running at 60 km/h overtakes a cyclist riding in the same direction at 6 km/h. How long does it take to pass him?",
      options: ["12 s", "8 s", "15 s", "10 s"],
      ans: "D",
      sol: "Same direction => S_rel = 60 - 6 = 54 km/h = 15 m/s. Distance = 150 m. Time = 150 / 15 = 10 seconds.",
    },
    {
      level: "Medium",
      q: "A train passes a pole in 12 s and a 240 m long platform in 28 s. What is the speed of the train in km/h?",
      options: ["48 km/h", "54 km/h", "60 km/h", "45 km/h"],
      ans: "B",
      sol: "Extra time for 240 m platform = 28 - 12 = 16 s. Speed = 240 / 16 = 15 m/s = 15 × (18/5) = 54 km/h.",
    },
    {
      level: "Medium",
      q: "A train crosses a 200 m bridge in 25 seconds and a 350 m bridge in 35 seconds. Find the length of the train.",
      options: ["150 m", "160 m", "175 m", "200 m"],
      ans: "C",
      sol: "Difference = 350 - 200 = 150 m in 35 - 25 = 10 s => Speed = 15 m/s. In 25 s, distance = 15 × 25 = 375 m. Train length = 375 - 200 = 175 m.",
    },
    {
      level: "Medium",
      q: "An express train averages 60 km/h without stoppages and 45 km/h with stoppages. For how many minutes does it halt per hour?",
      options: ["15 min", "12 min", "10 min", "18 min"],
      ans: "A",
      sol: "Lost distance per hour = 60 - 45 = 15 km. Stoppage time = (15 / 60) × 60 = 15 minutes per hour.",
    },
    {
      level: "Hard",
      q: "Train A (210 m) at 78 km/h overtakes Train B (190 m) at 42 km/h going in the same direction. How long does Train A take to pass a passenger sitting inside Train B?",
      options: ["40 s", "19 s", "25 s", "21 s"],
      ans: "D",
      sol: "Ignore Train B's length! The passenger is a moving point. Distance = Train A's length = 210 m. S_rel = 78 - 42 = 36 km/h = 10 m/s. Time = 210 / 10 = 21 seconds.",
    },
    {
      level: "Hard",
      q: "Train A (54 km/h) and Train B (36 km/h) run in opposite directions. A passenger seated inside Train A notes Train B takes 8 s to pass his window. Find Train B's length.",
      options: ["180 m", "200 m", "240 m", "160 m"],
      ans: "B",
      sol: "Opposite S_rel = 54 + 36 = 90 km/h = 25 m/s. Length of Train B = 25 × 8 = 200 m.",
    },
    {
      level: "Hard",
      q: "Two equal-length trains move on parallel tracks in the same direction at 54 km/h and 36 km/h. The faster passes the slower completely in 36 s. Length of each train?",
      options: ["180 m", "120 m", "90 m", "100 m"],
      ans: "C",
      sol: "S_rel = 54 - 36 = 18 km/h = 5 m/s. Total distance = 2L = 36 × 5 = 180 m => each train L = 90 m.",
    },
    {
      level: "Hard",
      q: "Stations A and B are 320 km apart. Train P leaves A at 6:00 AM (60 km/h) and Train Q leaves B at 7:00 AM (70 km/h) toward each other. When do they meet?",
      options: ["9:00 AM", "8:30 AM", "9:30 AM", "10:00 AM"],
      ans: "A",
      sol: "By 7:00 AM, Train P covers 60 km -> remaining gap = 260 km. Opposite S_rel = 60 + 70 = 130 km/h. Time = 260 / 130 = 2 h after 7:00 AM => 9:00 AM.",
    },
    {
      level: "Hard",
      q: "Two equal-length trains cross a telegraph post in 6 s and 9 s respectively. How long do they take to cross each other when running in opposite directions?",
      options: ["7.5 s", "8 s", "6.8 s", "7.2 s"],
      ans: "D",
      sol: "Let each length L = LCM(6, 9) = 18 m. S1 = 3 m/s, S2 = 2 m/s. Opposite time = (18 + 18) / (3 + 2) = 36 / 5 = 7.2 seconds. (Shortcut: 2×6×9 / 15 = 7.2 s.)",
    },
    {
      level: "Hard",
      q: "Two equal-length trains cross a pole in 4 s and 6 s respectively. How long does the faster train take to pass the slower completely in the same direction?",
      options: ["12 s", "24 s", "18 s", "20 s"],
      ans: "B",
      sol: "Let L = LCM(4, 6) = 12 m. S1 = 3 m/s, S2 = 2 m/s. Same-direction time = (12 + 12) / (3 - 2) = 24 / 1 = 24 seconds. (Shortcut: 2×4×6 / (6-4) = 24 s.)",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      headers: ["Scenario", "Distance", "Speed", "Watch Out For"],
      rows: [
        ["Pole / standing person", "L", "S", "Convert km/h to m/s"],
        ["Platform / bridge / tunnel", "L + P", "S", "Subtract P when solving for L"],
        ["Two trains opposite", "L1 + L2", "S1 + S2", "Add km/h first, then × 5/18"],
        ["Two trains same way", "L1 + L2", "|S1 - S2|", "Lengths ALWAYS add!"],
        ["Man seated in Train B", "L_A only", "S1 ± S2", "Ignore observer's train length"],
      ],
      colWidths: [30, 18, 18, 34],
      fullWidth: true,
    },
    {
      type: "callout",
      title: "Equal-Length Pole-Time Shortcuts",
      text: "Opposite crossing: **`2 × t1 × t2 / (t1 + t2)`**   |   Same-direction overtake: **`2 × t1 × t2 / |t1 - t2|`** — works independently of the train length!",
      fullWidth: true,
      redBorder: true,
    },
  ],
};

// =====================================================================
// MODULE 18: BOATS AND STREAMS (20 MCQs)
// =====================================================================
const QA_18 = {
  filename: "QA_18_Boats_and_Streams.pdf",
  moduleTag: "MODULE 18",
  folderLabel: "18. Boats & Streams",
  title: "Boats and Streams",
  subtitle: "Downstream, upstream, average speed in flowing water, time differences, and ratio shortcuts.",
  keyOutcomes: [
    "Build downstream (D = u + v) and upstream (U = u - v) speeds from still-water speed u and stream v.",
    "Recover u = (D + U)/2 and v = (D - U)/2 instantly from measured river trips.",
    "Explain why average speed on an equal round trip in a river is (u^2 - v^2)/u, ALWAYS less than u.",
    "Solve round-trip distances, upstream-downstream time differences, and simultaneous linear systems.",
    "Use the speed-time ratio identity u/v = (T_U + T_D)/(T_U - T_D) for instant mental math.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Think of a river like an airport moving walkway: it helps you one way and pushes you back the other.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "Let **`u`** be the speed of the boat in **still water** (calm lake, zero current) and **`v`** be the speed of the **stream** (river current). Moving **downstream** (with the flow), the water pushes the boat forward, giving **`D = u + v`**. Moving **upstream** (against the flow), the water resists the boat, giving **`U = u - v`**. For the boat to make any upstream progress at all, we always need **`u > v`**.",
    },
    {
      type: "diagram",
      kind: "numberLine",
      fullWidth: true,
      title: "Symmetry of Upstream, Still Water, and Downstream Speeds",
      note: "Still-water speed u sits EXACTLY halfway between U and D, and stream speed v is the distance from u to either end!",
      height: 68,
      ticks: [
        { label: "U = u - v", topLabel: "Upstream", highlight: true },
        { label: "u (midpoint)", topLabel: "Still Water", highlight: true },
        { label: "D = u + v", topLabel: "Downstream", highlight: true },
      ],
      jumps: [
        { from: 0, to: 1, label: "+v (remove drag)", highlight: false },
        { from: 1, to: 2, label: "+v (add push)", highlight: true },
      ],
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "Two-Way Boat & Stream Conversion",
      note: "Move left-to-right when u and v are given; move right-to-left when D and U are measured from distances and times.",
      height: 54,
      steps: [
        { tag: "GIVEN", title: "u & v", sub: "Still water & stream" },
        { tag: "ADD / SUB", title: "D = u+v | U = u-v", sub: "River trip speeds", highlight: true },
        { tag: "SOLVE", title: "d = S × T", sub: "Separate legs properly" },
        { tag: "RECOVER", title: "(D+U)/2 & (D-U)/2", sub: "Midpoint = u, half-gap = v" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Six formulas rooted in adding and subtracting two linear equations.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Downstream & Upstream",
          formula: "D = u + v   |   U = u - v   (always u > v)",
          why: "Current adds speed going with the flow and subtracts speed going against the flow.",
        },
        {
          name: "Recovering u and v",
          formula: "u = (D + U) / 2   |   v = (D - U) / 2",
          why: "Adding (u + v) + (u - v) cancels v leaving 2u; subtracting (u + v) - (u - v) cancels u leaving 2v.",
        },
        {
          name: "Equal-Distance Round Trip Time",
          formula: "T_total = d / (u + v) + d / (u - v) = (2 × d × u) / (u^2 - v^2)",
          why: "Combine the two fractions over common denominator (u + v)(u - v) = u^2 - v^2 to solve for d in one line!",
        },
        {
          name: "Average Speed in a River (NOT u!)",
          formula: "Avg = (D × U) / u = (u^2 - v^2) / u = u - v^2/u  (< u)",
          why: "Total distance 2d divided by total time (2du / (u^2 - v^2)) leaves (u^2 - v^2)/u. The current hurts you longer upstream than it helps downstream!",
        },
        {
          name: "Upstream vs Downstream Time Difference",
          formula: "delta_T = d/(u - v) - d/(u + v) = (2 × d × v) / (u^2 - v^2)",
          why: "Subtracting d/(u + v) from d/(u - v) isolates 2dv in the numerator — invert to get distance d directly.",
        },
        {
          name: "Time Ratio to Speed Ratio",
          formula: "If T_U / T_D = a / b, then u / v = (a + b) / (a - b)",
          why: "For equal distance, D/U = T_U/T_D = a/b. Applying u=(D+U)/2 and v=(D-U)/2 gives (a+b)/(a-b) instantly!",
        },
      ],
      fullWidth: false,
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "How to handle the five question shapes asked in aptitude tests.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Why the Current Never 'Cancels Out' on a Round Trip",
      red: true,
    },
    {
      type: "text",
      text: "Students often think: *\"Going down I gain +2 km/h, coming back I lose -2 km/h, so they cancel and my average speed is still u!\"* **False.** Suppose `u = 10`, `v = 2`, and one-way distance is `24 km`. Downstream (`12 km/h`) takes **`2 hours`**, while upstream (`8 km/h`) takes **`3 hours`**. You spend **50% more time fighting the current** than riding it! Total distance `48 km / 5 h = 9.6 km/h`, strictly slower than `10 km/h` — and if `v` approaches `u`, round-trip time shoots toward infinity.",
    },
    {
      type: "heading",
      text: "Key Problem Families",
      red: false,
    },
    {
      type: "bullets",
      items: [
        "**Simultaneous systems (`32/U + 36/D = 7`):** Substitute `x = 1/U` and `y = 1/D` (or test clean integer factors of the distances!) to find `U` and `D` fast, then recover `u` and `v`.",
        "**Ratio inputs (`u : v = 5 : 1`):** Set `u = 5k`, `v = k`, so `D = 6k` and `U = 4k`. Substitute into the time equation to solve for `k` — never leave variables hanging.",
        "**Halfway / unequal legs:** Write `d / D + (d / 2) / U = T_total` directly — do NOT force the equal-distance formula when legs differ!",
        "**Same-time phrasing ('rows 4 km down in same time as 3 km up'):** Immediately write `D : U = 4 : 3`, set `D = 4k`, `U = 3k`, and plug into total time.",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples moving from basic D/U conversions to average speed and ratio tricks.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "Round Trip Given u and v",
          level: "Easy",
          q: "A boat moves at 12 km/h in still water and the stream flows at 3 km/h. How long does it take to row 45 km downstream and return?",
          steps: [
            "1. D = 12 + 3 = **15 km/h**; U = 12 - 3 = **9 km/h**.",
            "2. Downstream time = 45 / 15 = **3 h**.",
            "3. Upstream time = 45 / 9 = **5 h**.",
            "4. Total time = 3 + 5 = **8 hours**.",
          ],
          ans: "8 hours",
        },
        {
          title: "Recovering u and v from Measured Trips",
          level: "Easy",
          q: "A boat goes 36 km downstream in 3 hours and 24 km upstream in 4 hours. Find still-water speed and stream speed.",
          steps: [
            "1. D = 36 / 3 = **12 km/h**; U = 24 / 4 = **6 km/h**.",
            "2. u = (D + U) / 2 = (12 + 6) / 2 = **9 km/h**.",
            "3. v = (D - U) / 2 = (12 - 6) / 2 = **3 km/h**.",
          ],
          ans: "u = 9 km/h, v = 3 km/h",
        },
        {
          title: "Finding One-Way Distance",
          level: "Medium",
          q: "Still-water speed is 10 km/h and stream speed is 2 km/h. A round trip takes 5 hours total. Find the one-way distance.",
          steps: [
            "1. D = 10 + 2 = **12 km/h**; U = 10 - 2 = **8 km/h**.",
            "2. d/12 + d/8 = 5 => (2d + 3d) / 24 = 5 => 5d = 120.",
            "3. d = **24 km**.",
          ],
          ans: "24 km",
        },
        {
          title: "Average Speed in a River (Not u!)",
          level: "Medium",
          q: "A boat rows at 10 km/h in still water across a river flowing at 2 km/h, going to a dock and returning. Find its average speed.",
          steps: [
            "1. D = 12 km/h, U = 8 km/h.",
            "2. Avg = (u^2 - v^2) / u = (100 - 4) / 10 = **9.6 km/h**.",
            "3. Cross-check with 2DU/(D+U) = (2×12×8)/20 = **9.6 km/h** (< 10!).",
          ],
          ans: "9.6 km/h",
        },
        {
          title: "Upstream vs Downstream Time Difference",
          level: "Hard",
          q: "With u = 9 km/h and v = 3 km/h, rowing upstream takes 2 hours longer than rowing the same distance downstream. Find the distance.",
          steps: [
            "1. D = 12 km/h, U = 6 km/h.",
            "2. d/6 - d/12 = 2 => d/12 = 2 => d = **24 km**.",
            "3. Check via shortcut: d = (u^2 - v^2)×delta_T / (2v) = (72×2) / 6 = **24 km**.",
          ],
          ans: "24 km",
        },
        {
          title: "Time Ratio to Still-Water Speed",
          level: "Hard",
          q: "A boat takes twice as long to row upstream as downstream over the same distance. If stream speed is 3 km/h, find still-water speed.",
          steps: [
            "1. T_U / T_D = 2 / 1 => speed ratio D / U = 2 / 1.",
            "2. By shortcut: u / v = (2 + 1) / (2 - 1) = **3 / 1**.",
            "3. Since v = 3 km/h, u = 3 × 3 = **9 km/h**.",
          ],
          ans: "9 km/h",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Keep midpoint symmetry in mind and dodge the biggest river traps.",
      fullWidth: true,
    },
    {
      type: "callout",
      title: "Speed Shortcuts",
      items: [
        "**Componendo-Dividendo shortcut:** 'n times as long upstream as downstream' directly gives **`u / v = (n + 1) / (n - 1)`**!",
        "**Midpoint mental check:** Always check `U < u < D` and confirm `D - u = u - U = v`.",
        "**Factor-spotting on simultaneous systems:** If `32/U + 36/D = 7`, test divisors of 32 (`8, 4, 16`) and 36 (`12, 9, 18`) before doing long elimination.",
      ],
      fullWidth: false,
    },
    {
      type: "callout",
      title: "Common Mistakes to Avoid",
      redBorder: true,
      items: [
        "**Claiming average speed = u:** It is ALWAYS strictly less than `u`: `(u^2 - v^2) / u`.",
        "**Forgetting to divide by 2:** Writing `u = D + U` or `v = D - U` doubles both answers! Always divide by **2**.",
        "**Swapping u and v:** In upstream `u - v`, the still-water boat speed `u` comes first (you need `u > v` to move upriver).",
        "**Using round-trip formula on unequal legs:** If returning only halfway, write the two fractions explicitly (`d/D + (d/2)/U`).",
      ],
      fullWidth: false,
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "A boat travels at 14 km/h in still water and the stream flows at 4 km/h. What is its downstream speed?",
      options: ["10 km/h", "18 km/h", "16 km/h", "20 km/h"],
      ans: "B",
      sol: "Downstream speed D = u + v = 14 + 4 = 18 km/h.",
    },
    {
      level: "Easy",
      q: "A boat has still-water speed 15 km/h in a river flowing at 5 km/h. How far can it row upstream in 3 hours?",
      options: ["45 km", "60 km", "25 km", "30 km"],
      ans: "D",
      sol: "Upstream speed U = u - v = 15 - 5 = 10 km/h. Distance in 3 h = 10 × 3 = 30 km.",
    },
    {
      level: "Easy",
      q: "A boat's downstream speed is 16 km/h and upstream speed is 10 km/h. Find its speed in still water.",
      options: ["13 km/h", "12 km/h", "14 km/h", "11 km/h"],
      ans: "A",
      sol: "u = (D + U) / 2 = (16 + 10) / 2 = 26 / 2 = 13 km/h.",
    },
    {
      level: "Easy",
      q: "A motorboat travels 19 km/h downstream and 11 km/h upstream. What is the speed of the stream?",
      options: ["8 km/h", "5 km/h", "4 km/h", "3 km/h"],
      ans: "C",
      sol: "v = (D - U) / 2 = (19 - 11) / 2 = 8 / 2 = 4 km/h.",
    },
    {
      level: "Easy",
      q: "A boat rows 24 km downstream in 2 hours and 16 km upstream in 4 hours. Find its still-water speed.",
      options: ["6 km/h", "8 km/h", "9 km/h", "10 km/h"],
      ans: "B",
      sol: "D = 24 / 2 = 12 km/h; U = 16 / 4 = 4 km/h. Still-water speed u = (12 + 4) / 2 = 8 km/h.",
    },
    {
      level: "Easy",
      q: "A boat covers 30 km downstream in 2 hours in a stream flowing at 3 km/h. Find its upstream speed.",
      options: ["12 km/h", "10 km/h", "6 km/h", "9 km/h"],
      ans: "D",
      sol: "D = 30 / 2 = 15 km/h. Since u + 3 = 15, u = 12 km/h. Upstream speed U = u - v = 12 - 3 = 9 km/h.",
    },
    {
      level: "Medium",
      q: "A man rows at 8 km/h in still water and the current is 2 km/h. Find the total time to row 30 km downstream and return to the start.",
      options: ["8 hours", "7.5 hours", "6 hours", "9 hours"],
      ans: "A",
      sol: "D = 8 + 2 = 10 km/h (30/10 = 3 h). U = 8 - 2 = 6 km/h (30/6 = 5 h). Total time = 3 + 5 = 8 hours.",
    },
    {
      level: "Medium",
      q: "With still-water speed 12 km/h and stream speed 4 km/h, a round trip to a jetty and back takes 6 hours. Find the one-way distance.",
      options: ["24 km", "28 km", "32 km", "36 km"],
      ans: "C",
      sol: "D = 16 km/h, U = 8 km/h. d/16 + d/8 = 6 => (d + 2d)/16 = 6 => 3d = 96 => d = 32 km.",
    },
    {
      level: "Medium",
      q: "A boat (u = 10 km/h) rows to a point and back in a river flowing at 4 km/h. What is its average speed for the entire round trip?",
      options: ["10 km/h", "8.4 km/h", "9 km/h", "8 km/h"],
      ans: "B",
      sol: "Average speed = (u^2 - v^2) / u = (100 - 16) / 10 = 84 / 10 = 8.4 km/h (strictly below 10 km/h!).",
    },
    {
      level: "Medium",
      q: "With u = 10 km/h and v = 2 km/h, rowing upstream takes 3 hours more than rowing the same distance downstream. Find the distance.",
      options: ["60 km", "48 km", "64 km", "72 km"],
      ans: "D",
      sol: "D = 12 km/h, U = 8 km/h. d/8 - d/12 = 3 => (3d - 2d)/24 = 3 => d/24 = 3 => d = 72 km.",
    },
    {
      level: "Medium",
      q: "A boat covers 20 km downstream in 2 hours and returns the same distance upstream in 5 hours. Find the stream speed.",
      options: ["3 km/h", "2.5 km/h", "3.5 km/h", "4 km/h"],
      ans: "A",
      sol: "D = 20/2 = 10 km/h; U = 20/5 = 4 km/h. Stream speed v = (10 - 4) / 2 = 3 km/h.",
    },
    {
      level: "Medium",
      q: "A boat takes 3 times as long to row upstream as downstream over the same distance. If still-water speed is 12 km/h, find the stream speed.",
      options: ["4 km/h", "5 km/h", "6 km/h", "3 km/h"],
      ans: "C",
      sol: "Using u / v = (n + 1) / (n - 1) with n = 3: u / v = 4 / 2 = 2 / 1. Since u = 12, stream speed v = 6 km/h.",
    },
    {
      level: "Medium",
      q: "A swimmer swims at 6 km/h in still water. In a stream flowing at 2 km/h, swimming to a buoy and back takes 3 hours total. Find the distance to the buoy.",
      options: ["6 km", "8 km", "9 km", "7.5 km"],
      ans: "B",
      sol: "D = 8 km/h, U = 4 km/h. d/8 + d/4 = 3 => 3d/8 = 3 => d = 8 km.",
    },
    {
      level: "Medium",
      q: "A boat goes 15 km upstream in 3 hours and 30 km downstream in 3 hours. How long does it take to row 24 km in STILL water?",
      options: ["3 hours", "3 h 30 min", "2 h 48 min", "3 h 12 min"],
      ans: "D",
      sol: "U = 15/3 = 5 km/h; D = 30/3 = 10 km/h. u = (10 + 5)/2 = 7.5 km/h. Time = 24 / 7.5 = 3.2 h = 3 h 12 min.",
    },
    {
      level: "Hard",
      q: "A boat travels 32 km upstream and 36 km downstream in 7 h; it also covers 40 km upstream and 48 km downstream in 9 h. Find still-water speed.",
      options: ["10 km/h", "9 km/h", "11 km/h", "12 km/h"],
      ans: "A",
      sol: "Let x = 1/U, y = 1/D. 32x + 36y = 7 and 40x + 48y = 9. Multiplying first by 4 and second by 3: 128x + 144y = 28, 120x + 144y = 27 => 8x = 1 => U = 8. Plugging in: 4 + 36y = 7 => D = 12. So u = (12 + 8)/2 = 10 km/h.",
    },
    {
      level: "Hard",
      q: "A boat covers 24 km upstream and 28 km downstream in 6 h, and 30 km upstream and 21 km downstream in 6.5 h. Find the speed of the stream.",
      options: ["3 km/h", "5 km/h", "4 km/h", "2.5 km/h"],
      ans: "C",
      sol: "Let x = 1/U, y = 1/D. 24x + 28y = 6 (=> 6x + 7y = 1.5) and 30x + 21y = 6.5 (=> 10x + 7y = 13/6). Subtracting: 4x = 13/6 - 9/6 = 4/6 => x = 1/6 (U = 6). Then 1 + 7y = 1.5 => y = 1/14 (D = 14). So v = (14 - 6)/2 = 4 km/h.",
    },
    {
      level: "Hard",
      q: "A rower completes a 48 km round trip in 14 hours. He can row 4 km downstream in the same time as 3 km upstream. Find the stream speed.",
      options: ["2 km/h", "1 km/h", "1.5 km/h", "2.5 km/h"],
      ans: "B",
      sol: "Same time => D : U = 4 : 3. Set D = 4k, U = 3k. Round trip: 48/(4k) + 48/(3k) = 14 => 12/k + 16/k = 14 => 28/k = 14 => k = 2. So D = 8, U = 6 => v = (8 - 6)/2 = 1 km/h.",
    },
    {
      level: "Hard",
      q: "A boat's speed in still water is 10 km/h. It travels 36 km downstream and returns to the start in 7.5 hours. Find the speed of the stream.",
      options: ["1.5 km/h", "3 km/h", "4 km/h", "2 km/h"],
      ans: "D",
      sol: "36/(10 + v) + 36/(10 - v) = 15/2 => 36 × 20 / (100 - v^2) = 15/2 => 720/(100 - v^2) = 7.5 => 100 - v^2 = 96 => v^2 = 4 => v = 2 km/h.",
    },
    {
      level: "Hard",
      q: "The ratio of a boat's still-water speed to stream speed is 5 : 1. It covers 36 km downstream and 24 km upstream in 5 hours total. Find still-water speed.",
      options: ["12 km/h", "10 km/h", "15 km/h", "14 km/h"],
      ans: "A",
      sol: "Let u = 5k, v = k => D = 6k, U = 4k. 36/(6k) + 24/(4k) = 5 => 6/k + 6/k = 5 => 12/k = 5 => k = 2.4. Still-water speed u = 5 × 2.4 = 12 km/h.",
    },
    {
      level: "Hard",
      q: "A boat goes from A to B downstream, then returns upstream from B to C (the exact midpoint of A and B) in 19 hours total. If u = 14 km/h and v = 4 km/h, find distance AB.",
      options: ["160 km", "140 km", "180 km", "200 km"],
      ans: "C",
      sol: "D = 18 km/h, U = 10 km/h. Let AB = d, so BC = d/2. d/18 + (d/2)/10 = 19 => d/18 + d/20 = 19 => (10d + 9d)/180 = 19 => 19d/180 = 19 => d = 180 km. (Check: 10 h + 9 h = 19 h.)",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      headers: ["Quantity", "Formula", "Quick Check"],
      rows: [
        ["Downstream / Upstream", "D = u + v  |  U = u - v", "Always U < u < D"],
        ["Recover u and v", "u = (D+U)/2  |  v = (D-U)/2", "Don't forget to divide by 2"],
        ["Round-trip time", "2du / (u^2 - v^2)", "Equal-distance legs only"],
        ["River average speed", "(u^2 - v^2) / u", "ALWAYS strictly less than u"],
        ["Time diff (U - D)", "2dv / (u^2 - v^2)", "Upstream takes longer"],
        ["n× slower upstream", "u / v = (n + 1) / (n - 1)", "Direct ratio shortcut"],
      ],
      colWidths: [28, 36, 36],
      fullWidth: true,
    },
    {
      type: "callout",
      title: "Final Symmetry Sanity Check",
      text: "Before picking your option, verify `u - U == D - u == v` and confirm average speed on a flowing round trip is **less** than still-water speed `u`!",
      fullWidth: true,
      redBorder: true,
    },
  ],
};

// =====================================================================
// VERIFICATION SUITE (node:assert/strict)
// =====================================================================
export function verify() {
  // --- QA_14: Time & Work ---
  // Worked examples
  assertClose(lcm(12, 18) / (3 + 2), 7.2, "QA14 E1");
  assertClose(lcm(10, 15) / (3 - 2), 30, "QA14 E2");
  assertClose((60 - 4 * (4 + 3)) / 3, 32 / 3, "QA14 E3");
  assertClose((1 / 6) * 3000, 500, "QA14 E4");
  assertClose(12 + 1 + 1 / 4, 13.25, "QA14 E5");
  assertClose((12 * 15 * 6 / 180) * 300 / (10 * 9), 20, "QA14 E6");

  // MCQs 1-22
  assertMcqOption(QA_14, 1, String(lcm(20, 30) / (3 + 2)));
  assertMcqOption(QA_14, 2, String(lcm(6, 10) / (5 - 3)));
  assertMcqOption(QA_14, 3, String(lcm3(10, 12, 15) / (6 + 5 + 4)));
  assertMcqOption(QA_14, 4, String((3 * 14) / 2));
  assertMcqOption(QA_14, 5, String((8 * 15) / 12));
  assertMcqOption(QA_14, 6, String((12 * 5) / 3));
  assertMcqOption(QA_14, 7, "3 : 1");
  assertClose(3 + (36 - 3 * 5) / 2, 13.5, "QA14 Q8");
  assertMcqOption(QA_14, 8, "13.5");
  assertClose((24 + 3 * 1) / 3, 9, "QA14 Q9");
  assertMcqOption(QA_14, 9, "9 days");
  assertClose(30 * (2 / 3), 20, "QA14 Q10");
  assertMcqOption(QA_14, 10, "20 days");
  assertClose(60 / ((5 + 4 + 3) / 2), 10, "QA14 Q11");
  assertMcqOption(QA_14, 11, "10 days");
  assertClose(60 / (6 - 4), 30, "QA14 Q12");
  assertMcqOption(QA_14, 12, "30 days");
  assertClose((200 * 18 * 10 * 6) / (15 * 12 * 8), 150, "QA14 Q13");
  assertMcqOption(QA_14, 13, "150 chairs");
  assertClose((3 / 6) * 4200, 2100, "QA14 Q14");
  assertMcqOption(QA_14, 14, "2,100");
  assertClose((3 * 28) / (4 + 3), 12, "QA14 Q15");
  assertMcqOption(QA_14, 15, "12 days");
  assertClose(10 + 1 / 4, 10.25, "QA14 Q16");
  assertMcqOption(QA_14, 16, "10 1/4");
  assertClose((60 / (7 + 8)) * 2, 8, "QA14 Q17");
  assertMcqOption(QA_14, 17, "8 days");
  assertClose(100 / 8, 12.5, "QA14 Q18");
  assertMcqOption(QA_14, 18, "12.5");
  assertClose((15 * 24) / 24, 15, "QA14 Q19");
  assertMcqOption(QA_14, 19, "15 days");
  assertClose(1 / 6 + 1 / 12, 1 / 4, "QA14 Q20");
  assertMcqOption(QA_14, 20, "12 days");
  assertClose((30 * 25) / 15 - 30, 20, "QA14 Q21");
  assertMcqOption(QA_14, 21, "20 workers");
  assertClose(((6 + 3 * 2) / 30) * 3600, 1440, "QA14 Q22");
  assertMcqOption(QA_14, 22, "1,440");

  // --- QA_15: Pipes & Cisterns ---
  assertClose(lcm(10, 15) / (3 - 2), 30, "QA15 E1");
  assertClose(lcm(12, 18) / (3 + 2), 7.2, "QA15 E2");
  assertClose(lcm(6, 8) / (4 - 3), 24, "QA15 E3");
  assertClose(5 + (60 - 25) / 7, 10, "QA15 E4");
  assertClose(9 * 2 + 1, 19, "QA15 E5");
  assertClose(36 * 60 * 4, 8640, "QA15 E6");

  assertMcqOption(QA_15, 1, "12 hours");
  assertMcqOption(QA_15, 2, "24 hours");
  assertClose(lcm3(15, 20, 10) / (4 + 3 - 6), 60, "QA15 Q3");
  assertMcqOption(QA_15, 3, "60 min");
  assertMcqOption(QA_15, 4, "1/3");
  assertMcqOption(QA_15, 5, "5 min");
  assertClose(lcm(8, 12) / (3 - 2), 24, "QA15 Q6");
  assertMcqOption(QA_15, 6, "24 hours");
  assertClose(lcm3(12, 16, 24) / (4 + 3 - 2), 9.6, "QA15 Q7");
  assertMcqOption(QA_15, 7, "9 h 36 min");
  assertClose((60 - 28) / 3, 10 + 2 / 3, "QA15 Q8");
  assertMcqOption(QA_15, 8, "10 min 40 sec");
  assertClose(24 / (1 + 2), 8, "QA15 Q9");
  assertMcqOption(QA_15, 9, "8 min");
  assertClose(lcm3(10, 12, 20) / (6 + 5 - 3), 7.5, "QA15 Q10");
  assertMcqOption(QA_15, 10, "7.5 hours");
  assertClose(24 * 60 * 6, 8640, "QA15 Q11");
  assertMcqOption(QA_15, 11, "8,640 L");
  assertClose((0.4 * 30) / (5 - 3), 6, "QA15 Q12");
  assertMcqOption(QA_15, 12, "6 min");
  assertClose(3 + (45 - 9) / 2, 21, "QA15 Q13");
  assertMcqOption(QA_15, 13, "21 min");
  assertClose(6 + (60 - 24) / 5, 13.2, "QA15 Q14");
  assertMcqOption(QA_15, 14, "13 h 12 min");
  assertClose(10 * 2 + 1, 21, "QA15 Q15");
  assertMcqOption(QA_15, 15, "21 hours");
  assertClose(17 * 3 + 2, 53, "QA15 Q16");
  assertMcqOption(QA_15, 16, "53 min");
  assertClose(6 + 12, 18, "QA15 Q17");
  assertMcqOption(QA_15, 17, "18 hours");
  assertClose((72 - 12 * 4) / 3, 8, "QA15 Q18");
  assertMcqOption(QA_15, 18, "8 min");
  assertClose(1 / 10 + 1 / 15, 1 / 6, "QA15 Q19");
  assertMcqOption(QA_15, 19, "10 hours");
  assertClose(40 / (1 + 4), 8, "QA15 Q20");
  assertMcqOption(QA_15, 20, "8 min");

  // --- QA_16: Time, Speed & Distance ---
  assertClose(72 * (5 / 18) * 25, 500, "QA16 E1");
  assertClose((2 * 40 * 60) / (40 + 60), 48, "QA16 E2");
  assertClose((5 * 6) / (6 - 5) * (10 / 60), 5, "QA16 E3");
  assertClose(3 * 20, 60, "QA16 E4");
  assertClose(1200 / 20, 60, "QA16 E5a");
  assertClose(1200 / 4, 300, "QA16 E5b");
  assertClose(1000 - 800 * (7 / 8), 300, "QA16 E6");

  assertMcqOption(QA_16, 1, "25 m/s");
  assertMcqOption(QA_16, 2, "54 km/h");
  assertMcqOption(QA_16, 3, "60 km/h");
  assertMcqOption(QA_16, 4, "30 km");
  assertClose((2 * 30 * 60) / 90, 40, "QA16 Q5");
  assertMcqOption(QA_16, 5, "40 km/h");
  assertMcqOption(QA_16, 6, "50 s");
  assertMcqOption(QA_16, 7, "60 min");
  assertClose((2 * 40 + 3 * 60) / 5, 52, "QA16 Q8");
  assertMcqOption(QA_16, 8, "52 km/h");
  assertClose((4 * 5) / 1 * (15 / 60), 5, "QA16 Q9");
  assertMcqOption(QA_16, 9, "5 km");
  assertClose(((54 - 45) / 54) * 60, 10, "QA16 Q10");
  assertMcqOption(QA_16, 10, "10 min");
  assertClose((0.2 / 2) * 60, 6, "QA16 Q11");
  assertMcqOption(QA_16, 11, "6 min");
  assertClose(300 / (120 / 60 + 180 / 45), 50, "QA16 Q12");
  assertMcqOption(QA_16, 12, "50 km/h");
  assertMcqOption(QA_16, 13, "60 min");
  assertClose(9 + 50 / 25, 11, "QA16 Q14");
  assertMcqOption(QA_16, 14, "11:00 AM");
  assertClose(360 / (400 / 8 + 10), 6, "QA16 Q15");
  assertMcqOption(QA_16, 15, "6 m/s");
  assertClose(8 + (450 - 60) / 130, 11, "QA16 Q16");
  assertMcqOption(QA_16, 16, "11:00 AM");
  assertClose(lcm3(180, 120, 72), 360, "QA16 Q17");
  assertMcqOption(QA_16, 17, "360 s");
  assertMcqOption(QA_16, 18, "2 points");
  assertClose(60 * 4 + 40 * 3, 360, "QA16 Q19");
  assertMcqOption(QA_16, 19, "240 km");
  assertClose(1000 - 1000 * (810 / 900), 100, "QA16 Q20");
  assertMcqOption(QA_16, 20, "100 m");
  assertClose(180 / (3 + 2 + 1), 30, "QA16 Q21");
  assertMcqOption(QA_16, 21, "30 km/h");
  assertClose(60 / Math.sqrt(9 / 4), 40, "QA16 Q22");
  assertMcqOption(QA_16, 22, "40 km/h");

  // --- QA_17: Problems on Trains ---
  assertClose(180 / (54 * 5 / 18), 12, "QA17 E1");
  assertClose((200 + 300) / (72 * 5 / 18), 25, "QA17 E2");
  assertClose(150 / 10, 15, "QA17 E3");
  assertClose((140 + 160) / (108 * 5 / 18), 10, "QA17 E4");
  assertClose(200 / (36 * 5 / 18), 20, "QA17 E5");
  assertClose((320 - 50) / 90, 3, "QA17 E6");

  assertMcqOption(QA_17, 1, "10 s");
  assertClose((240 / 16) * (18 / 5), 54, "QA17 Q2");
  assertMcqOption(QA_17, 2, "54 km/h");
  assertClose((180 + 220) / (36 * 5 / 18), 40, "QA17 Q3");
  assertMcqOption(QA_17, 3, "40 s");
  assertClose((300 + 200) / (90 * 5 / 18), 20, "QA17 Q4");
  assertMcqOption(QA_17, 4, "20 s");
  assertMcqOption(QA_17, 5, "240 m");
  assertClose(18 * 15 - 120, 150, "QA17 Q6");
  assertMcqOption(QA_17, 6, "150 m");
  assertClose((160 / 8) * 20 - 160, 240, "QA17 Q7");
  assertMcqOption(QA_17, 7, "240 m");
  assertClose(360 / ((45 + 63) * 5 / 18), 12, "QA17 Q8");
  assertMcqOption(QA_17, 8, "12 s");
  assertClose(400 / ((72 - 54) * 5 / 18), 80, "QA17 Q9");
  assertMcqOption(QA_17, 9, "80 s");
  assertClose(160 / ((64 + 8) * 5 / 18), 8, "QA17 Q10");
  assertMcqOption(QA_17, 10, "8 s");
  assertClose(150 / ((60 - 6) * 5 / 18), 10, "QA17 Q11");
  assertMcqOption(QA_17, 11, "10 s");
  assertClose((240 / 16) * (18 / 5), 54, "QA17 Q12");
  assertMcqOption(QA_17, 12, "54 km/h");
  assertClose(25 * 15 - 200, 175, "QA17 Q13");
  assertMcqOption(QA_17, 13, "175 m");
  assertClose(((60 - 45) / 60) * 60, 15, "QA17 Q14");
  assertMcqOption(QA_17, 14, "15 min");
  assertClose(210 / ((78 - 42) * 5 / 18), 21, "QA17 Q15");
  assertMcqOption(QA_17, 15, "21 s");
  assertClose(((54 + 36) * 5 / 18) * 8, 200, "QA17 Q16");
  assertMcqOption(QA_17, 16, "200 m");
  assertClose((36 * 5) / 2, 90, "QA17 Q17");
  assertMcqOption(QA_17, 17, "90 m");
  assertClose(7 + (320 - 60) / 130, 9, "QA17 Q18");
  assertMcqOption(QA_17, 18, "9:00 AM");
  assertClose((2 * 6 * 9) / (6 + 9), 7.2, "QA17 Q19");
  assertMcqOption(QA_17, 19, "7.2 s");
  assertClose((2 * 4 * 6) / (6 - 4), 24, "QA17 Q20");
  assertMcqOption(QA_17, 20, "24 s");

  // --- QA_18: Boats & Streams ---
  assertClose(45 / 15 + 45 / 9, 8, "QA18 E1");
  assertClose((12 + 6) / 2, 9, "QA18 E2u");
  assertClose((12 - 6) / 2, 3, "QA18 E2v");
  assertClose(24 / 12 + 24 / 8, 5, "QA18 E3");
  assertClose((100 - 4) / 10, 9.6, "QA18 E4");
  assertClose((72 * 2) / 6, 24, "QA18 E5");
  assertClose(((2 + 1) / (2 - 1)) * 3, 9, "QA18 E6");

  assertMcqOption(QA_18, 1, "18 km/h");
  assertMcqOption(QA_18, 2, "30 km");
  assertMcqOption(QA_18, 3, "13 km/h");
  assertMcqOption(QA_18, 4, "4 km/h");
  assertClose((12 + 4) / 2, 8, "QA18 Q5");
  assertMcqOption(QA_18, 5, "8 km/h");
  assertClose(15 - 6, 9, "QA18 Q6");
  assertMcqOption(QA_18, 6, "9 km/h");
  assertClose(30 / 10 + 30 / 6, 8, "QA18 Q7");
  assertMcqOption(QA_18, 7, "8 hours");
  assertClose(32 / 16 + 32 / 8, 6, "QA18 Q8");
  assertMcqOption(QA_18, 8, "32 km");
  assertClose((100 - 16) / 10, 8.4, "QA18 Q9");
  assertMcqOption(QA_18, 9, "8.4 km/h");
  assertClose(72 / 8 - 72 / 12, 3, "QA18 Q10");
  assertMcqOption(QA_18, 10, "72 km");
  assertClose((10 - 4) / 2, 3, "QA18 Q11");
  assertMcqOption(QA_18, 11, "3 km/h");
  assertClose(12 / ((3 + 1) / (3 - 1)), 6, "QA18 Q12");
  assertMcqOption(QA_18, 12, "6 km/h");
  assertClose(8 / 8 + 8 / 4, 3, "QA18 Q13");
  assertMcqOption(QA_18, 13, "8 km");
  assertClose(24 / 7.5, 3.2, "QA18 Q14");
  assertMcqOption(QA_18, 14, "3 h 12 min");
  assertClose(32 / 8 + 36 / 12, 7, "QA18 Q15a");
  assertClose(40 / 8 + 48 / 12, 9, "QA18 Q15b");
  assertMcqOption(QA_18, 15, "10 km/h");
  assertClose(24 / 6 + 28 / 14, 6, "QA18 Q16a");
  assertClose(30 / 6 + 21 / 14, 6.5, "QA18 Q16b");
  assertMcqOption(QA_18, 16, "4 km/h");
  assertClose(48 / 8 + 48 / 6, 14, "QA18 Q17");
  assertMcqOption(QA_18, 17, "1 km/h");
  assertClose(36 / 12 + 36 / 8, 7.5, "QA18 Q18");
  assertMcqOption(QA_18, 18, "2 km/h");
  assertClose(36 / 14.4 + 24 / 9.6, 5, "QA18 Q19");
  assertMcqOption(QA_18, 19, "12 km/h");
  assertClose(180 / 18 + 90 / 10, 19, "QA18 Q20");
  assertMcqOption(QA_18, 20, "180 km");

  return true;
}

export default [QA_14, QA_15, QA_16, QA_17, QA_18];
