import assert from "node:assert/strict";

// ---------------------------------------------------------------------------
// Internal Verification Helpers (used strictly inside exported verify())
// ---------------------------------------------------------------------------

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
  assert.equal(
    pdf.practiceQuestions.length,
    20,
    `${pdf.filename}: expected 20 MCQs, got ${pdf.practiceQuestions.length}`
  );
  assert.ok(
    pdf.folderLabel.length <= 22,
    `${pdf.filename}: folderLabel "${pdf.folderLabel}" exceeds 22 chars (${pdf.folderLabel.length})`
  );
  const stems = new Set();
  const levels = { Easy: 0, Medium: 0, Hard: 0 };
  const answers = { A: 0, B: 0, C: 0, D: 0 };
  for (let i = 0; i < pdf.practiceQuestions.length; i++) {
    const q = pdf.practiceQuestions[i];
    const stemKey = String(q.q || "").trim().toLowerCase();
    assert.ok(!stems.has(stemKey), `${pdf.filename} Q${i + 1}: duplicate question stem`);
    stems.add(stemKey);
    assert.ok(levels[q.level] !== undefined, `${pdf.filename} Q${i + 1}: bad level ${q.level}`);
    levels[q.level]++;
    assert.ok(answers[q.ans] !== undefined, `${pdf.filename} Q${i + 1}: bad answer ${q.ans}`);
    answers[q.ans]++;
    assert.equal(q.options.length, 4, `${pdf.filename} Q${i + 1}: must have 4 options`);
    assert.ok(q.sol && q.sol.trim().length >= 30, `${pdf.filename} Q${i + 1}: short solution`);
    for (const opt of q.options) {
      assert.ok(
        !/\*\*|==/.test(String(opt)),
        `${pdf.filename} Q${i + 1}: avoid markdown markers in option "${opt}"`
      );
    }
  }
  assert.deepEqual(
    levels,
    { Easy: 7, Medium: 7, Hard: 6 },
    `${pdf.filename}: expected 7E/7M/6H, got ${JSON.stringify(levels)}`
  );
  assert.deepEqual(
    answers,
    { A: 5, B: 5, C: 5, D: 5 },
    `${pdf.filename}: expected 5A/5B/5C/5D, got ${JSON.stringify(answers)}`
  );
  return { levels, answers };
}

function checkNoNestedHighlights(pdf) {
  const scan = (val, p = "") => {
    if (typeof val === "string") {
      const boldCount = (val.match(/\*\*/g) || []).length;
      const eqCount = (val.match(/==/g) || []).length;
      assert.equal(boldCount % 2, 0, `${pdf.filename} ${p}: unbalanced ** -> ${val}`);
      assert.equal(eqCount % 2, 0, `${pdf.filename} ${p}: unbalanced == -> ${val}`);
      for (const m of val.matchAll(/\*\*[^*]+\*\*/g)) {
        assert.ok(!m[0].includes("=="), `${pdf.filename} ${p}: nested == inside ** -> ${m[0]}`);
      }
      for (const m of val.matchAll(/==(?:(?!==).)+==/g)) {
        assert.ok(!m[0].includes("**"), `${pdf.filename} ${p}: nested ** inside == -> ${m[0]}`);
      }
      assert.ok(!/`==|==`/.test(val), `${pdf.filename} ${p}: == inside backticks -> ${val}`);
      assert.ok(
        !/\b(references?|bibliography|striver|take\s*u\s*forward|tuf|geeksforgeeks|indiabix|prepinsta|testbook|leetcode|rs\s*aggarwal)\b/i.test(val),
        `${pdf.filename} ${p}: forbidden term detected -> ${val.slice(0, 120)}`
      );
      assert.ok(
        !/https?:\/\/|www\./i.test(val),
        `${pdf.filename} ${p}: URL detected -> ${val.slice(0, 120)}`
      );
    } else if (Array.isArray(val)) {
      val.forEach((v, i) => scan(v, `${p}[${i}]`));
    } else if (val && typeof val === "object") {
      Object.entries(val).forEach(([k, v]) => scan(v, `${p}.${k}`));
    }
  };
  scan(pdf);
}

// ===========================================================================
// MODULE 20: VA_20_Reading_Comprehension.pdf (20 MCQs across 2 original passages)
// ===========================================================================

const VA_20_PRACTICE_NOTE =
  "**PASSAGE 1 (Use for Q1-Q10): Cool Corridors and the Quiet Cost of Shade**\n" +
  "Many growing cities try to beat afternoon heat with taller glass towers and louder air-conditioning units, yet those units vent warm exhaust straight onto the pavement they claim to comfort. A quieter alternative has begun winning attention from civic planners: cool corridors. Instead of tearing down entire blocks, crews replace narrow strips of dark asphalt beside busy footpaths with native shade trees, light-colored porous paving stones, and low rainwater channels. Because the ground breathes and leaves block direct glare, surface temperatures along test lanes have dropped noticeably compared with unshaded roads one street away. Small shopkeepers along these lanes report a modest rise in late-afternoon walk-ins, arguing that shaded benches turn a rushed commute into a pleasant stroll.\n" +
  "Still, cool corridors are neither cheap nor effortless to keep alive. Native saplings need steady watering during dry spells, especially in the first three seasons, and porous stones clog quickly when dust and fallen litter go unswept. Several neighborhood groups also point out an uneven rollout: central market streets often receive shade canopies first, while outer bus stops used daily by factory and delivery workers remain exposed under harsh midday sun. Where planners have ignored local habits, purely decorative lawns have withered unused, whereas shaded waiting benches paired with drinking-water taps stay crowded from morning to dusk.\n" +
  "Taken together, the early evidence does not suggest that tree-lined paths can replace indoor cooling inside dense hospitals or workshops. Rather, it shows that simple street-level design can temper outdoor heat, cut avoidable energy demand, and make daily travel more humane. Cities that plan around daily foot traffic, realistic upkeep budgets, and outer-ward fairness stand to gain far more lasting relief than cities chasing glossy skyline announcements.\n\n" +
  "**PASSAGE 2 (Use for Q11-Q20): The Case for Intentional Friction**\n" +
  "For years, digital product teams treated friction as a flaw to be erased. Every extra click, confirmation box, or waiting screen was viewed as an obstacle separating a user from convenience. That mindset sped up routine tasks such as checking balances or booking tickets, and few people want slow checkout pages back. Yet when the same obsession with zero friction spread to sharing news, sending heated messages, and approving instant payments, a quieter cost surfaced: people began acting faster than they could think. Speed rewards impulse, and impulse multiplies avoidable regret.\n" +
  "In response, some behavioral designers are testing intentional friction -- brief, transparent pauses built into high-stakes moments. Examples include a plain reminder asking readers whether they have actually opened an article before forwarding its headline, a short cooling-off step before transferring money to an unfamiliar account, or a gentle prompt confirming whether a late-night reply should wait until morning. Early trials suggest that even a few extra seconds reduce impulsive errors without blocking anyone's freedom to proceed. The goal is not to decide on a person's behalf, but to invite a calmer second look.\n" +
  "Critics rightly warn that poorly aimed friction can backfire. Urgent responders, busy clerks, and shift workers lose patience when routine tasks sprout redundant pop-ups. Worse still, when every minor action triggers a warning banner, users develop prompt fatigue: they begin tapping 'continue' by reflex, blinding themselves to genuine alerts. Therefore, thoughtful design demands restraint. Friction earns its place only when the risk of error is serious, the wording stays concise, and the pause clearly serves the user rather than merely shielding an organization from blame.";

