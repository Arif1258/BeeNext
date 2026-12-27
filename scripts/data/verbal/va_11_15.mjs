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
  const levels = { Easy: 0, Medium: 0, Hard: 0 };
  const answers = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of pdf.practiceQuestions) {
    assert.ok(levels[q.level] !== undefined, `${pdf.filename}: bad level ${q.level}`);
    levels[q.level]++;
    assert.ok(answers[q.ans] !== undefined, `${pdf.filename}: bad answer ${q.ans}`);
    answers[q.ans]++;
    assert.equal(q.options.length, 4, `${pdf.filename}: must have 4 options`);
    assert.ok(q.sol && q.sol.trim().length >= 25, `${pdf.filename}: short solution`);
  }
  assert.ok(
    levels.Easy >= 5 && levels.Medium >= 5 && levels.Hard >= 5,
    `${pdf.filename}: unbalanced difficulty ${JSON.stringify(levels)}`
  );
  for (const k of ["A", "B", "C", "D"]) {
    assert.ok(
      answers[k] >= 4 && answers[k] <= 7,
      `${pdf.filename}: unbalanced answers ${JSON.stringify(answers)}`
    );
  }
  return { levels, answers };
}

function checkNoNestedHighlights(pdf) {
  const scan = (val, path = "") => {
    if (typeof val === "string") {
      const boldCount = (val.match(/\*\*/g) || []).length;
      const eqCount = (val.match(/==/g) || []).length;
      assert.equal(boldCount % 2, 0, `${pdf.filename} ${path}: unbalanced ** markers -> ${val}`);
      assert.equal(eqCount % 2, 0, `${pdf.filename} ${path}: unbalanced == markers -> ${val}`);
      for (const m of val.matchAll(/\*\*[^*]+\*\*/g)) {
        assert.ok(!m[0].includes("=="), `${pdf.filename} ${path}: nested == inside ** -> ${m[0]}`);
      }
      for (const m of val.matchAll(/==(?:(?!==).)+==/g)) {
        assert.ok(!m[0].includes("**"), `${pdf.filename} ${path}: nested ** inside == -> ${m[0]}`);
      }
      assert.ok(!/`==|==`/.test(val), `${pdf.filename} ${path}: == highlight wrapped inside backticks -> ${val}`);
    } else if (Array.isArray(val)) {
      val.forEach((v, i) => scan(v, `${path}[${i}]`));
    } else if (val && typeof val === "object") {
      Object.entries(val).forEach(([k, v]) => scan(v, `${path}.${k}`));
    }
  };
  scan(pdf);
}

// ===========================================================================
// MODULE 11: VA_11_Fill_in_the_Blanks.pdf (20 MCQs)
// ===========================================================================

