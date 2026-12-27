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
    assert.equal(
      answers[k],
      5,
      `${pdf.filename}: expected exact 5/5/5/5 answer balance, got ${JSON.stringify(answers)}`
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
// MODULE 16: VA_16_Spelling_Correction.pdf (20 MCQs)
// ===========================================================================

const VA_16 = {
  filename: "VA_16_Spelling_Correction.pdf",
  moduleTag: "MODULE 16",
  folderLabel: "16. Spelling Correct.",
  title: "Spelling Correction",
  subtitle: "Master English spelling rules, silent letters, tricky suffixes, and double-letter word traps with confidence.",
  keyOutcomes: [
    "Apply the five core spelling rules (i-before-e, silent-e drop, CVC doubling, -y to -i, and suffix matching).",
    "Distinguish -able vs -ible and -ance/-ant vs -ence/-ent using base words and letter cues.",
    "Spot double-letter traps such as accommodate, embarrass, committee, occurrence, necessary, and millennium.",
    "Use syllable splitting and backward reading to catch swapped or missing letters fast in exams.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "English sounds do not always match English letters -- learning the hidden rule patterns removes the guesswork.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "A **Spelling Correction** question tests whether you can spot one exact standard spelling among three clever look-alike mistakes. Why do smart readers still get fooled? Because English borrowed words from **Latin, French, Greek, and Old English**, leaving silent letters (`queue`, `rhythm`), unstressed blurred vowels (like the middle `a` in `separate`), and unpredictable doubled letters (`accommodate`). The good news is that **most exam words follow just five repeatable rules** plus a small bank of high-frequency tricky words.",
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Analogy: The Spelling Detective Toolkit",
      text: "When you read quickly, your brain **guesses whole shapes** and quietly repairs typos (`recieve` looks fine!). Switch to detective mode: slow down at the **problem zone** of a word -- (1) vowels (`ie`/`ei`, `a`/`e`), (2) double consonants (`cc`, `mm`, `rr`, `ss`), (3) endings (`-able`/`-ible`, `-ance`/`-ence`), and (4) silent letters (`h`, `u`, `d`, `g`).",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 70,
      title: "5-Step Spelling Verification Flow",
      note: "Reading letter-by-letter backwards shuts off your brain's auto-correct habit and exposes missing or swapped letters instantly.",
      steps: [
        { tag: "STEP 1", title: "Split Syllables", sub: "sep-a-rate / com-mit-tee" },
        { tag: "STEP 2", title: "Find Base Root", sub: "finite inside definitely" },
        { tag: "STEP 3", title: "Apply Core Rule", sub: "i/e, drop-e, CVC, -y->i", highlight: true },
        { tag: "STEP 4", title: "Count Doubles", sub: "1c+2s, 2c+2m, 2r+2s" },
        { tag: "STEP 5", title: "Scan Backwards", sub: "Break brain auto-correct" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Five dependable spelling equations plus suffix rules and the key exceptions that beat trick options.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "I Before E Rule",
          formula: "Normally: ie (believe, piece)  |  After c: ei (receive, ceiling)",
          why: "For 'ee' sounds: `ie` normally, `ei` after `c`. For 'ay' sounds (`neighbor`, `weigh`): `ei`.",
        },
        {
          name: "Silent-E Suffix Rule",
          formula: "Vowel suffix -> DROP -e (making)  |  Consonant suffix -> KEEP -e (hopeful)",
          why: "Keep `-e` after soft `c`/`g` (`noticeable`, `courageous`). Special drops: `truly`, `argument`, `awful`.",
        },
        {
          name: "CVC Consonant Doubling Rule",
          formula: "Stressed CVC + vowel suffix -> DOUBLE final consonant (occurred, beginning)",
          why: "No double if unstressed (`visited`, `benefited`), ending `w/x/y` (`fixing`), or 2 vowels (`reading`).",
        },
        {
          name: "Final -Y Change Rule",
          formula: "Consonant+y -> i (studies)  |  Vowel+y -> KEEP y (played)  |  +ing -> KEEP y",
          why: "Always keep `y` before `-ing` (`studying`). Short exceptions: `paid`, `said`, `laid`, `daily`.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "formulas",
      items: [
        {
          name: "-ABLE vs -IBLE Rule",
          formula: "Full base word -> -ABLE (reliable)  |  Bound Latin stem -> -IBLE (visible)",
          why: "Check `comfort` -> `comfortable`, `accept` -> `acceptable` vs `poss-/vis-/access-` -> `-ible`.",
        },
        {
          name: "-ANCE/-ANT vs -ENCE/-ENT Rule",
          formula: "Hard c/g -> -ANT/-ANCE (elegant)  |  Soft c/g -> -ENT/-ENCE (innocent)",
          why: "Keep families locked: `significant/significance`, `persistent/persistence`, `occurrence`.",
        },
      ],
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "High-Yield Exceptions to Watch",
      items: [
        "**`ie/ei`:** `weird`, `seize`, `either`, `neither`, `leisure`, `protein`, `caffeine`, `foreign`, `height`, `science`.",
        "**Silent-e:** keep `noticeable`, `courageous`; drop `truly`, `argument`, `awful`.",
        "**Suffix traps:** `indispensable` (`-able`), `permissible` (`-ible`), `occurred` vs `benefited`.",
      ],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "The core double-letter word bank, side-by-side error comparison cards, and common suffix traps.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Commonly Misspelled & Double-Letter Master Table",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.1,
      headers: ["Correct Spelling", "Structure / Memory Hook", "Trap to Avoid"],
      rows: [
        ["`accommodate`", "2 `c`s + 2 `m`s (2 cots, 2 mattresses)", "accomodate"],
        ["`embarrass`", "2 `r`s + 2 `s`s (red face, super shy)", "embarass"],
        ["`committee`", "2 `m`s + 2 `t`s + 2 `e`s (3 doubles!)", "commitee"],
        ["`occurrence`", "2 `c`s + 2 `r`s + `-ence`", "occurence / -ance"],
        ["`privilege`", "`priv-i-lege` (private law; no `d`!)", "priviledge"],
        ["`rhythm`", "No standard vowel (`r-h-y-t-h-m`)", "rythm / rhythym"],
        ["`necessary`", "1 `c` + 2 `s`s (1 collar, 2 sleeves)", "neccessary"],
        ["`millennium`", "2 `l`s + 2 `n`s (`mil-len-ni-um`)", "millenium"],
        ["`bureaucracy`", "French `eau` (`bu-reau-cra-cy`)", "bureacracy"],
        ["`liaison`", "Mirror `i-a-i` bridge (`li-ai-son`)", "liason"],
        ["`queue`", "`q` + `ue` + `ue` (silent letters in line)", "queu / qeue"],
        ["`vacuum`", "1 `c` + rare double `u` (`vac-u-um`)", "vaccum / vacum"],
        ["`separate`", "Spot `a rat` inside (`sep-a-rate`)", "seperate"],
        ["`definitely`", "Spot `finite` inside (`de-finite-ly`)", "definately"],
        ["`maintenance`", "`ten` in middle, NOT `tain`", "maintainance"],
        ["`exaggerate`", "2 `g`s, 1 `r` (`ex-ag-ger-ate`)", "exagerate"],
      ],
      colWidths: [25, 49, 26],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Type B: Misspelled vs Correct Comparison Cards",
      red: true,
    },
    {
      type: "grammar",
      items: [
        {
          wrong: "I ==recieve== the package and ==beleive== it is intact.",
          right: "I ==receive== the package and ==believe== it is intact.",
          why: "`receive` has `c` before the blank sound -> `ei`. `believe` has `l` (not `c`) -> `ie`.",
        },
        {
          wrong: "That tiny crack is barely ==noticable== on the wall.",
          right: "That tiny crack is barely ==noticeable== on the wall.",
          why: "Keep silent `-e` after soft `c` before `-able` so `c` stays sounding like /s/, not /k/.",
        },
        {
          wrong: "A sudden delay ==occured== after the team ==visitted== the site.",
          right: "A sudden delay ==occurred== after the team ==visited== the site.",
          why: "Stress falls on `-CUR` in `occur` -> double `r`. Stress falls on `VIS` in `visit` -> single `t`.",
        },
        {
          wrong: "The ramp is ==accessable== and ==indispensible== for carts.",
          right: "The ramp is ==accessible== and ==indispensable== for carts.",
          why: "Bound root `access-` takes `-ible`; classic exception `indispensable` takes `-able`.",
        },
        {
          wrong: "Regular ==maintainance== prevents an early ==existance== failure.",
          right: "Regular ==maintenance== prevents an early ==existence== failure.",
          why: "`maintenance` drops the `i` and uses `-ten-` + `-ance`; `existence` stays in the `-ent/-ence` family.",
        },
      ],
    },
    {
      type: "heading",
      text: "Type C: Three Common Spelling Question Formats",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.2,
      headers: ["Format", "What Is Tested", "Best First Move"],
      rows: [
        ["Pick the correctly spelled word", "1 right + 3 look-alike typos", "Compare where the 4 options disagree"],
        ["Spot the misspelled word", "3 right + 1 hidden typo", "Scan endings & double letters slowly"],
        ["Fill blank with correct spelling", "Context + exact spelling", "Eliminate wrong spelling before rereading"],
      ],
      colWidths: [34, 32, 34],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Walk through six spelling puzzles -- Easy to Hard -- showing exactly where the trap letters hide.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "One Collar, Two Sleeves",
          level: "Easy",
          q: "Select the correctly spelled word: (A) `neccessary`  (B) `necesary`  (C) `necessary`  (D) `neccesary`",
          steps: [
            "Step 1: Compare only the middle letters where options differ: `cc/ss`, `c/s`, `c/ss`, `cc/s`.",
            "Step 2: Recall the shirt hook: a shirt has **1 collar (`c`) and 2 sleeves (`ss`)**.",
            "Step 3: Only `ne-c-e-ss-ary` has one `c` followed by two `s`s.",
          ],
          ans: "necessary (C)",
        },
        {
          title: "Silent-E & Final -Y Pair",
          level: "Easy",
          q: "Which pair is spelled correctly: `hopeing / studing`, `hoping / studying`, `hoping / studing`, or `hopping / studying` (meaning wishing + learning)?",
          steps: [
            "Step 1: `hope` ends in silent `-e`. Before vowel suffix `-ing`, drop `-e` -> `hoping` (single `p`!). Note `hopping` comes from `hop` (jump).",
            "Step 2: `study` ends in consonant + `y`. Before `-ing`, ALWAYS keep `y` -> `studying` (never drop `y` to get `studing`).",
            "Step 3: Match both words together: `hoping / studying`.",
          ],
          ans: "hoping / studying",
        },
        {
          title: "Stress-Based CVC Doubling",
          level: "Medium",
          q: "Choose the correctly spelled pair of past-tense verbs: `occurred / benefited`, `occured / benefited`, `occurred / benefitted`, or `occured / benefitted`.",
          steps: [
            "Step 1: Say `oc-CUR` aloud. Stress hits the **final syllable** (`cur`, CVC), so double the `r` -> `occurred`.",
            "Step 2: Say `BEN-e-fit` aloud. Stress hits the **first syllable**, NOT the last, so keep a single `t` -> `benefited`.",
            "Step 3: Combine both checks: `occurred / benefited`.",
          ],
          ans: "occurred / benefited",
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
          title: "-ABLE vs -IBLE Suffix Test",
          level: "Medium",
          q: "Pick the correctly spelled word: (A) `accessable`  (B) `indispensible`  (C) `accessible`  (D) `permissable`",
          steps: [
            "Step 1: Test `accessible` -> derived from Latin root `access-` (soft/sibilant `-ss` ending takes `-ible`).",
            "Step 2: Check `indispensible` -> classic exam trap! The correct spelling is `indispensable` (`-able`).",
            "Step 3: Check `permissable` -> `-miss-` words take `-ible` (`permissible`, like `visible`, `possible`).",
          ],
          ans: "accessible (C)",
        },
        {
          title: "Triple Double-Letter Spotter",
          level: "Hard",
          q: "Which word contains the exact right double letters: (A) `accomodate`  (B) `commitee`  (C) `embarass`  (D) `millennium`",
          steps: [
            "Step 1: Check `accomodate` -> WRONG; needs `cc` AND `mm` (`accommodate`).",
            "Step 2: Check `commitee` -> WRONG; needs `mm`, `tt`, AND `ee` (`committee`).",
            "Step 3: Check `embarass` -> WRONG; needs `rr` AND `ss` (`embarrass`).",
            "Step 4: Check `millennium` -> 2 `l`s + 2 `n`s (`mil-len-ni-um`) -> EXACT match!",
          ],
          ans: "millennium (D)",
        },
        {
          title: "Silent Letters & French Loans",
          level: "Hard",
          q: "Select the correctly spelled word: (A) `bureacracy`  (B) `conscientious`  (C) `liason`  (D) `concientious`",
          steps: [
            "Step 1: `bureacracy` drops the `u` inside the French cluster `eau` -> should be `bureaucracy`.",
            "Step 2: `liason` drops the second `i` in `i-a-i` -> should be `liaison`.",
            "Step 3: Split `conscientious`: `con` + `science` (swap `-ce` to `-tious`) -> `con-sci-en-tious`. Only (B) matches!",
          ],
          ans: "conscientious (B)",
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
      subtitle: "Speed-check tricks to spot one-letter errors quickly and the most common exam spelling traps.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Diff the options first:** Ignore letters shared by all 4 choices; zoom straight into the 2-3 letters where they disagree.",
        "**Find a smaller cousin word:** `definitely` hides `finite`; `separate` hides `a rat`; `conscientious` hides `science`; `argument` starts from `argue`.",
        "**Use picture hooks for doubles:** `necessary` = 1 collar, 2 sleeves; `accommodate` = 2 cots, 2 mattresses; `committee` = 3 pairs.",
        "**Read backwards letter-by-letter:** Scanning `e-v-i-e-c-e-r` catches swapped `ei/ie` far faster than reading forward.",
        "**Lock suffix families:** Know `-ant` -> `-ance` and `-ent` -> `-ence` so you never mix `occurence` or `occurrance`.",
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
        "**Spelling by sound alone:** Pronunciation blurs unstressed vowels into 'uh' (`seperate`, `definately`, `maintainance`). Always check the real root.",
        "**Trusting `i before e` blindly:** Exceptions like `weird`, `seize`, `foreign`, `height`, and `protein` break the rhyme.",
        "**Adding extra `d` to `privilege`:** Influenced by `knowledge`, students write `priviledge`. Remember: NO `d`!",
        "**Dropping silent `e` after soft `c`/`g`:** Writing `noticable` or `couragous` breaks the soft sound rule.",
        "**Doubling unstressed end consonants:** `visited`, `offered`, and `benefited` keep a SINGLE final consonant.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.95,
      headers: ["Word Pattern / Trap", "Core Rule Trigger", "Fast Memory Hook"],
      rows: [
        ["`ie` vs `ei` ('ee' sound)", "`i` before `e` except after `c`", "`believe` / `receive`; memorize `weird, seize, protein`"],
        ["Drop `-e` + vowel suffix", "Keep `-e` after soft `c`/`g` or before consonant", "`making`, `hopeful`, `noticeable`, `courageous`"],
        ["Double final consonant", "CVC + vowel suffix + final-syllable stress", "`occurred` / `beginning` vs `visited` / `benefited`"],
        ["Final `-y` + suffix", "Consonant+`y` -> `i` (except `-ing`); Vowel+`y` -> keep `y`", "`studied`, `studying`, `played`, `paid/said`"],
        ["`-able` vs `-ible`", "Full word -> `-able`; bound root -> `-ible`", "`reliable` vs `visible`; watch `indispensable`"],
        ["Double-letter giants", "Count each pair intentionally", "`accommodate` (2c,2m), `embarrass` (2r,2s), `committee` (2m,2t,2e)"],
      ],
      colWidths: [27, 34, 39],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Choose the **correctly spelled** word meaning 'essential or required':",
      options: ["necessary", "neccessary", "necesary", "neccesary"],
      ans: "A",
      sol: "Memory hook: a shirt has **1 collar (`c`) and 2 sleeves (`ss`)** -> `n-e-c-e-s-s-a-r-y`. All other options double `c` or drop an `s`.",
    },
    {
      level: "Easy",
      q: "Choose the **correctly spelled** word to complete: 'Many people ____ that steady practice beats talent.'",
      options: ["beleive", "beleeve", "believe", "belive"],
      ans: "C",
      sol: "Apply the `i before e` rule: there is no `c` before the vowel cluster, so write `ie` -> `believe` (`be-lie-ve`).",
    },
    {
      level: "Easy",
      q: "Choose the **correctly spelled** word to complete: 'You will ____ a confirmation slip by email shortly.'",
      options: ["recieve", "receive", "receve", "recive"],
      ans: "B",
      sol: "Apply `except after c`: right after `c`, write `ei` for the 'ee' sound -> `receive`.",
    },
    {
      level: "Easy",
      q: "Select the **correctly spelled** word to complete the sentence: 'Please store fragile glass jars in a ____ cabinet.'",
      options: ["seperate", "separete", "sepparate", "separate"],
      ans: "D",
      sol: "Spot the hidden word **`a rat`** in the middle: `sep-a-rate` (with one `p` and middle `a`, never `e`).",
    },
    {
      level: "Easy",
      q: "Choose the **correctly spelled** word meaning 'without any doubt':",
      options: ["definitely", "definately", "definetely", "definitly"],
      ans: "A",
      sol: "Spot the smaller base word **`finite`** inside: `de-finite-ly`. It never takes `-ately` and keeps the `e` before `-ly`.",
    },
    {
      level: "Easy",
      q: "Choose the **correctly spelled** word to complete: 'We reviewed the rules carefully at the ____ of the workshop.'",
      options: ["begining", "beggining", "beginning", "begginning"],
      ans: "C",
      sol: "`be-GIN` ends in a stressed CVC syllable (`gin`). Before vowel suffix `-ing`, double only the final `n` (never `g`) -> `beginning`.",
    },
    {
      level: "Medium",
      q: "Choose the **correctly spelled** word meaning 'to provide enough room or lodging for':",
      options: ["accomodate", "accommodate", "acommodate", "acomodate"],
      ans: "B",
      sol: "Memory hook: **2 cots (`cc`) and 2 mattresses (`mm`)** -> `ac-com-mo-date`. The distractors drop one `c`, one `m`, or both.",
    },
    {
      level: "Medium",
      q: "Choose the **correctly spelled** word meaning 'to make someone feel awkward or shy':",
      options: ["embarass", "embarras", "embaras", "embarrass"],
      ans: "D",
      sol: "`embarrass` has **two `r`s AND two `s`s** (`em-bar-rass`). Each distractor misses at least one doubled consonant.",
    },
    {
      level: "Medium",
      q: "Choose the **correctly spelled** word to complete: 'The budget ____ met after lunch to finalize the plan.'",
      options: ["committee", "commitee", "comittee", "comitee"],
      ans: "A",
      sol: "`committee` holds **three consecutive doubled letters**: `mm`, `tt`, and `ee` (`com-mit-tee`). All other choices omit a pair.",
    },
    {
      level: "Medium",
      q: "Choose the **correctly spelled** word meaning 'an event or happening':",
      options: ["occurence", "occurrance", "occurrence", "ocurrence"],
      ans: "C",
      sol: "First, `oc-CUR` stresses the final syllable so `r` doubles (`occurred`, `occurrence`). Second, it takes `-ence`, never `-ance` -> `occurrence`.",
    },
    {
      level: "Medium",
      q: "Select the **correctly spelled** word to complete the sentence: 'There was a ____ improvement in air quality after the rains.'",
      options: ["noticable", "noticeable", "noticible", "noticeible"],
      ans: "B",
      sol: "Keep the silent `-e` after soft `c` before `-able` so `c` keeps its /s/ sound -> `noticeable` (not `noticable` or `-ible`).",
    },
    {
      level: "Medium",
      q: "Choose the **correctly spelled** word meaning 'a special right or advantage':",
      options: ["priviledge", "privelege", "privilage", "privilege"],
      ans: "D",
      sol: "`privilege` comes from 'private law' and contains **NO `d`**, an `i` after `v`, and `-lege` at the end -> `privilege`.",
    },
    {
      level: "Medium",
      q: "Choose the **correctly spelled** word to complete: 'Routine ____ keeps laboratory machines running smoothly.'",
      options: ["maintenance", "maintainance", "maintanance", "maintenence"],
      ans: "A",
      sol: "Although related to `maintain`, the noun shifts its middle vowel cluster from `-tain-` to **`-ten-`** and keeps `-ance` -> `maintenance`.",
    },
    {
      level: "Hard",
      q: "Choose the **correctly spelled** word meaning 'a system of official rules and administrative departments':",
      options: ["bureacracy", "burocracy", "bureaucracy", "bureaucrasy"],
      ans: "C",
      sol: "Built from the French word `bureau` (keeping the **`eau`** cluster) + `-cracy` ('rule by desks/officials') -> `bureaucracy`.",
    },
    {
      level: "Hard",
      q: "Choose the **correctly spelled** word meaning 'a period of one thousand years':",
      options: ["millenium", "millennium", "milennium", "milleneum"],
      ans: "B",
      sol: "`millennium` combines `milli-` (thousand -> **2 `l`s**) and `annum` (year -> **2 `n`s**) ending in `-ium` -> `millennium`.",
    },
    {
      level: "Hard",
      q: "Select the **correctly spelled** word to complete the sentence: 'Anita acted as the main ____ between the design team and the factory.'",
      options: ["liason", "liaision", "liasion", "liaison"],
      ans: "D",
      sol: "Remember the mirror vowel bridge **`i-a-i`** between `l` and `s`, ending with `-on` -> `li-ai-son`.",
    },
    {
      level: "Hard",
      q: "Choose the **correctly spelled** word meaning 'careful, thorough, and hardworking':",
      options: ["conscientious", "consciencious", "concientious", "conscentious"],
      ans: "A",
      sol: "Link it directly to **`science`**: `con` + `sci` + `en` + `tious` (replacing `-ce` with `-tious`, never `-cious` and never dropping the `s`) -> `conscientious`.",
    },
    {
      level: "Hard",
      q: "Choose the **correctly spelled** word to complete: 'The drummers kept a steady ____ throughout the parade.'",
      options: ["rythm", "rhythym", "rhythm", "rythem"],
      ans: "C",
      sol: "Remember the classic mnemonic **R**hythm **H**elps **Y**our **T**wo **H**ips **M**ove -> `r-h-y-t-h-m` (two `h`s, no `e`, no extra `y`).",
    },
    {
      level: "Hard",
      q: "Choose the **correctly spelled** word meaning 'a space completely empty of air':",
      options: ["vaccum", "vacuum", "vacum", "vaccuum"],
      ans: "B",
      sol: "`vacuum` is one of the rare English words with a **single `c` and double `u`** -> `vac-u-um`.",
    },
    {
      level: "Hard",
      q: "Select the **correctly spelled** word to complete the sentence: 'Passengers waited patiently in a neat ____ outside the ticket booth.'",
      options: ["queu", "qeue", "quue", "queue"],
      ans: "D",
      sol: "`queue` spells the letter `q` followed by **`ue` twice** (`q-ue-ue`). Four silent letters line up right behind the `q`!",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.95,
      headers: ["Category", "Anchor Rule", "Must-Know Words"],
      rows: [
        ["`ie` / `ei`", "`i` before `e` except after `c` (watch exceptions)", "`believe`, `receive`, `weird`, `seize`, `foreign`, `height`"],
        ["Suffixes", "Drop `-e` before vowel; keep after soft `c/g`; match `-ant/-ance` & `-ent/-ence`", "`making`, `noticeable`, `accessible`, `indispensable`, `maintenance`"],
        ["Doubling", "CVC + stressed final syllable -> double before vowel suffix", "`beginning`, `occurred`, `occurrence` vs `visited`, `benefited`"],
        ["Giant Traps", "Picture hooks + root splitting", "`accommodate`, `embarrass`, `committee`, `necessary`, `millennium`, `privilege`, `rhythm`, `bureaucracy`, `liaison`, `queue`, `vacuum`"],
      ],
      colWidths: [17, 36, 47],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "60-Second Pre-Test Check",
      items: [
        "Compare ONLY the changing letters across the 4 options, then read the suspect word **backwards** to defeat auto-correct.",
        "Watch silent/borrowed clusters: `eau` (`bureaucracy`), `i-a-i` (`liaison`), `ue-ue` (`queue`), `uu` (`vacuum`), no `d` (`privilege`).",
        "Check hidden small words: `a rat` (`separate`), `finite` (`definitely`), `science` (`conscientious`), `ten` (`maintenance`).",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 17: VA_17_Para_Jumbles.pdf (20 MCQs)
// ===========================================================================

const VA_17 = {
  filename: "VA_17_Para_Jumbles.pdf",
  moduleTag: "MODULE 17",
  folderLabel: "17. Para Jumbles",
  title: "Para Jumbles",
  subtitle: "Reassemble jumbled word fragments (PQRS) and scrambled paragraphs (ABCD/ABCDE) using opener clues and mandatory pairs.",
  keyOutcomes: [
    "Rebuild single sentences from PQRS word fragments using Subject-Verb-Object flow, modifiers, and correlative pairs.",
    "Identify paragraph opening sentences quickly by spotting standalone nouns and eliminating orphan pronouns or connectors.",
    "Lock mandatory pairs using Noun-Pronoun, Full Name-Last Name, Acronym-Short Form, Cause-Effect, and Question-Answer links.",
    "Eliminate wrong option sequences in seconds by verifying just one or two locked pairs before reading the full flow.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Para Jumbles test how well you spot logical glue between words in a sentence and between sentences in a paragraph.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "A **Para Jumble** gives you shuffled pieces and asks you to rebuild the exact original order. Think of it like sorting **mixed frames from a short movie clip**: you never place the ending twist before introducing the hero, and you never drop `he` or `this problem` before naming who or what they point to. Exams test **two closely related formats**: (1) **Ordering of Words** (shuffled `P, Q, R, S` fragments forming one clean sentence) and (2) **Ordering of Sentences** (4 or 5 shuffled sentences forming one smooth paragraph).",
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Two Formats Side by Side",
      items: [
        "**Ordering of Words (PQRS):** Uses **grammar glue** -- subject + verb + object order, relative pronouns (`who`, `which`, `that`), prepositions (`in`, `to`, `by`), commas, and paired connectors (`not only...but also`).",
        "**Ordering of Sentences (ABCD / ABCDE):** Uses **idea glue** -- standalone opening sentence, pronouns, acronyms, transitions (`However`, `Therefore`), time markers, and cause-to-effect flow.",
      ],
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 70,
      title: "5-Step Para Jumble Solving Flow",
      note: "Do NOT try to solve the whole sequence at once! Locking just one guaranteed opener or mandatory pair usually cuts 2 or 3 options immediately.",
      steps: [
        { tag: "STEP 1", title: "Scan Opener", sub: "Standalone noun / idea" },
        { tag: "STEP 2", title: "Hunt Pointers", sub: "he, this, such, the, yet" },
        { tag: "STEP 3", title: "Lock Mandatory Pairs", sub: "Noun->Pronoun / Q->A", highlight: true },
        { tag: "STEP 4", title: "Eliminate Options", sub: "Drop broken sequences" },
        { tag: "STEP 5", title: "Read Final Order", sub: "Check grammar & flow" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Structural rules for word ordering and the seven mandatory pair locks for paragraph sequencing.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Word-Order Spine Formula",
          formula: "[Intro Clause,]  +  Subject  +  Modifier  +  Verb  +  Object  +  [Time / Place / Purpose]",
          why: "Attach relative clauses (`who/which/that`) directly to the noun they describe, and pair correlatives (`neither...nor`, `not only...but also`) in order.",
        },
        {
          name: "Opening Sentence Test",
          formula: "Standalone Topic (Noun / General Fact / Question)  !=  Orphan Pronoun or Pivot",
          why: "A true opener makes complete sense alone. Sentences starting with `He`, `They`, `This`, `Such`, `However`, `Therefore`, or `Thus` almost never come first.",
        },
        {
          name: "Mandatory Pair Elimination Rule",
          formula: "Find 1 guaranteed pair (X -> Y)  ->  Cross out every option without X-Y together",
          why: "Cutting options by locked pairs is faster and more reliable than testing all 24 or 120 permutations in your head.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "The 7 Mandatory Pair Locks (X MUST Precede Y)",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.35,
      headers: ["Pair Lock Type", "X (Comes First)", "Y (Comes Immediately / After)"],
      rows: [
        ["Noun -> Pronoun", "`Arjun` / `squirrels` / `a kit`", "`He` / `they` / `it` / `this tool`"],
        ["Full Name -> Last Name", "`Dr. Kavita Patel`", "`Patel` / `Dr. Patel` / `she`"],
        ["Acronym Intro -> Short Form", "`World Health Organization (WHO)`", "`The WHO` / `WHO guidelines`"],
        ["Indefinite -> Definite", "`a new community bakery`", "`the bakery` (already known)"],
        ["Question -> Answer", "`Why are farms turning vertical?`", "`It is a method of growing...`"],
        ["Cause -> Effect", "`flood watering wastes flow`", "`Therefore / As a result / Thus...`"],
        ["General -> Specific / Time", "`First / Early / Initially`", "`Then / Later / Eventually / Today`"],
      ],
      colWidths: [31, 34, 35],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Master both PQRS sentence construction and transition-driven paragraph sequencing.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Ordering of Words (PQRS Fragment Rules)",
      red: true,
    },
    {
      type: "bullets",
      size: 7.45,
      items: [
        "**Relative clause glue:** Put `who` after a person, `which/that` right after the thing or idea it defines (`swimmer` -> `who had trained`).",
        "**Correlative pairs:** Lock `not only` before `but also`, `neither` before `nor`, and `both` before `and`.",
        "**Punctuation signals:** A fragment ending with a **comma** (`,`) usually introduces a main clause rather than ending the entire sentence!",
        "**Preposition-object bridges:** Verbs ending in a preposition (`honored by`, `rely on`, `protect from`) demand their matching noun right next.",
      ],
    },
    {
      type: "heading",
      text: "Type B: Transition Signal Map for Sentence Order",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.3,
      headers: ["Signal Group", "Marker Words", "Position Clue"],
      rows: [
        ["Time / Sequence", "first, early, next, then, later, eventually, today", "Move strictly past -> present -> outcome"],
        ["Addition", "moreover, furthermore, also, beyond this, in addition", "Builds onto an earlier point of same mood"],
        ["Contrast / Pivot", "however, yet, in reality, instead, still, despite", "Follows an opposite claim or expectation"],
        ["Cause -> Result", "therefore, thus, hence, consequently, as a result", "Must follow the reason explaining it"],
        ["Summary / Close", "ultimately, overall, in short, finally, in the end", "Belongs at or right near the paragraph end"],
      ],
      colWidths: [25, 43, 32],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Type C: Broken Order vs Logical Order Cards",
      red: true,
    },
    {
      type: "grammar",
      items: [
        {
          wrong: "==He== opened his sketchbook. ==Rohan== sat beside the lake.",
          right: "==Rohan== sat beside the lake. ==He== opened his sketchbook.",
          why: "Noun -> Pronoun lock: introduce the person (`Rohan`) before pointing back with `He`.",
        },
        {
          wrong: "==The ISRO== launched a satellite. ==Indian Space Research Organisation (ISRO)== works on space science.",
          right: "==Indian Space Research Organisation (ISRO)== works on space science. ==The ISRO== launched a satellite.",
          why: "Acronym rule: always expand the full name first before using the short form alone.",
        },
        {
          wrong: "==Patel== proposed a clay cooler. ==Dr. Kavita Patel== toured rural clinics.",
          right: "==Dr. Kavita Patel== toured rural clinics. ==Patel== proposed a clay cooler.",
          why: "Full Name -> Last Name rule: full identity comes first; surname-only appears later.",
        },
        {
          wrong: "the dog ==in the blue jacket== chased the postman ==that barked loudly==.",
          right: "the dog ==that barked loudly== chased the postman ==in the blue jacket==.",
          why: "PQRS modifier trap: keep every modifier directly next to the noun it describes so meaning stays sensible.",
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
      subtitle: "Practice both formats -- PQRS word fragments and 4- to 5-sentence paragraphs -- step by step.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Ordering of Words (PQRS Fragments)",
          level: "Easy",
          q: "Arrange P, Q, R, S into one clear sentence:\nP: that lower classroom noise\nQ: the school installed soft panels\nR: along the back wall\nS: during summer break",
          steps: [
            "Step 1: Find the subject-verb spine -> `Q` (`the school installed soft panels`).",
            "Step 2: Which noun agrees with the plural verb `lower` in `P` (`that lower classroom noise`)? Plural `soft panels` -- NOT singular `wall`!",
            "Step 3: Lock `Q-P` together, then add place `R` (`along the back wall`) and time `S` (`during summer break`).",
          ],
          ans: "Q-P-R-S",
        },
        {
          title: "4-Sentence Acronym + Pronoun Paragraph",
          level: "Medium",
          q: "Arrange A-D:\nA: These solar lamps replaced smoky kerosene lanterns inside fifty homes.\nB: Clean Energy Trust (CET) started a village lighting drive last spring.\nC: As a result, evening study hours for local children increased sharply.\nD: In the first phase, CET distributed rechargeable lamps at low cost.",
          steps: [
            "Step 1: Find opener -> `B` introduces the full name `Clean Energy Trust (CET)` with zero orphan pointers.",
            "Step 2: Lock Acronym pair -> `B` -> `D` (`CET` short form + `rechargeable lamps`).",
            "Step 3: Lock Noun pointer -> `D` (`rechargeable lamps`) -> `A` (`These solar lamps`).",
            "Step 4: Place result -> `C` (`As a result...`) directly follows the replacement in `A`.",
          ],
          ans: "B-D-A-C",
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
          title: "Full Name + Cause-Effect Chain",
          level: "Medium",
          q: "Arrange A-D:\nA: Therefore, Nair added clear diagrams to explain each circuit step.\nB: Professor Vikram Nair taught electronics to first-year students.\nC: Early lab sheets felt confusing because they skipped basic wiring sketches.\nD: Within a month, lab mistakes dropped by nearly half.",
          steps: [
            "Step 1: Opener -> `B` introduces full name `Professor Vikram Nair` (beats surname-only `Nair` in `A`).",
            "Step 2: Problem before fix -> `C` states why lab sheets felt confusing (`because...`).",
            "Step 3: Lock Cause -> Effect -> `C` (confusing sheets) -> `A` (`Therefore, Nair added...`).",
            "Step 4: Final outcome -> `D` reports the improvement after those diagrams were added.",
          ],
          ans: "B-C-A-D",
        },
        {
          title: "5-Sentence Paragraph with Contrast & Close",
          level: "Hard",
          q: "Arrange A-E:\nA: Yet surveys show that hurried multitasking actually drops accuracy.\nB: Many offices praise employees who answer emails and chat alerts simultaneously.\nC: Ultimately, calm single-tasking finishes demanding work faster and cleaner.\nD: To fix this trap, some teams schedule quiet focus blocks each morning.\nE: Switching attention constantly forces the brain to reload context every time.",
          steps: [
            "Step 1: Opener -> `B` sets up the common belief (`Many offices praise...`).",
            "Step 2: Lock Contrast pivot -> `B` -> `A` (`Yet surveys show... drops accuracy`).",
            "Step 3: Why does accuracy drop? -> `E` explains the hidden cost (`Switching attention constantly...`).",
            "Step 4: Fix + Close -> `D` points back with `this trap`, and `C` summarizes with `Ultimately`.",
          ],
          ans: "B-A-E-D-C",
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
      subtitle: "Elimination shortcuts that crack long paragraphs fast and the sequencing errors to avoid.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Check the options BEFORE reading slowly:** If all 4 options start with only `B` or `C`, just compare `B` vs `C` as the opener!",
        "**Hunt `This / These / Such + Noun`:** Every demonstrative (`this trap`, `these lamps`) glues tightly to the sentence that just named it.",
        "**Use the comma test in PQRS:** Fragments ending in `,` almost never sit last; fragments ending in `.` sit last.",
        "**Spot the pair from the END:** Words like `Ultimately`, `Overall`, `In short`, or `Today` often lock the final letter instantly.",
        "**Read your winning choice aloud silently:** Even a slight stumble between two sentences warns you to swap a pair.",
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
        "**Picking an opener just because it sounds general:** Check for hidden backward words like `the`, `also`, `still`, `another`, or `such`.",
        "**Breaking a mandatory pair:** Placing `It` or `He` before its noun or putting `WHO` before `World Health Organization` guarantees a wrong order.",
        "**Treating `However` as a random opener:** Contrast words need an earlier claim to flip against -- always look backward first.",
        "**Ignoring verb tense timeline:** Jumping from `Today` back to `Early traders` without a transition signals a reversed sequence.",
        "**Forgetting the final check:** Skipping the full read-through misses simple mismatches like an orphaned `that` clause in PQRS.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.95,
      headers: ["Clue Observed", "Link / Rule Locked", "Instant Elimination Move"],
      rows: [
        ["Starts with `He / She / They / This / Such`", "Pronoun / pointer needs an antecedent", "Cross out any option placing this sentence FIRST"],
        ["Full name vs surname only / Acronym", "Full intro MUST precede short form", "Drop options where short form appears earlier"],
        ["`a/an + noun` vs `the + same noun`", "First mention (`a/an`) before repeat (`the`)", "Lock `a/an` sentence strictly before `the` sentence"],
        ["`Therefore / Thus / As a result`", "Effect MUST follow its stated cause", "Pair right behind the reason sentence; never first"],
        ["`However / Yet / Instead / In reality`", "Pivot flips prior idea or assumption", "Find the opposite claim directly preceding it"],
        ["PQRS `who/which/that` or comma `,`", "Relative clause glues to target noun", "Keep fragment right after its noun; comma != end"],
      ],
      colWidths: [33, 32, 35],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Arrange the word fragments P, Q, R, S into one meaningful sentence:\nP: to keep the park clean\nQ: the volunteers worked all morning\nR: before the festival began\nS: by collecting plastic bottles",
      options: ["Q-P-S-R", "P-Q-S-R", "Q-S-R-P", "R-P-Q-S"],
      ans: "A",
      sol: "Start with the main subject-verb clause `Q` (`the volunteers worked all morning`), add purpose `P` (`to keep the park clean`), method `S` (`by collecting plastic bottles`), and time `R` (`before the festival began`). Result: `Q-P-S-R`.",
    },
    {
      level: "Easy",
      q: "Arrange the word fragments P, Q, R, S into one meaningful sentence:\nP: which explains the basics\nQ: a clear guidebook\nR: in plain everyday English\nS: every beginner needs",
      options: ["Q-S-P-R", "S-P-Q-R", "S-Q-P-R", "Q-P-R-S"],
      ans: "C",
      sol: "Subject + verb `S` (`every beginner needs`) takes object `Q` (`a clear guidebook`). Relative clause `P` (`which explains the basics`) locks directly after `guidebook`, followed by manner `R` (`in plain everyday English`). Order: `S-Q-P-R`.",
    },
    {
      level: "Easy",
      q: "Arrange sentences A-D to form a coherent paragraph:\nA: He then carefully dipped his brush into deep blue paint.\nB: Arjun set up his wooden easel beside the quiet river.\nC: By sunset, the canvas captured the glowing hills and water.\nD: Within an hour, soft blue ripples began appearing on the sketch.",
      options: ["A-B-D-C", "B-A-D-C", "B-D-A-C", "D-B-A-C"],
      ans: "B",
      sol: "`B` introduces `Arjun` (standalone noun opener). `A` locks via `He` + `deep blue paint`. `D` shows the effect of that paint (`soft blue ripples`), and `C` closes chronologically (`By sunset`). Order: `B-A-D-C`.",
    },
    {
      level: "Easy",
      q: "Arrange the word fragments P, Q, R, S into one meaningful sentence:\nP: not only saves electricity\nQ: during bright summer afternoons\nR: switching off unused lights\nS: but also reduces indoor heat",
      options: ["R-S-P-Q", "P-S-R-Q", "R-P-Q-S", "R-P-S-Q"],
      ans: "D",
      sol: "Subject gerund phrase `R` (`switching off unused lights`) starts the sentence. Correlative pair `not only ... but also` strictly locks `P-S`, and time phrase `Q` finishes cleanly. Order: `R-P-S-Q`.",
    },
    {
      level: "Easy",
      q: "Arrange sentences A-D to form a coherent paragraph:\nA: Therefore, they store extra food inside hollow tree trunks before winter arrives.\nB: During cold seasons, fresh nuts and seeds become very hard to find.\nC: Squirrels are known for planning far ahead for changing weather.\nD: This smart habit helps them survive long months of freezing snow.",
      options: ["C-B-A-D", "B-C-A-D", "C-A-B-D", "C-B-D-A"],
      ans: "A",
      sol: "`C` introduces the general topic (`Squirrels...`). `B` explains the winter challenge. `A` gives the effect (`Therefore, they store...`), and `D` concludes with `This smart habit`. Order: `C-B-A-D`.",
    },
    {
      level: "Easy",
      q: "Arrange sentences A-D to form a coherent paragraph:\nA: The WHO advises washing hands with soap for at least twenty seconds.\nB: The World Health Organization (WHO) publishes simple hygiene steps for families.\nC: Following this quick routine lowers the spread of common seasonal germs.\nD: Clean hands remain one of the easiest defenses against everyday infections.",
      options: ["B-D-A-C", "D-A-B-C", "D-B-A-C", "A-B-D-C"],
      ans: "C",
      sol: "`D` states the broad opening claim. `B` introduces the full name and acronym `(WHO)`, locking `B-A` (`The WHO`). `C` points back to the twenty-second wash with `this quick routine`. Order: `D-B-A-C`.",
    },
    {
      level: "Medium",
      q: "Arrange the word fragments P, Q, R, S into one meaningful sentence:\nP: who had trained for months\nQ: the young swimmer\nR: won the district relay medal\nS: with a calm final sprint",
      options: ["Q-R-P-S", "Q-P-R-S", "P-Q-R-S", "Q-P-S-R"],
      ans: "B",
      sol: "Subject `Q` (`the young swimmer`) must be followed directly by its relative clause `P` (`who had trained for months`). Then comes main verb `R` (`won the district relay medal`) and manner `S` (`with a calm final sprint`). Order: `Q-P-R-S`.",
    },
    {
      level: "Medium",
      q: "Arrange sentences A-D to form a coherent paragraph:\nA: It is a method of growing crops in stacked trays using nutrient-rich water instead of soil.\nB: As a result, leafy greens can be harvested year-round inside small city buildings.\nC: Why are more urban farms turning to vertical hydroponics?\nD: Because the trays stand vertically, growers use far less floor space and water.",
      options: ["A-C-D-B", "C-D-A-B", "C-A-B-D", "C-A-D-B"],
      ans: "D",
      sol: "Question-Answer lock: `C` asks why farms use vertical hydroponics, and `A` defines `It`. `D` explains the benefit of stacked vertical trays (`Because...`), leading to final result `B` (`As a result...`). Order: `C-A-D-B`.",
    },
    {
      level: "Medium",
      q: "Arrange the word fragments P, Q, R, S into one meaningful sentence:\nP: who designed the city bridge\nQ: was warmly honored by\nR: the entire engineering council\nS: the retired civil architect",
      options: ["S-P-Q-R", "S-Q-P-R", "R-Q-S-P", "P-S-Q-R"],
      ans: "A",
      sol: "Subject `S` (`the retired civil architect`) links immediately to `P` (`who designed the city bridge`). Passive verb `Q` (`was warmly honored by`) bridges directly to agent `R` (`the entire engineering council`). Order: `S-P-Q-R`.",
    },
    {
      level: "Medium",
      q: "Arrange sentences A-D to form a coherent paragraph:\nA: From these conversations, Patel learned that clinics lacked cold storage for medicines.\nB: Dr. Kavita Patel spent six winters visiting remote mountain villages.\nC: Her low-cost clay cooler now serves forty clinics without needing electricity.\nD: During those journeys, she spoke closely with village nurses about daily challenges.",
      options: ["A-B-D-C", "B-A-D-C", "B-D-A-C", "D-B-A-C"],
      ans: "C",
      sol: "`B` introduces full name `Dr. Kavita Patel` and `six winters`. `D` links via `those journeys, she spoke closely`. `A` links directly via `these conversations` and surname `Patel`. `C` closes with `Her low-cost clay cooler`. Order: `B-D-A-C`.",
    },
    {
      level: "Medium",
      q: "Arrange the word fragments P, Q, R, S into one meaningful sentence:\nP: despite facing\nQ: the launch deadline with calm focus\nR: the small software team met\nS: several unexpected bugs,",
      options: ["P-R-S-Q", "P-S-R-Q", "R-Q-P-S", "S-P-R-Q"],
      ans: "B",
      sol: "Opening concession `P` (`despite facing`) needs its noun `S` (`several unexpected bugs,`), whose trailing comma forces it before main clause `R` (`the small software team met`), ending with object `Q`. Order: `P-S-R-Q`.",
    },
    {
      level: "Medium",
      q: "Arrange sentences A-D to form a coherent paragraph:\nA: A new community bakery opened on Maple Street with just two small ovens.\nB: However, a heavy monsoon leak damaged half of its flour stock within a week.\nC: With neighbors lending dry storage, the bakery reopened stronger the next Monday.\nD: The bakery quickly drew morning crowds eager for warm whole-wheat loaves.",
      options: ["D-A-B-C", "A-B-D-C", "A-D-C-B", "A-D-B-C"],
      ans: "D",
      sol: "`a -> the` lock puts `A` (`A new community bakery`) first and `D` (`The bakery`) next showing early success. `B` flips that positive mood with `However`, and `C` resolves the leak with `dry storage`. Order: `A-D-B-C`.",
    },
    {
      level: "Medium",
      q: "Arrange the word fragments P, Q, R, S into one meaningful sentence:\nP: before submitting the final draft\nQ: to double-check every figure\nR: students are advised\nS: in the summary table",
      options: ["R-Q-S-P", "R-S-Q-P", "Q-R-S-P", "R-Q-P-S"],
      ans: "A",
      sol: "Main clause `R` (`students are advised`) connects to infinitive `Q` (`to double-check every figure`), place modifier `S` (`in the summary table`), and closing time phrase `P` (`before submitting the final draft`). Order: `R-Q-S-P`.",
    },
    {
      level: "Hard",
      q: "Arrange sentences A-E to form a coherent paragraph:\nA: Yet these tiny organisms carry out photosynthesis and supply nearly half of Earth's oxygen.\nB: Most people picture dense tropical forests whenever they hear about oxygen production.\nC: Protecting ocean cleanliness is therefore vital for keeping global air breathable.\nD: Beyond releasing oxygen, they also form the starting link of most marine food webs.\nE: In reality, microscopic drifting algae called phytoplankton perform a huge share of that work.",
      options: ["B-A-E-D-C", "E-B-A-D-C", "B-E-A-D-C", "B-E-D-A-C"],
      ans: "C",
      sol: "`B` states the common image (`tropical forests`). `E` pivots with `In reality`, introducing `phytoplankton` (`that work` = oxygen production). `A` points back with `these tiny organisms` + `oxygen`. `D` extends `Beyond releasing oxygen` -> MUST follow `A`. `C` concludes with `therefore`. Order: `B-E-A-D-C`.",
    },
    {
      level: "Hard",
      q: "Arrange the word fragments P, Q, R, S into one meaningful sentence:\nP: that had drifted offshore,\nQ: the coast guard towed it safely\nR: back toward the calm harbor\nS: after locating the fishing boat",
      options: ["S-Q-P-R", "S-P-Q-R", "Q-R-S-P", "P-S-Q-R"],
      ans: "B",
      sol: "`S` (`after locating the fishing boat`) introduces the noun defined by `P` (`that had drifted offshore,`). The comma after `offshore,` leads directly into main clause `Q` (`towed it safely`, with `it` = the boat), finishing with `R`. Order: `S-P-Q-R`.",
    },
    {
      level: "Hard",
      q: "Arrange sentences A-E to form a coherent paragraph:\nA: Still, carrying sacks of heavy coins proved risky, pushing merchants toward paper notes.\nB: Over centuries, governments standardized those private notes into official national currency.\nC: Early traders relied on barter, swapping grain, salt, or cloth directly in marketplaces.\nD: Today, digital wallets carry that long evolution of payment one step further.\nE: As trade expanded across distant cities, direct swapping grew clumsy, so metal coins emerged.",
      options: ["C-A-E-B-D", "E-C-A-B-D", "C-E-B-A-D", "C-E-A-B-D"],
      ans: "D",
      sol: "Follow the unbroken keyword chain: `barter/swapping` (`C`) -> `direct swapping -> metal coins` (`E`) -> `heavy coins -> paper notes` (`A`) -> `those private notes -> national currency` (`B`) -> `Today, digital wallets` (`D`). Order: `C-E-A-B-D`.",
    },
    {
      level: "Hard",
      q: "Arrange sentences A-E to form a coherent paragraph:\nA: Such quick mental checks prevent careless blunders that cost easy marks.\nB: Once finished, however, many rush to submit the screen without reviewing a single item.\nC: Ultimately, a calm two-minute audit beats frantic guessing during the final bell.\nD: Careful test-takers spend time practicing formulas and mastering difficult passages.\nE: During those overlooked final minutes, they miss dropped minus signs and misread words.",
      options: ["D-B-E-A-C", "D-E-B-A-C", "B-D-E-A-C", "D-B-A-E-C"],
      ans: "A",
      sol: "`D` introduces `Careful test-takers`. `B` pivots (`Once finished, however, many rush... without reviewing`). `E` locks directly to `without reviewing` via `those overlooked final minutes`. `A` calls reviewing `Such quick mental checks`, and `C` closes (`Ultimately`). Order: `D-B-E-A-C`.",
    },
    {
      level: "Hard",
      q: "Arrange the word fragments P, Q, R, S into one meaningful sentence:\nP: neither heavy traffic\nQ: before the morning chime\nR: because they left early,\nS: nor sudden rain delayed them",
      options: ["R-S-P-Q", "P-R-S-Q", "R-P-S-Q", "R-P-Q-S"],
      ans: "C",
      sol: "Reason clause `R` (`because they left early,`) ends with a comma, leading into correlative pair `neither ... nor` (`P` then `S`: `neither heavy traffic nor sudden rain delayed them`), ending with time phrase `Q`. Order: `R-P-S-Q`.",
    },
    {
      level: "Hard",
      q: "Arrange sentences A-E to form a coherent paragraph:\nA: The sensor measures soil dryness and alerts a solar valve to release water slowly.\nB: Farmers report steadier harvests while cutting their seasonal water bills sharply.\nC: To fight this waste, engineers designed an automated drip-irrigation kit.\nD: As a result, moisture reaches plant roots directly instead of evaporating under noon heat.\nE: Traditional flood watering loses nearly half its flow to runoff and sunlight.",
      options: ["C-E-A-D-B", "E-C-A-D-B", "E-A-C-D-B", "E-C-D-A-B"],
      ans: "B",
      sol: "`E` states the problem (`loses nearly half its flow`). `C` points back with `this waste` and introduces `drip-irrigation kit`. `A` explains `The sensor` inside that kit. `D` gives the direct effect (`As a result, moisture reaches...`), and `B` closes with farmer results. Order: `E-C-A-D-B`.",
    },
    {
      level: "Hard",
      q: "Arrange sentences A-E to form a coherent paragraph:\nA: That brief silence often lets a quiet teammate share the breakthrough idea.\nB: Yet research on group talks shows that filling every second stifles reflection.\nC: In lively meetings, people frequently feel pressured to speak the instant another stops.\nD: Even a deliberate three-second pause lowers tension and signals genuine listening.\nE: Skilled facilitators solve this by welcoming short gaps after tricky questions.",
      options: ["C-E-B-D-A", "B-C-E-D-A", "C-B-D-E-A", "C-B-E-D-A"],
      ans: "D",
      sol: "`C` introduces the habit (`speak the instant another stops`). `B` flips with `Yet` (`filling every second stifles reflection`). `E` replies `solve this by welcoming short gaps`. `D` specifies `deliberate three-second pause`, and `A` calls it `That brief silence`. Order: `C-B-E-D-A`.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.95,
      headers: ["Format / Step", "Core Clue", "Instant Check"],
      rows: [
        ["PQRS Word Order", "Subject + Verb + Object + Modifier", "Keep `who/which/that` glued to its noun; keep `neither...nor` & `not only...but also` ordered"],
        ["Opener Selection", "Standalone noun, fact, or question", "Reject sentences starting with `He`, `They`, `This`, `Such`, `However`, `Therefore`"],
        ["Mandatory Pairs", "Noun->Pronoun, Full Name->Last Name, Acronym->Short", "Also check `a/an -> the`, `Question -> Answer`, `Cause -> Effect`"],
        ["Final Read Check", "Smooth timeline & keyword chain", "Every sentence links backward cleanly and the closing sentence feels complete"],
      ],
      colWidths: [22, 34, 44],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "60-Second Pre-Test Check",
      items: [
        "Always check option prefixes and suffixes first -- if options only differ between 2 openers, test only those two.",
        "Hunt `this/these/such + noun` before anything else; it acts like superglue between two adjacent sentences.",
        "Re-read the chosen order start to finish once before locking your answer.",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 18: VA_18_Sentence_Completion.pdf (20 MCQs)
// ===========================================================================

const VA_18 = {
  filename: "VA_18_Sentence_Completion.pdf",
  moduleTag: "MODULE 18",
  folderLabel: "18. Sent. Completion",
  title: "Sentence Completion",
  subtitle: "Predict the exact logic, tone, and intensity of missing words or clauses using contrast, restatement, and punctuation clues.",
  keyOutcomes: [
    "Predict your own plain word or phrase BEFORE checking the four answer choices to avoid trap words.",
    "Decode contrast vs continuation triggers, colon/semicolon restatements, and appositive definitions.",
    "Match both polarity (+ / -) and intensity/degree (mild vs strong) when choosing close synonyms.",
    "Eliminate double-blank pairs rapidly and solve clause/tail completions with exact cause-contrast logic.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Treat every sentence like a math equation in words: punctuation, triggers, and tone tell you the exact missing piece.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "A **Sentence Completion** question gives you an incomplete sentence (one word blank, two word blanks, or a missing ending clause) and asks you to pick the **single most logical completion**. Unlike everyday vocabulary guesses, the sentence itself **already contains the answer's definition** -- hidden behind a colon (`:`), a semicolon (`;`), a contrast word (`although`, `far from`), or a cause-effect chain (`because`, `unless`). Your job is to **decode the sentence blueprint first**, predict a plain word in your head, and only then look at options A-D.",
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Analogy: Reading the Blueprint Before Picking the Brick",
      text: "If you test options one by one right away, your brain suffers **confirmation bias** -- a fancy word sounds 'smart' and tricks you. Cover the options mentally, read the **clue half** of the sentence, decide whether the blank wants a **same (+/+)** or **opposite (+/-)** idea and how strong it must be, and THEN pick the brick that snaps right into the gap.",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 70,
      title: "5-Step Contextual Completion Flow",
      note: "Predicting your own plain word takes 3 seconds and prevents trap distractors from hijacking your thinking.",
      steps: [
        { tag: "STEP 1", title: "Hide Options", sub: "Read full sentence first" },
        { tag: "STEP 2", title: "Spot Signal", sub: "Pivot, colon :, ;, or cause" },
        { tag: "STEP 3", title: "Predict Own Word", sub: "Use simple + / - word", highlight: true },
        { tag: "STEP 4", title: "Check Degree", sub: "Mild vs extreme tone" },
        { tag: "STEP 5", title: "Cut & Re-read", sub: "Confirm smooth logic" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Sentence-logic formulas for restatement, pivots, intensity grading, and hidden negative words.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Punctuation Restatement Rule",
          formula: "Idea 1  [:  or  ;  or  -- ... --]  Idea 2  =>  Restate / Define / Exemplify",
          why: "A colon (`:`), semicolon (`;`), or pair of dashes (`--`) acts like an equals sign (`=`). The second half explains the exact word needed in the first.",
        },
        {
          name: "Contrast Pivot Rule",
          formula: "Clause (+)  +  [Although / Despite / Rather than / Far from]  ->  Clause (-)",
          why: "Pivot markers force the two halves to point in opposite directions. A positive setup demands a negative blank (and vice versa).",
        },
        {
          name: "Cause-Effect & Clause Rule",
          formula: "[Because / Since / Therefore / Thus]  ->  Same Logic  |  [Unless / Otherwise]  ->  Opposite Result",
          why: "For missing ending clauses, check whether the result naturally follows the condition (`Since X matched, Y had no effect`) or warns of failure (`Unless repaired, plants dry out`).",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "formulas",
      items: [
        {
          name: "Degree & Intensity Match",
          formula: "Not merely [mild word]; completely [STRONG WORD]",
          why: "`not merely tired; completely ___` rejects `bored` or `sleepy` and demands an extreme match like `exhausted`.",
        },
        {
          name: "Double-Blank Elimination Rule",
          formula: "Lock easiest blank -> Eliminate 2-3 pairs -> Check relationship (+/+ or +/-)",
          why: "Never test both words at once mentally. Solving just one locked blank destroys most wrong pairs immediately.",
        },
      ],
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "Hidden Negatives That Silently Flip Meaning",
      text: "Words like **`hardly`, `barely`, `scarcely`, `seldom`, `rarely`, `little`, `few`, `without`, `unless`, `fail to`, and `far from`** act like minus signs (`-`) even without the word `not`. Always circle them mentally before deciding blank polarity!",
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Trigger tables for contrast vs continuation, punctuation clues, and wrong-vs-right comparison cards.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Contrast vs Continuation Triggers",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.25,
      headers: ["Signal Type", "Trigger Words", "Effect on Blank"],
      rows: [
        ["Contrast (Flip)", "although, even though, though, yet, whereas, despite, instead of, rather than, far from", "Opposite polarity (+ <-> -)"],
        ["Continuation", "and, also, moreover, furthermore, likewise, similarly, in fact", "Same polarity (+ -> + or - -> -)"],
        ["Cause -> Effect", "because, since, therefore, consequently, hence, thus, as a result", "Logical outcome matches cause"],
        ["Degree Escalation", "not merely...but, even, completely, utterly, thoroughly", "Stronger intensity of same mood"],
        ["Conditional", "unless, provided that, otherwise, only if", "Check flipped warning vs guarantee"],
      ],
      colWidths: [25, 45, 30],
    },
    {
      type: "heading",
      text: "Type B: Punctuation Restatement Blueprints",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.25,
      headers: ["Pattern", "Logical Job", "Quick Clue"],
      rows: [
        ["Word + `:` + explanation", "Colon defines/illustrates", "Copy meaning right after `:`"],
        ["Clause + `;` + restatement", "Semicolon acts like `=`", "Second clause mirrors first"],
        ["Noun + `-- phrase --`", "Appositive definition", "Read dashes like `meaning...`"],
        ["`A, not B` / `X rather than Y`", "Direct antonym frame", "Plug exact opposite of B/Y"],
      ],
      colWidths: [34, 32, 34],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Type C: Weak vs Logical Contextual Completion Cards",
      red: true,
    },
    {
      type: "grammar",
      items: [
        {
          wrong: "The guide was **concise**: every chapter ran for ==forty dense pages==.",
          right: "The guide was **concise**: every chapter fit on ==one clear page==.",
          why: "A colon (`:`) works like `=`. `Concise` means brief and compact, so the explanation after `:` must match that meaning.",
        },
        {
          wrong: "Riya is thoroughly **punctual**; she ==rarely arrived on time==.",
          right: "Riya is thoroughly **punctual**; she ==never arrived late==.",
          why: "Semicolon mirrors the first clause. `Punctual` (+) requires arriving on time (never late).",
        },
        {
          wrong: "Dense fog covered the harbor, so captains could ==clearly== spot the buoy.",
          right: "Dense fog covered the harbor, so captains could ==barely== spot the buoy.",
          why: "`so` keeps cause-and-effect consistent: heavy fog (-) limits visibility (`barely`, a hidden negative).",
        },
        {
          wrong: "She was not merely annoyed; she was mildly ==pleased==.",
          right: "She was not merely annoyed; she was completely ==furious==.",
          why: "Degree escalation: `not merely` demands a **stronger** word in the exact same negative mood.",
        },
        {
          wrong: "Far from ==calming== the crowd, the loud rumor ==soothed== their fears.",
          right: "Far from ==calming== the crowd, the loud rumor ==inflamed== their fears.",
          why: "`Far from X, Y` forces strong opposition between blank 1 and blank 2.",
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
      subtitle: "Six worked completions covering punctuation clues, pivots, double blanks, intensity, and clause endings.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Colon Restatement Clue",
          level: "Easy",
          q: "Complete the sentence: 'The coach favored a **methodical** drill: players practiced each footwork step in a strict, ____ sequence.' (options: chaotic, orderly, reckless, noisy)",
          steps: [
            "Step 1: Spot the colon (`:`) -> everything after it explains `methodical`.",
            "Step 2: Predict your own plain word right next to `strict`: `organized` / `systematic`.",
            "Step 3: Match options -> only `orderly` matches `methodical` and `strict`.",
          ],
          ans: "orderly",
        },
        {
          title: "Semicolon Polarity Lock",
          level: "Easy",
          q: "Complete the sentence: 'The antique vase was remarkably **fragile**; even a gentle bump could ____ it.' (options: reinforce, shatter, polish, weigh)",
          steps: [
            "Step 1: Semicolon (`;`) works like an equals sign (`=`) continuing the idea of `fragile` (easily broken).",
            "Step 2: Predict own word: `break` or `crack`.",
            "Step 3: Match options -> `shatter` fits; `reinforce` is the exact opposite.",
          ],
          ans: "shatter",
        },
        {
          title: "Direct Antonym Frame (`rather than`)",
          level: "Medium",
          q: "Complete the sentence: 'The mayor asked for a ____ timeline rather than an overly optimistic promise.' (options: realistic, fanciful, vague, reckless)",
          steps: [
            "Step 1: Spot `rather than` -> sets up direct contrast against `overly optimistic` (unreasonably rosy).",
            "Step 2: Predict own word: `practical` / `grounded` / `honest`.",
            "Step 3: Eliminate `fanciful`, `vague`, `reckless` -> `realistic` is the exact contrast.",
          ],
          ans: "realistic",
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
          title: "Double-Blank Anchor Method",
          level: "Medium",
          q: "Fill both blanks: 'Although the startup's first prototype looked ____, the final device proved surprisingly ____.' (options: clumsy, sleek | polished, broken | sturdy, fragile | bulky, heavy)",
          steps: [
            "Step 1: Spot `Although` -> Blanks 1 and 2 must contrast (+ <-> -).",
            "Step 2: Eliminate same-direction pair `bulky, heavy` (-, -).",
            "Step 3: Notice `proved surprisingly`: usually introduces a positive twist after an awkward first try -> `clumsy, sleek` (- -> +) beats gloomy reversals!",
          ],
          ans: "clumsy, sleek",
        },
        {
          title: "Hidden Negative + Intensity",
          level: "Hard",
          q: "Complete the sentence: 'Because the hiker had **scarcely** rested all week, the steep climb left her ____.' (options: energized, refreshed, winded, eager)",
          steps: [
            "Step 1: Circle hidden negative `scarcely` (`scarcely rested` = almost NO rest -> MINUS!).",
            "Step 2: `Because` preserves cause-and-effect -> steep climb + no rest = tired/out of breath (-).",
            "Step 3: Eliminate positive options (`energized`, `refreshed`, `eager`) -> `winded` fits precisely.",
          ],
          ans: "winded",
        },
        {
          title: "Clause / Tail Completion (`Unless`)",
          level: "Hard",
          q: "Complete the sentence: 'Unless the team verifies every sensor reading before launch, ____.' (options: the mission will celebrate early | faulty data could distort the entire test | the lab roof will grow taller | calm skies will clear automatically)",
          steps: [
            "Step 1: `Unless` = `If ... NOT`. So the tail must state the **negative consequence** of skipping verification.",
            "Step 2: Keep topic relevant to `sensor reading` and `test`.",
            "Step 3: Only `faulty data could distort the entire test` gives a logical, topic-matched risk.",
          ],
          ans: "faulty data could distort the entire test",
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
      subtitle: "High-speed elimination tactics for single blanks, double blanks, and full clause endings.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Predict first, peek second:** Form one simple everyday word (`brief`, `angry`, `clear`) before looking at A-D.",
        "**Treat `:`, `;`, and `--` as `=`:** Whatever appears right beside those marks literally defines the missing blank.",
        "**Circle minus words:** Mark `hardly`, `barely`, `scarcely`, `without`, `unless`, and `far from` so you never miss a flip.",
        "**Anchor the clearer blank:** In double blanks, test Blank 2 first whenever its context clue is shorter or sharper.",
        "**Check intensity last:** When two words share polarity, pick the one matching `merely` (mild) vs `completely` (strong).",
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
        "**Chasing fancy vocabulary:** A rare word is WRONG if its exact polarity or tone misses the sentence clue.",
        "**Missing half of a double blank:** One tempting word does not rescue a partner word that breaks contrast or collocation.",
        "**Ignoring degree words:** Picking `tired` instead of `exhausted` after `not merely ...; completely` loses easy marks.",
        "**Choosing off-topic clause tails:** In clause completions, discard options that introduce random unrelated ideas.",
        "**Forgetting tone consistency:** Keep a calm formal sentence formal, and a warning sentence focused on risk/outcome.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.95,
      headers: ["Trigger / Pattern", "Hidden Logic", "Fast Elimination Move"],
      rows: [
        ["`:` / `;` / `-- appositive --`", "Restatement or definition (`=`)", "Copy meaning directly from the explained half"],
        ["`Although / Despite / Yet / Whereas`", "Contrast pivot (flip +/-)", "Eliminate options sharing the clue's polarity"],
        ["`Far from X, Y` / `Rather than X, Y`", "Strong opposition", "Lock opposite actions or moods for X and Y"],
        ["`not merely X; completely Y`", "Intensity escalation", "Reject mild words; pick the stronger degree match"],
        ["`hardly / barely / scarcely / unless`", "Hidden negative (`-`)", "Flip expected mood before matching options"],
        ["`Since / Because / Therefore`", "Direct cause-and-effect", "Match both logical outcome AND sentence topic"],
      ],
      colWidths: [34, 30, 36],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Complete the sentence: 'The manual favored a **concise** style: every rule was expressed in a single ____ sentence.'",
      options: ["brief", "tangled", "lengthy", "noisy"],
      ans: "A",
      sol: "The colon (`:`) acts as an equals sign defining `concise` (short and clear). Only `brief` restates `concise`; `lengthy` contradicts it.",
    },
    {
      level: "Easy",
      q: "Complete the sentence: 'Because the roof tiles had cracked during the storm, rainwater began to ____ into the attic.'",
      options: ["freeze", "evaporate", "seep", "bounce"],
      ans: "C",
      sol: "`Because` signals cause and effect. Water passing slowly through cracked roof tiles describes `seep`. `Evaporate` and `bounce` do not enter an attic.",
    },
    {
      level: "Easy",
      q: "Complete the sentence: 'Although the puzzle looked ____ at first glance, the second-graders solved it in under two minutes.'",
      options: ["simple", "daunting", "playful", "tiny"],
      ans: "B",
      sol: "`Although` flips polarity. Solving it in under two minutes is easy (+), so its first impression must feel intimidating or difficult (-): `daunting`.",
    },
    {
      level: "Easy",
      q: "Complete the sentence: 'Rohan is thoroughly **punctual**; he has never once arrived ____ to a client meeting.'",
      options: ["early", "prepared", "eager", "late"],
      ans: "D",
      sol: "The semicolon mirrors `punctual` (always on time). Watch the negative `never once`: saying he has never arrived `late` restates `punctual` accurately.",
    },
    {
      level: "Easy",
      q: "Choose the most logical clause to complete the sentence: 'Unless the irrigation pump is repaired before sunrise, ____.'",
      options: [
        "the seedlings will dry out",
        "the harvest will double overnight",
        "the pipes will paint themselves",
        "the clouds will vanish quickly",
      ],
      ans: "A",
      sol: "`Unless` means `if not`. Skipping pump repair produces a negative farm consequence directly tied to watering: `the seedlings will dry out`.",
    },
    {
      level: "Easy",
      q: "Complete the sentence: 'The cafe serves fresh herbal tea; moreover, its staff greets every visitor ____.'",
      options: ["rudely", "hastily", "warmly", "silently"],
      ans: "C",
      sol: "`Moreover` continues the positive, welcoming tone (`fresh herbal tea`). Only the positive adverb `warmly` fits cleanly after `greets every visitor`.",
    },
    {
      level: "Medium",
      q: "Fill both blanks: 'Instead of offering a ____ excuse, the pilot gave a ____ account of the engine warning.'",
      options: [
        "candid, vague",
        "lame, transparent",
        "clear, dishonest",
        "brief, noisy",
      ],
      ans: "B",
      sol: "`Instead of` demands contrast between a weak/bad excuse (-) and an honest/clear account (+). `lame, transparent` matches both contrast and natural collocations (`lame excuse`, `transparent account`).",
    },
    {
      level: "Medium",
      q: "Complete the sentence: 'A **pragmatic** planner -- someone focused strictly on ____ results -- rarely chases flashy trends.'",
      options: ["imaginary", "secret", "accidental", "practical"],
      ans: "D",
      sol: "The dashes (`-- ... --`) frame an appositive definition of `pragmatic`. Predict `real-world / workable` -> `practical` matches perfectly.",
    },
    {
      level: "Medium",
      q: "Complete the sentence: 'Whereas the outer hallway felt chilly and echoing, the reading lounge remained ____ and quiet.'",
      options: ["cozy", "drafty", "hollow", "rowdy"],
      ans: "A",
      sol: "`Whereas` signals direct contrast. `chilly and echoing` (-) flips to warm and comfortable (+) paired with `and quiet` -> `cozy`.",
    },
    {
      level: "Medium",
      q: "Complete the sentence: 'Because the streetlights had failed, drivers could ____ see the lane markings ahead.'",
      options: ["clearly", "proudly", "barely", "eagerly"],
      ans: "C",
      sol: "`Because` keeps cause and effect aligned: failed streetlights (-) mean visibility drops sharply. Only the hidden negative `barely` (almost not) fits.",
    },
    {
      level: "Medium",
      q: "Choose the most logical clause to complete the sentence: 'Since all lab samples matched the control group, the scientists concluded that ____.'",
      options: [
        "the power grid had collapsed",
        "the new coating had no effect",
        "the bottles were too expensive",
        "the microscope needed paint",
      ],
      ans: "B",
      sol: "In science, matching the untreated control group means the tested change caused no measurable difference: `the new coating had no effect`.",
    },
    {
      level: "Medium",
      q: "Complete the sentence: 'After three sleepless nights on the road, Priya was not merely tired; she was completely ____.'",
      options: ["alert", "restless", "bored", "exhausted"],
      ans: "D",
      sol: "Degree escalation! `not merely tired; completely ___` demands a much stronger form of fatigue -> `exhausted`.",
    },
    {
      level: "Medium",
      q: "Complete the sentence: 'The curator prized **authentic** artifacts; every bowl in the case had to be ____ rather than a modern copy.'",
      options: ["genuine", "counterfeit", "fragile", "ordinary"],
      ans: "A",
      sol: "Both semicolon restatement (`authentic`) AND `rather than a modern copy` point directly to `original / real` -> `genuine`.",
    },
    {
      level: "Hard",
      q: "Fill both blanks: 'Far from ____ the skeptical audience, the vague charts only ____ their doubts about the budget.'",
      options: [
        "worrying, cured",
        "ignoring, erased",
        "reassuring, deepened",
        "convincing, ended",
      ],
      ans: "C",
      sol: "`vague charts` (-) must worsen doubts -> anchor Blank 2 as negative (`deepened`). `Far from X, Y` forces Blank 1 to oppose worsening doubts -> `reassuring` (`reassuring, deepened`).",
    },
    {
      level: "Hard",
      q: "Fill both blanks: 'While the young apprentice remained ____ in her first trial, the seasoned baker stayed ____ under pressure.'",
      options: [
        "steady, nervous",
        "hesitant, composed",
        "calm, frantic",
        "reckless, clumsy",
      ],
      ans: "B",
      sol: "`While` contrasts beginner (`first trial`) vs expert (`seasoned baker`). Expect uncertain (-) -> calm (+): `hesitant, composed`. Options A and C flip the roles backwards.",
    },
    {
      level: "Hard",
      q: "Fill both blanks: 'A truly ____ editor does not merely fix typos; she also ____ unclear logic into crisp prose.'",
      options: [
        "careless, tangles",
        "hasty, hides",
        "timid, deletes",
        "diligent, shapes",
      ],
      ans: "D",
      sol: "Turning `unclear logic into crisp prose` is a positive improvement (`shapes`). Only a thorough, hardworking editor (`diligent`) earns that praise (`diligent, shapes`).",
    },
    {
      level: "Hard",
      q: "Complete the sentence: 'The policy drew sharp criticism for its ____: rules changed so frequently that small shops could never plan ahead.'",
      options: ["inconsistency", "generosity", "clarity", "patience"],
      ans: "A",
      sol: "The colon explains the exact flaw: `rules changed so frequently` means the policy lacked stability and predictability -> `inconsistency`.",
    },
    {
      level: "Hard",
      q: "Complete the sentence: 'Despite holding a ____ lead in the first half, the team lost focus and suffered a stunning defeat.'",
      options: ["narrow", "fragile", "commanding", "doubtful"],
      ans: "C",
      sol: "For a defeat to feel `stunning` despite leading (`Despite`), the earlier lead must have been huge and secure (+): `commanding`. Losing a `narrow` or `fragile` lead is not stunning.",
    },
    {
      level: "Hard",
      q: "Fill both blanks: 'Though the report sounded ____ on paper, its unverified numbers made investors ____ to commit funds.'",
      options: [
        "dismal, eager",
        "promising, reluctant",
        "alarming, thrilled",
        "hollow, careless",
      ],
      ans: "B",
      sol: "Anchor Blank 2: `unverified numbers` (-) make cautious investors unwilling (`reluctant`). `Though` flips Blank 1 to positive (`promising`). Result: `promising, reluctant`.",
    },
    {
      level: "Hard",
      q: "Choose the most logical clause to complete the sentence: 'Even though the coastal road offers breathtaking cliff views, ____.'",
      options: [
        "tourists enjoy taking sunset photos there",
        "every driver prefers scenic highways",
        "sea breezes feel refreshing in summer",
        "frequent landslides make it risky during heavy rains",
      ],
      ans: "D",
      sol: "`Even though` introduces a positive feature (`breathtaking cliff views`), so the main clause MUST state a contrasting downside/warning: `frequent landslides make it risky during heavy rains`.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.95,
      headers: ["Clue Family", "Key Signal Words / Marks", "Winning Strategy"],
      rows: [
        ["Restatement (`=`)", "`:`, `;`, `-- appositive --`", "Mirror the meaning given in the explained clause"],
        ["Contrast Flip", "`although`, `yet`, `whereas`, `despite`, `far from`, `rather than`", "Reverse polarity (+ <-> -) immediately"],
        ["Hidden Negatives", "`hardly`, `barely`, `scarcely`, `seldom`, `without`, `unless`", "Tag as MINUS (`-`) before eliminating choices"],
        ["Degree & Clause", "`not merely...completely`, `Since...`, `Unless...`", "Match intensity (mild vs strong) and stay strictly on topic"],
      ],
      colWidths: [22, 42, 36],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "60-Second Pre-Test Check",
      items: [
        "Predict one plain word BEFORE reading options A-D so fancy distractors cannot sway you.",
        "In double blanks, anchor on whichever blank has the sharper clue and cut 2-3 wrong pairs in one pass.",
        "Re-read the finished sentence once to confirm polarity, intensity, grammar, and tone all align.",
      ],
    },
  ],
};

// ===========================================================================
// MODULE 19: VA_19_Cloze_Test.pdf (20 MCQs across TWO 10-blank passages!)
// ===========================================================================

const WORKED_PASSAGE_5 =
  "Many crowded neighborhoods face water shortages every summer, **(1)** seasonal storms often drop heavy rain across rooftops. Instead of letting that runoff vanish into street drains, community groups **(2)** simple pipes and filters to direct it into underground tanks. **(3)** stored properly, clean rainwater reduces pressure on municipal supply lines for months. The method also protects streets **(4)** sudden flooding during intense downpours. Over time, residents discover that small local habits can **(5)** lasting citywide change.";

const PRACTICE_PASSAGE_1 =
  "**Passage 1 (Blanks 1 to 10) -- Reviving Urban Rooftop Gardens:** Across busy cities, unused concrete roofs are steadily transforming **(1)** lively green gardens. Volunteers fill lightweight trays with soil and **(2)** herbs, tomatoes, and leafy greens suited to bright sunlight. These raised beds cool the floors beneath them; **(3)**, apartments use less energy on electric fans during hot afternoons. Rooftop plants also **(4)** urban rainwater, slowing down runoff before it overwhelms street drains. **(5)**, maintaining a sky-high garden requires careful planning and regular attention. Growers must check roof strength first so the wet soil stays **(6)** within safe weight limits. Many teams install simple drip timers to **(7)** water evenly without wasting a single drop. **(8)** offering fresh local produce, these shared spaces bring distant neighbors together. Children learn firsthand how food grows, **(9)** older residents enjoy quiet evenings surrounded by greenery. Ultimately, turning bare roofs into small farms proves that crowded cities can grow **(10)** and healthier at the same time.";

const PRACTICE_PASSAGE_2 =
  "**Passage 2 (Blanks 11 to 20) -- Why Sleep Shapes Memory and Focus:** Many students treat sleep as lost study time, **(11)** the brain stays remarkably active throughout every night. While the body rests deeply, neural circuits replay new lessons and **(12)** fragile short-term notes into durable memories. Scientists who compare rested learners with tired peers find a **(13)** gap in problem-solving speed. Tired minds struggle to filter out **(14)** details, making simple arithmetic or careful reading far harder. **(15)**, a single full night of rest restores attention and steadies emotional balance. Consistent bedtimes matter too, **(16)** the body's internal clock responds strongly to predictable rhythms. Bright phone screens before bed delay natural drowsiness by **(17)** signals meant for nighttime recovery. Students who silence devices an hour early usually fall asleep more **(18)** than those who scroll late. Rather than cramming past midnight, top learners rely **(19)** steady daytime review followed by calm rest. In the end, protecting sleep is not laziness; it is a smart **(20)** in clearer thinking.";

const VA_19 = {
  filename: "VA_19_Cloze_Test.pdf",
  moduleTag: "MODULE 19",
  folderLabel: "19. Cloze Test",
  title: "Cloze Test",
  subtitle: "Fill multi-blank passages accurately using full-passage gist, grammar slot typing, collocations, and cross-sentence transitions.",
  keyOutcomes: [
    "Skim the entire passage first to lock its main topic, tense, voice, and overall tone before answering Blank 1.",
    "Identify each blank's exact grammar slot (noun, verb, adjective, adverb, preposition, or connector) in seconds.",
    "Use cross-sentence transitions, pronoun chains, and fixed collocations to eliminate plausible-sounding traps.",
    "Re-read the completed paragraph smoothly from start to finish to verify coherence, parallelism, and flow.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "In a Cloze Test, blanks never live alone -- the sentences before and after whisper the exact answer.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "A **Cloze Test** is a connected paragraph with numbered blanks (usually 5 or 10). Beginners often rush straight to Blank 1 and read only the five words around it -- a huge mistake! Because every blank belongs to **one continuous story**, a clue for Blank 2 might sit inside Sentence 4, and the **tense** (present vs past) is locked across the whole passage. Always **skim the entire paragraph in 20 seconds first** to grab its gist, mood (+ / -), and timeline.",
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Analogy: Replacing Missing Bricks in One Wall",
      text: "If you drop a red brick into a smooth white stone wall, it stands out immediately. Every blank choice must match **four walls** simultaneously: (1) **Gist** (same topic), (2) **Grammar slot** (noun/verb/adj/adv/prep), (3) **Tense & tone** (matches neighbors), and (4) **Collocation** (sounds natural together, like `rely on`, `transform into`).",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 70,
      title: "5-Step Cloze Test Strategy",
      note: "Reading the whole passage first adds only 20 seconds and routinely saves 2-3 tricky transition and tense blanks!",
      steps: [
        { tag: "STEP 1", title: "Skim Full Passage", sub: "Catch gist, topic & mood" },
        { tag: "STEP 2", title: "Lock Tense & Tone", sub: "Past/present; formal?" },
        { tag: "STEP 3", title: "Tag Grammar Slot", sub: "N / V / Adj / Adv / Prep", highlight: true },
        { tag: "STEP 4", title: "Read Neighbors", sub: "Check 1 sentence +/-" },
        { tag: "STEP 5", title: "Verify Coherence", sub: "Re-read completed text" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Core cloze-solving equations and the six grammar slot clues that eliminate wrong parts of speech instantly.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Gist & Tense Lock Formula",
          formula: "Dominant Passage Tense (Present / Past)  ->  Match Every Main Verb Blank",
          why: "Factual explanations stay in simple present (`transforms`, `absorbs`); historical stories stay in simple past (`built`, `arrived`). Parallel lists lock form (`fill ... and plant`).",
        },
        {
          name: "Neighbor Window Rule",
          formula: "[Previous Sentence]  +  [Blank Sentence]  +  [Next Sentence]  =>  Exact Link",
          why: "Sentence-opening transitions (`However`, `Consequently`, `Conversely`) depend 100% on comparing the sentence BEFORE with the sentence AFTER.",
        },
        {
          name: "Preposition & Collocation Lock",
          formula: "Trigger Word + Blank  (transform ___ | protect ___ | rely ___ | convert ___)",
          why: "Fixed English partnerships eliminate 3 choices fast: `transform into`, `protect from`, `rely on`, `convert into`, `filter out`.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "The 6 Grammar Slot Types",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.3,
      headers: ["Slot Type", "Nearby Signal", "Quick Example"],
      rows: [
        ["Noun", "`a / an / the + [adj] + ___`", "`a smart [investment] in`"],
        ["Verb", "Subject + `___` or `to + ___` or `and + ___`", "`fill ... and [plant]`, `to [distribute]`"],
        ["Adjective", "`a ___ + noun` or `grow ___ and healthier`", "`a [striking] gap`, `[greener]`"],
        ["Adverb", "Modifies verb / `more ___ than`", "`fall asleep more [effortlessly]`"],
        ["Preposition", "Fixed verb partner or noun location", "`transform [into]`, `rely [on]`"],
        ["Connector", "Joins clauses or starts sentence + `,`", "`[However], ...`, `..., [while] ...`"],
      ],
      colWidths: [20, 41, 39],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Cross-sentence transition clues, collocation locks, comparison cards, and the final coherence checklist.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Cross-Sentence Transitions & Parallel Clues",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.25,
      headers: ["Relationship", "Connector Words", "Test Both Sentences"],
      rows: [
        ["Contrast", "However, Yet, Conversely, Still, Even though", "Sentence A (+) <-> Sentence B (-)"],
        ["Cause -> Effect", "Consequently, Therefore, Thus, Because", "A explains WHY B happens"],
        ["Addition", "Besides (+ -ing), Moreover, Furthermore", "B adds one more benefit/fact"],
        ["Simultaneous Pair", "while, meanwhile, as", "Two actions/groups side by side"],
        ["Parallel Form", "`and` / `or` joining twins", "`fill...and plant`, `greener and healthier`"],
      ],
      colWidths: [24, 41, 35],
    },
    {
      type: "heading",
      text: "Type B: High-Frequency Cloze Phrase Locks",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.25,
      headers: ["Passage Frame", "Right Word", "Common Trap"],
      rows: [
        ["transform X `___` Y", "`into`", "`onto` / `under`"],
        ["protect X `___` flooding", "`from`", "`with` / `at`"],
        ["rely `___` steady review", "`on`", "`to` / `at` / `by`"],
        ["convert notes `___` memories", "`into`", "`with` / `for`"],
        ["stay `___` within limits", "`well`", "`poorly` / `barely`"],
      ],
      colWidths: [44, 22, 34],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Type C: Weak vs Strong Cloze Choice Cards",
      red: true,
    },
    {
      type: "grammar",
      items: [
        {
          wrong: "Volunteers **fill** trays with soil and ==planted== fresh herbs.",
          right: "Volunteers **fill** trays with soil and ==plant== fresh herbs.",
          why: "Parallel tense rule: `fill` is simple present plural, so the verb after `and` must stay `plant` (not `planted` or `plants`).",
        },
        {
          wrong: "The beds cool rooms; ==however==, apartments use less fan power.",
          right: "The beds cool rooms; ==consequently==, apartments use less fan power.",
          why: "Cool rooms leading to lower energy use is cause -> effect (same positive direction), NOT a contrast.",
        },
        {
          wrong: "==Unless== offering fresh produce, these gardens unite neighbors.",
          right: "==Besides== offering fresh produce, these gardens unite neighbors.",
          why: "`Besides + gerund (-ing)` means 'in addition to'. `Unless` expresses a negative condition and breaks grammar here.",
        },
        {
          wrong: "Students fall asleep more ==effortless== when screens stay off.",
          right: "Students fall asleep more ==effortlessly== when screens stay off.",
          why: "The slot modifies the verb phrase `fall asleep`, so only an **adverb** (`effortlessly`) fits.",
        },
      ],
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Final Paragraph Coherence Checklist",
      items: [
        "Does every main verb match the paragraph's dominant tense?",
        "Does every pronoun (`it`, `they`, `these`) agree with the noun right before it?",
        "Does the mood flip ONLY where a contrast word (`however`, `yet`, `conversely`) sits?",
      ],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples (5-Blank Worked Passage)",
      subtitle: "Skim the full 5-blank paragraph first, then solve Blanks (1) through (5) step by step.",
      fullWidth: true,
    },
    {
      type: "passage",
      title: "Worked Example Passage -- How Community Rainwater Harvesting Works (Blanks 1 to 5)",
      text: WORKED_PASSAGE_5,
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Blank (1): Contrast Connector",
          level: "Easy",
          q: "Options for (1): `because`, `even though`, `therefore`, `unless`",
          steps: [
            "Step 1: Left side = `water shortages` (-). Right side = `storms drop heavy rain` (+).",
            "Step 2: Opposite ideas inside one sentence require a contrast subordinator.",
            "Step 3: `even though` connects two full clauses showing surprise/contrast cleanly.",
          ],
          ans: "even though",
        },
        {
          title: "Blank (2): Tense-Matched Verb",
          level: "Easy",
          q: "Options for (2): `installed`, `installs`, `install`, `installing`",
          steps: [
            "Step 1: Passage uses simple present (`face`, `reduces`, `protects`, `discover`).",
            "Step 2: Subject is plural (`community groups`) -> needs base plural verb without `-s`.",
            "Step 3: Drop `installed` (past), `installs` (singular), `installing` (no helper verb).",
          ],
          ans: "install",
        },
        {
          title: "Blank (3): Condition / Time Opener",
          level: "Medium",
          q: "Options for (3): `When`, `Unless`, `Whereas`, `Until`",
          steps: [
            "Step 1: Read the reduced clause: `___ stored properly, clean rainwater reduces pressure...`.",
            "Step 2: Positive outcome (`reduces pressure`) happens under the condition of proper storage.",
            "Step 3: `When` matches cleanly (`When it is stored properly`); `Unless` flips the logic.",
          ],
          ans: "When",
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
          title: "Blank (4): Fixed Preposition Lock",
          level: "Medium",
          q: "Options for (4): `with`, `into`, `from`, `over`",
          steps: [
            "Step 1: Read the verb directly before the blank: `protects streets ___ sudden flooding`.",
            "Step 2: Fixed collocation rule: `protect [someone/something] FROM [harm/danger]`.",
            "Step 3: Only `from` matches natural English usage.",
          ],
          ans: "from",
        },
        {
          title: "Blank (5): Contextual Collocation Verb",
          level: "Hard",
          q: "Options for (5): `block`, `spark`, `shrink`, `delay`",
          steps: [
            "Step 1: After modal `can`, we need a base verb matching the positive closing tone.",
            "Step 2: `small local habits` -> `lasting citywide change` (+) means starting or inspiring change.",
            "Step 3: `spark` (trigger positive energy/change) beats negative verbs `block`, `shrink`, `delay`.",
          ],
          ans: "spark",
        },
      ],
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Full-Passage Check (Completed Read)",
      text: "Check all 5 choices back in context: **`even though`** (contrast) -> **`install`** (present plural) -> **`When`** (condition) -> **`from`** (`protect from`) -> **`spark`** (positive change). Every sentence links smoothly with one consistent present tense!",
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Smart cloze strategies that protect both speed and paragraph coherence.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Skip stuck blanks temporarily:** Solve easier neighbors first! Once Blank 4 is filled, Blank 3 often becomes obvious.",
        "**Tag the POS right above each blank:** Writing `V`, `N`, `ADJ`, `ADV`, or `PREP` eliminates half the distractors in 1 second.",
        "**Read `and / or` twins carefully:** Matching both sides (`fill ... and plant`, `greener and healthier`) solves parallelism fast.",
        "**Use the sentence AFTER the blank:** Transition words (`However`, `Consequently`, `Conversely`) depend on both neighbors.",
        "**Trust fixed verb partners:** Spot `transform into`, `rely on`, `convert into`, `protect from`, and `filter out` instantly.",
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
        "**Filling Blank 1 before skimming:** Ignoring the full passage causes wrong tense choices and misread overall tone.",
        "**Tunnel vision (3-word window):** Choosing an option that fits locally yet contradicts the very next sentence.",
        "**Drifting verb tense mid-paragraph:** Slipping `planted` into a present-tense process passage breaks flow.",
        "**Confusing adjective vs adverb:** Writing `effortless` instead of `effortlessly` after `fall asleep more`.",
        "**Skipping the final re-read:** A 15-second pass catches awkward transitions, wrong prepositions, or broken singular/plural pairs.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.95,
      headers: ["Blank Clue / Situation", "Grammar or Logic Check", "Instant Move"],
      rows: [
        ["Passage explains general facts/science", "Simple present dominates", "Eliminate past-tense verbs immediately"],
        ["Blank sits right after `and` / `or`", "Parallel grammar form", "Match exact tense, degree, or POS of twin word"],
        ["Blank opens a sentence before `,`", "Transition / discourse link", "Compare previous sentence mood vs current mood"],
        ["Blank right after `a / an` + adjective", "Singular countable noun", "Cut verbs, adverbs, and plural nouns fast"],
        ["Blank right after `by` / `Besides`", "Preposition + gerund (`-ing`)", "Pick the `-ing` verb form matching context"],
        ["Blank right after `rely / convert / transform`", "Fixed preposition / pair", "Select `on` / `into` / `into` immediately"],
      ],
      colWidths: [34, 30, 36],
    },
  ],
  practiceNoteTitle: "Practice Cloze Passages -- Passage 1 (Q1 to Q10) & Passage 2 (Q11 to Q20)",
  practiceNote: `${PRACTICE_PASSAGE_1}\n\n${PRACTICE_PASSAGE_2}`,
  practiceQuestions: [
    // --- Passage 1: Reviving Urban Rooftop Gardens (Q1-Q10) ---
    {
      level: "Easy",
      q: "Passage 1 -- Blank (1): Choose the word that best fills `(1)` in 'transforming (1) lively green gardens'.",
      options: ["into", "onto", "under", "across"],
      ans: "A",
      sol: "Fixed collocation: `transform [A] into [B]` expresses changing from one state (`unused concrete roofs`) to another (`lively green gardens`).",
    },
    {
      level: "Easy",
      q: "Passage 1 -- Blank (2): Choose the word that best fills `(2)` in 'fill lightweight trays with soil and (2) herbs'.",
      options: ["plants", "planted", "plant", "planting"],
      ans: "C",
      sol: "Parallel verb rule! Plural subject `Volunteers` takes present verb `fill`, so the twin verb after `and` must also be base plural present: `plant`.",
    },
    {
      level: "Medium",
      q: "Passage 1 -- Blank (3): Choose the transition that best fills `(3)` after 'cool the floors beneath them;'.",
      options: ["however", "consequently", "meanwhile", "otherwise"],
      ans: "B",
      sol: "Cooling the floors directly causes apartments to use less fan power (cause -> effect). `consequently` expresses that exact logical result.",
    },
    {
      level: "Easy",
      q: "Passage 1 -- Blank (4): Choose the verb that best fills `(4)` in 'Rooftop plants also (4) urban rainwater'.",
      options: ["scatter", "ignore", "reject", "absorb"],
      ans: "D",
      sol: "Look at the next phrase: `slowing down runoff before it overwhelms street drains`. Only `absorb` (soak up) explains how plants slow rainwater.",
    },
    {
      level: "Medium",
      q: "Passage 1 -- Blank (5): Choose the transition that best fills `(5)` opening 'maintaining a sky-high garden requires careful planning'.",
      options: ["However", "Therefore", "Similarly", "Instead"],
      ans: "A",
      sol: "Sentences 1-4 celebrate benefits (+); Sentence 5 introduces practical caution/effort (-). `However` provides the exact contrast pivot.",
    },
    {
      level: "Hard",
      q: "Passage 1 -- Blank (6): Choose the adverb that best fills `(6)` in 'so the wet soil stays (6) within safe weight limits'.",
      options: ["poorly", "harshly", "well", "weakly"],
      ans: "C",
      sol: "Standard idiomatic adverb phrase: `well within safe limits` means comfortably and safely inside the limit. The other adverbs distort meaning.",
    },
    {
      level: "Medium",
      q: "Passage 1 -- Blank (7): Choose the verb that best fills `(7)` in 'simple drip timers to (7) water evenly'.",
      options: ["hide", "distribute", "freeze", "cancel"],
      ans: "B",
      sol: "Drip timers spread water gradually across plants (`evenly without wasting a single drop`). Only `distribute` conveys spreading evenly.",
    },
    {
      level: "Hard",
      q: "Passage 1 -- Blank (8): Choose the word that best fills `(8)` in '(8) offering fresh local produce, these shared spaces bring distant neighbors together'.",
      options: ["Unless", "Although", "Because", "Besides"],
      ans: "D",
      sol: "Grammar + meaning lock! `Besides + gerund (-ing)` means 'in addition to' and adds a second benefit (`bring neighbors together`). `Unless`, `Although`, and `Because` do not take this noun-gerund opening phrase.",
    },
    {
      level: "Easy",
      q: "Passage 1 -- Blank (9): Choose the conjunction that best fills `(9)` in 'Children learn firsthand how food grows, (9) older residents enjoy quiet evenings'.",
      options: ["while", "unless", "until", "lest"],
      ans: "A",
      sol: "The sentence pairs two parallel positive activities happening side by side (children vs older residents). `while` joins both clauses smoothly.",
    },
    {
      level: "Medium",
      q: "Passage 1 -- Blank (10): Choose the word that best fills `(10)` in 'crowded cities can grow (10) and healthier'.",
      options: ["green", "greenly", "greener", "greenest"],
      ans: "C",
      sol: "Parallel degree rule! Joined by `and` to the comparative adjective `healthier`, the blank MUST also be a comparative adjective: `greener`.",
    },
    // --- Passage 2: Why Sleep Shapes Memory and Focus (Q11-Q20) ---
    {
      level: "Medium",
      q: "Passage 2 -- Blank (11): Choose the conjunction that best fills `(11)` in 'treat sleep as lost study time, (11) the brain stays remarkably active'.",
      options: ["so", "yet", "or", "for"],
      ans: "B",
      sol: "Left clause = `lost study time` (inactive, -). Right clause = `remarkably active` (+). Only the coordinating contrast conjunction `yet` flips polarity.",
    },
    {
      level: "Medium",
      q: "Passage 2 -- Blank (12): Choose the verb that best fills `(12)` in 'replay new lessons and (12) fragile short-term notes into durable memories'.",
      options: ["prevent", "divide", "erase", "convert"],
      ans: "D",
      sol: "Notice the preposition `into` (`convert X into Y`) and the positive parallel with `replay`. Only `convert` means transforming short-term notes into durable memories.",
    },
    {
      level: "Hard",
      q: "Passage 2 -- Blank (13): Choose the adjective that best fills `(13)` in 'find a (13) gap in problem-solving speed'.",
      options: ["striking", "timid", "hollow", "fragile"],
      ans: "A",
      sol: "We need an adjective meaning noticeable/clear modifying `gap` between rested and tired learners. `striking gap` is a crisp formal collocation.",
    },
    {
      level: "Medium",
      q: "Passage 2 -- Blank (14): Choose the adjective that best fills `(14)` in 'Tired minds struggle to filter out (14) details'.",
      options: ["helpful", "urgent", "irrelevant", "vital"],
      ans: "C",
      sol: "`filter out` means remove unwanted noise. A sharp mind removes distracting, unimportant points -> `irrelevant` details (not `helpful`, `urgent`, or `vital`).",
    },
    {
      level: "Hard",
      q: "Passage 2 -- Blank (15): Choose the transition that best fills `(15)` opening 'a single full night of rest restores attention'.",
      options: ["Meanwhile", "Conversely", "Similarly", "Furthermore"],
      ans: "B",
      sol: "Sentence 14 describes tired minds failing (-); Sentence 15 describes rested minds recovering (+). `Conversely` marks the exact opposite case.",
    },
    {
      level: "Easy",
      q: "Passage 2 -- Blank (16): Choose the conjunction that best fills `(16)` in 'Consistent bedtimes matter too, (16) the body's internal clock responds strongly'.",
      options: ["unless", "though", "before", "because"],
      ans: "D",
      sol: "The second clause explains the scientific REASON why consistent bedtimes matter. Only `because` introduces a cause/reason cleanly.",
    },
    {
      level: "Hard",
      q: "Passage 2 -- Blank (17): Choose the word that best fills `(17)` in 'delay natural drowsiness by (17) signals meant for nighttime recovery'.",
      options: ["disrupting", "honoring", "mending", "protecting"],
      ans: "A",
      sol: "Grammar needs a gerund (`by + -ing`). Meaning is negative: delaying drowsiness interferes with nighttime signals -> `disrupting`.",
    },
    {
      level: "Hard",
      q: "Passage 2 -- Blank (18): Choose the word that best fills `(18)` in 'usually fall asleep more (18) than those who scroll late'.",
      options: ["effortless", "effort", "effortlessly", "efforts"],
      ans: "C",
      sol: "Slot typing: the blank modifies the action verb phrase `fall asleep` inside `more ___ than`. Only the **adverb** `effortlessly` fits.",
    },
    {
      level: "Easy",
      q: "Passage 2 -- Blank (19): Choose the preposition that best fills `(19)` in 'top learners rely (19) steady daytime review'.",
      options: ["at", "on", "by", "to"],
      ans: "B",
      sol: "Fixed collocation rule: `rely` always pairs with **`on`** (or `upon`), meaning depend on.",
    },
    {
      level: "Hard",
      q: "Passage 2 -- Blank (20): Choose the noun that best fills `(20)` in 'it is a smart (20) in clearer thinking'.",
      options: ["excuse", "obstacle", "burden", "investment"],
      ans: "D",
      sol: "Contrast with `not laziness` + preposition `in` (`a smart ___ in clearer thinking`). Only `investment` matches both the positive tone and fixed pair `investment in`.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.95,
      headers: ["Cloze Step", "Key Question to Ask", "High-Yield Clue"],
      rows: [
        ["1. Skim First", "What is the topic, dominant tense, and mood?", "Facts -> simple present; stories -> simple past"],
        ["2. Slot Typing", "What part of speech fits right here?", "Article+___ = N; verb+___ = Adv; `and` = parallel form"],
        ["3. Neighbor Check", "Do before & after agree or flip?", "`However/Conversely` (flip) vs `Consequently` (same)"],
        ["4. Collocation", "Which exact partner sounds natural?", "`transform into`, `protect from`, `rely on`, `convert into`"],
      ],
      colWidths: [20, 38, 42],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "60-Second Pre-Test Check",
      items: [
        "Never guess Blank 1 in isolation -- skim the entire paragraph first in 15-20 seconds.",
        "If stuck on one blank, move forward and return once neighboring blanks lock the meaning.",
        "Always perform one final read-through with your chosen answers plugged in to verify smooth flow.",
      ],
    },
  ],
};

// ===========================================================================
// Exports & Automated Logical Verification
// ===========================================================================

const MODULES = [VA_16, VA_17, VA_18, VA_19];
export default MODULES;

export function verify() {
  const expectedFiles = [
    ["VA_16_Spelling_Correction.pdf", 20],
    ["VA_17_Para_Jumbles.pdf", 20],
    ["VA_18_Sentence_Completion.pdf", 20],
    ["VA_19_Cloze_Test.pdf", 20],
  ];

  assert.equal(MODULES.length, 4, "Expected exactly 4 Verbal Ability modules (VA_16..VA_19)");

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
    assert.ok(Array.isArray(pdf.revisionSummary) && pdf.revisionSummary.length >= 1, `${fn}: missing revisionSummary`);

    // Check required TOC section IDs exist
    const ids = new Set(pdf.blocks.map((b) => b.id).filter(Boolean));
    for (const id of requiredTocIds) {
      assert.ok(ids.has(id), `${fn}: missing TOC section id "${id}"`);
    }

    // Check shortcuts + Common Mistakes side-by-side layout (pageBreak -> banner -> fullWidth:false -> colBreak -> fullWidth:false -> table fullWidth:true)
    const scIdx = pdf.blocks.findIndex((b) => b.id === "shortcuts");
    assert.ok(scIdx > 0 && pdf.blocks[scIdx - 1].type === "pageBreak", `${fn}: expected pageBreak before Section 7+8`);
    assert.equal(pdf.blocks[scIdx + 1]?.type, "callout", `${fn}: expected callout for Shortcuts`);
    assert.equal(pdf.blocks[scIdx + 1]?.fullWidth, false, `${fn}: Shortcuts callout must be fullWidth: false`);
    assert.equal(pdf.blocks[scIdx + 2]?.type, "colBreak", `${fn}: expected colBreak between Shortcuts and Common Mistakes`);
    assert.equal(pdf.blocks[scIdx + 3]?.type, "callout", `${fn}: expected callout for Common Mistakes`);
    assert.equal(pdf.blocks[scIdx + 3]?.fullWidth, false, `${fn}: Common Mistakes callout must be fullWidth: false`);
    assert.equal(pdf.blocks[scIdx + 4]?.type, "table", `${fn}: expected quick-trigger table underneath Section 7+8`);
    assert.equal(pdf.blocks[scIdx + 4]?.fullWidth, true, `${fn}: quick-trigger table must be fullWidth: true`);

    // Check flow diagram present in every module
    assert.ok(
      pdf.blocks.some((b) => b.type === "diagram" && b.kind === "flow"),
      `${fn}: must include a flow diagram`
    );

    // Check formatting, unique stems, balanced difficulty, and exact 5/5/5/5 answer keys
    checkNoNestedHighlights(pdf);
    checkDistribution(pdf);
    pdf.practiceQuestions.forEach((q, qi) => {
      const key = `${fn}::${q.q.trim().toLowerCase()}`;
      assert.ok(!globalStems.has(key), `${fn} Q${qi + 1}: duplicate stem`);
      globalStems.add(key);
      globalAns[q.ans]++;
    });
  });

  // Forbidden citation word check (zero "reference"/"references")
  for (const pdf of MODULES) {
    const raw = JSON.stringify(pdf);
    assert.ok(!/\breferences?\b/i.test(raw), `${pdf.filename}: contains forbidden citation word "reference(s)"`);
  }

  // Exact VA_16 canonical dictionary spelling checks:
  // Confirm ONLY the keyed option matches the exact canonical spelling in every Q1..Q20!
  const canonicalSpellingByQ = {
    1: "necessary",
    2: "believe",
    3: "receive",
    4: "separate",
    5: "definitely",
    6: "beginning",
    7: "accommodate",
    8: "embarrass",
    9: "committee",
    10: "occurrence",
    11: "noticeable",
    12: "privilege",
    13: "maintenance",
    14: "bureaucracy",
    15: "millennium",
    16: "liaison",
    17: "conscientious",
    18: "rhythm",
    19: "vacuum",
    20: "queue",
  };
  const canonicalSet = new Set(Object.values(canonicalSpellingByQ));
  for (let qNum = 1; qNum <= 20; qNum++) {
    const q = VA_16.practiceQuestions[qNum - 1];
    const expected = canonicalSpellingByQ[qNum];
    checkMcqOption(VA_16, qNum, expected);
    const matchingOpts = q.options.filter((opt) => canonicalSet.has(opt.toLowerCase()));
    assert.deepEqual(
      matchingOpts,
      [expected],
      `VA_16 Q${qNum}: expected only ["${expected}"] to match canonical dictionary spelling, got ${JSON.stringify(matchingOpts)}`
    );
  }
  // Confirm VA_16 teaching content includes all 12 core tricky words
  const va16Text = JSON.stringify(VA_16.blocks).toLowerCase();
  for (const w of [
    "accommodate", "embarrass", "committee", "occurrence", "privilege", "rhythm",
    "necessary", "millennium", "bureaucracy", "liaison", "queue", "vacuum",
  ]) {
    assert.ok(va16Text.includes(w), `VA_16 blocks missing required tricky word "${w}"`);
  }
  assert.ok(VA_16.blocks.some((b) => b.type === "grammar"), "VA_16 must include grammar comparison cards");
  assert.ok(VA_17.blocks.some((b) => b.type === "grammar"), "VA_17 must include grammar comparison cards");
  assert.ok(VA_18.blocks.some((b) => b.type === "grammar"), "VA_18 must include grammar comparison cards");
  assert.ok(VA_19.blocks.some((b) => b.type === "grammar"), "VA_19 must include grammar comparison cards");

  // Exact VA_17 answer-key checks + confirm mix of word-order and sentence-order questions
  const va17Key = {
    1: "Q-P-S-R",
    2: "S-Q-P-R",
    3: "B-A-D-C",
    4: "R-P-S-Q",
    5: "C-B-A-D",
    6: "D-B-A-C",
    7: "Q-P-R-S",
    8: "C-A-D-B",
    9: "S-P-Q-R",
    10: "B-D-A-C",
    11: "P-S-R-Q",
    12: "A-D-B-C",
    13: "R-Q-S-P",
    14: "B-E-A-D-C",
    15: "S-P-Q-R",
    16: "C-E-A-B-D",
    17: "D-B-E-A-C",
    18: "R-P-S-Q",
    19: "E-C-A-D-B",
    20: "C-B-E-D-A",
  };
  let wordOrderCount = 0;
  let sentOrderCount = 0;
  for (let qNum = 1; qNum <= 20; qNum++) {
    checkMcqOption(VA_17, qNum, va17Key[qNum]);
    const stem = VA_17.practiceQuestions[qNum - 1].q;
    if (stem.includes("word fragments")) wordOrderCount++;
    else if (stem.includes("Arrange sentences")) sentOrderCount++;
  }
  assert.equal(wordOrderCount, 9, `VA_17: expected 9 Ordering-of-Words MCQs, got ${wordOrderCount}`);
  assert.equal(sentOrderCount, 11, `VA_17: expected 11 Ordering-of-Sentences MCQs, got ${sentOrderCount}`);

  // Confirm every PQRS/ABCD/ABCDE option in VA_17 is a valid permutation of the exact labels in the question
  VA_17.practiceQuestions.forEach((q, idx) => {
    const isFive = q.q.includes("sentences A-E");
    const expectedLetters = isFive ? "ABCDE" : q.q.includes("sentences A-D") ? "ABCD" : "PQRS";
    q.options.forEach((opt) => {
      const sorted = opt.replace(/-/g, "").split("").sort().join("");
      assert.equal(
        sorted,
        expectedLetters,
        `VA_17 Q${idx + 1}: option "${opt}" is not a valid permutation of ${expectedLetters}`
      );
    });
  });

  // Exact VA_18 answer-key checks
  const va18Key = {
    1: "brief",
    2: "seep",
    3: "daunting",
    4: "late",
    5: "the seedlings will dry out",
    6: "warmly",
    7: "lame, transparent",
    8: "practical",
    9: "cozy",
    10: "barely",
    11: "the new coating had no effect",
    12: "exhausted",
    13: "genuine",
    14: "reassuring, deepened",
    15: "hesitant, composed",
    16: "diligent, shapes",
    17: "inconsistency",
    18: "commanding",
    19: "promising, reluctant",
    20: "frequent landslides make it risky during heavy rains",
  };
  for (let qNum = 1; qNum <= 20; qNum++) {
    checkMcqOption(VA_18, qNum, va18Key[qNum]);
  }

  // Exact VA_19 answer-key checks + passage placeholder substitution verification!
  const workedAns = { 1: "even though", 2: "install", 3: "When", 4: "from", 5: "spark" };
  let filledWorked = WORKED_PASSAGE_5;
  for (let b = 1; b <= 5; b++) {
    const marker = `**(${b})**`;
    assert.ok(filledWorked.includes(marker), `VA_19 worked passage missing ${marker}`);
    filledWorked = filledWorked.replace(marker, workedAns[b]);
  }
  assert.ok(!/\(\d+\)/.test(filledWorked), "VA_19 worked passage has leftover numeric placeholder");

  const va19Key = {
    1: "into",
    2: "plant",
    3: "consequently",
    4: "absorb",
    5: "However",
    6: "well",
    7: "distribute",
    8: "Besides",
    9: "while",
    10: "greener",
    11: "yet",
    12: "convert",
    13: "striking",
    14: "irrelevant",
    15: "Conversely",
    16: "because",
    17: "disrupting",
    18: "effortlessly",
    19: "on",
    20: "investment",
  };
  let filledP1 = PRACTICE_PASSAGE_1;
  let filledP2 = PRACTICE_PASSAGE_2;
  for (let qNum = 1; qNum <= 20; qNum++) {
    checkMcqOption(VA_19, qNum, va19Key[qNum]);
    const marker = `**(${qNum})**`;
    if (qNum <= 10) {
      assert.ok(filledP1.includes(marker), `VA_19 Passage 1 missing ${marker}`);
      filledP1 = filledP1.replace(marker, va19Key[qNum]);
    } else {
      assert.ok(filledP2.includes(marker), `VA_19 Passage 2 missing ${marker}`);
      filledP2 = filledP2.replace(marker, va19Key[qNum]);
    }
  }
  assert.ok(!/\(\d+\)/.test(filledP1), "VA_19 Passage 1 has leftover numeric placeholder");
  assert.ok(!/\(\d+\)/.test(filledP2), "VA_19 Passage 2 has leftover numeric placeholder");
  assert.ok(VA_19.practiceNote.includes("Passage 1") && VA_19.practiceNote.includes("Passage 2"), "VA_19 practiceNote must contain both 10-blank passages");

  // Overall 80-MCQ uniqueness & exact 20/20/20/20 balance check
  assert.equal(globalStems.size, 80, "Expected 80 unique MCQ stems across VA_16..VA_19");
  assert.deepEqual(globalAns, { A: 20, B: 20, C: 20, D: 20 }, `Expected 20/20/20/20 overall answer balance, got ${JSON.stringify(globalAns)}`);
}