const VA_20 = {
  filename: "VA_20_Reading_Comprehension.pdf",
  moduleTag: "MODULE 20",
  folderLabel: "20. Reading Comp.",
  title: "Reading Comprehension",
  subtitle: "Read actively with paragraph maps, nail main idea, inference, tone, and logic questions, and eliminate extreme-word traps fast.",
  keyOutcomes: [
    "Build a 1-line mental map of every paragraph (gist + role + shift word) before attacking questions.",
    "Distinguish direct facts from safe inferences so you stop picking statements that merely sound true.",
    "Decode author tone and attitude from qualifying adjectives and contrast pivots instead of guessing extremes.",
    "Crack vocabulary-in-context, strengthening, weakening, and EXCEPT questions using strict passage-only proof.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Reading Comprehension is not a speed-reading contest -- it is an open-book evidence hunt.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "Most beginners lose marks in **Reading Comprehension (RC)** for one of two reasons: either they rush through the text and remember only scattered phrases, or they bring in **outside opinions** when evaluating options. Think of the passage as a **closed courtroom file**. You are the judge: you may ONLY rule based on what is actually written or strictly implied inside that file -- never on general knowledge or personal preference. Before answering a single question, spend 45 seconds doing **active reading**: summarize each paragraph in 5 to 7 words and circle **pivot words** (`however`, `yet`, `still`, `rather`, `therefore`) because ==authors usually hide their main point right after a pivot==.",
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Analogy: Building a Trail Map Before Hiking",
      text: "Never memorize every pebble on the trail (dates, minor lists, side examples). Instead, label **what each paragraph DOES**:\n- **Para 1:** Problem or old idea + new concept\n- **Para 2:** Evidence, pushback, or trade-offs\n- **Para 3:** Author's verdict or balanced takeaway\nWhen a question asks about a detail, your map jumps you straight to the right paragraph in two seconds!",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 70,
      title: "5-Step Active Reading & Option Elimination Flow",
      note: "Do not re-read the whole passage for every question. Use your paragraph map to locate proof lines and eliminate traps systematically.",
      steps: [
        { tag: "STEP 1", title: "Map Paragraphs", sub: "5-word gist + role each" },
        { tag: "STEP 2", title: "Spot Tone & Pivots", sub: "`yet`, `still`, `rather`", highlight: true },
        { tag: "STEP 3", title: "Classify Question", sub: "Fact, Infer, Tone, Logic" },
        { tag: "STEP 4", title: "Locate Proof Line", sub: "Check exact wording" },
        { tag: "STEP 5", title: "Kill 3 Traps", sub: "Extreme, outside, flipped" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Mental equations that keep your RC reasoning disciplined, fast, and free of guesswork.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Main Idea Formula",
          formula: "Topic (Who/What)  +  Author's Angle (Claim/Verdict)  =  Main Idea",
          why: "Covers the whole passage without shrinking to one tiny example or stretching beyond the text.",
        },
        {
          name: "Safe Inference Rule",
          formula: "Stated Fact  +  Smallest Necessary Step  =  Valid Inference",
          why: "An inference MUST be true if the passage is true; if it needs extra assumptions, eliminate it.",
        },
        {
          name: "Vocabulary-in-Context Equation",
          formula: "Cover the word -> Guess plain replacement -> Match sentence tone",
          why: "RC loves secondary meanings; dictionary habit often traps students who ignore surrounding clues.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "The Paragraph-Mapping Cheat Card",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.6,
      headers: ["Signal Phrase", "Author's Move", "Typical RC Question"],
      rows: [
        ["`For years / Traditionally`", "Introduces old belief", "Usually set up to be challenged later"],
        ["`Yet / However / Still`", "Pivot or limitation", "Marks main idea, contrast, or author doubt"],
        ["`For example / Specifically`", "Supporting proof", "Asked as 'Why did the author mention X?'"],
        ["`Critics warn / On the other hand`", "Counter-view", "Tests balanced tone vs author's own view"],
        ["`Therefore / Taken together`", "Conclusion", "Directly signals the central takeaway"],
      ],
      colWidths: [34, 28, 38],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Recognize all 7 standard RC question types, decode author's tone accurately, and spot extreme-word traps on sight.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "The 7 Core RC Question Types",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.45,
      headers: ["Question Type", "What It Tests", "Winning Check"],
      rows: [
        ["Main Idea / Title", "Central message of whole text", "Check every paragraph; reject one-para answers"],
        ["Direct Fact / Detail", "Explicit statement in text", "Match exact words & scope (no distortion)"],
        ["EXCEPT / NOT True", "Spot the single false/unlisted item", "Find 3 supported items; pick the leftover"],
        ["Inference / Implied", "Logical unstated conclusion", "Prefer cautious words (`suggests`, `may`, `can`)"],
        ["Vocab-in-Context", "Meaning inside THAT sentence", "Plug option back into the blank and test flow"],
        ["Author's Tone", "Emotional temperature & stance", "Check adjectives & whether pros + cons appear"],
        ["Strengthen / Weaken", "New evidence affecting claim", "Find the author's conclusion first, then test impact"],
      ],
      colWidths: [25, 36, 39],
    },
    {
      type: "heading",
      text: "Weakening vs. Strengthening Logic",
      red: true,
    },
    {
      type: "text",
      text: "**Strengthening** adds a fresh fact that makes the author's claim **more believable** (e.g., controlled comparison, ruled-out alternative cause). **Weakening** breaks the link between evidence and claim -- by showing a **reverse cause**, a **hidden flaw**, or a **counter-example** where the claim fails. Note that saying 'it is expensive' rarely weakens a claim about *effectiveness* unless the author specifically claimed it is cheap!",
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Author's Tone & Attitude Table",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.4,
      headers: ["Tone Label", "Clue Words in Passage", "When to Avoid Picking It"],
      rows: [
        ["Analytical / Objective", "evidence, measure, data, compares", "Passage uses angry or mocking language"],
        ["Cautiously Optimistic", "promising, early gains, yet, needs care", "Passage lists only failures with no hope"],
        ["Balanced / Nuanced", "while, still, critics note, both sides", "Author praises or attacks one side totally"],
        ["Critical / Skeptical", "flaw, shortsighted, fails, overlooks", "Author fairly credits both pros and cons"],
        ["Advocating / Persuasive", "must, urgent, stands to gain, demands", "Author stays strictly neutral throughout"],
        ["Sarcastic / Mocking", "so-called, supposedly, absurd miracle", "Calm academic prose without irony"],
        ["Nostalgic / Reflective", "remembers, bygone, once felt simpler", "Forward-looking policy or data report"],
      ],
      colWidths: [28, 36, 36],
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "Extreme-Word Trap Elimination",
      text: "Non-fiction authors almost always write with **careful hedges** (`many`, `often`, `suggests`, `tends to`). Options containing ==absolute words== are usually traps unless the passage itself uses an absolute:\n- **Trap red flags:** `always`, `never`, `all`, `none`, `only`, `completely`, `guarantees`, `proves`, `solely`, `eliminates`.\n- **Safe clue words:** `often`, `may`, `can`, `largely`, `tends to`, `in some cases`, `partly`.",
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Practice all core RC skills on a short training passage before attempting the two full practice passages.",
      fullWidth: true,
    },
    {
      type: "passage",
      fullWidth: true,
      title: "Mini Training Passage (Used for Examples 1-3)",
      text: "Neighborhood tool libraries let residents borrow drills, ladders, and sewing machines just like printed books. Because most home tools sit idle in closets for nearly the entire year, sharing them cuts both household spending and metal waste. Still, volunteer-run libraries often stumble when repairs pile up or popular items vanish unreturned. Early surveys suggest that libraries pairing modest annual deposits with simple maintenance workshops survive far longer than free, rules-free shelves.",
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "Main Idea & Scope Check",
          level: "Easy",
          q: "Which option best states the main idea of the mini passage? (Options: Home drills cost too much to manufacture | Tool libraries offer practical benefits but need simple upkeep rules to last | Volunteers should be paid full salaries in every neighborhood | Printed book libraries will soon close nationwide)",
          steps: [
            "Step 1: Map sentences -> (1) Introduces tool libraries; (2) Benefits (saves money + cuts waste); (3) Challenges (`Still...` repairs/returns); (4) Solution (deposits + workshops help survival).",
            "Step 2: Eliminate narrow/outside traps -> 'drills cost too much' covers one minor point; 'full salaries' and 'book libraries close' are never mentioned.",
            "Step 3: Pick the option capturing BOTH benefit (`practical benefits`) AND challenge/fix (`need simple upkeep rules to last`).",
          ],
          ans: "Tool libraries offer practical benefits but need simple upkeep rules to last",
        },
        {
          title: "Inference & Extreme-Word Filter",
          level: "Medium",
          q: "What can be safely inferred about a free tool library with zero deposit or maintenance rules? (Options: It is guaranteed to shut down within weeks | It may face higher turnover or upkeep trouble than one with deposits and workshops | Every borrower will definitely steal tools | It produces more metal waste than factories)",
          steps: [
            "Step 1: Check proof line -> 'libraries pairing modest annual deposits with simple maintenance workshops survive far longer than free, rules-free shelves.'",
            "Step 2: Kill extreme words -> `guaranteed`, `every`, `definitely` go far beyond the cautious wording `Early surveys suggest`.",
            "Step 3: Match the smallest necessary step -> `may face higher turnover or upkeep trouble` accurately mirrors `survive far longer` without inventing facts.",
          ],
          ans: "It may face higher turnover or upkeep trouble than one with deposits and workshops",
        },
        {
          title: "Weakening the Author's Practical Takeaway",
          level: "Hard",
          q: "Which new finding would MOST weaken the claim that deposits and workshops explain longer survival? (Options: Some borrowers enjoy learning to oil saws | Tool libraries with deposits were also funded by wealthy councils that paid full-time repair staff | Wooden ladders need more storage space than drills | Neighbors sometimes donate old paintbrushes)",
          steps: [
            "Step 1: Isolate claim -> Cause (`deposits + workshops`) -> Effect (`survive far longer`).",
            "Step 2: Hunt for an **alternative cause** breaking that link -> If deposit-based libraries ALSO received full-time paid staff from wealthy councils, the funding (not the deposits/workshops) could explain survival!",
            "Step 3: Other choices (`enjoy learning`, `storage space`, `donate paintbrushes`) are irrelevant side details.",
          ],
          ans: "Tool libraries with deposits were also funded by wealthy councils that paid full-time repair staff",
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
      subtitle: "Keep your eyes sharp, verify every answer against exact text lines, and avoid the classic RC time-sinks.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Skim examples lightly, read pivots slowly:** Lists of illustrations only prove a point; read the sentence right BEFORE and AFTER `however`, `yet`, and `therefore` carefully.",
        "**Leave Main Idea / Title questions for LAST:** Answering detail and inference questions first builds a sharp mental summary automatically.",
        "**Verify 'EXCEPT' by ticking 3 true lines:** Finding 3 matching facts is faster and safer than debating which single option feels odd.",
        "**Predict the tone polarity first:** Simply tag `+`, `-`, or `balanced` before scanning tone options; that kills 2-3 extremes in seconds.",
        "**Test vocab options by reading aloud mentally:** Replace the target word inside its full sentence to confirm meaning AND part of speech.",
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
        "**Picking 'true in real life' over 'stated in text':** A factually correct sentence is WRONG if the passage never supports it.",
        "**Half-right trap options:** An option that starts accurately (`Cool corridors cut street heat`) and sneaks in one false tail (`and eliminate hospitals' air-conditioning`) is 100% WRONG.",
        "**Confusing a critic's view with the author's view:** Always check WHO spoke the claim -- `Critics argue`, `Planners claim`, or the narrator.",
        "**Over-reading extreme words:** Words like `only`, `always`, `never`, and `completely` rarely match balanced essays.",
        "**Getting stuck on one tough paragraph:** Mark its gist loosely (`technical detail about X`) and move on; questions rarely hinge on jargon.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Question Clue / Trigger", "Hidden Trap to Watch", "Fast Winning Move"],
      rows: [
        ["`Primary purpose / Best title`", "Too narrow (only Para 2) or too broad", "Test if option covers Para 1 + middle shift + ending"],
        ["`According to the passage`", "Paraphrase tweaks (`some` -> `all`)", "Locate exact line and verify quantifier + subject"],
        ["`It can be inferred / suggests`", "Outside assumptions or leaps", "Pick the most modest statement strictly required by text"],
        ["`Most nearly means` (vocab)", "Dictionary #1 meaning trap", "Substitute option directly into original sentence"],
        ["`Tone / Attitude of the author`", "Extreme emotions (`furious`, `ecstatic`)", "Match adjectives + presence of counter-arguments"],
        ["`Would most weaken / strengthen`", "Attacking side examples, not claim", "Write `Cause -> Claim` first, then find rival cause or proof"],
      ],
      colWidths: [32, 32, 36],
    },
  ],
  practiceNoteTitle: "Practice Passages: Read Passage 1 for Q1-Q10 and Passage 2 for Q11-Q20",
  practiceNote: VA_20_PRACTICE_NOTE,
  practiceQuestions: [
    // --- PASSAGE 1: Q1-Q10 (4 Easy, 3 Medium, 3 Hard) ---
    {
      level: "Easy",
      q: "[Passage 1] What is the primary purpose of Passage 1?",
      options: [
        "To argue that all hospitals should remove indoor air-conditioning immediately",
        "To evaluate cool corridors as a practical, though imperfect, street-cooling strategy",
        "To persuade readers to replace bus stops with decorative flower gardens",
        "To prove that glass towers are cheaper to maintain than shaded footpaths",
      ],
      ans: "B",
      sol: "Para 1 introduces cool corridors and their benefits; Para 2 explains maintenance, fairness, and design limitations; Para 3 concludes they supplement (not replace) indoor cooling. Only (B) captures both the promise and limits.",
    },
    {
      level: "Easy",
      q: "[Passage 1] According to the passage, which problem occurs with porous paving stones when upkeep is neglected?",
      options: [
        "They clog quickly with dust and fallen litter",
        "They reflect blinding glare into shop windows",
        "They crack apart during the first rainstorm",
        "They absorb heat faster than dark asphalt",
      ],
      ans: "A",
      sol: "Direct fact in Para 2: 'porous stones clog quickly when dust and fallen litter go unswept.' None of the other defects are mentioned.",
    },
    {
      level: "Easy",
      q: "[Passage 1] What do small shopkeepers along test cool corridors report?",
      options: [
        "Every shop's rent fell sharply once sidewalks were widened",
        "Total replacement of indoor fans inside every shop",
        "Heavy congestion caused by rainwater channels",
        "A modest rise in late-afternoon walk-in customers",
      ],
      ans: "D",
      sol: "Direct fact in Para 1: 'Small shopkeepers along these lanes report a modest rise in late-afternoon walk-ins, arguing that shaded benches turn a rushed commute into a pleasant stroll.'",
    },
    {
      level: "Easy",
      q: "[Passage 1] As used in Para 3, the word 'temper' most nearly means:",
      options: [
        "Measure with a thermometer",
        "Ignite or intensify rapidly",
        "Soften or reduce the harshness of",
        "Hide completely from view",
      ],
      ans: "C",
      sol: "Plug into context: 'simple street-level design can temper outdoor heat.' It cannot mean hide or intensify; Para 3 contrasts it with replacing indoor cooling, so it means soften or moderate.",
    },
    {
      level: "Medium",
      q: "[Passage 1] Which of the following is NOT listed as a challenge or flaw linked to cool corridors?",
      options: [
        "Serious damage to underground subway cables during digging",
        "Steady watering needed by native saplings during dry spells",
        "Outer bus stops receiving canopies later than central markets",
        "Purely decorative lawns going unused when local habits are ignored",
      ],
      ans: "A",
      sol: "Para 2 explicitly lists watering in dry spells (B), uneven rollout leaving outer bus stops exposed (C), and ignored decorative lawns (D). Underground subway cables (A) are never mentioned anywhere.",
    },
    {
      level: "Medium",
      q: "[Passage 1] Why does the author compare unused decorative lawns with crowded shaded bus benches?",
      options: [
        "To argue that grass cannot grow in warm climates",
        "To show that street design succeeds best when tied to real daily habits",
        "To prove that drinking water costs less than paving stones",
        "To criticize commuters who refuse to walk across central markets",
      ],
      ans: "B",
      sol: "Para 2 states 'Where planners have ignored local habits, purely decorative lawns have withered unused, whereas shaded waiting benches paired with drinking-water taps stay crowded from morning to dusk.' It illustrates matching design to practical everyday use.",
    },
    {
      level: "Medium",
      q: "[Passage 1] Which word best describes the author's tone throughout Passage 1?",
      options: [
        "Sarcastic and dismissive",
        "Furious and accusatory",
        "Nostalgic and sentimental",
        "Balanced and cautiously optimistic",
      ],
      ans: "D",
      sol: "The author praises tangible street-cooling gains ('noticeably', 'humane', 'lasting relief') while calmly noting upkeep costs and uneven rollout ('neither cheap nor effortless'). That balanced mix is cautiously optimistic.",
    },
    {
      level: "Hard",
      q: "[Passage 1] Which of the following can be most safely inferred from Passage 1?",
      options: [
        "Every city that plants trees will completely eliminate air-conditioning",
        "Shopkeepers prefer dark asphalt roads to keep parking spaces wide",
        "Cool corridors alone are insufficient for high-heat indoor settings like hospitals",
        "Outer-ward factory workers never use shaded benches when provided",
      ],
      ans: "C",
      sol: "Para 3 states the evidence 'does not suggest that tree-lined paths can replace indoor cooling inside dense hospitals or workshops.' Therefore (C) is strictly supported. (A), (B), and (D) contradict or distort the text.",
    },
    {
      level: "Hard",
      q: "[Passage 1] Which new finding would MOST strengthen the claim that cool corridors truly lower local heat?",
      options: [
        "Residents admire photographs of tree-lined avenues online",
        "Shaded test lanes remain cooler than identical unshaded lanes even on days with identical wind and sunlight",
        "Several cities announce plans to paint rooftops bright blue next season",
        "Hardware stores sell more brooms in districts with narrow streets",
      ],
      ans: "B",
      sol: "Controlled comparison! Showing shaded lanes stay cooler than identical unshaded lanes under the same wind and sunlight rules out weather quirks and directly reinforces the cause-and-effect claim.",
    },
    {
      level: "Hard",
      q: "[Passage 1] Which new finding would MOST weaken the shopkeepers' claim that shade caused higher walk-ins?",
      options: [
        "A brand-new transit entrance opened directly on the shaded lane during the very same trial period",
        "Nearby hardware shops stay open slightly later on weekends",
        "Customers frequently carry reusable cloth bags while shopping",
        "Trees along the lane drop extra leaves during late autumn",
      ],
      ans: "A",
      sol: "Alternative cause! If a brand-new transit entrance opened at the exact same time on that lane, extra foot traffic from transit -- not the shade -- could explain the rise in walk-ins.",
    },

    // --- PASSAGE 2: Q11-Q20 (3 Easy, 4 Medium, 3 Hard) ---
    {
      level: "Easy",
      q: "[Passage 2] What is the main idea of Passage 2?",
      options: [
        "All digital apps should add long waiting screens to every single button",
        "Slow checkout pages were far better for customers than modern booking apps",
        "Zero-friction design is legally banned for all payment platforms",
        "Carefully limited pauses can curb impulsive digital errors, but overusing them causes fatigue",
      ],
      ans: "D",
      sol: "Para 1 notes the cost of zero friction in high-stakes actions; Para 2 explains intentional friction's promise; Para 3 warns against overuse (`prompt fatigue`) and urges restraint. (D) unites all three paragraphs.",
    },
    {
      level: "Easy",
      q: "[Passage 2] According to Passage 2, which benefit of removing friction does the author acknowledge?",
      options: [
        "It prevents people from ever regretting messages sent late at night",
        "It completely removes the need for security alerts on bank transfers",
        "It sped up routine tasks such as checking balances and booking tickets",
        "It encourages readers to open every article before forwarding headlines",
      ],
      ans: "C",
      sol: "Direct fact in Para 1: 'That mindset sped up routine tasks such as checking balances or booking tickets, and few people want slow checkout pages back.'",
    },
    {
      level: "Easy",
      q: "[Passage 2] As used in Para 3, what does 'prompt fatigue' refer to?",
      options: [
        "Users tapping past alerts reflexively and missing genuine warnings",
        "Software engineers feeling tired after writing long code files",
        "Laptop batteries draining faster when pop-up windows appear",
        "Readers refusing to buy news subscriptions after seeing paywalls",
      ],
      ans: "A",
      sol: "Para 3 defines it directly after the colon: 'they begin tapping continue by reflex, blinding themselves to genuine alerts.' That matches (A) word-for-word.",
    },
    {
      level: "Medium",
      q: "[Passage 2] In Para 2, the author lists three examples of intentional friction primarily to:",
      options: [
        "Prove that readers no longer read news online",
        "Illustrate practical, light-touch pauses in high-stakes situations",
        "Argue that late-night messaging should be turned off permanently",
        "Show how companies hide extra fees behind warning screens",
      ],
      ans: "B",
      sol: "The examples (unopened article reminder, cooling-off bank transfer step, late-night reply prompt) immediately clarify what 'brief, transparent pauses built into high-stakes moments' look like in practice.",
    },
    {
      level: "Medium",
      q: "[Passage 2] As used in Para 3, the word 'redundant' most nearly means:",
      options: [
        "Cheerful and welcoming",
        "Hidden from sight",
        "Unnecessary and repetitive",
        "Strictly mandatory by law",
      ],
      ans: "C",
      sol: "Context in Para 3: 'routine tasks sprout redundant pop-ups' causing busy workers to lose patience. Repeated, unnecessary prompts fit (C).",
    },
    {
      level: "Medium",
      q: "[Passage 2] Which statement best captures the author's view on freedom of choice?",
      options: [
        "Designers should block users permanently whenever they appear rushed",
        "Users must be forced to wait twenty minutes before sending any message",
        "Only managers should decide which articles workers may forward",
        "Brief pauses should encourage reflection while still allowing users to proceed",
      ],
      ans: "D",
      sol: "Para 2 says: 'without blocking anyone's freedom to proceed. The goal is not to decide on a person's behalf, but to invite a calmer second look.' Only (D) matches that exact balance.",
    },
    {
      level: "Medium",
      q: "[Passage 2] How is Passage 2 organized across its three paragraphs?",
      options: [
        "Old assumption and downside -> Proposed fix with examples -> Limits and guiding rule",
        "Personal childhood story -> Scientific data table -> Fictional prediction",
        "Three unrelated complaints -> Call for shutting down all apps",
        "Technical coding guide -> Legal contract -> Marketing brochure",
      ],
      ans: "A",
      sol: "Para 1 presents the traditional zero-friction mindset and its hidden cost; Para 2 offers intentional friction with examples; Para 3 notes critics' risks and sets a restraint rule. Exact match with (A).",
    },
    {
      level: "Hard",
      q: "[Passage 2] According to the final sentence, which situation LEAST deserves an intentional pause?",
      options: [
        "Sending a large payment to an account never used before",
        "Opening a frequently used digital bus pass during peak boarding",
        "Forwarding a dramatic health claim that the user has not opened",
        "Sending an angry resignation email to a whole team at midnight",
      ],
      ans: "B",
      sol: "Para 3 states friction belongs 'only when the risk of error is serious' and should not slow routine tasks. Opening a routine bus pass (B) is low-risk and time-sensitive, making it the worst fit for extra friction.",
    },
    {
      level: "Hard",
      q: "[Passage 2] Which real-world analogy best matches the principle defended in Passage 2?",
      options: [
        "Locking every kitchen drawer permanently so nobody can drop a spoon",
        "Removing all traffic lights across a city so ambulances never stop",
        "Replacing every sidewalk step with slippery glass to look modern",
        "Placing a clear speed bump near a school crossing while keeping highways smooth",
      ],
      ans: "D",
      sol: "The author supports targeted pauses ONLY where risk is high, while keeping routine actions smooth. A speed bump specifically near a school crossing (high risk) while keeping highways fast mirrors that exact principle.",
    },
    {
      level: "Hard",
      q: "[Passage 2] Which finding would MOST weaken critics' warning about prompt fatigue described in Para 3?",
      options: [
        "Some shift workers prefer dark mode screens during night hours",
        "Short reminders can be translated easily into multiple languages",
        "A long-term study shows users stay equally attentive to rare high-risk alerts even after seeing dozens of daily pop-ups",
        "Most messaging platforms earn revenue from short advertisements",
      ],
      ans: "C",
      sol: "Critics claim frequent warning banners cause users to stop paying attention to genuine alerts. Showing users stay JUST AS attentive to genuine alerts despite dozens of daily pop-ups directly undercuts that exact mechanism.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.9,
      headers: ["RC Skill", "1-Line Golden Rule", "Top Trap to Avoid"],
      rows: [
        ["Active Mapping", "Tag each para's gist + role before answering questions", "Memorizing random minor facts instead of structure"],
        ["Main Idea / Title", "Topic + Author's Verdict covering ALL paragraphs", "Picking a true sentence from only one paragraph"],
        ["Inference", "Stated proof + smallest logical step ONLY", "Picking options with outside knowledge or leaps"],
        ["Author's Tone", "Combine adjective warmth + counter-views shown", "Choosing extreme labels (`furious`, `ecstatic`)"],
        ["Vocab-in-Context", "Replace target word mentally and verify sentence flow", "Grabbing the word's most familiar textbook meaning"],
        ["Weaken / Strengthen", "Find rival cause (weaken) or control proof (strengthen)", "Attacking an irrelevant side detail or example"],
      ],
      colWidths: [24, 38, 38],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "60-Second Pre-Test RC Check",
      text: "Before confirming any RC option, ask: **(1)** Can I point to exact line(s) backing this? **(2)** Does the scope avoid sneaking in `always`, `never`, `only`, or `all`? **(3)** Is the second half of the option just as true as the first half?",
    },
  ],
};