const VA_11 = {
  filename: "VA_11_Fill_in_the_Blanks.pdf",
  moduleTag: "MODULE 11",
  folderLabel: "11. Fill in Blanks",
  title: "Fill in the Blanks",
  subtitle: "Solve single- and double-blank sentences fast using polarity (+/-), connectors, collocations, and grammar-first elimination.",
  keyOutcomes: [
    "Predict the missing word's meaning and polarity (+ or -) BEFORE reading the four options.",
    "Read contrast and continuation connectors to know whether a sentence flips direction or stays parallel.",
    "Eliminate wrong choices by grammar first (part of speech, preposition, article, tense), then by meaning and tone.",
    "Crack double-blank questions by anchoring on the clearer blank first to knock out two or three pairs at once.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Think of a blank like a missing puzzle piece: the shape (grammar) and color (polarity and tone) tell you what fits.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "A **Fill in the Blank** question tests two skills together: **logic** (reading clues hidden in the sentence) and **word choice** (picking the exact word that sounds natural in English). Never plug options in blindly one by one -- your brain can make almost anything 'sound okay' if it is forced! Instead, ==cover the options mentally==, read the clues, decide whether the blank wants a **positive (+)** or **negative (-)** idea, and only THEN scan the choices.",
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Analogy: The Crime-Scene Clue Board",
      text: "Every sentence leaves **three kinds of fingerprints**: (1) **Connectors** (`although`, `therefore`) tell direction; (2) **Grammar slots** (`an ____`, `____ to`) lock the word form and first sound; (3) **Tone words** tell whether the sentence is formal, gentle, or intense.",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 70,
      title: "5-Step Fill-in-the-Blank Decoding Flow",
      note: "Follow this order on every single-blank and double-blank question. Grammar + polarity alone usually removes 2 or 3 options in seconds!",
      steps: [
        { tag: "STEP 1", title: "Find Anchor Clue", sub: "Spot key words & nouns" },
        { tag: "STEP 2", title: "Check Connector", sub: "Flip (-) or Continue (+)", highlight: true },
        { tag: "STEP 3", title: "Tag Polarity/Tone", sub: "+ / - / neutral; formal?" },
        { tag: "STEP 4", title: "Grammar Filter", sub: "POS, a/an, prep, tense" },
        { tag: "STEP 5", title: "Match & Plug Back", sub: "Test collocation & flow" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Connector logic equations and the grammar-first checklist that make blank selection predictable.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Continuation Equation",
          formula: "Clause 1 (+)  +  [moreover / therefore / because]  ->  Clause 2 (+)",
          why: "Same-direction words keep the polarity unchanged (both + or both -).",
        },
        {
          name: "Contrast Equation",
          formula: "Clause 1 (+)  +  [although / yet / however / despite]  ->  Clause 2 (-)",
          why: "Pivot words reverse the mood or expectation from + to -, or - to +.",
        },
        {
          name: "Double-Blank Anchor Rule",
          formula: "Pick the EASIEST blank first -> Cut wrong pairs -> Check pair #2",
          why: "Do not solve two unknowns at once; eliminate by one locked clue.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Grammar-First Elimination Checklist",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.5,
      headers: ["Signal Right Next to Blank", "What It Forces"],
      rows: [
        ["`a` / `an` + blank + noun", "Consonant sound (`a`) vs vowel sound (`an`) + Adjective"],
        ["`the` + blank + `of`", "Almost always a **Noun** (e.g., `the collapse of`)"],
        ["`very` / `extremely` / `too`", "Needs an **Adjective** or **Adverb** (gradable)"],
        ["verb + blank (`spoke ____`)", "Usually an **Adverb** answering *how?*"],
        ["blank + fixed prep (`____ to`)", "Only words pairing with `to` (`adhere`, `prone`, `object`)"],
        ["Subject + `has/have` + blank", "Needs **V3 past participle** (`written`, `shown`)"],
      ],
      colWidths: [44, 56],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Master connectors, natural word partnerships (collocations), tone/register matching, and double-blank logic.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Connector Signal Bank",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.55,
      headers: ["Connector Group", "Signal Words", "Direction Effect"],
      rows: [
        ["Contrast (Flip)", "although, even though, though, yet, but, however, nevertheless, whereas, despite, in spite of", "Polarity REVERSES (+ <-> -)"],
        ["Addition (Continue)", "moreover, furthermore, besides, in addition, also, and, not only...but also", "Same direction; builds stronger"],
        ["Cause -> Effect", "therefore, consequently, hence, thus, so, as a result, because, since, due to", "Logical outcome matches cause"],
        ["Similarity / Restate", "similarly, likewise, in other words, namely, that is, for instance", "Repeats or illustrates same idea"],
        ["Condition / Limit", "unless, provided that, otherwise, only if, except", "Sets rule or opposite outcome"],
      ],
      colWidths: [24, 48, 28],
    },
    {
      type: "heading",
      text: "Type B: High-Yield Collocations & Fixed Prepositions",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.45,
      headers: ["Natural Pair (Use This)", "Avoid / Meaning Note"],
      rows: [
        ["`make` a decision / mistake / effort", "NOT `do` a decision or `do` a mistake"],
        ["`take` a risk / advantage / pride", "Fixed verb-noun partnership"],
        ["`adhere to` / `comply with` rules", "Never swap `to` and `with`"],
        ["`devoid of` / `deprived of`", "`devoid of` = completely lacking"],
        ["`impervious to` / `immune to`", "Unaffected by criticism, water, etc."],
        ["`prone to` / `susceptible to`", "Likely to suffer something negative"],
        ["`strong` coffee / `heavy` rain", "NOT `powerful` coffee or `strong` rain"],
        ["`mitigate` risk / `alleviate` pain", "Formal pair: soften or reduce harm"],
        ["`steep` decline / `utter` failure", "Natural degree-word combinations"],
      ],
      colWidths: [48, 52],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Type C: Tone, Polarity & Grammar Contrast Cards",
      red: true,
    },
    {
      type: "grammar",
      items: [
        {
          wrong: "Although the instructions were clear, many guests remained ==informed==.",
          right: "Although the instructions were clear, many guests remained ==confused==.",
          why: "`Although` demands a contrast. `Clear` is (+), so the second half must be (-): `confused`, not `informed`.",
        },
        {
          wrong: "The audit team must ==adhere with== all safety norms.",
          right: "The audit team must ==adhere to== all safety norms.",
          why: "Collocation lock: `adhere` takes `to`, while `comply` takes `with`. Never blend the two.",
        },
        {
          wrong: "She delivered ==a== inspiring keynote on clean energy.",
          right: "She delivered ==an== inspiring keynote on clean energy.",
          why: "Grammar filter: `inspiring` starts with a vowel sound, so `a` immediately rules out any word starting with a vowel sound.",
        },
        {
          wrong: "The annual policy report contained several ==biggy== errors.",
          right: "The annual policy report contained several ==glaring== errors.",
          why: "Tone/register match: formal reports pair with formal words (`glaring`, `major`, `significant`), never casual slang.",
        },
        {
          wrong: "Because traffic was smooth, the courier arrived ==late==.",
          right: "Because traffic was smooth, the courier arrived ==early==.",
          why: "`Because` signals continuation (same logical flow). Smooth traffic (+) leads to arriving early (+), not late (-).",
        },
        {
          wrong: "He was ==indifferent== about the outcome, so he argued fiercely for hours.",
          right: "He was ==passionate== about the outcome, so he argued fiercely for hours.",
          why: "Read the consequence (`argued fiercely`). `Indifferent` means uncaring and clashes with intense effort.",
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
      subtitle: "Six walkthroughs covering polarity, contrast, double-blank anchoring, collocation, grammar filters, and tone.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Single Blank with Contrast Pivot",
          level: "Easy",
          q: "Fill the blank: 'Although the hotel looked shabby from outside, its rooms were remarkably ____.' (Options: dirty, spotless, cramped, noisy)",
          steps: [
            "Step 1: Spot the connector -> `Although` (contrast pivot).",
            "Step 2: Tag the clue -> `shabby` is negative (-).",
            "Step 3: Flip polarity for the blank -> need a positive (+) word describing rooms.",
            "Step 4: Only `spotless` is positive; `dirty`, `cramped`, and `noisy` are all negative (-).",
          ],
          ans: "spotless",
        },
        {
          title: "Preposition-Locked Collocation",
          level: "Easy",
          q: "Fill the blank: 'Young cyclists are ____ to minor scrapes if they skip elbow guards.' (Options: proud, prone, exempt, free)",
          steps: [
            "Step 1: Look at the word directly after the blank -> `to`.",
            "Step 2: Check preposition partners: `proud of`, `exempt from`, `free from`, `prone to`.",
            "Step 3: Meaning check: skipping guards increases likelihood of scrapes (-). `Prone to` matches both grammar and meaning.",
          ],
          ans: "prone",
        },
        {
          title: "Continuation Connector Logic",
          level: "Medium",
          q: "Fill the blank: 'The instructions omitted key measurements; consequently, the carpenters felt completely ____.' (Options: confident, relieved, bewildered, eager)",
          steps: [
            "Step 1: Spot `consequently` -> cause-and-effect continuation (same polarity).",
            "Step 2: Clue: `omitted key measurements` = missing information (-).",
            "Step 3: Missing info causes confusion (-), NOT confidence, relief, or eagerness.",
          ],
          ans: "bewildered",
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
          title: "Grammar Filter Before Meaning",
          level: "Medium",
          q: "Fill the blank: 'The committee reached a ____ decision after four hours of calm debate.' (Options: unite, unity, unanimous, unanimously)",
          steps: [
            "Step 1: Inspect the slot: `a [____] decision` sits between article `a` and noun `decision`.",
            "Step 2: Only an **adjective** fits between an article and a noun.",
            "Step 3: Classify options: `unite` (verb), `unity` (noun), `unanimous` (adjective), `unanimously` (adverb).",
          ],
          ans: "unanimous",
        },
        {
          title: "Double Blank: Anchor Method",
          level: "Hard",
          q: "Fill both blanks: 'Despite her ____ beginnings in a small village, she built a ____ career in renewable energy.' (Options: humble, flourishing | lavish, fragile | modest, dismal | gloomy, reckless)",
          steps: [
            "Step 1: Spot `Despite` -> the two blanks MUST have **opposite** polarity or status.",
            "Step 2: Check pairs for contrast: `modest, dismal` (-, -) eliminated; `gloomy, reckless` (-, -) eliminated.",
            "Step 3: Between `humble, flourishing` (low start -> huge success) and `lavish, fragile` (rich start -> weak career): `in a small village` and `built a career` fit `humble, flourishing`.",
          ],
          ans: "humble, flourishing",
        },
        {
          title: "Tone & Degree Precision",
          level: "Hard",
          q: "Fill both blanks: 'Far from ____ the dispute, the harsh email only ____ tensions between both departments.' (Options: resolving, escalated | fueling, calmed | ignoring, ended | settling, reduced)",
          steps: [
            "Step 1: `Far from X, Y` signals strong opposition between X and Y.",
            "Step 2: `harsh email` is negative (-), so it worsened tensions -> blank 2 MUST be negative (`escalated`).",
            "Step 3: Opposite of escalating tension is solving it -> blank 1 is `resolving`.",
          ],
          ans: "resolving, escalated",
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
      subtitle: "Fast elimination routines for exam speed and the classic traps students fall into.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Predict first, peek second:** Form one plain word in your head (e.g., `careful`, `worse`, `empty`) before scanning A-D.",
        "**Tag `+ / -` right above each blank:** Writing tiny mental plus/minus tags cuts double-blank pairs in half instantly.",
        "**Treat `Far from` and `Not so much X as Y` as flips:** Both work like strong `but` pivots.",
        "**Use the word right after the blank:** Fixed prepositions (`of`, `to`, `with`, `from`, `on`) act like lock-and-key filters.",
        "**Watch degree words:** `barely`, `hardly`, `seldom`, `scarcely`, and `only` are hidden negatives that flip sentence polarity!",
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
        "**Picking the fanciest word:** A rare impressive word is WRONG if its meaning or tone misses the clue. Always choose accuracy over showiness.",
        "**Ignoring small negative triggers:** Missing `never`, `without`, `unless`, `little`, or `far from` reverses the entire answer.",
        "**Solving Blank 1 even when Blank 2 is easier:** In double blanks, start with whichever blank has the clearest clue.",
        "**Relying only on 'sounds okay':** Everyday casual phrases (`do a mistake`, `discuss about`) sound familiar yet fail strict collocation rules.",
        "**Forgetting to re-read the full sentence:** After selecting an option, read the completed sentence silently to confirm flow.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Trigger / Pattern in Sentence", "Hidden Rule", "Fast Elimination Move"],
      rows: [
        ["`Although / Yet / Despite / Whereas`", "Contrast (polarity flips)", "Cross out options matching the first clause's polarity"],
        ["`Moreover / Therefore / Consequently`", "Continuation (same direction)", "Cross out options opposing the first clause's polarity"],
        ["`Far from X, Y` / `Rather than X, Y`", "Strong opposition / reversal", "Pick exact opposite action or mood for X and Y"],
        ["`hardly / barely / scarcely / devoid of`", "Hidden negative marker", "Treat the phrase as MINUS (-), not neutral"],
        ["`a` or `an` directly before blank", "Initial sound + singular noun phrase", "Eliminate wrong vowel/consonant sound or plural words"],
        ["Blank directly before `to / with / of / from`", "Fixed collocation slot", "Test each verb/adj with that exact preposition"],
      ],
      colWidths: [34, 29, 37],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Fill the blank: 'Although the road looked narrow on the map, it was surprisingly ____ enough for two buses to pass.'",
      options: ["wide", "steep", "fragile", "crowded"],
      ans: "A",
      sol: "`Although` signals contrast. `Narrow` is the clue, and `for two buses to pass` requires its opposite: `wide`. The other options (`steep`, `fragile`, `crowded`) do not contrast with `narrow`.",
    },
    {
      level: "Easy",
      q: "Fill the blank: 'The trainer spoke so ____ that even the back row heard every word without a microphone.'",
      options: ["loud", "loudly", "loudness", "louder"],
      ans: "B",
      sol: "The blank modifies the action verb `spoke` (answering *how did the trainer speak?*). Only the adverb `loudly` fits cleanly in the structure `so + adverb + that`.",
    },
    {
      level: "Easy",
      q: "Fill the blank: 'Every employee must strictly comply ____ the new laboratory safety rules.'",
      options: ["to", "at", "with", "on"],
      ans: "C",
      sol: "Fixed collocation rule: `comply` always pairs with `with` (`comply with rules`). Contrast with `adhere to` and `abide by`.",
    },
    {
      level: "Easy",
      q: "Fill the blank: 'Because heavy fog covered the runway, the morning flight was ____ by three hours.'",
      options: ["launched", "delayed", "rewarded", "accelerated"],
      ans: "B",
      sol: "`Because` signals cause and effect. Heavy fog (-) causes a flight disruption (-), so `delayed` is the only logical outcome.",
    },
    {
      level: "Easy",
      q: "Fill the blank: 'After checking all prices carefully, Meera decided to ____ a wise decision.'",
      options: ["do", "take", "keep", "make"],
      ans: "D",
      sol: "Standard English collocation uses `make a decision` (or `make a choice`, `make a mistake`). Saying `do a decision` is unidiomatic, and `keep` does not fit initiating a decision.",
    },
    {
      level: "Easy",
      q: "Fill the blank: 'It was an ____ experience to watch the sunrise from the silent mountain peak.'",
      options: ["unforgettable", "memorable", "vivid", "pleasant"],
      ans: "A",
      sol: "Grammar-first filter! The article `an` directly before the blank requires a **vowel sound**. Only `unforgettable` begins with a vowel sound; `memorable`, `vivid`, and `pleasant` all start with consonant sounds.",
    },
    {
      level: "Easy",
      q: "Fill the blank: 'The park looked spotless; moreover, the seating areas were completely ____ of litter.'",
      options: ["full", "fond", "devoid", "proud"],
      ans: "C",
      sol: "`Moreover` continues the positive idea (`spotless`). `Devoid of` means completely lacking or free from, matching `litter`. `Full of` contradicts `spotless`; `fond of` and `proud of` do not apply to litter.",
    },
    {
      level: "Medium",
      q: "Fill the blank: 'His speech seemed overly polished; however, listeners felt it was ____ of genuine warmth.'",
      options: ["rich", "short", "brimming", "capable"],
      ans: "B",
      sol: "`However` flips the positive cue (`polished`) to a negative limitation. `Short of` means lacking enough of something (`short of genuine warmth`). `Rich` and `brimming` fail contrast, and `capable of` misuses logic.",
    },
    {
      level: "Medium",
      q: "Fill the blank: 'No matter how fierce the online criticism grew, the engineer remained ____ to distractions.'",
      options: ["impervious", "eager", "vulnerable", "addicted"],
      ans: "A",
      sol: "`No matter how` sets up a contrast: fierce criticism usually upsets people, yet she stayed unaffected. `Impervious to` means unable to be affected or penetrated by something.",
    },
    {
      level: "Medium",
      q: "Fill the blank: 'The old bridge showed visible cracks; therefore, engineers urged an ____ inspection before reopening.'",
      options: ["optional", "eventual", "urgent", "casual"],
      ans: "C",
      sol: "`Therefore` links cause (`visible cracks`, safety danger) to logical effect. Safety cracks demand an `urgent` (immediate, top-priority) inspection, not an `optional`, `eventual`, or `casual` one.",
    },
    {
      level: "Medium",
      q: "Fill the blank: 'Doctors recommended gentle stretching to ____ the runner's knee pain after the marathon.'",
      options: ["worsen", "provoke", "alleviate", "ignore"],
      ans: "C",
      sol: "Why would doctors recommend gentle stretching? To make pain smaller (+). `Alleviate` means to ease or lessen pain. `Worsen` and `provoke` increase pain; `ignore` does not describe what stretching does.",
    },
    {
      level: "Medium",
      q: "Fill both blanks: 'The manual was so ____ written that even first-time users could ____ the printer in minutes.'",
      options: [
        "vaguely, assemble",
        "clearly, install",
        "poorly, configure",
        "hastily, repair",
      ],
      ans: "B",
      sol: "`So X that Y` shows direct cause-effect. Succeeding `in minutes` as a first-time user (+) requires a positively written manual (`clearly`) leading to smooth setup (`install`). All other pairs clash in polarity.",
    },
    {
      level: "Medium",
      q: "Fill the blank: 'The board sought a ____ candidate who could handle both client talks and technical design calmly.'",
      options: ["stubborn", "rigid", "fragile", "versatile"],
      ans: "D",
      sol: "Handling two very different roles (`client talks` AND `technical design`) requires adaptability. `Versatile` means able to adapt to many different tasks smoothly.",
    },
    {
      level: "Medium",
      q: "Fill the blank: 'He barely slept for three nights; ____, he struggled to stay alert during the morning briefing.'",
      options: ["consequently", "nevertheless", "similarly", "meanwhile"],
      ans: "A",
      sol: "Lack of sleep causes difficulty staying alert. That is a direct cause-and-effect relationship, so `consequently` (= as a result) is required. `Nevertheless` would wrongly imply contrast.",
    },
    {
      level: "Hard",
      q: "Fill both blanks: 'Far from ____ her confidence, the early setback actually ____ her to train twice as hard.'",
      options: [
        "boosting, discouraged",
        "shattering, motivated",
        "inspiring, weakened",
        "destroying, prevented",
      ],
      ans: "B",
      sol: "`Far from X, Y` forces direct opposition. Training `twice as hard` (+) proves Blank 2 is `motivated` (+), so Blank 1 must be a negative action that did NOT happen (`shattering` her confidence). Option D lacks contrast.",
    },
    {
      level: "Hard",
      q: "Fill both blanks: 'While the first draft was ____ and rambling, the final version proved remarkably ____ and sharp.'",
      options: [
        "concise, bloated",
        "clear, muddled",
        "polished, sloppy",
        "wordy, succinct",
      ],
      ans: "D",
      sol: "`While` pivots polarity. Blank 1 sits next to `rambling` (too long, unfocused), so it wants a similar flaw (`wordy`). Blank 2 sits next to `sharp` (precise), so it wants the opposite of wordy (`succinct`).",
    },
    {
      level: "Hard",
      q: "Fill the blank: 'Though the village elders usually distrusted outsiders, the nurse's ____ patience gradually won their trust.'",
      options: ["erratic", "hostile", "fickle", "steadfast"],
      ans: "D",
      sol: "`Though` flips initial distrust (-) into winning trust (+). To overcome long-held skepticism `gradually`, patience must be firm and constant (`steadfast`). `Erratic`, `hostile`, and `fickle` are all negative.",
    },
    {
      level: "Hard",
      q: "Fill both blanks: 'The researcher's findings were ____ by rival teams, yet she defended her method with ____ calm.'",
      options: [
        "disputed, unshakeable",
        "praised, nervous",
        "copied, frantic",
        "ignored, reckless",
      ],
      ans: "A",
      sol: "`Yet` demands contrast. Blank 1 is negative or challenging (`disputed` by rivals), which explains why she needed to defend her work. Blank 2 pairs with `calm` positively (`unshakeable`).",
    },
    {
      level: "Hard",
      q: "Fill the blank: 'Rather than issuing an abrupt ban, the city council favored a ____ transition over five years.'",
      options: ["sudden", "chaotic", "gradual", "reckless"],
      ans: "C",
      sol: "`Rather than` contrasts the two paths. An `abrupt` (sudden) ban is contrasted directly with `over five years` — a slow, step-by-step `gradual` transition.",
    },
    {
      level: "Hard",
      q: "Fill both blanks: 'Because the witness gave ____ testimony without contradictions, the panel deemed her statement completely ____.'",
      options: [
        "conflicting, reliable",
        "evasive, authentic",
        "biased, impartial",
        "consistent, credible",
      ],
      ans: "D",
      sol: "`Because` signals same-direction continuation. `Without contradictions` directly defines `consistent` testimony (+), which logically makes a panel find it `credible` (believable, +). Every other option mixes conflicting ideas.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Step / Clue Type", "Examples", "Golden Action Rule"],
      rows: [
        ["Contrast Connectors", "although, yet, however, despite, whereas, far from", "Flip polarity (+ <-> -); cross out matching choices"],
        ["Continuation Connectors", "moreover, therefore, consequently, because, thus", "Keep polarity same (+ -> +, - -> -); match logic"],
        ["Grammar-First Check", "`a/an`, `the + N + of`, `adv + verb`, `has + V3`", "Lock POS and vowel/consonant sound before reading meaning"],
        ["Collocation Lock", "comply with, adhere to, devoid of, prone to, impervious to", "Check the word directly AFTER the blank first"],
        ["Double Blanks", "`While X, Y` / `So X that Y` / `Rather than X, Y`", "Anchor on the easier blank and eliminate pairs together"],
      ],
      colWidths: [22, 41, 37],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "60-Second Pre-Test Check",
      items: [
        "Cover options mentally -> predict one simple word and polarity (`+` / `-`) -> reveal options and eliminate.",
        "Always check the word directly BEFORE (`a/an`, `very`, `has`) and directly AFTER (`to`, `with`, `of`, `from`) the blank.",
        "Re-read the completed sentence silently to confirm tone, tense, and natural collocation before locking your answer.",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 12: VA_12_Synonyms_and_Antonyms.pdf (22 MCQs)
// ===========================================================================

const VA_12 = {
  filename: "VA_12_Synonyms_and_Antonyms.pdf",
  moduleTag: "MODULE 12",
  folderLabel: "12. Synonyms & Ant.",
  title: "Synonyms and Antonyms",
  subtitle: "Match denotation, connotation, part of speech, and root clues across five high-yield placement vocabulary themes.",
  keyOutcomes: [
    "Separate denotation (literal meaning) from connotation (positive, neutral, or negative feeling).",
    "Enforce the part-of-speech rule so you never pick a noun or verb when the prompt word is an adjective.",
    "Use prefixes and Latin/Greek root clues to narrow unfamiliar words down to two options or one.",
    "Master 30 high-yield placement words grouped by theme: Praise/Criticism, Speed/Energy, Truth/Deception, Growth/Decline, Clarity/Confusion.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Vocabulary questions reward pattern recognition -- feeling (+ / -), grammar shape, and word roots -- not blind cramming.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "A **synonym** is a word with nearly the same meaning (`lucid` ~= `clear`), while an **antonym** is a word with the opposite meaning (`lucid` != `obscure`). Two hidden details decide close questions: **Denotation** is the strict dictionary meaning; **Connotation** is the ==emotional charge== attached to it! Both `frugal` and `stingy` mean 'spending little money', yet `frugal` is positive (+ wise saver) while `stingy` is negative (- unwilling to share).",
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Connotation Contrast Pairs (Same Fact, Opposite Vibe)",
      items: [
        "**(+)** `frugal` / `thrifty`  vs  **(-)** `stingy` / `miserly`",
        "**(+)** `confident` / `assertive`  vs  **(-)** `arrogant` / `bossy`",
        "**(+)** `slim` / `slender`  vs  **(-)** `skinny` / `scrawny`",
        "**(+)** `youthful` / `curious`  vs  **(-)** `childish` / `nosy`",
      ],
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 70,
      title: "4-Step Synonym / Antonym Elimination Pipeline",
      note: "Always circle the word SYNONYM or ANTONYM mentally first — swapping the two by hurry is the #1 preventable mistake!",
      steps: [
        { tag: "STEP 1", title: "Lock Task Type", sub: "SYN (=) or ANT (!=)?", highlight: true },
        { tag: "STEP 2", title: "Check Word Class", sub: "Noun, Verb, Adj, or Adv" },
        { tag: "STEP 3", title: "Tag + / - & Root", sub: "bene/mal, un-/in-/dis-" },
        { tag: "STEP 4", title: "Test Connotation", sub: "Pick closest exact shade" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Three core matching laws plus prefix/root polarity signals for unfamiliar words.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Part-of-Speech (POS) Matching Rule",
          formula: "Prompt = Adjective -> Answer MUST be Adjective  (same for N / V / Adv)",
          why: "Eliminates grammar mismatches instantly even when roots look similar.",
        },
        {
          name: "Polarity Transfer Rule",
          formula: "Synonym keeps (+ to +, - to -)  |  Antonym flips (+ to -, - to +)",
          why: "If the prompt sounds negative (e.g., `mal-`, `censure`), eliminate same-charge options on ANTONYM items.",
        },
        {
          name: "Intensity & Context Rule",
          formula: "Exact intensity match > loose cousin  (`furious` ~= `enraged`, not `annoyed`)",
          why: "Hard questions place one mild word and one exact-degree word side by side.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Fast Prefix & Root Polarity Decoder",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.5,
      headers: ["Clue Piece", "Charge / Meaning", "Example Pair"],
      rows: [
        ["`bene-` / `eu-`", "(+) good, well, pleasant", "benevolent (+), euphony (+)"],
        ["`mal-` / `cac-`", "(-) bad, harsh, harmful", "malicious (-), cacophony (-)"],
        ["`un- / in- / im- / dis-`", "flips to opposite / not", "credible -> incredible"],
        ["`luc` / `lum` / `clar`", "light, clear, bright", "lucid (+), clarify (+)"],
        ["`cred` / `ver`", "believe, true", "credible (+), veracious (+)"],
        ["`brev` / `tac` / `silent`", "short, quiet", "brevity, taciturn"],
      ],
      colWidths: [30, 34, 36],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "High-yield placement vocabulary organized by five core themes: Meaning, Synonym, and Antonym together.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.18,
      headers: ["Theme", "Word (POS)", "Plain Meaning", "High-Yield Synonym", "High-Yield Antonym"],
      rows: [
        ["Praise / Criticism", "laud (v)", "Praise warmly and publicly", "extol, applaud, commend", "criticize, censure, condemn"],
        ["Praise / Criticism", "extol (v)", "Praise very enthusiastically", "glorify, acclaim, praise", "disparage, belittle, criticize"],
        ["Praise / Criticism", "commend (v)", "Praise formally for merit", "praise, approve, applaud", "rebuke, blame, disparage"],
        ["Praise / Criticism", "censure (v)", "Express strong official blame", "reprimand, rebuke, condemn", "laud, praise, endorse"],
        ["Praise / Criticism", "rebuke (v)", "Scold sharply for a fault", "scold, reprove, admonish", "commend, praise, flatter"],
        ["Praise / Criticism", "disparage (v)", "Speak of as unimportant/bad", "belittle, denigrate, demean", "commend, praise, admire"],
        ["Speed / Energy", "brisk (adj)", "Quick, lively, and energetic", "quick, nimble, lively", "sluggish, slow, lethargic"],
        ["Speed / Energy", "prompt (adj)", "Done quickly, without delay", "swift, punctual, immediate", "tardy, delayed, sluggish"],
        ["Speed / Energy", "swift (adj)", "Moving or acting very fast", "rapid, speedy, brisk", "slow, lagging, plodding"],
        ["Speed / Energy", "sluggish (adj)", "Slow-moving, lacking energy", "lethargic, inactive, slow", "energetic, brisk, vigorous"],
        ["Speed / Energy", "lethargic (adj)", "Drowsy, tired, unwilling to move", "listless, sluggish, torpid", "vigorous, energetic, alert"],
        ["Speed / Energy", "torpid (adj)", "Mentally or physically sluggish", "inert, dormant, sluggish", "vigorous, active, lively"],
        ["Truth / Deception", "candid (adj)", "Honest, open, and direct", "frank, blunt, forthright", "evasive, secretive, guarded"],
        ["Truth / Deception", "veracious (adj)", "Habitually truthful and accurate", "truthful, honest, factual", "deceitful, false, dishonest"],
        ["Truth / Deception", "genuine (adj)", "Real, true, not fake", "authentic, real, sincere", "counterfeit, fake, spurious"],
        ["Truth / Deception", "deceitful (adj)", "Intending to mislead others", "duplicitous, dishonest, sly", "honest, candid, sincere"],
        ["Truth / Deception", "duplicitous (adj)", "Two-faced; deliberately tricky", "deceitful, treacherous, sly", "honest, forthright, loyal"],
        ["Truth / Deception", "spurious (adj)", "Fake, though appearing real", "bogus, counterfeit, false", "authentic, genuine, valid"],
        ["Growth / Decline", "flourish (v)", "Grow or succeed strongly", "thrive, prosper, boom", "dwindle, decline, wither"],
        ["Growth / Decline", "burgeon (v)", "Begin to grow or expand rapidly", "mushroom, expand, surge", "decline, shrink, contract"],
        ["Growth / Decline", "bolster (v)", "Support or make stronger", "strengthen, reinforce, fortify", "weaken, undermine, erode"],
        ["Growth / Decline", "dwindle (v)", "Gradually become smaller/less", "diminish, shrink, wane", "flourish, grow, expand"],
        ["Growth / Decline", "wane (v)", "Decrease in power, size, or light", "fade, decline, subside", "wax, grow, intensify"],
        ["Growth / Decline", "diminish (v)", "Make or become smaller/less", "reduce, lessen, shrink", "increase, amplify, expand"],
        ["Clarity / Confusion", "lucid (adj)", "Easy to read and understand", "clear, coherent, plain", "obscure, confusing, muddled"],
        ["Clarity / Confusion", "articulate (adj)", "Speaking clearly and fluently", "eloquent, fluent, clear", "incoherent, halting, unclear"],
        ["Clarity / Confusion", "coherent (adj)", "Logical and well-connected", "consistent, clear, orderly", "incoherent, disjointed, muddled"],
        ["Clarity / Confusion", "ambiguous (adj)", "Open to more than one meaning", "vague, unclear, equivocal", "explicit, clear, definite"],
        ["Clarity / Confusion", "obscure (adj)", "Hard to understand; not well-known", "unclear, cryptic, vague", "clear, obvious, famous"],
        ["Clarity / Confusion", "cryptic (adj)", "Having a hidden/puzzling meaning", "puzzling, mysterious, coded", "explicit, straightforward, plain"],
      ],
      colWidths: [15.5, 13, 25.5, 23, 23],
    },
    {
      type: "pageBreak",
    },
    {
      type: "heading",
      text: "Bonus High-Yield Themes: Courage/Fear, Abundance/Scarcity & Calm/Anger",
      red: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.4,
      headers: ["Theme", "Word (POS)", "Plain Meaning", "High-Yield Synonym", "High-Yield Antonym"],
      rows: [
        ["Courage / Fear", "valiant (adj)", "Showing fearless bravery", "brave, bold, heroic", "timid, cowardly, fearful"],
        ["Courage / Fear", "intrepid (adj)", "Unfazed by danger or risk", "fearless, daring, resolute", "cautious, nervous, timid"],
        ["Courage / Fear", "timid (adj)", "Shy, lacking courage or nerve", "shy, hesitant, fearful", "bold, daring, confident"],
        ["Abundance / Scarcity", "abundant (adj)", "Existing in large quantities", "plentiful, ample, copious", "scarce, sparse, scant"],
        ["Abundance / Scarcity", "ample (adj)", "More than enough; generous", "sufficient, abundant, vast", "meager, scarce, lacking"],
        ["Abundance / Scarcity", "meager (adj)", "Too small or poor in amount", "scanty, sparse, paltry", "ample, plentiful, generous"],
        ["Calm / Anger", "serene (adj)", "Calm, peaceful, untroubled", "tranquil, placid, calm", "agitated, stormy, frantic"],
        ["Calm / Anger", "placid (adj)", "Not easily upset or excited", "calm, composed, gentle", "irritable, turbulent, wild"],
        ["Calm / Anger", "irascible (adj)", "Easily provoked to anger", "quick-tempered, irritable", "calm, gentle, placid"],
      ],
      colWidths: [17, 13, 25, 22.5, 22.5],
    },
    {
      type: "heading",
      text: "Classic Synonym / Antonym Trap Cards (What NOT to Pick)",
      red: true,
    },
    {
      type: "grammar",
      fullWidth: true,
      items: [
        {
          wrong: "ANTONYM of `laud` (verb): picking ==praise== because it feels familiar.",
          right: "ANTONYM of `laud` (verb): picking ==criticize== / ==censure==.",
          why: "Under time pressure, students accidentally pick a SYNONYM on an ANTONYM question. Check the instruction word twice!",
        },
        {
          wrong: "SYNONYM of `frugal` (+ wise saver): picking ==stingy== (- selfish hoarder).",
          right: "SYNONYM of `frugal` (+ wise saver): picking ==thrifty== (+ careful spender).",
          why: "Denotations overlap, yet connotations clash. Always match the emotional charge (+ with +, - with -).",
        },
        {
          wrong: "SYNONYM of `genuine` (adj): picking ==honesty== (noun) or ==authentically== (adverb).",
          right: "SYNONYM of `genuine` (adj): picking ==authentic== (adjective).",
          why: "Same root idea is NOT enough; the part of speech must match the target word's grammatical class.",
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
      subtitle: "Six walkthroughs mixing SYNONYM, ANTONYM, root clues, connotation, and POS filtering.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Direct Theme Synonym",
          level: "Easy",
          q: "Choose the **SYNONYM** of `CANDID`. (Options: secretive, frank, timid, polite)",
          steps: [
            "Step 1: Task = **SYNONYM** (same meaning). POS = adjective.",
            "Step 2: Recall `candid` -> candid camera = unposed, honest, open (+).",
            "Step 3: Eliminate `secretive` (opposite), `timid` (shy), `polite` (courteous, not necessarily open). `Frank` matches exact meaning.",
          ],
          ans: "frank",
        },
        {
          title: "Charge-Flip Antonym",
          level: "Easy",
          q: "Choose the **ANTONYM** of `SLUGGISH`. (Options: drowsy, slow, energetic, heavy)",
          steps: [
            "Step 1: Task = **ANTONYM** (opposite). POS = adjective.",
            "Step 2: Recall a sluggish Monday morning -> slow, low-energy (-).",
            "Step 3: Cross out `drowsy` and `slow` (synonyms) and `heavy` (weight, not energy). Only `energetic` flips (-) to (+).",
          ],
          ans: "energetic",
        },
        {
          title: "Root Clue Strategy",
          level: "Medium",
          q: "Choose the **SYNONYM** of `VERACIOUS`. (Options: talkative, truthful, wealthy, furious)",
          steps: [
            "Step 1: Task = **SYNONYM**. Spot root `ver-` (Latin: true, same root as *verify*, *verdict*).",
            "Step 2: Predict meaning -> 'truth-telling, accurate'.",
            "Step 3: Only `truthful` matches `ver-`. (Do not confuse with *voracious* = very hungry!)",
          ],
          ans: "truthful",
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
          title: "Beating the Look-Alike Trap",
          level: "Medium",
          q: "Choose the **ANTONYM** of `SPURIOUS`. (Options: fake, sudden, bitter, authentic)",
          steps: [
            "Step 1: Task = **ANTONYM**. `Spurious` describes fake coins, fake news, or forged signatures (-).",
            "Step 2: Cross out `fake` (synonym trap!).",
            "Step 3: Opposite of fake/forged is real and genuine -> `authentic` (+).",
          ],
          ans: "authentic",
        },
        {
          title: "Connotation Nuance",
          level: "Hard",
          q: "Choose the **ANTONYM** of `FRUGAL`. (Options: thrifty, economical, extravagant, cautious)",
          steps: [
            "Step 1: Task = **ANTONYM**. `Frugal` = careful with spending, avoiding waste.",
            "Step 2: Cross out `thrifty` and `economical` (both synonyms!) and `cautious` (general trait).",
            "Step 3: Exact opposite of sparing spending is lavish overspending -> `extravagant`.",
          ],
          ans: "extravagant",
        },
        {
          title: "High-Yield Formal Verb Pair",
          level: "Hard",
          q: "Choose the **ANTONYM** of `DISPARAGE`. (Options: belittle, commend, mock, neglect)",
          steps: [
            "Step 1: Task = **ANTONYM**. Spot `dis-` (negative prefix) + `par` (equal) -> treating someone as lesser/unequal (-).",
            "Step 2: Cross out `belittle` and `mock` (synonyms) and `neglect` (ignore, not praise).",
            "Step 3: Flipping (-) to (+) gives praising someone's merit -> `commend`.",
          ],
          ans: "commend",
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
      subtitle: "Three-second checks to avoid polarity flips, look-alike traps, and time loss on hard words.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Build a tiny mental phrase:** Never remember `bolster` alone; pair it with `bolster confidence`. Phrase memory beats isolated lists.",
        "**Odd-one-out option trick:** On hard MCQs, if three options are all negative (`belittle, mock, criticize`) and ONE is positive (`commend`), that outlier is often the ANTONYM!",
        "**Watch `dis- / mal- / ob- / sub-`:** Negative-looking prefixes quickly reveal polarity even on unseen words.",
        "**Check POS via suffix:** `-tion/-ment/-ity` = Noun; `-ize/-ate` = Verb; `-ous/-ive/-al/-ic` = Adjective; `-ly` = Adverb.",
        "**Group words into +/- clusters:** Memorize 6 words sharing one anchor (`laud = praise`) instead of 6 separate entries.",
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
        "**Synonym/Antonym switch error:** Always whisper 'SAME' or 'OPPOSITE' right before clicking your answer.",
        "**Sound-alike confusion:** `veracious` (truthful) != `voracious` (very hungry); `eminent` (famous) != `imminent` (about to happen); `compliment` (praise) != `complement` (complete).",
        "**Ignoring secondary meanings:** `obscure` can mean 'unclear' OR 'unknown'; `grave` can mean 'tomb' OR 'serious'.",
        "**Matching loose themes instead of exact meaning:** `polite` is positive like `candid`, yet honest != polite.",
        "**Forgetting connotation:** `assertive` (+) != `aggressive` (-); `childlike` (+ innocent) != `childish` (- immature).",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.0,
      headers: ["Confusable Pair / Suffix Signal", "First Meaning / Rule", "Second Meaning / Opposite"],
      rows: [
        ["`veracious` vs `voracious`", "`veracious` = truthful (root *ver*)", "`voracious` = greedily hungry"],
        ["`eminent` vs `imminent`", "`eminent` = respected, famous", "`imminent` = about to happen soon"],
        ["`childlike` vs `childish`", "`childlike` = innocent, curious (+)", "`childish` = silly, immature (-)"],
        ["`disinterested` vs `uninterested`", "`disinterested` = fair, unbiased", "`uninterested` = bored, uncaring"],
        ["`complement` vs `compliment`", "`complement` = goes well with / completes", "`compliment` = praise, kind remark"],
        ["Odd-One-Out Test (3 same charge)", "3 options carry (-), e.g. slow/dull/idle", "Single (+) option likely fits ANTONYM"],
      ],
      colWidths: [32, 34, 34],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Choose the **SYNONYM** of the bold word: **CANDID**.",
      options: ["Frank", "Secretive", "Polite", "Nervous"],
      ans: "A",
      sol: "`Candid` means open, honest, and straightforward (as in a candid remark). `Frank` is its closest synonym. `Secretive` is an antonym; `polite` and `nervous` carry different meanings.",
    },
    {
      level: "Easy",
      q: "Choose the **ANTONYM** of the bold word: **SLUGGISH**.",
      options: ["Heavy", "Slow", "Energetic", "Sleepy"],
      ans: "C",
      sol: "`Sluggish` means slow-moving and lacking energy (-). Its opposite is `energetic` (+). `Slow` and `sleepy` are near-synonyms; `heavy` describes weight, not energy.",
    },
    {
      level: "Easy",
      q: "Choose the **SYNONYM** of the bold word: **LUCID**.",
      options: ["Dim", "Clear", "Harsh", "Loud"],
      ans: "B",
      sol: "From the Latin root `luc` (light), `lucid` means bright, clear, and easy to understand (e.g., a lucid explanation). `Clear` matches accurately.",
    },
    {
      level: "Easy",
      q: "Choose the **ANTONYM** of the bold word: **DWINDLE**.",
      options: ["Shrink", "Vanish", "Pause", "Flourish"],
      ans: "D",
      sol: "`Dwindle` means to steadily decrease in size, amount, or strength (-). `Flourish` means to grow and thrive strongly (+), making it the exact antonym.",
    },
    {
      level: "Easy",
      q: "Choose the **SYNONYM** of the bold word: **BRISK**.",
      options: ["Quick", "Calm", "Cold", "Heavy"],
      ans: "A",
      sol: "`Brisk` describes quick, lively movement or action (e.g., a brisk walk). `Quick` is the closest synonym.",
    },
    {
      level: "Easy",
      q: "Choose the **ANTONYM** of the bold word: **LAUD**.",
      options: ["Praise", "Ignore", "Assist", "Criticize"],
      ans: "D",
      sol: "`Laud` is a verb meaning to praise warmly (+). Watch the task word **ANTONYM**: `praise` is a synonym trap. `Criticize` cleanly reverses praise (-).",
    },
    {
      level: "Easy",
      q: "Choose the **SYNONYM** of the bold word: **OBSCURE**.",
      options: ["Bright", "Simple", "Unclear", "Famous"],
      ans: "C",
      sol: "`Obscure` means hard to understand, hidden, or not well-known. `Unclear` matches its core meaning; `bright`, `simple`, and `famous` are all opposites.",
    },
    {
      level: "Medium",
      q: "Choose the **ANTONYM** of the bold word: **GENUINE**.",
      options: ["Honest", "Counterfeit", "Fragile", "Ancient"],
      ans: "B",
      sol: "`Genuine` means real and authentic. Its exact opposite is `counterfeit` (fake, forged to imitate the real thing). `Honest` is close in spirit to genuine.",
    },
    {
      level: "Medium",
      q: "Choose the **SYNONYM** of the bold word: **CENSURE**.",
      options: ["Reprimand", "Applaud", "Forgive", "Delay"],
      ans: "A",
      sol: "`Censure` means to criticize or condemn officially (-). `Reprimand` (formally scold for wrongdoing) matches both meaning and negative charge.",
    },
    {
      level: "Medium",
      q: "Choose the **ANTONYM** of the bold word: **ARTICULATE**.",
      options: ["Eloquent", "Quiet", "Incoherent", "Formal"],
      ans: "C",
      sol: "`Articulate` (adj) describes expressing ideas clearly and fluently. Its exact opposite is `incoherent` (unclear, jumbled, hard to follow). Being `quiet` does not mean unclear.",
    },
    {
      level: "Medium",
      q: "Choose the **SYNONYM** of the bold word: **BOLSTER**.",
      options: ["Weaken", "Divide", "Postpone", "Strengthen"],
      ans: "D",
      sol: "`Bolster` means to support, boost, or reinforce (e.g., bolster confidence). `Strengthen` is the exact synonym; `weaken` is an antonym.",
    },
    {
      level: "Medium",
      q: "Choose the **ANTONYM** of the bold word: **SPURIOUS**.",
      options: ["False", "Authentic", "Bitter", "Sudden"],
      ans: "B",
      sol: "`Spurious` means fake or not genuinely what it claims to be (-). Cross out `false` (synonym). `Authentic` (real, verified, +) is the exact antonym.",
    },
    {
      level: "Medium",
      q: "Choose the **SYNONYM** of the bold word: **LETHARGIC**.",
      options: ["Alert", "Cheerful", "Listless", "Furious"],
      ans: "C",
      sol: "`Lethargic` describes sluggishness, drowsiness, and low energy (-). `Listless` (lacking energy or enthusiasm) matches both meaning and adjective class. Notice the odd-one-out: `alert` and `cheerful` are (+), `furious` is high-energy (-).",
    },
    {
      level: "Medium",
      q: "Choose the **ANTONYM** of the bold word: **AMBIGUOUS**.",
      options: ["Explicit", "Vague", "Doubtful", "Tricky"],
      ans: "A",
      sol: "`Ambiguous` means unclear or open to multiple interpretations. Its opposite is `explicit` (stated clearly and directly with zero doubt). `Vague` and `doubtful` are near-synonyms.",
    },
    {
      level: "Medium",
      q: "Choose the **SYNONYM** of the bold word: **EXTOL**.",
      options: ["Blame", "Praise", "Question", "Dismiss"],
      ans: "B",
      sol: "`Extol` means to praise enthusiastically (+). Notice `blame`, `question`, and `dismiss` are all critical/negative (-), leaving `praise` as the clear positive synonym.",
    },
    {
      level: "Hard",
      q: "Choose the **ANTONYM** of the bold word: **FRUGAL**.",
      options: ["Careful", "Thrifty", "Practical", "Extravagant"],
      ans: "D",
      sol: "`Frugal` means economical and sparing with money or resources. `Thrifty` is a synonym, while `careful` and `practical` align closely. `Extravagant` (wasteful overspending) is the exact antonym.",
    },
    {
      level: "Hard",
      q: "Choose the **SYNONYM** of the bold word: **DUPLICITOUS**.",
      options: ["Loyal", "Generous", "Deceitful", "Clumsy"],
      ans: "C",
      sol: "`Duplicitous` describes two-faced, deliberately misleading behavior (-). `Deceitful` matches exact meaning and adjective POS. `Loyal` is an antonym.",
    },
    {
      level: "Hard",
      q: "Choose the **ANTONYM** of the bold word: **BURGEON**.",
      options: ["Expand", "Decline", "Blossom", "Prosper"],
      ans: "B",
      sol: "`Burgeon` means to grow, sprout, or expand rapidly (+). `Expand`, `blossom`, and `prosper` are all growth words (synonyms). Only `decline` reverses the direction (-).",
    },
    {
      level: "Hard",
      q: "Choose the **SYNONYM** of the bold word: **VERACIOUS**.",
      options: ["Truthful", "Talkative", "Angry", "Wealthy"],
      ans: "A",
      sol: "Latin root `ver-` means true (as in *verify* and *verdict*). `Veracious` means consistently truthful and accurate. Do not confuse it with *voracious* (eagerly hungry).",
    },
    {
      level: "Hard",
      q: "Choose the **ANTONYM** of the bold word: **TORPID**.",
      options: ["Inactive", "Vigorous", "Dull", "Silent"],
      ans: "B",
      sol: "`Torpid` means sluggish, dormant, or lacking physical/mental energy (-). `Inactive` and `dull` are synonyms. `Vigorous` (full of active strength and energy, +) is the exact antonym.",
    },
    {
      level: "Hard",
      q: "Choose the **SYNONYM** of the bold word: **CRYPTIC**.",
      options: ["Transparent", "Direct", "Musical", "Puzzling"],
      ans: "D",
      sol: "`Cryptic` means having a hidden, coded, or mysterious meaning (think of a *crypt* or *encryption*). `Puzzling` matches cleanly; `transparent` and `direct` are antonyms.",
    },
    {
      level: "Hard",
      q: "Choose the **ANTONYM** of the bold word: **DISPARAGE**.",
      options: ["Belittle", "Mock", "Commend", "Neglect"],
      ans: "C",
      sol: "`Disparage` means to speak of someone or something as inferior or worthless (-). `Belittle` and `mock` are synonyms; `neglect` means ignore. `Commend` (praise formally, +) is the exact antonym.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.0,
      headers: ["Theme Anchor", "Positive (+) Cluster", "Negative (-) Cluster"],
      rows: [
        ["Praise / Criticism", "laud, extol, commend, acclaim", "censure, rebuke, disparage, belittle"],
        ["Speed / Energy", "brisk, prompt, swift, vigorous", "sluggish, lethargic, torpid, inert"],
        ["Truth / Deception", "candid, veracious, genuine, authentic", "deceitful, duplicitous, spurious, bogus"],
        ["Growth / Decline", "flourish, burgeon, bolster, thrive", "dwindle, wane, diminish, wither"],
        ["Clarity / Confusion", "lucid, articulate, coherent, explicit", "ambiguous, obscure, cryptic, incoherent"],
      ],
      colWidths: [22, 39, 39],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "60-Second Pre-Test Check",
      items: [
        "Whisper **SAME** (synonym) or **OPPOSITE** (antonym) right before choosing your option.",
        "Enforce matching part of speech (`adj -> adj`, `verb -> verb`, `noun -> noun`) and matching connotation (`+ / -`).",
        "Watch look-alike traps: `veracious/voracious`, `eminent/imminent`, `compliment/complement`, `disinterested/uninterested`.",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 13: VA_13_One_Word_Substitution.pdf (20 MCQs)
// ===========================================================================

const VA_13 = {
  filename: "VA_13_One_Word_Substitution.pdf",
  moduleTag: "MODULE 13",
  folderLabel: "13. One-Word Subst.",
  title: "One-Word Substitution",
  subtitle: "Replace long wordy phrases with one exact English word using suffix decoders (-phobia, -cide, -cracy, -logy) and memory hooks.",
  keyOutcomes: [
    "Decode unfamiliar substitutions quickly using high-yield suffixes (`-phobia`, `-phile`, `-cide`, `-cracy`, `-archy`, `-logy`, `-ist`, `-graph`).",
    "Recall core one-word groups for Persons/Character, Government, Sciences, Phobias/Manias, and Actions/Events.",
    "Distinguish look-alike pairs reliably (`theist/atheist/agnostic`, `emigrant/immigrant`, `autocracy/oligarchy`).",
    "Use tiny story hooks instead of dry rote lists so word meanings stick permanently.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Think of one-word substitutions as smart compression: one precise label packs an entire descriptive phrase.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "Instead of saying 'a person who loves books', English packs it into **bibliophile**. Almost every exam substitution is built like ==LEGO blocks==: a **front clue** (the topic, e.g. `biblio` = book, `regi` = king, `demo` = people) snaps onto a **suffix ending** (the category, e.g. `-phile` = lover, `-cide` = killing, `-cracy` = rule). Master 8 endings and you unlock dozens of words at once!",
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Instant Memory Formula: Front + Ending",
      text: "`biblio` (book) + `-phile` (lover) = **bibliophile** (book lover). `biblio` + `-phobia` (fear) = **bibliophobia** (fear of books). Swap ONLY the ending and keep the exact same front clue!",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 70,
      title: "4-Step Substitution Decoder Flow",
      note: "Break the answer options apart by their ending first — that immediately eliminates wrong categories (like mixing a study with a person).",
      steps: [
        { tag: "STEP 1", title: "Spot Phrase Category", sub: "Fear? Kill? Rule? Person?" },
        { tag: "STEP 2", title: "Match Suffix Ending", sub: "-phobia, -cide, -cracy, -ist", highlight: true },
        { tag: "STEP 3", title: "Match Topic Root", sub: "agri, reg, omni, biblio" },
        { tag: "STEP 4", title: "Verify Exact Pair", sub: "Check emigrant vs immigrant" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "The 8 master suffix decoders (plus 3 bonus endings) that solve most one-word substitution questions.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.7,
      headers: ["Suffix", "Core Meaning", "Classic Word Examples", "Simple Memory Hook"],
      rows: [
        ["`-phobia`", "Extreme irrational fear of", "claustrophobia, acrophobia, xenophobia", "Think 'phobia = flee away'"],
        ["`-phile`", "Strong lover or admirer of", "bibliophile, anglophile, audiophile", "`phil` = love (like *philosophy*)"],
        ["`-cide`", "Act of killing (or killer)", "homicide, regicide, patricide, genocide", "Same root as *pesticide* (pest killer)"],
        ["`-cracy`", "Government / rule by a group", "democracy, plutocracy, theocracy, bureaucracy", "`demo` (people) + rule"],
        ["`-archy`", "Rule / order / system of power", "monarchy, oligarchy, anarchy", "`an-` + `archy` = NO ruler"],
        ["`-logy`", "Study or science of", "biology, ornithology, entomology, etymology", "`log` = study/knowledge"],
        ["`-ist`", "Person who practices or believes", "altruist, optimist, fatalist, linguist", "Marks a person label"],
        ["`-graph` / `-graphy`", "Writing, drawing, or map/record", "cartography, calligraphy, biography, autograph", "`auto` + `graph` = own writing"],
        ["`-mania` (bonus)", "Compulsive obsession / urge", "kleptomania, pyromania, megalomania", "Beyond liking -- uncontrollable urge"],
        ["`-vorous` (bonus)", "Eating habit of", "herbivorous, carnivorous, omnivorous", "`omni` + `vorous` = eats all"],
        ["`-gamy` (bonus)", "Marriage practice", "monogamy, bigamy, polygamy", "`mono`=1, `bi`=2, `poly`=many"],
      ],
      colWidths: [17, 24, 34, 25],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "High-yield substitution bank organized into five groups with plain definitions and fast memory hooks.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.1,
      headers: ["Group", "One Word", "Plain Definition", "Easy Memory Hook"],
      rows: [
        ["Persons / Character", "Altruist", "Selflessly cares for others' welfare", "`alter` = other (puts others first)"],
        ["Persons / Character", "Philanthropist", "Donates money/resources to help humanity", "`phil` (love) + `anthrop` (humans)"],
        ["Persons / Character", "Misanthrope", "Hates or distrusts humankind", "`mis` (hate) + `anthrop` (humans)"],
        ["Persons / Character", "Polyglot", "Knows and speaks several languages", "`poly` (many) + `glot` (tongue)"],
        ["Persons / Character", "Stoic", "Endures pain/hardship without complaining", "Calm as a stone pillar"],
        ["Persons / Character", "Somnambulist", "One who walks in sleep", "`somn` (sleep) + `ambul` (walk)"],
        ["Persons / Character", "Iconoclast", "Challenges long-held beliefs or traditions", "Literally 'image-breaker'"],
        ["Persons / Character", "Fatalist", "Believes all events are fixed by destiny", "`fate` controls everything"],
        ["Persons / Character", "Novice / Veteran", "Beginner / deeply experienced expert", "`nov` = new; `vet` = long-serving"],
        ["Government / Systems", "Autocracy", "Rule by ONE person with absolute power", "`auto` = self (one self-ruler)"],
        ["Government / Systems", "Oligarchy", "Rule by a small powerful group", "`olig` = few"],
        ["Government / Systems", "Plutocracy", "Rule by the wealthy / rich class", "Think Pluto = wealth god"],
        ["Government / Systems", "Theocracy", "Rule by religious laws or leaders", "`theo` = god (like *theist*)"],
        ["Government / Systems", "Aristocracy", "Rule by the hereditary nobility", "`aristo` = 'best' noble families"],
        ["Government / Systems", "Bureaucracy", "Rule through appointed officials/red tape", "Desks (`bureau`) & paperwork"],
        ["Government / Systems", "Anarchy", "Total absence of government or law", "`an-` (no) + `archy` (ruler)"],
        ["Studies / Sciences", "Anthropology", "Study of human societies and evolution", "`anthrop` = human + `logy`"],
        ["Studies / Sciences", "Archaeology", "Study of past life via excavated remains", "`arch` = ancient relics"],
        ["Studies / Sciences", "Ornithology", "Scientific study of birds", "`ornitho` = bird (picture an eagle)"],
        ["Studies / Sciences", "Entomology", "Scientific study of insects", "Do NOT confuse with *etymology*!"],
        ["Studies / Sciences", "Etymology", "Study of the origin and history of words", "`ety` = true word origin"],
        ["Studies / Sciences", "Numismatics", "Study or collecting of coins and currency", "Sounds like *numbers* on coins"],
        ["Studies / Sciences", "Philately", "Collecting and studying postage stamps", "Remember: *stamp* = **phila**tely"],
        ["Studies / Sciences", "Cartography", "Art and science of making maps", "`cart` = chart/map + `graphy`"],
        ["Phobias / Manias", "Claustrophobia", "Fear of closed or tight spaces", "Picture being locked in a closet"],
        ["Phobias / Manias", "Acrophobia", "Fear of great heights", "`acro` = high (like *acrobat*)"],
        ["Phobias / Manias", "Agoraphobia", "Fear of open or crowded public places", "`agora` = Greek marketplace"],
        ["Phobias / Manias", "Xenophobia", "Fear or dislike of foreigners/strangers", "`xeno` = stranger / foreign"],
        ["Phobias / Manias", "Hydrophobia", "Fear of water (also linked to rabies)", "`hydro` = water"],
        ["Phobias / Manias", "Kleptomania", "Compulsive urge to steal without need", "`klepto` = steal"],
        ["Phobias / Manias", "Pyromania", "Compulsive urge to start fires", "`pyro` = fire"],
        ["Actions / Events", "Regicide", "Killing of a king or queen", "`reg` (royal/regal) + `cide`"],
        ["Actions / Events", "Patricide / Matricide", "Killing one's father / mother", "`pater` (father); `mater` (mother)"],
        ["Actions / Events", "Fratricide", "Killing one's brother (or sibling)", "`frater` = brother (fraternity)"],
        ["Actions / Events", "Genocide", "Systematic killing of a whole ethnic group", "`geno` = race / people"],
        ["Actions / Events", "Plagiarism", "Stealing another's writing/ideas as yours", "Copying without credit"],
        ["Actions / Events", "Amnesty", "Official pardon for political offenses", "`a-mnesty` = official 'forgetting'"],
        ["Actions / Events", "Epitaph", "Words carved on a person's tombstone", "`epi` (upon) + `taph` (tomb)"],
        ["Actions / Events", "Posthumous", "Happening or awarded after death", "`post` (after) + `humus` (earth/grave)"],
        ["Actions / Events", "Extempore", "Spoken or done without preparation", "Off the cuff; on the spot"],
        ["Actions / Events", "Panacea", "Supposed cure for every disease/problem", "`pan` = all (all-cure)"],
        ["Actions / Events", "Ephemeral", "Lasting for a very short time", "Like morning dew or a day-fly"],
        ["Actions / Events", "Omnipotent", "Having unlimited, all-powerful authority", "`omni` (all) + `potent` (power)"],
      ],
      colWidths: [18, 19, 36, 27],
    },
    {
      type: "heading",
      text: "Look-Alike Substitution Contrast Cards",
      red: true,
    },
    {
      type: "grammar",
      fullWidth: true,
      items: [
        {
          wrong: "Calling someone who doubts whether God can be known an ==atheist==.",
          right: "Calling them an ==agnostic== (`atheist` firmly denies God's existence).",
          why: "`Theist` = believes God exists; `atheist` = believes God does NOT exist; `agnostic` (`a-` + `gnos`) = unknowable.",
        },
        {
          wrong: "Using ==immigrant== for someone *leaving* their home country.",
          right: "Using ==emigrant== for exiting (`E = Exit`), and ==immigrant== for entering (`I = In`).",
          why: "Same traveler, opposite viewpoints: leaving India makes her an emigrant from India and an immigrant to Canada.",
        },
        {
          wrong: "Using ==altruist== and ==philanthropist== interchangeably in strict MCQs.",
          right: "`Altruist` = selfless helper in spirit/action; `philanthropist` = donates money/wealth for humanity.",
          why: "If the clue stresses generous donations or building schools/hospitals, pick `philanthropist`; selfless caring = `altruist`.",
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
      subtitle: "Six worked substitutions using suffix locking, root matching, and confusable-pair checks.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Person Label vs System",
          level: "Easy",
          q: "One word for: 'A person who speaks many languages fluently.' (Options: polymath, polyglot, linguist, philanthropist)",
          steps: [
            "Step 1: Look for roots: 'many' = `poly-`; 'tongue/language' = `glot`.",
            "Step 2: `Polymath` = master of many subjects (not specifically languages); `linguist` = studies language science (may speak only one or two).",
            "Step 3: Combine `poly` + `glot` -> `polyglot`.",
          ],
          ans: "polyglot",
        },
        {
          title: "Phobia Front-Clue Check",
          level: "Easy",
          q: "One word for: 'An extreme fear of tight, enclosed rooms.' (Options: acrophobia, agoraphobia, claustrophobia, xenophobia)",
          steps: [
            "Step 1: All four end in `-phobia` (fear), so isolate the front clue: 'tight, enclosed'.",
            "Step 2: Eliminate `acro` (heights), `agora` (open spaces/crowds), `xeno` (strangers).",
            "Step 3: `Claustro` = closed space (think *closet* or *cloister*) -> `claustrophobia`.",
          ],
          ans: "claustrophobia",
        },
        {
          title: "Belief Trio Discrimination",
          level: "Medium",
          q: "One word for: 'One who believes nothing can be known about whether God exists.' (Options: theist, atheist, agnostic, fatalist)",
          steps: [
            "Step 1: Recall the belief trio: `theist` (believes God exists), `atheist` (believes God does NOT exist), `agnostic` (unsure / unknowable).",
            "Step 2: `Fatalist` is about destiny, not God's existence.",
            "Step 3: Clue says 'nothing can be known' -> `agnostic` (`a-` = not + `gnos` = know).",
          ],
          ans: "agnostic",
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
          title: "Entomology vs Etymology Trap",
          level: "Medium",
          q: "One word for: 'The scientific study of word origins and how meanings evolve.' (Options: entomology, ornithology, etymology, anthropology)",
          steps: [
            "Step 1: All end in `-logy` (study). Check the classic look-alike pair: `entomology` vs `etymology`.",
            "Step 2: Memory hook: `eNtomology` = iNsects (both have **N**!); `ornithology` = birds; `anthropology` = humans.",
            "Step 3: Word origins -> `etymology`.",
          ],
          ans: "etymology",
        },
        {
          title: "Government Root Decoding",
          level: "Hard",
          q: "One word for: 'A system of government controlled exclusively by the wealthiest citizens.' (Options: autocracy, oligarchy, plutocracy, theocracy)",
          steps: [
            "Step 1: Match each prefix: `auto` (one self), `olig` (few people), `theo` (god/religion), `pluto` (wealth).",
            "Step 2: Clue says 'wealthiest citizens', NOT just 'a few' or 'one dictator'.",
            "Step 3: Pick `plutocracy`.",
          ],
          ans: "plutocracy",
        },
        {
          title: "Exact Event Term",
          level: "Hard",
          q: "One word for: 'An official pardon granted by a government, usually for political offenses.' (Options: epitaph, amnesty, panacea, tribute)",
          steps: [
            "Step 1: Eliminate wrong domains: `epitaph` (tomb words), `panacea` (all-cure), `tribute` (honor/respect).",
            "Step 2: `Amnesty` comes from Greek for 'forgetting' an offense officially -> full pardon.",
          ],
          ans: "amnesty",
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
      subtitle: "Instant memory hooks and confusable-pair warnings that save marks on look-alike options.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**`E` = Exit, `I` = In:** `Emigrant` leaves home country; `Immigrant` arrives into a new country.",
        "**`eNtomology` = iNsects:** Spot the letter **N** to never swap it with `etymology` (words).",
        "**`Pater/Mater/Frater`:** Father / Mother / Brother for `-cide` words; `Reg-` = Royal (king).",
        "**Cut wrong endings first:** Asking for a *fear*? Drop `-mania` and `-phile` immediately.",
        "**Picture the noun:** `Somnambulist` -> imagine someone sleepwalking; `Iconoclast` -> imagine smashing an outdated statue.",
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
        "**Confusing `atheist` and `agnostic`:** Atheist says 'No God'; agnostic says 'We cannot know'.",
        "**Mixing `altruist` and `philanthropist`:** Altruist = selfless spirit/actions; philanthropist = specifically gives money/wealth for public good.",
        "**Mixing `biography` and `autobiography`:** Written by someone else (`bio`) vs written by oneself (`auto` + `bio`).",
        "**Swapping `omnipotent` and `omniscient`:** `potent` = power (all-powerful); `sci` = science/know (all-knowing); `present` = everywhere.",
        "**Confusing `honorary` and `sinecure`:** `honorary` = job with honor & no pay; `sinecure` = paid job with little/no work!",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.0,
      headers: ["Confusable Pair", "Word 1 Meaning", "Word 2 Meaning"],
      rows: [
        ["`Emigrant` vs `Immigrant`", "Leaves own country (`E` = Exit)", "Enters a new country (`I` = In)"],
        ["`Atheist` vs `Agnostic`", "Denies God's existence", "Claims God's existence is unknowable"],
        ["`Entomology` vs `Etymology`", "Study of insects (`N` clue)", "Study of word origins and history"],
        ["`Biography` vs `Autobiography`", "Life story written by someone else", "Life story written by the person"],
        ["`Omnipotent` vs `Omniscient`", "All-powerful (`potent`)", "All-knowing (`sci` = know)"],
        ["`Honorary` vs `Sinecure`", "Unpaid post given as an honor", "Paid post requiring very little work"],
      ],
      colWidths: [28, 36, 36],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "One word for: 'A person who looks only at the bright side of things.'",
      options: ["Optimist", "Pessimist", "Fatalist", "Stoic"],
      ans: "A",
      sol: "An `optimist` expects positive outcomes and sees the bright side. A `pessimist` expects the worst; a `fatalist` blames destiny; a `stoic` endures hardship calmly without emotion.",
    },
    {
      level: "Easy",
      q: "One word for: 'Government run by people through elected leaders.'",
      options: ["Monarchy", "Autocracy", "Democracy", "Anarchy"],
      ans: "C",
      sol: "`Demo` (people) + `-cracy` (rule) = `democracy`. `Monarchy` is rule by a king/queen; `autocracy` is one absolute ruler; `anarchy` is zero government.",
    },
    {
      level: "Easy",
      q: "One word for: 'A person who loves and collects books.'",
      options: ["Bibliophobia", "Bibliophile", "Philately", "Polyglot"],
      ans: "B",
      sol: "`Biblio` (book) + `-phile` (lover) = `bibliophile`. `Bibliophobia` is the fear of books; `philately` is stamp collecting; `polyglot` speaks many languages.",
    },
    {
      level: "Easy",
      q: "One word for: 'A life story written by that person themselves.'",
      options: ["Biography", "Epitaph", "Calligraphy", "Autobiography"],
      ans: "D",
      sol: "`Auto` (self) + `bio` (life) + `graphy` (writing) = `autobiography`. A `biography` is written by someone else; an `epitaph` is engraved on a tomb.",
    },
    {
      level: "Easy",
      q: "One word for: 'Extreme fear of great heights.'",
      options: ["Acrophobia", "Hydrophobia", "Claustrophobia", "Xenophobia"],
      ans: "A",
      sol: "`Acro` means high (like *acrobat*), so `acrophobia` is the fear of heights. `Hydro` = water, `claustro` = closed spaces, `xeno` = strangers/foreigners.",
    },
    {
      level: "Easy",
      q: "One word for: 'The killing of a king or queen.'",
      options: ["Patricide", "Homicide", "Regicide", "Genocide"],
      ans: "C",
      sol: "`Reg` (royal/king, as in *regal*) + `-cide` (killing) = `regicide`. `Patricide` = father; `homicide` = human; `genocide` = an entire ethnic or national group.",
    },
    {
      level: "Easy",
      q: "One word for: 'A supposed cure for every disease or problem.'",
      options: ["Amnesty", "Panacea", "Posthumous", "Extempore"],
      ans: "B",
      sol: "`Pan` (all) gives `panacea` — a universal remedy for every illness or trouble. `Amnesty` is an official pardon; `posthumous` means after death.",
    },
    {
      level: "Medium",
      q: "One word for: 'One who leaves home country to settle abroad.'",
      options: ["Immigrant", "Refugee", "Citizen", "Emigrant"],
      ans: "D",
      sol: "Use the `E = Exit` trick: an `emigrant` exits their home country to settle abroad. An `immigrant` enters (`I = In`) a new country.",
    },
    {
      level: "Medium",
      q: "One word for: 'The scientific study of birds.'",
      options: ["Ornithology", "Entomology", "Archaeology", "Geology"],
      ans: "A",
      sol: "`Ornithology` is the study of birds. `Entomology` studies insects; `archaeology` studies ancient remains; `geology` studies Earth's rocks and structure.",
    },
    {
      level: "Medium",
      q: "Replace the marked phrase: 'During stress, the sleepy traveler acted like ==someone who walks around while fast asleep==.'",
      options: ["Introvert", "Altruist", "Somnambulist", "Novice"],
      ans: "C",
      sol: "Latin `somn` (sleep) + `ambul` (walk, as in *ambulance* or *amble*) = `somnambulist`.",
    },
    {
      level: "Medium",
      q: "Replace the marked phrase: 'The essay failed review because of ==presenting another author's ideas as one's own==.'",
      options: ["Etymology", "Plagiarism", "Cartography", "Megalomania"],
      ans: "B",
      sol: "`Plagiarism` is copying someone else's text, code, or ideas without credit. `Etymology` studies word origins; `cartography` makes maps.",
    },
    {
      level: "Medium",
      q: "Replace the marked phrase: 'My grandfather spent decades mastering ==the hobby of collecting and studying postage stamps==.'",
      options: ["Numismatics", "Calligraphy", "Ecology", "Philately"],
      ans: "D",
      sol: "`Philately` is stamp collecting and study. Do not confuse with `numismatics` (collecting coins and currency) or `calligraphy` (artistic handwriting).",
    },
    {
      level: "Medium",
      q: "Replace the marked phrase: 'After years of betrayal, the hermit turned into ==a person who hates or deeply distrusts mankind==.'",
      options: ["Philanthropist", "Misanthrope", "Optimist", "Polyglot"],
      ans: "B",
      sol: "`Mis` (hate) + `anthrop` (humans) = `misanthrope`. Its exact opposite is `philanthropist` (`phil` = love + `anthrop` = humans).",
    },
    {
      level: "Medium",
      q: "Replace the marked phrase: 'Even without notes, the captain gave ==a speech delivered on the spot without prior preparation==.'",
      options: ["Ephemeral", "Posthumous", "Eloquent", "Extempore"],
      ans: "D",
      sol: "`Extempore` means spoken spontaneously without advance notes or rehearsal. `Ephemeral` means short-lived; `posthumous` means occurring after death.",
    },
    {
      level: "Hard",
      q: "Replace the marked phrase: 'Historians warn that the city-state functioned as ==a government controlled by a very small powerful group==.'",
      options: ["Oligarchy", "Democracy", "Plutocracy", "Theocracy"],
      ans: "A",
      sol: "`Olig` (few) + `-archy` (rule) = `oligarchy`. `Plutocracy` specifies rule by the wealthy specifically; `theocracy` is rule by religious leaders.",
    },
    {
      level: "Hard",
      q: "Replace the marked phrase: 'Unlike a skeptic who denies faith, she calls herself ==one who believes God's existence cannot be known==.'",
      options: ["Theist", "Atheist", "Agnostic", "Iconoclast"],
      ans: "C",
      sol: "Distinguish carefully: a `theist` affirms God exists; an `atheist` denies God exists; an `agnostic` (`a-` = not + `gnos` = know) says God's existence cannot be known.",
    },
    {
      level: "Hard",
      q: "Replace the marked phrase: 'The clinic treated his ==strong, uncontrollable compulsion to steal items he did not even need==.'",
      options: ["Pyromania", "Kleptomania", "Agoraphobia", "Bibliophobia"],
      ans: "B",
      sol: "`Klepto` (steal) + `-mania` (compulsive urge) = `kleptomania`. `Pyromania` is the urge to start fires; `-phobia` endings denote fears, not urges.",
    },
    {
      level: "Hard",
      q: "Replace the marked phrase: 'Desert wildflowers are famous for being ==things lasting only for a very brief period of time==.'",
      options: ["Eternal", "Inevitable", "Omnipotent", "Ephemeral"],
      ans: "D",
      sol: "`Ephemeral` describes anything that vanishes very quickly (opposite of `eternal`). `Inevitable` means unavoidable; `omnipotent` means all-powerful.",
    },
    {
      level: "Hard",
      q: "Replace the marked phrase: 'Critics noted that the director held ==a paid office requiring very little actual work or care==.'",
      options: ["Sinecure", "Honorary", "Veteran", "Bureaucracy"],
      ans: "A",
      sol: "`Sinecure` literally means 'without care' — a salaried job with minimal duties. Compare with `honorary`, which is an *unpaid* title given as a mark of respect.",
    },
    {
      level: "Hard",
      q: "Replace the marked phrase: 'The bold essayist gained fame as ==a person who fiercely attacks cherished traditions or beliefs==.'",
      options: ["Stoic", "Altruist", "Iconoclast", "Fatalist"],
      ans: "C",
      sol: "`Iconoclast` literally means 'image-breaker' — someone who challenges established norms and beliefs. A `stoic` suppresses complaint; an `altruist` serves others selflessly.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.0,
      headers: ["Suffix / Root", "Locks Meaning To", "Fast Recall Examples"],
      rows: [
        ["`-phobia` / `-phile` / `-mania`", "Fear / Love / Obsession", "claustrophobia, bibliophile, kleptomania"],
        ["`-cide`", "Killing (reg/patri/matri/fratri/geno)", "regicide (king), fratricide (brother)"],
        ["`-cracy` / `-archy`", "Rule (demo/auto/olig/pluto/theo/an-)", "oligarchy (few), plutocracy (wealthy), anarchy (none)"],
        ["`-logy` / `-graphy`", "Study / Writing or map", "ornithology (birds), entomology (insects), cartography (maps)"],
        ["`-ist` / `omni-`", "Person / All", "altruist, agnostic, omnipotent (power), omniscient (know)"],
      ],
      colWidths: [27, 34, 39],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "60-Second Pre-Test Check",
      items: [
        "Filter options by suffix first (`-phobia` fear, `-mania` urge, `-phile` love, `-cide` kill, `-logy` study, `-cracy`/`-archy` rule).",
        "Double-check classic traps: `E` = Exit (`emigrant`) vs `I` = In (`immigrant`); `eNtomology` = iNsects; `agnostic` = unknowable.",
        "Compare `honorary` (unpaid honor) vs `sinecure` (paid, little work), and `omnipotent` (power) vs `omniscient` (knowledge).",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 14: VA_14_Idioms_and_Phrases.pdf (20 MCQs)
// ===========================================================================

const VA_14 = {
  filename: "VA_14_Idioms_and_Phrases.pdf",
  moduleTag: "MODULE 14",
  folderLabel: "14. Idioms & Phrases",
  title: "Idioms and Phrases",
  subtitle: "Beat the literal-meaning trap by grouping idioms into vivid themes and mastering confusable phrasal verb particles.",
  keyOutcomes: [
    "Avoid the #1 exam trap: picking an option that repeats a literal word from the idiom itself.",
    "Learn 35+ high-yield idioms organized into 5 picture themes: Body, Animals, Colors, Weather/Nature, and Money/Work/Time.",
    "Tell confusable phrasal verbs apart cleanly (`give up/in/away`, `call off/on/for`, `put off/out/up with`, `look into/after`).",
    "Use sentence context to infer an unseen idiom's figurative mood (+ or -) immediately.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "An idiom is a frozen picture phrase: its true meaning NEVER equals the sum of its dictionary words.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "If someone says *'break a leg!'* before a stage show, they definitely do NOT want a hospital visit — they mean **good luck!** That gap is called ==literal vs figurative meaning==. Exam setters design distractors around the **literal trap** (e.g., showing 'injured leg' or 'rainy animals'). Your safest instinct is: **cross out the literal option first**, then visualize the mini-story behind the phrase.",
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Golden Rule for Unseen Idioms",
      text: "Ask: *'What real-life scene does this image resemble?'* A **white elephant** sounds precious, yet feeding a sacred white elephant bankrupts its owner -> **costly, useless possession**! Every idiom hides a crisp picture.",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 70,
      title: "4-Step Idiom & Phrasal Verb Guessing Pipeline",
      note: "When an idiom appears inside a sentence, trust the sentence tone and outcome just as much as the image itself.",
      steps: [
        { tag: "STEP 1", title: "Kill Literal Trap", sub: "Drop word-for-word options", highlight: true },
        { tag: "STEP 2", title: "Picture the Scene", sub: "What action/mood shows?" },
        { tag: "STEP 3", title: "Check Context Clue", sub: "Sentence outcome: + or -?" },
        { tag: "STEP 4", title: "Verify Particle", sub: "For verbs: off/in/up/away" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Quick particle meanings in phrasal verbs plus literal-vs-figurative contrast cards.",
      fullWidth: true,
    },
    {
      type: "grammar",
      fullWidth: true,
      items: [
        {
          wrong: "Literal trap: 'Rohan got ==cold feet== before the debate' -> His toes froze in the hall.",
          right: "Figurative meaning: 'Rohan got ==cold feet==' -> He suddenly lost confidence and felt nervous.",
          why: "Idioms NEVER mean the physical body/animal/color state in normal exam prose. Always translate the emotion.",
        },
        {
          wrong: "Particle swap: 'Heavy rain forced organizers to ==call on== the match.'",
          right: "Correct particle: 'Heavy rain forced organizers to ==call off== the match.'",
          why: "`Off` signals stopping/canceling (`call off` = cancel). `Call on` means visiting or inviting someone to speak.",
        },
        {
          wrong: "Particle swap: 'After debating for an hour, she finally ==gave up== to our plan.'",
          right: "Correct particle: 'After debating for an hour, she finally ==gave in== to our plan.'",
          why: "`Give up` = quit an effort/habit (followed by nothing or `-ing`). `Give in` = surrender or yield *to* pressure/someone.",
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
      subtitle: "Themed idiom vault (Body, Animals, Colors, Weather/Nature, Money/Work/Time) plus high-yield phrasal verb differences.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 5.95,
      headers: ["Theme", "Idiom", "Plain Meaning", "Usage Sentence"],
      rows: [
        ["Body Parts", "break a leg", "Good luck (esp. before a show)", "Break a leg at your violin recital tonight!"],
        ["Body Parts", "cold feet", "Sudden fear or loss of nerve", "She got cold feet right before signing the lease."],
        ["Body Parts", "hit the nail on the head", "Identify the exact truth/cause", "Your summary hit the nail on the head."],
        ["Body Parts", "turn a blind eye", "Deliberately ignore a known wrong", "Do not turn a blind eye to safety shortcuts."],
        ["Body Parts", "bite the bullet", "Face a tough task bravely", "He bit the bullet and apologized first."],
        ["Body Parts", "pull someone's leg", "Tease or joke playfully", "Relax, I was only pulling your leg!"],
        ["Body Parts", "cost an arm and a leg", "Be extremely expensive", "Replacing that camera lens cost an arm and a leg."],
        ["Animals", "let the cat out of the bag", "Reveal a secret accidentally", "Maya let the cat out of the bag about the party."],
        ["Animals", "hold your horses", "Wait patiently; slow down", "Hold your horses until all scores arrive."],
        ["Animals", "elephant in the room", "Obvious problem nobody mentions", "The budget gap was the elephant in the room."],
        ["Animals", "a wild goose chase", "Hopeless search for something missing", "Tracing that rumor became a wild goose chase."],
        ["Animals", "kill two birds with one stone", "Solve two tasks with one action", "Cycling kills two birds: travel and fitness."],
        ["Animals", "dark horse", "Surprise winner with hidden ability", "The quiet rookie proved a dark horse in finals."],
        ["Animals", "crocodile tears", "Fake, insincere sorrow", "Everyone ignored his crocodile tears."],
        ["Colors", "once in a blue moon", "Very rarely", "He visits the countryside once in a blue moon."],
        ["Colors", "green with envy", "Very jealous", "She was green with envy at his new guitar."],
        ["Colors", "caught red-handed", "Caught while doing something wrong", "He was caught red-handed peeking at notes."],
        ["Colors", "white elephant", "Costly thing with little use", "The empty stadium became a white elephant."],
        ["Colors", "in the red", "Losing money; in debt", "High fuel costs pushed the airline into the red."],
        ["Colors", "black sheep", "Odd or disgraced family/group member", "He joked about being the family's black sheep."],
        ["Colors", "red tape", "Excessive official paperwork/rules", "Permit delays were caused by endless red tape."],
        ["Weather / Nature", "break the ice", "Ease awkward silence at first meeting", "A funny quiz broke the ice at orientation."],
        ["Weather / Nature", "under the weather", "Feeling slightly sick or unwell", "I stayed home feeling under the weather."],
        ["Weather / Nature", "calm before the storm", "Quiet pause before trouble/busy rush", "Noon felt like the calm before the storm."],
        ["Weather / Nature", "beat around the bush", "Avoid the main point politely/slowly", "Stop beating around the bush and tell us."],
        ["Weather / Nature", "barking up the wrong tree", "Blaming or chasing the wrong cause", "Blaming IT? You are barking up the wrong tree."],
        ["Weather / Nature", "a drop in the ocean", "Tiny amount too small to matter", "One Rs. 10 coin was a drop in the ocean."],
        ["Weather / Nature", "weather the storm", "Survive a very hard period safely", "Local shops weathered the economic storm."],
        ["Money / Work / Time", "burn the midnight oil", "Study or work very late at night", "Students burned the midnight oil before finals."],
        ["Money / Work / Time", "cut corners", "Take cheap shortcuts, lowering quality", "Builders never cut corners on steel beams."],
        ["Money / Work / Time", "call it a day", "Stop working for the rest of the day", "We finished ten charts — let us call it a day."],
        ["Money / Work / Time", "back to the drawing board", "Start planning again after failure", "The prototype leaked; back to the drawing board."],
        ["Money / Work / Time", "in the nick of time", "Just before it is too late", "The ambulance arrived in the nick of time."],
        ["Money / Work / Time", "make ends meet", "Earn just enough to pay basic bills", "Two part-time jobs helped them make ends meet."],
        ["Money / Work / Time", "go the extra mile", "Put in extra effort beyond duty", "Our nurse always goes the extra mile for patients."],
      ],
      colWidths: [15.5, 22, 27.5, 35],
    },
    {
      type: "heading",
      text: "High-Yield Phrasal Verb Differences (Same Verb, Different Particle!)",
      red: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.4,
      headers: ["Root Verb", "Phrasal Verb 1", "Phrasal Verb 2", "Phrasal Verb 3 / 4"],
      rows: [
        ["`GIVE`", "`give up` = quit trying / stop habit", "`give in` = surrender / yield (to)", "`give away` = donate / reveal secret | `give off` = emit smell/heat"],
        ["`CALL`", "`call off` = cancel an event", "`call on` = visit / invite to speak", "`call for` = demand / require | `call up` = telephone"],
        ["`PUT`", "`put off` = postpone to later", "`put out` = extinguish fire/light", "`put up with` = tolerate patiently | `put down` = criticize"],
        ["`LOOK`", "`look into` = investigate closely", "`look after` = take care of", "`look up` = search info | `look down on` = treat as inferior"],
        ["`TURN`", "`turn down` = reject / lower volume", "`turn up` = arrive / appear", "`turn out` = end up / prove to be"],
        ["`BREAK`", "`break down` = stop working / cry", "`break into` = enter illegally", "`break out` = start suddenly (fire, war, rash)"],
      ],
      colWidths: [10, 27, 26, 37],
    },
    {
      type: "heading",
      text: "Bonus Phrasal Verb Families (TAKE, GET, RUN, COME)",
      red: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.45,
      headers: ["Root Verb", "Phrasal Verb 1", "Phrasal Verb 2", "Phrasal Verb 3"],
      rows: [
        ["`TAKE`", "`take off` = leave ground / become popular", "`take up` = start a hobby / occupy space", "`take over` = assume control / responsibility"],
        ["`GET`", "`get over` = recover from illness / setback", "`get along` = have a friendly relationship", "`get by` = manage with limited money/resources"],
        ["`RUN`", "`run out of` = finish entire supply", "`run into` = meet unexpectedly / hit problem", "`run through` = rehearse or review quickly"],
        ["`COME`", "`come across` = find by chance", "`come up with` = invent an idea or plan", "`come round` = regain consciousness / agree later"],
      ],
      colWidths: [10, 31, 30, 29],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples covering literal traps, vivid picture cues, sentence clues, and phrasal verb particles.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Eliminating the Literal Animal Trap",
          level: "Easy",
          q: "Meaning of 'let the cat out of the bag': (Options: release a trapped pet, reveal a secret unintentionally, buy a kitten, escape danger)",
          steps: [
            "Step 1: Kill literal choices immediately -> 'release a trapped pet' and 'buy a kitten' repeat *cat* literally.",
            "Step 2: Visualize opening a bag unexpectedly so everyone sees what was hidden inside.",
            "Step 3: Hidden thing exposed = revealing a secret unintentionally.",
          ],
          ans: "reveal a secret unintentionally",
        },
        {
          title: "Color Idiom Picture",
          level: "Easy",
          q: "Meaning of 'once in a blue moon': (Options: every full moon night, very rarely, during winter storms, exactly once a year)",
          steps: [
            "Step 1: Drop literal astronomy wording ('every full moon night').",
            "Step 2: A true second full moon in one calendar month is rare -> 'very rarely'.",
          ],
          ans: "very rarely",
        },
        {
          title: "Context-Guided Idiom",
          level: "Medium",
          q: "In 'Cutting safety checks to save money meant they were ==cutting corners==', what does it mean? (Options: turning left fast, lowering quality via cheap shortcuts, measuring paper edges, fixing broken desks)",
          steps: [
            "Step 1: Drop literal geometric/carpentry options ('turning left fast', 'measuring paper edges').",
            "Step 2: Read the clue: 'cutting safety checks to save money' (-).",
            "Step 3: Taking cheap/risky shortcuts that reduce quality matches cleanly.",
          ],
          ans: "lowering quality via cheap shortcuts",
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
          title: "Phrasal Verb: `give` Family",
          level: "Medium",
          q: "Fill the blank: 'The leaky battery began to ____ a sharp chemical smell.' (Options: give up, give in, give away, give off)",
          steps: [
            "Step 1: Recall each particle: `up` = quit, `in` = surrender, `away` = donate/reveal, `off` = emit outward.",
            "Step 2: A chemical smell radiating out of a battery -> `give off`.",
          ],
          ans: "give off",
        },
        {
          title: "Idiomatic Expense Metaphor",
          level: "Hard",
          q: "Meaning of 'white elephant': (Options: rare lucky treasure, expensive yet burdensome/useless possession, honest mistake, sudden victory)",
          steps: [
            "Step 1: Recall the old royal picture: a rare white elephant could not be worked or sold, yet cost a fortune to feed.",
            "Step 2: Therefore, it signals an expensive burden offering little practical value.",
          ],
          ans: "expensive yet burdensome/useless possession",
        },
        {
          title: "Phrasal Verb: `put` + `look` Nuance",
          level: "Hard",
          q: "Choose the sentence using phrasal verbs CORRECTLY: (A) The fire brigade put off the blaze. (B) Police promised to look into the theft.",
          steps: [
            "Step 1: Check (A): `put off` means postpone — you cannot postpone a fire! Extinguishing a fire requires `put out`.",
            "Step 2: Check (B): `look into` means investigate closely -> perfectly matches 'the theft'.",
          ],
          ans: "(B) Police promised to look into the theft.",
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
      subtitle: "Fast particle codes and literal-trap alerts for solving idiom and phrasal-verb MCQs in seconds.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Ban literal echoes:** If an option repeats a word like *cat, bush, ice, corner, leg*, check first if it is a decoy!",
        "**Particle cheat code:** `off` = cancel/delay/emit (`call off, put off, give off`); `out` = extinguish/finish/result (`put out, turn out`); `into` = examine (`look into`).",
        "**Learn by color mood:** *blue* = sad/rare; *red* = debt/guilt/bureaucracy; *green* = envy/beginner; *white* = costly useless/harmless.",
        "**Anchor in one personal sentence:** Replace textbook sentences with one featuring your own friends or hobbies.",
        "**Read the verb after an idiom:** `was left in the red` -> finance context; `weathered` -> tough obstacle.",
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
        "**Picking the word-for-word translation:** `under the weather` has nothing to do with rainclouds; it means feeling unwell.",
        "**Assuming `green` is always positive:** `green with envy` = jealous (-), NOT fresh/eco-friendly!",
        "**Swapping `put off` and `put out`:** `put off` = postpone a meeting; `put out` = extinguish a fire.",
        "**Swapping `break down` and `break out`:** A car *breaks down* (stops working); a fire or epidemic *breaks out* (starts suddenly).",
        "**Using `give up` with `to someone`:** Say `give up` smoking, but `give in` *to* pressure!",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.0,
      headers: ["Confusable Phrase / Particle", "Exact Meaning 1", "Exact Meaning 2"],
      rows: [
        ["`put off` vs `put out`", "`put off` = postpone / delay", "`put out` = extinguish fire or light"],
        ["`give up` vs `give in`", "`give up` = quit trying / stop habit", "`give in` = yield / surrender to"],
        ["`call off` vs `call for`", "`call off` = cancel completely", "`call for` = demand or require"],
        ["`turn down` vs `turn up`", "`turn down` = reject / lower sound", "`turn up` = arrive / appear"],
        ["`look after` vs `look into`", "`look after` = care for / protect", "`look into` = investigate closely"],
        ["`break down` vs `break out`", "`break down` = fail / collapse", "`break out` = start suddenly"],
      ],
      colWidths: [28, 36, 36],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "What does the idiom **'break the ice'** mean?",
      options: [
        "Ease awkwardness at the start of a meeting",
        "Smash frozen water outdoors",
        "End a close friendship suddenly",
        "Cancel a winter picnic",
      ],
      ans: "A",
      sol: "`Break the ice` is a figurative phrase for starting relaxed conversation to remove initial stiffness or awkwardness. The other options echo *ice* literally or express unrelated negativity.",
    },
    {
      level: "Easy",
      q: "What does the idiom **'once in a blue moon'** mean?",
      options: ["Every single week", "Very rarely", "Only in daylight", "Never in history"],
      ans: "B",
      sol: "It means something happens very infrequently (`very rarely`). It does NOT mean never or weekly.",
    },
    {
      level: "Easy",
      q: "What does the idiom **'under the weather'** mean?",
      options: [
        "Caught outdoors during heavy rain",
        "Checking daily forecasts",
        "Feeling slightly unwell or sick",
        "Traveling by sea",
      ],
      ans: "C",
      sol: "Avoid the literal rain trap! `Under the weather` means feeling slightly ill, tired, or out of sorts.",
    },
    {
      level: "Easy",
      q: "What does the idiom **'hit the nail on the head'** mean?",
      options: [
        "Finish carpentry work quickly",
        "Get hurt while repairing a chair",
        "Ignore a delicate issue",
        "Describe the exact cause or truth",
      ],
      ans: "D",
      sol: "Just like a carpenter striking squarely without missing, `hit the nail on the head` means identifying the exact truth or problem.",
    },
    {
      level: "Easy",
      q: "What does the idiom **'burn the midnight oil'** mean?",
      options: [
        "Work or study very late at night",
        "Waste electricity carelessly",
        "Cook dinner outdoors",
        "Wake up before sunrise",
      ],
      ans: "A",
      sol: "Before electric bulbs, late-night students burned lamp oil. Today it means studying or working late into the night.",
    },
    {
      level: "Easy",
      q: "Choose the right phrasal verb: 'Because of the cyclone alert, the harbor authority decided to ____ the ferry trip.'",
      options: ["call on", "call up", "call off", "call in"],
      ans: "C",
      sol: "`Call off` means cancel an event or trip. `Call on` = visit / invite to speak; `call up` = telephone; `call in` = summon someone for assistance.",
    },
    {
      level: "Easy",
      q: "What does the idiom **'pull someone's leg'** mean?",
      options: [
        "Trip someone while running",
        "Tease or joke with someone playfully",
        "Demand an urgent favor",
        "Praise someone publicly",
      ],
      ans: "B",
      sol: "`Pull someone's leg` means kidding or teasing them playfully in a lighthearted way, not physically grabbing or tripping them.",
    },
    {
      level: "Medium",
      q: "What does the idiom **'bite the bullet'** mean?",
      options: [
        "Argue loudly with neighbors",
        "Escape from responsibility",
        "Face a painful or tough duty bravely",
        "Spend savings impulsively",
      ],
      ans: "C",
      sol: "`Bite the bullet` means forcing yourself to face an unpleasant, difficult, or unavoidable task with courage.",
    },
    {
      level: "Medium",
      q: "What does the idiom **'caught red-handed'** mean?",
      options: [
        "Praised for hard labor",
        "Caught right in the act of wrongdoing",
        "Wearing bright gloves",
        "Blamed without any proof",
      ],
      ans: "B",
      sol: "`Caught red-handed` means caught directly while committing a mistake, theft, or misdeed.",
    },
    {
      level: "Medium",
      q: "What does the idiom **'beat around the bush'** mean?",
      options: [
        "Avoid stating the main point directly",
        "Search carefully in a forest",
        "Speak with extreme honesty",
        "Finish a project ahead of schedule",
      ],
      ans: "A",
      sol: "It means stalling or talking indirectly instead of coming straight to the point (opposite of speaking bluntly).",
    },
    {
      level: "Medium",
      q: "Choose the right phrasal verb: 'Never ____ a healthy habit just because the first week feels hard.'",
      options: ["give in", "give off", "give away", "give up"],
      ans: "D",
      sol: "`Give up` means quit or abandon an effort/habit. `Give in` = yield to pressure; `give off` = emit; `give away` = donate or disclose a secret.",
    },
    {
      level: "Medium",
      q: "What does the idiom **'elephant in the room'** mean?",
      options: [
        "A tiny minor typo",
        "An unexpected pleasant guest",
        "A lavish piece of furniture",
        "An obvious big issue everyone avoids discussing",
      ],
      ans: "D",
      sol: "Imagine ignoring something huge standing right beside you: `elephant in the room` is a major, obvious problem nobody wants to talk about.",
    },
    {
      level: "Medium",
      q: "Choose the right phrasal verb: 'The volunteers worked all night to ____ the forest fire before dawn.'",
      options: ["put off", "put up", "put on", "put out"],
      ans: "D",
      sol: "`Put out` means extinguish a fire, candle, or cigarette. Do not confuse it with `put off`, which means postpone.",
    },
    {
      level: "Medium",
      q: "What does the idiom **'in the red'** mean in a company report?",
      options: [
        "Losing money or operating in debt",
        "Earning record profits",
        "Closing for annual holidays",
        "Launching a new branch",
      ],
      ans: "A",
      sol: "Accountants traditionally wrote losses in red ink: `in the red` means losing money or owing more than you earn (`in the black` = profitable).",
    },
    {
      level: "Hard",
      q: "What does the idiom **'barking up the wrong tree'** mean?",
      options: [
        "Training a pet dog outdoors",
        "Blaming the wrong person or chasing the wrong solution",
        "Climbing safely without ropes",
        "Working quietly with high focus",
      ],
      ans: "B",
      sol: "Like a hound barking under an empty tree while the prey moved elsewhere, this idiom means pursuing a mistaken lead or blaming the wrong cause.",
    },
    {
      level: "Hard",
      q: "Choose the right phrasal verb: 'The committee promised to ____ the sudden drop in warehouse stock.'",
      options: ["look after", "look out", "look into", "look up"],
      ans: "C",
      sol: "`Look into` means examine or investigate a problem carefully. `Look after` = care for; `look out` = beware; `look up` = search for a fact in a list.",
    },
    {
      level: "Hard",
      q: "What does the idiom **'white elephant'** describe?",
      options: [
        "A priceless royal heirloom bringing joy",
        "A tiny affordable daily gadget",
        "A harmless white lie",
        "A costly possession that is hard to maintain and nearly useless",
      ],
      ans: "D",
      sol: "A `white elephant` is expensive to keep up yet provides little practical return (e.g., an empty mega-hall with huge electricity bills).",
    },
    {
      level: "Hard",
      q: "What does the idiom **'red tape'** refer to in: 'Small startups slowed down due to heavy red tape'?",
      options: [
        "Excessive official rules and slow paperwork",
        "Fast-track digital approvals",
        "Protective ribbon around packages",
        "Sudden rise in rent costs",
      ],
      ans: "A",
      sol: "`Red tape` refers to overly rigid bureaucratic procedures and endless paperwork that delay action.",
    },
    {
      level: "Hard",
      q: "Choose the right phrasal verb: 'Despite strong rumors, the new software update ____ to be completely reliable.'",
      options: ["turned down", "turned out", "turned off", "turned away"],
      ans: "B",
      sol: "`Turn out` means prove to be or end up a certain way (`turned out to be reliable`). `Turn down` = reject; `turn off` = switch off; `turn away` = refuse entry.",
    },
    {
      level: "Hard",
      q: "What does the idiom **'crocodile tears'** mean?",
      options: [
        "Tears of sudden joy after victory",
        "Deep hidden grief felt alone",
        "Insincere or fake displays of sorrow",
        "Pain caused by chilly winds",
      ],
      ans: "C",
      sol: "Old folklore claimed crocodiles wept while devouring prey. Thus, `crocodile tears` means pretended, insincere sorrow.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.0,
      headers: ["Category / Verb", "Fast Memory Anchors"],
      rows: [
        ["Color Moods", "blue moon = rare | red-handed = caught | in the red = debt | red tape = bureaucracy | green = envy | white elephant = costly burden"],
        ["Animal Pictures", "cat out of bag = secret leaked | elephant in room = ignored big issue | dark horse = surprise winner | crocodile tears = fake grief"],
        ["`GIVE` / `CALL`", "give up (quit) / in (yield) / away (donate/leak) / off (emit)  |  call off (cancel) / on (visit) / for (require) / up (phone)"],
        ["`PUT` / `LOOK`", "put off (delay) / out (extinguish) / up with (tolerate)  |  look into (investigate) / after (care for) / down on (scorn)"],
        ["`TURN` / `BREAK`", "turn down (reject) / up (arrive) / out (prove to be)  |  break down (stop working) / into (force entry) / out (start suddenly)"],
      ],
      colWidths: [22, 78],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "60-Second Pre-Test Check",
      items: [
        "Cross out any option that translates the idiom word-for-word (animals, colors, weather, body parts).",
        "Decode phrasal verb particles fast: `off` = cancel/delay/emit, `out` = extinguish/result, `into` = examine closely.",
        "Test idiom mood (`+` / `-`) against the rest of the sentence whenever the phrase appears in context.",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 15: VA_15_Vocabulary_and_Word_Roots.pdf (20 MCQs)
// ===========================================================================

const VA_15 = {
  filename: "VA_15_Vocabulary_and_Word_Roots.pdf",
  moduleTag: "MODULE 15",
  folderLabel: "15. Vocab & Roots",
  title: "Vocabulary and Word Roots",
  subtitle: "Crack unfamiliar words like a puzzle by combining Prefix + Root + Suffix across 32 high-leverage Greek and Latin roots.",
  keyOutcomes: [
    "Dissect any long English word into its 3 structural parts: Prefix (direction/negation) + Root (core idea) + Suffix (word class).",
    "Use negation prefixes (`un-`, `in-`, `im-`, `il-`, `ir-`, `dis-`, `a-`, `mal-`) and the assimilation rule accurately.",
    "Recognize 32 high-leverage Greek and Latin roots (`bene/mal`, `cred`, `dict`, `scrib`, `spect`, `port`, `chrono`, `morph`, `phon`, and more).",
    "Spot notorious false-friend prefixes (`invaluable`, `inflammable`, `disinterested`) that trap careless readers.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Learn 1 root instead of memorizing 15 isolated words -- each root unlocks an entire family of cousins.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "Most long English words are built from **three Lego layers**: a **Prefix** (glued to the front to negate or steer direction), a **Root** (the core heart carrying the main meaning), and a **Suffix** (glued to the end to decide whether the word is a Noun, Verb, Adjective, or Adverb). Once you know `cred` = *believe*, you unlock `credible`, `incredible`, `credulous`, `credit`, and `discredit` ==in one shot==!",
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Dissecting One Word Live: `INCREDIBLE`",
      text: "**`in-`** (NOT) + **`cred`** (believe) + **`-ible`** (able to be) -> literally **'not able to be believed'** = extraordinary / unbelievable! Same root: `un-` + `predict` + `-able` = impossible to say beforehand.",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 70,
      title: "Anatomy of a Word: Prefix + Root + Suffix",
      note: "Example shown: `dis-` (apart/not) + `rupt` (break) + `-ion` (noun act) = `disruption` (a breaking apart / interruption).",
      steps: [
        { tag: "PREFIX", title: "Direction / Negation", sub: "un-, in-, dis-, re-, trans-" },
        { tag: "ROOT (CORE)", title: "Main Meaning Heart", sub: "cred, dict, rupt, port, bio", highlight: true },
        { tag: "SUFFIX", title: "Part of Speech Tag", sub: "-tion (N), -able (Adj), -ly (Adv)" },
        { tag: "DECODED", title: "Combine Plainly", sub: "Rebuild definition in English" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Negation prefixes, sound-smoothing assimilation (`in-` -> `im-/il-/ir-`), and suffix POS tags.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.45,
      headers: ["Negation / Flip Prefix", "Meaning", "Examples"],
      rows: [
        ["`un-` / `non-`", "not, reverse of", "unfair, unlock, non-stop"],
        ["`in-`", "not (base form)", "inactive, invisible, credible -> incredible"],
        ["`im-` (before b/m/p)", "not (`in-` smoothed)", "imbalance, immature, impossible"],
        ["`il-` (before l)", "not (`in-` smoothed)", "illegal, illegible, illogical"],
        ["`ir-` (before r)", "not (`in-` smoothed)", "irregular, irrelevant, irresistible"],
        ["`dis-`", "not, apart, opposite", "disagree, disrupt, disconnect"],
        ["`a-` / `an-`", "without, lacking", "amorphous, apathy, anarchy"],
        ["`mal-` / `mis-`", "bad, evil / wrongly", "malfunction, malicious / misread"],
      ],
      colWidths: [31, 29, 40],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Suffix -> Part-of-Speech Quick Map",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.45,
      headers: ["Suffixes", "Class Locked", "Sample Words"],
      rows: [
        ["`-tion, -sion, -ment, -ity, -ness`", "Noun", "traction, eruption, brevity"],
        ["`-er, -or, -ist, -ant`", "Person (Noun)", "spectator, advocate, linguist"],
        ["`-ize, -ate, -ify, -en`", "Verb", "magnify, emit, educate"],
        ["`-able, -ible, -ous, -ive, -al`", "Adjective", "audible, credible, lucid"],
        ["`-ly` (most cases)", "Adverb", "chronologically, vividly"],
      ],
      colWidths: [39, 24, 37],
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "Why `in-` Turns Into `im-/il-/ir-`",
      text: "Try saying *in-possible* or *in-legal* fast! Your tongue naturally smooths it to **im-possible**, **il-legal**, and **ir-regular**. Knowing this keeps you from missing hidden `in-` negatives.",
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "32 high-leverage Greek and Latin roots grouped into clean meaning clusters with family words.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 5.95,
      headers: ["Root", "Origin", "Core Meaning", "Word Family Examples", "Root", "Origin", "Core Meaning", "Word Family Examples"],
      rows: [
        ["`bene`", "Latin", "good, well", "benefit, benevolent, benign", "`mal`", "Latin", "bad, evil", "malicious, malfunction, malady"],
        ["`cred`", "Latin", "believe, trust", "credible, credulous, creed", "`dict`", "Latin", "say, speak", "dictate, predict, verdict, contradict"],
        ["`scrib/script`", "Latin", "write", "describe, manuscript, postscript", "`spect`", "Latin", "look, see", "inspect, spectator, circumspect"],
        ["`port`", "Latin", "carry", "portable, export, transport", "`chrono`", "Greek", "time", "chronological, chronic, synchronize"],
        ["`morph`", "Greek", "form, shape", "amorphous, metamorphosis", "`phon`", "Greek", "sound, voice", "euphony, cacophony, symphony"],
        ["`phil`", "Greek", "love", "philanthropy, bibliophile", "`bio`", "Greek", "life", "biology, biography, antibiotic"],
        ["`geo`", "Greek", "earth", "geography, geology, geothermal", "`pan`", "Greek", "all, every", "panacea, panorama, pandemic"],
        ["`omni`", "Latin", "all, every", "omnipotent, omnipresent, omnivore", "`equi`", "Latin", "equal", "equivalent, equanimity, equilibrium"],
        ["`magn`", "Latin", "great, large", "magnify, magnanimous, magnitude", "`micro`", "Greek", "small", "microscope, microbe, microcosm"],
        ["`vert/vers`", "Latin", "turn", "convert, introvert, versatile", "`duc/duct`", "Latin", "lead", "conduct, abduct, deduct, educate"],
        ["`rupt`", "Latin", "break, burst", "disrupt, erupt, bankrupt, interrupt", "`voc/vok`", "Latin", "voice, call", "vocal, advocate, evoke, provoke"],
        ["`aud`", "Latin", "hear", "audible, audience, auditorium", "`tract`", "Latin", "pull, draw", "attract, extract, intractable, retract"],
        ["`mit/miss`", "Latin", "send", "transmit, emit, intermittent", "`luc/lum`", "Latin", "light, clear", "lucid, translucent, illuminate"],
        ["`path`", "Greek", "feeling, pain", "empathy, sympathy, apathy", "`greg`", "Latin", "flock, group", "gregarious, congregate, segregate"],
        ["`brev`", "Latin", "short", "brevity, abbreviate, brief", "`viv/vit`", "Latin", "life, live", "vivid, revive, survive, vital"],
        ["`log`", "Greek", "word, study", "dialogue, monologue, prologue", "`fract/frag`", "Latin", "break", "fracture, fragile, fragment, fraction"],
      ],
      colWidths: [10, 6, 11, 23, 10, 6, 11, 23],
    },
    {
      type: "heading",
      text: "False-Friend Prefix Traps (Do NOT Mis-Decode These!)",
      red: true,
    },
    {
      type: "grammar",
      fullWidth: true,
      items: [
        {
          wrong: "`invaluable` = `in-` (not) + valuable = worthless / cheap.",
          right: "`invaluable` = beyond measure / priceless (far TOO valuable to price!).",
          why: "One of English's top traps! Use `valueless` or `worthless` for 'zero value'; `invaluable` means extremely precious.",
        },
        {
          wrong: "`inflammable` = `in-` (not) + flammable = fireproof / safe from fire.",
          right: "`inflammable` = easily catches fire (from Latin *inflammare* = to set on fire!).",
          why: "Here `in-` means 'into/cause to' (like *ignite*), NOT 'not'. Fireproof fabric is called `non-flammable`!",
        },
        {
          wrong: "`disinterested` = `dis-` (not) + interested = bored / not caring.",
          right: "`disinterested` = fair, impartial, unbiased (no personal stake to gain).",
          why: "A good judge MUST be `disinterested` (unbiased). Someone who feels bored is `uninterested`.",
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
      subtitle: "Six real word-dissection walkthroughs from basic root ID to hard multi-part decoding.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Decode a Time Word",
          level: "Easy",
          q: "Using roots, what does `CHRONOLOGICAL` mean? (Options: arranged by cost, arranged in time order, spoken loudly, broken apart)",
          steps: [
            "Step 1: Split the word -> `chrono` + `log` + `-ical`.",
            "Step 2: Recall `chrono` = time (like *chronicle*, *synchronize*); `log` = order/study; `-ical` = adjective.",
            "Step 3: Combine -> arranged in the exact order of time.",
          ],
          ans: "arranged in time order",
        },
        {
          title: "Sound-Prefix Contrast (`eu` vs `cac`)",
          level: "Easy",
          q: "Using roots, what does `CACOPHONY` mean? (Options: sweet harmony, harsh jarring noise, tiny echo, silent pause)",
          steps: [
            "Step 1: Split -> `caco` (bad/harsh) + `phon` (sound) + `-y` (noun).",
            "Step 2: Compare cousin `euphony` (`eu` good + `phon` sound = pleasant sound).",
            "Step 3: Harsh, clashing sounds = harsh jarring noise.",
          ],
          ans: "harsh jarring noise",
        },
        {
          title: "Negation + Shape Root",
          level: "Medium",
          q: "Using roots, what does `AMORPHOUS` mean? (Options: having no clear shape, brightly colored, full of joy, deeply ancient)",
          steps: [
            "Step 1: Split -> `a-` (without) + `morph` (form/shape) + `-ous` (adjective).",
            "Step 2: Combine directly -> without a fixed or clear shape (like a cloud or liquid gel).",
          ],
          ans: "having no clear shape",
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
          title: "Prefix `inter-` + Root `mit`",
          level: "Medium",
          q: "Using roots, what does `INTERMITTENT` mean? (Options: stopping and starting at intervals, lasting forever, invisible, rushing downward)",
          steps: [
            "Step 1: Split -> `inter-` (between) + `mit` (send) + `-ent` (adjective).",
            "Step 2: Picture pauses sent *between* bursts (like intermittent rain showers).",
            "Step 3: Meaning -> occurring at intervals; stopping and starting.",
          ],
          ans: "stopping and starting at intervals",
        },
        {
          title: "Great-Minded Root Pair",
          level: "Hard",
          q: "Using roots, what does `MAGNANIMOUS` mean? (Options: tiny and weak, generous and forgiving in spirit, fiercely greedy, overly talkative)",
          steps: [
            "Step 1: Split -> `magn` (great/large) + `anim` (mind/spirit, like *animate*) + `-ous` (adj).",
            "Step 2: Literally 'big-spirited' — refusing to hold small grudges.",
            "Step 3: Matches 'generous and forgiving in spirit'.",
          ],
          ans: "generous and forgiving in spirit",
        },
        {
          title: "Hidden `in-` + Pull Root",
          level: "Hard",
          q: "Using roots, what does `INTRACTABLE` mean? (Options: easily drawn forward, hard to pull or control, completely silent, short-lived)",
          steps: [
            "Step 1: Split -> `in-` (NOT) + `tract` (pull/draw, like *tractor*, *attract*) + `-able` (able to be).",
            "Step 2: Literally 'not able to be pulled/handled' -> stubborn, hard to manage or control.",
          ],
          ans: "hard to pull or control",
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
      subtitle: "Root-family clustering and false-friend guards so you decode even brand-new exam words accurately.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Link to one everyday cousin:** Forgot `circumspect`? Recall `spect` = look (*spectacles*, *inspect*) + `circum` = around (*circle*) -> looking around carefully = cautious!",
        "**Pair opposites in twos:** Learn `bene/mal`, `eu/cac`, `magn/micro`, `phil/mis`, `empathy/apathy` together so each anchors the other.",
        "**Strip suffix first:** Peel off `-tion/-able/-ous/-ly` to expose the raw root hiding underneath.",
        "**Use assimilation radar:** Treat `im-/il-/ir-` at the start of an unfamiliar word as `NOT` first — then verify it is not a false friend.",
        "**Spot double-duty direction prefixes:** `pre-` (before), `post-` (after), `sub-` (under), `super-` (above), `trans-` (across).",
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
        "**Reading `invaluable` as worthless:** Always remember `invaluable` = priceless (`valueless` = worth zero).",
        "**Reading `inflammable` as fireproof:** `Inflammable` catches fire EASILY! Fireproof is `non-flammable`.",
        "**Mixing `credulous` and `credible`:** `Credible` = believable (e.g., credible proof); `credulous` = too eager to believe anything (gullible person).",
        "**Mixing `apathy`, `sympathy`, and `empathy`:** `a-` = zero feeling (indifference); `sym-` = feeling for; `em-` = stepping *into* another's feelings.",
        "**Forcing `mis-` or `in-` blindly:** Some words simply start with those letters (`mist`, `island`, `income` = money coming *in*, not negative!).",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.0,
      headers: ["Trap Word Pair", "First Word (Root Logic)", "Second Word (Root Logic)"],
      rows: [
        ["`invaluable` vs `valueless`", "Priceless; beyond any price tag", "Having zero worth"],
        ["`inflammable` vs `non-flammable`", "Catches fire easily (*in-* = ignite)", "Does NOT catch fire easily"],
        ["`credible` vs `credulous`", "Believable, trustworthy evidence", "Gullible; believes too easily"],
        ["`empathy` vs `apathy`", "Deeply sharing another's feelings", "`a-` (no) + `path` (feeling) = indifference"],
        ["`disinterested` vs `uninterested`", "Unbiased, impartial judge", "Bored, lacking curiosity"],
        ["`benevolent` vs `malevolent`", "`bene` (good) = kind, wishing well", "`mal` (bad) = wishing harm"],
      ],
      colWidths: [30, 35, 35],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "The Latin root **bene** (as in *benefit* and *benevolent*) means:",
      options: ["Good or well", "Heavy or hard", "Short or brief", "Dark or hidden"],
      ans: "A",
      sol: "`Bene` means good or well (`benevolent` = wishing good; `benediction` = blessing). Its exact opposite root is `mal` (bad/evil).",
    },
    {
      level: "Easy",
      q: "Which root means **to hear** (as in *audience* and *auditorium*)?",
      options: ["`spect`", "`dict`", "`aud`", "`port`"],
      ans: "C",
      sol: "`Aud` means to hear (`audible` = able to be heard; `audience` = listeners). `Spect` = look, `dict` = speak, `port` = carry.",
    },
    {
      level: "Easy",
      q: "Using the prefix + root clue, what does **TRANSCRIBE** (`trans` + `scrib`) mean?",
      options: [
        "Carry across a river",
        "Write out from one form into another",
        "Shout loudly to a crowd",
        "Break a glass container",
      ],
      ans: "B",
      sol: "`Trans-` (across/over) + `scrib` (write) = write across from speech or notes into written text.",
    },
    {
      level: "Easy",
      q: "Which word contains the root meaning **to break**?",
      options: ["Portable", "Predict", "Euphony", "Disrupt"],
      ans: "D",
      sol: "`Disrupt` contains `rupt` (break/burst), meaning to break apart or interrupt normal flow. `Port` = carry, `dict` = say, `phon` = sound.",
    },
    {
      level: "Easy",
      q: "Using the prefix + root clue, what does **OMNIPRESENT** (`omni` + `present`) mean?",
      options: [
        "Present everywhere at the same time",
        "Hidden under deep water",
        "Lasting only one hour",
        "Extremely small to see",
      ],
      ans: "A",
      sol: "Latin `omni` means all or every (`omnipotent` = all-powerful, `omniscient` = all-knowing). Thus `omnipresent` = present in all places.",
    },
    {
      level: "Easy",
      q: "Which negation prefix correctly forms the opposite of **regular** via assimilation?",
      options: ["`un-` (`unregular`)", "`ir-` (`irregular`)", "`im-` (`imregular`)", "`il-` (`ilregular`)"],
      ans: "B",
      sol: "Before words beginning with `r`, the negation prefix `in-` smooths into `ir-`, forming `irregular` (also `irrelevant`, `irresistible`).",
    },
    {
      level: "Easy",
      q: "Using roots, what does **MICROSCOPIC** (`micro` + `scop`) describe?",
      options: [
        "Very heavy and solid",
        "Loud enough to echo",
        "So tiny it requires a microscope to view",
        "Moving across continents",
      ],
      ans: "C",
      sol: "`Micro` means small and `scop` means look/view. Something `microscopic` is far too tiny to see clearly with the naked eye.",
    },
    {
      level: "Medium",
      q: "Using roots, what does **VERDICT** (`ver` + `dict`) literally mean?",
      options: [
        "A true statement / truth spoken",
        "A secret written letter",
        "A broken promise",
        "A long journey",
      ],
      ans: "A",
      sol: "`Ver` (true, as in *verify*) + `dict` (say/speak, as in *dictate*) literally means 'truth spoken' — a jury's official decision.",
    },
    {
      level: "Medium",
      q: "Using prefix + root, what does **MALEVOLENT** (`mal` + `vol`) mean?",
      options: [
        "Generous and helpful",
        "Short and concise",
        "Wishing evil or harm to others",
        "Easy to believe",
      ],
      ans: "C",
      sol: "`Mal` (bad/evil) + `vol` (wish/will, opposite of *benevolent*) means having evil intent or wishing harm upon others.",
    },
    {
      level: "Medium",
      q: "Using prefix + root, what does **INTROVERT** (`intro` + `vert`) literally mean?",
      options: [
        "Spoken aloud",
        "Turned inward",
        "Carried away",
        "Led backward",
      ],
      ans: "B",
      sol: "`Intro-` (inward/within) + `vert` (turn) = turned inward (a person who recharges through quiet inward reflection, opposite of `extrovert`).",
    },
    {
      level: "Medium",
      q: "Using roots, what does **BREVITY** (`brev` + `-ity`) mean?",
      options: [
        "Extreme sadness",
        "Clear bright light",
        "Endless repetition",
        "Shortness of time or concise speech",
      ],
      ans: "D",
      sol: "`Brev` means short (as in *abbreviate* and *brief*), and `-ity` marks a noun. So `brevity` means concise, short duration or wording.",
    },
    {
      level: "Medium",
      q: "Using prefix + root, what does **APATHY** (`a-` + `path` + `-y`) mean?",
      options: [
        "Lack of feeling, interest, or concern",
        "Deep pity for a suffering friend",
        "Sudden anger during a debate",
        "Great skill in music",
      ],
      ans: "A",
      sol: "`a-` (without) + `path` (feeling/emotion, like *sympathy* and *empathy*) = complete absence of emotion, interest, or concern.",
    },
    {
      level: "Medium",
      q: "Which root means **flock or group** (seen in *congregate*, *segregate*, and *gregarious*)?",
      options: ["`tract`", "`greg`", "`mit`", "`duc`"],
      ans: "B",
      sol: "`Greg` means flock or group: `congregate` = gather together as a group; `segregate` = separate from the group; `gregarious` = sociable, loving company.",
    },
    {
      level: "Medium",
      q: "Using roots, what does **TRANSLUCENT** (`trans` + `luc` + `-ent`) mean?",
      options: [
        "Completely blocking all light",
        "Sending messages silently",
        "Allowing light to pass through partially",
        "Breaking into sharp pieces",
      ],
      ans: "C",
      sol: "`Trans-` (across/through) + `luc` (light, as in *lucid*, *illuminate*) describes material like frosted glass that lets diffused light pass through.",
    },
    {
      level: "Hard",
      q: "Watch out for the false-friend prefix! What does **INVALUABLE** actually mean?",
      options: [
        "Worth zero money",
        "Slightly damaged",
        "Outdated and useless",
        "So priceless that its worth cannot be measured",
      ],
      ans: "D",
      sol: "Classic trap! `Invaluable` does NOT mean worthless (that word is `valueless`). It means beyond valuation — extraordinarily precious and useful.",
    },
    {
      level: "Hard",
      q: "Watch out for the false-friend prefix! A chemical drum labeled **INFLAMMABLE** is:",
      options: [
        "Made strictly of cold stone",
        "Guaranteed fireproof",
        "Safe to store beside open stoves",
        "Able to catch fire very easily",
      ],
      ans: "D",
      sol: "In `inflammable`, `in-` means 'into/cause to' (Latin *inflammare* = ignite), NOT 'not'. It catches fire easily! Fireproof material is `non-flammable`.",
    },
    {
      level: "Hard",
      q: "Using prefix + root, what does **CIRCUMSPECT** (`circum` + `spect`) mean?",
      options: [
        "Speaking harshly without thinking",
        "Cautious and checking all surroundings carefully",
        "Drawing neat circles on a board",
        "Forgetting details quickly",
      ],
      ans: "B",
      sol: "`Circum-` (around, like *circumference*) + `spect` (look, like *inspect*, *spectacles*) literally means looking all around before acting — hence prudent and cautious.",
    },
    {
      level: "Hard",
      q: "Using roots, what does **EQUANIMITY** (`equi` + `anim` + `-ity`) mean?",
      options: [
        "Sudden panic during danger",
        "Jealous rivalry between teams",
        "Mental calmness and balance, even in stress",
        "Sharp physical strength",
      ],
      ans: "C",
      sol: "`Equi` (equal/even) + `anim` (mind/spirit) + `-ity` (noun) = keeping an 'even mind' — steady composure and calm under pressure.",
    },
    {
      level: "Hard",
      q: "Distinguish root cousins: what is the difference between **credible** and **credulous**?",
      options: [
        "Both strictly mean dishonest",
        "`Credible` means gullible; `credulous` means reliable",
        "`Credible` means noisy; `credulous` means silent",
        "`Credible` means believable; `credulous` means overly quick to believe",
      ],
      ans: "D",
      sol: "Both come from `cred` (believe). `Credible` describes evidence or claims worthy of belief; `credulous` describes a person who believes things too easily (gullible).",
    },
    {
      level: "Hard",
      q: "Using roots, what does **INTRACTABLE** (`in-` + `tract` + `-able`) mean?",
      options: [
        "Hard to control, manage, or solve",
        "Smoothly attracted to magnets",
        "Easily pulled in one straight line",
        "Briefly visible for a second",
      ],
      ans: "A",
      sol: "`in-` (not) + `tract` (pull/draw/handle, like *tractor* and *extract*) + `-able` (able to be) literally means 'not easily pulled or handled' — stubbornly difficult to control or solve.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.0,
      headers: ["Root Pair / Family", "Core Meaning Contrast", "High-Yield Anchor Words"],
      rows: [
        ["`bene` vs `mal`", "Good/well vs Bad/evil", "benevolent / malevolent, benefit / malfunction"],
        ["`eu` vs `cac` (+ `phon`)", "Pleasant sound vs Harsh noise", "euphony / cacophony, symphony"],
        ["`magn` vs `micro`", "Large/great vs Tiny/small", "magnanimous / magnitude vs microscope / microcosm"],
        ["`omni` / `pan` vs `mono`", "All / every vs Single", "omnipotent, panacea vs monologue"],
        ["`in-` Assimilation", "`im-`(b/m/p), `il-`(l), `ir-`(r)", "imbalance, illegal, irregular (watch `invaluable`, `inflammable`!)"],
        ["Action Roots Trio", "`tract`(pull) | `rupt`(break) | `mit`(send)", "intractable, disrupt, intermittent, transmit"],
      ],
      colWidths: [24, 33, 43],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "60-Second Pre-Test Check",
      items: [
        "Always peel off suffix (`-tion/-able/-ous/-ly`) first, then check prefix direction/negation, then lock the core root.",
        "Remember assimilation: `in-` turns into `im-` (b/m/p), `il-` (l), and `ir-` (r) — all still mean **NOT**.",
        "Guard the top three traps: `invaluable` = priceless, `inflammable` = catches fire easily, `disinterested` = unbiased.",
      ],
    },
  ],
};

// ===========================================================================
// Exports & Automated Logical Verification
// ===========================================================================

const MODULES = [VA_11, VA_12, VA_13, VA_14, VA_15];
export default MODULES;

export function verify() {
  const expectedFiles = [
    ["VA_11_Fill_in_the_Blanks.pdf", 20],
    ["VA_12_Synonyms_and_Antonyms.pdf", 22],
    ["VA_13_One_Word_Substitution.pdf", 20],
    ["VA_14_Idioms_and_Phrases.pdf", 20],
    ["VA_15_Vocabulary_and_Word_Roots.pdf", 20],
  ];

  assert.equal(MODULES.length, 5, "Expected exactly 5 Verbal Ability modules (VA_11..VA_15)");

  const globalStems = new Set();
  const globalAns = { A: 0, B: 0, C: 0, D: 0 };
  const requiredTocIds = ["intro", "formulas", "types", "examples", "shortcuts"];

  MODULES.forEach((pdf, i) => {
    const [fn, expectedCount] = expectedFiles[i];
    assert.equal(pdf.filename, fn, `Module ${i} filename mismatch`);
    assert.ok(
      pdf.folderLabel && pdf.folderLabel.length <= 22,
      `${fn}: folderLabel too long (${pdf.folderLabel?.length}) -> "${pdf.folderLabel}"`
    );
    assert.equal(pdf.practiceQuestions.length, expectedCount, `${fn}: expected ${expectedCount} MCQs`);
    assert.ok(pdf.keyOutcomes.length >= 4 && pdf.keyOutcomes.length <= 5, `${fn}: keyOutcomes should be 4-5 items`);
    assert.ok(pdf.revisionSummary && pdf.revisionSummary.length >= 1, `${fn}: missing revisionSummary`);

    // Check required TOC section IDs exist in blocks
    const blockIds = new Set(pdf.blocks.map((b) => b.id).filter(Boolean));
    for (const id of requiredTocIds) {
      assert.ok(blockIds.has(id), `${fn}: missing block id "${id}"`);
    }

    // Check pageBreak before Section 7+8 ("shortcuts") and side-by-side layout
    const scIdx = pdf.blocks.findIndex((b) => b.id === "shortcuts");
    assert.ok(scIdx > 0 && pdf.blocks[scIdx - 1].type === "pageBreak", `${fn}: expected pageBreak before shortcuts banner`);
    assert.equal(pdf.blocks[scIdx + 1]?.type, "callout", `${fn}: expected shortcuts callout`);
    assert.equal(pdf.blocks[scIdx + 1]?.fullWidth, false, `${fn}: shortcuts callout must be fullWidth: false`);
    assert.equal(pdf.blocks[scIdx + 2]?.type, "colBreak", `${fn}: expected colBreak between shortcuts and mistakes`);
    assert.equal(pdf.blocks[scIdx + 3]?.type, "callout", `${fn}: expected mistakes callout`);
    assert.equal(pdf.blocks[scIdx + 3]?.fullWidth, false, `${fn}: mistakes callout must be fullWidth: false`);
    assert.equal(pdf.blocks[scIdx + 4]?.type, "table", `${fn}: expected quick-trigger table underneath`);
    assert.equal(pdf.blocks[scIdx + 4]?.fullWidth, true, `${fn}: quick-trigger table must be fullWidth: true`);

    // Check unique stems locally and globally
    const localStems = new Set();
    for (const q of pdf.practiceQuestions) {
      const norm = q.q.trim().toLowerCase().replace(/\s+/g, " ");
      assert.ok(!localStems.has(norm), `${fn}: duplicate stem "${q.q}"`);
      assert.ok(!globalStems.has(norm), `Cross-PDF duplicate stem "${q.q}"`);
      localStems.add(norm);
      globalStems.add(norm);
    }

    const { answers } = checkDistribution(pdf);
    for (const k of ["A", "B", "C", "D"]) globalAns[k] += answers[k];
    checkNoNestedHighlights(pdf);
  });

  // Verify special required diagrams & grammar cards
  assert.ok(VA_11.blocks.some((b) => b.type === "diagram" && b.kind === "flow"), "VA_11 must include flow diagram");
  assert.ok(VA_11.blocks.some((b) => b.type === "grammar"), "VA_11 must include grammar cards");
  assert.ok(VA_12.blocks.some((b) => b.type === "diagram" && b.kind === "flow"), "VA_12 must include flow diagram");
  assert.ok(VA_13.blocks.some((b) => b.type === "diagram" && b.kind === "flow"), "VA_13 must include flow diagram");
  assert.ok(VA_14.blocks.some((b) => b.type === "diagram" && b.kind === "flow"), "VA_14 must include flow diagram");
  assert.ok(VA_15.blocks.some((b) => b.type === "diagram" && b.kind === "flow"), "VA_15 must include flow diagram");

  // Verify VA_12 marks SYNONYM/ANTONYM in bold in every stem & mixes evenly (11/11)
  let synCount = 0;
  let antCount = 0;
  for (const [idx, q] of VA_12.practiceQuestions.entries()) {
    const isSyn = q.q.includes("**SYNONYM**");
    const isAnt = q.q.includes("**ANTONYM**");
    assert.ok(isSyn !== isAnt, `VA_12 Q${idx + 1}: must clearly mark exactly one of **SYNONYM** or **ANTONYM**`);
    if (isSyn) synCount++;
    if (isAnt) antCount++;
  }
  assert.equal(synCount, 11, `VA_12: expected 11 SYNONYM questions, got ${synCount}`);
  assert.equal(antCount, 11, `VA_12: expected 11 ANTONYM questions, got ${antCount}`);

  // Verify VA_15 covers all 24+ required roots inside its blocks
  const va15Text = JSON.stringify(VA_15.blocks).toLowerCase();
  const requiredRoots = [
    "bene", "mal", "cred", "dict", "scrib", "spect", "port", "chrono",
    "morph", "phon", "phil", "bio", "geo", "pan", "omni", "equi",
    "magn", "micro", "vert", "duc", "rupt", "voc", "aud", "tract", "mit",
  ];
  for (const root of requiredRoots) {
    assert.ok(va15Text.includes(root), `VA_15 missing required root "${root}"`);
  }

  // Overall 102-MCQ uniqueness & balance check
  assert.equal(globalStems.size, 102, "Expected 102 unique MCQ stems across VA_11..VA_15");
  for (const k of ["A", "B", "C", "D"]) {
    assert.ok(
      globalAns[k] >= 25 && globalAns[k] <= 26,
      `Expected balanced '${k}' answers overall (25..26), got ${globalAns[k]}`
    );
  }

  // Exact per-question answer-key checks: VA_11 (20 MCQs)
  checkMcqOption(VA_11, 1, "wide");
  checkMcqOption(VA_11, 2, "loudly");
  checkMcqOption(VA_11, 3, "with");
  checkMcqOption(VA_11, 4, "delayed");
  checkMcqOption(VA_11, 5, "make");
  checkMcqOption(VA_11, 6, "unforgettable");
  checkMcqOption(VA_11, 7, "devoid");
  checkMcqOption(VA_11, 8, "short");
  checkMcqOption(VA_11, 9, "impervious");
  checkMcqOption(VA_11, 10, "urgent");
  checkMcqOption(VA_11, 11, "alleviate");
  checkMcqOption(VA_11, 12, "clearly, install");
  checkMcqOption(VA_11, 13, "versatile");
  checkMcqOption(VA_11, 14, "consequently");
  checkMcqOption(VA_11, 15, "shattering, motivated");
  checkMcqOption(VA_11, 16, "wordy, succinct");
  checkMcqOption(VA_11, 17, "steadfast");
  checkMcqOption(VA_11, 18, "disputed, unshakeable");
  checkMcqOption(VA_11, 19, "gradual");
  checkMcqOption(VA_11, 20, "consistent, credible");

  // Exact per-question answer-key checks: VA_12 (22 MCQs)
  checkMcqOption(VA_12, 1, "Frank");
  checkMcqOption(VA_12, 2, "Energetic");
  checkMcqOption(VA_12, 3, "Clear");
  checkMcqOption(VA_12, 4, "Flourish");
  checkMcqOption(VA_12, 5, "Quick");
  checkMcqOption(VA_12, 6, "Criticize");
  checkMcqOption(VA_12, 7, "Unclear");
  checkMcqOption(VA_12, 8, "Counterfeit");
  checkMcqOption(VA_12, 9, "Reprimand");
  checkMcqOption(VA_12, 10, "Incoherent");
  checkMcqOption(VA_12, 11, "Strengthen");
  checkMcqOption(VA_12, 12, "Authentic");
  checkMcqOption(VA_12, 13, "Listless");
  checkMcqOption(VA_12, 14, "Explicit");
  checkMcqOption(VA_12, 15, "Praise");
  checkMcqOption(VA_12, 16, "Extravagant");
  checkMcqOption(VA_12, 17, "Deceitful");
  checkMcqOption(VA_12, 18, "Decline");
  checkMcqOption(VA_12, 19, "Truthful");
  checkMcqOption(VA_12, 20, "Vigorous");
  checkMcqOption(VA_12, 21, "Puzzling");
  checkMcqOption(VA_12, 22, "Commend");

  // Exact per-question answer-key checks: VA_13 (20 MCQs)
  checkMcqOption(VA_13, 1, "Optimist");
  checkMcqOption(VA_13, 2, "Democracy");
  checkMcqOption(VA_13, 3, "Bibliophile");
  checkMcqOption(VA_13, 4, "Autobiography");
  checkMcqOption(VA_13, 5, "Acrophobia");
  checkMcqOption(VA_13, 6, "Regicide");
  checkMcqOption(VA_13, 7, "Panacea");
  checkMcqOption(VA_13, 8, "Emigrant");
  checkMcqOption(VA_13, 9, "Ornithology");
  checkMcqOption(VA_13, 10, "Somnambulist");
  checkMcqOption(VA_13, 11, "Plagiarism");
  checkMcqOption(VA_13, 12, "Philately");
  checkMcqOption(VA_13, 13, "Misanthrope");
  checkMcqOption(VA_13, 14, "Extempore");
  checkMcqOption(VA_13, 15, "Oligarchy");
  checkMcqOption(VA_13, 16, "Agnostic");
  checkMcqOption(VA_13, 17, "Kleptomania");
  checkMcqOption(VA_13, 18, "Ephemeral");
  checkMcqOption(VA_13, 19, "Sinecure");
  checkMcqOption(VA_13, 20, "Iconoclast");

  // Exact per-question answer-key checks: VA_14 (20 MCQs)
  checkMcqOption(VA_14, 1, "Ease awkwardness at the start of a meeting");
  checkMcqOption(VA_14, 2, "Very rarely");
  checkMcqOption(VA_14, 3, "Feeling slightly unwell or sick");
  checkMcqOption(VA_14, 4, "Describe the exact cause or truth");
  checkMcqOption(VA_14, 5, "Work or study very late at night");
  checkMcqOption(VA_14, 6, "call off");
  checkMcqOption(VA_14, 7, "Tease or joke with someone playfully");
  checkMcqOption(VA_14, 8, "Face a painful or tough duty bravely");
  checkMcqOption(VA_14, 9, "Caught right in the act of wrongdoing");
  checkMcqOption(VA_14, 10, "Avoid stating the main point directly");
  checkMcqOption(VA_14, 11, "give up");
  checkMcqOption(VA_14, 12, "An obvious big issue everyone avoids discussing");
  checkMcqOption(VA_14, 13, "put out");
  checkMcqOption(VA_14, 14, "Losing money or operating in debt");
  checkMcqOption(VA_14, 15, "Blaming the wrong person or chasing the wrong solution");
  checkMcqOption(VA_14, 16, "look into");
  checkMcqOption(VA_14, 17, "A costly possession that is hard to maintain and nearly useless");
  checkMcqOption(VA_14, 18, "Excessive official rules and slow paperwork");
  checkMcqOption(VA_14, 19, "turned out");
  checkMcqOption(VA_14, 20, "Insincere or fake displays of sorrow");

  // Exact per-question answer-key checks: VA_15 (20 MCQs)
  checkMcqOption(VA_15, 1, "Good or well");
  checkMcqOption(VA_15, 2, "`aud`");
  checkMcqOption(VA_15, 3, "Write out from one form into another");
  checkMcqOption(VA_15, 4, "Disrupt");
  checkMcqOption(VA_15, 5, "Present everywhere at the same time");
  checkMcqOption(VA_15, 6, "`ir-` (`irregular`)");
  checkMcqOption(VA_15, 7, "So tiny it requires a microscope to view");
  checkMcqOption(VA_15, 8, "A true statement / truth spoken");
  checkMcqOption(VA_15, 9, "Wishing evil or harm to others");
  checkMcqOption(VA_15, 10, "Turned inward");
  checkMcqOption(VA_15, 11, "Shortness of time or concise speech");
  checkMcqOption(VA_15, 12, "Lack of feeling, interest, or concern");
  checkMcqOption(VA_15, 13, "`greg`");
  checkMcqOption(VA_15, 14, "Allowing light to pass through partially");
  checkMcqOption(VA_15, 15, "So priceless that its worth cannot be measured");
  checkMcqOption(VA_15, 16, "Able to catch fire very easily");
  checkMcqOption(VA_15, 17, "Cautious and checking all surroundings carefully");
  checkMcqOption(VA_15, 18, "Mental calmness and balance, even in stress");
  checkMcqOption(VA_15, 19, "`Credible` means believable; `credulous` means overly quick to believe");
  checkMcqOption(VA_15, 20, "Hard to control, manage, or solve");
}
