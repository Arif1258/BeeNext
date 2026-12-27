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
    assert.equal(ansCounts[k], 5, `${cfg.filename}: expected 5 '${k}' answers, got ${ansCounts[k]}`);
  }
  if (expectedDifficultyCounts) {
    assert.deepEqual(lvlCounts, expectedDifficultyCounts, `${cfg.filename}: difficulty mismatch`);
  }
  // Check folderLabel <= 22 chars
  assert.ok(cfg.folderLabel.length <= 22, `${cfg.filename}: folderLabel too long (${cfg.folderLabel.length})`);
  // Check no nested == inside ** or ** inside == (pair-wise scan avoids cross-span false positives)
  const checkText = (val, loc) => {
    if (typeof val === "string") {
      const spans = val.match(/\*\*[^*]+\*\*|==(?:(?!==).)+==/g) || [];
      for (const sp of spans) {
        if (sp.startsWith("**")) {
          const inner = sp.slice(2, -2);
          assert.ok(!inner.includes("=="), `${cfg.filename} ${loc}: nested == inside ** (${sp})`);
        } else if (sp.startsWith("==")) {
          const inner = sp.slice(2, -2);
          assert.ok(!inner.includes("**"), `${cfg.filename} ${loc}: nested ** inside == (${sp})`);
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

// Compute exact integer age on a cutoff date [year, month(1-12), day(1-31)]
function exactAgeOn(dob, cutoff) {
  const [by, bm, bd] = dob;
  const [cy, cm, cd] = cutoff;
  let age = cy - by;
  if (cm < bm || (cm === bm && cd < bd)) age -= 1;
  return age;
}

// Exact shared eligibility evaluator for LR_19 Q1..Q10 (Graduate Analyst Recruitment)
// Reference date: July 1, 2026
const ANALYST_CUTOFF = [2026, 7, 1];
function evalAnalystCandidate(c) {
  // C1: Graduate degree with >= 60% marks (c.gradPct, null if missing)
  // C2: Age between 21 and 28 inclusive on July 1, 2026 (c.dob, null if missing)
  // C3: Minimum 2 years full-time experience in analytics/IT (c.expYrs, null if missing)
  // C4: Online aptitude test score > 70 out of 100 (STRICT >70!) (c.testScore, null if missing)
  // C5: Willing to relocate (c.relocate: true/false/null)
  // E1: Fails ONLY C3 (expYrs < 2), BUT has a PG Diploma in Data Science (c.pgDiploma === true) -> Refer to VP Analytics
  // E2: Fails ONLY C1 (55 <= gradPct < 60), BUT has >= 4 years experience (c.expYrs >= 4) -> Refer to Recruitment Director
  const evalCond = (val, test) => (val === null || val === undefined ? "MISSING" : test(val) ? "PASS" : "FAIL");
  const age = c.dob ? exactAgeOn(c.dob, ANALYST_CUTOFF) : null;

  const c1 = evalCond(c.gradPct, (v) => v >= 60);
  const c2 = evalCond(age, (v) => v >= 21 && v <= 28);
  const c3 = evalCond(c.expYrs, (v) => v >= 2);
  const c4 = evalCond(c.testScore, (v) => v > 70);
  const c5 = evalCond(c.relocate, (v) => v === true);

  const statuses = { c1, c2, c3, c4, c5 };
  const fails = Object.entries(statuses).filter(([, s]) => s === "FAIL").map(([k]) => k);
  const missing = Object.entries(statuses).filter(([, s]) => s === "MISSING").map(([k]) => k);

  // Hard unrecoverable failures: failing c2, c4, or c5 ALWAYS rejects immediately
  if (fails.includes("c2") || fails.includes("c4") || fails.includes("c5")) return "Rejected";
  // Failing 2 or more conditions rejects immediately (exceptions cover only ONE failure)
  if (fails.length >= 2) return "Rejected";

  if (fails.length === 1) {
    const f = fails[0];
    if (f === "c3") {
      if (missing.length > 0) return "Data Inadequate";
      if (c.pgDiploma === true) return "Refer to VP Analytics";
      if (c.pgDiploma === null || c.pgDiploma === undefined) return "Data Inadequate";
      return "Rejected";
    }
    if (f === "c1") {
      if (missing.length > 0) return "Data Inadequate";
      if (c.gradPct >= 55 && c.expYrs >= 4) return "Refer to Recruitment Director";
      return "Rejected";
    }
  }

  // Zero definite fails
  if (missing.length > 0) return "Data Inadequate";
  return "Selected";
}

// Helper for LR_20 3-set region counting
function venn3Summary(r) {
  // r = { onlyA, onlyB, onlyC, abOnly, acOnly, bcOnly, all3, total }
  const union = r.onlyA + r.onlyB + r.onlyC + r.abOnly + r.acOnly + r.bcOnly + r.all3;
  const none = r.total !== undefined ? r.total - union : undefined;
  const A = r.onlyA + r.abOnly + r.acOnly + r.all3;
  const B = r.onlyB + r.abOnly + r.bcOnly + r.all3;
  const C = r.onlyC + r.acOnly + r.bcOnly + r.all3;
  const AB = r.abOnly + r.all3;
  const AC = r.acOnly + r.all3;
  const BC = r.bcOnly + r.all3;
  const exact1 = r.onlyA + r.onlyB + r.onlyC;
  const exact2 = r.abOnly + r.acOnly + r.bcOnly;
  const atLeast2 = exact2 + r.all3;
  // Inclusion-Exclusion cross-check
  const ieUnion = A + B + C - AB - AC - BC + r.all3;
  assert.equal(ieUnion, union, "3-set inclusion-exclusion mismatch");
  assert.equal(exact2, AB + AC + BC - 3 * r.all3, "exact2 formula mismatch");
  assert.equal(atLeast2, AB + AC + BC - 2 * r.all3, "atLeast2 formula mismatch");
  assert.equal(exact1, A + B + C - 2 * (AB + AC + BC) + 3 * r.all3, "exact1 formula mismatch");
  return { union, none, A, B, C, AB, AC, BC, exact1, exact2, atLeast2 };
}

function solveFromTotals3(nA, nB, nC, nAB, nAC, nBC, nAll, total = undefined) {
  const abOnly = nAB - nAll;
  const acOnly = nAC - nAll;
  const bcOnly = nBC - nAll;
  const onlyA = nA - abOnly - acOnly - nAll;
  const onlyB = nB - abOnly - bcOnly - nAll;
  const onlyC = nC - acOnly - bcOnly - nAll;
  for (const [k, v] of Object.entries({ onlyA, onlyB, onlyC, abOnly, acOnly, bcOnly, all3: nAll })) {
    assert.ok(v >= 0, `Negative region ${k}=${v}`);
  }
  const summary = venn3Summary({ onlyA, onlyB, onlyC, abOnly, acOnly, bcOnly, all3: nAll, total });
  if (total !== undefined) assert.ok(summary.none >= 0, `Negative none=${summary.none}`);
  return { onlyA, onlyB, onlyC, abOnly, acOnly, bcOnly, all3: nAll, ...summary };
}

// Shared standard option arrays
const ARG_OPTS = [
  "Only Argument I is strong",
  "Only Argument II is strong",
  "Both Arguments I and II are strong",
  "Neither Argument I nor II is strong",
];

const COA_OPTS = [
  "Only Course of Action I follows",
  "Only Course of Action II follows",
  "Both Courses of Action I and II follow",
  "Neither Course of Action I nor II follows",
];

const CE_OPTS_STD = [
  "Statement I is the cause and Statement II is its effect",
  "Statement II is the cause and Statement I is its effect",
  "Both Statements I and II are independent causes",
  "Both Statements I and II are effects of a common cause",
];

const CE_OPTS_INDEP_EFF = [
  "Statement I is the cause and Statement II is its effect",
  "Statement II is the cause and Statement I is its effect",
  "Both Statements I and II are effects of independent causes",
  "Both Statements I and II are effects of a common cause",
];

// ===========================================================================
// MODULE 16: Statement and Arguments
// ===========================================================================

const LR_16 = {
  filename: "LR_16_Statement_and_Arguments.pdf",
  moduleTag: "MODULE 16",
  folderLabel: "16. Arguments",
  title: "Statement and Arguments",
  subtitle: "Separate strong, reason-backed arguments from emotional, extreme, or irrelevant opinions in policy debates.",
  keyOutcomes: [
    "Apply a 5-point checklist to judge whether an argument is objectively strong or weak",
    "Distinguish personal opinion from logical strength so both 'Yes' and 'No' sides can be valid",
    "Spot 6 classic weak-argument traps: emotion, bandwagon, vagueness, anecdotes, extremes, and tangents",
    "Evaluate real-world policy debates across education, transit, workplace, health, and environment",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Think like an impartial judge scoring debate points — never like a voter choosing your favourite side.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "In **Statement and Arguments** questions, you are given a policy question or proposal (the **Statement**) followed by two responses (**Argument I** and **Argument II**), each taking a `Yes` or `No` stance along with a supporting reason. Your job is NOT to decide whether the proposal itself should pass. Your job is to judge whether each given **reason** is logically **Strong** or **Weak**.",
    },
    {
      type: "text",
      text: "**Courtroom Analogy:** Imagine two skilled lawyers debating whether a city should ban single-use plastic bags. The lawyer arguing `Yes` presents verified waste-reduction and drainage benefits. The lawyer arguing `No` presents real cost impacts on small shops until affordable alternatives exist. Even though they disagree, ==both arguments are strong== because both are relevant, realistic, and backed by logical reasoning.",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "The 5-Gate Argument Strength Test",
      height: 70,
      note: "An argument must clear all relevant gates to earn the label STRONG. Failing even one critical gate usually drops it to WEAK.",
      steps: [
        { tag: "GATE 1", title: "Direct Link", sub: "Hits core question?" },
        { tag: "GATE 2", title: "Solid Reason", sub: "Explains WHY / impact?" },
        { tag: "GATE 3", title: "Feasible", sub: "Practical & realistic?" },
        { tag: "GATE 4", title: "Measured Tone", sub: "No extreme claim?" },
        { tag: "GATE 5", title: "Strong?", sub: "Pass -> STRONG", highlight: true },
      ],
    },
    {
      type: "heading",
      text: "What Makes an Argument Strong vs Weak?",
    },
    {
      type: "bullets",
      items: [
        "**Strong Argument:** Directly addresses the statement, provides a clear logical consequence or universal benefit/harm, is practical to implement, and stays within accepted general facts.",
        "**Weak Argument:** Relies on emotion, blind imitation of others, vague fears, a single isolated story, extreme all-or-nothing language, or simply repeats the statement without giving a reason.",
        "**Independence Rule:** Judge **Argument I** completely on its own, then reset your mind and judge **Argument II** completely on its own. Never reject II just because you liked I!",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "Standard 4-Option Format",
      items: [
        "**(A)** Only Argument I is strong",
        "**(B)** Only Argument II is strong",
        "**(C)** Both Arguments I and II are strong",
        "**(D)** Neither Argument I nor II is strong",
        "Note: Opposing stances (`Yes` and `No`) do NOT contradict strength — **(C)** is valid whenever both sides supply genuine logic!",
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Core Evaluation Rules & Filters",
      subtitle: "Five objective rules that eliminate guesswork and personal bias.",
      fullWidth: true,
    },
    {
      type: "formulas",
      fullWidth: true,
      items: [
        {
          name: "Rule 1: Direct Relevance & Proportionality",
          formula: "Argument addresses the EXACT subject and scale of the Statement",
          why: "If the statement asks about school uniforms, talking about teacher salaries misses the target completely.",
        },
        {
          name: "Rule 2: Universal / Broad Impact",
          formula: "Reason reflects a wide, repeatable consequence (not one isolated anecdote)",
          why: "One person getting a headache from screens does not justify banning computers for millions.",
        },
        {
          name: "Rule 3: Practical Feasibility & Cost Realism",
          formula: "Proposed action or counter-point works within real budgets, laws, and infrastructure",
          why: "An argument like 'Give every citizen a free helicopter to reduce traffic' collapses under basic feasibility.",
        },
        {
          name: "Rule 4: Clear Reasoning Over Restatements",
          formula: "Stance ('Yes'/'No') + Concrete Mechanism ('because X causes Y')",
          why: "'Yes, it is a great idea' or 'No, it is harmful' gives zero logical weight — it merely echoes the stance.",
        },
        {
          name: "Rule 5: Impartiality (Bias Firewall)",
          formula: "Test 'Yes' side strength INDEPENDENTLY of 'No' side strength",
          why: "Real debates have valid trade-offs (e.g., privacy vs convenience, cost vs quality). Agreeing with one never weakens the other.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Question Types & 5. Detailed Concept Explanations",
      subtitle: "Recognize every weak-argument trap and every policy-debate pattern at a glance.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "The 6 Classic Weak-Argument Red Flags",
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Trap Type", "Signal Words / Clues", "Example of a Weak Argument", "Why It Fails"],
      rows: [
        ["Bandwagon / Blind Imitation", "'Other countries do it', 'Everyone has it'", "'Yes, many developed nations use this rule.'", "Does not explain why it fits our context or what benefit it brings."],
        ["Emotional / Sentimental", "'Will break hearts', 'People love it'", "'No, students emotionally dislike morning drills.'", "Discomfort or sentiment alone is not a sound policy reason."],
        ["Extreme / Superfluous", "'Only way', 'Always', 'Never', 'Completely impossible'", "'Yes, this is the ONLY way to fix traffic forever.'", "Overstated absolute claims are rarely factually true."],
        ["Ambiguous / Vague", "'May cause trouble', 'Could hurt some people'", "'No, it might lead to unforeseen problems.'", "Zero concrete mechanism; every change has vague unknowns."],
        ["Single Anecdote", "'One shopkeeper said...', 'A neighbour once...'", "'No, one runner slipped on a wet track last week.'", "One rare event cannot invalidate a broad public policy."],
        ["Restatement / Off-Topic", "'Yes, it is good', unrelated claim", "'Yes, health is very important for everyone.'", "Empty platitude or misses the exact policy mechanism asked."],
      ],
      colWidths: [21, 22, 29, 28],
    },
    {
      type: "heading",
      text: "Question Sub-Types You Will Encounter",
    },
    {
      type: "bullets",
      items: [
        "**Yes vs No Trade-Off Debates:** One side cites a real benefit (e.g., safety, savings), the other cites a real drawback (e.g., cost, access). Often **Both Strong**!",
        "**One Strong vs One Trap:** Classic exam split where one side uses concrete logic and the other uses bandwagon, emotion, or exaggeration.",
        "**Double-Trap (Neither Strong):** Both arguments sound confident yet fail objectivity — e.g., one relies on 'other cities do it' while the other uses 'it is the only solution'.",
        "**Same-Stance Pairs:** Both Argument I and Argument II say `Yes` (or both say `No`) with two different reasons — test each independently! One may be strong and the other weak, or both may pass/fail.",
      ],
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Strong vs Weak Quick Contrast",
      items: [
        "**Weak Bandwagon:** 'Yes, Country X adopted a 4-day week.' (Why? Unstated!)",
        "**Strong Equivalent:** 'Yes, a 4-day week can lower commuting emissions and reduce employee burnout when output targets are maintained.' (Specific mechanism + clear scope!)",
        "**Weak Extreme:** 'No, remote work destroys ALL teamwork forever.'",
        "**Strong Equivalent:** 'No, fully remote teams often face slower onboarding and weaker informal mentoring for junior staff.'",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked debates progressing from Easy single-trap cases to Hard balanced trade-offs.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "Simple Bandwagon Trap",
          level: "Easy",
          q: "Statement: Should public libraries extend reading hours until 10 PM?\nI. Yes, working professionals and students often get free time only in the evening.\nII. Yes, several famous cities abroad keep their libraries open late.",
          steps: [
            "**Test Argument I:** Directly relevant? Yes. Concrete benefit for a large group (workers and students)? Yes. Realistic? Yes -> **STRONG**.",
            "**Test Argument II:** Uses blind imitation ('cities abroad do it') without explaining any benefit or local need -> **WEAK (Bandwagon)**.",
          ],
          ans: "Only Argument I is strong",
        },
        {
          title: "Extreme Claim vs Concrete Concern",
          level: "Easy",
          q: "Statement: Should school canteens stop selling sugary soft drinks?\nI. No, banning soft drinks will completely ruin the national economy.\nII. Yes, lowering daily sugar intake helps prevent childhood obesity and dental decay.",
          steps: [
            "**Test Argument I:** Grossly exaggerated scope — school canteens represent a tiny fraction of total beverage sales; 'completely ruin the economy' is false -> **WEAK (Extreme)**.",
            "**Test Argument II:** Directly tied to student health with well-established medical reasoning -> **STRONG**.",
          ],
          ans: "Only Argument II is strong",
        },
        {
          title: "Genuine Two-Sided Trade-Off",
          level: "Medium",
          q: "Statement: Should city centres charge a congestion fee for private cars during peak hours?\nI. Yes, higher driving costs encourage public transit use and ease rush-hour traffic and pollution.\nII. No, workers without reliable bus or metro access near their homes would face an unfair financial burden.",
          steps: [
            "**Test Argument I:** Addresses traffic and air quality through a standard economic mechanism (pricing peak demand) -> **STRONG**.",
            "**Test Argument II:** Identifies a real equity and feasibility flaw (unequal transit access hurts lower-income commuters) -> **STRONG**.",
            "Remember: opposing `Yes`/`No` stances do NOT cancel each other out when both give solid reasoning.",
          ],
          ans: "Both Arguments I and II are strong",
        },
        {
          title: "Spotting Double Weakness",
          level: "Medium",
          q: "Statement: Should college attendance be made optional for all undergraduate courses?\nI. Yes, some students find early morning lectures boring.\nII. No, attending every lecture is the only way anyone in the world can ever learn a subject.",
          steps: [
            "**Test Argument I:** Subjective emotional preference ('boring') is not a strong academic policy reason -> **WEAK (Sentiment)**.",
            "**Test Argument II:** False absolute claim ('the only way anyone... ever') ignores self-study, labs, and recorded materials -> **WEAK (Extreme)**.",
          ],
          ans: "Neither Argument I nor II is strong",
        },
        {
          title: "Single Anecdote & Hidden Vagueness",
          level: "Hard",
          q: "Statement: Should hospitals adopt digital health records across all departments?\nI. No, one clinic experienced a two-hour computer freeze last summer.\nII. Yes, instant record sharing reduces repeat diagnostic tests and lowers medication errors during emergencies.",
          steps: [
            "**Test Argument I:** Cites a single isolated incident (one clinic, two hours) to reject a nationwide system -> **WEAK (Anecdote)**.",
            "**Test Argument II:** States concrete, broad clinical benefits (fewer repeat tests, lower error risk in emergencies) -> **STRONG**.",
            "Notice how mentioning a realistic risk ('cybersecurity breaches require strong encryption') would have been strong, whereas a single glitch anecdote is weak.",
          ],
          ans: "Only Argument II is strong",
        },
        {
          title: "Two Subtle Trade-Offs (Nuanced Tone)",
          level: "Hard",
          q: "Statement: Should universities allow open-book exams for final-year engineering courses?\nI. Yes, open-book tests mirror real engineering work and reward analysis over rote memorization.\nII. No, without strict question redesign, students may simply copy notes and score poorly on foundational recall.",
          steps: [
            "**Test Argument I:** Ties exam format directly to real-world professional skills and deeper reasoning -> **STRONG**.",
            "**Test Argument II:** Raises a specific, practical implementation risk (question design + foundational recall trade-off) rather than vague fear -> **STRONG**.",
            "Notice the measured qualifier ('without strict question redesign') — well-scoped caution strengthens an argument!",
          ],
          ans: "Both Arguments I and II are strong",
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
      subtitle: "Fast debate-scoring reflexes paired with the exact biases that cost easy marks.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Strip the 'Yes/No' label first:** Read only the reason after the comma. Ask: 'Is this factually relevant and specific?'",
        "**Apply the 'So What?' test:** If your brain replies 'So what? Why does that matter?' (like 'other countries do it'), the argument is **Weak**.",
        "**Scan for absolute words:** Flag `only`, `never`, `always`, `all`, `completely`, `everybody` — verify immediately if a simple counterexample breaks them.",
        "**Check scope proportionality:** Match the size of the harm/benefit to the size of the policy (local rule != national collapse).",
        "**Look for the mechanism:** Strong reasons connect Action -> Mechanism -> Clear Outcome (e.g., fee -> shifts demand -> less congestion).",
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
        "**Voting with personal beliefs:** Picking 'Only I' because you personally support the policy — even when Argument II gives an equally valid drawback.",
        "**Assuming Yes and No cannot both be strong:** Option **(C)** is very common in balanced policy questions!",
        "**Rewarding polite or patriotic wording:** A noble slogan ('Yes, for a brighter future') with no mechanism is still **Weak**.",
        "**Punishing cautious language:** Words like `often`, `may reduce`, or `without proper safeguards` make an argument *more* accurate, not vague — unlike 'might cause some unknown issues'.",
        "**Judging Argument II against Argument I:** Always test each argument directly against the **Statement**, never against the other argument.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["What You See in the Argument", "Instant Classification", "Why / Quick Sanity Check"],
      rows: [
        ["Concrete benefit/harm + clear mechanism + realistic", "STRONG", "Answers 'how?' and 'who benefits or gets hurt?'."],
        ["'Other countries / big companies do it' (no reason)", "WEAK (Bandwagon)", "Imitation without explaining local fit or results."],
        ["'It is the ONLY solution / will destroy EVERYTHING'", "WEAK (Extreme)", "Check if one simple counterexample disproves it."],
        ["'One person once faced an issue'", "WEAK (Anecdote)", "Too narrow to drive a broad policy rule."],
        ["'People feel sad / don't like waking up early'", "WEAK (Emotion)", "Personal dislike alone is not logical evidence."],
        ["'Yes, it is definitely a very good decision'", "WEAK (Restatement)", "Repeats the stance with zero new reasoning."],
      ],
      colWidths: [34, 24, 42],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Statement: Should all metropolitan buses be converted to electric buses within five years?\nI. Yes, electric buses cut tailpipe emissions and lower urban air pollution significantly.\nII. Yes, a neighbouring continent recently launched a campaign promoting electric buses.",
      options: ARG_OPTS,
      ans: "A",
      sol: "Argument I gives a direct, measurable environmental benefit backed by clear cause and effect (no tailpipe exhaust -> cleaner city air), so it is STRONG. Argument II merely copies another region without explaining benefits or local feasibility (bandwagon fallacy), so it is WEAK.",
    },
    {
      level: "Easy",
      q: "Statement: Should mobile phones be banned inside school classrooms during teaching hours?\nI. No, teenagers really enjoy checking social media updates between chapters.\nII. Yes, removing phones minimizes distractions and improves student focus on lessons.",
      options: ARG_OPTS,
      ans: "B",
      sol: "Argument I relies purely on personal enjoyment/sentiment rather than educational value, so it is WEAK. Argument II directly links the classroom rule to the core goal of schooling (focus and learning), so it is STRONG.",
    },
    {
      level: "Easy",
      q: "Statement: Should governments invest more in rural primary healthcare clinics?\nI. Yes, accessible clinics enable early treatment and reduce costly emergency travel to cities.\nII. No, rural citizens can always walk fifty kilometres to the nearest city hospital.",
      options: ARG_OPTS,
      ans: "A",
      sol: "Argument I states a practical, broad health and cost benefit, so it is STRONG. Argument II is completely unrealistic and unfeasible (expecting sick patients to walk fifty kilometres), so it is WEAK.",
    },
    {
      level: "Easy",
      q: "Statement: Should companies introduce a clear right-to-disconnect policy outside work hours?\nI. Yes, uninterrupted rest lowers employee burnout and supports long-term productivity.\nII. No, urgent incidents in global client operations sometimes require after-hours coordination.",
      options: ARG_OPTS,
      ans: "C",
      sol: "Argument I presents a well-founded human-health and productivity benefit (STRONG). Argument II highlights a legitimate operational constraint for global teams needing occasional emergency contact (STRONG). Both sides give valid, relevant trade-offs.",
    },
    {
      level: "Easy",
      q: "Statement: Should public parks charge a high entry fee of Rs. 500 per visit?\nI. Yes, making parks expensive is the only way citizens will ever respect cleanliness.\nII. Yes, every tourist abroad loves paying luxury fees to sit on grass.",
      options: ARG_OPTS,
      ans: "D",
      sol: "Argument I makes an extreme, false claim ('only way' — awareness, bins, and modest fines also work), so it is WEAK. Argument II uses an unsupported, sarcastic generalization/bandwagon claim, so it is WEAK.",
    },
    {
      level: "Easy",
      q: "Statement: Should mandatory helmet laws be strictly enforced for both riders on a two-wheeler?\nI. No, helmets sometimes mess up a rider's hairstyle during morning commutes.\nII. Yes, wearing certified helmets substantially lowers the risk of fatal head injuries in crashes.",
      options: ARG_OPTS,
      ans: "B",
      sol: "Argument I puts minor cosmetic inconvenience above human life — clearly trivial and WEAK. Argument II cites a direct, proven life-saving outcome proportional to the rule, so it is STRONG.",
    },
    {
      level: "Easy",
      q: "Statement: Should every student be taught basic personal finance in high school?\nI. Yes, understanding budgeting, saving, and interest prevents costly debt mistakes in adulthood.\nII. Yes, everyone knows that money matters a lot in life.",
      options: ARG_OPTS,
      ans: "A",
      sol: "Argument I gives concrete skills (budgeting, saving, interest) linked to a real outcome (avoiding debt), so it is STRONG. Argument II is a vague truism/platitude that fails to explain why teaching it as a school subject is effective, so it is WEAK.",
    },
    {
      level: "Medium",
      q: "Statement: Should plastic shopping bags be completely banned from grocery stores immediately?\nI. Yes, plastic bags clog urban drains and persist in landfills and waterways for decades.\nII. No, an immediate ban without affordable cloth or paper substitutes would disrupt small vendors and daily shoppers.",
      options: ARG_OPTS,
      ans: "C",
      sol: "Argument I presents serious, concrete environmental and civic harms caused by plastic bags (STRONG). Argument II highlights a genuine practical transition constraint (lack of affordable substitutes harming small vendors) (STRONG). Both sides are relevant and reasoned.",
    },
    {
      level: "Medium",
      q: "Statement: Should cities replace all street intersections with flyovers to cut traffic jams?\nI. Yes, separating crossing lanes completely eliminates every traffic problem in the entire nation forever.\nII. No, flyovers require huge capital budgets and often shift congestion downstream to the next bottleneck.",
      options: ARG_OPTS,
      ans: "B",
      sol: "Argument I uses extreme, unrealistic absolutes ('every traffic problem... forever'), making it WEAK. Argument II gives a realistic urban-planning and budget objection (high cost plus downstream bottlenecks), making it STRONG.",
    },
    {
      level: "Medium",
      q: "Statement: Should employers use automated screening tools for the first round of hiring?\nI. Yes, high-volume teams can filter thousands of applications faster and standardize initial checks.\nII. No, biased training data can unfairly filter out qualified candidates from non-traditional backgrounds.",
      options: ARG_OPTS,
      ans: "C",
      sol: "Argument I identifies a clear operational advantage (speed and consistency at high volume) (STRONG). Argument II identifies a well-known fairness and accuracy risk (historical bias in training data) (STRONG). Both are solid, measured arguments.",
    },
    {
      level: "Medium",
      q: "Statement: Should all newspapers stop printing physical editions and move strictly online?\nI. No, my grandfather prefers holding paper every Sunday morning.\nII. Yes, digital publishing is fashionable and modern websites look cool.",
      options: ARG_OPTS,
      ans: "D",
      sol: "Argument I relies on a single personal anecdote (one family member's preference), so it is WEAK. Argument II appeals to superficial fashion ('looks cool') instead of real cost, access, or environmental reasoning, so it is WEAK.",
    },
    {
      level: "Medium",
      q: "Statement: Should universities make a six-month industry internship mandatory before graduation?\nI. Yes, real workplace exposure helps graduates bridge theoretical concepts and practical skills.\nII. No, small towns may lack enough internship seats, forcing students to incur heavy relocation expenses.",
      options: ARG_OPTS,
      ans: "C",
      sol: "Argument I directly connects internships to employability and applied learning (STRONG). Argument II points to a genuine logistical and equity constraint (unequal availability and relocation cost) (STRONG).",
    },
    {
      level: "Medium",
      q: "Statement: Should all street food stalls be closed down permanently to stop food poisoning?\nI. Yes, shutting them permanently ensures no citizen will ever fall ill from any meal again.\nII. No, one bad stall near a station got inspected last month, so nothing else needs to change.",
      options: ARG_OPTS,
      ans: "D",
      sol: "Argument I is both extreme and factually false (home and restaurant meals can also cause illness; regulation solves hygiene better than total closure), so it is WEAK. Argument II uses an illogical single-anecdote dismissal ('nothing needs to change'), so it is WEAK.",
    },
    {
      level: "Medium",
      q: "Statement: Should public libraries offer free Wi-Fi and shared laptops?\nI. Yes, digital access bridges the learning gap for low-income students preparing for exams and jobs.\nII. No, offering Wi-Fi might somehow create strange unknown problems in society.",
      options: ARG_OPTS,
      ans: "A",
      sol: "Argument I offers a concrete social and educational benefit (bridging the digital divide) (STRONG). Argument II uses pure vagueness ('strange unknown problems') without naming a single real risk, so it is WEAK.",
    },
    {
      level: "Hard",
      q: "Statement: Should national exams switch completely from pen-and-paper to computer-based tests?\nI. Yes, automated grading cuts result delays and enables randomized question sets to curb copying.\nII. No, power outages and limited computer centres in remote areas can disadvantage rural candidates.",
      options: ARG_OPTS,
      ans: "C",
      sol: "Argument I gives two concrete, directly relevant procedural benefits (faster grading and reduced cheating) (STRONG). Argument II raises a serious, practical infrastructure barrier (power and hardware inequity for rural test-takers) (STRONG).",
    },
    {
      level: "Hard",
      q: "Statement: Should governments subsidize rooftop solar panels for residential households?\nI. No, rooftop panels once cracked during a hailstorm at a single house in the hills.\nII. Yes, expanding household solar reduces peak grid load and lowers dependence on fossil fuels.",
      options: ARG_OPTS,
      ans: "B",
      sol: "Argument I generalizes from a single isolated weather incident rather than broad reliability data, so it is WEAK. Argument II directly states measurable grid and energy-transition benefits, so it is STRONG.",
    },
    {
      level: "Hard",
      q: "Statement: Should employers stop conducting annual performance reviews completely?\nI. Yes, one manager in a branch wrote a rushed review last year, so the entire system is broken.\nII. No, structured reviews give employees measurable feedback on strengths, goals, and promotion criteria.",
      options: ARG_OPTS,
      ans: "B",
      sol: "Argument I condemns an entire system based on a single isolated example (one rushed manager), making it WEAK (anecdote trap). Argument II presents concrete, relevant organizational benefits (measurable feedback, clear goals, fair promotion tracking), making it STRONG.",
    },
    {
      level: "Hard",
      q: "Statement: Should hospitals require written consent in plain language before any non-emergency procedure?\nI. Yes, plain-language consent helps patients understand risks and alternatives before deciding.\nII. No, doctors already wear white coats, so patients should never ask questions about medical procedures.",
      options: ARG_OPTS,
      ans: "A",
      sol: "Argument I directly promotes patient autonomy and informed decision-making with clear practical value (STRONG). Argument II appeals blindly to authority ('white coats') and uses an extreme directive ('never ask questions'), making it clearly WEAK.",
    },
    {
      level: "Hard",
      q: "Statement: Should high-rise apartment complexes be required to install rainwater harvesting systems?\nI. Yes, several neighbouring districts adopted this rule, so it must be copied here without checking local rainfall.\nII. Yes, capturing rooftop runoff guarantees that every river in the country will stop flooding forever.",
      options: ARG_OPTS,
      ans: "D",
      sol: "Even though rainwater harvesting can genuinely help groundwater recharge, we must evaluate the **given reasons** — not our background knowledge! Argument I commits the bandwagon fallacy (copying blindly without checking local conditions) -> WEAK. Argument II makes an absurd extreme claim ('every river... forever') -> WEAK.",
    },
    {
      level: "Hard",
      q: "Statement: Should city police install speed cameras across all major arterial roads?\nI. No, cameras violate the feeling of freedom that fast drivers love on empty midnight roads.\nII. No, a survey showed many drivers dislike receiving fine notices in the mail.",
      options: ARG_OPTS,
      ans: "D",
      sol: "Argument I treats the thrill of speeding above public road safety — invalid and emotional (WEAK). Argument II merely notes that offenders dislike penalties, which is true of every law and provides zero logical case against enforcement (WEAK).",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Test Dimension", "Marks a STRONG Argument", "Marks a WEAK Argument"],
      rows: [
        ["Relevance", "Hits the exact statement topic", "Tangential, vague, or restates the stance"],
        ["Evidence / Logic", "Clear Action -> Mechanism -> Outcome", "Bandwagon ('others do it') or emotion"],
        ["Scope", "Broad, repeatable impact", "Single anecdote or rare exception"],
        ["Feasibility", "Realistic budget, law, infrastructure", "Impossible or disproportionate remedy"],
        ["Tone", "Measured, accurate qualifiers", "Absolute words: only, always, never, all"],
      ],
      colWidths: [24, 38, 38],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "3-Second Final Check Before Clicking",
      items: [
        "Did you test **Argument I** and **Argument II** independently — ignoring your personal politics?",
        "Did you double-check whether opposing `Yes` / `No` stances BOTH gave solid reasons -> Option **(C)**?",
        "Did you reject any argument built on `only`, `forever`, `everyone does it`, or a single personal story?",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 17: Cause and Effect
// ===========================================================================

const LR_17 = {
  filename: "LR_17_Cause_and_Effect.pdf",
  moduleTag: "MODULE 17",
  folderLabel: "17. Cause & Effect",
  title: "Cause and Effect",
  subtitle: "Distinguish real causes from effects, common-cause twins, and unrelated coincidences using timeline and logic checks.",
  keyOutcomes: [
    "Apply the chronological test so a later event is never misclassified as a cause",
    "Distinguish immediate triggers from principal (root) causes in multi-step scenarios",
    "Avoid the correlation-vs-causation trap by spotting hidden common causes",
    "Classify all 5 classic two-statement relationships accurately under standard 4-option formats",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Cause always pushes the domino first; effect is the domino that falls second.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "In **Cause and Effect** questions, you read two factual statements (**Statement I** and **Statement II**) and determine how they are logically connected. One may trigger the other, both may share a single hidden cause, both may be separate causes, or both may be effects of completely unrelated causes.",
    },
    {
      type: "text",
      text: "**Summer Analogy (Correlation != Causation):** Suppose Statement I says *'Ice cream sales jumped sharply this month'* and Statement II says *'Swimming pool attendance jumped sharply this month.'* Eating ice cream does NOT force people into pools, and swimming does NOT force them to buy cones! Both rose together because of a **hidden third factor** — ==hot summer weather==. That makes them **effects of a common cause**.",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "The 4-Step Cause-Effect Decision Funnel",
      height: 70,
      note: "Always run Steps 1 -> 4 in order. Checking time order first eliminates half the wrong options in seconds.",
      steps: [
        { tag: "STEP 1", title: "Time Order", sub: "Which came first?" },
        { tag: "STEP 2", title: "Direct Link", sub: "Does A force B?" },
        { tag: "STEP 3", title: "Hidden Root", sub: "Shared 3rd factor?" },
        { tag: "STEP 4", title: "Classify", sub: "Cause vs Effect", highlight: true },
      ],
    },
    {
      type: "heading",
      text: "Key Definitions",
    },
    {
      type: "bullets",
      items: [
        "**Cause:** The event, condition, or action that logically precedes and produces an outcome.",
        "**Effect:** The consequence or result produced after a cause occurs.",
        "**Immediate Cause:** The final trigger that happens right before the effect (e.g., *a short-circuit spark* causing a fire).",
        "**Principal (Root) Cause:** The deeper underlying reason that made the problem likely (e.g., *years of worn-out wiring* left unreplaced).",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "Read the 4 Options Carefully!",
      items: [
        "Exams test **5** theoretical patterns, yet give **4** options per question.",
        "Common options include: (I causes II), (II causes I), (Both are **independent causes**), (Both are **effects of a common cause**), or (Both are **effects of independent causes**).",
        "Always check whether option (C) says *independent causes* or *effects of independent causes*!",
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Golden Rules & Diagnostic Checks",
      subtitle: "Four mental rules that expose false links and hidden roots immediately.",
      fullWidth: true,
    },
    {
      type: "formulas",
      fullWidth: true,
      items: [
        {
          name: "Rule 1: Chronological Precedence",
          formula: "Time(Cause) <= Time(Effect)  [Future NEVER causes the Past]",
          why: "If Statement I happened three days AFTER Statement II, Statement I cannot be the cause of Statement II.",
        },
        {
          name: "Rule 2: Necessity & Direct Mechanism ('So' Test)",
          formula: "Read: '[Cause], SO [Effect].' Does it sound natural & direct?",
          why: "Testing both directions ('I, so II' vs 'II, so I') quickly separates genuine causation from coincidence.",
        },
        {
          name: "Rule 3: Common-Cause Test (Third-Factor Check)",
          formula: "Ask: 'Did ONE single event X trigger BOTH I and II?'",
          why: "Whenever two outcomes move together in the same topic (weather, economy, crisis), check for a shared parent event before calling them unrelated.",
        },
        {
          name: "Rule 4: Causes vs Effects Distinction",
          formula: "Actions/Triggers -> CAUSES   |   Reactions/Outcomes -> EFFECTS",
          why: "Two unrelated *actions* (new tax + new train) are independent causes; two unrelated *complaints/results* (rise in malaria + rise in power cuts) are effects of independent causes.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. All 5 Relationship Types & 5. Deep Dive",
      subtitle: "Every possible pairing of two statements explained with clear examples.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.15,
      headers: ["Relationship Type", "Arrow Model", "Diagnostic Test", "Example Pair"],
      rows: [
        ["I causes II", "I -> II", "I happens first and directly drives II.", "I: Heavy monsoon flooded tracks. II: Local trains were cancelled."],
        ["II causes I", "II -> I", "II happens first and directly drives I.", "I: Petrol pump queues doubled. II: A fuel price hike was announced for midnight."],
        ["Independent causes", "I -> ?   |   II -> ?", "Two separate actions/triggers in different domains.", "I: City built a new metro line. II: University raised exam fees."],
        ["Effects of a common cause", "X -> I  and  X -> II", "Same root X explains both outcomes (I does not drive II).", "I: School attendance dropped. II: Bus ridership dropped during a 45°C heatwave."],
        ["Effects of independent causes", "X -> I  and  Y -> II", "Two outcomes/reactions with NO shared root.", "I: Vegetable prices jumped. II: Airport security wait times tripled."],
      ],
      colWidths: [22, 18, 28, 32],
    },
    {
      type: "heading",
      text: "Immediate Cause vs Principal Cause (Deep Dive)",
    },
    {
      type: "text",
      text: "Some questions give an **effect** first (e.g., *'A factory boiler exploded'*) and ask which of two events is the **immediate** vs **principal** cause. Use a reverse timeline: the event that happened *seconds before* the event is the **immediate trigger** (e.g., *pressure valve jammed while overheating*), whereas the structural failure that persisted for *months* is the **principal cause** (e.g., *management skipped mandatory safety inspections for two years*).",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Correlation vs Causation Trap",
      items: [
        "**Observation:** Cities with more firefighters also report more fire damage.",
        "**Wrong Conclusion:** Firefighters cause fire damage!",
        "**True Relation:** Bigger fires (common cause!) lead to BOTH more firefighters dispatched AND more damage.",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six walkthroughs covering all 5 relationships plus immediate vs principal cause.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "Direct Forward Link (I -> II)",
          level: "Easy",
          q: "I. A severe drought cut wheat harvests by 40% across major farming states.\nII. Flour mills raised the wholesale price of wheat flour by 25%.",
          steps: [
            "**Time check:** Poor harvest comes before wholesale price adjustments.",
            "**'So' test:** 'Drought cut wheat supply, SO mills raised flour prices.' Direct economic link (supply drop -> price rise)!",
            "**Reverse test:** Raising flour prices cannot cause a drought.",
          ],
          ans: "Statement I is the cause and Statement II is its effect",
        },
        {
          title: "Reverse Link (II -> I)",
          level: "Easy",
          q: "I. Many residents in the coastal town moved to higher-ground shelters overnight.\nII. Authorities issued a red cyclone alert warning of severe coastal flooding.",
          steps: [
            "**Time check:** Warning alerts trigger evacuations — not the other way round!",
            "**'So' test:** 'Authorities issued a red alert, SO residents moved to shelters.'",
          ],
          ans: "Statement II is the cause and Statement I is its effect",
        },
        {
          title: "Effects of a Common Cause",
          level: "Medium",
          q: "I. Sales of woollen jackets surged in the northern plains this week.\nII. Household electricity use for room heaters hit a seasonal high this week.",
          steps: [
            "**Direction test:** Buying jackets does NOT raise room-heater usage, and heater usage does NOT force jacket sales.",
            "**Common root check:** Did one single event cause BOTH? Yes — ==a sharp drop in winter temperatures (cold wave)==!",
          ],
          ans: "Both Statements I and II are effects of a common cause",
        },
        {
          title: "Effects of Independent Causes",
          level: "Medium",
          q: "I. Local dairy farmers reported a steep fall in milk deliveries due to a sudden cattle virus.\nII. Software firms announced delayed project releases after a global cloud-server outage.",
          steps: [
            "**Direct link check:** A cattle virus does not disrupt cloud servers, and cloud outages do not cut cow milk output.",
            "**Are these actions or outcomes?** Both are **negative outcomes (effects)** stemming from two totally separate root causes (cattle virus vs cloud outage).",
          ],
          ans: "Both Statements I and II are effects of independent causes",
        },
        {
          title: "Independent Causes (Unrelated Triggers)",
          level: "Hard",
          q: "I. The municipal council doubled fines for illegal street parking starting Monday.\nII. A private telecom provider launched a faster 5G fiber plan in the city.",
          steps: [
            "**Direct link check:** Parking fines and fiber plans have zero connection.",
            "**Nature check:** Both are **proactive decisions/triggers (causes)** rather than reactions to an earlier problem — unrelated independent causes.",
          ],
          ans: "Both Statements I and II are independent causes",
        },
        {
          title: "Immediate Cause vs Principal Cause",
          level: "Hard",
          q: "Effect: A passenger bus skidded off a highway bend at midnight.\nCandidate Causes:\nI. The driver abruptly slammed the brakes on a wet patch at 90 km/h.\nII. The bus operator had neglected worn-out tyre treads for over eight months.",
          steps: [
            "**Timeline:** Worn tyres persisted for 8 months (background failure -> **Principal / Root Cause**). Slamming the brakes on a wet patch occurred seconds before the skid (**Immediate Trigger**).",
            "Key takeaway: Read carefully whether a question asks for the *immediate* cause (I) or the *underlying principal* cause (II)!",
          ],
          ans: "I = Immediate cause; II = Principal (underlying) cause",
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
      subtitle: "Speed checks that separate real causation from look-alike coincidence.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Read with the word 'SO':** Say `'I, SO II'` and `'II, SO I'` aloud mentally. Only one real causal link sounds airtight.",
        "**Look for outcome verbs:** Words like *increased, dropped, cancelled, queued, protested, delayed* usually signal **EFFECTS** rather than root causes.",
        "**Spot policy/action verbs:** Words like *announced, imposed, launched, banned, built, passed* usually signal **CAUSES**.",
        "**Same-week / same-city radar:** Two sudden *effects* in the same city during the same week -> test for a **hidden common cause** (heatwave, strike, storm, festival, hike) first!",
        "**Domain split shortcut:** Totally unrelated domains (e.g., banking + monsoon, sports + astronomy) almost always rule out direct causation AND common cause.",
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
        "**Confusing sequence with causation:** Just because I happened before II does NOT guarantee I caused II (post-hoc fallacy!).",
        "**Mixing up 'Independent causes' vs 'Effects of independent causes':** Always ask if I and II are *starting triggers* or *resulting outcomes*!",
        "**Ignoring subtle reverse causation:** Example: *'Students skipped class'* vs *'Teachers rescheduled the lecture'* — check timestamps carefully.",
        "**Forcing a far-fetched story:** Never invent a 5-step conspiracy to link two unrelated facts. Good causal links are direct and natural.",
        "**Not reading Option (C) wording:** Some exams place *independent causes* at (C) and others place *effects of independent causes* at (C).",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Clue Pair Observed", "Most Likely Relation", "Verify Before Selecting"],
      rows: [
        ["I happened first, directly triggers II", "I -> II (I is cause)", "Check reverse ('II -> I') makes zero sense."],
        ["II happened first, directly triggers I", "II -> I (II is cause)", "Check wording order doesn't fool you."],
        ["Both are outcomes in the SAME season/crisis", "Effects of a common cause", "Name the exact 3rd event X causing both."],
        ["Both are outcomes in UNRELATED domains", "Effects of independent causes", "Confirm neither triggers the other nor shares X."],
        ["Both are proactive actions/policies (unrelated)", "Independent causes", "Confirm both are triggers, not symptoms."],
        ["Seconds-before trigger vs months-long neglect", "Immediate vs Principal cause", "Match the exact word requested in the stem."],
      ],
      colWidths: [34, 28, 38],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "I. Heavy overnight rain flooded the main underground metro station.\nII. Morning metro services on the central line were suspended for six hours.",
      options: CE_OPTS_STD,
      ans: "A",
      sol: "Flooding the underground station makes track operation unsafe, directly forcing the suspension of services. Time order and mechanism confirm I -> II.",
    },
    {
      level: "Easy",
      q: "I. Long queues formed outside pharmacy shops across the city this morning.\nII. Local newspapers reported a sudden viral fever outbreak across three districts.",
      options: CE_OPTS_STD,
      ans: "B",
      sol: "Long queues do not cause a viral fever outbreak! Rather, the fever outbreak triggered residents to rush to pharmacies for medicine. Therefore II is the cause and I is its effect.",
    },
    {
      level: "Easy",
      q: "I. The city council imposed a ban on open waste burning inside residential zones.\nII. A private university introduced a new robotics specialization for undergraduates.",
      options: CE_OPTS_STD,
      ans: "C",
      sol: "Both statements describe independent policy/program decisions (triggers) in completely unrelated domains (municipal waste control vs university curriculum). Neither drives the other -> independent causes.",
    },
    {
      level: "Easy",
      q: "I. Sales of bottled drinking water doubled in the town over the past week.\nII. Hospital visits for dehydration cases rose sharply during the same week.",
      options: CE_OPTS_STD,
      ans: "D",
      sol: "Buying bottled water does not cause dehydration, and hospital visits do not double every store's water sales on their own — rather, both surged together due to a single common cause such as a severe heatwave or piped-water supply failure.",
    },
    {
      level: "Easy",
      q: "I. A major bank reduced home-loan interest rates by 1.2 percentage points.\nII. Home-loan applications submitted to the bank increased sharply the next month.",
      options: CE_OPTS_STD,
      ans: "A",
      sol: "Lower borrowing costs make housing loans more attractive, directly increasing applications the following month. Clear forward causation: I -> II.",
    },
    {
      level: "Easy",
      q: "I. Hundreds of evening flights were delayed at the regional airport.\nII. Dense fog reduced runway visibility below safe landing limits for four hours.",
      options: CE_OPTS_STD,
      ans: "B",
      sol: "Delayed flights cannot create fog! Dense fog reduced visibility, which directly forced air-traffic controllers to hold flights. Thus II is the cause and I is its effect.",
    },
    {
      level: "Easy",
      q: "I. A sharp jump in global crude oil prices increased domestic diesel rates.\nII. A leading smartphone brand postponed its new camera phone launch due to a lens shortage.",
      options: CE_OPTS_INDEP_EFF,
      ans: "C",
      sol: "Both statements report separate negative outcomes (higher diesel rates and a delayed phone launch) triggered by unrelated causes (global crude prices vs camera-lens shortage) -> effects of independent causes.",
    },
    {
      level: "Medium",
      q: "I. Many farmers in the plateau region switched from rice to low-water millet crops.\nII. Groundwater levels in the plateau dropped drastically over the last five years.",
      options: CE_OPTS_STD,
      ans: "B",
      sol: "Notice the chronological clue: falling groundwater over five years came first and pressured farmers to adopt drought-tolerant millets. Hence II is the cause and I is its effect.",
    },
    {
      level: "Medium",
      q: "I. Ticket cancellations spiked at hill-station hotels this weekend.\nII. Highway police closed the main mountain road following a major landslide.",
      options: CE_OPTS_STD,
      ans: "B",
      sol: "Tourists cancelling hotel rooms cannot trigger a landslide or road closure! Closing the sole access road prevented travel and caused cancellations -> II causes I.",
    },
    {
      level: "Medium",
      q: "I. Power cuts stretched to six hours daily across the industrial belt this summer.\nII. Sales of domestic inverter batteries hit an all-time quarterly high in the same region.",
      options: CE_OPTS_STD,
      ans: "A",
      sol: "Long daily power cuts directly push households and shops to buy backup inverter batteries. Note: power cuts aren't merely a parallel twin of battery sales — they directly drive the need for backup power -> I causes II.",
    },
    {
      level: "Medium",
      q: "I. Both cricket stadium attendance and street-vendor snack sales fell to half on Saturday.\nII. (Choose the best classification of the two facts: reduced attendance and reduced snack sales.)",
      options: [
        "Reduced attendance alone caused snacks to vanish from all stores",
        "Lower snack sales caused fans to leave cricket forever",
        "Both are independent proactive policy changes",
        "Both are effects of a common cause (e.g., heavy rain or extreme weather)",
      ],
      ans: "D",
      sol: "Stadium crowds dropping to half and nearby snack sales dropping to half at the exact same Saturday slot point to a shared external disruption (such as continuous rain or a storm warning) — classic effects of a common cause!",
    },
    {
      level: "Medium",
      q: "I. Tomato prices rose from Rs. 30 to Rs. 90 per kg after unseasonal hailstorms hit growing belts.\nII. City traffic slowed down on East Avenue due to underground gas-pipe repair work.",
      options: CE_OPTS_INDEP_EFF,
      ans: "C",
      sol: "Rising tomato prices (effect of hailstorms) and slower traffic (effect of pipe repairs) are two outcomes stemming from totally separate causes -> effects of independent causes.",
    },
    {
      level: "Medium",
      q: "I. The state education board redesigned Class 10 maths papers to test application over rote formulas.\nII. The municipal water authority automated billing reminders via SMS alerts.",
      options: CE_OPTS_STD,
      ans: "C",
      sol: "Both statements describe deliberate new policy initiatives (causes/actions) in unrelated public departments -> independent causes.",
    },
    {
      level: "Medium",
      q: "I. Peak-hour road traffic eased noticeably on the north-south corridor.\nII. Wait times at city petrol stations also dropped by 40% during the exact same week.",
      options: CE_OPTS_STD,
      ans: "D",
      sol: "Lighter road congestion does not directly empty every station on its own if total travel stayed unchanged, nor do shorter pump queues empty highways — BOTH fall together under a common cause such as a sharp fuel-price hike, public holiday week, or widespread remote-work advisory.",
    },
    {
      level: "Hard",
      q: "Effect: A regional rail bridge developed structural cracks last week.\nFact 1: An overloaded freight train crossed the bridge ten minutes before the crack was spotted.\nFact 2: Maintenance teams had ignored small rust warnings on the girders for four years.\nWhich statement correctly distinguishes Fact 1 and Fact 2?",
      options: [
        "Fact 1 is the immediate cause; Fact 2 is the principal (underlying) cause",
        "Fact 1 is the principal cause; Fact 2 is the immediate cause",
        "Fact 1 is the effect of the crack; Fact 2 is unrelated",
        "Neither Fact 1 nor Fact 2 has any connection to the crack",
      ],
      ans: "A",
      sol: "Fact 1 (overloaded train ten minutes prior) is the final trigger right before failure -> **immediate cause**. Fact 2 (four years of ignored corrosion) weakened the bridge long-term -> **principal cause**.",
    },
    {
      level: "Hard",
      q: "I. An e-commerce site reported a 300% rise in umbrella orders on Monday evening.\nII. City commuters posted twice as many ride-hailing surge complaints on Monday evening.",
      options: CE_OPTS_STD,
      ans: "D",
      sol: "Ordering umbrellas does not cause surge pricing, and surge complaints do not cause umbrella purchases. Both surged simultaneously due to a single common cause — an unexpected monsoon downpour hitting the city on Monday evening!",
    },
    {
      level: "Hard",
      q: "I. A study finds that coastal towns with higher ice-cream sales also record more sunburn cases.\nWhat is the MOST logically sound conclusion?",
      options: [
        "Eating ice cream directly damages human skin under sunlight",
        "Sunburn treatments require patients to consume cold ice cream",
        "The two figures must be statistically impossible to measure together",
        "Both figures rise together due to a common cause (bright, hot sunny days)",
      ],
      ans: "D",
      sol: "Classic correlation-vs-causation trap! Neither variable causes the other; intense summer sunshine drives BOTH beachgoers' sunburns AND ice-cream demand (common third factor).",
    },
    {
      level: "Hard",
      q: "I. The central bank hiked its benchmark policy rate sharply to tame rising inflation.\nII. Commercial banks increased fixed-deposit interest rates and home-loan EMIs two weeks later.",
      options: CE_OPTS_STD,
      ans: "A",
      sol: "Commercial banks price both deposits and lending rates off the central bank's benchmark rate. Chronology (rate hike -> two weeks later) and financial mechanism directly confirm I causes II.",
    },
    {
      level: "Hard",
      q: "I. Local bakery flour usage dropped sharply after a bakery workers' strike halted ovens.\nII. Airline bookings from the city dropped after a regional air-traffic software glitch.",
      options: CE_OPTS_INDEP_EFF,
      ans: "C",
      sol: "Both statements explicitly describe outcomes caused by separate events: flour drop <- workers' strike; flight-booking drop <- software glitch. Thus both are effects of independent causes.",
    },
    {
      level: "Hard",
      q: "I. Evening footfall at downtown cinemas fell sharply throughout the month.\nII. Several major production houses shifted their blockbuster releases directly to home-streaming platforms that month.",
      options: CE_OPTS_STD,
      ans: "B",
      sol: "Without major releases in theatres (since studios shifted them directly to streaming), audiences have far less reason to visit downtown cinemas. Hence II caused I (not the reverse in the same initial month).",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Relationship", "Quick Mental Test", "Watch Out For"],
      rows: [
        ["I -> II", "'I, SO II' makes direct sense + I is earlier", "Never let a later event cause an earlier one"],
        ["II -> I", "'II, SO I' makes direct sense + II is earlier", "Do not assume sentence order = time order"],
        ["Independent causes", "Two unrelated actions/decisions/triggers", "Confusing triggers with resulting symptoms"],
        ["Common-cause effects", "Hidden X drives BOTH I and II", "Correlation trap (ice cream != sunburn)"],
        ["Independent-cause effects", "Two outcomes with separate causes X and Y", "Check option (C) wording closely!"],
      ],
      colWidths: [25, 40, 35],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "3-Second Final Check Before Clicking",
      items: [
        "Did you verify **time order** so you never reversed cause and effect?",
        "Before picking 'no relation', did you check if **one hidden event** explains both statements?",
        "For immediate vs principal questions: `seconds-before trigger = immediate`, `long-standing weakness = principal`.",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 18: Course of Action
// ===========================================================================

const LR_18 = {
  filename: "LR_18_Course_of_Action.pdf",
  moduleTag: "MODULE 18",
  folderLabel: "18. Course of Action",
  title: "Course of Action",
  subtitle: "Choose practical, legal, and proportional actions that genuinely solve or reduce a stated problem without worse harm.",
  keyOutcomes: [
    "Apply the 4 validity tests: relevance/relief, feasibility/legality, proportionality, and no worse side-harm",
    "Separate investigation from premature punishment when the root cause is still unknown",
    "Spot and reject harsh, evasive, too-late, vague, or illegal courses of action instantly",
    "Handle dual-action scenarios where both immediate relief AND root-cause inquiry validly follow",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Think like a calm, responsible administrator — fix the problem practically, lawfully, and proportionally.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "In **Course of Action** questions, the **Statement** describes a real problem, emergency, or undesirable trend. Two proposed administrative steps (**Course of Action I** and **II**) follow. Your job is to judge which proposed step **logically follows** as a sensible, actionable response.",
    },
    {
      type: "text",
      text: "**Leaky Roof Analogy:** Suppose water is dripping onto computers in a school lab during a storm. Putting **buckets under the leak** (immediate relief) AND **calling a roof technician to inspect and patch it** (root-cause fix) are BOTH valid actions! **Burning down the lab**, **expelling the students**, or **ignoring the rain** are absurd failures.",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "The 4-Test Course of Action Filter",
      height: 70,
      note: "A valid Course of Action passes ALL 4 tests. Failing even one test (e.g., causing massive side-harm) disqualifies it.",
      steps: [
        { tag: "TEST 1", title: "Targets Issue", sub: "Solves / reduces it?" },
        { tag: "TEST 2", title: "Feasible & Legal", sub: "Realistically doable?" },
        { tag: "TEST 3", title: "Proportional", sub: "Matches scale?" },
        { tag: "TEST 4", title: "No Bigger Harm", sub: "Safe side-effects?", highlight: true },
      ],
    },
    {
      type: "heading",
      text: "Standard 4-Option Format",
    },
    {
      type: "bullets",
      items: [
        "**(A)** Only Course of Action I follows",
        "**(B)** Only Course of Action II follows",
        "**(C)** Both Courses of Action I and II follow",
        "**(D)** Neither Course of Action I nor II follows",
        "**Independence rule:** Just like Arguments, judge I and II independently! Complementary steps (e.g., *immediate safety* + *long-term prevention*) both validly follow.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "No Idealism, No Cruelty",
      items: [
        "Action does NOT have to **100% eliminate** the problem forever — **meaningfully reducing** risk or impact is completely valid!",
        "Never choose revenge, illegal force, or collective punishment of innocent people.",
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Core Validity Rules & Decision Hierarchy",
      subtitle: "Four practical pillars plus the golden rule for unknown causes.",
      fullWidth: true,
    },
    {
      type: "formulas",
      fullWidth: true,
      items: [
        {
          name: "Test 1: Direct Mitigation / Resolution",
          formula: "Action reduces problem severity, prevents recurrence, or finds root cause",
          why: "Actions that merely complain, praise, or talk about an unrelated topic do nothing to fix the stated situation.",
        },
        {
          name: "Test 2: Practicality, Budget & Legality",
          formula: "Authority CAN legally & realistically execute it with available resources",
          why: "'Order every citizen to move to Mars' or 'Arrest suspects with zero evidence' violates physics or the law.",
        },
        {
          name: "Test 3: Proportionality to Scale",
          formula: "Intensity of response matches the severity & scope of the problem",
          why: "Shutting an entire national railway because one coach had a broken fan causes massively disproportionate disruption.",
        },
        {
          name: "Test 4: Net-Positive Side Effects (No Bigger Harm)",
          formula: "Side-Harm(Action) < Harm(Original Problem)",
          why: "Replacing a minor traffic delay by permanently shutting down all city offices creates a far worse economic crisis.",
        },
        {
          name: "Golden Rule for Unknown Causes",
          formula: "Unknown cause -> Immediate Safety/Relief  +  Inquiry FIRST (Punish ONLY after proof)",
          why: "Firing, banning, or blaming people before an investigation risks punishing the innocent while missing the true defect.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Action Categories & 5. Rejection Red Flags",
      subtitle: "Know immediately which responses belong in a real crisis playbook and which fail.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "The 3 Valid Action Roles (Often Complementary!)",
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.15,
      headers: ["Role", "When It Applies", "Classic Valid Example", "Pairs Well With"],
      rows: [
        ["Immediate Relief / Safety", "Active hazard, outbreak, outage, or victims needing help right now", "Evacuate unsafe building; supply drinking-water tankers", "Investigation / Repair"],
        ["Investigation / Diagnosis", "Root cause is unknown (sudden collapse, mystery illness, breach)", "Form an expert committee to test water or audit logs", "Immediate Relief"],
        ["Long-Term Prevention", "Known recurring pattern (annual floods, frequent fraud, accidents)", "Upgrade drainage; add two-factor login verification", "Public Awareness"],
      ],
      colWidths: [22, 29, 29, 20],
    },
    {
      type: "heading",
      text: "6 Classic Rejection Red Flags",
    },
    {
      type: "bullets",
      items: [
        "**Harsh / Extreme / Collective Punishment:** Permanently closing all shops, banning every vehicle, or firing an entire department without investigation.",
        "**Premature Punishment (Before Inquiry):** Suspending or arresting staff when the statement does NOT prove who caused the error.",
        "**Evasive / Defeatist Action:** 'Stop doing the activity completely' or 'Tell citizens to simply stay home forever' instead of fixing the flaw.",
        "**Too Late / Irrelevant:** Asking people to buy insurance *after* a fire already destroyed the uninsured warehouse.",
        "**Vague / Non-Actionable Wish:** 'Everyone should somehow become more careful and polite.'",
        "**Illegal / Unethical Step:** Bribing, bypassing safety audits, censoring valid reports, or seizing private property without due process.",
      ],
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Awareness vs Action Nuance",
      items: [
        "Public awareness **IS** valid when citizen behaviour drives the issue (e.g., phishing scams, littering, speeding).",
        "Public awareness **alone** is insufficient only if the problem is purely structural — yet paired with repair, awareness still **follows** validly if it lowers risk!",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Walk through Easy eliminations, Medium dual actions, and Hard premature-blame traps.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "Practical Relief vs Extreme Shutdown",
          level: "Easy",
          q: "Statement: Several commuters fainted inside a crowded metro station during a sudden ventilation failure.\nI. Shut down the entire city metro network permanently.\nII. Dispatch medical aid immediately and restore backup ventilation while inspecting the failed unit.",
          steps: [
            "**Test I:** Permanently shutting the whole city network for one station fault is grossly disproportionate and causes massive harm -> **REJECT**.",
            "**Test II:** Immediate relief (medical aid) + targeted fix (backup ventilation + inspect failed unit) -> **FOLLOWS**.",
          ],
          ans: "Only Course of Action II follows",
        },
        {
          title: "Unknown Cause Requires Investigation First",
          level: "Easy",
          q: "Statement: Twenty patients in a town fell sick with identical stomach symptoms after a community banquet.\nI. Arrest the head chef immediately without testing any food or water samples.\nII. Collect food and water samples for lab testing and ensure prompt medical treatment for affected patients.",
          steps: [
            "**Test I:** Cause is unknown (could be municipal water, supplier toxin, or storage fault) — arresting without inquiry is unfair and illegal -> **REJECT**.",
            "**Test II:** Treats victims + investigates the actual contamination source -> **FOLLOWS**.",
          ],
          ans: "Only Course of Action II follows",
        },
        {
          title: "Complementary Dual Actions",
          level: "Medium",
          q: "Statement: Online banking phishing scams have surged among senior citizens over the last quarter.\nI. Banks should launch simple fraud-awareness campaigns warning customers never to share one-time passwords.\nII. Banks should strengthen automated anomaly detection to flag suspicious high-value transfers.",
          steps: [
            "**Test I:** Directly reduces victim vulnerability (user behaviour is a primary lever in phishing) -> **FOLLOWS**.",
            "**Test II:** Adds technical protection layer to block fraudulent transfers -> **FOLLOWS**.",
            "Remember: One prevents at the user level, the other at the system level — both validly follow!",
          ],
          ans: "Both Courses of Action I and II follow",
        },
        {
          title: "Both Evasive / Unhelpful",
          level: "Medium",
          q: "Statement: Severe urban waterlogging disrupted traffic across low-lying roads during heavy rain.\nI. Tell all residents to stop going to work or school during the monsoon months.\nII. Ignore the drainage network because rain naturally evaporates in a few days.",
          steps: [
            "**Test I:** Shutting down work and school for months is evasive and hugely harmful to livelihoods and education -> **REJECT**.",
            "**Test II:** Doing nothing leaves flooding unresolved and damages roads and public health -> **REJECT**.",
          ],
          ans: "Neither Course of Action I nor II follows",
        },
        {
          title: "Proportional Deterrence vs Illegal Shortcut",
          level: "Hard",
          q: "Statement: A major exam paper was leaked two hours before the test in one district.\nI. Postpone the affected exam, order a probe to trace the leak source, and reissue a secure paper.\nII. Publish the leaked answers publicly so every student gets full marks automatically.",
          steps: [
            "**Test I:** Preserves exam fairness (postpone + fresh paper) and finds the culprit via proper inquiry -> **FOLLOWS**.",
            "**Test II:** Destroys the selection validity of the exam and rewards unfairness -> **REJECT**.",
          ],
          ans: "Only Course of Action I follows",
        },
        {
          title: "Balancing Cost, Access & Long-Term Fix",
          level: "Hard",
          q: "Statement: Drinking water reservoirs serving a city have fallen to 18% capacity two months before monsoon.\nI. Enforce targeted water-conservation rules (banning non-essential hose washing and leaking pipelines) immediately.\nII. Repair leaking supply mains and arrange emergency tanker supply to deficit wards.",
          steps: [
            "**Test I:** Reduces non-essential demand right away while preserving essential drinking supply -> **FOLLOWS**.",
            "**Test II:** Cuts distribution loss (pipe leaks) and provides immediate relief to worst-hit areas -> **FOLLOWS**.",
            "Both actions are legal, proportional, feasible, and directly tackle the shortage without causing greater harm.",
          ],
          ans: "Both Courses of Action I and II follow",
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
      subtitle: "Quick filter reflexes for choosing calm, balanced solutions under exam pressure.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Ask 'Who signs off?':** Picture yourself as the responsible District Officer or CEO signing the order. Would you defend it before a court and the public?",
        "**Spot the 'Permanently / All / Immediately Fire' trap:** Extreme verbs almost always fail Test 3 (Proportionality) or Test 4 (No Bigger Harm).",
        "**Look for 'Relief + Inquiry':** When a crisis strikes and cause is unknown, **both** safety/treatment AND investigation usually score **Follows**.",
        "**Separate partial help from zero help:** If an action cuts the harm by 40% legally and cheaply, it **follows** — don't demand magic perfection.",
        "**Check timing:** Reject anything that solves yesterday's already-finished loss with zero future protection.",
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
        "**Choosing harsh punishment before inquiry:** Firing/arresting everyone before checking root cause violates fair process.",
        "**Rejecting a valid step because it's 'not enough alone':** Exams rarely ask for one single miracle fix — two partial steps can **both follow**!",
        "**Rewarding defeatism:** 'Cancel the event forever', 'ban all cars', or 'tell people to stay indoors all year' runs away from the problem instead of solving it.",
        "**Confusing moral indignation with strategy:** Saying 'The culprits should feel ashamed' is a wish, NOT an enforceable course of action.",
        "**Overlooking side-harm:** Banning ALL goods because 1% failed inspection wrecks livelihoods unnecessarily.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Proposed Action Pattern", "Verdict", "Quick Reason"],
      rows: [
        ["Immediate aid + expert inquiry (cause unknown)", "FOLLOWS", "Protects victims while finding the true root"],
        ["Targeted repair / regulation / inspection", "FOLLOWS", "Directly reduces the stated problem safely"],
        ["Ban / shut down ENTIRE sector over localized flaw", "REJECT", "Disproportionate harm to innocent users"],
        ["Fire / arrest / fine BEFORE investigation", "REJECT", "No proof of fault yet; risks punishing innocent"],
        ["'Stop doing the task forever' / do nothing", "REJECT", "Evasive; ignores underlying issue"],
        ["Vague wish ('everyone should be more careful')", "REJECT", "Zero concrete, enforceable mechanism"],
      ],
      colWidths: [40, 18, 42],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Statement: A sharp spike in bicycle accidents has occurred along an unlit 3 km stretch of city road.\nI. Install bright streetlights and clearly marked cycle lanes along that 3 km stretch.\nII. Ban citizens from owning or riding bicycles anywhere in the city.",
      options: COA_OPTS,
      ans: "A",
      sol: "Course I directly removes the visibility and lane-conflict hazards behind the accidents (practical, safe, proportional) -> FOLLOWS. Course II bans harmless eco-friendly transport across the whole city -> grossly disproportionate -> REJECT.",
    },
    {
      level: "Easy",
      q: "Statement: Three students collapsed during an afternoon outdoor exam inside a non-air-conditioned hall during a heatwave.\nI. Provide immediate medical aid, drinking water, and cooling fans inside exam halls.\nII. Reschedule future outdoor or poorly ventilated afternoon exams to cooler morning slots.",
      options: COA_OPTS,
      ans: "C",
      sol: "Course I delivers urgent immediate relief to protect health right now -> FOLLOWS. Course II prevents repeat incidents throughout the heatwave -> FOLLOWS. Both are practical and complementary.",
    },
    {
      level: "Easy",
      q: "Statement: A neighborhood water pipeline burst, flooding two lanes and cutting supply to 400 homes.\nI. Permanently cut off municipal water connections to the entire city.\nII. Shut off the damaged valve, deploy repair crews, and send drinking-water tankers to the 400 homes.",
      options: COA_OPTS,
      ans: "B",
      sol: "Course I punishes millions of innocent residents permanently -> REJECT. Course II stops the flooding, repairs the leak, and gives temporary water relief -> FOLLOWS.",
    },
    {
      level: "Easy",
      q: "Statement: Long queues and server crashes hit an online tax portal on the final filing day.\nI. Delete the tax system completely so nobody ever pays taxes online.\nII. Extend the filing deadline briefly while upgrading server capacity to clear the backlog.",
      options: COA_OPTS,
      ans: "B",
      sol: "Course I destroys public revenue infrastructure (evasive and hugely harmful) -> REJECT. Course II protects compliant citizens from penalties while fixing the technical bottleneck -> FOLLOWS.",
    },
    {
      level: "Easy",
      q: "Statement: Unannounced power outages have forced small manufacturing units to halt machines twice a day.\nI. Tell all factory owners to close their businesses permanently.\nII. Publish outage schedules in advance for unavoidable maintenance and prioritize repairs to feeder lines.",
      options: COA_OPTS,
      ans: "B",
      sol: "Course I abandons industry and destroys jobs -> REJECT. Course II minimizes unplanned losses via transparent schedules while repairing the actual fault -> FOLLOWS.",
    },
    {
      level: "Easy",
      q: "Statement: Several shops in a busy market were fined for using inaccurate weighing scales.\nI. Conduct surprise calibration checks across market stalls and publicize customer complaint numbers.\nII. Arrest every shopkeeper in the entire district regardless of whether their scale is accurate.",
      options: COA_OPTS,
      ans: "A",
      sol: "Course I targets cheating scales directly through legal inspections and consumer reporting -> FOLLOWS. Course II punishes innocent shopkeepers without evidence -> REJECT.",
    },
    {
      level: "Easy",
      q: "Statement: A highway bridge suffered minor slab damage after heavy rainfall.\nI. Wait until the bridge collapses completely before studying repair options.\nII. Allow heavy freight trucks to keep driving across the damaged section at full speed.",
      options: COA_OPTS,
      ans: "D",
      sol: "Course I is dangerously passive and risks fatal collapse -> REJECT. Course II actively worsens the damage and endangers lives -> REJECT.",
    },
    {
      level: "Medium",
      q: "Statement: A sudden rise in malaria cases has been reported in six low-lying city wards.\nI. Launch mosquito-breeding clearance drives and distribute preventive nets in affected wards.\nII. Set up temporary diagnostic clinics so early cases receive prompt treatment.",
      options: COA_OPTS,
      ans: "C",
      sol: "Course I breaks the transmission cycle (prevention) -> FOLLOWS. Course II treats infected residents rapidly to lower severe illness -> FOLLOWS. Both are essential public-health actions.",
    },
    {
      level: "Medium",
      q: "Statement: Confidential customer emails were leaked from a software firm, though investigators do not yet know how.\nI. Dismiss the entire customer-support team immediately without checking system logs.\nII. Engage cybersecurity auditors to find the breach vector and reset exposed access credentials right away.",
      options: COA_OPTS,
      ans: "B",
      sol: "Since the cause is unknown, firing staff blindly risks punishing innocent people while leaving the real technical hole open -> Course I REJECT. Course II contains exposure immediately AND investigates the breach -> FOLLOWS.",
    },
    {
      level: "Medium",
      q: "Statement: Garbage bins in a tourist town overflow every Sunday evening during peak visits.\nI. Place extra high-capacity bins at hotspots and schedule an extra Sunday evening waste pickup.\nII. Deploy clear signage requesting visitors to segregate waste and keep public areas clean.",
      options: COA_OPTS,
      ans: "C",
      sol: "Course I directly expands collection capacity during the exact peak window -> FOLLOWS. Course II encourages responsible visitor behaviour to complement extra pickup -> FOLLOWS.",
    },
    {
      level: "Medium",
      q: "Statement: A government hospital faces four-hour waiting lines at its morning outpatient registration desk.\nI. Add express token counters, online slot booking, and triage desks for urgent cases.\nII. Close the outpatient department entirely so queues disappear.",
      options: COA_OPTS,
      ans: "A",
      sol: "Course I expands throughput and prioritizes urgent care practically -> FOLLOWS. Course II eliminates queues by denying healthcare to patients (worse harm!) -> REJECT.",
    },
    {
      level: "Medium",
      q: "Statement: Complaints of noisy late-night construction near residential apartments have tripled.\nI. Distribute earplugs at corner shops while leaving noisy overnight drilling completely unregulated.\nII. Demolish all ongoing buildings in the city immediately.",
      options: COA_OPTS,
      ans: "D",
      sol: "Course I fails to stop the illegal disruption and shifts the burden onto residents -> REJECT. Course II wastes resources and creates massive harm -> REJECT.",
    },
    {
      level: "Medium",
      q: "Statement: Crop pests destroyed 25% of cotton fields across a farming belt.\nI. Do nothing because farmers should just hope pests disappear on their own next season.\nII. Recommend that farmers burn every remaining healthy crop field across the state.",
      options: COA_OPTS,
      ans: "D",
      sol: "Course I ignores a worsening crisis -> REJECT. Course II destroys the 75% healthy harvest — far worse harm than the pest itself -> REJECT.",
    },
    {
      level: "Medium",
      q: "Statement: Two commuter trains narrowly avoided a collision after a track signal showed conflicting lights.\nI. Suspend the signaling engineer permanently before checking whether the failure was hardware or lightning damage.\nII. Immediately inspect the signalling circuit and run trains cautiously under manual protocol until cleared.",
      options: COA_OPTS,
      ans: "B",
      sol: "Course I assigns blame before investigation (could be equipment or weather!) -> REJECT. Course II keeps passengers safe right away AND diagnoses the technical fault -> FOLLOWS.",
    },
    {
      level: "Hard",
      q: "Statement: Plastic waste dumped in a river has begun poisoning downstream fish stocks.\nI. Audit riverside factories and enforce strict waste-treatment rules with penalties for illegal dumping.\nII. Install floating trash barriers downstream to collect existing debris while raising public awareness.",
      options: COA_OPTS,
      ans: "C",
      sol: "Course I stops new pollution at its source (upstream enforcement) -> FOLLOWS. Course II cleans existing waste flowing downstream AND discourages littering -> FOLLOWS.",
    },
    {
      level: "Hard",
      q: "Statement: A bridge built three years ago developed cracks far earlier than its 50-year design life.\nI. Restrict heavy traffic on the bridge immediately and order an independent structural safety audit.\nII. Repaint the cracked surface quickly so the public stops worrying about how it looks.",
      options: COA_OPTS,
      ans: "A",
      sol: "Course I ensures safety immediately AND uncovers the root cause (design, material, or load) -> FOLLOWS. Course II hides a serious danger cosmetically — unethical and hazardous -> REJECT.",
    },
    {
      level: "Hard",
      q: "Statement: Fake medical-advice videos are spreading rapidly on social messaging apps.\nI. Partner with doctors to publish clear fact-check advisories and flag verified false posts on platforms.\nII. Shut down the entire national internet network indefinitely.",
      options: COA_OPTS,
      ans: "A",
      sol: "Course I counters misinformation directly and proportionally -> FOLLOWS. Course II shuts down banking, hospitals, education, and commerce — wildly disproportionate -> REJECT.",
    },
    {
      level: "Hard",
      q: "Statement: A sharp rise in student dropouts was recorded in rural secondary schools after harvest season.\nI. Offer flexible bridge classes and scholarship support linked to attendance for working-family students.\nII. Run community outreach meetings with parents explaining long-term earning benefits of completing school.",
      options: COA_OPTS,
      ans: "C",
      sol: "Course I addresses financial and schedule barriers directly -> FOLLOWS. Course II tackles awareness and family hesitation -> FOLLOWS. Both are practical, humane, and complementary.",
    },
    {
      level: "Hard",
      q: "Statement: A sudden fire broke out in a garment warehouse storing flammable dyes, causing heavy losses.\nI. Order every warehouse owner to buy retroactive fire insurance for yesterday's fire.\nII. Declare that fire accidents are pure bad luck and require zero safety inspections going forward.",
      options: COA_OPTS,
      ans: "D",
      sol: "Course I is logically impossible / too late (insurance cannot cover an event that already happened!) -> REJECT. Course II abandons safety inspections completely -> REJECT.",
    },
    {
      level: "Hard",
      q: "Statement: An airport baggage-handling conveyor broke down during holiday peak hours, stranding thousands of bags.\nI. Tell stranded travellers to buy brand-new suitcases and clothes at their own expense without handling stuck bags.\nII. Tell passengers that all luggage must simply be discarded so planes leave on time.",
      options: COA_OPTS,
      ans: "D",
      sol: "Course I evades responsibility and forces unfair loss on passengers -> REJECT. Course II causes massive unlawful property loss -> REJECT.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["4-Test Gate", "Pass Example", "Fail Example"],
      rows: [
        ["Directly mitigates", "Install lights on unlit accident road", "Post vague slogans about carefulness"],
        ["Feasible & legal", "Audit logs and reset passwords", "Arrest everyone with zero evidence"],
        ["Proportional", "Close damaged lane for repairs", "Close entire city network permanently"],
        ["No bigger side-harm", "Add express counters at hospital", "Close OPD so queues disappear"],
      ],
      colWidths: [24, 38, 38],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "3-Second Final Check Before Clicking",
      items: [
        "When the **cause is unknown**, pick **Relief + Investigation** — reject premature firing or arrest!",
        "Check if I and II play complementary roles (e.g., short-term relief + long-term fix) -> **(C) Both follow**.",
        "Reject anything evasive ('give up forever'), retroactive ('insure yesterday's loss'), or cruel.",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 19: Decision Making
// ===========================================================================

const LR_19 = {
  filename: "LR_19_Decision_Making.pdf",
  moduleTag: "MODULE 19",
  folderLabel: "19. Decision Making",
  title: "Decision Making",
  subtitle: "Apply eligibility conditions, exception clauses, and boundary dates accurately without falling for hidden referrals.",
  keyOutcomes: [
    "Build a fast checklist table mapping candidate profiles against main conditions and exceptions",
    "Distinguish inclusive boundaries ('at least 60%') from strict boundaries ('more than 70')",
    "Compute exact ages from dates of birth relative to a stated cutoff date without off-by-one errors",
    "Apply exception clauses and 'Data Inadequate' vs 'Rejected' rules cleanly on every scenario",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Treat every candidate like an airport security check — every gate matters, and special passes cover only ONE specific gate.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "In **Decision Making** (eligibility-screening) puzzles, you are given a set of **Main Conditions** (for hiring a candidate, approving a loan, awarding a grant, etc.) plus one or more **Exception Clauses** (special referral rules when a candidate misses one specific condition). Your task is to read a candidate's profile and return the exact verdict: **Selected**, **Rejected**, **Referred to a Higher Authority**, or **Data Inadequate**.",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "The Eligibility Screening Pipeline",
      height: 72,
      note: "Follow this exact order! Always check hard-fail (unrecoverable) conditions BEFORE declaring Data Inadequate.",
      steps: [
        { tag: "STEP 1", title: "Hard Fails?", sub: "No exception -> REJECT" },
        { tag: "STEP 2", title: "2+ Fails?", sub: "2 fails -> REJECT" },
        { tag: "STEP 3", title: "All Passed?", sub: "None missing -> SELECT" },
        { tag: "STEP 4", title: "1 Fail + Exc?", sub: "Sub-rule met -> REFER" },
        { tag: "STEP 5", title: "Missing Data", sub: "Can't decide -> INAD.", highlight: true },
      ],
    },
    {
      type: "heading",
      text: "Key Terms You Must Decode Accurately",
    },
    {
      type: "bullets",
      items: [
        "**Main Conditions (C1..Cn):** Every candidate normally must satisfy ALL of these to be selected directly.",
        "**Exception Clause (E1, E2):** A backup rule that says: *'If a candidate meets ALL conditions EXCEPT Ci, BUT has [special qualification], refer to [Authority].'*",
        "**Hard-Fail Condition:** Any main condition that has NO exception clause covering it. Failing it **immediately rejects** the candidate — even if another field is blank!",
        "**Data Inadequate:** Used ONLY when a missing detail could genuinely change the verdict (i.e., zero hard failures and fewer than 2 definite failures).",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "Golden Boundary Dictionary",
      items: [
        "`at least 60%` / `not less than 60%` -> **>= 60** (60% PASSES)",
        "`more than 70` / `above 70` -> **> 70** (70 **FAILS**, 71 PASSES!)",
        "`not more than 28` / `up to 28` -> **<= 28** (28 PASSES)",
        "`less than 30` / `below 30` -> **< 30** (30 **FAILS**, 29 PASSES!)",
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Core Screening Rules & Date/Boundary Checks",
      subtitle: "Exact mathematical rules that prevent 90% of careless rejections and false referrals.",
      fullWidth: true,
    },
    {
      type: "formulas",
      fullWidth: true,
      items: [
        {
          name: "Exact Age Formula on Stated Cutoff Date",
          formula: "Age = (CutoffYear - BirthYear) - (1 if (CutoffMonth, CutoffDay) < (BirthMonth, BirthDay) else 0)",
          why: "If cutoff is July 1, 2026: born June 30, 1998 -> turns 28 on June 30 -> age 28 (PASS). Born July 2, 1998 -> still 27 until tomorrow -> age 27!",
        },
        {
          name: "Exception Activation Rule (Strictly Single-Fail)",
          formula: "REFER iff (Exactly 1 main condition FAILS) AND (Exception covers it) AND (Sub-condition PASSES)",
          why: "Missing TWO main conditions — even if each has its own exception — still results in REJECT, because clauses say 'all other conditions met'.",
        },
        {
          name: "Hard-Fail Precedence Over Missing Data",
          formula: "If ANY uncovered condition FAILS -> REJECT (even if another field is unstated)",
          why: "Once a candidate unconditionally fails age or relocation, knowing their test score can never save them.",
        },
        {
          name: "Strict vs Inclusive Inequality Check",
          formula: "'at least / minimum / not less than' -> >=   |   'more than / above / exceeding' -> >",
          why: "Test papers love placing candidates right ON the boundary (e.g., exactly 70/100 or exact birthday) to punish sloppy reading.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Structured Checklist Table & 5. Question Types",
      subtitle: "Draw a tiny tick-mark grid (`P` / `F` / `?`) instead of holding 7 rules in your head.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "The Checklist Table Method (Sample: Sample Rules C1..C4 + E1)",
    },
    {
      type: "text",
      text: "Suppose a scholarship requires: `C1: Marks >= 75%`, `C2: Age <= 24`, `C3: Family income <= Rs. 6 lakh`, `C4: Local resident`. **Exception E1:** If ONLY `C3` fails, but `Marks >= 92%`, refer to **Dean**.",
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.15,
      headers: ["Candidate", "C1 (>=75%)", "C2 (<=24)", "C3 (<=6L)", "C4 (Local)", "E1 (>=92%?)", "Final Decision"],
      rows: [
        ["Riya (84%, 22, 4L, Local)", "PASS", "PASS", "PASS", "PASS", "N/A", "Selected"],
        ["Kabir (95%, 21, 8L, Local)", "PASS", "PASS", "FAIL", "PASS", "Yes (95%)", "Refer to Dean"],
        ["Mira (94%, 26, 8L, Local)", "PASS", "FAIL", "FAIL", "PASS", "Blocked (2 fails)", "Rejected"],
        ["Dev (80%, 23, ?, Non-local)", "PASS", "PASS", "?", "FAIL", "Hard fail C4", "Rejected"],
        ["Tara (82%, 22, ?, Local)", "PASS", "PASS", "?", "PASS", "If >6L needs 92%", "Data Inadequate"],
      ],
      colWidths: [25, 11, 10, 11, 11, 15, 17],
    },
    {
      type: "heading",
      text: "Look Closely at Row 5 (Tara) — Subtle Missing Data Trap!",
    },
    {
      type: "text",
      text: "Tara passed C1 (`82%`), C2 (`22`), and C4 (`Local`), while her family income (`C3`) is blank. Since `82% < 92%`, if her income were `Rs. 5L` she would be **Selected**, whereas if her income were `Rs. 8L` she would be **Rejected**. Because the missing field **changes the outcome**, the exact verdict is **Data Inadequate**! By contrast, in Row 4 (Dev), `C4` is a hard fail — no income value could ever rescue him, so the verdict is **Rejected**.",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Common Decision-Making Question Styles",
      items: [
        "**Shared-Set Batch:** One criteria table governs 6 to 10 candidates — write the rule header (`>=60`, `21-28`, `>=2y`, `>70`, `Reloc`) once at the top of your scratch sheet.",
        "**Standalone Mini-Cases:** Short 4-line rules for loans, licenses, triage, or vendor bids — great for testing fast boundary reading.",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked screening cases illustrating exact boundaries, dual fails, exceptions, and missing data.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "Exact Inclusive Boundary (All Pass)",
          level: "Easy",
          q: "Rule: Age 21 to 28 inclusive on July 1, 2026; Degree >= 60%; Experience >= 2 yrs; Test > 70; Relocate = Yes.\nProfile: Graduate with 60%, born July 1, 1998, 2 yrs experience, test score 71, willing to relocate.",
          steps: [
            "C1 (Degree >= 60%): `60% >= 60%` -> **PASS** (inclusive!).",
            "C2 (Age 21..28 on July 1, 2026): Born July 1, 1998 -> turns **28 today** -> `28 <= 28` -> **PASS**.",
            "C3 (Exp >= 2 yrs): `2 >= 2` -> **PASS**. C4 (Test > 70): `71 > 70` -> **PASS**. C5 (Relocate): **PASS**.",
          ],
          ans: "Selected",
        },
        {
          title: "Strict Boundary Trap ('More Than 70')",
          level: "Easy",
          q: "Same rules as Example 1.\nProfile: Graduate with 78%, age 25, 3 yrs experience, test score EXACTLY 70, willing to relocate.",
          steps: [
            "C1: 78% PASS. C2: 25 PASS. C3: 3 yrs PASS. C5: Yes PASS.",
            "C4 requires **strictly more than 70** (`> 70`). Score is `70` -> **FAIL**!",
            "Is there an exception covering C4? **No** -> Hard fail!",
          ],
          ans: "Rejected",
        },
        {
          title: "Single-Fail Exception Triggered",
          level: "Medium",
          q: "Same rules + E1: 'If ONLY Experience (< 2 yrs) fails, BUT candidate holds a PG Diploma in Data Science, refer to VP Analytics.'\nProfile: Graduate 68%, age 24, 1 yr experience, test score 82, willing to relocate, holds PG Diploma in Data Science.",
          steps: [
            "Check C1..C5: C1=P, C2=P, **C3=F** (1 < 2), C4=P, C5=P.",
            "Exactly ONE condition failed (C3). Check E1 sub-condition: PG Diploma = **Yes**!",
          ],
          ans: "Refer to VP Analytics",
        },
        {
          title: "Dual-Failure Trap (Even With Sub-Condition Met!)",
          level: "Medium",
          q: "Same rules + E1 (PG Diploma covers C3) + E2 (55% to 59.9% degree with >= 4 yrs exp covers C1).\nProfile: Graduate 57%, age 25, 1 yr experience, test score 79, willing to relocate, holds PG Diploma in Data Science.",
          steps: [
            "Check C1..C5: **C1=F** (57 < 60), C2=P, **C3=F** (1 < 2), C4=P, C5=P.",
            "Count failures: **2 conditions failed** (C1 AND C3)! Exceptions apply ONLY when **all other** conditions are met.",
          ],
          ans: "Rejected",
        },
        {
          title: "Exact One-Day Birthday Cutoff Trap",
          level: "Hard",
          q: "Same rules (age 21..28 on July 1, 2026).\nProfile: Graduate 72%, born July 2, 2005, 2 yrs experience, test score 76, willing to relocate.",
          steps: [
            "Compute exact age on July 1, 2026: `2026 - 2005 = 21`, EXCEPT birthday **July 2** has NOT occurred yet! Subtract 1 -> actual age = **20**!",
            "Check C2 (21..28): `20 < 21` -> **FAIL**! No exception covers C2.",
          ],
          ans: "Rejected",
        },
        {
          title: "Missing Data vs Hard Fail Comparison",
          level: "Hard",
          q: "Same rules.\nProfile A: Graduate 70%, age 25, 1 yr exp, test 80, relocate Yes, PG Diploma status NOT mentioned.\nProfile B: Graduate 70%, age 25, 1 yr exp, test 65, relocate Yes, PG Diploma status NOT mentioned.",
          steps: [
            "**Profile A:** C1=P, C2=P, **C3=F**, C4=P, C5=P. Only C3 failed, and E1 could rescue them if they hold the PG Diploma -> missing info changes the verdict -> **Data Inadequate**.",
            "**Profile B:** C3=F AND **C4=F** (65 <= 70, hard fail!). Even with a PG Diploma they still fail C4 -> **Rejected**.",
          ],
          ans: "Profile A = Data Inadequate; Profile B = Rejected",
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
      subtitle: "Elimination shortcuts and the exact date/boundary traps examiners rely on.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Check Hard-Fail conditions FIRST:** In shared sets, test unexcused gates (Age, Test > 70, Relocate) before reading percentages or diplomas — instant Reject in 3 seconds!",
        "**Rewrite rules as shorthand:** Jot `C1>=60*  C2:21-28  C3>=2*  C4>70  C5:Y` where `*` reminds you an exception exists!",
        "**Write the cutoff birth-year window:** Age 21..28 on **July 1, 2026** instantly translates to DOB between **July 2, 1997** (still 28) and **July 1, 2005** (turns 21)!",
        "**Count F's before reading exceptions:** `F >= 2` -> Reject immediately. Never waste time checking E1/E2 sub-conditions when two conditions failed!",
        "**Check missing fields last:** Only return `Data Inadequate` if zero hard fails occurred AND filling the blank could change the final label.",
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
        "**Treating 'more than 70' as `>= 70`:** A score of exactly `70` FAILS `'more than 70'`!",
        "**Off-by-one age error on July 1 vs July 2:** Born **July 1, 1997** turns **29** on July 1, 2026 (FAILS max 28!), while born **July 2, 1997** is still **28** (PASSES!).",
        "**Forgetting the extra floor inside E2:** Notice E2 only rescues `55% to 59.9%` — a `54%` degree with 10 years' experience STILL gets **Rejected**!",
        "**Returning Data Inadequate on a Hard Fail:** Missing PG Diploma info does NOT make a candidate `Data Inadequate` if they already failed age or relocation.",
        "**Referring on 2 failures:** Even if E1 matches C3 and E2 matches C1, failing BOTH means **Rejected**.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Wording / Condition Pattern", "Exact Test", "Boundary Example (Pass vs Fail)"],
      rows: [
        ["At least / Minimum / Not less than X", ">= X", "X=60: 60% PASSES, 59.9% FAILS"],
        ["More than / Above / Exceeding X", "> X", "X=70: 71 PASSES, 70 FAILS"],
        ["At most / Maximum / Not more than X", "<= X", "X=28: 28 PASSES, 29 FAILS"],
        ["Less than / Below / Under X", "< X", "X=5: 4.9 PASSES, 5 FAILS"],
        ["DOB window for Age 21-28 on July 1, 2026", "Jul 2, 1997 to Jul 1, 2005", "Jul 1, 1997 = 29 (F); Jul 2, 1997 = 28 (P); Jul 2, 2005 = 20 (F)"],
        ["Two conditions fail (even with exceptions)", "REJECT", "Exceptions never stack together"],
      ],
      colWidths: [34, 24, 42],
    },
  ],
  practiceNoteTitle: "Shared Eligibility Criteria for Questions 1 to 10 (Graduate Analyst Recruitment - Age Cutoff Date: July 1, 2026)",
  practiceNote:
    "**Main Conditions (ALL required for direct Selection):**\n" +
    "**C1:** Graduate degree with **at least 60%** marks  |  **C2:** Age **21 to 28 years** inclusive on July 1, 2026  |  **C3:** **At least 2 years** full-time IT/analytics experience  |  **C4:** Online test score **more than 70** out of 100 (strict!)  |  **C5:** **Willing to relocate**.\n" +
    "**Exceptions (apply ONLY if ALL other main conditions are met):**\n" +
    "**E1:** Fails **only C3** (`< 2 yrs`), BUT holds a **PG Diploma in Data Science** -> **Refer to VP Analytics**.\n" +
    "**E2:** Fails **only C1** with **55% to 59.9%** marks, BUT has **at least 4 years** experience -> **Refer to Recruitment Director**.\n" +
    "*(Questions 11 to 20 are independent standalone scenarios with their own rules.)*",
  practiceQuestions: [
    // Q1..Q10: Shared Graduate Analyst Criteria (verified programmatically by evalAnalystCandidate!)
    {
      level: "Easy",
      q: "[Shared Rules] Neha holds a B.Tech with 60% marks, was born on May 14, 2000, has 2 years of IT experience, scored 74 in the online test, and is willing to relocate. What is the decision?",
      options: ["Selected", "Rejected", "Refer to VP Analytics", "Data Inadequate"],
      ans: "A",
      sol: "C1: 60% >= 60% (P). C2: Born May 14, 2000 -> 26 yrs on July 1, 2026 (P). C3: 2 >= 2 (P). C4: 74 > 70 (P). C5: Relocate Yes (P). All 5 main conditions met -> **Selected**.",
    },
    {
      level: "Easy",
      q: "[Shared Rules] Rohan holds a B.Sc. with 75% marks, was born on March 10, 1999, has 3 years of analytics experience, scored 70 in the online test, and is willing to relocate. What is the decision?",
      options: ["Selected", "Rejected", "Refer to VP Analytics", "Refer to Recruitment Director"],
      ans: "B",
      sol: "C1: 75% (P). C2: 27 yrs (P). C3: 3 yrs (P). **C4 requires strictly MORE than 70** (`> 70`); Rohan scored exactly `70` -> **FAIL**! No exception covers C4 -> **Rejected**.",
    },
    {
      level: "Easy",
      q: "[Shared Rules] Anjali holds a BCA with 68% marks, was born on August 20, 2002, has 1 year of IT experience, scored 85 in the test, is willing to relocate, and holds a PG Diploma in Data Science. What is the decision?",
      options: ["Selected", "Rejected", "Refer to VP Analytics", "Data Inadequate"],
      ans: "C",
      sol: "C1: 68% (P). C2: Born Aug 20, 2002 -> 23 yrs on July 1, 2026 (P). **C3: 1 yr < 2 yrs (F)**. C4: 85 > 70 (P). C5: Yes (P). Only C3 fails and PG Diploma is held -> Exception **E1** -> **Refer to VP Analytics**.",
    },
    {
      level: "Easy",
      q: "[Shared Rules] Vikram graduated with 58% marks, was born on November 5, 1998, has 5 years of analytics experience, scored 78 in the test, and is willing to relocate. What is the decision?",
      options: ["Selected", "Rejected", "Refer to VP Analytics", "Refer to Recruitment Director"],
      ans: "D",
      sol: "**C1: 58% (F, within 55%-59.9%)**. C2: Born Nov 5, 1998 -> 27 yrs on July 1, 2026 (P). C3: 5 yrs (P, also >= 4 yrs!). C4: 78 > 70 (P). C5: Yes (P). Exception **E2** triggers -> **Refer to Recruitment Director**.",
    },
    {
      level: "Easy",
      q: "[Shared Rules] Pooja graduated with 82% marks, was born on April 4, 2001, has 2.5 years of IT experience, scored 88 in the test, and is willing to relocate — however, her PG Diploma status is not given. What is the decision?",
      options: ["Selected", "Data Inadequate", "Refer to VP Analytics", "Rejected"],
      ans: "A",
      sol: "C1: 82% (P). C2: 25 yrs (P). C3: 2.5 >= 2 (P). C4: 88 > 70 (P). C5: Yes (P). All 5 main conditions ALREADY pass, so E1 is never even needed! -> **Selected**.",
    },
    {
      level: "Medium",
      q: "[Shared Rules] Karan graduated with 66% marks, was born on July 1, 1997, has 3 years of IT experience, scored 80 in the test, and is willing to relocate. What is the decision?",
      options: ["Selected", "Rejected", "Refer to VP Analytics", "Refer to Recruitment Director"],
      ans: "B",
      sol: "Check exact birthday cutoff! On **July 1, 2026**, someone born on **July 1, 1997** turns exactly **29 years old** (`2026 - 1997 = 29`). C2 caps age at 28 inclusive -> **FAIL**! No exception covers C2 -> **Rejected**.",
    },
    {
      level: "Medium",
      q: "[Shared Rules] Meera graduated with 64% marks, was born on July 2, 1997, has 4 years of IT experience, scored 79 in the test, and is willing to relocate. What is the decision?",
      options: ["Rejected", "Refer to Recruitment Director", "Selected", "Data Inadequate"],
      ans: "C",
      sol: "Born **July 2, 1997** -> on July 1, 2026 her 29th birthday is *tomorrow*! So she is still **28 years old** -> C2 **PASS**! C1 (64%), C3 (4 yrs), C4 (79 > 70), C5 (Yes) all pass -> **Selected**.",
    },
    {
      level: "Medium",
      q: "[Shared Rules] Samir graduated with 54% marks, was born on February 12, 1999, has 6 years of analytics experience, scored 90 in the test, and is willing to relocate. What is the decision?",
      options: ["Selected", "Refer to Recruitment Director", "Refer to VP Analytics", "Rejected"],
      ans: "D",
      sol: "Check E2 carefully! E2 rescues ONLY **55% to 59.9%** marks. Samir has **54%**, which falls BELOW the 55% exception floor -> **Rejected**.",
    },
    {
      level: "Medium",
      q: "[Shared Rules] Divya graduated with 71% marks, was born on September 15, 2001, has 1 year of IT experience, scored 76 in the test, is willing to relocate, and her PG Diploma status is NOT mentioned. What is the decision?",
      options: ["Data Inadequate", "Rejected", "Refer to VP Analytics", "Selected"],
      ans: "A",
      sol: "C1 (71%), C2 (24 yrs), C4 (76 > 70), C5 (Yes) all PASS. Only **C3** fails (1 yr < 2 yrs). Whether she holds a PG Diploma decides between `Refer to VP Analytics` and `Rejected` -> **Data Inadequate**.",
    },
    {
      level: "Hard",
      q: "[Shared Rules] Arjun graduated with 57% marks, was born on January 20, 2000, has 1.5 years of IT experience, scored 84 in the test, is willing to relocate, and holds a PG Diploma in Data Science. What is the decision?",
      options: ["Refer to VP Analytics", "Refer to Recruitment Director", "Rejected", "Data Inadequate"],
      ans: "C",
      sol: "Check failures carefully: **C1=F** (57% < 60%) AND **C3=F** (1.5 < 2 yrs). **TWO conditions failed!** Exceptions apply only when ALL other conditions pass -> **Rejected**.",
    },
    // Q11..Q20: Standalone Decision-Making Scenarios
    {
      level: "Easy",
      q: "Home-Loan Rule: Monthly income >= Rs. 50,000, credit score >= 720, and existing EMIs <= 40% of income. Exception: Credit score 690-719 with income >= Rs. 90,000 goes to Branch Manager. Amit earns Rs. 95,000/month, has credit score 705, and existing EMIs Rs. 30,000. Decision?",
      options: ["Approve directly", "Reject", "Refer to Branch Manager", "Data Inadequate"],
      ans: "C",
      sol: "Income: 95,000 >= 50,000 (P). EMIs: 30,000 / 95,000 = 31.6% <= 40% (P). Credit score: 705 (F, in 690-719). Exception sub-rule: income 95,000 >= 90,000 (P) -> **Refer to Branch Manager**.",
    },
    {
      level: "Easy",
      q: "Scholarship Rule: Family income <= Rs. 4 lakh, GPA >= 8.5, and zero backlogs. Exception: Income Rs. 4-5 lakh with GPA >= 9.4 goes to Dean. Kavya has income Rs. 4.8 lakh, GPA 9.2, and zero backlogs. Decision?",
      options: ["Award scholarship", "Refer to Dean", "Data Inadequate", "Reject"],
      ans: "D",
      sol: "Income fails (4.8L > 4L). Check exception: GPA 9.2 is BELOW 9.4 (`9.2 < 9.4`). Neither main rule nor exception is met -> **Reject**.",
    },
    {
      level: "Medium",
      q: "Vendor Bid Rule: Turnover >= Rs. 10 crore, ISO certified, >= 3 prior projects, bid <= Rs. 2 crore. Firm X has Rs. 12 crore turnover, 4 prior projects, bid Rs. 1.9 crore, ISO status missing. Decision?",
      options: ["Approve bid", "Data Inadequate", "Reject bid", "Refer to Board"],
      ans: "B",
      sol: "Turnover (P), prior projects (P), bid (P). ISO certification is unstated and determines pass vs reject directly -> **Data Inadequate**.",
    },
    {
      level: "Hard",
      q: "Same Vendor Bid Rule (Turnover >= 10 Cr, ISO certified, >= 3 projects, bid <= 2 Cr). Firm Y has Rs. 14 crore turnover, 5 projects, bid Rs. 2.15 crore, and ISO certification is NOT mentioned. Decision?",
      options: ["Data Inadequate", "Reject bid", "Approve bid", "Refer to Board"],
      ans: "B",
      sol: "Bid `Rs. 2.15 crore > Rs. 2 crore` is an unconditional **hard fail** (no exception clause exists!). Missing ISO status cannot rescue Firm Y -> **Reject bid**.",
    },
    {
      level: "Medium",
      q: "Promotion Rule: >= 4 yrs in current band, average rating > 3.8, zero warnings. Exception: 3 to <4 yrs with rating >= 4.6 goes to HR VP. Priya has 3.5 yrs, rating 4.7, zero warnings. Decision?",
      options: ["Promote directly", "Reject", "Data Inadequate", "Refer to HR VP"],
      ans: "D",
      sol: "Tenure 3.5 fails `>= 4`, rating 4.7 > 3.8 (P), warnings 0 (P). Exception applies: 3 <= 3.5 < 4 AND rating 4.7 >= 4.6 -> **Refer to HR VP**.",
    },
    {
      level: "Medium",
      q: "Pilot License Rule: Age >= 18, flight hours >= 40, Class-2 medical = Pass, written exam >= 75%. No exceptions. Raj is 19, has 45 flight hours, medical Pass, written exam 74%. Decision?",
      options: ["Grant license", "Reject", "Refer to Chief Instructor", "Data Inadequate"],
      ans: "B",
      sol: "Written exam `74% < 75%` fails with NO exception clause -> **Reject**.",
    },
    {
      level: "Hard",
      q: "Software Release Gate: Zero P0 bugs, test coverage >= 85%, load test <= 250 ms, security sign-off = Yes. Exception: coverage 80%-84.9% with lead QA waiver -> Release Manager review. Build #42 has 0 P0 bugs, 82% coverage, 240 ms load, security = Yes, QA waiver = Yes. Decision?",
      options: ["Ship directly", "Block release", "Release Manager review", "Data Inadequate"],
      ans: "C",
      sol: "P0=0 (P), load 240 <= 250 (P), security Yes (P), coverage 82% (F, within 80-84.9%) + QA waiver Yes -> **Release Manager review**.",
    },
    {
      level: "Hard",
      q: "Export Permit Rule: License valid, tariff paid, batch weight <= 500 kg, hazmat check = Pass. Exception: Weight 501-550 kg with safety officer sign-off -> Customs Head. Shipment Z: valid license, tariff paid, 530 kg, hazmat check = Fail, safety officer sign-off = Yes. Decision?",
      options: ["Block shipment", "Refer to Customs Head", "Approve shipment", "Data Inadequate"],
      ans: "A",
      sol: "TWO failures occur: weight 530 > 500 (F) AND hazmat check = Fail (hard fail!). Safety sign-off covers weight ONLY when all other rules pass -> **Block shipment**.",
    },
    {
      level: "Hard",
      q: "Research Grant Rule: PhD OR Master's with >= 2 published papers; budget <= Rs. 8 lakh; ethics approval = Yes. Team K: Master's with 2 papers, budget Rs. 8.0 lakh, ethics approval = Yes. Decision?",
      options: ["Reject", "Data Inadequate", "Refer to Ethics Chair", "Approve grant"],
      ans: "D",
      sol: "First OR condition: Master's + 2 >= 2 papers -> **PASS**. Budget: `8.0 <= 8.0` -> **PASS** (inclusive!). Ethics: Yes -> **PASS**. All met -> **Approve grant**.",
    },
    {
      level: "Hard",
      q: "Faculty Fellowship Rule: Age <= 40 on July 1, 2026; >= 5 yrs teaching; >= 3 indexed papers. Exception: 4-4.9 yrs teaching with >= 6 papers -> Director. Dr. Sen was born July 1, 1986, has 4.5 yrs teaching, and 6 indexed papers. Decision?",
      options: ["Refer to Director", "Select directly", "Reject", "Data Inadequate"],
      ans: "A",
      sol: "Age on July 1, 2026: born July 1, 1986 -> turns **40 today** -> `40 <= 40` (**PASS**, inclusive!). Papers: `6 >= 3` (**PASS**). Only teaching fails (`4.5 < 5`), and `4 <= 4.5 < 5` with `6 >= 6` papers activates the exception -> **Refer to Director**.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Situation", "Verdict", "Critical Check"],
      rows: [
        ["All main conditions PASS", "Selected / Approve", "Even if exception fields are blank!"],
        ["Any hard-fail (uncovered) condition FAILS", "Rejected", "Even if other fields are missing!"],
        ["2 or more main conditions FAIL", "Rejected", "Exceptions never stack together."],
        ["Exactly 1 covered fail + sub-rule PASS", "Refer to Authority", "Check sub-rule floor (e.g., 55%-59.9%)."],
        ["0 hard fails + blank alters verdict", "Data Inadequate", "Verify blank genuinely flips outcome."],
      ],
      colWidths: [34, 24, 42],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "3-Second Final Check Before Clicking",
      items: [
        "Re-read every inequality word: `more than` (`>`) vs `at least` (`>=`), `less than` (`<`) vs `not more than` (`<=`).",
        "Check **month and day** when computing exact age against the stated cutoff date!",
        "Check total **number of fails** before applying any exception clause.",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 20: Logical Venn Diagrams
// ===========================================================================

// Shared 3-circle survey diagram data (Q1..Q6)
const CLUB_SURVEY = {
  onlyA: 28, // Music only
  onlyB: 22, // Dance only
  onlyC: 18, // Art only
  abOnly: 16, // M & D only
  acOnly: 14, // M & A only
  bcOnly: 12, // D & A only
  all3: 10, // M & D & A
  total: 150,
};

const LR_20 = {
  filename: "LR_20_Logical_Venn_Diagrams.pdf",
  moduleTag: "MODULE 20",
  folderLabel: "20. Venn Diagrams",
  title: "Logical Venn Diagrams",
  subtitle: "Match real-world classes to the right circle patterns and solve 2-set and 3-set region-counting problems accurately.",
  keyOutcomes: [
    "Identify the exact circle layout for 3 real-world classes (subset, disjoint, 2-in-1, partial overlaps)",
    "Distinguish 'A' (entire circle) from 'Only A', 'Exactly two', 'At least two', and 'None'",
    "Fill 3-circle Venn diagrams from the center outward to avoid double-counting overlaps",
    "Apply 2-set and 3-set inclusion-exclusion formulas plus min/max overlap bounds quickly",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Think of circles as labeled bags: items inside share a trait, and overlapping regions hold items wearing multiple labels.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "A **Logical Venn Diagram** uses overlapping circles inside a rectangle (the **Universal Set**) to show how groups relate. Exam questions fall into two halves: **(1) Class-Relationship Identification** (choosing which diagram fits three nouns like *Dogs, Pets, Cats*) and **(2) Quantitative Region Counting** (calculating how many people belong to one, two, all three, or none of the sets).",
    },
    {
      type: "diagram",
      kind: "venn",
      fullWidth: true,
      title: "Core Venn Building Blocks: Subset, Disjoint, Overlap, and Three-Way",
      height: 128,
      note: "A circle inside another = 'ALL A are B'. Separate circles = 'NO A is B'. Overlapping circles = 'SOME A are B'.",
      panels: [
        { kind: "subset", labels: ["Apple", "Fruit"], caption: "Subset (All A are B)" },
        { kind: "disjoint", labels: ["Cat", "Dog"], caption: "Disjoint (No A is B)" },
        { kind: "overlap", labels: ["Student", "Singer"], mid: "Both", caption: "Partial Overlap (Some)" },
        {
          kind: "three",
          labels: ["A", "B", "C"],
          caption: "3-Set (7 Inner Regions)",
          values: [
            { text: "1", dx: -0.78, dy: 0.14 },
            { text: "2", dx: 0.78, dy: 0.14 },
            { text: "3", dx: 0, dy: -0.56 },
            { text: "4", dx: 0, dy: 0.46 },
            { text: "5", dx: -0.34, dy: -0.14 },
            { text: "6", dx: 0.34, dy: -0.14 },
            { text: "7", dx: 0, dy: 0.04, red: true },
          ],
        },
      ],
    },
    {
      type: "heading",
      text: "Reading the 7 Regions of a 3-Circle Diagram",
    },
    {
      type: "bullets",
      items: [
        "**Regions 1, 2, 3:** **Only A**, **Only B**, **Only C** (inside exactly 1 circle).",
        "**Regions 4, 5, 6:** **A & B only**, **A & C only**, **B & C only** (inside **exactly 2** circles — excluding center `7`!).",
        "**Region 7 (red center):** **All three (`A & B & C`)**.",
        "**Region 8 (outside all circles):** **Neither / None** = `Total - (Region 1 + ... + Region 7)`.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "The #1 Wording Trap: 'A' vs 'Only A'",
      items: [
        "**'Students who like Tea' (`n(T)`):** ENTIRE circle T -> `1 + 4 + 5 + 7`!",
        "**'Students who like ONLY Tea':** Just the outer crescent -> `1`!",
        "**'Tea AND Coffee' (`n(T & C)`):** Football overlap -> `4 + 7` (NOT just `4`!).",
        "**'Tea AND Coffee ONLY':** Excludes the third hobby -> just `4`!",
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Inclusion-Exclusion Rules",
      subtitle: "Exact identities explaining WHY double-counted overlaps must be subtracted once — and triple-counted centers added back!",
      fullWidth: true,
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "2-Set Inclusion-Exclusion Principle",
          formula: "n(A OR B) = n(A) + n(B) - n(A AND B)   |   None = Total - n(A OR B)",
          why: "Adding n(A) + n(B) counts the overlap (A AND B) twice, so subtract it once to count every person once.",
        },
        {
          name: "2-Set Exclusive Counts",
          formula: "Only A = n(A) - n(A & B)   |   Exactly One = n(A) + n(B) - 2*n(A & B)",
          why: "Each person in the overlap sits in BOTH circles; removing them leaves only single-circle members.",
        },
        {
          name: "3-Set Inclusion-Exclusion Principle",
          formula: "n(A OR B OR C) = n(A)+n(B)+n(C) - [n(A&B)+n(B&C)+n(C&A)] + n(A&B&C)",
          why: "The center (A&B&C) is added 3 times, then subtracted 3 times -> net 0! Add it back +1 so it is counted once.",
        },
        {
          name: "3-Set 'Exactly Two' & 'At Least Two'",
          formula: "Exactly 2 = [n(A&B)+n(B&C)+n(C&A)] - 3*n(All3)   |   At least 2 = Exactly 2 + n(All3)",
          why: "Each pairwise sum includes n(All3) inside it. Across 3 pairs, n(All3) appears 3 times -> subtract 3x for 'Exactly 2', 2x for 'At least 2'.",
        },
        {
          name: "Min / Max Overlap Bounds (2 Sets)",
          formula: "Max(A & B) = min(n(A), n(B))   |   Min(A & B) = max(0, n(A) + n(B) - Total)",
          why: "Overlap peaks when the smaller group sits completely inside the larger group, and hits its minimum when groups spread out as far as Total allows.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Class-Relationship Patterns & 5. Center-Out Solving",
      subtitle: "Master all 7 classic 3-noun layouts and the step-by-step filling order for quantitative surveys.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.15,
      headers: ["3-Class Pattern", "Geometric Description", "Classic Real-World Example", "Why That Layout Holds"],
      rows: [
        ["Chain Subset", "Circle 1 inside Circle 2 inside Circle 3", "Seconds, Minutes, Hours", "Every second belongs in a minute, every minute in an hour."],
        ["2 Disjoint in 1", "Two separate circles both inside a 3rd", "Apples, Mangoes, Fruits", "No apple is a mango, yet both are strictly fruits."],
        ["3 Disjoint", "Three completely separate circles", "Table, Chair, Ceiling Fan", "None of the three objects belongs to another."],
        ["1 Subset + 1 Partial", "A inside B; C cuts across both A and B", "Squares, Rectangles, Blue Items", "Every square is a rectangle; blue items include some of both."],
        ["2 Disjoint + 1 Bridge", "A and B separate; C overlaps BOTH A & B", "Dogs, Cats, Pets", "No dog is a cat; some dogs and some cats are kept as pets."],
        ["Chain Partial + 1 Apart", "A overlaps B; C completely separate", "Doctors, Authors, Tables", "Some doctors write books; neither is a table."],
        ["3-Way Mutual Overlap", "All 3 circles pairwise & centrally overlap", "Students, Singers, Swimmers", "A person can hold any combination of 1, 2, or all 3 roles."],
      ],
      colWidths: [20, 26, 22, 32],
    },
    {
      type: "heading",
      text: "The Center-Out Method (Zero Double-Counting!)",
    },
    {
      type: "bullets",
      items: [
        "**Step 1 — Fill the Center first:** Place `n(A & B & C)` right in Region 7.",
        "**Step 2 — Fill the 3 Petals:** For each pair, subtract the center: `abOnly = n(A & B) - n(All3)`.",
        "**Step 3 — Fill the 3 Crescents:** For each circle, subtract all 3 inner pieces: `onlyA = n(A) - (abOnly + acOnly + All3)`.",
        "**Step 4 — Find Outside (`None`):** Add all 7 inner numbers to get the Union, then `None = Total - Union`. Double-check that every region is `>= 0`!",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Quick Check for Tricky Noun Sets",
      items: [
        "Always check **biological/logical truth**, NOT stereotypes! E.g., `Doctors, Women, Mothers` -> **all Mothers are Women** (`M subset W`), and **Doctors overlap both** (`D` cuts `M` and `W`).",
        "Check whether `A` and `B` are **strictly disjoint** (Dogs vs Cats) or merely **sometimes overlap** (Doctors vs Singers).",
      ],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples covering class patterns, 2-set surveys, center-out 3-set counts, and min/max bounds.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Identifying a 3-Class Layout",
          level: "Easy",
          q: "Which Venn pattern best represents: **Mothers, Women, Engineers**?",
          steps: [
            "Relationship 1 (`Mothers` vs `Women`): Every mother is biologically a woman -> `Mothers` sits completely **inside** `Women`.",
            "Relationship 2 (`Engineers` vs `Mothers/Women`): Some engineers are mothers, some are women who are not mothers, and some are men -> `Engineers` **partially overlaps both** circles.",
          ],
          ans: "One circle inside a second, with the third overlapping both",
        },
        {
          title: "2-Set Inclusion-Exclusion & 'None'",
          level: "Easy",
          q: "In a class of 60 students, 38 play Football, 27 play Chess, and 15 play both. How many play NEITHER game?",
          steps: [
            "Find Union: `n(F OR C) = 38 + 27 - 15 = 50`.",
            "Subtract from Total: `None = 60 - 50 = 10`.",
            "Quick cross-check: Only F (`23`) + Both (`15`) + Only C (`12`) + None (`10`) = `60`!",
          ],
          ans: "10 students",
        },
        {
          title: "2-Set Algebraic Missing Overlap",
          level: "Medium",
          q: "Out of 100 employees, 68 know SQL, 54 know Python, and 12 know neither. How many know ONLY SQL?",
          steps: [
            "Union = `100 - 12 = 88`.",
            "Overlap `n(SQL & Python) = 68 + 54 - 88 = 34`.",
            "Read the exact wording ('ONLY SQL'): `68 - 34 = 34`.",
          ],
          ans: "34 employees",
        },
        {
          title: "3-Set Center-Out Method",
          level: "Medium",
          q: "Among 80 readers: 40 read News (N), 35 read Fiction (F), 30 read Tech (T); 15 read N&F, 12 read N&T, 10 read F&T; and 5 read all three. How many read (a) EXACTLY two genres and (b) NONE?",
          steps: [
            "**Center:** `All 3 = 5`.",
            "**Petals:** `N&F only = 15 - 5 = 10`; `N&T only = 12 - 5 = 7`; `F&T only = 10 - 5 = 5`.",
            "**(a) Exactly two:** `10 + 7 + 5 = 22`.",
            "**Crescents:** `Only N = 40 - 10 - 7 - 5 = 18`; `Only F = 35 - 10 - 5 - 5 = 15`; `Only T = 30 - 7 - 5 - 5 = 13`.",
            "**(b) Union:** `18 + 15 + 13 + 10 + 7 + 5 + 5 = 73` -> `None = 80 - 73 = 7`.",
          ],
          ans: "Exactly two = 22, None = 7",
        },
        {
          title: "Finding All-Three From Total Union",
          level: "Hard",
          q: "In a survey of 120 commuters, every commuter uses at least one mode (Bus, Metro, Cab). Counts: B=65, M=55, C=45; B&M=25, B&C=20, M&C=15. How many use all three?",
          steps: [
            "Since everyone uses at least one mode, `Union = 120`.",
            "Plug into 3-set formula: `120 = (65 + 55 + 45) - (25 + 20 + 15) + x`.",
            "`120 = 165 - 60 + x` -> `120 = 105 + x` -> `x = 15`.",
            "Sanity check: `B&M only=10, B&C only=5, M&C only=0`, `Only B=35, Only M=30, Only C=25` -> sum `= 120` (all >= 0!).",
          ],
          ans: "15 commuters",
        },
        {
          title: "Maximum vs Minimum Overlap",
          level: "Hard",
          q: "In a group of 100 people, 78 drink Tea and 64 drink Coffee. Find the minimum and maximum possible number of people who drink BOTH.",
          steps: [
            "**Maximum:** Put the entire Coffee group inside the Tea group -> `min(78, 64) = 64`.",
            "**Minimum:** Push Tea and Coffee as far apart as 100 allows -> `max(0, 78 + 64 - 100) = 42`.",
          ],
          ans: "Minimum = 42, Maximum = 64",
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
      subtitle: "Region-counting shortcuts paired with the wording traps that cost easy marks.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Center-Out ALWAYS:** Write `All 3` first, subtract it from pairs, subtract all inside parts from circles — never start from the outside!",
        "**One-line 'Exactly 2' shortcut:** `Sum(Pairs) - 3 × All3`. For `'At least 2'`: `Sum(Pairs) - 2 × All3`.",
        "**Percentage = Total 100:** When data is in percentages, set `Total = 100` and work cleanly with integers.",
        "**Pairwise test for 3 nouns:** Test `A vs B`, `B vs C`, `A vs C` separately using `ALL / SOME / NO` — lock the exact pattern in 5 seconds!",
        "**Fast sum check:** After filling all 7 regions + `None`, confirm they add back to `Total` — catches any subtraction slip instantly.",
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
        "**Confusing 'A' with 'Only A':** In `'How many know SQL?'` include overlaps; only exclude overlaps when the question says **`only`**, **`just`**, or **`exclusively`**.",
        "**Forgetting to subtract All-3 from pairwise totals:** `'15 play Football and Chess'` normally INCLUDES those who play all three — unless it explicitly says `'only'`!",
        "**Confusing 'Exactly 2' with 'At least 2':** `'At least 2'` INCLUDES the center (`All 3`); `'Exactly 2'` excludes it!",
        "**Double-counting Total:** Adding `n(A) + n(B) + n(C)` without subtracting overlaps can exceed `Total` — huge warning sign!",
        "**Stereotyping nouns:** Never assume `'Doctors'` and `'Authors'` are disjoint — always test whether *even one* real example can hold both traits.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Phrase in Question", "Exact Formula / Regions", "Watch Out For"],
      rows: [
        ["Only A", "n(A) - abOnly - acOnly - all3", "Just the outer crescent of A."],
        ["A and B (both A & B)", "abOnly + all3", "Includes all3 unless wording says 'only'!"],
        ["Exactly 2 sets", "abOnly + acOnly + bcOnly  = Sum(Pairs) - 3*All3", "Excludes the center (All3)."],
        ["At least 2 sets", "Exactly 2 + all3  = Sum(Pairs) - 2*All3", "INCLUDES the center (All3)."],
        ["Exactly 1 set", "onlyA + onlyB + onlyC  = Sum(Singles) - 2*Sum(Pairs) + 3*All3", "Excludes all overlaps."],
        ["Neither / None", "Total - Union", "Check whether stem says 'everybody chose >=1'."],
      ],
      colWidths: [25, 43, 32],
    },
  ],
  practiceNoteTitle: "Shared Data for Questions 1 to 6: Student Club Survey (Total = 150 Students)",
  practiceNote:
    "**Questions 1 to 6** refer strictly to the 3-circle Venn diagram below showing **exclusive region counts** for **Music (M)**, **Dance (D)**, and **Art (A)** clubs among **150 students** (`30 students` joined **none** of the three clubs). **Questions 7 to 20** are independent standalone questions.",
  practiceDiagram: {
    type: "diagram",
    kind: "venn",
    fullWidth: true,
    title: "Exclusive Club Membership Regions (Q1 to Q6 | Total = 150, None = 30)",
    height: 150,
    note: "Each value sits INSIDE its exact exclusive region: M only = 28, D only = 22, A only = 18, M&D only = 16, M&A only = 14, D&A only = 12, All three = 10, Outside all circles (None) = 30.",
    panels: [
      {
        kind: "three",
        labels: ["M", "D", "A"],
        caption: "Union = 120 | None = 30 | Total = 150",
        values: [
          { text: "28", dx: -0.78, dy: 0.14 },
          { text: "22", dx: 0.78, dy: 0.14 },
          { text: "18", dx: 0, dy: -0.56 },
          { text: "16", dx: 0, dy: 0.46 },
          { text: "14", dx: -0.34, dy: -0.14 },
          { text: "12", dx: 0.34, dy: -0.14 },
          { text: "10", dx: 0, dy: 0.04, red: true },
        ],
      },
    ],
  },
  practiceQuestions: [
    // Q1..Q6: Shared Club Survey Venn Diagram (M, D, A)
    {
      level: "Easy",
      q: "[Shared Diagram] How many students joined Music (M) in total (including those also in Dance or Art)?",
      options: ["68", "28", "58", "60"],
      ans: "A",
      sol: "Add all 4 exclusive regions inside circle M: `28 (M only) + 16 (M&D only) + 14 (M&A only) + 10 (All 3) = 68` students.",
    },
    {
      level: "Easy",
      q: "[Shared Diagram] How many students joined EXACTLY one club?",
      options: ["58", "68", "78", "120"],
      ans: "B",
      sol: "Sum the three outer crescents: `28 (M only) + 22 (D only) + 18 (A only) = 68` students.",
    },
    {
      level: "Easy",
      q: "[Shared Diagram] How many students joined BOTH Dance (D) and Art (A) (including those also in Music)?",
      options: ["12", "14", "22", "32"],
      ans: "C",
      sol: "The football overlap of D and A contains `12 (D&A only) + 10 (All 3) = 22` students. (Do not stop at 12 unless the question says 'only'!)",
    },
    {
      level: "Medium",
      q: "[Shared Diagram] How many students joined EXACTLY two clubs?",
      options: ["30", "32", "52", "42"],
      ans: "D",
      sol: "Add the three pairwise-only petals (excluding the center 10): `16 (M&D only) + 14 (M&A only) + 12 (D&A only) = 42` students.",
    },
    {
      level: "Medium",
      q: "[Shared Diagram] How many students joined AT LEAST two clubs?",
      options: ["52", "42", "68", "10"],
      ans: "A",
      sol: "'At least two' means exactly two OR all three: `42 (exactly 2) + 10 (all 3) = 52` students.",
    },
    {
      level: "Hard",
      q: "[Shared Diagram] What percentage of the 150 students joined Art (A) OR Dance (D), OR both (i.e., `n(D OR A)`)?",
      options: ["54%", "61.3%", "60%", "64%"],
      ans: "B",
      sol: "First find `n(D OR A)` by adding every region inside D or A (or subtract `M only + None` from 150!): `150 - (28 + 30) = 92`. Check directly: `22 + 18 + 16 + 14 + 12 + 10 = 92`. Percentage: `(92 / 150) × 100 = 61.33...% ~= 61.3%`.",
    },
    // Q7..Q12: 3-Class Logical Relationship Identification
    {
      level: "Easy",
      q: "Which Venn diagram pattern correctly represents: **Seconds, Minutes, Hours**?",
      options: [
        "Three completely separate circles",
        "Two separate circles inside a third circle",
        "Three concentric circles (one inside the second, inside the third)",
        "Three mutually overlapping circles",
      ],
      ans: "C",
      sol: "Every second lies inside a minute, and every minute lies inside an hour -> a strict **chain subset** (`Seconds inside Minutes inside Hours`).",
    },
    {
      level: "Easy",
      q: "Which Venn diagram pattern correctly represents: **Carrots, Potatoes, Vegetables**?",
      options: [
        "Three concentric circles",
        "Two mutually overlapping circles inside a third circle",
        "Three completely separate circles",
        "Two separate (disjoint) circles both completely inside a third circle",
      ],
      ans: "D",
      sol: "No carrot is a potato (disjoint), yet BOTH carrots and potatoes are vegetables -> **2 disjoint circles inside 1**.",
    },
    {
      level: "Easy",
      q: "Which Venn diagram pattern correctly represents: **Pen, Chair, Cloud**?",
      options: [
        "Three completely separate (disjoint) circles",
        "Two overlapping circles and one separate circle",
        "Two separate circles inside a third circle",
        "Three mutually overlapping circles",
      ],
      ans: "A",
      sol: "A pen, a chair, and a cloud belong to completely separate categories with zero shared members -> **3 disjoint circles**.",
    },
    {
      level: "Hard",
      q: "Which Venn diagram pattern correctly represents: **Dogs, Cats, Pets**?",
      options: [
        "Two separate circles both completely inside Pets",
        "Dogs and Cats separate; Pets overlaps partially with BOTH Dogs and Cats",
        "Three mutually overlapping circles",
        "Dogs inside Pets; Cats completely separate from both",
      ],
      ans: "B",
      sol: "No dog is a cat (disjoint). Importantly, NOT all dogs or cats are pets (strays and wild ones exist!) and pets also include birds/fish -> **Pets bridges across both Dogs and Cats partially**!",
    },
    {
      level: "Medium",
      q: "Which Venn diagram pattern correctly represents: **Squares, Rectangles, Red Objects**?",
      options: [
        "Three separate circles",
        "Two separate circles inside Red Objects",
        "Squares completely inside Rectangles; Red Objects partially overlaps both",
        "Three concentric circles",
      ],
      ans: "C",
      sol: "Every square is a special rectangle (`Squares inside Rectangles`). Some squares are red, some non-square rectangles are red, and some red objects are not rectangles -> **Red Objects cuts across both**.",
    },
    {
      level: "Medium",
      q: "Which Venn diagram pattern correctly represents: **Students, Musicians, Swimmers**?",
      options: [
        "Students inside Musicians; Swimmers separate",
        "Two separate circles inside Students",
        "Three separate circles",
        "Three mutually overlapping circles (all 7 regions possible)",
      ],
      ans: "D",
      sol: "Some students are musicians, some are swimmers, some are both, and non-students can also be musicians/swimmers -> **all 3 overlap mutually**.",
    },
    // Q13..Q20: Quantitative 2-Set & 3-Set Word Problems
    {
      level: "Easy",
      q: "In a group of 90 tourists, 52 speak English, 48 speak Hindi, and 18 speak both. How many speak NEITHER language?",
      options: ["8", "10", "12", "6"],
      ans: "A",
      sol: "Union = `52 + 48 - 18 = 82`. Neither = `90 - 82 = 8` tourists. (Check: Only E 34 + Both 18 + Only H 30 + Neither 8 = 90.)",
    },
    {
      level: "Medium",
      q: "Out of 200 surveyed shoppers, 130 buy Fresh Fruit, 110 buy Oats, and 20 buy neither. How many buy ONLY Oats?",
      options: ["60", "50", "40", "70"],
      ans: "B",
      sol: "Union = `200 - 20 = 180`. Both = `130 + 110 - 180 = 60`. Only Oats = `110 - 60 = 50` shoppers.",
    },
    {
      level: "Medium",
      q: "In a survey of students (in percentages), 65% passed Maths, 55% passed Physics, and 15% failed both. What percentage passed ONLY Maths?",
      options: ["25%", "35%", "30%", "40%"],
      ans: "C",
      sol: "Take Total = 100. Union = `100 - 15 = 85`. Both = `65 + 55 - 85 = 35`. Only Maths = `65 - 35 = 30%`.",
    },
    {
      level: "Medium",
      q: "In a gym of 100 members, 62 do Cardio, 48 do Weights, and 35 do Yoga. Pairwise: 22 do Cardio & Weights, 18 do Cardio & Yoga, 14 do Weights & Yoga, and 7 do all three. How many members do NONE of the three?",
      options: ["4", "6", "10", "2"],
      ans: "D",
      sol: "Apply 3-set Inclusion-Exclusion: `Union = (62 + 48 + 35) - (22 + 18 + 14) + 7 = 145 - 54 + 7 = 98`. None = `100 - 98 = 2` members.",
    },
    {
      level: "Hard",
      q: "Using a 3-set survey: `n(A) = 50`, `n(B) = 45`, `n(C) = 40`; `n(A&B) = 18`, `n(A&C) = 15`, `n(B&C) = 12`; and `n(A&B&C) = 6`. How many people belong to EXACTLY ONE set?",
      options: ["63", "57", "69", "51"],
      ans: "A",
      sol: "Fill center-out: `abOnly = 12, acOnly = 9, bcOnly = 6, all3 = 6`. Now crescents: `Only A = 50 - 12 - 9 - 6 = 23`; `Only B = 45 - 12 - 6 - 6 = 21`; `Only C = 40 - 9 - 6 - 6 = 19`. Sum = `23 + 21 + 19 = 63`! (Formula check: `135 - 2×45 + 3×6 = 135 - 90 + 18 = 63`.)",
    },
    {
      level: "Hard",
      q: "In a colony of 140 households, every household subscribes to at least one service among Fibre (F), Cable (C), and App (A). Given F=75, C=65, A=55; F&C=24, F&A=22, C&A=18. How many households subscribe to ALL THREE services?",
      options: ["7", "9", "11", "13"],
      ans: "B",
      sol: "Since every household has at least one service, `Union = 140`. Thus `140 = (75 + 65 + 55) - (24 + 22 + 18) + x` -> `140 = 195 - 64 + x` -> `140 = 131 + x` -> `x = 9`! Check: `Only F=38, Only C=32, Only A=24, F&C only=15, F&A only=13, C&A only=9, All3=9` -> sum = `140`.",
    },
    {
      level: "Hard",
      q: "In an office of 120 staff, 85 attend Workshop X and 70 attend Workshop Y. What is `(minimum possible both, maximum possible both)`?",
      options: ["(25, 70)", "(35, 85)", "(35, 70)", "(15, 70)"],
      ans: "C",
      sol: "`Min = max(0, 85 + 70 - 120) = 35`. `Max = min(85, 70) = 70`. Ordered pair = `(35, 70)`.",
    },
    {
      level: "Hard",
      q: "In a survey of 200 readers, 90 read Politics (P), 80 read Science (S), and 70 read History (H). Pairwise totals: P&S=30, P&H=25, S&H=20; and 10 read all three. How many readers read AT MOST one genre (i.e., either exactly one genre OR none)?",
      options: ["115", "125", "135", "145"],
      ans: "D",
      sol: "First count `At least two = Sum(Pairs) - 2 × All3 = (30 + 25 + 20) - 2×10 = 75 - 20 = 55`. Every reader either reads `at most one` OR `at least two`! So `At most one = 200 - 55 = 145`! (Cross-check: `Union = 240 - 75 + 10 = 175`, `None = 25`, `Only P=45, Only S=40, Only H=35` -> `25 + 45 + 40 + 35 = 145`!)",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Formula / Rule", "Expression", "Watch Out For"],
      rows: [
        ["2-Set Union", "n(A) + n(B) - n(A & B)", "Subtract overlap once!"],
        ["3-Set Union", "Sum(1) - Sum(2) + n(All 3)", "Add center back once!"],
        ["Exactly 2 / At least 2", "Sum(2) - 3*All3  |  Sum(2) - 2*All3", "'At least' includes center; 'Exactly' excludes it."],
        ["Exactly 1", "Sum(1) - 2*Sum(2) + 3*All3", "Always fill center-out to double-check."],
        ["2-Set Bounds", "Min = max(0, A+B-T)  |  Max = min(A, B)", "At most one = Total - (at least two)."],
      ],
      colWidths: [25, 42, 33],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "3-Second Final Check Before Clicking",
      items: [
        "Did you re-read whether the question asks for **`A`** (entire circle) or **`ONLY A`** (outer crescent)?",
        "In 3-noun questions, check `Dogs, Cats, Pets` style **partial** traps — not all dogs are pets!",
        "Check that all 7 exclusive regions + `None` are `>= 0` and sum back to `Total`.",
      ],
    },
  ],
};

// ===========================================================================
// Export & Mathematical / Logical Verification Suite
// ===========================================================================

const MODULES = [LR_16, LR_17, LR_18, LR_19, LR_20];

export function verify() {
  const DIFF_TARGET = { Easy: 7, Medium: 7, Hard: 6 };
  for (const mod of MODULES) {
    assertMcqMeta(mod, 20, DIFF_TARGET);
  }

  // ---- Verify LR_16: 5-gate structured rubric per argument ----
  // Tuple: [argI_strong, argII_strong]
  const lr16Rubric = [
    [true, false],  // Q1: emissions vs bandwagon -> A
    [false, true],  // Q2: enjoy social media vs focus -> B
    [true, false],  // Q3: rural access vs walk 50km -> A
    [true, true],   // Q4: burnout vs global urgent ops -> C
    [false, false], // Q5: only way vs luxury tourists -> D
    [false, true],  // Q6: hairstyle vs fatal head injury -> B
    [true, false],  // Q7: budgeting/debt vs platitude -> A
    [true, true],   // Q8: clogged drains vs transition cost -> C
    [false, true],  // Q9: every problem forever vs downstream bottleneck -> B
    [true, true],   // Q10: speed/consistency vs training bias -> C
    [false, false], // Q11: grandpa anecdote vs looks cool -> D
    [true, true],   // Q12: practical skills vs town seats/cost -> C
    [false, false], // Q13: extreme false vs anecdote dismissal -> D
    [true, false],  // Q14: digital divide vs vague unknown -> A
    [true, true],   // Q15: grading/copying vs rural infra -> C
    [false, true],  // Q16: hailstone anecdote vs grid/fossil -> B
    [false, true],  // Q17: one manager anecdote vs structured feedback -> B
    [true, false],  // Q18: patient consent vs white coat authority -> A
    [false, false], // Q19: copy blindly vs every river forever -> D
    [false, false], // Q20: thrill of speeding vs dislike fines -> D
  ];
  assert.equal(lr16Rubric.length, 20);
  lr16Rubric.forEach(([s1, s2], i) => {
    const expected = s1 && s2 ? ARG_OPTS[2] : s1 ? ARG_OPTS[0] : s2 ? ARG_OPTS[1] : ARG_OPTS[3];
    assertAnswerMatches(LR_16, i + 1, expected);
  });

  // ---- Verify LR_17: Causal classification checks ----
  const lr17Expected = [
    CE_OPTS_STD[0],       // Q1: flood -> trains suspended
    CE_OPTS_STD[1],       // Q2: fever outbreak -> pharmacy queues
    CE_OPTS_STD[2],       // Q3: independent causes
    CE_OPTS_STD[3],       // Q4: common cause (heatwave / water outage)
    CE_OPTS_STD[0],       // Q5: lower interest -> more loan apps
    CE_OPTS_STD[1],       // Q6: dense fog -> delayed flights
    CE_OPTS_INDEP_EFF[2], // Q7: effects of independent causes
    CE_OPTS_STD[1],       // Q8: falling groundwater -> millet switch
    CE_OPTS_STD[1],       // Q9: landslide road closure -> cancellations
    CE_OPTS_STD[0],       // Q10: power cuts -> inverter sales
    "Both are effects of a common cause (e.g., heavy rain or extreme weather)", // Q11
    CE_OPTS_INDEP_EFF[2], // Q12: effects of independent causes
    CE_OPTS_STD[2],       // Q13: independent causes
    CE_OPTS_STD[3],       // Q14: common cause
    "Fact 1 is the immediate cause; Fact 2 is the principal (underlying) cause", // Q15
    CE_OPTS_STD[3],       // Q16: common cause (unexpected downpour)
    "Both figures rise together due to a common cause (bright, hot sunny days)", // Q17
    CE_OPTS_STD[0],       // Q18: central bank hike -> bank rates
    CE_OPTS_INDEP_EFF[2], // Q19: effects of independent causes
    CE_OPTS_STD[1],       // Q20: streaming shift -> cinema footfall drop
  ];
  assert.equal(lr17Expected.length, 20);
  lr17Expected.forEach((exp, i) => assertAnswerMatches(LR_17, i + 1, exp));

  // ---- Verify LR_18: 4-test structured rubric per Course of Action ----
  // [I_follows, II_follows]
  const lr18Rubric = [
    [true, false],  // Q1: lights/lanes vs ban bicycles -> A
    [true, true],   // Q2: aid/fans + morning slots -> C
    [false, true],  // Q3: cut city water vs valve/repair/tankers -> B
    [false, true],  // Q4: delete tax vs extend/upgrade -> B
    [false, true],  // Q5: close factories vs schedule/repair -> B
    [true, false],  // Q6: calibration checks vs arrest all -> A
    [false, false], // Q7: wait for collapse vs full-speed trucks -> D
    [true, true],   // Q8: clear breeding/nets + temp clinics -> C
    [false, true],  // Q9: fire team blindly vs audit/reset -> B
    [true, true],   // Q10: extra bins/pickup + signage -> C
    [true, false],  // Q11: token/online/triage vs close OPD -> A
    [false, false], // Q12: earplugs/unregulated vs demolish all -> D
    [false, false], // Q13: do nothing vs burn healthy fields -> D
    [false, true],  // Q14: suspend blindly vs inspect/manual -> B
    [true, true],   // Q15: audit/enforce + trash barriers -> C
    [true, false],  // Q16: restrict/audit vs cosmetic repaint -> A
    [true, false],  // Q17: fact-checks/flags vs shutdown internet -> A
    [true, true],   // Q18: bridge/scholarship + parent outreach -> C
    [false, false], // Q19: retroactive insurance vs zero inspections -> D
    [false, false], // Q20: self-buy vs discard bags -> D
  ];
  assert.equal(lr18Rubric.length, 20);
  lr18Rubric.forEach(([f1, f2], i) => {
    const expected = f1 && f2 ? COA_OPTS[2] : f1 ? COA_OPTS[0] : f2 ? COA_OPTS[1] : COA_OPTS[3];
    assertAnswerMatches(LR_18, i + 1, expected);
  });

  // ---- Verify LR_19: Exact Programmatic Eligibility Checks (ALL 20 MCQs!) ----
  const analystCases = [
    // Q1 Neha: 60%, DOB 2000-05-14 (26), 2y, 74, true
    { gradPct: 60, dob: [2000, 5, 14], expYrs: 2, testScore: 74, relocate: true, pgDiploma: false },
    // Q2 Rohan: 75%, DOB 1999-03-10 (27), 3y, 70 (strict >70 fails!), true
    { gradPct: 75, dob: [1999, 3, 10], expYrs: 3, testScore: 70, relocate: true, pgDiploma: false },
    // Q3 Anjali: 68%, DOB 2002-08-20 (23), 1y, 85, true, pgDiploma=true
    { gradPct: 68, dob: [2002, 8, 20], expYrs: 1, testScore: 85, relocate: true, pgDiploma: true },
    // Q4 Vikram: 58%, DOB 1998-11-05 (27), 5y, 78, true
    { gradPct: 58, dob: [1998, 11, 5], expYrs: 5, testScore: 78, relocate: true, pgDiploma: false },
    // Q5 Pooja: 82%, DOB 2001-04-04 (25), 2.5y, 88, true, pgDiploma=null
    { gradPct: 82, dob: [2001, 4, 4], expYrs: 2.5, testScore: 88, relocate: true, pgDiploma: null },
    // Q6 Karan: 66%, DOB 1997-07-01 (turns 29 on July 1, 2026 -> fails!), 3y, 80, true
    { gradPct: 66, dob: [1997, 7, 1], expYrs: 3, testScore: 80, relocate: true, pgDiploma: false },
    // Q7 Meera: 64%, DOB 1997-07-02 (still 28 on July 1, 2026 -> passes!), 4y, 79, true
    { gradPct: 64, dob: [1997, 7, 2], expYrs: 4, testScore: 79, relocate: true, pgDiploma: false },
    // Q8 Samir: 54% (<55 exception floor -> fails!), DOB 1999-02-12 (27), 6y, 90, true
    { gradPct: 54, dob: [1999, 2, 12], expYrs: 6, testScore: 90, relocate: true, pgDiploma: false },
    // Q9 Divya: 71%, DOB 2001-09-15 (24), 1y, 76, true, pgDiploma=null
    { gradPct: 71, dob: [2001, 9, 15], expYrs: 1, testScore: 76, relocate: true, pgDiploma: null },
    // Q10 Arjun: 57%, DOB 2000-01-20 (26), 1.5y (2 fails!), 84, true, pgDiploma=true
    { gradPct: 57, dob: [2000, 1, 20], expYrs: 1.5, testScore: 84, relocate: true, pgDiploma: true },
  ];
  assert.equal(exactAgeOn([1997, 7, 1], ANALYST_CUTOFF), 29);
  assert.equal(exactAgeOn([1997, 7, 2], ANALYST_CUTOFF), 28);
  assert.equal(exactAgeOn([1998, 7, 1], ANALYST_CUTOFF), 28); // Ex 1
  assert.equal(exactAgeOn([2005, 7, 2], ANALYST_CUTOFF), 20); // Ex 5
  analystCases.forEach((cand, idx) => {
    const verdict = evalAnalystCandidate(cand);
    assertAnswerMatches(LR_19, idx + 1, verdict);
  });
  // Verify LR_19 Q11..Q20 standalone logic
  // Q11 Home loan
  const q11Pass = 95000 >= 50000 && 30000 <= 0.4 * 95000;
  const q11Exc = 705 >= 690 && 705 <= 719 && 95000 >= 90000;
  assertAnswerMatches(LR_19, 11, q11Pass && q11Exc ? "Refer to Branch Manager" : "Reject");
  // Q12 Scholarship
  assertAnswerMatches(LR_19, 12, 4.8 <= 4 ? "Award scholarship" : 4.8 <= 5 && 9.2 >= 9.4 ? "Refer to Dean" : "Reject");
  // Q13 Vendor X (ISO missing, rest pass)
  assertAnswerMatches(LR_19, 13, 12 >= 10 && 4 >= 3 && 1.9 <= 2 ? "Data Inadequate" : "Reject bid");
  // Q14 Vendor Y (bid 2.15 > 2 hard fail)
  assertAnswerMatches(LR_19, 14, 2.15 > 2 ? "Reject bid" : "Data Inadequate");
  // Q15 Promotion
  assertAnswerMatches(LR_19, 15, 3.5 >= 3 && 3.5 < 4 && 4.7 >= 4.6 ? "Refer to HR VP" : "Reject");
  // Q16 Pilot
  assertAnswerMatches(LR_19, 16, 19 >= 18 && 45 >= 40 && 74 >= 75 ? "Grant license" : "Reject");
  // Q17 Software release
  assertAnswerMatches(LR_19, 17, 240 <= 250 && 82 >= 80 && 82 < 85 ? "Release Manager review" : "Block release");
  // Q18 Export permit (2 fails: weight & hazmat)
  assertAnswerMatches(LR_19, 18, 530 > 500 && true /* hazmat failed */ ? "Block shipment" : "Refer to Customs Head");
  // Q19 Research grant (OR + inclusive budget 8.0 <= 8.0)
  assertAnswerMatches(LR_19, 19, 2 >= 2 && 8.0 <= 8.0 ? "Approve grant" : "Reject");
  // Q20 Faculty fellowship (age on July 1, 2026 = 40 <= 40, papers 6 >= 6, exp 4.5 in [4,5))
  assert.equal(exactAgeOn([1986, 7, 1], [2026, 7, 1]), 40);
  assertAnswerMatches(LR_19, 20, exactAgeOn([1986, 7, 1], [2026, 7, 1]) <= 40 && 4.5 >= 4 && 4.5 < 5 && 6 >= 6 ? "Refer to Director" : "Reject");

  // Verify LR_19 table example rows too
  const exSample1 = evalAnalystCandidate({ gradPct: 60, dob: [1998, 7, 1], expYrs: 2, testScore: 71, relocate: true });
  assert.equal(exSample1, "Selected");
  const exSample2 = evalAnalystCandidate({ gradPct: 78, dob: [2001, 1, 1], expYrs: 3, testScore: 70, relocate: true });
  assert.equal(exSample2, "Rejected");
  const exSample3 = evalAnalystCandidate({ gradPct: 68, dob: [2002, 1, 1], expYrs: 1, testScore: 82, relocate: true, pgDiploma: true });
  assert.equal(exSample3, "Refer to VP Analytics");
  const exSample4 = evalAnalystCandidate({ gradPct: 57, dob: [2001, 1, 1], expYrs: 1, testScore: 79, relocate: true, pgDiploma: true });
  assert.equal(exSample4, "Rejected");
  const exSample5 = evalAnalystCandidate({ gradPct: 72, dob: [2005, 7, 2], expYrs: 2, testScore: 76, relocate: true });
  assert.equal(exSample5, "Rejected");
  const exSample6A = evalAnalystCandidate({ gradPct: 70, dob: [2001, 1, 1], expYrs: 1, testScore: 80, relocate: true, pgDiploma: null });
  assert.equal(exSample6A, "Data Inadequate");
  const exSample6B = evalAnalystCandidate({ gradPct: 70, dob: [2001, 1, 1], expYrs: 1, testScore: 65, relocate: true, pgDiploma: null });
  assert.equal(exSample6B, "Rejected");

  // ---- Verify LR_20: EVERY numeric Venn diagram & Inclusion-Exclusion calculation ----
  const club = venn3Summary(CLUB_SURVEY);
  assert.equal(club.union, 120);
  assert.equal(club.none, 30);
  assert.equal(club.A, 68);
  assert.equal(club.B, 60);
  assert.equal(club.C, 54);
  assert.equal(club.BC, 22);
  assert.equal(club.exact1, 68);
  assert.equal(club.exact2, 42);
  assert.equal(club.atLeast2, 52);
  const dOrA = CLUB_SURVEY.total - CLUB_SURVEY.onlyA - club.none;
  assert.equal(dOrA, 92);
  assert.equal(dOrA, CLUB_SURVEY.onlyB + CLUB_SURVEY.onlyC + CLUB_SURVEY.abOnly + CLUB_SURVEY.acOnly + CLUB_SURVEY.bcOnly + CLUB_SURVEY.all3);
  const dOrAPct = ((dOrA / CLUB_SURVEY.total) * 100).toFixed(1) + "%";

  // Check Q1..Q6
  assertAnswerMatches(LR_20, 1, String(club.A));
  assertAnswerMatches(LR_20, 2, String(club.exact1));
  assertAnswerMatches(LR_20, 3, String(club.BC));
  assertAnswerMatches(LR_20, 4, String(club.exact2));
  assertAnswerMatches(LR_20, 5, String(club.atLeast2));
  assertAnswerMatches(LR_20, 6, dOrAPct);

  // Check Q7..Q12 exact descriptions
  assertAnswerMatches(LR_20, 7, "Three concentric circles (one inside the second, inside the third)");
  assertAnswerMatches(LR_20, 8, "Two separate (disjoint) circles both completely inside a third circle");
  assertAnswerMatches(LR_20, 9, "Three completely separate (disjoint) circles");
  assertAnswerMatches(LR_20, 10, "Dogs and Cats separate; Pets overlaps partially with BOTH Dogs and Cats");
  assertAnswerMatches(LR_20, 11, "Squares completely inside Rectangles; Red Objects partially overlaps both");
  assertAnswerMatches(LR_20, 12, "Three mutually overlapping circles (all 7 regions possible)");

  // Check Q13..Q20 numeric
  assertAnswerMatches(LR_20, 13, String(90 - (52 + 48 - 18))); // 8
  const q14Union = 200 - 20;
  const q14Both = 130 + 110 - q14Union;
  assertAnswerMatches(LR_20, 14, String(110 - q14Both)); // 50
  const q15Union = 100 - 15;
  const q15Both = 65 + 55 - q15Union;
  assertAnswerMatches(LR_20, 15, `${65 - q15Both}%`); // 30%
  const q16 = solveFromTotals3(62, 48, 35, 22, 18, 14, 7, 100);
  assertAnswerMatches(LR_20, 16, String(q16.none)); // 2
  const q17 = solveFromTotals3(50, 45, 40, 18, 15, 12, 6);
  assertAnswerMatches(LR_20, 17, String(q17.exact1)); // 63
  const q18x = 140 - (75 + 65 + 55 - (24 + 22 + 18));
  const q18 = solveFromTotals3(75, 65, 55, 24, 22, 18, q18x, 140);
  assert.equal(q18.none, 0);
  assertAnswerMatches(LR_20, 18, String(q18x)); // 9
  const q19Min = Math.max(0, 85 + 70 - 120);
  const q19Max = Math.min(85, 70);
  assertAnswerMatches(LR_20, 19, `(${q19Min}, ${q19Max})`); // (35, 70)
  const q20 = solveFromTotals3(90, 80, 70, 30, 25, 20, 10, 200);
  const q20AtMostOne = 200 - q20.atLeast2;
  assert.equal(q20AtMostOne, q20.exact1 + q20.none);
  assertAnswerMatches(LR_20, 20, String(q20AtMostOne)); // 145

  // Verify LR_20 worked examples
  assert.equal(60 - (38 + 27 - 15), 10); // Ex 2
  assert.equal(68 - (68 + 54 - (100 - 12)), 34); // Ex 3
  const ex4 = solveFromTotals3(40, 35, 30, 15, 12, 10, 5, 80); // Ex 4
  assert.equal(ex4.exact2, 22);
  assert.equal(ex4.none, 7);
  const ex5x = 120 - (65 + 55 + 45 - (25 + 20 + 15)); // Ex 5
  const ex5 = solveFromTotals3(65, 55, 45, 25, 20, 15, ex5x, 120);
  assert.equal(ex5x, 15);
  assert.equal(ex5.none, 0);
  assert.equal(Math.max(0, 78 + 64 - 100), 42); // Ex 6
  assert.equal(Math.min(78, 64), 64);

  // Confirm cross-module balance: 100 MCQs total = 25 A, 25 B, 25 C, 25 D, 35 E / 35 M / 30 H
  const totAns = { A: 0, B: 0, C: 0, D: 0 };
  const totLvl = { Easy: 0, Medium: 0, Hard: 0 };
  for (const mod of MODULES) {
    for (const q of mod.practiceQuestions) {
      totAns[q.ans]++;
      totLvl[q.level]++;
    }
  }
  assert.deepEqual(totAns, { A: 25, B: 25, C: 25, D: 25 });
  assert.deepEqual(totLvl, { Easy: 35, Medium: 35, Hard: 30 });
}

export default MODULES;