// ===========================================================================
// MODULE 21: VA_21_Verbal_Analogies.pdf (20 MCQs)
// ===========================================================================

const VA_21 = {
  filename: "VA_21_Verbal_Analogies.pdf",
  moduleTag: "MODULE 21",
  folderLabel: "21. Verbal Analogies",
  title: "Verbal Analogies",
  subtitle: "Crack word-pair analogies accurately using tight bridge sentences, a 12-type relationship map, and order/meaning checks.",
  keyOutcomes: [
    "Build a crisp, specific 'bridge sentence' connecting A to B instead of matching by vague topic feel.",
    "Recognize all 12 core analogy families: synonym, degree, antonym, part-whole, tool, worker, workplace, cause-effect, symbol, category, creator, and gender/young.",
    "Catch order-reversal traps (A : B != B : A) instantly by keeping word slots locked inside your sentence.",
    "Avoid secondary-meaning traps where familiar words switch part of speech or rare definition.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Think of an analogy like a blueprint: the exact relationship connecting A to B must fit C to D seamlessly.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "A **Verbal Analogy** (`A : B :: C : D`, read *A is to B as C is to D*) asks you to find a second pair whose **internal relationship** matches the first pair. Beginners often fall for **topic association** -- for example, linking `HAMMER : NAIL` to `WRENCH : WORKSHOP` simply because both sound like garage words. That fails because a hammer *drives* a nail, whereas a wrench does NOT drive a workshop! The cure is the ==bridge-sentence method==: write one short, exact sentence connecting A and B, plug C and D into the **exact same blanks**, and only one option will stay true.",
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Analogy: Lock-and-Key Fit",
      text: "Your bridge sentence is a **key**. Each pair `(C, D)` is a lock.\n- **Too loose** (`A is related to B`): unlocks 3 choices -- useless!\n- **Just right** (`A is the specific hand tool a carpenter uses to strike B`): unlocks ONLY the true match, even when you see hard vocabulary!",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 70,
      title: "5-Step Bridge-Sentence Analogy Method",
      note: "Always lock the slot order (first word = A/C, second word = B/D) and verify part of speech before scanning distractors.",
      steps: [
        { tag: "STEP 1", title: "Check Word Form", sub: "Noun, Verb, or Adj?" },
        { tag: "STEP 2", title: "Draft Tight Bridge", sub: "Exact sentence: A -> B", highlight: true },
        { tag: "STEP 3", title: "Lock Direction", sub: "Test A:B, never flip" },
        { tag: "STEP 4", title: "Plug Each Option", sub: "Swap C, D into blanks" },
        { tag: "STEP 5", title: "Tighten If 2 Fit", sub: "Check degree/2nd sense" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Three golden laws that stop order flips, loose matches, and part-of-speech blunders.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Strict Order Law",
          formula: "Bridge(A -> B)  MUST EQUAL  Bridge(C -> D)   |   A : B  !=  B : A",
          why: "PART : WHOLE (`PETAL : FLOWER`) NEVER matches WHOLE : PART (`BOOK : CHAPTER`).",
        },
        {
          name: "Grammar Symmetry Law",
          formula: "POS(A) = POS(C)   AND   POS(B) = POS(D)",
          why: "If `A : B` is `Noun : Verb`, an `Adj : Noun` choice breaks the blueprint immediately.",
        },
        {
          name: "Precision Tie-Breaker Rule",
          formula: "2 options fit? Add one detail (degree, living vs tool, natural vs built)",
          why: "A sharper bridge instantly splits close cousins like `warm : hot` vs `cool : frigid`.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Weak vs. Strong Bridge Sentences",
      red: true,
    },
    {
      type: "grammar",
      items: [
        {
          wrong: "`THERMOMETER : TEMPERATURE` -> Both belong in science class.",
          right: "`THERMOMETER : TEMPERATURE` -> A thermometer is an instrument used to **measure** temperature.",
          why: "A tight action verb (`measure`) immediately kills `COMPASS : MAP` and locks onto `ODOMETER : DISTANCE`.",
        },
        {
          wrong: "`WARM : SCORCHING` -> Both talk about weather.",
          right: "`WARM : SCORCHING` -> `SCORCHING` is an **extreme degree** of `WARM`.",
          why: "Checking intensity order eliminates reversed pairs like `BLIZZARD : COOL`.",
        },
      ],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Master the 12 core analogy relationship families plus the two biggest exam traps: order reversal and secondary meanings.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "12-Family Relationship Taxonomy Table",
      red: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.45,
      headers: ["#", "Relationship Family", "Bridge Template", "Classic Example Pair", "Key Watch-Out"],
      rows: [
        ["1", "Synonym", "A means nearly the same as B", "CANDID : FRANK", "Match tone/register too"],
        ["2", "Degree / Intensity", "B is a much stronger (or milder) version of A", "THIRSTY : PARCHED", "Check low->high vs high->low"],
        ["3", "Antonym", "A is the direct opposite of B", "SCARCE : ABUNDANT", "Reject mere 'different' words"],
        ["4", "Part : Whole", "A is one structural piece inside B", "SPOKE : WHEEL", "Never match with Whole : Part"],
        ["5", "Tool : Function", "A is specifically used to perform B", "SCALPEL : INCISION", "Keep active tool vs passive object"],
        ["6", "Worker : Tool", "A regularly uses B to do their job", "SCULPTOR : CHISEL", "Check role, not just workplace"],
        ["7", "Worker : Workplace", "A carries out their craft inside B", "ASTRONOMER : OBSERVATORY", "Confirm exact setting (not broad)"],
        ["8", "Cause : Effect", "A directly brings about or triggers B", "SPARK : BLAZE", "Distinguish cause->effect from opposite"],
        ["9", "Symbol : Meaning", "A stands for or represents abstract idea B", "SCALES : JUSTICE", "Avoid literal physical functions"],
        ["10", "Species : Category", "A is one specific kind belonging to class B", "FALCON : RAPTOR", "Verify genus direction (sub -> super)"],
        ["11", "Creator : Creation", "A produces or authors finished work B", "PLAYWRIGHT : DRAMA", "Distinguish maker from user"],
        ["12", "Male-Female / Young-Adult", "A is counterpart or young stage of B", "GANDER : GOOSE / FOAL : HORSE", "Lock gender/age direction strictly"],
      ],
      colWidths: [4, 21, 31, 22, 22],
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "Trap #1: Order Reversal (A : B != B : A)",
      text: "Test makers love putting the **right relationship backwards** as Option A or B to snare hasty readers! Example: Stem is `CHAPTER : BOOK` (**Part : Whole**). Distractor `TREE : BRANCH` is **Whole : Part** -- it uses the same idea, yet **flipped**. Always plug C into Slot 1 and D into Slot 2 loudly in your head: *'Is a tree a part of a branch?'* NO -> eliminated in one second!",
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Trap #2: Secondary-Meaning Shifts",
      text: "If your common meaning fails to build a logical bridge, **check the word's second meaning** (often a verb or rare noun)!\n- `NOVEL`: story book **OR** *new / unusual*\n- `TABLE`: furniture **OR** *postpone a motion*\n- `BARK`: tree outer layer **OR** *dog sound*\n- `CRANE`: tall bird **OR** *lifting machine*\n- `PITCH`: throw / roof slope / musical tone / tar\n- `HARBOR`: sea port **OR** *secretly hold (a grudge)*",
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Apply bridge sentences, slot direction checks, and secondary-meaning switches from Easy to Hard.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "Worker : Tool + Order Check",
          level: "Easy",
          q: "Choose the best match for `CARPENTER : PLANE` :: ? (Options: BRUSH : PAINTER | TAILOR : THIMBLE | BAKERY : OVEN | DOCTOR : HOSPITAL)",
          steps: [
            "Step 1: Build bridge -> `PLANE` (smoothing blade, secondary sense!) is a tool used by a `CARPENTER`. Bridge: *'A is a worker who uses tool B.'*",
            "Step 2: Test choices -> `BRUSH : PAINTER` = Tool : Worker (REVERSED!). `BAKERY : OVEN` = Place : Tool. `DOCTOR : HOSPITAL` = Worker : Workplace.",
            "Step 3: `TAILOR : THIMBLE` = Worker : Tool in the exact matching order!",
          ],
          ans: "TAILOR : THIMBLE",
        },
        {
          title: "Degree / Intensity Direction",
          level: "Medium",
          q: "Choose the best match for `ANNOYED : FURIOUS` :: ? (Options: ECSTATIC : PLEASED | CHILLY : FRIGID | LOUD : SILENT | BRIGHT : LAMP)",
          steps: [
            "Step 1: Check relationship -> `FURIOUS` is an **extreme degree** of `ANNOYED` (Milder -> Stronger, both negative).",
            "Step 2: Check `ECSTATIC : PLEASED` -> Stronger -> Milder (ORDER REVERSED!). `LOUD : SILENT` = Antonyms. `BRIGHT : LAMP` = Property : Source.",
            "Step 3: Check `CHILLY : FRIGID` -> `FRIGID` is an extreme degree of `CHILLY` (Milder -> Stronger). Exact match!",
          ],
          ans: "CHILLY : FRIGID",
        },
        {
          title: "Secondary Meaning + Subtle Verb Pair",
          level: "Hard",
          q: "Choose the best match for `NOVEL : TRITE` :: ? (Options: STORY : POEM | BOLD : TIMID | MODERN : RECENT | PAGE : COVER)",
          steps: [
            "Step 1: Try primary sense of `NOVEL` (fiction book): no clean link to `TRITE` (overused/unoriginal).",
            "Step 2: Switch to **secondary meaning** -> `NOVEL` (adjective) = fresh, new, original! So `NOVEL` and `TRITE` are **Adj : Adj Antonyms**.",
            "Step 3: Test options -> `STORY : POEM` (two genres), `MODERN : RECENT` (near-synonyms), `PAGE : COVER` (Part : Part). Only `BOLD : TIMID` is an **Adj : Adj Antonym** pair!",
          ],
          ans: "BOLD : TIMID",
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
      subtitle: "Solve analogies in under 20 seconds by filtering parts of speech, reversing hard stems, and testing tight verbs.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Check `POS` first:** One mismatch (`Adj:Noun` vs `Noun:Noun`) drops distractors without even knowing the rare word's full shade.",
        "**Flip the bridge if `A -> B` feels awkward:** Reading `B -> A` (`A B is built by A`) often makes the relationship click instantly -- just flip every option the same way!",
        "**Use one sharp verb in your bridge:** Words like `measures`, `causes`, `protects`, `authors`, `intensifies`, and `represents` prevent vague guesses.",
        "**Tag polarity on degree/antonym pairs:** Write `(+ -> ++)` or `(+ : -)` mentally to knock out reversed intensities fast.",
        "**Test weird stems for secondary senses:** If a noun looks odd next to an adjective, test whether the noun doubles as an adjective or verb!",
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
        "**Matching by topic instead of link:** `DOCTOR : STETHOSCOPE` does NOT match `PILOT : AIRPORT` just because both feel professional.",
        "**Ignoring order reversals:** Half the wrong answers in easy/medium sets are the exact right relation written backwards (`B : A`).",
        "**Using a lazy bridge:** Saying `'A goes with B'` lets two or three options look right simultaneously.",
        "**Assuming only the #1 textbook meaning:** Words like `harbor`, `table`, `grave`, `school`, `mint`, and `novel` carry vital second meanings.",
        "**Skipping gender/age verification:** Don't confuse `CALF : COW` (young : adult) with `BULL : COW` (male : female)!",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Cue / Pattern in Stem", "Likely Analogy Family", "Quick Elimination Move"],
      rows: [
        ["Both words share one mood, one stronger", "Degree / Intensity (`+ -> ++`)", "Reject reversed intensity (`++ -> +`) and plain synonyms"],
        ["One names a person, other an object", "Worker:Tool or Creator:Creation", "Ask: does the person *use* it or *make* it?"],
        ["First word looks like a physical container", "Whole:Part or Workplace:Worker", "Confirm whether piece is attached or just works inside"],
        ["Abstract noun paired with concrete emblem", "Symbol : Meaning", "Reject literal physical tool-function pairs"],
        ["Common noun fails with an adjective", "Secondary meaning shift", "Try word as verb/adj (`novel`=new, `grave`=serious)"],
        ["Animal pair in options", "Young:Adult / Male:Female / Category", "Verify whether stem tracks age, sex, or broad species"],
      ],
      colWidths: [34, 30, 36],
    },
  ],
  practiceNoteTitle: "How to Solve Analogy Stems (Read A : B :: C : D as 'A is to B as C is to D')",
  practiceNote:
    "Follow the 4-step drill for every question below: (1) Lock the part of speech for both stem words (Noun / Verb / Adjective). (2) Draft one tight verb bridge from A to B in exact order (never flip A : B into B : A). (3) Plug each option (C, D) into the same blanks and eliminate loose topic matches. (4) If the primary meaning feels odd next to its partner, test a secondary verb or adjective sense.\nNote: Difficulty progresses smoothly from Easy (Q1-Q7) through Medium (Q8-Q14) to Hard (Q15-Q20).",
  practiceQuestions: [
    // --- 7 Easy, 7 Medium, 6 Hard | 5A, 5B, 5C, 5D ---
    {
      level: "Easy",
      q: "Select the option matching `SCALPEL : SURGEON` :: ?",
      options: [
        "OVEN : BAKERY",
        "BRUSH : CANVAS",
        "CHISEL : SCULPTOR",
        "LIBRARY : READER",
      ],
      ans: "C",
      sol: "Bridge (Tool : Worker): A scalpel is a precise hand tool used by a surgeon. Watch the order! Only `CHISEL : SCULPTOR` keeps **Tool : Worker** in exact order. `OVEN : BAKERY` is Tool : Place; `BRUSH : CANVAS` is Tool : Surface; `LIBRARY : READER` is Place : Person.",
    },
    {
      level: "Easy",
      q: "Select the option matching `PETAL : FLOWER` :: ?",
      options: [
        "SPOKE : WHEEL",
        "BOOK : PAGE",
        "LEAF : AUTUMN",
        "CAR : GARAGE",
      ],
      ans: "A",
      sol: "Bridge (Part : Whole): A petal is one physical part of a flower. `SPOKE : WHEEL` is Part : Whole! `BOOK : PAGE` is reversed (Whole : Part); `LEAF : AUTUMN` is Object : Season; `CAR : GARAGE` is Object : Storage.",
    },
    {
      level: "Easy",
      q: "Select the option matching `ABUNDANT : SCARCE` :: ?",
      options: [
        "HAPPY : CHEERFUL",
        "WARM : HEAT",
        "GIANT : HUGE",
        "FRAGILE : STURDY",
      ],
      ans: "D",
      sol: "Bridge (Antonyms, Adj : Adj): `ABUNDANT` (plentiful) is the direct opposite of `SCARCE` (rare). Only `FRAGILE : STURDY` is an Adj : Adj antonym pair. `HAPPY : CHEERFUL` and `GIANT : HUGE` are synonyms; `WARM : HEAT` is Adj : Noun.",
    },
    {
      level: "Easy",
      q: "Select the option matching `CHEF : KITCHEN` :: ?",
      options: [
        "ANVIL : BLACKSMITH",
        "ASTRONOMER : OBSERVATORY",
        "PLAY : THEATER",
        "SCULPTURE : STUDIO",
      ],
      ans: "B",
      sol: "Bridge (Worker : Workplace): A chef works inside a kitchen. `ASTRONOMER : OBSERVATORY` matches Worker : Workplace directly. `ANVIL : BLACKSMITH` is Tool : Worker; `PLAY : THEATER` and `SCULPTURE : STUDIO` place creations, not workers, in slot 1.",
    },
    {
      level: "Easy",
      q: "Select the option matching `FOAL : HORSE` :: ?",
      options: [
        "CYGNET : SWAN",
        "MARE : STALLION",
        "BEE : HIVE",
        "WHALE : OCEAN",
      ],
      ans: "A",
      sol: "Bridge (Young : Adult): A foal is a young horse. A cygnet is a young swan! Watch trap (B): `MARE : STALLION` is Female : Male (both adults). (C) and (D) are Creature : Habitat.",
    },
    {
      level: "Easy",
      q: "Select the option matching `DOVE : PEACE` :: ?",
      options: [
        "HAMMER : NAIL",
        "CLOUD : RAIN",
        "OLIVE BRANCH : TRUCE",
        "CLOCK : SECOND",
      ],
      ans: "C",
      sol: "Bridge (Symbol : Meaning): A dove traditionally symbolizes peace. An olive branch symbolizes truce/reconciliation. The other pairs show Tool : Object, Cause : Effect, and Whole : Unit.",
    },
    {
      level: "Easy",
      q: "Select the option matching `CANDID : FRANK` :: ?",
      options: [
        "TIMID : BOLD",
        "LUCID : CLEAR",
        "BRIEF : LENGTHY",
        "ROUGH : SMOOTH",
      ],
      ans: "B",
      sol: "Bridge (Synonyms): `CANDID` and `FRANK` both mean honest and straightforward. `LUCID` and `CLEAR` are also direct synonyms. Options (A), (C), and (D) are all antonym pairs.",
    },
    {
      level: "Medium",
      q: "Select the option matching `DRIZZLE : DELUGE` :: ?",
      options: [
        "GALE : BREEZE",
        "SUN : SHADOW",
        "FLAME : WATER",
        "SIMMER : BOIL",
      ],
      ans: "D",
      sol: "Bridge (Degree / Intensity, Milder -> Stronger): A `DELUGE` is an extreme downpour compared with a light `DRIZZLE`. `SIMMER : BOIL` also moves from gentler heat action to intense boiling action. Trap (A) `GALE : BREEZE` reverses the order (Stronger -> Milder)!",
    },
    {
      level: "Medium",
      q: "Select the option matching `SPARK : INFERNO` :: ?",
      options: [
        "VIRUS : EPIDEMIC",
        "ASH : FIRE",
        "DROUGHT : FLOOD",
        "CLOUD : SKY",
      ],
      ans: "A",
      sol: "Bridge (Small Trigger Cause -> Massive Effect): A tiny `SPARK` can trigger a huge `INFERNO`. Similarly, a tiny `VIRUS` can trigger a widespread `EPIDEMIC`. `ASH : FIRE` is Result : Cause (reversed!).",
    },
    {
      level: "Medium",
      q: "Select the option matching `PLAYWRIGHT : SCRIPT` :: ?",
      options: [
        "ACTOR : STAGE",
        "AUDIENCE : APPLAUSE",
        "COMPOSER : SCORE",
        "BOOK : AUTHOR",
      ],
      ans: "C",
      sol: "Bridge (Creator : Written Creation): A playwright writes a script for performance. A composer writes a musical score for performance. Trap (D) `BOOK : AUTHOR` reverses the order (Creation : Creator)!",
    },
    {
      level: "Medium",
      q: "Select the option matching `TIGER : FELINE` :: ?",
      options: [
        "DOG : KENNEL",
        "WOLF : CANINE",
        "BIRD : FEATHER",
        "HORSE : STABLE",
      ],
      ans: "B",
      sol: "Bridge (Species : Broad Biological Family/Category): A tiger belongs to the feline (cat) family. A wolf belongs to the canine (dog) family! (A) and (D) are Animal : Shelter; (C) is Whole : Part.",
    },
    {
      level: "Medium",
      q: "Select the option matching `THERMOMETER : TEMPERATURE` :: ?",
      options: [
        "TELESCOPE : STAR",
        "MAP : BORDER",
        "CALENDAR : HOLIDAY",
        "ANEMOMETER : WIND SPEED",
      ],
      ans: "D",
      sol: "Bridge (Measuring Tool : Quantity Measured): A thermometer *measures* temperature quantitatively. An anemometer *measures* wind speed quantitatively! A telescope *magnifies/views* distant stars rather than measuring a physical reading.",
    },
    {
      level: "Medium",
      q: "Select the option matching `GANDER : GOOSE` :: ?",
      options: [
        "KITTEN : CAT",
        "DOE : BUCK",
        "DRAKE : DUCK",
        "FOAL : MARE",
      ],
      ans: "C",
      sol: "Bridge (Male : Female, same species): A `GANDER` is an adult male goose, and a `GOOSE` is the female. A `DRAKE` is an adult male duck, and a `DUCK` is the female! Watch order-reversal trap (B): `DOE : BUCK` is **Female : Male** (backwards!). (A) and (D) are Young : Adult.",
    },
    {
      level: "Medium",
      q: "Select the option matching `DISARM : WEAPON` :: ?",
      options: [
        "SILENCE : NOISE",
        "SHARPEN : BLADE",
        "BUILD : HOUSE",
        "WRITE : LETTER",
      ],
      ans: "A",
      sol: "Bridge (Remove / Take Away Noun): To `DISARM` is to remove a `WEAPON`. To `SILENCE` is to remove `NOISE`! Options (B), (C), and (D) improve or create the noun rather than removing it.",
    },
    {
      level: "Hard",
      q: "Select the option matching `TABLE : MOTION` :: ?",
      options: [
        "CHAIR : WOOD",
        "DESK : DRAWER",
        "BOOK : SHELF",
        "ADJOURN : SESSION",
      ],
      ans: "D",
      sol: "Secondary-meaning trap! `TABLE` here is NOT furniture; as a formal verb, to `table a motion` means to suspend/postpone it for later! Similarly, to `ADJOURN` a `SESSION` means to suspend/postpone it until later. (A), (B), and (C) fall for the furniture trap.",
    },
    {
      level: "Hard",
      q: "Select the option matching `HARBOR : GRUDGE` :: ?",
      options: [
        "ANCHOR : SHIP",
        "NURSE : RESENTMENT",
        "SAIL : OCEAN",
        "BUILD : BRIDGE",
      ],
      ans: "B",
      sol: "Secondary-meaning trap! `HARBOR` is not a sea port here -- as a verb, to `harbor a grudge` means to keep/hold a bitter feeling inside over time. Likewise, to `nurse resentment` means to keep holding onto bitter feelings! (A) and (C) fall for the sea-port distraction.",
    },
    {
      level: "Hard",
      q: "Select the option matching `EPHEMERAL : PERMANENCE` :: ?",
      options: [
        "NOCTURNAL : MOONLIGHT",
        "ELOQUENT : SPEECH",
        "OPAQUE : TRANSPARENCY",
        "VIGILANT : CAUTION",
      ],
      ans: "C",
      sol: "Bridge (Adjective : Noun Quality It Lacks): Something `EPHEMERAL` (short-lived) *completely lacks* `PERMANENCE`. Something `OPAQUE` (blocking light) *completely lacks* `TRANSPARENCY`. Options (B) and (D) name qualities the adjective *possesses* (`eloquent` has good speech; `vigilant` has caution).",
    },
    {
      level: "Hard",
      q: "Select the option matching `CRANE : CARGO` :: ?",
      options: [
        "STORK : NEST",
        "FEATHER : WING",
        "SEED : SOIL",
        "FORKLIFT : PALLET",
      ],
      ans: "D",
      sol: "Secondary-meaning trap! Because of `CARGO`, `CRANE` here is the lifting machine, NOT the bird! A crane mechanically lifts and moves cargo; a `FORKLIFT` mechanically lifts and moves a `PALLET`. (A) `STORK : NEST` traps anyone thinking of birds.",
    },
    {
      level: "Hard",
      q: "Select the option matching `CONCISE : VERBOSE` :: ?",
      options: [
        "FRUGAL : EXTRAVAGANT",
        "STINGY : THRIFTY",
        "TERSE : BRIEF",
        "LAVISH : OPULENT",
      ],
      ans: "A",
      sol: "Bridge (Controlled/Economic Antonym : Excessive/Wasteful Antonym): `CONCISE` uses just enough words (+); `VERBOSE` uses far too many words (-). `FRUGAL` spends just enough money (+); `EXTRAVAGANT` spends far too much (-). Trap (B) `STINGY : THRIFTY` shares low-spending polarity instead of opposing it!",
    },
    {
      level: "Hard",
      q: "Select the option matching `PRUNE : HEDGE` :: ?",
      options: [
        "WATER : LAWN",
        "EDIT : MANUSCRIPT",
        "PAINT : BRUSH",
        "PUBLISH : NOVEL",
      ],
      ans: "B",
      sol: "Bridge (Trim Excess to Improve Whole): You `PRUNE` a `HEDGE` by cutting away extra branches to make it neater and healthier. You `EDIT` a `MANUSCRIPT` by cutting away excess or weak text to improve it! (A) adds moisture, (C) is Verb : Tool, and (D) releases the finished work.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.9,
      headers: ["Rule / Check", "What to Do", "Classic Trap Killed"],
      rows: [
        ["Bridge Sentence", "Use ONE specific verb linking A to B", "Vague topic-association guesses"],
        ["Order Lock", "Keep A->B order identical when testing C->D", "`PART:WHOLE` paired with `WHOLE:PART`"],
        ["POS Symmetry", "Match Noun/Verb/Adj slots strictly", "`Adj:Noun` chosen for `Noun:Noun`"],
        ["Secondary Meaning", "Flip odd nouns into verbs/adjectives", "`table`, `harbor`, `novel`, `crane` traps"],
        ["Degree Direction", "Mark mild->extreme vs extreme->mild", "`DRIZZLE:DELUGE` vs `GALE:BREEZE`"],
        ["Creator vs Tool", "Distinguish *makes* B vs *uses* B", "`PLAYWRIGHT:SCRIPT` vs `PAINTER:BRUSH`"],
      ],
      colWidths: [24, 40, 36],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "10-Second Tie-Breaker Tip",
      text: "If two choices both survive your first bridge, **add ONE stricter detail** (e.g., *measures a number* vs *just observes*, *adult male:female* vs *young:adult*, *positive restraint* vs *negative excess*). The cleaner bridge always leaves exactly one survivor.",
    },
  ],
};

// ===========================================================================
// MODULE 22: VA_22_Paragraph_Completion.pdf (20 MCQs)
// ===========================================================================

const VA_22 = {
  filename: "VA_22_Paragraph_Completion.pdf",
  moduleTag: "MODULE 22",
  folderLabel: "22. Para Completion",
  title: "Paragraph Completion",
  subtitle: "Complete missing opening, middle, and closing sentences by matching paragraph structure, scope, and tone while avoiding 5 classic traps.",
  keyOutcomes: [
    "Identify the 5 core paragraph blueprints: claim-support, problem-solution, chronological, contrast-shift, and cause-effect.",
    "Match missing final, middle, AND opening sentences using connector bridges, noun ties, and tone consistency.",
    "Spot and kill the 5 deadly trap options: too broad, too narrow, extreme/out-of-scope, tone shift, and abrupt topic jump.",
    "Verify your chosen sentence by reading the whole paragraph straight through as one seamless voice.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Think of a paragraph like a train: the missing sentence is the coupling car that links the front and back smoothly.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "A **Paragraph Completion** question removes **one key sentence** -- usually the **final sentence**, sometimes a **middle bridge**, or the **opening topic sentence** -- and asks you to choose the option that completes the author's logic cleanly. You are NOT looking for the most impressive, poetic, or 'morally wise' sentence. You are looking for the ==only sentence that keeps the exact same topic, scope, logic, and tone== as the surrounding lines. Read the sentence right before (and after, if present) the blank first; almost every wrong choice breaks either **scope**, **logic**, or **tone**.",
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Analogy: Matching the Last Piece of a Song",
      text: "A good paragraph feels like a short melody:\n- **Key (Topic):** Stay on the exact same subject.\n- **Tempo (Tone):** Calm stays calm; critical stays critical.\n- **Resolution (Logic):** A problem calls for an outcome/solution, NOT a brand-new story from nowhere.\nIf one option sounds like a sudden drum solo or a different song, **cut it immediately**!",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 70,
      title: "5-Step Paragraph Completion Flow",
      note: "Check BOTH sides of a middle blank, the next sentence of an opening blank, and the full arc of a closing blank.",
      steps: [
        { tag: "STEP 1", title: "Spot Blank Slot", sub: "Opening, Middle, or End" },
        { tag: "STEP 2", title: "Tag Blueprint", sub: "Problem, Contrast, Cause" },
        { tag: "STEP 3", title: "Read Anchor Line", sub: "Noun ties & tone cues", highlight: true },
        { tag: "STEP 4", title: "Cut 5 Traps", sub: "Broad/Narrow/Jump/Tone" },
        { tag: "STEP 5", title: "Read Full Flow", sub: "Confirm smooth voice" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Position-specific rules for opening, middle, and closing blanks -- plus tone and scope tests.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Opening Sentence Rule",
          formula: "Opening Blank  =  Broad-Enough Umbrella Covering ALL Following Lines",
          why: "Must introduce the subject clearly so pronouns (`this`, `these`, `such`) in line 2 have a real noun!",
        },
        {
          name: "Middle Bridge Rule",
          formula: "Line Before  ->  [Missing Link]  ->  Line After  (Dual Lock)",
          why: "A middle sentence MUST obey both the setup before it AND the pivot/pronoun right after it.",
        },
        {
          name: "Closing Sentence Rule",
          formula: "Closing Blank  =  Logical Landing (No New Unprepared Topic)",
          why: "A good ending wraps up, states the result, or extends the exact argument -- never restarts a new essay.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "The 5 Deadly Trap Options",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.45,
      headers: ["Trap Name", "How It Tricks You", "Quick Spot Test"],
      rows: [
        ["1. Too Broad", "Sweeps into 'all humanity' or 'history forever'", "Scope jumps far wider than the para"],
        ["2. Too Narrow", "Obsesses over one tiny detail or side number", "Ignores the author's main argument"],
        ["3. Extreme / Out-of-Scope", "Uses `always`, `never`, `ban all`, or outside facts", "Claims more than the lines support"],
        ["4. Tone Shift", "Turns calm analysis into anger, jokes, or preaching", "Mood clashes with author's adjectives"],
        ["5. Abrupt Topic Jump", "Introduces a shiny new noun never hinted at", "Zero word-link to previous sentence"],
      ],
      colWidths: [27, 41, 32],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Decode the 5 standard paragraph structures and compare weak trap endings against strong logical endings.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "The 5 Core Paragraph Structures",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.45,
      headers: ["Structure Type", "Signal Words", "What the Missing Line Usually Does"],
      rows: [
        ["Claim -> Support", "for example, in fact, evidence shows", "States claim (opening) or sums proof (end)"],
        ["Problem -> Solution", "struggles, shortage, to address this", "Gives practical fix, or outcome of fix"],
        ["Chronological", "first, initially, later, eventually", "Fills the next logical stage in time order"],
        ["Contrast-Shift", "yet, however, although, instead", "Flips direction cleanly to opposing point"],
        ["Cause -> Effect", "therefore, as a result, consequently", "States logical outcome matching the cause"],
      ],
      colWidths: [26, 33, 41],
    },
    {
      type: "heading",
      text: "Matching Pronouns & Noun Ties",
      red: true,
    },
    {
      type: "text",
      text: "Look out for **glue words** right after an opening or middle blank! If the next sentence begins with **`This delay...`**, the blank MUST mention a *delay*. If it begins with **`Yet these savings...`**, the blank MUST describe *savings* -- and be positive so `Yet` can flip it! Glue words turn fuzzy guessing into crisp logic.",
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Weak vs. Strong Ending Cards",
      red: true,
    },
    {
      type: "grammar",
      items: [
        {
          wrong: "(Para on urban cycling lanes cutting commute time) ==Therefore, every private car on Earth must be banned forever.==",
          right: "==Consequently, even hesitant commuters are beginning to treat cycling as a reliable daily option.==",
          why: "Wrong option triggers **Extreme / Out-of-Scope** (`every car banned forever`). Strong option stays proportional and matches cause-effect.",
        },
        {
          wrong: "(Para on libraries lending digital e-books to seniors) ==Printing ink prices have also risen sharply in coastal factories.==",
          right: "==As a result, older readers who once struggled with heavy print books are reading more comfortably than ever.==",
          why: "Wrong option is an **Abrupt Topic Jump** (`ink prices in coastal factories`). Strong option lands directly on seniors and e-books.",
        },
        {
          wrong: "(Calm para comparing two budget methods) ==Only fools would ignore this obvious miracle of budgeting!==",
          right: "==In short, choosing the right method depends less on perfection and more on steady weekly habits.==",
          why: "Wrong option breaks **Tone** (`fools`, `miracle`). Strong option preserves the calm, balanced analytical voice.",
        },
      ],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "See how opening, middle, and closing blanks are solved using structure, dual-lock glue words, and trap elimination.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "Final Sentence (Problem -> Contrast -> Landing)",
          level: "Easy",
          q: "Complete the closing sentence: 'Many small bakeries install bright glass displays to tempt passersby with fresh pastries. Yet display lights left blazing at full power also raise indoor heat and dry out loaves within hours. ______' (Options: Therefore, pastry chefs should move to farming | For this reason, thoughtful shops switch to cool, low-heat bulbs angled gently away from the crust | Every bakery in the world will vanish overnight | Glass was first shaped thousands of years ago)",
          steps: [
            "Step 1: Blueprint -> Problem (`lights raise heat and dry out loaves`). Logical ending = targeted fix or consequence.",
            "Step 2: Eliminate traps -> `farming` (topic jump), `vanish overnight` (extreme), `glass history` (too broad / topic jump).",
            "Step 3: Remaining choice links directly to *lights + heat + crust* with calm problem-solution logic.",
          ],
          ans: "For this reason, thoughtful shops switch to cool, low-heat bulbs angled gently away from the crust",
        },
        {
          title: "Opening Sentence (Umbrella + Pronoun Tie)",
          level: "Medium",
          q: "Complete the opening sentence: '______ These brief morning stand-ups replace hour-long status calls with crisp five-minute check-ins. When every team member shares one blocker and one goal, managers spot delays early without crowding the calendar.' (Options: Remote teams are increasingly trimming meetings to protect focus time | Long afternoon commutes exhaust city drivers | Office coffee machines break down surprisingly often | Every company should fire all managers instantly)",
          steps: [
            "Step 1: Spot glue word right after blank -> **`These brief morning stand-ups`** + next sentence discusses *managers spotting delays* & *calendar*.",
            "Step 2: Kill traps -> `commutes` (wrong topic), `coffee machines` (topic jump), `fire all managers` (extreme + contradicts line 3!).",
            "Step 3: `Remote teams are increasingly trimming meetings to protect focus time` sets the exact umbrella for crisp 5-minute check-ins!",
          ],
          ans: "Remote teams are increasingly trimming meetings to protect focus time",
        },
        {
          title: "Middle Bridge Sentence (Dual Lock Test)",
          level: "Hard",
          q: "Complete the middle sentence: 'Replacing single-use cups with ceramic mugs seems like an easy environmental win for offices. ______ Only when teams track both washing water and mug lifespans does the cleaner option become clear.' (Options: Yet dishwashers run hot water and electricity, so ceramic mugs must be reused hundreds of times before pulling ahead | Plastic forks were invented for picnic baskets | Offices always waste electricity on weekend lights | Ceramic plates also break when dropped on tile floors)",
          steps: [
            "Step 1: Lock Left -> `seems like an easy environmental win` (sets up a **hidden catch**!).",
            "Step 2: Lock Right -> `Only when teams track both washing water and mug lifespans...` (requires the middle sentence to mention *washing water* AND *reuse lifespan*!).",
            "Step 3: Only the first option names dishwashers/hot water AND reusing mugs hundreds of times, bridging Left + Right cleanly!",
          ],
          ans: "Yet dishwashers run hot water and electricity, so ceramic mugs must be reused hundreds of times before pulling ahead",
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
      subtitle: "Eliminate weak endings in seconds using anchor words, scope checks, and pronoun glue.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Check the last 10 words before the blank:** The winning ending almost always echoes or answers the final noun/idea right before the gap.",
        "**For middle blanks, read Line After FIRST:** Pronouns like `this gap`, `such delays`, or `that trade-off` reveal the exact missing content!",
        "**Cross out extreme words instantly:** Unless the paragraph itself is fierce or absolute, eliminate `never`, `always`, `every`, `completely`, `doom`, and `miracle`.",
        "**Match polarity across pivots:** Start with `However` or `Yet`? Mood MUST flip (`+` to `-`, or `-` to `+`).",
        "**Do the 'No-New-Movie' test:** If an option suddenly launches a brand-new topic that would need 3 more paragraphs to explain, drop it.",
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
        "**Choosing the 'wisest' moral quote:** Sounds inspiring, yet often fails the **Too Broad** or **Tone Shift** trap.",
        "**Repeating line 1 word-for-word at the end:** Good closings *advance or conclude* the logic -- they do not merely parrot sentence 1.",
        "**Ignoring the sentence AFTER a middle/opening blank:** Checking only the left side causes half of all middle-blank errors.",
        "**Skipping pronoun number checks:** `These shifts` needs plural shifts in the blank; `This rule` needs a single rule.",
        "**Accepting unrelated real-world facts:** A fact that is 100% true in economics or history is STILL wrong if it jumps off the paragraph's track.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Blank Position / Clue", "Deadly Trap to Watch", "Fast Winning Move"],
      rows: [
        ["Final blank after a problem", "Extreme panic or topic jump", "Pick practical fix, trade-off, or calm consequence"],
        ["Final blank after `Therefore / Thus`", "Contradicting the evidence", "Verify strict cause -> matching outcome polarity"],
        ["Opening blank before `These / This`", "Missing noun or too narrow detail", "Confirm blank introduces the exact noun linked"],
        ["Middle blank between `+` and `Yet -`", "Ignoring one side of the gap", "Apply Dual Lock: answer Left AND feed Right"],
        ["Option feels preachy or sarcastic", "Tone Shift trap", "Compare adjectives with the author's calm voice"],
        ["Option sweeps to 'all humanity'", "Too Broad / Out-of-Scope trap", "Keep the scope zoomed onto the same group/setting"],
      ],
      colWidths: [34, 30, 36],
    },
  ],
  practiceQuestions: [
    // --- 7 Easy, 7 Medium, 6 Hard | 5A, 5B, 5C, 5D ---
    // Covers Final, Middle, AND Opening blanks + all 5 structures + all 5 traps!
    {
      level: "Easy",
      q: "[Final Blank | Cause-Effect] 'During summer power peaks, households running heavy washers in the afternoon strain local transformers. Because evening demand drops steeply after nine, many utilities now reward customers with lower rates for shifting laundry late. ______'",
      options: [
        "As a result, both families and the power grid benefit from calmer afternoon loads.",
        "Therefore, every washing machine must be permanently dismantled.",
        "Historians still debate when soap bars first entered European markets.",
        "Only reckless citizens would ever own a refrigerator in a warm city.",
      ],
      ans: "A",
      sol: "Cause-effect ending: shifting laundry cuts afternoon strain and lowers bills, so both families and the grid benefit (A). Traps: (B) extreme, (C) abrupt topic jump, (D) tone shift + out-of-scope.",
    },
    {
      level: "Easy",
      q: "[Final Blank | Problem-Solution] 'First-time coders often abandon practice projects when cryptic error messages leave them stuck for hours. Clear beginner guides that translate jargon into plain English steps keep frustration from turning into defeat. ______'",
      options: [
        "Consequently, printed novels will cease to exist within five seasons.",
        "Keyboard manufacturers also paint gaming keys bright neon colors.",
        "No learner should ever ask a mentor for advice about software bugs.",
        "With that simple bridge in place, novices build confidence and solve real bugs far sooner.",
      ],
      ans: "D",
      sol: "Matches the problem (cryptic errors causing frustration) and solution (plain-English guides) smoothly. `With that simple bridge in place` ties directly to the guides. (A) too broad/jump, (B) topic jump, (C) extreme contradiction.",
    },
    {
      level: "Easy",
      q: "[Opening Blank | Claim-Support] '______ First, handwriting slows the mind just enough to force learners to paraphrase rather than copy word-for-word. Second, sketching quick arrows on paper helps memory links stick longer than passively highlighting digital slides.'",
      options: [
        "Ink cartridges frequently smudge inside warm backpacks.",
        "Taking notes by hand often produces deeper recall than rapid typing.",
        "Digital tablets require frequent battery charging during train rides.",
        "Every school across the globe must ban laptops immediately.",
      ],
      ans: "B",
      sol: "Both supporting points (`First, handwriting slows...` and `Second, sketching quick arrows on paper...`) prove the superiority of handwritten notes for recall! (B) is the exact umbrella sentence. (A) too narrow, (C) wrong focus, (D) extreme.",
    },
    {
      level: "Easy",
      q: "[Final Blank | Chronological] 'First, city engineers mapped every pothole reported by commuters over a single dry month. Next, crews repaired the deepest hazards near schools and hospitals before tackling side lanes. ______'",
      options: [
        "Birds often migrate south when winter evenings grow noticeably shorter.",
        "Asphalt was used in ancient roads thousands of miles away.",
        "Finally, a public dashboard let residents track each finished repair and flag new cracks early.",
        "Therefore, walking barefoot should become mandatory on downtown avenues.",
      ],
      ans: "C",
      sol: "Chronological cues: `First... Next...` strongly call for `Finally...` staying on the exact same road-repair workflow! (A) and (B) jump off-topic; (D) absurd extreme.",
    },
    {
      level: "Easy",
      q: "[Opening Blank | Problem-Solution] '______ Left untreated, a tiny drip under a sink wastes hundreds of liters over a single season and quietly rots wooden cabinets. Tightening a loose washer early takes five minutes and saves costly carpentry later.'",
      options: [
        "Modern skyscrapers pump water upward using massive steel turbines.",
        "Plumbing exams require memorizing long manuals on municipal zoning.",
        "Glass windows sometimes rattle violently during strong coastal winds.",
        "Small household leaks rarely stay harmless for long.",
      ],
      ans: "D",
      sol: "Line 2 immediately explains what happens when `a tiny drip` is left untreated (wastes water + rots wood). (D) introduces that exact topic cleanly without widening scope to skyscrapers (A) or changing topic (B, C).",
    },
    {
      level: "Easy",
      q: "[Final Blank | Contrast-Shift] 'On paper, hiring the fastest typist looks like the smartest way to speed up customer replies. In practice, rushed copy-paste answers often leave customers confused and forced to write back twice. ______'",
      options: [
        "Thus, thoughtful accuracy ultimately saves far more time than raw typing speed.",
        "Mechanical keyboards usually make louder clicking sounds than flat keys.",
        "Therefore, support teams should stop reading customer messages altogether.",
        "Typing contests attract enthusiastic spectators at weekend fairs.",
      ],
      ans: "A",
      sol: "Contrast pivot (`In practice...`) shows raw speed actually wastes time through follow-ups. (A) delivers the clean takeaway matching `saves far more time`. (B) and (D) are topic jumps; (C) extreme nonsense.",
    },
    {
      level: "Easy",
      q: "[Final Blank | Claim-Support] 'Reading aloud while proofreading catches missing words that silent reading routinely skips. Because the eye moves ahead of what the brain expects, subtle typos hide effortlessly during a quiet skim. ______'",
      options: [
        "Novelists sometimes invent fictional towns inside mountain valleys.",
        "Poetry readings take place inside cozy neighborhood cafes every evening.",
        "Hearing each phrase forced word-by-word brings those hidden slips straight into the open.",
        "Silent readers can never learn how to spell simple everyday nouns.",
      ],
      ans: "C",
      sol: "`those hidden slips` links straight back to `subtle typos hide effortlessly`, completing the explanation of why reading aloud works! (A) and (B) jump off-topic; (D) extreme (`never`).",
    },
    {
      level: "Medium",
      q: "[Middle Blank | Dual Lock] 'Early solar streetlamps looked promising along rural lanes where underground cables cost too much to lay. ______ By adding weather-sealed casings and simple swap-out packs, newer towns have cut nighttime outages sharply.'",
      options: [
        "Streetlamps cast bright shadows beneath leafy oak branches at dusk.",
        "Yet cheap early batteries failed quickly in extreme heat, leaving whole stretches dark after two winters.",
        "Solar energy has powered orbiting satellites for decades without interruption.",
        "Rural roads always carry fewer trucks than downtown ring highways.",
      ],
      ans: "B",
      sol: "Dual Lock! Left says `looked promising`; Right says `adding weather-sealed casings and simple swap-out packs... cut nighttime outages sharply.` That requires a **battery/weather failure causing dark outages** in the middle! Only (B) feeds both sides cleanly.",
    },
    {
      level: "Medium",
      q: "[Opening Blank | Contrast-Shift] '______ Instead, clear thinking grows sharper when we actively pause to ask which piece of evidence could prove us wrong. Treating disagreement as a test rather than an insult turns heated debates into useful filters.'",
      options: [
        "Politicians rarely agree on highway toll pricing during election weeks.",
        "Reading thick encyclopedias guarantees flawless memory in every exam.",
        "Arguments always end peacefully when everyone speaks at top volume.",
        "Confidence alone does not make an argument trustworthy.",
      ],
      ans: "D",
      sol: "Glue cue: `Instead, clear thinking grows sharper when we ask what could prove us wrong.` That contrast demands a sentence rejecting blind certainty/confidence! (D) sets up `Instead` cleanly. (A) too narrow, (B) and (C) extreme and disconnected.",
    },
    {
      level: "Medium",
      q: "[Middle Blank | Dual Lock] 'Short workplace checklists often draw eye-rolls from seasoned experts who trust their long experience. ______ Even veteran pilots and surgeons rely on brief tick-boxes precisely because busy days scatter human attention.'",
      options: [
        "Still, skill reduces ignorance far better than it prevents simple memory slips under pressure.",
        "Airplanes burn more fuel when flying against fierce winter headwinds.",
        "Most office notebooks are sold with ruled blue horizontal lines.",
        "Beginners should never attempt any task without watching twenty videos.",
      ],
      ans: "A",
      sol: "Dual Lock! Left mentions `seasoned experts trusting experience`; Right gives `veteran pilots and surgeons` relying on checklists under busy conditions. (A) bridges *experience vs simple memory slips under pressure* flawlessly!",
    },
    {
      level: "Medium",
      q: "[Final Blank | Nuance & Tone] 'Opening a neighborhood park after dark encourages evening walks and lowers isolation among older residents. However, dim corners and broken benches quickly undo that welcome feeling if maintenance teams fall behind. ______'",
      options: [
        "Parks should therefore be locked behind towering barbed-wire fences immediately.",
        "Tree roots also absorb groundwater slowly during sunny dry afternoons.",
        "Safe public spaces depend as much on steady care as on the ribbon-cutting launch.",
        "Every mayor who misses a single broken lamp deserves instant imprisonment.",
      ],
      ans: "C",
      sol: "Maintains the calm, balanced civic tone and resolves both halves (`welcome feeling` + `maintenance teams`). (A) extreme opposite of intent, (B) topic jump, (D) drastic tone shift.",
    },
    {
      level: "Medium",
      q: "[Opening Blank | Cause-Effect] '______ When instructions bury one vital warning beneath three pages of dense legal terms, readers naturally skim right past it. Plain formatting, bold headings, and short bullets turn rules into action people actually remember.'",
      options: [
        "Printers consume slightly less ink when printing pages in greyscale mode.",
        "The design of a document strongly shapes whether its message gets used.",
        "Legal dictionaries weigh more than standard pocket travel guides.",
        "Citizens refuse to follow every single safety rule placed before them.",
      ],
      ans: "B",
      sol: "Line 2 shows poor design (`dense legal terms`) causing skimming; Line 3 shows clear design (`plain formatting, bold headings, short bullets`) improving recall. (B) captures that exact umbrella cleanly! (A, C) topic jumps; (D) extreme.",
    },
    {
      level: "Medium",
      q: "[Middle Blank | Dual Lock] 'Moving office teams entirely online saved hours once lost to crowded daily commutes. ______ Many firms now reserve two quiet days a week for focused home work and gather in person for creative brainstorming.'",
      options: [
        "At the same time, informal hallway chats vanished, slowing spontaneous teamwork and new-hire mentoring.",
        "Commuter trains frequently experience minor delays during heavy monsoon showers.",
        "Laptop screens emit pale blue glow across dark bedroom walls.",
        "Online calendars also display national holidays inside tiny grey boxes.",
      ],
      ans: "A",
      sol: "Dual Lock! Left gives the benefit of online work (`saved commute hours`); Right offers a **hybrid compromise** (`two quiet home days + in-person brainstorming`). Only (A) supplies the *missing downside of pure online work* that motivates hybrid gathering!",
    },
    {
      level: "Medium",
      q: "[Final Blank | Scope Check] 'Adding subtitles to educational videos was originally meant to assist learners with hearing loss. Yet commuters on noisy buses, tired night-owl students, and non-native speakers all report following lessons more accurately when captions appear. ______'",
      options: [
        "Audio microphones will shortly vanish from every university campus worldwide.",
        "Subway maps should be printed using larger sans-serif black letters.",
        "No student can understand spoken accents without reading every word twice.",
        "What begins as a targeted accessibility feature often ends up helping a far wider audience.",
      ],
      ans: "D",
      sol: "Perfect zoom-out matching the exact arc (intended for hearing loss -> actually helped commuters, tired learners, non-native speakers) without turning extreme! (A, C) extreme; (B) topic jump.",
    },
    {
      level: "Hard",
      q: "[Final Blank | Avoiding Repetition & Extremes] 'When researchers compare two study routines, testing yourself from memory consistently beats simply re-reading highlighted notes. Re-reading feels reassuring because familiar sentences look easy to recognize, creating an illusion of mastery. ______'",
      options: [
        "Highlights use bright yellow dye manufactured inside large chemical plants.",
        "Active recall feels harder in the moment, yet that productive struggle is precisely what cements lasting memory.",
        "Therefore, highlighted notes must be shredded in every school building immediately.",
        "Re-reading highlighted notes creates an illusion of mastery simply because familiar sentences feel easy.",
      ],
      ans: "B",
      sol: "Trap check! (D) merely parrots sentence 2 word-for-word without advancing the conclusion; (C) extreme; (A) topic jump. Only (B) completes the contrast between *easy-feeling illusion* and *harder productive struggle*.",
    },
    {
      level: "Hard",
      q: "[Middle Blank | Dual Lock & Subtle Contrast] 'Public debates about automation often leap straight to science-fiction fears of overnight job collapse. ______ By spotting which routine steps shrink while human judgment grows, educators can update training calmly instead of chasing panic.'",
      options: [
        "Robots move smoothly along painted factory tracks carrying steel doors.",
        "Only reckless dreamers believe machines will ever assist with spreadsheets.",
        "In reality, most tools reshape specific tasks inside a job long before replacing entire professions.",
        "Science-fiction authors regularly sell millions of paperback books worldwide.",
      ],
      ans: "C",
      sol: "Dual Lock! Left contrasts `overnight job collapse`; Right zooms onto `which routine steps shrink while human judgment grows`. Only (C) delivers that exact task-level pivot (`reshape specific tasks inside a job`), feeding both sides effortlessly!",
    },
    {
      level: "Hard",
      q: "[Opening Blank | Framing a Nuanced Claim] '______ While modest competition nudges athletes to sharpen their craft, turning every hobby into a ranked contest drains away simple joy. Restoring playful, unscored spaces protects both creativity and steady long-term passion.'",
      options: [
        "All sports tournaments should be permanently canceled to protect children's feelings.",
        "Running shoes wear out quickly along gravelly riverside jogging trails.",
        "Winning trophies is the sole legitimate reason anyone practices music or painting.",
        "Not every activity improves when measured against a scoreboard.",
      ],
      ans: "D",
      sol: "Nuanced opening matching `While modest competition nudges... turning every hobby into a ranked contest drains joy`. (A) extreme, (B) topic jump, (C) directly contradicts the author's thesis! Only (D) balances nuance and umbrella scope.",
    },
    {
      level: "Hard",
      q: "[Final Blank | Logical Extension Without New Topic] 'Many shoppers assume a longer product warranty always guarantees sturdier craftsmanship inside the box. However, a company can also price generous warranties directly into a higher retail tag while still offering slow, restrictive repair terms. ______'",
      options: [
        "Smart buyers therefore read the fine print on claim rules and compare real repair records instead of trusting headline length alone.",
        "Smartphones also feature sharper glass cameras than older flip phones.",
        "Every extended warranty ever sold across history is an illegal scam.",
        "Factory assembly lines run most efficiently during mild spring mornings.",
      ],
      ans: "A",
      sol: "Lands squarely on the exact caution (`headline length` vs `higher tag + restrictive repair terms`). (B) and (D) are topic jumps; (C) triggers the Extreme trap (`Every... illegal scam`).",
    },
    {
      level: "Hard",
      q: "[Middle Blank | Dual Lock + Pronoun Tie] 'Adding wider bicycle lanes often sparks loud objections from shopkeepers fearing lost curbside parking. ______ Seeing higher foot traffic from unhurried cyclists and pedestrians frequently softens early opposition within a single season.'",
      options: [
        "Bicycle tires require careful air pressure checks before rainy rides.",
        "Yet sales logs from several trial streets show shoppers arriving on foot or by bike visit more often and stay longer.",
        "Parking meters across old districts still accept small silver coins.",
        "Shopkeepers universally despise every tree planted near store windows.",
      ],
      ans: "B",
      sol: "Dual Lock! Left states shopkeepers' *fear of lost sales from lost parking*. Right says `Seeing higher foot traffic... softens early opposition`. Only (B) supplies the exact pivot (`Yet`) and evidence (`sales logs... visit more often and stay longer`) explaining why opposition softens!",
    },
    {
      level: "Hard",
      q: "[Final Blank | Tone + Counter-Evidence Balance] 'Short naps of twenty minutes restore alertness far better than a late afternoon mug of strong coffee. Still, sleeping past half an hour drops the brain into deeper rest, leaving wakers groggy and slow to refocus. ______'",
      options: [
        "Coffee beans thrive primarily along cool misty hillsides near the equator.",
        "Anyone who naps for forty minutes will suffer permanent memory loss.",
        "Timing the rest carefully -- rather than extending it endlessly -- is what unlocks the afternoon boost.",
        "Therefore, employers should install luxury beds inside every conference room.",
      ],
      ans: "C",
      sol: "Captures both sides smoothly (`20 min restores` vs `>30 min leaves groggy`) in the exact calm explanatory tone. (A) topic jump, (B) extreme falsehood, (D) tone/scope jump (`luxury beds`).",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.9,
      headers: ["Trap / Rule", "Diagnostic Question", "Decision"],
      rows: [
        ["Too Broad", "Does it suddenly speak about 'all history' or 'humanity'?", "Eliminate immediately"],
        ["Too Narrow", "Does it latch onto one trivial detail or number?", "Eliminate immediately"],
        ["Extreme / Out-of-Scope", "Does it sneak in `always`, `never`, `ban all`, or outside facts?", "Eliminate immediately"],
        ["Tone Shift", "Does a calm text suddenly turn angry, sarcastic, or preachy?", "Eliminate immediately"],
        ["Abrupt Topic Jump", "Is the main noun totally absent from adjacent lines?", "Eliminate immediately"],
        ["Dual Lock (Middle)", "Does it smoothly feed BOTH the left line AND right pronouns?", "Keep only the dual match"],
      ],
      colWidths: [26, 44, 30],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "Final Read-Through Sanity Check",
      text: "Plug your chosen option directly into the blank and read **all three sentences straight through**. A true answer never forces you to stumble, re-interpret a pronoun, or invent an unspoken bridge.",
    },
  ],
};

// ===========================================================================
// Exports & Strict Verification
// ===========================================================================

export default [VA_20, VA_21, VA_22];

export function verify() {
  for (const pdf of [VA_20, VA_21, VA_22]) {
    checkDistribution(pdf);
    checkNoNestedHighlights(pdf);
  }

  // VA_20 passage checks (two rich original passages, no years)
  assert.ok(VA_20.practiceNote.includes("PASSAGE 1 (Use for Q1-Q10)"), "VA_20 missing Passage 1 header");
  assert.ok(VA_20.practiceNote.includes("PASSAGE 2 (Use for Q11-Q20)"), "VA_20 missing Passage 2 header");
  assert.ok(!/\b(19|20)\d{2}\b/.test(VA_20.practiceNote), "VA_20 passages must contain zero 4-digit years");
  assert.ok(VA_20.practiceNote.split(/\s+/).length >= 450, "VA_20 passages should be rich (>=450 words total)");

  // Exact per-question answer-key checks: VA_20 (20 MCQs)
  checkMcqOption(VA_20, 1, "To evaluate cool corridors as a practical, though imperfect, street-cooling strategy");
  checkMcqOption(VA_20, 2, "They clog quickly with dust and fallen litter");
  checkMcqOption(VA_20, 3, "A modest rise in late-afternoon walk-in customers");
  checkMcqOption(VA_20, 4, "Soften or reduce the harshness of");
  checkMcqOption(VA_20, 5, "Serious damage to underground subway cables during digging");
  checkMcqOption(VA_20, 6, "To show that street design succeeds best when tied to real daily habits");
  checkMcqOption(VA_20, 7, "Balanced and cautiously optimistic");
  checkMcqOption(VA_20, 8, "Cool corridors alone are insufficient for high-heat indoor settings like hospitals");
  checkMcqOption(VA_20, 9, "Shaded test lanes remain cooler than identical unshaded lanes even on days with identical wind and sunlight");
  checkMcqOption(VA_20, 10, "A brand-new transit entrance opened directly on the shaded lane during the very same trial period");
  checkMcqOption(VA_20, 11, "Carefully limited pauses can curb impulsive digital errors, but overusing them causes fatigue");
  checkMcqOption(VA_20, 12, "It sped up routine tasks such as checking balances and booking tickets");
  checkMcqOption(VA_20, 13, "Users tapping past alerts reflexively and missing genuine warnings");
  checkMcqOption(VA_20, 14, "Illustrate practical, light-touch pauses in high-stakes situations");
  checkMcqOption(VA_20, 15, "Unnecessary and repetitive");
  checkMcqOption(VA_20, 16, "Brief pauses should encourage reflection while still allowing users to proceed");
  checkMcqOption(VA_20, 17, "Old assumption and downside -> Proposed fix with examples -> Limits and guiding rule");
  checkMcqOption(VA_20, 18, "Opening a frequently used digital bus pass during peak boarding");
  checkMcqOption(VA_20, 19, "Placing a clear speed bump near a school crossing while keeping highways smooth");
  checkMcqOption(VA_20, 20, "A long-term study shows users stay equally attentive to rare high-risk alerts even after seeing dozens of daily pop-ups");

  // Exact per-question answer-key checks: VA_21 (20 MCQs)
  checkMcqOption(VA_21, 1, "CHISEL : SCULPTOR");
  checkMcqOption(VA_21, 2, "SPOKE : WHEEL");
  checkMcqOption(VA_21, 3, "FRAGILE : STURDY");
  checkMcqOption(VA_21, 4, "ASTRONOMER : OBSERVATORY");
  checkMcqOption(VA_21, 5, "CYGNET : SWAN");
  checkMcqOption(VA_21, 6, "OLIVE BRANCH : TRUCE");
  checkMcqOption(VA_21, 7, "LUCID : CLEAR");
  checkMcqOption(VA_21, 8, "SIMMER : BOIL");
  checkMcqOption(VA_21, 9, "VIRUS : EPIDEMIC");
  checkMcqOption(VA_21, 10, "COMPOSER : SCORE");
  checkMcqOption(VA_21, 11, "WOLF : CANINE");
  checkMcqOption(VA_21, 12, "ANEMOMETER : WIND SPEED");
  checkMcqOption(VA_21, 13, "DRAKE : DUCK");
  checkMcqOption(VA_21, 14, "SILENCE : NOISE");
  checkMcqOption(VA_21, 15, "ADJOURN : SESSION");
  checkMcqOption(VA_21, 16, "NURSE : RESENTMENT");
  checkMcqOption(VA_21, 17, "OPAQUE : TRANSPARENCY");
  checkMcqOption(VA_21, 18, "FORKLIFT : PALLET");
  checkMcqOption(VA_21, 19, "FRUGAL : EXTRAVAGANT");
  checkMcqOption(VA_21, 20, "EDIT : MANUSCRIPT");

  // Exact per-question answer-key checks: VA_22 (20 MCQs)
  checkMcqOption(VA_22, 1, "As a result, both families and the power grid benefit from calmer afternoon loads.");
  checkMcqOption(VA_22, 2, "With that simple bridge in place, novices build confidence and solve real bugs far sooner.");
  checkMcqOption(VA_22, 3, "Taking notes by hand often produces deeper recall than rapid typing.");
  checkMcqOption(VA_22, 4, "Finally, a public dashboard let residents track each finished repair and flag new cracks early.");
  checkMcqOption(VA_22, 5, "Small household leaks rarely stay harmless for long.");
  checkMcqOption(VA_22, 6, "Thus, thoughtful accuracy ultimately saves far more time than raw typing speed.");
  checkMcqOption(VA_22, 7, "Hearing each phrase forced word-by-word brings those hidden slips straight into the open.");
  checkMcqOption(VA_22, 8, "Yet cheap early batteries failed quickly in extreme heat, leaving whole stretches dark after two winters.");
  checkMcqOption(VA_22, 9, "Confidence alone does not make an argument trustworthy.");
  checkMcqOption(VA_22, 10, "Still, skill reduces ignorance far better than it prevents simple memory slips under pressure.");
  checkMcqOption(VA_22, 11, "Safe public spaces depend as much on steady care as on the ribbon-cutting launch.");
  checkMcqOption(VA_22, 12, "The design of a document strongly shapes whether its message gets used.");
  checkMcqOption(VA_22, 13, "At the same time, informal hallway chats vanished, slowing spontaneous teamwork and new-hire mentoring.");
  checkMcqOption(VA_22, 14, "What begins as a targeted accessibility feature often ends up helping a far wider audience.");
  checkMcqOption(VA_22, 15, "Active recall feels harder in the moment, yet that productive struggle is precisely what cements lasting memory.");
  checkMcqOption(VA_22, 16, "In reality, most tools reshape specific tasks inside a job long before replacing entire professions.");
  checkMcqOption(VA_22, 17, "Not every activity improves when measured against a scoreboard.");
  checkMcqOption(VA_22, 18, "Smart buyers therefore read the fine print on claim rules and compare real repair records instead of trusting headline length alone.");
  checkMcqOption(VA_22, 19, "Yet sales logs from several trial streets show shoppers arriving on foot or by bike visit more often and stay longer.");
  checkMcqOption(VA_22, 20, "Timing the rest carefully -- rather than extending it endlessly -- is what unlocks the afternoon boost.");
}
