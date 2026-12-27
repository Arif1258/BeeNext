import assert from "node:assert/strict";

// ---------------------------------------------------------------------------
// Internal Verification Helpers (used strictly inside exported verify())
// ---------------------------------------------------------------------------

const FORBIDDEN_PATTERNS = [
  /\bstriver\b/i,
  /\btake\s*u\s*forward\b|\btuf\b/i,
  /https?:\/\/|www\./i,
  /\b(references?|bibliography|source\s*:|cited from|copied from|adapted from|previous[- ]year\s+(?:tcs|infosys|wipro|amazon|accenture|cognizant|capgemini|deloitte|zoho)\s+question)\b/i,
  /\b(geeksforgeeks|gfg|indiabix|rs\s*aggarwal|prepinsta|testbook|javatpoint|faceprep|hitbullseye|byjus|unacademy|leetcode)\b/i,
  /\b(published|updated|prepared|created|version|edition|copyright|printed)\b.{0,20}\b(20\d{2}|19\d{2}|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\b/i,
];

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
  const stems = new Set();
  for (const q of pdf.practiceQuestions) {
    const sk = String(q.q || "").trim().toLowerCase();
    assert.ok(!stems.has(sk), `${pdf.filename}: duplicate stem "${q.q}"`);
    stems.add(sk);
    assert.ok(levels[q.level] !== undefined, `${pdf.filename}: bad level ${q.level}`);
    levels[q.level]++;
    assert.ok(answers[q.ans] !== undefined, `${pdf.filename}: bad answer ${q.ans}`);
    answers[q.ans]++;
    assert.equal(q.options.length, 4, `${pdf.filename}: must have 4 options`);
    assert.ok(q.sol && q.sol.trim().length >= 25, `${pdf.filename}: short solution`);
  }
  assert.deepEqual(levels, { Easy: 7, Medium: 7, Hard: 6 }, `${pdf.filename}: expected 7E/7M/6H`);
  assert.deepEqual(answers, { A: 5, B: 5, C: 5, D: 5 }, `${pdf.filename}: expected 5A/5B/5C/5D`);
  return { levels, answers, stems };
}

function checkNoNestedHighlightsAndPolicy(pdf) {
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
      for (const re of FORBIDDEN_PATTERNS) {
        const hit = val.match(re);
        assert.ok(!hit, `${pdf.filename} ${p}: policy hit "${hit?.[0]}" in "${val.slice(0, 90)}"`);
      }
    } else if (Array.isArray(val)) {
      val.forEach((v, i) => scan(v, `${p}[${i}]`));
    } else if (val && typeof val === "object") {
      Object.entries(val).forEach(([k, v]) => scan(v, `${p}.${k}`));
    }
  };
  scan(pdf);
}

// ===========================================================================
// MODULE 06: VA_06_Active_and_Passive_Voice.pdf (20 MCQs)
// ===========================================================================

const VA_06 = {
  filename: "VA_06_Active_and_Passive_Voice.pdf",
  moduleTag: "MODULE 06",
  folderLabel: "6. Active & Passive",
  title: "Active and Passive Voice",
  subtitle: "Master the Subject-Object swap and 'be + V3' formula across all 8 convertible tenses, modals, imperatives, and questions.",
  keyOutcomes: [
    "Swap Subject and Object cleanly while preserving the exact original tense using the 'be + V3' rule.",
    "Identify which 8 tenses convert to passive voice and explain why 4 tenses have no standard passive.",
    "Distinguish transitive verbs (convertible) from intransitive verbs (never convertible).",
    "Convert modal verbs, imperatives ('Let + O + be + V3'), interrogatives ('Who -> By whom'), and fixed-preposition verbs.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Voice shows whether the subject performs the action or receives it — the meaning and time stay the same.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "Think of a camera lens. **Active voice** points the camera at the ==doer== (`Riya wrote the letter`). **Passive voice** points the camera at the ==receiver== (`The letter was written by Riya`). Use passive when the doer is unknown (`My phone was stolen`), obvious (`English is spoken here`), or less important than the result (`The bridge was repaired`).",
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Transitive vs Intransitive Gate Check",
      text: "Only **transitive verbs** (verbs that take a direct object, answering *what/whom?*) form passive voice (`kicked the ball` -> passive OK). **Intransitive verbs** have no object to move forward (`sleep`, `arrive`, `die`, `go`, `laugh`, `happen`, `seem`, `cry`), so they **cannot** be changed to passive!",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "5-Step Active -> Passive Conversion Pipeline",
      height: 60,
      steps: [
        { tag: "STEP 1", title: "Find S-V-O", sub: "Tag doer, verb, object" },
        { tag: "STEP 2", title: "Swap O to Front", sub: "Object becomes subject", highlight: true },
        { tag: "STEP 3", title: "Insert 'BE'", sub: "Match original tense", highlight: true },
        { tag: "STEP 4", title: "Verb -> V3", sub: "Past participle always" },
        { tag: "STEP 5", title: "Add 'by + S'", sub: "Switch S to object case" },
      ],
      note: "Never change the TENSE during a voice swap. If the active verb is Past, the 'be' helper MUST be Past (was/were).",
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "One golden formula drives all 8 convertible tenses, plus pronoun swapping and special sentence structures.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Golden Passive Formula",
          formula: "Old Object + BE (same tense) + V3 + (by + Old Subject)",
          why: "Every passive verb MUST contain both a form of `be` (`is/am/are/was/were/be/being/been`) and a past participle (`V3`).",
        },
        {
          name: "Modal & Perfect Modal Passive",
          formula: "Modal + be + V3   |   Modal + have been + V3",
          why: "Modals (`can, could, may, might, must, should, ought to`) stay unchanged; only `be + V3` is attached.",
        },
        {
          name: "Imperative Passive Rule",
          formula: "Let + Object + be + V3   |   You are requested/ordered (not) to + V1",
          why: "Commands with an object use `Let + O + be + V3`; polite or objectless commands use `You are requested/advised to + V1`.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Pronoun Swap & Special Prepositions",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.45,
      headers: ["Active Subject", "Passive 'by' Form", "Verb -> Fixed Preposition"],
      rows: [
        ["I / We", "by me / by us", "know -> known TO (not by)"],
        ["He / She", "by him / by her", "marry -> married TO"],
        ["They / It", "by them / by it", "surprise / amaze -> AT"],
        ["You", "by you", "alarm / shock / astonish -> AT"],
        ["Who", "By whom (front)", "please / satisfy / crowd -> WITH"],
        ["Whom (obj.)", "Who (front)", "cover / fill / decorate -> WITH"],
        ["Someone", "(often omitted)", "interest / contain -> IN"],
      ],
      colWidths: [24, 30, 46],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "All 8 convertible tenses, why 4 tenses cannot convert, interrogatives, double-object verbs, and fixed-preposition traps.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Master Table: All 8 Convertible Tenses",
      red: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.45,
      headers: ["Tense", "Active Structure", "Passive Structure ('be + V3')", "Example (Active -> Passive)"],
      rows: [
        ["Simple Present", "S + V1/V1(s/es) + O", "O + am/is/are + V3 + by S", "She writes a note -> A note is written by her."],
        ["Present Continuous", "S + am/is/are + V-ing + O", "O + am/is/are + being + V3 + by S", "She is writing a note -> A note is being written by her."],
        ["Present Perfect", "S + has/have + V3 + O", "O + has/have + been + V3 + by S", "She has written a note -> A note has been written by her."],
        ["Simple Past", "S + V2 + O", "O + was/were + V3 + by S", "She wrote a note -> A note was written by her."],
        ["Past Continuous", "S + was/were + V-ing + O", "O + was/were + being + V3 + by S", "She was writing a note -> A note was being written by her."],
        ["Past Perfect", "S + had + V3 + O", "O + had + been + V3 + by S", "She had written a note -> A note had been written by her."],
        ["Simple Future", "S + will/shall + V1 + O", "O + will/shall + be + V3 + by S", "She will write a note -> A note will be written by her."],
        ["Future Perfect", "S + will/shall + have + V3 + O", "O + will/shall + have been + V3 + by S", "She will have written it -> It will have been written."],
      ],
      colWidths: [17, 24, 28, 31],
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Why 4 Tenses Have NO Passive Form",
      items: [
        "**Present Perfect Continuous** (`has been writing`), **Past Perfect Continuous** (`had been writing`), **Future Continuous** (`will be writing`), and **Future Perfect Continuous** (`will have been writing`) have no standard passive.",
        "**Reason:** They already contain a form of `be` (`be` or `been`) before `V-ing`. Adding `being + V3` creates clumsy double-BE forms (`been being written`, `be being written`), which standard English avoids.",
      ],
    },
    {
      type: "heading",
      text: "Interrogative & Double-Object Rules",
      red: true,
    },
    {
      type: "bullets",
      items: [
        "**Yes/No Questions:** Keep helper BEFORE the new subject! `Did she call you?` -> `Were you called by her?` (NOT `You were called by her?`).",
        "**Who / Whom Questions:** `Who` becomes **`By whom + aux + O + V3?`** (`Who painted this?` -> `By whom was this painted?`). `Whom` becomes **`Who + aux + V3 + by + S?`**.",
        "**Two Objects:** `He gave me a pen` has two valid passives: `I was given a pen by him` OR `A pen was given to me by him`.",
        "**Vague Subjects:** `Someone`, `people`, `police`, `they` are often dropped when obvious (`My bag was stolen`, `The thief was arrested`).",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Active vs Passive Comparison Cards",
      red: true,
    },
    {
      type: "grammar",
      items: [
        {
          wrong: "The room ==is cleaned== by the staff right now. (Active: `are cleaning`)",
          right: "The room ==is being cleaned== by the staff right now.",
          why: "Continuous active (`V-ing`) always requires **`being`** before `V3` to keep the in-progress meaning.",
        },
        {
          wrong: "The files ==have reviewed== by the auditor already.",
          right: "The files ==have been reviewed== by the auditor already.",
          why: "Perfect tenses need **`been`** between `has/have/had` and `V3`; without `been`, the sentence stays active!",
        },
        {
          wrong: "The train ==was arrived== at noon by itself.",
          right: "The train ==arrived== at noon.",
          why: "`Arrive` is intransitive (no direct object), so it can never appear in passive voice.",
        },
        {
          wrong: "His reply surprised me -> I was surprised ==by== his reply.",
          right: "I was surprised ==at== his reply.",
          why: "Verbs of emotion like `surprise, astonish, amaze, alarm, shock` take **`at`**, not `by`.",
        },
        {
          wrong: "Who broke the cup? -> ==By who== the cup was broken?",
          right: "==By whom was== the cup broken?",
          why: "After preposition `by`, use object pronoun `whom`, and place `was` BEFORE the subject to stay a question.",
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
      subtitle: "Six walkthroughs from Easy tense swaps to Hard interrogative, imperative, and fixed-preposition transformations.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Simple Present Conversion",
          level: "Easy",
          q: "Change to passive voice: 'The librarian arranges the new journals every Monday.'",
          steps: [
            "Step 1: Tag S-V-O -> S: `The librarian`, V: `arranges` (Simple Present), O: `the new journals`.",
            "Step 2: Move plural object `The new journals` to the front.",
            "Step 3: Plural Simple Present `be` = `are`; V3 of `arrange` = `arranged`.",
            "Step 4: Attach `by the librarian` and keep `every Monday`.",
          ],
          ans: "The new journals are arranged by the librarian every Monday.",
        },
        {
          title: "Modal Verb Passive",
          level: "Easy",
          q: "Change to passive voice: 'Students can download the schedule online.'",
          steps: [
            "Step 1: Object = `the schedule`, Modal verb = `can download`.",
            "Step 2: Apply formula `modal + be + V3` -> `can be downloaded`.",
            "Step 3: Add `by students` (or keep it optional if clear) and place `online` cleanly.",
          ],
          ans: "The schedule can be downloaded online by students.",
        },
        {
          title: "Past Continuous Conversion",
          level: "Medium",
          q: "Change to passive voice: 'The workers were repairing the damaged pipe.'",
          steps: [
            "Step 1: Object = `the damaged pipe` (SINGULAR, unlike plural `workers`).",
            "Step 2: Match tense (Past Continuous) to singular subject -> `was being`.",
            "Step 3: V3 of `repair` = `repaired` -> attach `by the workers`.",
          ],
          ans: "The damaged pipe was being repaired by the workers.",
        },
        {
          title: "Imperative Sentence",
          level: "Medium",
          q: "Change to passive voice: 'Do not park your bicycle near the exit.'",
          steps: [
            "Step 1: This is a negative command with object `your bicycle`.",
            "Step 2: Pattern 1: `Let + O + not + be + V3` -> `Let your bicycle not be parked near the exit.`",
            "Step 3: Pattern 2: `You are ordered/advised not to park your bicycle near the exit.` (or `Your bicycle must not be parked...`).",
          ],
          ans: "Let your bicycle not be parked near the exit.",
        },
        {
          title: "Interrogative 'Whom' Question",
          level: "Hard",
          q: "Change to passive voice: 'Whom did the judge select as the winner?'",
          steps: [
            "Step 1: `Whom` (object) becomes subject **`Who`** at the front.",
            "Step 2: `did ... select` shows Simple Past -> singular `be` = `was`.",
            "Step 3: Keep question word order (`aux + V3`): `Who was selected as the winner by the judge?`",
          ],
          ans: "Who was selected as the winner by the judge?",
        },
        {
          title: "Reverse Passive -> Active + Fixed Prep.",
          level: "Hard",
          q: "Change to active voice: 'The entire courtyard was covered with dry leaves.'",
          steps: [
            "Step 1: Spot the fixed preposition `with` (acts as the passive agent link instead of `by`).",
            "Step 2: Move `Dry leaves` to the Subject slot; `The entire courtyard` becomes the Object.",
            "Step 3: `was covered` is Simple Past passive -> drop `was`, keep V2 `covered`.",
          ],
          ans: "Dry leaves covered the entire courtyard.",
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
      subtitle: "Eliminate wrong MCQ options in 5 seconds using the 2-second helper check and tense-preservation filter.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Check `BE + V3` FIRST:** Any option missing a `be`-form or not using `V3` is instantly eliminated.",
        "**Match `V-ing` -> `being`:** See `is/are/was/were + V-ing`? The passive MUST contain **`being`**. Kill options without it!",
        "**Match `has/have/had` -> `been`:** See `has/have/had + V3`? The passive MUST contain **`been`**. Check plural agreement with the NEW subject!",
        "**Re-check singular/plural:** `The boy repairs the bikes` -> NEW subject `bikes` is plural -> **`are`**, NOT `is`.",
        "**Active/Passive quick tag:** Remember `was/were + V3` = Simple Past passive; `is/am/are + V3` = Simple Present passive.",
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
        "**Shifting tense while changing voice:** Changing `writes` (Present) to `was written` (Past) instead of `is written`.",
        "**Forgetting agreement with the NEW subject:** Writing `The apples is eaten` because `He` was singular.",
        "**Putting `by` after every verb:** Using `known by him` instead of `known to him`, or `pleased by` instead of `pleased with`.",
        "**Converting intransitive verbs:** Saying `He was died` or `She was arrived` — impossible without an object.",
        "**Flattening questions into statements:** Turning `Did he sign it?` into `Was it signed by him.` without question order or `?`.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Active Signal", "Mandatory Passive Signal", "Instant Elimination Trap"],
      rows: [
        ["`V1 / V1(s/es)`", "`am / is / are + V3`", "Eliminate `was/were` (wrong tense)"],
        ["`V2` or `did + V1`", "`was / were + V3`", "Eliminate `had been` (Past Perfect, not Simple Past)"],
        ["`is/are/was/were + V-ing`", "`is/are/was/were + being + V3`", "Eliminate options missing `being`"],
        ["`has/have/had + V3`", "`has/have/had + been + V3`", "Eliminate options missing `been`"],
        ["`will/can/must/should + V1`", "`modal + be + V3`", "Eliminate `would` (that is indirect speech, not voice!)"],
        ["`Who + verb + O?`", "`By whom + aux + O + V3?`", "Eliminate `By who` or statement word order"],
      ],
      colWidths: [30, 32, 38],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Convert into passive voice: 'The chef prepares fresh soup daily.'",
      options: [
        "Fresh soup is prepared by the chef daily.",
        "Fresh soup was prepared by the chef daily.",
        "Fresh soup is being prepared by the chef daily.",
        "Fresh soup has been prepared by the chef daily.",
      ],
      ans: "A",
      sol: "`Prepares` is Simple Present active. With singular new subject `Fresh soup`, apply `is + V3` -> `Fresh soup is prepared by the chef daily.` Options B (Past), C (Continuous), and D (Perfect) change the tense.",
    },
    {
      level: "Easy",
      q: "Convert into passive voice: 'Riya painted the wooden door yesterday.'",
      options: [
        "The wooden door is painted by Riya yesterday.",
        "The wooden door was painted by Riya yesterday.",
        "The wooden door had been painted by Riya yesterday.",
        "The wooden door was being painted by Riya yesterday.",
      ],
      ans: "B",
      sol: "`Painted` is Simple Past (`V2`). With singular `The wooden door`, use `was + V3` (`was painted`). Options A, C, and D alter the tense.",
    },
    {
      level: "Easy",
      q: "Convert into passive voice: 'Every candidate must carry an identity card.'",
      options: [
        "An identity card must carried by every candidate.",
        "An identity card is carried by every candidate.",
        "An identity card must be carried by every candidate.",
        "An identity card must have been carried by every candidate.",
      ],
      ans: "C",
      sol: "Apply the modal passive formula `modal + be + V3`: `must carry` becomes `must be carried`. Option A omits `be`, B drops `must`, and D shifts into perfect aspect.",
    },
    {
      level: "Easy",
      q: "Convert into passive voice: 'The engineers are testing the new bridge.'",
      options: [
        "The new bridge is tested by the engineers.",
        "The new bridge are being tested by the engineers.",
        "The new bridge was being tested by the engineers.",
        "The new bridge is being tested by the engineers.",
      ],
      ans: "D",
      sol: "`Are testing` is Present Continuous. The new subject `The new bridge` is singular, so use `is + being + V3` -> `is being tested`. Option B mismatches plural `are` with singular `bridge`.",
    },
    {
      level: "Easy",
      q: "Convert into active voice: 'The awards will be announced by the principal.'",
      options: [
        "The principal will announce the awards.",
        "The principal would announce the awards.",
        "The principal announces the awards.",
        "The principal will be announcing the awards.",
      ],
      ans: "A",
      sol: "`Will be announced` is Simple Future passive (`will + be + V3`). Move `The principal` to the front and restore `will + V1` (`will announce`). Option B wrongly backshifts `will` to `would`.",
    },
    {
      level: "Easy",
      q: "Convert into passive voice: 'Someone has stolen my blue bicycle.'",
      options: [
        "My blue bicycle was stolen.",
        "My blue bicycle has been stolen.",
        "My blue bicycle has stolen by someone.",
        "My blue bicycle is being stolen by someone.",
      ],
      ans: "B",
      sol: "`Has stolen` is Present Perfect. Apply `has + been + V3` -> `has been stolen`. The vague agent `by someone` is dropped naturally. Option C omits `been`, and A/D change the tense.",
    },
    {
      level: "Easy",
      q: "Which of the following sentences CANNOT be converted into passive voice?",
      options: [
        "The carpenter polished the dining table.",
        "The students solved three tricky puzzles.",
        "The guests arrived before sunset.",
        "The clerk sealed the brown envelope.",
      ],
      ans: "C",
      sol: "`Arrived` is an intransitive verb with NO direct object (you cannot ask 'arrived what?'). Options A, B, and D contain transitive verbs with clear objects (`table`, `puzzles`, `envelope`).",
    },
    {
      level: "Medium",
      q: "Convert into passive voice: 'The clerk was typing the final report.'",
      options: [
        "The final report had been typed by the clerk.",
        "The final report was typed by the clerk.",
        "The final report were being typed by the clerk.",
        "The final report was being typed by the clerk.",
      ],
      ans: "D",
      sol: "`Was typing` is Past Continuous. With singular `The final report`, use `was + being + V3` -> `was being typed`. Option B drops `being`, A shifts to Past Perfect, and C uses plural `were`.",
    },
    {
      level: "Medium",
      q: "Convert into passive voice: 'Close all the windows immediately.'",
      options: [
        "Let all the windows be closed immediately.",
        "All the windows are closed immediately.",
        "Let all the windows closed immediately.",
        "You are requested to closing all the windows.",
      ],
      ans: "A",
      sol: "This is a command with a direct object (`all the windows`). Apply `Let + O + be + V3` -> `Let all the windows be closed immediately.` Option C omits `be`, B loses imperative force, and D misuses `to closing`.",
    },
    {
      level: "Medium",
      q: "Convert into passive voice: 'Did the team win the trophy?'",
      options: [
        "Is the trophy won by the team?",
        "Was the trophy won by the team?",
        "The trophy was won by the team?",
        "Had the trophy been won by the team?",
      ],
      ans: "B",
      sol: "`Did ... win` marks a Simple Past Yes/No question. Move singular `the trophy` after `Was` to keep interrogative order: `Was the trophy won by the team?` Option C breaks question word order.",
    },
    {
      level: "Medium",
      q: "Convert into passive voice: 'Who broke the glass vase?'",
      options: [
        "By who was the glass vase broken?",
        "By whom the glass vase was broken?",
        "By whom was the glass vase broken?",
        "Whom was the glass vase broken by?",
      ],
      ans: "C",
      sol: "`Who` as subject shifts to `By whom` (object case after `by`), followed by inverted Simple Past passive `was the glass vase broken?` Option A uses `who` after `by`, and B fails to invert `was`.",
    },
    {
      level: "Medium",
      q: "Convert into active voice: 'The files had been reviewed by the auditor before noon.'",
      options: [
        "The auditor reviewed the files before noon.",
        "The auditor has reviewed the files before noon.",
        "The auditor was reviewing the files before noon.",
        "The auditor had reviewed the files before noon.",
      ],
      ans: "D",
      sol: "`Had been reviewed` is Past Perfect passive. Move `The auditor` to the front and drop `been` -> `The auditor had reviewed the files before noon.` All other options alter the tense.",
    },
    {
      level: "Medium",
      q: "Convert into passive voice: 'Everyone in the town knows the doctor.'",
      options: [
        "The doctor is known to everyone in the town.",
        "The doctor is known by everyone in the town.",
        "The doctor was known to everyone in the town.",
        "The doctor has been known by everyone in the town.",
      ],
      ans: "A",
      sol: "`Know` takes the fixed preposition **`to`** (never `by`) in passive voice, and Simple Present requires `is known` -> `The doctor is known to everyone in the town.`",
    },
    {
      level: "Medium",
      q: "Convert into passive voice: 'They will have completed the tunnel by June.'",
      options: [
        "The tunnel will be completed by them by June.",
        "The tunnel will have been completed by them by June.",
        "The tunnel will have completed by them by June.",
        "The tunnel would have been completed by them by June.",
      ],
      ans: "B",
      sol: "`Will have completed` is Future Perfect. Apply `will + have been + V3` -> `will have been completed`. Option C omits `been`, A drops `have been`, and D shifts `will` to `would`.",
    },
    {
      level: "Hard",
      q: "Which tense has NO standard passive voice form in English?",
      options: [
        "Past Perfect",
        "Future Perfect",
        "Future Continuous",
        "Present Continuous",
      ],
      ans: "C",
      sol: "The 4 tenses without standard passive are Present Perfect Continuous, Past Perfect Continuous, **Future Continuous**, and Future Perfect Continuous, because they would awkwardly stack `be/been + being + V3`.",
    },
    {
      level: "Hard",
      q: "Convert into passive voice: 'Please do not disturb the sleeping child.'",
      options: [
        "Let the sleeping child not be disturbed please.",
        "The sleeping child is not disturbed by you.",
        "You are ordered not to disturb the sleeping child.",
        "You are requested not to disturb the sleeping child.",
      ],
      ans: "D",
      sol: "`Please` signals a polite request, so replace `Please` with `You are requested` + negative infinitive `not to disturb`. Option C uses harsh `ordered`, and A leaves a stray `please`.",
    },
    {
      level: "Hard",
      q: "Convert into passive voice: 'Whom did the committee select for the award?'",
      options: [
        "Who was selected by the committee for the award?",
        "By whom was the committee selected for the award?",
        "Who is selected by the committee for the award?",
        "Whom was selected by the committee for the award?",
      ],
      ans: "A",
      sol: "`Whom` is the object, so it becomes subject `Who` in passive. `did ... select` is Simple Past -> `Who was selected by the committee for the award?` Option B swaps who was selected!",
    },
    {
      level: "Hard",
      q: "Convert into passive voice: 'His sudden resignation surprised all of us.'",
      options: [
        "All of us were surprised by his sudden resignation.",
        "All of us were surprised at his sudden resignation.",
        "All of us had been surprised at his sudden resignation.",
        "All of us are surprised with his sudden resignation.",
      ],
      ans: "B",
      sol: "`Surprised` is followed by the fixed preposition **`at`** (not `by` or `with`), and Simple Past `surprised` with plural `All of us` requires `were surprised` -> Option B.",
    },
    {
      level: "Hard",
      q: "Convert into passive voice: 'You ought to have informed the manager earlier.'",
      options: [
        "The manager ought to be informed by you earlier.",
        "The manager ought have been informed by you earlier.",
        "The manager ought to have been informed by you earlier.",
        "The manager ought to had been informed by you earlier.",
      ],
      ans: "C",
      sol: "Perfect modal passive follows `modal + have been + V3`. Keep `to` after `ought` -> `ought to have been informed`. Option A drops `have been`, B drops `to`, and D uses invalid `to had`.",
    },
    {
      level: "Hard",
      q: "Convert into passive voice: 'My uncle sent me two rare stamps last week.'",
      options: [
        "I am sent two rare stamps by my uncle last week.",
        "Two rare stamps was sent to me by my uncle last week.",
        "Me was sent two rare stamps by my uncle last week.",
        "I was sent two rare stamps by my uncle last week.",
      ],
      ans: "D",
      sol: "Promote indirect object `me` to subject `I` (NOT `Me` as in C) with Simple Past `was sent` -> `I was sent two rare stamps by my uncle last week.` Option A changes tense to Present, and B mismatches plural `stamps` with `was`.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Quick Rule", "Core Formula", "Watch-Out"],
      rows: [
        ["All 8 Tenses", "`O + BE (same tense) + V3 + (by + S)`", "Never change tense; 4 continuous-family tenses have no passive"],
        ["Continuous / Perfect", "`being + V3` (cont.)  |  `been + V3` (perf.)", "Check singular/plural agreement with the NEW front subject"],
        ["Modals / Imperatives", "`modal + be + V3`  |  `Let + O + be + V3`", "`Please` -> `You are requested (not) to + V1`"],
        ["Questions / Prep.", "`Who -> By whom + aux`  |  `Whom -> Who + aux`", "`known to`, `surprised at`, `pleased with`, `contained in`"],
      ],
      colWidths: [22, 38, 40],
    },
    {
      type: "callout",
      fullWidth: false,
      title: "60-Second Exam-Day Checklist",
      items: [
        "**Check `BE + V3` immediately:** Eliminate any passive option missing a `be`-form or using `V1`/`V2` instead of `V3`.",
        "**Match `V-ing` -> `being` and `has/have/had` -> `been`:** Locks down 6 of the 8 convertible tenses in under 3 seconds.",
        "**Re-agree the verb with the NEW subject:** Singular old subject + plural new object -> switch `is/was/has` to `are/were/have`.",
        "**Keep question word order:** Helper verb stays BEFORE the new subject (`Was it won?`, `By whom was it broken?`).",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "Final Red-Flag Traps",
      items: [
        "**Intransitive verbs:** `arrive`, `die`, `sleep`, `go`, `happen`, `seem` NEVER form passive voice.",
        "**The 4 unconvertible tenses:** Present/Past/Future Perfect Continuous and Future Continuous have NO standard passive.",
        "**Wrong agent preposition:** `known TO`, `married TO`, `surprised AT`, `pleased WITH`, `contained IN` (not `by`).",
        "**Tense drift:** Active `writes` -> `is written` (never `was written`); active `will` -> `will be` (never `would be`).",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.0,
      headers: ["Rapid Self-Recall Prompt", "Instant Answer", "Why It Works"],
      rows: [
        ["Active -> Passive of 'Someone stole it'", "`It was stolen.`", "Simple Past `V2` -> `was + V3`; drop vague agent `someone`"],
        ["Active -> Passive of 'He is reading notes'", "`Notes are being read by him.`", "Plural `Notes` -> `are`; continuous -> `being`; `he` -> `him`"],
        ["Passive of 'Who wrote this?'", "`By whom was this written?`", "`Who` -> `By whom` + inverted Past helper `was` + `V3`"],
        ["Passive of 'Please sit down'", "`You are requested to sit down.`", "Intransitive polite request -> `You are requested to + V1`"],
      ],
      colWidths: [34, 30, 36],
    },
  ],
};

// ===========================================================================
// MODULE 07: VA_07_Direct_and_Indirect_Speech.pdf (20 MCQs)
// ===========================================================================

const VA_07 = {
  filename: "VA_07_Direct_and_Indirect_Speech.pdf",
  moduleTag: "MODULE 07",
  folderLabel: "7. Direct & Indirect",
  title: "Direct and Indirect Speech",
  subtitle: "Convert quoted speech into reported speech accurately using tense backshift, the SON=123 pronoun rule, and time/place shifts.",
  keyOutcomes: [
    "Apply tense backshift ONLY when the reporting verb is Past, and skip it for Present/Future or universal truths.",
    "Shift pronouns accurately with the SON=123 rule (1st->Subject, 2nd->Object, 3rd->No change).",
    "Update time and place words ('now->then', 'today->that day', 'tomorrow->the next day', 'here->there').",
    "Report questions ('if/whether', statement order, no inversion), commands ('to + V1'), and exclamations cleanly.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Direct speech replays exact words inside quotes; indirect speech retells the message without quotes from the reporter's viewpoint.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "Every direct-speech sentence has two parts: the **Reporting Verb** (`Riya said to me`) and the **Reported Clause** (`\"I am busy now.\"`). When converting to **indirect (reported) speech**, we drop the quotation marks, add a **connector** (`that`, `if/whether`, `wh-word`, or `to`), adjust pronouns and time words, and step the tense backward **only if** the reporting verb is Past.",
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Golden Reporting-Verb Gate",
      text: "Reporting verb in **Present or Future** (`says`, `has said`, `will say`) -> **NO tense change** inside! (`He says, \"I am tired.\"` -> `He says that he is tired.`). Reporting verb in **Past** (`said`, `told`, `asked`) -> **backshift** one step past (except universal truths!).",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "5-Step Direct -> Indirect Conversion Workflow",
      height: 60,
      steps: [
        { tag: "STEP 1", title: "Reporting Verb", sub: "Past = backshift gate", highlight: true },
        { tag: "STEP 2", title: "Pick Connector", sub: "that / if / wh / to" },
        { tag: "STEP 3", title: "SON = 123", sub: "Adjust all pronouns", highlight: true },
        { tag: "STEP 4", title: "Shift Tense", sub: "Step 1 tense backward" },
        { tag: "STEP 5", title: "Time & Place", sub: "now->then, here->there" },
      ],
      note: "For questions, also remove '?' and switch verb order back to normal statement order (Subject BEFORE Verb)!",
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Memorize the SON=123 pronoun key and the complete time/place word mapping.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "SON = 123 Pronoun Rule",
          formula: "1st (I/we) -> Subject  |  2nd (you) -> Object  |  3rd (he/she/they) -> No change",
          why: "Pronouns always shift to match the speaker (`Subject`) and listener (`Object`) of the reporting clause.",
        },
        {
          name: "`said` vs `told` Formula",
          formula: "said (no object)  |  said to + O  ->  told + O  (NEVER 'told to')",
          why: "`Tell` already includes the direction toward a listener; adding `to` creates a double-preposition error.",
        },
        {
          name: "Question No-Inversion Rule",
          formula: "asked + (if/whether/wh-word) + SUBJECT + VERB   (no '?')",
          why: "A reported question becomes a noun clause inside a statement, so dummy `do/does/did` disappears.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Time & Place Conversion Table",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.45,
      headers: ["Direct Word", "Indirect Equivalent"],
      rows: [
        ["now / ago", "then / before"],
        ["today / tonight", "that day / that night"],
        ["yesterday", "the previous day / the day before"],
        ["tomorrow", "the next day / the following day"],
        ["last week / next month", "the previous week / the following month"],
        ["here / this / these", "there / that / those"],
        ["thus / come (away)", "so / go (when viewpoint shifts)"],
      ],
      colWidths: [43, 57],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Complete tense backshift table (when reporting verb is Past), universal truths, questions, commands, and exclamations.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Tense Backshift Table (Reporting Verb in Past)",
      red: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.45,
      headers: ["Direct Tense / Modal", "Indirect Backshifted Tense / Modal", "Example (after 'He said,')"],
      rows: [
        ["Simple Present (V1)", "Simple Past (V2)", "'I read daily.' -> he read daily."],
        ["Present Continuous (am/is/are + V-ing)", "Past Continuous (was/were + V-ing)", "'I am reading.' -> he was reading."],
        ["Present Perfect (has/have + V3)", "Past Perfect (had + V3)", "'I have read it.' -> he had read it."],
        ["Present Perfect Continuous", "Past Perfect Continuous (had been + V-ing)", "'I have been reading.' -> he had been reading."],
        ["Simple Past (V2)", "Past Perfect (had + V3)", "'I read it yesterday.' -> he had read it the previous day."],
        ["Past Continuous (was/were + V-ing)", "Past Perfect Continuous (had been + V-ing)", "'I was waiting.' -> he had been waiting."],
        ["Past Perfect / Past Perf. Cont.", "NO change", "'I had left.' -> he had left."],
        ["will / shall / can / may / must", "would / would (should) / could / might / had to", "'I will go.' -> he would go.  ('would/could/should/might': no change)"],
      ],
      colWidths: [30, 34, 36],
    },
    {
      type: "heading",
      text: "Special Sentence Types",
      red: true,
    },
    {
      type: "bullets",
      items: [
        "**Universal Truth / Fact:** Keep Simple Present even after `said`! (`The Sun rises in the east`, `Water boils at 100°C`, `Honesty is the best policy`).",
        "**Yes/No Questions:** Use `asked + if/whether + S + V` (never `that if`!).",
        "**Wh-Questions:** Reuse the exact wh-word (`what, where, why, when, how`) + `S + V`. Remove dummy `do/does/did`.",
        "**Commands / Requests / Advice:** Use `ordered / requested / advised / warned + O + (not) to + V1`. With **`forbade`**, drop `not`!",
        "**Suggestions (`Let us`):** `suggested / proposed that we/they should + V1`.",
        "**Exclamations:** `Hurrah!` -> `exclaimed with joy that`; `Alas!` -> `with sorrow`; `What a... / How...` -> replace with `very` or `great` inside statement order.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Direct vs Indirect Comparison Cards",
      red: true,
    },
    {
      type: "grammar",
      items: [
        {
          wrong: "Rohan ==told to me== that he will come tomorrow.",
          right: "Rohan ==told me== that he ==would== come ==the next day==.",
          why: "Never write `told to`; backshift `will -> would` and update `tomorrow -> the next day`.",
        },
        {
          wrong: "She asked me ==that where was I== going.",
          right: "She asked me ==where I was== going.",
          why: "Never put `that` before a wh-word, and keep statement word order (`I was`, NOT `was I`).",
        },
        {
          wrong: "The teacher said that honesty ==was== the best policy.",
          right: "The teacher said that honesty ==is== the best policy.",
          why: "Universal truths and proverbs stay in Simple Present — do NOT backshift them!",
        },
        {
          wrong: "He ==forbade== the children ==not to enter== the pool.",
          right: "He ==forbade== the children ==to enter== the pool.",
          why: "`Forbade` already means 'ordered not to'. Adding `not` creates a double-negative error.",
        },
        {
          wrong: "Maya says that she ==was== ready to leave now.",
          right: "Maya says that she ==is== ready to leave now.",
          why: "Reporting verb `says` is in Present tense, so do NOT backshift `am` to `was` or change `now`.",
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
      subtitle: "Six walkthroughs progressing from basic statements and SON=123 to multi-rule questions, commands, and exclamations.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Simple Statement + Time Shift",
          level: "Easy",
          q: "Convert to indirect speech: 'Neha said, \"I am cooking dinner now.\"'",
          steps: [
            "Step 1: Reporting verb `said` (Past) stays `said`; add `that`.",
            "Step 2: 1st person `I` matches Subject `Neha` -> `she`.",
            "Step 3: Backshift Present Continuous `am cooking` -> `was cooking`.",
            "Step 4: Shift time word `now` -> `then`.",
          ],
          ans: "Neha said that she was cooking dinner then.",
        },
        {
          title: "Present Reporting Verb (No Shift)",
          level: "Easy",
          q: "Convert to indirect speech: 'Arjun says, \"My brother works in Pune.\"'",
          steps: [
            "Step 1: Reporting verb `says` is PRESENT -> NO backshift gate!",
            "Step 2: 1st-person possessive `My` matches Subject `Arjun` -> `his`.",
            "Step 3: Keep Simple Present `works` unchanged.",
          ],
          ans: "Arjun says that his brother works in Pune.",
        },
        {
          title: "Wh-Question (No Inversion)",
          level: "Medium",
          q: "Convert to indirect speech: 'He said to me, \"Why did you miss the bus?\"'",
          steps: [
            "Step 1: `said to` becomes `asked`; keep wh-word `why` (no `that`).",
            "Step 2: 2nd person `you` matches Object `me` -> `I`.",
            "Step 3: Drop dummy `did`; Simple Past `miss` backshifts to Past Perfect `had missed`.",
            "Step 4: Place Subject before Verb and end with a full stop.",
          ],
          ans: "He asked me why I had missed the bus.",
        },
        {
          title: "Polite Negative Request",
          level: "Medium",
          q: "Convert to indirect speech: 'She said to him, \"Please do not open the window.\"'",
          steps: [
            "Step 1: `Please` signals a request -> `requested him` (drop `please`).",
            "Step 2: Negative command uses `not to + V1` -> `not to open`.",
            "Step 3: Keep the object `the window` unchanged.",
          ],
          ans: "She requested him not to open the window.",
        },
        {
          title: "Exclamation with 'What a'",
          level: "Hard",
          q: "Convert to indirect speech: 'The tourist said, \"What a peaceful valley this is!\"'",
          steps: [
            "Step 1: Replace `said` with `exclaimed` and add `that`.",
            "Step 2: Convert `this` -> `that` (or `it`); backshift `is` -> `was` in statement order.",
            "Step 3: Swap exclamatory `What a` with `a very` before the adjective `peaceful`.",
          ],
          ans: "The tourist exclaimed that it was a very peaceful valley.",
        },
        {
          title: "Reverse Indirect -> Direct",
          level: "Hard",
          q: "Convert to direct speech: 'Maya asked Rohan if he had submitted his form the previous day.'",
          steps: [
            "Step 1: `if` marks a Yes/No question -> revert `asked` to `said to` + quotes + `?`.",
            "Step 2: Revert `he / his` -> `you / your` (Rohan is listener).",
            "Step 3: Revert `had submitted` -> Simple Past `Did you submit` (hint: `the previous day` = `yesterday`!).",
          ],
          ans: 'Maya said to Rohan, "Did you submit your form yesterday?"',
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
      subtitle: "Kill 3 wrong options fast by checking the reporting verb tense, connector, and inverted question order.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Check Reporting Verb FIRST:** `says / will say`? Kill every option that backshifts tense! `said / asked`? Kill present tenses (unless universal truth).",
        "**Spot the Question Trap:** In indirect questions, `was he / had she / did you` (verb before subject) is **always WRONG**.",
        "**Scan Time Words Immediately:** Still see `tomorrow`, `yesterday`, `today`, `now`, or `here` after `said`? Eliminate immediately!",
        "**Drop `that` checks:** `that if`, `that whether`, `that why`, `that to` are **always illegal** double connectors.",
        "**Remember `had to` for `must`:** Past-time obligations convert `must` -> `had to`.",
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
        "**Writing `told to` or `asked to`:** Use `told me`, `asked me` — never insert `to` after `told` or `asked`.",
        "**Keeping `do/does/did` in wh-questions:** Say `where he went` or `where he had gone`, never `where did he go`.",
        "**Backshifting universal truths:** Saying `The Earth moved around the Sun` instead of `orbits/moves`.",
        "**Double negative with `forbade`:** Writing `forbade him not to smoke` instead of `forbade him to smoke`.",
        "**Forgetting 2nd-person pronoun shift:** `said to Neha, \"Your bag\"` -> `her bag`, NOT `your bag`.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Direct Trigger", "Correct Indirect Pattern", "Wrong Option Trap"],
      rows: [
        ["`He says, \"...\"`", "Keep original tense unchanged", "Backshifting to Past (`was/went`)"],
        ["`\"Are you...?\"`", "`asked + if/whether + S + was/were`", "`asked that if` or `asked was I`"],
        ["`\"Where did you...?\"`", "`asked + where + S + had + V3`", "`asked where did I go?`"],
        ["`\"Please + V1\"`", "`requested + O + to + V1`", "Keeping `please` or using `that`"],
        ["`\"Do not + V1\"`", "`advised + O + not to + V1` / `forbade + O + to + V1`", "`forbade + O + not to + V1`"],
        ["`\"Let us + V1\"`", "`suggested that we/they should + V1`", "`suggested us to` (less standard in formal exams)"],
      ],
      colWidths: [25, 39, 36],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: 'Convert into indirect speech: He said, "I write poems every night."',
      options: [
        "He said that he writes poems every night.",
        "He said that he wrote poems every night.",
        "He said that I wrote poems every night.",
        "He said that he had written poems every night.",
      ],
      ans: "B",
      sol: "Reporting verb `said` is Past, so 1st person `I` changes to `he` (SON=123), and Simple Present `write` backshifts one step to Simple Past `wrote`.",
    },
    {
      level: "Easy",
      q: 'Convert into indirect speech: She says, "I am ready for the trip."',
      options: [
        "She says that she was ready for the trip.",
        "She said that she is ready for the trip.",
        "She says that she is ready for the trip.",
        "She says that I am ready for the trip.",
      ],
      ans: "C",
      sol: "The reporting verb `says` is in Present tense, so do NOT backshift `am` to `was`. Only shift 1st person `I` to `she` -> `She says that she is ready for the trip.`",
    },
    {
      level: "Easy",
      q: 'Convert into indirect speech: Rohan said to me, "I will call you tomorrow."',
      options: [
        "Rohan told to me that he would call me the next day.",
        "Rohan told me that he will call me tomorrow.",
        "Rohan said me that he would call you the next day.",
        "Rohan told me that he would call me the next day.",
      ],
      ans: "D",
      sol: "`said to me` -> `told me` (never `told to`), `I` -> `he`, `you` -> `me`, `will` -> `would`, and `tomorrow` -> `the next day`.",
    },
    {
      level: "Easy",
      q: 'Convert into indirect speech: Anita said, "My bag is here now."',
      options: [
        "Anita said that her bag was there then.",
        "Anita said that her bag was here now.",
        "Anita said that my bag was there then.",
        "Anita said that her bag is there then.",
      ],
      ans: "A",
      sol: "Apply all 4 shifts: `My` -> `her`, `is` -> `was`, `here` -> `there`, and `now` -> `then` -> `Anita said that her bag was there then.`",
    },
    {
      level: "Easy",
      q: 'Convert into indirect speech: Maya said, "I finished the book yesterday."',
      options: [
        "Maya said that she finished the book yesterday.",
        "Maya said that she had finished the book the previous day.",
        "Maya said that she has finished the book the previous day.",
        "Maya said that she had finished the book yesterday.",
      ],
      ans: "B",
      sol: "Simple Past `finished` backshifts to Past Perfect `had finished` after Past reporting verb `said`, and `yesterday` becomes `the previous day`.",
    },
    {
      level: "Easy",
      q: 'Convert into indirect speech: The guard said, "You can enter after noon."',
      options: [
        "The guard said that I can enter after noon.",
        "The guard said that I may enter after noon.",
        "The guard said that I could enter after noon.",
        "The guard told that I could enter after noon.",
      ],
      ans: "C",
      sol: "Modal `can` backshifts to `could`, and `said` without an explicit object stays `said` (Option D misuses `told` without an object).",
    },
    {
      level: "Easy",
      q: 'Convert into indirect speech: He said to his sister, "Please pass the salt."',
      options: [
        "He said his sister to pass the salt.",
        "He requested his sister please pass the salt.",
        "He ordered his sister that she pass the salt.",
        "He requested his sister to pass the salt.",
      ],
      ans: "D",
      sol: "`Please` signals a polite request: replace `said to` with `requested`, drop `please`, and attach `to + V1` (`to pass the salt`).",
    },
    {
      level: "Medium",
      q: 'Convert into indirect speech: The teacher said, "Water boils at 100°C."',
      options: [
        "The teacher said that water boils at 100°C.",
        "The teacher said that water boiled at 100°C.",
        "The teacher said that water had boiled at 100°C.",
        "The teacher told that water boils at 100°C.",
      ],
      ans: "A",
      sol: "Universal scientific truths do NOT backshift even when the reporting verb is Past (`said`). Keep `boils` in Simple Present; D incorrectly uses `told` without an object.",
    },
    {
      level: "Medium",
      q: 'Convert into indirect speech: She asked me, "Are you attending the seminar?"',
      options: [
        "She asked me that if I was attending the seminar.",
        "She asked me if I was attending the seminar.",
        "She asked me if was I attending the seminar.",
        "She asked me if I am attending the seminar.",
      ],
      ans: "B",
      sol: "Yes/No question -> use `if` (never `that if`), shift `you` -> `I`, backshift `are` -> `was`, and restore statement order (`I was`, NOT `was I`).",
    },
    {
      level: "Medium",
      q: 'Convert into indirect speech: He asked her, "Where did you buy this watch?"',
      options: [
        "He asked her where did she buy that watch.",
        "He asked her where she bought this watch.",
        "He asked her where she had bought that watch.",
        "He asked her that where she had bought that watch.",
      ],
      ans: "C",
      sol: "Reuse `where` (no `that`), drop dummy `did`, backshift Simple Past to Past Perfect `had bought`, restore statement order (`she had bought`), and update `this` -> `that`.",
    },
    {
      level: "Medium",
      q: 'Convert into indirect speech: The doctor said to the patient, "Do not skip breakfast."',
      options: [
        "The doctor advised the patient to not skipped breakfast.",
        "The doctor said to the patient do not skip breakfast.",
        "The doctor forbade the patient not to skip breakfast.",
        "The doctor advised the patient not to skip breakfast.",
      ],
      ans: "D",
      sol: "Negative advice uses `advised + O + not to + V1`. Option C commits a double-negative error (`forbade ... not to`), and A uses invalid `not skipped`.",
    },
    {
      level: "Medium",
      q: 'Convert into indirect speech: They said, "We have booked the tickets."',
      options: [
        "They said that they had booked the tickets.",
        "They said that we had booked the tickets.",
        "They said that they have booked the tickets.",
        "They said that they booked the tickets.",
      ],
      ans: "A",
      sol: "1st-person plural `We` matches Subject `They` -> `they`, and Present Perfect `have booked` backshifts to Past Perfect `had booked`.",
    },
    {
      level: "Medium",
      q: 'Convert into indirect speech: Neha said to Arjun, "Your phone is ringing."',
      options: [
        "Neha told Arjun that her phone was ringing.",
        "Neha told Arjun that his phone was ringing.",
        "Neha told Arjun that your phone was ringing.",
        "Neha told to Arjun that his phone was ringing.",
      ],
      ans: "B",
      sol: "By SON=123, 2nd person `Your` matches Object `Arjun` -> `his`, `said to` -> `told` (no `to`), and `is ringing` -> `was ringing`.",
    },
    {
      level: "Medium",
      q: 'Convert into indirect speech: The players said, "Hurrah! We won the match!"',
      options: [
        "The players exclaimed with sorrow that they had won the match.",
        "The players said hurrah that they won the match.",
        "The players exclaimed with joy that they had won the match.",
        "The players exclaimed with joy that we had won the match.",
      ],
      ans: "C",
      sol: "`Hurrah!` expresses joy -> `exclaimed with joy that`. `We` shifts to `they`, and Simple Past `won` backshifts to Past Perfect `had won`.",
    },
    {
      level: "Hard",
      q: "Convert into direct speech: She asked him why he had been absent the previous day.",
      options: [
        'She said to him, "Why had you been absent yesterday?"',
        'She said to him, "Why were you absent the previous day?"',
        'She said to him, "Why you were absent yesterday?"',
        'She said to him, "Why were you absent yesterday?"',
      ],
      ans: "D",
      sol: "Reverse each rule: `the previous day` -> `yesterday`, Past Perfect `had been` -> Simple Past `were` (question order `were you`), `he` -> `you`, and restore `?` inside quotes.",
    },
    {
      level: "Hard",
      q: 'Convert into indirect speech using "forbade": The librarian said to the boys, "Do not make a noise."',
      options: [
        "The librarian forbade the boys to make a noise.",
        "The librarian forbade the boys not to make a noise.",
        "The librarian forbade to the boys to make a noise.",
        "The librarian forbade the boys that they do not make a noise.",
      ],
      ans: "A",
      sol: "`Forbade` already carries negation ('ordered not to'), so pair it directly with `to + V1`: `forbade the boys to make a noise.` Adding `not` (B) creates a double negative.",
    },
    {
      level: "Hard",
      q: 'Convert into indirect speech: Kiran said to us, "Let us start early tomorrow."',
      options: [
        "Kiran suggested us that we start early tomorrow.",
        "Kiran suggested that we should start early the next day.",
        "Kiran ordered us to start early the next day.",
        "Kiran suggested that they started early tomorrow.",
      ],
      ans: "B",
      sol: "Suggestions beginning with `Let us` convert via `suggested/proposed that we should + V1`, and `tomorrow` shifts to `the next day`. Options A and D leave `tomorrow` unchanged.",
    },
    {
      level: "Hard",
      q: 'Convert into indirect speech: He said, "I was painting the fence at dusk."',
      options: [
        "He said that he was painting the fence at dusk.",
        "He said that he painted the fence at dusk.",
        "He said that he had been painting the fence at dusk.",
        "He said that he has been painting the fence at dusk.",
      ],
      ans: "C",
      sol: "Past Continuous `was painting` backshifts to Past Perfect Continuous **`had been painting`** when the reporting verb `said` is in Past tense.",
    },
    {
      level: "Hard",
      q: 'Convert into indirect speech: Meera said, "What a brilliant idea this is!"',
      options: [
        "Meera exclaimed that what a brilliant idea that was.",
        "Meera exclaimed that this is a very brilliant idea.",
        "Meera exclaimed that was a very brilliant idea.",
        "Meera exclaimed that it was a very brilliant idea.",
      ],
      ans: "D",
      sol: "Drop `What a`, convert exclamation to statement order with `very`, shift `this` -> `it/that`, and backshift `is` -> `was` -> `Meera exclaimed that it was a very brilliant idea.`",
    },
    {
      level: "Hard",
      q: 'Convert into indirect speech: The officer said to the traveller, "Have you carried your passport here today?"',
      options: [
        "The officer asked the traveller if he had carried his passport there that day.",
        "The officer asked the traveller if he carried his passport here that day.",
        "The officer asked the traveller whether had he carried his passport there that day.",
        "The officer told the traveller if he had carried his passport there today.",
      ],
      ans: "A",
      sol: "Check all 5 shifts: `said to` -> `asked`, Yes/No -> `if`, `you/your` -> `he/his`, `have carried` -> `had carried` (statement order), `here` -> `there`, `today` -> `that day`.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Rule Pillar", "Conversion Formula", "Non-Negotiable Exception"],
      rows: [
        ["Reporting Gate", "Past reporting verb -> backshift 1 step", "Present/Future reporting verb OR universal truth -> NO shift"],
        ["Pronouns (SON=123)", "1st->Subject  |  2nd->Object  |  3rd->Same", "Always drop `to` after `told` and `asked`"],
        ["Time / Place", "`now->then`, `today->that day`, `here->there`", "`yesterday->previous day`, `tomorrow->next day`"],
        ["Questions / Orders", "`if/whether/wh + S + V`  |  `(not) to + V1`", "Never invert reported questions; `forbade` takes NO `not`"],
      ],
      colWidths: [22, 38, 40],
    },
    {
      type: "callout",
      fullWidth: false,
      title: "60-Second Exam-Day Checklist",
      items: [
        "**Check reporting verb FIRST:** `says`/`will say` -> zero backshift; `said`/`told`/`asked` -> step tense backward once.",
        "**Apply SON=123 pronoun check:** Verify every `I/we/my` (Subject), `you/your` (Object), and `he/she/they` (unchanged).",
        "**Scan time/place words:** Confirm `now`, `today`, `yesterday`, `tomorrow`, `here`, `this`, `these` are all shifted after `said`.",
        "**Check question order:** Subject MUST come before verb (`if he was`, `where she had gone`), with zero `?` mark.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "Final Red-Flag Traps",
      items: [
        "**`told to` / `asked to`:** Illegal — always say `told me`, `asked her` directly.",
        "**Double connectors:** `that if`, `that whether`, `that why`, `that to` are NEVER correct.",
        "**Double negative with `forbade`:** Write `forbade him to enter`, NEVER `forbade him not to enter`.",
        "**Universal truth backshift:** Keep `The Sun rises` and `Water boils` in Simple Present even after `said`.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.0,
      headers: ["Rapid Self-Recall Prompt", "Instant Answer", "Rule Trigger"],
      rows: [
        ["He says, 'I am late.'", "He says that he is late.", "Present reporting verb -> NO backshift"],
        ["She asked, 'Did you eat?'", "She asked if I had eaten.", "Yes/No -> `if`, drop `did`, Past Perf., statement order"],
        ["He said, 'Must I leave today?'", "He asked if he had to leave that day.", "`must` -> `had to`, `today` -> `that day`"],
        ["They said, 'Let us wait here.'", "They suggested that we/they should wait there.", "`Let us` -> `suggested that ... should`"],
      ],
      colWidths: [34, 34, 32],
    },
  ],
};

// ===========================================================================
// MODULE 08: VA_08_Sentence_Correction.pdf (20 MCQs)
// ===========================================================================

const VA_08 = {
  filename: "VA_08_Sentence_Correction.pdf",
  moduleTag: "MODULE 08",
  folderLabel: "8. Sentence Correct.",
  title: "Sentence Correction",
  subtitle: "Repair faulty sentences systematically using 7 high-yield pillars: agreement, tense, pronouns, parallelism, modifiers, conciseness, and comparisons.",
  keyOutcomes: [
    "Diagnose sentences across all 7 classic error pillars without relying on guesswork or 'what sounds okay'.",
    "Fix pronoun antecedent ambiguity, dangling introductory modifiers, and misplaced limiters like 'only'.",
    "Enforce strict parallelism in lists and correlative pairs ('both...and', 'not only...but also').",
    "Eliminate redundancy and write apples-to-apples comparisons using 'that of' / 'those of' and 'any other'.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Sentence correction exams rarely invent obscure grammar — almost every error comes from 7 repeating structural pillars.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "Do not judge a sentence purely by how it *sounds* in casual conversation — everyday speech hides errors like `return back`, `that` mismatches, and dangling modifiers. Instead, treat every sentence like a blueprint and run it through **7 structural checks**: Subject-Verb, Tense, Pronoun Antecedent, Parallelism, Modifiers, Conciseness, and Comparisons.",
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Golden Clarity Principle",
      text: "A corrected sentence must satisfy **three tests** simultaneously: (1) **Grammatically exact**, (2) **Unambiguous meaning** (one clear interpretation), and (3) **Concise** (zero needless or repeated words). Shorter beats wordy whenever both are exact!",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "Structural Diagnostic Flow (7-Pillar Check)",
      height: 60,
      steps: [
        { tag: "PILLARS 1-2", title: "SVA & Tense", sub: "Head noun + timeline" },
        { tag: "PILLAR 3", title: "Pronouns", sub: "1 clear antecedent", highlight: true },
        { tag: "PILLAR 4", title: "Parallelism", sub: "Same shape in lists" },
        { tag: "PILLAR 5", title: "Modifiers", sub: "Touch the real doer", highlight: true },
        { tag: "PILLARS 6-7", title: "Concise & Comp.", sub: "No fluff; that/those of" },
      ],
      note: "Check meaning FIRST: a sentence can look polished yet compare a city to a climate or make a building 'walk'!",
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Compact formulas for parallel structures, apples-to-apples comparisons, and modifier placement.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Correlative Parallelism Rule",
          formula: "not only [X] but also [Y]   |   both [X] and [Y]   (X, Y = SAME form)",
          why: "If `[X]` is a noun phrase, `[Y]` must be a noun phrase; if `[X]` is `to + V1`, `[Y]` must be `to + V1`.",
        },
        {
          name: "Apples-to-Apples Comparison",
          formula: "Singular: 'that of'   |   Plural: 'those of'   |   Same group: 'any other'",
          why: "Compare climate to climate (`than that of Pune`) and roads to roads (`than those of town`), never quality to a place.",
        },
        {
          name: "Modifier Touch Rule",
          formula: "[Introductory -ing / -ed phrase],  [TRUE DOER right here!]",
          why: "Whatever sits directly after the comma is read as the doer of the opening phrase — mismatch creates a dangling modifier.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "High-Yield Redundancy Kill List",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.45,
      headers: ["Wordy / Redundant", "Clean Exact Fix"],
      rows: [
        ["return back / revert back", "return / revert"],
        ["repeat again / merge together", "repeat / merge"],
        ["past history / final conclusion", "history / conclusion"],
        ["completely unanimous / free gift", "unanimous / gift"],
        ["sufficient enough / more better", "sufficient / better"],
        ["advance planning / exact same", "planning / same"],
        ["due to the fact that", "because"],
      ],
      colWidths: [54, 46],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Deep dive into all 7 pillars with side-by-side wrong-vs-right correction cards.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "The 7 Error Pillars Explained",
      red: true,
    },
    {
      type: "bullets",
      items: [
        "**1. Subject-Verb Agreement:** Cross out prepositional phrases (`of the books`, `along with his team`, `as well as the staff`) to find the TRUE head noun.",
        "**2. Tense Consistency:** Keep events in one logical timeline. Pair conditionals strictly: `If + V2 -> would + V1`; `If + had V3 -> would have V3`.",
        "**3. Pronoun Antecedent Clarity:** Every `he, she, it, they` must point to ONE clear earlier noun matching in number. If two males appear (`When Ravi met Karan, he smiled`), repeat the name instead of leaving `he` vague!",
        "**4. Parallelism:** List items must wear matching grammar uniforms: `reading, writing, and jogging` (all `-ing`), NOT `reading, writing, and to jog`.",
        "**5. Modifiers:** Opening phrases attach to the comma's neighbor. Place limiters (`only`, `just`, `almost`) directly before the word they restrict.",
        "**6. Redundancy / Wordiness:** Delete doubled meanings (`repeat again`, `final outcome`, `true fact`, `basic fundamentals`) and bloated connectors.",
        "**7. Comparisons:** Never compare apples to oranges (`salaries ... than nearby towns` -> `than those of nearby towns`). Add `other` when comparing within the same set (`better than any other player`).",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Wrong vs Right Correction Cards",
      red: true,
    },
    {
      type: "grammar",
      items: [
        {
          wrong: "The box of old tools ==are== lying near the garage.",
          right: "The box of old tools ==is== lying near the garage.",
          why: "Head subject is singular `box` (`of old tools` is just a modifier), so the verb must be `is`.",
        },
        {
          wrong: "She likes ==swimming, cycling, and to run==.",
          right: "She likes ==swimming, cycling, and running==.",
          why: "Items in a list must be parallel: three `-ing` gerunds (`swimming, cycling, running`).",
        },
        {
          wrong: "==Walking down the lane, the mango trees== looked lush.",
          right: "==Walking down the lane, I saw== lush mango trees.",
          why: "Trees cannot walk! The real doer (`I`) must sit directly after the comma.",
        },
        {
          wrong: "The climate of Shimla is cooler than ==Delhi==.",
          right: "The climate of Shimla is cooler than ==that of Delhi==.",
          why: "Compare climate to climate (`that of Delhi`), not climate to a city.",
        },
        {
          wrong: "Gold is more precious than ==any metal== in this vault.",
          right: "Gold is more precious than ==any other metal== in this vault.",
          why: "Gold is itself a metal; without `other`, it illogically claims gold is more precious than itself!",
        },
        {
          wrong: "Please ==repeat again== the ==final conclusion== of the report.",
          right: "Please ==repeat== the ==conclusion== of the report.",
          why: "`Repeat` already implies 'again', and `conclusion` already implies 'final'.",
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
      subtitle: "Six walkthroughs progressing from Easy single-pillar fixes to Hard multi-pillar structural rewrites.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Subject-Verb Across 'of' Phrase",
          level: "Easy",
          q: "Correct: 'The quality of these printed charts have improved sharply.'",
          steps: [
            "Step 1: Cross out the phrase `of these printed charts`.",
            "Step 2: True subject = `The quality` (singular).",
            "Step 3: Change plural `have improved` -> singular `has improved`.",
          ],
          ans: "The quality of these printed charts has improved sharply.",
        },
        {
          title: "Redundancy Removal",
          level: "Easy",
          q: "Correct: 'In my personal opinion, we should merge the two teams together.'",
          steps: [
            "Step 1: `personal` is implied by `my` (keep `In my opinion`).",
            "Step 2: `together` is implied by `merge` (drop `together`).",
          ],
          ans: "In my opinion, we should merge the two teams.",
        },
        {
          title: "Correlative Parallelism",
          level: "Medium",
          q: "Correct: 'He not only wants to study law but also medicine.'",
          steps: [
            "Step 1: Check what follows `but also` -> `medicine` (a noun).",
            "Step 2: `not only` sits before `wants to study` (verb phrase) — mismatch!",
            "Step 3: Slide `not only` directly before the noun `law` so both tags frame nouns.",
          ],
          ans: "He wants to study not only law but also medicine.",
        },
        {
          title: "Plural Comparison ('those of')",
          level: "Medium",
          q: "Correct: 'The wages of factory clerks here exceed the neighboring town.'",
          steps: [
            "Step 1: What is being compared? `wages` (plural noun), NOT a town!",
            "Step 2: Insert plural placeholder `those of` -> `those of the neighboring town` (or `those of clerks in the neighboring town`).",
          ],
          ans: "The wages of factory clerks here exceed those of the neighboring town.",
        },
        {
          title: "Ambiguous Pronoun Antecedent",
          level: "Hard",
          q: "Clarify: 'When Aarav returned the laptop to Dev, he noticed a scratch on the lid.'",
          steps: [
            "Step 1: Spot the pronoun `he`. Two singular male nouns precede it (`Aarav` and `Dev`).",
            "Step 2: A reader cannot tell who noticed the scratch.",
            "Step 3: Replace `he` with the intended name (`Aarav` or `Dev`) to eliminate ambiguity.",
          ],
          ans: "When Aarav returned the laptop to Dev, Dev noticed a scratch on the lid.",
        },
        {
          title: "Modifier + Parallelism + Conciseness",
          level: "Hard",
          q: "Correct: 'Running to catch the train, the heavy suitcase dropped by Riya and she tore her sleeve.'",
          steps: [
            "Step 1: Dangling modifier: `Running to catch the train` must touch `Riya`, not `the heavy suitcase`.",
            "Step 2: Switch passive `dropped by Riya` to active `Riya dropped` so both verbs share subject `Riya` cleanly.",
            "Step 3: Keep parallel active past verbs: `dropped` and `tore`.",
          ],
          ans: "Running to catch the train, Riya dropped her heavy suitcase and tore her sleeve.",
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
      subtitle: "Catch subtle structural flaws in seconds with the comma-touch test, name-check, and parallel mirror scan.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Cross out `of / along with` phrases:** Shrink long subjects down to 1 noun + 1 verb immediately.",
        "**Mirror test for `and / or / but also`:** Read the word right after `not only` and the word right after `but also` — do their parts of speech match?",
        "**Comma-touch test:** Cover the opening phrase; ask 'Can the FIRST noun after the comma actually do this action?'",
        "**`that/those of` trigger:** Whenever you see `than` or `unlike` comparing two `X of Y` phrases, check for `that of` (singular) or `those of` (plural).",
        "**Two-name pronoun scan:** If two same-gender names appear before `he/she`, flag the pronoun for ambiguity!",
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
        "**Picking the longest choice:** Wordy phrases (`in the event that`, `at this point in time`) lose to crisp ones (`if`, `now`).",
        "**Ignoring `other` in group comparisons:** Saying `taller than any boy in his class` instead of `any other boy`.",
        "**Leaving `only` too far from its target:** `She only baked two cakes` (means she did nothing else) vs `She baked only two cakes` (just 2!).",
        "**Mixing noun and clause forms in lists:** `speed, accuracy, and being reliable` -> `speed, accuracy, and reliability`.",
        "**Forgetting singular `that of` vs plural `those of`:** Using `that of` for a plural noun like `streets` or `prices`.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Signal Word in Sentence", "Pillar to Check Immediately", "Fast Fix"],
      rows: [
        ["Opening `V-ing / V3 ... ,`", "Dangling modifier", "Put the true human/thing doer right after the comma"],
        ["`not only ... but also` / `both ... and`", "Correlative parallelism", "Place both tags right before identical grammar shapes"],
        ["`... than [Place/City]`", "Apples-to-apples comparison", "Insert `that of` (singular) or `those of` (plural)"],
        ["`... than any [same category]`", "Self-comparison trap", "Insert `other` -> `than any other`"],
        ["`back / again / together / final`", "Redundancy check", "Delete if the verb/noun already carries that meaning"],
        ["`he / she / they` after 2 nouns", "Pronoun antecedent clarity", "Repeat the exact intended noun to remove ambiguity"],
      ],
      colWidths: [32, 29, 39],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Choose the grammatically correct sentence.",
      options: [
        "The list of overdue library books are missing from the desk.",
        "The list of overdue library books were missing from the desk.",
        "The list of overdue library books is missing from the desk.",
        "The list of overdue library books have been missing from the desk.",
      ],
      ans: "C",
      sol: "Cross out the modifier `of overdue library books`. The true subject is singular `The list`, so it requires singular verb `is` (Option C).",
    },
    {
      level: "Easy",
      q: "Select the most concise and correct sentence.",
      options: [
        "Please return back the borrowed folder before Friday.",
        "Please return again the borrowed folder before Friday.",
        "Please revert back the borrowed folder before Friday.",
        "Please return the borrowed folder before Friday.",
      ],
      ans: "D",
      sol: "`Return` already means 'give/come back'. Pairing it with `back` or `again` (A, B, C) is redundant.",
    },
    {
      level: "Easy",
      q: "Choose the sentence with proper parallelism.",
      options: [
        "Arjun enjoys swimming, cycling, and running.",
        "Arjun enjoys swimming, cycling, and to run.",
        "Arjun enjoys to swim, cycling, and running.",
        "Arjun enjoys swimming, to cycle, and runs.",
      ],
      ans: "A",
      sol: "All three items joined by `and` must share the same form. Option A uses three `-ing` gerunds (`swimming, cycling, running`).",
    },
    {
      level: "Easy",
      q: "Choose the sentence with correct pronoun agreement.",
      options: [
        "The committee published their annual report yesterday.",
        "The committee published its annual report yesterday.",
        "The committee published it's annual report yesterday.",
        "The committee published his annual report yesterday.",
      ],
      ans: "B",
      sol: "`Committee` acting as a single unified body is singular neuter, so it takes possessive determiner `its` (NO apostrophe — `it's` means `it is`).",
    },
    {
      level: "Easy",
      q: "Choose the sentence with consistent tense.",
      options: [
        "She unlocked the gate, entered the room, and switches on the lamp.",
        "She unlocks the gate, entered the room, and switched on the lamp.",
        "She unlocked the gate, entered the room, and switched on the lamp.",
        "She unlocked the gate, enters the room, and switched on the lamp.",
      ],
      ans: "C",
      sol: "Three sequential past actions in one timeline must all stay in Simple Past: `unlocked`, `entered`, and `switched`.",
    },
    {
      level: "Easy",
      q: "Select the grammatically correct comparison.",
      options: [
        "This route is more faster than the highway during peak hours.",
        "This route is more fast than the highway during peak hours.",
        "This route is fastest than the highway during peak hours.",
        "This route is faster than the highway during peak hours.",
      ],
      ans: "D",
      sol: "Never combine `more` with `-er` (A), never use `more fast` when `faster` exists (B), and never pair superlative `fastest` with `than` (C).",
    },
    {
      level: "Easy",
      q: "Which sentence correctly places `only` to mean he ate a single apple and no other food?",
      options: [
        "He ate only one apple for breakfast.",
        "Only he ate one apple for breakfast.",
        "He only ate one apple for breakfast.",
        "He ate one apple for breakfast only.",
      ],
      ans: "A",
      sol: "Place `only` directly before the element it limits (`one apple`). Option B means nobody else ate it, C vaguely modifies `ate`, and D limits the mealtime `breakfast`.",
    },
    {
      level: "Medium",
      q: "Choose the sentence with exact correlative parallelism.",
      options: [
        "She not only is an efficient coder but also a patient mentor.",
        "She is not only an efficient coder but also a patient mentor.",
        "She is not only an efficient coder but also mentoring patiently.",
        "She is both an efficient coder but also a patient mentor.",
      ],
      ans: "B",
      sol: "`not only` and `but also` must directly precede matching structures: noun phrase `an efficient coder` and noun phrase `a patient mentor`. Option D wrongly mixes `both` with `but also`.",
    },
    {
      level: "Medium",
      q: "Choose the sentence with a logically valid comparison.",
      options: [
        "The population of Tokyo is larger than Zurich.",
        "The population of Tokyo is larger than those of Zurich.",
        "The population of Tokyo is larger than that of Zurich.",
        "The population of Tokyo is more large than that of Zurich.",
      ],
      ans: "C",
      sol: "Compare `population` (singular) with `population`, using singular placeholder **`that of`** (`than that of Zurich`). Option B wrongly uses plural `those of`.",
    },
    {
      level: "Medium",
      q: "Choose the sentence with a valid plural comparison.",
      options: [
        "The roads of this district are wider than the neighboring town.",
        "The roads of this district are wider than that of the neighboring town.",
        "The roads of this district are more wider than those of the neighboring town.",
        "The roads of this district are wider than those of the neighboring town.",
      ],
      ans: "D",
      sol: "`Roads` is plural, so substitute plural **`those of`** (`than those of the neighboring town`). Option B uses singular `that of`, and C uses double comparative `more wider`.",
    },
    {
      level: "Medium",
      q: "Choose the sentence WITHOUT a dangling modifier.",
      options: [
        "Driving through the thick fog, I barely spotted the signboard.",
        "Driving through the thick fog, the signboard was barely spotted.",
        "Driving through the thick fog, the road looked deserted to me.",
        "Driving through the thick fog, a bright headlight flashed suddenly.",
      ],
      ans: "A",
      sol: "Who was driving? `I`! Only Option A places the actual driver directly after the comma. Signboards, roads, and headlights cannot drive.",
    },
    {
      level: "Medium",
      q: "Choose the logically accurate comparative sentence.",
      options: [
        "Iron is more useful than any metal in modern construction.",
        "Iron is more useful than any other metal in modern construction.",
        "Iron is most useful than any other metal in modern construction.",
        "Iron is more useful than all metal in modern construction.",
      ],
      ans: "B",
      sol: "Iron belongs to the group `metals`, so you must add **`other`** (`any other metal`) to avoid illogically comparing iron against itself. Option C mixes superlative `most` with `than`.",
    },
    {
      level: "Medium",
      q: "Select the sentence free from redundancy.",
      options: [
        "The two sides reached a completely unanimous agreement to cut delays.",
        "The two sides reached a unanimous mutual agreement to cut delays.",
        "The two sides reached a unanimous agreement to cut delays.",
        "The two sides reached a unanimous agreement together to cut delays.",
      ],
      ans: "C",
      sol: "`Unanimous` already means '100% shared and mutual by all together'. Adding `completely`, `mutual`, or `together` (A, B, D) is redundant.",
    },
    {
      level: "Medium",
      q: "Choose the sentence with exact conditional tense pairing.",
      options: [
        "If she practiced daily, she would have won the medal.",
        "If she had practiced daily, she would win the medal.",
        "If she had practiced daily, she will have won the medal.",
        "If she had practiced daily, she would have won the medal.",
      ],
      ans: "D",
      sol: "The third conditional (unreal past) strictly pairs `If + had + V3` with `would have + V3`. Option D matches both halves exactly.",
    },
    {
      level: "Hard",
      q: "Choose the sentence with CLEAR, unambiguous pronoun antecedent clarity.",
      options: [
        "When Vikram spoke to Karan, Vikram admitted misreading the chart.",
        "When Vikram spoke to Karan, he admitted that he had misread the chart.",
        "He spoke to Karan and admitted that he had misread his chart.",
        "Vikram spoke to Karan, and he told him he misread the chart.",
      ],
      ans: "A",
      sol: "In B, C, and D, `he` could mean either Vikram or Karan. Only Option A repeats `Vikram` and removes the ambiguous pronoun completely, making it 100% clear who admitted the mistake.",
    },
    {
      level: "Hard",
      q: "Choose the sentence with flawless correlative parallelism.",
      options: [
        "The new policy aims both to reduce paper waste and speeding up approvals.",
        "The new policy aims both to reduce paper waste and to speed up approvals.",
        "The new policy both aims to reduce paper waste and to speed up approvals.",
        "The new policy aims to both reduce paper waste and to speed up approvals.",
      ],
      ans: "B",
      sol: "`both` sits directly before `to reduce ...` and `and` sits directly before `to speed up ...` — two exact parallel `to + V1` infinitive phrases! Options A, C, and D misalign `both` or mix `-ing` with `to + V1`.",
    },
    {
      level: "Hard",
      q: "Select the sentence with exact modifier placement AND subject-verb agreement.",
      options: [
        "Packed neatly in wooden crates, the gallery received the antique lamps undamaged.",
        "Packed neatly in wooden crates, the antique lamps was undamaged on arrival.",
        "Packed neatly in wooden crates, the antique lamps arrived undamaged at the gallery.",
        "Packing neatly in wooden crates, the antique lamps arrived undamaged at the gallery.",
      ],
      ans: "C",
      sol: "What was packed in crates? `the antique lamps` (must sit right after the comma; eliminates A). Lamps are plural (eliminates `was` in B). Lamps are passively packed, not actively packing (eliminates `Packing` in D).",
    },
    {
      level: "Hard",
      q: "Choose the sentence with an exact apples-to-apples comparison.",
      options: [
        "The salaries of junior clerks here are higher than nearby towns.",
        "The salaries of junior clerks here are higher than clerks in nearby towns.",
        "The salaries of junior clerks here are higher than that of clerks in nearby towns.",
        "The salaries of junior clerks here are higher than those of clerks in nearby towns.",
      ],
      ans: "D",
      sol: "We must compare plural `salaries` with plural `salaries` (NOT towns in A, NOT people/clerks in B, NOT singular `that of` in C). Option D uses **`those of clerks`** cleanly.",
    },
    {
      level: "Hard",
      q: "Choose the clearest, parallel, and most concise revision.",
      options: [
        "Because the bridge was damaged, officials closed the lane, posted warning signs, and rerouted traffic.",
        "Due to the fact that the bridge was damaged, officials closed the lane, posted warning signs, and traffic was rerouted.",
        "Because the bridge was damaged, officials closed the lane, warning signs were posted, and rerouted traffic.",
        "Because of the damage to the bridge, the lane was closed, posting warning signs, and officials rerouted traffic.",
      ],
      ans: "A",
      sol: "Option A uses concise `Because` (vs wordy `Due to the fact that` in B) and keeps three active, parallel past verbs under one subject `officials`: `closed`, `posted`, and `rerouted`.",
    },
    {
      level: "Hard",
      q: "Select the completely error-free sentence combining modifier, verb, and comparison rules.",
      options: [
        "Having completed the inspection, the keys were returned by the engineer, noting this wing's lights were brighter than the east wing.",
        "Having completed the inspection, the engineer returned the keys and noted that this wing's lights were brighter than those of the east wing.",
        "Having completed the inspection, the engineer returned back the keys and noted that this wing's lights were brighter than that of the east wing.",
        "Having completed the inspection, the engineer returned the keys and noting that this wing's lights were brighter than those of the east wing.",
      ],
      ans: "B",
      sol: "Check all 4 traps: modifier touches `the engineer` (kills A), no `returned back` redundancy (kills C), parallel past verbs `returned ... and noted` (kills D), and plural `lights` matches `those of the east wing` (kills A and C).",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Error Pillar", "Core Test Question", "Classic Correction"],
      rows: [
        ["SVA & Tense", "Ignore `of/with` phrases; same timeline?", "`box of tools is`; `If had V3 -> would have V3`"],
        ["Pronouns & Parallel", "1 clear antecedent? Same grammar shape?", "Repeat name if 2 match; `to read and to write`"],
        ["Modifiers", "Does the intro phrase touch the true doer?", "`Walking in, I saw...` (NOT `the trees looked...`)"],
        ["Concise & Compare", "Any duplicate word? Apples-to-apples?", "`return` (no back); `that of` / `those of` / `any other`"],
      ],
      colWidths: [22, 38, 40],
    },
    {
      type: "callout",
      fullWidth: false,
      title: "60-Second Exam-Day Checklist",
      items: [
        "**Shrink the subject:** Mentally cross out `of / with / along with` phrases before checking verb agreement.",
        "**Run the comma-touch test:** Every opening `-ing` or `-ed` phrase must describe the FIRST noun directly after the comma.",
        "**Mirror both halves:** Check identical form around `and / or / both...and / not only...but also`.",
        "**Compare equal things:** Spot `than` / `unlike` -> confirm `that of` (singular), `those of` (plural), or `any other`.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "Final Red-Flag Traps",
      items: [
        "**Ambiguous `he / she / it`:** When two same-gender nouns appear earlier, repeat the exact intended noun.",
        "**Redundant doubles:** Cut `return back`, `repeat again`, `final conclusion`, `completely unanimous`, `more better`.",
        "**Misplaced `only`:** Put `only` right before the exact word it limits (`ate only one apple`).",
        "**Wordy winner illusion:** Never choose a 5-word filler phrase (`due to the fact that`) over a clean 1-word fix (`because`).",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.0,
      headers: ["Rapid Self-Recall Prompt", "Instant Fix", "Pillar Tested"],
      rows: [
        ["The bouquet of roses were fresh.", "`was` fresh", "SVA across `of` phrase"],
        ["Driving home, a deer crossed the road.", "`Driving home, I saw a deer...`", "Dangling modifier"],
        ["Roads here beat nearby villages.", "`...than those of nearby villages.`", "Apples-to-apples (`those of`)"],
        ["She likes hiking, biking, and to camp.", "`...hiking, biking, and camping.`", "List parallelism"],
      ],
      colWidths: [35, 34, 31],
    },
  ],
};

// ===========================================================================
// MODULE 09: VA_09_Error_Spotting.pdf (20 MCQs)
// ===========================================================================

const VA_09 = {
  filename: "VA_09_Error_Spotting.pdf",
  moduleTag: "MODULE 09",
  folderLabel: "9. Error Spotting",
  title: "Error Spotting",
  subtitle: "Crack 4-part slash '(a) / (b) / (c) / (d) No error' questions with a 6-step scan checklist and tricky correlative traps.",
  keyOutcomes: [
    "Navigate authentic 4-part slash questions systematically instead of rereading blindly.",
    "Run the 6-step scan checklist: verb -> pronoun -> tense -> preposition -> article/adjective -> parallelism.",
    "Catch high-frequency exam traps ('scarcely...when', 'no sooner...than', 'lest...should', 'prefer...to', 'hardly').",
    "Distinguish genuine 'No error' sentences accurately without inventing fake mistakes.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Error spotting splits one sentence with slashes into parts (a), (b), (c), and (d) — your job is to isolate the single flawed part or mark No error.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "In placement tests, error spotting appears in the classic **4-part slash format**: `(a) ... / (b) ... / (c) ... / (d) No error` (or four separate sentence parts where any part, including `(d)`, may hold the error). Exactly **one** part contains an objective grammar error — or the sentence is completely clean (`No error`). Never hunt for style preferences or rewrite correct phrasing!",
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Why Students Lose Easy Marks",
      text: "Most students read too fast looking for something that 'feels weird'. That causes **two costly errors**: (1) missing silent traps like `neither of + plural noun + singular verb`, and (2) over-correcting valid sentences instead of confidently selecting **`No error`**!",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "Systematic 6-Step Error-Spotting Scan Checklist",
      height: 60,
      steps: [
        { tag: "CHECK 1", title: "Verb & SVA", sub: "Head noun match?", highlight: true },
        { tag: "CHECK 2", title: "Pronoun", sub: "Case & number?" },
        { tag: "CHECK 3", title: "Tense", sub: "Since/for & pairs" },
        { tag: "CHECK 4", title: "Preposition", sub: "to / than / with / at" },
        { tag: "CHECK 5", title: "Article / Adj", sub: "a/an/the, uncountable" },
        { tag: "CHECK 6", title: "Parallel / Pairs", sub: "when/than/should", highlight: true },
      ],
      note: "Run all 6 checks calmly before marking 'No error'. Usually 1 of the 6 flags lights up inside 15 seconds.",
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Exact correlative word pairings and singular-verb rules tested repeatedly in placement exams.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Inversion + Pair Rules",
          formula: "Scarcely/Hardly + had S + V3 ... WHEN   |   No sooner + did S + V1 / had S + V3 ... THAN",
          why: "Starting with a negative adverb forces **helper BEFORE subject** (inversion) and locks the partner (`when` vs `than`).",
        },
        {
          name: "`Lest` & `Prefer` Pairing Rules",
          formula: "lest + S + SHOULD + V1 (NO 'not'!)   |   prefer X TO Y (NO 'than'!)",
          why: "`Lest` means 'for fear that ... should not', so it already carries negation; `prefer` pairs with `to`, like Latin comparatives (`senior/junior to`).",
        },
        {
          name: "`Neither/Each/One of` Rule",
          formula: "(Neither / Either / Each / One) of + PLURAL noun + SINGULAR verb",
          why: "You pick *one* out of *many*: the noun after `of` is plural (`boxes`), yet the verb stays singular (`contains`).",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "High-Frequency Pair & Negation Matrix",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.45,
      headers: ["Trigger Word", "Mandatory Partner / Rule", "Trap to Reject"],
      rows: [
        ["scarcely / hardly", "when (never than)", "hardly ... than"],
        ["no sooner", "than (never when/then)", "no sooner ... when"],
        ["lest", "should + V1 (no 'not')", "lest ... will / should not"],
        ["prefer", "to (for nouns / V-ing)", "prefer ... than"],
        ["senior/junior/superior", "to", "senior/junior ... than"],
        ["although / though", "yet (or just comma)", "although ... but"],
        ["unless / until / hardly", "no 'not' in same clause", "unless you do not"],
      ],
      colWidths: [31, 37, 32],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Master segment-splitting tricks, relative-clause traps, double negatives, and high-yield comparison cards.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Subtle Error-Spotting Traps Explained",
      red: true,
    },
    {
      type: "bullets",
      items: [
        "**`One of the + Plural Noun + who/that`:** Inside the relative clause, the verb matches the **plural noun**! (`One of the books that WERE torn HAS arrived`).",
        "**`As well as / Along with / Together with`:** Treat as a side note — verb matches the **FIRST** subject (`The manager, with two analysts, HAS left`).",
        "**`Neither ... nor / Either ... or`:** Verb matches the **NEAREST** subject (`Neither the principal nor the teachers WERE told`).",
        "**`Since` vs `For`:** `since` = starting point (`since Monday`, `since 9 AM`); `for` = duration (`for three hours`, `for five days`). Pair with Perfect / Perfect Continuous!",
        "**`It is high time / It is time + S`:** Always followed by **Simple Past (`V2`)**, NOT Present (`It is high time we repaired the bridge`).",
        "**Invisible Double Negatives:** `hardly`, `scarcely`, `barely`, `seldom`, `lest`, `unless`, `until`, `forbid`, and `deny` already carry negation — never pair with `not`!",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Slash-Format Trap Comparison Cards",
      red: true,
    },
    {
      type: "grammar",
      items: [
        {
          wrong: "==No sooner the train stopped== / than people rushed out.",
          right: "==No sooner had the train stopped== / than people rushed out.",
          why: "`No sooner` at the front forces inversion (`had the train stopped` or `did the train stop`) before `than`.",
        },
        {
          wrong: "Hardly had he sat down / ==than== / the phone rang.",
          right: "Hardly had he sat down / ==when== / the phone rang.",
          why: "`Hardly` and `scarcely` ALWAYS pair with **`when`** (never `than`).",
        },
        {
          wrong: "Carry an umbrella / lest you ==will get== wet.",
          right: "Carry an umbrella / lest you ==should get== wet.",
          why: "`Lest` strictly takes **`should + V1`** — never `will`, `would`, or `should not`.",
        },
        {
          wrong: "Neither of the boys / ==have submitted== / their project.",
          right: "Neither of the boys / ==has submitted== / his project.",
          why: "`Neither of` takes a plural noun (`boys`) yet requires a **singular verb** (`has`) and singular pronoun (`his`).",
        },
        {
          wrong: "==Although== he ran fast, / ==but== he missed the bus.",
          right: "==Although== he ran fast, / he missed the bus. *(or `yet`)*",
          why: "Never combine `although/though` with `but` in the same sentence.",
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
      subtitle: "Walk through 6 slash-format questions using the 6-step checklist — including one genuine 'No error' case.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "'Each of' + Verb Agreement",
          level: "Easy",
          q: "Spot the error: (a) Each of the interns / (b) were given a badge / (c) at the front desk. / (d) No error",
          steps: [
            "Check 1 (Verb & SVA): Look at `(a)` -> `Each of the interns`. Plural noun `interns` is correct after `of`.",
            "Look at `(b)` -> verb is `were given`. With `Each of`, the verb MUST be singular (`was given`)!",
            "Scan `(c)`: `at the front desk` is clean.",
          ],
          ans: "part (b): were -> was",
        },
        {
          title: "Prefer...to Trap",
          level: "Easy",
          q: "Spot the error: (a) Many commuters / (b) prefer walking / (c) than driving in traffic. / (d) No error",
          steps: [
            "Check 1-3 (Verb/Pronoun/Tense): `commuters prefer walking` — exact.",
            "Check 4 (Preposition): `prefer` pairs with **`to`**, NOT `than`!",
            "Check 6 (Parallel): `walking` and `driving` are both `-ing` gerunds — clean.",
          ],
          ans: "part (c): than -> to",
        },
        {
          title: "'No error' Confidence Check",
          level: "Medium",
          q: "Spot the error: (a) Scarcely had she begun / (b) her presentation / (c) when the projector failed. / (d) No error",
          steps: [
            "Check inversion in `(a)`: `Scarcely had she begun` -> helper `had` before subject `she`, V3 `begun` = exact!",
            "Check `(b)`: `her presentation` -> clean.",
            "Check pair in `(c)`: `Scarcely ... when` (NOT `than`) + Past `failed` = exact!",
          ],
          ans: "No error (d)",
        },
        {
          title: "Double Negative with 'Unless'",
          level: "Medium",
          q: "Spot the error: (a) Unless you do not / (b) wear safety goggles, / (c) you cannot enter the lab. / (d) No error",
          steps: [
            "Scan `(a)`: `Unless` already means **`if ... not`**.",
            "Pairing `Unless` with `do not` creates an illegal double negative!",
            "Fix: `Unless you wear safety goggles...`",
          ],
          ans: "part (a): drop 'do not'",
        },
        {
          title: "One of the + Plural + Relative Clause",
          level: "Hard",
          q: "Spot the error: (a) He is one of / (b) those volunteers who / (c) works every Sunday / (d) without asking for pay.",
          steps: [
            "Look at the clause inside `(b)-(c)`: `who works every Sunday`.",
            "Ask: WHO works every Sunday? `those volunteers` (plural!), NOT just `he`.",
            "Relative pronoun `who` refers to plural `volunteers` -> verb must be plural `work`.",
          ],
          ans: "part (c): works -> work",
        },
        {
          title: "'It is high time' + Inversion",
          level: "Hard",
          q: "Spot the error: (a) It is high time / (b) that our department / (c) replaces its worn-out chairs. / (d) No error",
          steps: [
            "Checks 1-5 look tempting (`department replaces` sounds normal!).",
            "Spot the trigger idiom `It is high time` in `(a)`.",
            "Rule: `It is high time + Subject` demands **Simple Past (`V2`)** -> `replaced`, NOT `replaces`!",
          ],
          ans: "part (c): replaces -> replaced",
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
      subtitle: "Read the slashes as a connected sentence first, then hunt high-yield trigger words in seconds.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Ignore the slashes on read #1:** Slashes break rhythm and hide errors that cross a slash boundary (like `Hardly ... / than`!).",
        "**Hunt trigger words immediately:** Circle `neither`, `each`, `one of`, `hardly`, `no sooner`, `lest`, `prefer`, `since`, `for`, `although`, `unless`.",
        "**Watch boundary pairs:** Errors often hide at the **first word after a slash** (wrong verb agreeing with the noun right before the slash).",
        "**Test `who/which/that` antecedent:** Ask 'singular or plural?' about the noun directly before `who/that`, not the start of the sentence!",
        "**Trust `No error`:** Typically 1 in 4 or 5 questions genuinely has zero error — do not invent faults.",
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
        "**Matching verb to the word touching it:** In `One of my friends is...`, do NOT write `are` just because `friends` touches the verb!",
        "**Forgetting inversion after negative openers:** `No sooner he saw` is wrong even if `than` is right.",
        "**Using `should not` after `lest`:** `lest you should not fall` reverses the warning!",
        "**Ignoring `senior/junior/prior + to`:** Writing `senior than` out of everyday habit.",
        "**Changing spelling or style instead of grammar:** `honour` vs `honor` or synonym swaps are NOT grammar errors.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Hidden Trap Inside Slash", "Wrong Version", "Correct Version"],
      rows: [
        ["Relative clause in `one of the`", "one of the books that 'was' lost", "one of the books that 'were' lost"],
        ["`Hardly/Scarcely` pair", "Scarcely had he left / 'than' ...", "Scarcely had he left / 'when' ..."],
        ["`No sooner` pair + inversion", "'No sooner he arrived' / than ...", "'No sooner did he arrive' / than ..."],
        ["`Lest` warning clause", "lest you 'will' / 'should not' miss", "lest you 'should' miss"],
        ["`It is high time` + S", "It is high time he 'leaves'.", "It is high time he 'left'."],
        ["`Since` vs `For`", "living here 'for' Monday", "living here 'since' Monday"],
      ],
      colWidths: [32, 34, 34],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Identify the error: (a) One of my close friend / (b) lives near the park / (c) in a quiet lane / (d) behind the old library.",
      options: [
        "part (a): One of my close friend",
        "part (b): lives near the park",
        "part (c): in a quiet lane",
        "part (d): behind the old library.",
      ],
      ans: "A",
      sol: "After `One of`, the noun MUST be plural (`friends`), while the verb stays singular (`lives`). So part (a) should read `One of my close friends`.",
    },
    {
      level: "Easy",
      q: "Identify the error: (a) Most of the guests / (b) prefer tea than coffee / (c) after dinner. / (d) No error",
      options: [
        "part (a): Most of the guests",
        "part (b): prefer tea than coffee",
        "part (c): after dinner.",
        "No error",
      ],
      ans: "B",
      sol: "`Prefer` always takes the preposition **`to`**, never `than`. Part (b) should read `prefer tea to coffee`.",
    },
    {
      level: "Easy",
      q: "Identify the error: (a) She has been / (b) studying in this college / (c) for last Monday. / (d) No error",
      options: [
        "part (a): She has been",
        "part (b): studying in this college",
        "part (c): for last Monday.",
        "No error",
      ],
      ans: "C",
      sol: "`Last Monday` is a specific **starting point** in time, not a duration. Use **`since`** (`since last Monday`) instead of `for`.",
    },
    {
      level: "Easy",
      q: "Identify the error: (a) Each of the sealed boxes / (b) contains twelve glass bottles / (c) packed with foam. / (d) No error",
      options: [
        "part (a): Each of the sealed boxes",
        "part (b): contains twelve glass bottles",
        "part (c): packed with foam.",
        "No error",
      ],
      ans: "D",
      sol: "`Each of` + plural noun (`boxes`) + singular verb (`contains`) + modifier (`packed with foam`) are all grammatically exact. Therefore, **No error**.",
    },
    {
      level: "Easy",
      q: "Identify the error: (a) He returned back / (b) to his hometown / (c) after completing his degree / (d) with high distinction.",
      options: [
        "part (a): He returned back",
        "part (b): to his hometown",
        "part (c): after completing his degree",
        "part (d): with high distinction.",
      ],
      ans: "A",
      sol: "`Returned` already means 'came/went back'. Drop the redundant word `back` -> `He returned`.",
    },
    {
      level: "Easy",
      q: "Identify the error: (a) The newly arrived / (b) furnitures are being stacked / (c) in the side room. / (d) No error",
      options: [
        "part (a): The newly arrived",
        "part (b): furnitures are being stacked",
        "part (c): in the side room.",
        "No error",
      ],
      ans: "B",
      sol: "`Furniture` is an uncountable noun: it never takes `-s` and always uses a singular verb -> `furniture is being stacked`.",
    },
    {
      level: "Easy",
      q: "Identify the error: (a) Walk slowly / (b) lest you / (c) will slip on the wet floor. / (d) No error",
      options: [
        "part (a): Walk slowly",
        "part (b): lest you",
        "part (c): will slip on the wet floor.",
        "No error",
      ],
      ans: "C",
      sol: "The conjunction `lest` strictly pairs with **`should + V1`**, never `will`. Part (c) should read `should slip on the wet floor`.",
    },
    {
      level: "Medium",
      q: "Identify the error: (a) The team captain / (b) along with his players / (c) was warmly praised / (d) by the coach and myself.",
      options: [
        "part (a): The team captain",
        "part (b): along with his players",
        "part (c): was warmly praised",
        "part (d): by the coach and myself.",
      ],
      ans: "D",
      sol: "`was` in (c) correctly agrees with singular `The team captain` (`along with...` is parenthetical). The error is in (d): after preposition `by`, use object pronoun `me`, NOT reflexive `myself`.",
    },
    {
      level: "Medium",
      q: "Identify the error: (a) No sooner the speaker began / (b) to address the crowd / (c) than the microphone stopped. / (d) No error",
      options: [
        "part (a): No sooner the speaker began",
        "part (b): to address the crowd",
        "part (c): than the microphone stopped.",
        "No error",
      ],
      ans: "A",
      sol: "Starting a sentence with `No sooner` requires **inversion** (helper before subject). Part (a) should read `No sooner did the speaker begin` (or `No sooner had the speaker begun`).",
    },
    {
      level: "Medium",
      q: "Identify the error: (a) Hardly had she closed / (b) the front door than / (c) the doorbell rang loudly. / (d) No error",
      options: [
        "part (a): Hardly had she closed",
        "part (b): the front door than",
        "part (c): the doorbell rang loudly.",
        "No error",
      ],
      ans: "B",
      sol: "`Hardly` and `scarcely` ALWAYS pair with **`when`**, never `than` (which belongs to `No sooner`). Change `than` to `when` in (b).",
    },
    {
      level: "Medium",
      q: "Identify the error: (a) Although the weather / (b) was bitterly cold, / (c) but the runners finished the race. / (d) No error",
      options: [
        "part (a): Although the weather",
        "part (b): was bitterly cold,",
        "part (c): but the runners finished the race.",
        "No error",
      ],
      ans: "C",
      sol: "Never pair `Although` with `but` in the same sentence. Remove `but` (or replace it with `yet`) in part (c).",
    },
    {
      level: "Medium",
      q: "Identify the error: (a) Neither the principal / (b) nor the teachers / (c) were informed about the change. / (d) No error",
      options: [
        "part (a): Neither the principal",
        "part (b): nor the teachers",
        "part (c): were informed about the change.",
        "No error",
      ],
      ans: "D",
      sol: "In `Neither ... nor`, the verb agrees with the **nearest subject** (`the teachers`, plural), so `were informed` is completely correct. Therefore, **No error**.",
    },
    {
      level: "Medium",
      q: "Identify the error: (a) My cousin is junior than / (b) me by three years / (c) in the same department. / (d) No error",
      options: [
        "part (a): My cousin is junior than",
        "part (b): me by three years",
        "part (c): in the same department.",
        "No error",
      ],
      ans: "A",
      sol: "Adjectives ending in `-ior` (`junior, senior, superior, inferior, prior`) take **`to`**, never `than`. Part (a) should read `My cousin is junior to`.",
    },
    {
      level: "Medium",
      q: "Identify the error: (a) During the first lecture / (b) she could not hardly follow / (c) the speaker's fast pace. / (d) No error",
      options: [
        "part (a): During the first lecture",
        "part (b): she could not hardly follow",
        "part (c): the speaker's fast pace.",
        "No error",
      ],
      ans: "B",
      sol: "`Hardly` is already a negative adverb ('almost not at all'). Combining it with `not` creates a double negative; fix (b) to `she could hardly follow`.",
    },
    {
      level: "Hard",
      q: "Identify the error: (a) He asked me / (b) whether I was ready / (c) to go with he / (d) to the railway station.",
      options: [
        "part (a): He asked me",
        "part (b): whether I was ready",
        "part (c): to go with he",
        "part (d): to the railway station.",
      ],
      ans: "C",
      sol: "Preposition `with` always requires an **object pronoun** (`him`), never subject pronoun `he`. Part (c) must read `to go with him`.",
    },
    {
      level: "Hard",
      q: "Identify the error: (a) Hardly had we stepped / (b) outside the auditorium / (c) when a sudden downpour began. / (d) No error",
      options: [
        "part (a): Hardly had we stepped",
        "part (b): outside the auditorium",
        "part (c): when a sudden downpour began.",
        "No error",
      ],
      ans: "D",
      sol: "Inversion (`had we stepped`), preposition (`outside`), correlative pair (`Hardly ... when`), and past verb (`began`) are all exact. Therefore, **No error**.",
    },
    {
      level: "Hard",
      q: "Identify the error: (a) One of the rare books that was / (b) lent out last month / (c) has now been returned. / (d) No error",
      options: [
        "part (a): One of the rare books that was",
        "part (b): lent out last month",
        "part (c): has now been returned.",
        "No error",
      ],
      ans: "A",
      sol: "Main verb `has` in (c) correctly matches singular `One`. However, relative pronoun `that` refers to plural `rare books`, so (a) must read `that were`.",
    },
    {
      level: "Hard",
      q: "Identify the error: (a) Speak clearly / (b) lest the audience should not / (c) misunderstand your point. / (d) No error",
      options: [
        "part (a): Speak clearly",
        "part (b): lest the audience should not",
        "part (c): misunderstand your point.",
        "No error",
      ],
      ans: "B",
      sol: "`Lest` already contains negation ('so that ... not'). Adding `not` after `should` reverses the warning; drop `not` so (b) reads `lest the audience should`.",
    },
    {
      level: "Hard",
      q: "Identify the error: (a) It is high time / (b) that the municipal office / (c) repairs the broken culvert. / (d) No error",
      options: [
        "part (a): It is high time",
        "part (b): that the municipal office",
        "part (c): repairs the broken culvert.",
        "No error",
      ],
      ans: "C",
      sol: "After `It is high time + Subject`, English strictly requires **Simple Past (`V2`)**. Change `repairs` to `repaired` in part (c).",
    },
    {
      level: "Hard",
      q: "Identify the error: (a) The manager, together with / (b) two senior analysts, / (c) has reviewed every file carefully. / (d) No error",
      options: [
        "part (a): The manager, together with",
        "part (b): two senior analysts,",
        "part (c): has reviewed every file carefully.",
        "No error",
      ],
      ans: "D",
      sol: "`together with two senior analysts` is parenthetical, so singular verb `has` correctly agrees with `The manager`. `every file` is singular and `carefully` is an adverb. **No error**.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Scan Order", "Check Focus", "Signature Trap"],
      rows: [
        ["1. Verb & SVA", "True head subject + `neither/each/one of`", "`One of the books that were ... has ...`"],
        ["2. Pronoun & Tense", "Case after prep.; `since/for`; `high time`", "`with him` (not `he`); `It is high time he left`"],
        ["3. Preposition", "`prefer/senior/junior to`; `despite`", "Reject `prefer ... than` & `senior ... than`"],
        ["4. Pairs & Negation", "`scarcely...when`, `no sooner...than`, `lest...should`", "Reject double negatives (`unless...not`, `lest...not`)"],
      ],
      colWidths: [22, 39, 39],
    },
    {
      type: "callout",
      fullWidth: false,
      title: "60-Second Exam-Day Checklist",
      items: [
        "**Read once WITHOUT slashes:** Let meaning and pairs (`Hardly...when`, `Although...yet`) jump out naturally.",
        "**Run the 6-step checklist in order:** Verb -> Pronoun -> Tense -> Preposition -> Article/Adj -> Parallelism/Pairs.",
        "**Inspect slash boundaries closely:** Test writers hide mismatched verbs right after a `/` break.",
        "**Be brave with `No error`:** If all 6 checks pass cleanly, mark `No error` — never invent fake style edits.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "Final Red-Flag Traps",
      items: [
        "**Inversion missing:** `No sooner he began` -> `No sooner did he begin` / `had he begun`.",
        "**Partner mismatch:** `Hardly ... than` (wrong!) vs `Hardly ... when`; `No sooner ... when` (wrong!) vs `No sooner ... than`.",
        "**`One of` singular trap:** `One of my friend` (wrong!) -> `friends`; inside `that/who` clause use plural verb!",
        "**Reflexive after preposition:** `by the coach and myself` -> `by the coach and me`.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.0,
      headers: ["Rapid Self-Recall Prompt", "Faulty Word -> Fix", "Rule"],
      rows: [
        ["Neither of the boys have come.", "`have` -> `has`", "`Neither of` + plural noun + singular verb"],
        ["Although tired, but she stayed.", "drop `but` (or use `yet`)", "`Although` never pairs with `but`"],
        ["Walk fast lest you will miss it.", "`will` -> `should`", "`lest` strictly takes `should + V1`"],
        ["I am living here since June.", "`am` -> `have been`", "`since` requires Perfect (Continuous)"],
      ],
      colWidths: [34, 28, 38],
    },
  ],
};

// ===========================================================================
// MODULE 10: VA_10_Sentence_Improvement.pdf (20 MCQs)
// ===========================================================================

const VA_10 = {
  filename: "VA_10_Sentence_Improvement.pdf",
  moduleTag: "MODULE 10",
  folderLabel: "10. Sent. Improvement",
  title: "Sentence Improvement",
  subtitle: "Master bracketed-phrase substitution using idiom precision, conciseness, tense-pair alignment, subjunctive 'were', and split-comparison.",
  keyOutcomes: [
    "Replace bracketed phrases accurately while judging when 'No improvement' is genuinely the best choice.",
    "Eliminate classic Indian-English idiom errors ('cope up with', 'return back', 'despite of', 'comprises of').",
    "Choose crisp, concise phrasing over bloated wordiness and align tense pairs plus subjunctive 'if I were'.",
    "Cut solving time in half with 2-vs-2 split-comparison elimination across the four choices.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Sentence improvement puts a bracketed phrase `[like this]` under a microscope — keep it if optimal, or swap in the sharpest fix.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "Unlike error spotting (which only asks *where* the flaw is), **sentence improvement** tests whether you can **repair** the flaw cleanly while preserving the sentence's original meaning. Never stop after finding one okay-sounding option — compare all four options side by side to choose the **most accurate, idiomatic, and concise** wording, including **`No improvement`** when the original already works best.",
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Two Rules Before Swapping Any Phrase",
      text: "(1) **Never alter meaning** (don't turn `may` into `must`, or swap cause for contrast). (2) **Check the seams!** Plug your chosen option back between the words just BEFORE and AFTER the brackets to confirm smooth tense, preposition, and agreement fit.",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "4-Step Split-Comparison Substitution Strategy",
      height: 60,
      steps: [
        { tag: "STEP 1", title: "Read Full Line", sub: "Spot clues outside [ ]" },
        { tag: "STEP 2", title: "Find the Split", sub: "Group options 2 vs 2", highlight: true },
        { tag: "STEP 3", title: "Kill Bad Branch", sub: "Rule, idiom, or fluff" },
        { tag: "STEP 4", title: "Plug Back In", sub: "Verify both seams", highlight: true },
      ],
      note: "Reading clues outside the brackets (like 'since', 'than', 'had', 'if') solves half the options immediately!",
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Key formulas for gerund-taking 'to', subjunctive mood, and conditional tense pairing.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Subjunctive Mood Formula",
          formula: "If I/he/she/it WERE ...  |  wish + S + WERE  |  as if + S + WERE/V2",
          why: "Unreal or imaginary present conditions ALWAYS take **`were`** (never `was`) or past verb `V2`.",
        },
        {
          name: "Fixed `to + V-ing` Gerund Pattern",
          formula: "look forward to / accustomed to / used to (be) / addicted to + V-ING",
          why: "Here `to` is a **preposition** (not an infinitive marker), so it requires a noun or `-ing` gerund!",
        },
        {
          name: "Zero-Fluff Conciseness Rule",
          formula: "Exact + Short  >  Exact + Wordy  >  Flawed + Short",
          why: "When two options are both grammatically correct and identical in meaning, prefer the tighter, cleaner version.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "High-Yield Idiom Fixes",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.45,
      headers: ["Wrong Bracketed Habit", "Correct Idiomatic Fix"],
      rows: [
        ["cope up with", "cope with"],
        ["despite of / in spite", "despite / in spite of"],
        ["return back / discuss about", "return / discuss"],
        ["comprises of (active)", "comprises (or 'consists of')"],
        ["comply to / prevent to go", "comply with / prevent from going"],
        ["await for / order for tea", "await / order tea"],
        ["abstain of / refrain to", "abstain from / refrain from"],
      ],
      colWidths: [51, 49],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Concise vs wordy table, tense alignment pairs, subjunctive checks, and wrong-vs-right substitution cards.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Wordy Phrase -> Concise Replacement Table",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.65,
      headers: ["Wordy Phrase", "Concise Equivalent"],
      rows: [
        ["due to the fact that", "because"],
        ["in the event that", "if"],
        ["at this point in time", "now"],
        ["on a daily basis", "daily"],
        ["in order to (most cases)", "to"],
        ["has the ability to", "can"],
        ["a large number of", "many"],
        ["in spite of the fact that", "although / despite"],
      ],
      colWidths: [58, 42],
    },
    {
      type: "heading",
      text: "Tense-Pair Alignment Rules",
      red: true,
    },
    {
      type: "bullets",
      items: [
        "**Two Past Actions:** Earlier = Past Perfect (`had + V3`); later = Simple Past (`V2`) -> `had left when we arrived`.",
        "**Conditionals:** Type 1 (`If + V1 -> will V1`); Type 2 (`If + V2/were -> would V1`); Type 3 (`If + had V3 -> would have V3`, or inverted `Had + S + V3 -> would have V3`).",
        "**`Since` + Point of Time:** Main clause takes Present Perfect (Cont.) -> `have been waiting since 2 PM`.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Bracketed-Phrase Comparison Cards",
      red: true,
    },
    {
      type: "grammar",
      items: [
        {
          wrong: "She struggled to ==[cope up with]== the workload.",
          right: "She struggled to ==cope with== the workload.",
          why: "The standard idiom is `cope with` — never insert `up`.",
        },
        {
          wrong: "==[Despite of]== the rain, the match continued.",
          right: "==Despite== the rain, the match continued. *(or `In spite of`)*",
          why: "`Despite` never takes `of` (only `in spite of` does).",
        },
        {
          wrong: "I look forward ==[to meet]== you on Friday.",
          right: "I look forward ==to meeting== you on Friday.",
          why: "`To` in `look forward to` is a preposition -> follow with gerund `-ing` (`meeting`).",
        },
        {
          wrong: "==[If I was]== you, I would accept the offer.",
          right: "==If I were== you, I would accept the offer.",
          why: "Unreal hypothetical advice uses the subjunctive **`were`** for all subjects.",
        },
        {
          wrong: "He left ==[due to the fact that]== he felt unwell.",
          right: "He left ==because== he felt unwell.",
          why: "One crisp word (`because`) beats five filler words (`due to the fact that`).",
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
      subtitle: "Six split-comparison walkthroughs from single-idiom fixes to inverted conditionals and 'No improvement' decisions.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Idiom Precision ('comprise')",
          level: "Easy",
          q: "Improve: 'The panel [consists of] five doctors.' Options: (A) comprise of  (B) comprise  (C) consists  (D) No improvement",
          steps: [
            "Step 1: `consists of` is grammatically exact (`consists` needs `of`, while `comprises` takes NO `of`).",
            "Step 2: Reject (A) `comprise of` (wrong preposition and plural verb), (B) `comprise` (plural verb clashes with singular `panel`), and (C) `consists` (missing `of`).",
          ],
          ans: "(D) No improvement",
        },
        {
          title: "Conciseness Split",
          level: "Easy",
          q: "Improve: 'She checks her inbox [on a daily basis] before leaving.'",
          steps: [
            "Step 1: Spot wordiness in `[on a daily basis]` (4 words for 1 idea).",
            "Step 2: Replace with single crisp adverb `daily` — exact meaning, zero fluff!",
          ],
          ans: "daily",
        },
        {
          title: "Preposition + Gerund Seam",
          level: "Medium",
          q: "Improve: 'The coach prevented him [to play] because of the injury.'",
          steps: [
            "Step 1: Check the fixed pattern for `prevent`: `prevent + O + FROM + V-ing`.",
            "Step 2: Swap `[to play]` -> `from playing` (matches both preposition and gerund).",
          ],
          ans: "from playing",
        },
        {
          title: "Split-Comparison: Subjunctive 'were'",
          level: "Medium",
          q: "Improve: 'Riya wishes she [was] fluent in Spanish.'",
          steps: [
            "Step 1: Split options into `was` vs `were` vs `is` vs `has been`.",
            "Step 2: `wishes` introduces a contrary-to-fact present desire -> requires subjunctive **`were`**, never `was` or present `is`.",
          ],
          ans: "were",
        },
        {
          title: "Inverted Third Conditional",
          level: "Hard",
          q: "Improve: '[If he would have saved] earlier, he would have bought the car.'",
          steps: [
            "Step 1: Never put `would have` inside the `If` clause!",
            "Step 2: Standard fix = `If he had saved`; compact inverted fix = **`Had he saved`** (same exact meaning).",
          ],
          ans: "Had he saved (or: If he had saved)",
        },
        {
          title: "Inversion After 'Not only'",
          level: "Hard",
          q: "Improve: 'Not only [he arrived] late, but he also forgot the slides.'",
          steps: [
            "Step 1: `Not only` opening a full clause triggers **helper-before-subject inversion**.",
            "Step 2: Simple Past `arrived` splits into `did + V1` -> **`did he arrive`**.",
          ],
          ans: "did he arrive",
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
      subtitle: "Eliminate options in pairs using split comparison, check the seams, and know when NOT to touch a valid sentence.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**2-vs-2 split scan:** Glance vertically down the 4 options. Usually 2 start with one word (`despite` vs `despite of` or `were` vs `was`) — kill the wrong branch instantly!",
        "**Test the word RIGHT before `[`:** Often it dictates the exact preposition (`prevent...from`, `insist...on`, `look forward...to`, `comply...with`).",
        "**Never invent an edit:** If the original bracketed phrase has exact grammar, idiom, and conciseness, pick **`No improvement`** immediately.",
        "**Prefer short exactness:** Cut `in order to`, `due to the fact that`, `at this point in time`, and `on a daily basis` when crisp 1-word choices exist.",
        "**Check `Not only` / `No sooner` openers:** If placed at the start of a clause, demand `did/had + S` inversion right after.",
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
        "**Putting `would have` inside an `If` clause:** `If I would have known` is always wrong; use `If I had known` or `Had I known`.",
        "**Using `to + V1` after prepositional `to`:** `used to wake` (meaning accustomed!) should be `used to waking`.",
        "**Mixing `despite` with `of`:** `despite of` is always wrong — use `despite` OR `in spite of`.",
        "**Forgetting subjunctive `were`:** Choosing `If I was` or `as if he is` for unreal present claims.",
        "**Swapping valid idioms needlessly:** Replacing `No improvement` with a wordier synonym that subtly shifts meaning.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Bracketed Trigger", "Eliminate Immediately", "Winning Substitution"],
      rows: [
        ["`[cope up with]`", "Any option keeping `up`", "`cope with`"],
        ["`[despite of]` / `[comprises of]`", "Any option keeping `of`", "`despite` / `comprises`"],
        ["`look forward [to + V1]`", "Infinitive `to meet / to hear`", "`to meeting / to hearing` (`V-ing`)"],
        ["`[If I was]` / `[as if he was]`", "`was` / `is` for unreal present", "`If I were` / `as if he were`"],
        ["`[If + S + would have]`", "`would have` inside `if` clause", "`If + S + had + V3` / `Had + S + V3`"],
        ["`[No sooner he V2]`", "Non-inverted subject-first order", "`No sooner had S V3` / `did S V1`"],
      ],
      colWidths: [31, 34, 35],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Improve the bracketed phrase: 'She learned to [cope up with] the tight schedule.'",
      options: [
        "cope up for",
        "cope with",
        "cope over with",
        "No improvement",
      ],
      ans: "B",
      sol: "The correct idiom is **`cope with`** (without `up`). Options A, C, and D use non-standard prepositions.",
    },
    {
      level: "Easy",
      q: "Improve the bracketed phrase: '[Despite of] the heavy traffic, he arrived on time.'",
      options: [
        "Inspite of",
        "Despite for",
        "Despite",
        "No improvement",
      ],
      ans: "C",
      sol: "`Despite` NEVER takes `of`. Replace `[Despite of]` with `Despite` (Option C). Note: Option A misspells `In spite of` as one word `Inspite`.",
    },
    {
      level: "Easy",
      q: "Improve the bracketed phrase: 'Please [return back] the borrowed tools by evening.'",
      options: [
        "return again",
        "revert back",
        "returning",
        "return",
      ],
      ans: "D",
      sol: "`Return` already means 'give back', so adding `back` or `again` is redundant. Option D is crisp and grammatically exact.",
    },
    {
      level: "Easy",
      q: "Improve the bracketed phrase: 'The game stopped [due to the fact that] rain flooded the field.'",
      options: [
        "because",
        "because of",
        "due to",
        "No improvement",
      ],
      ans: "A",
      sol: "A full clause (`rain flooded the field`) follows the bracket, so use concise **`because`** (not the wordy 5-word phrase). `because of` and `due to` need noun phrases, not full clauses.",
    },
    {
      level: "Easy",
      q: "Improve the bracketed phrase: 'We will [discuss about] the budget tomorrow morning.'",
      options: [
        "discuss on",
        "discuss",
        "discuss over",
        "No improvement",
      ],
      ans: "B",
      sol: "`Discuss` is a transitive verb meaning 'talk about', so it takes NO preposition directly before its object (`discuss the budget`).",
    },
    {
      level: "Easy",
      q: "Improve the bracketed phrase: 'The new syllabus [comprises of] ten core units.'",
      options: [
        "comprise",
        "is comprising of",
        "comprises",
        "No improvement",
      ],
      ans: "C",
      sol: "In active voice, **`comprise`** means 'consist of' and takes NO `of` (`comprises ten core units`). Option A lacks singular `-s`.",
    },
    {
      level: "Easy",
      q: "Improve the bracketed phrase: 'The train [had already left] when we reached the station.'",
      options: [
        "already left",
        "has already left",
        "was already leaving",
        "No improvement",
      ],
      ans: "D",
      sol: "Of two past actions, the earlier action (train leaving) correctly uses Past Perfect (`had already left`), and the later action uses Simple Past (`reached`). Therefore, **No improvement**.",
    },
    {
      level: "Medium",
      q: "Improve the bracketed phrase: '[If I was] the manager, I would approve the training plan.'",
      options: [
        "If I were",
        "If I am",
        "If I had been",
        "No improvement",
      ],
      ans: "A",
      sol: "Unreal present hypothetical condition (`would approve`) requires the subjunctive **`If I were`**, never `was` or `am`. Option C (`had been`) would require `would have approved`.",
    },
    {
      level: "Medium",
      q: "Improve the bracketed phrase: 'I look forward [to meet] you at the conference.'",
      options: [
        "for meeting",
        "to meeting",
        "to having met",
        "No improvement",
      ],
      ans: "B",
      sol: "In `look forward to`, the word `to` is a **preposition**, so it must be followed by a gerund (`V-ing`): **`to meeting`**.",
    },
    {
      level: "Medium",
      q: "Improve the bracketed phrase: 'She is accustomed [to wake] up before sunrise.'",
      options: [
        "for waking",
        "to have woken",
        "to waking",
        "No improvement",
      ],
      ans: "C",
      sol: "`Accustomed to` uses prepositional `to`, so it demands a gerund (`V-ing`): **`to waking`** up before sunrise.",
    },
    {
      level: "Medium",
      q: "Improve the bracketed phrase: 'If he had studied harder, he [would pass] the test.'",
      options: [
        "will pass",
        "passed",
        "had passed",
        "would have passed",
      ],
      ans: "D",
      sol: "The `If` clause (`had studied`) is Past Perfect (third conditional), so the result clause must align strictly with **`would have + V3`** -> `would have passed`.",
    },
    {
      level: "Medium",
      q: "Improve the bracketed phrase: '[In the event that] the flight is delayed, stay inside the lounge.'",
      options: [
        "If",
        "In case of",
        "On condition",
        "No improvement",
      ],
      ans: "A",
      sol: "Replace the bloated 4-word phrase `[In the event that]` with the crisp conjunction **`If`**. `In case of` requires a noun phrase, and `On condition` lacks `that`.",
    },
    {
      level: "Medium",
      q: "Improve the bracketed phrase: 'The guard prevented the crowd [to enter] the restricted zone.'",
      options: [
        "to entering",
        "from entering",
        "of entering",
        "No improvement",
      ],
      ans: "B",
      sol: "The verb `prevent` strictly follows the idiom **`prevent + object + from + V-ing`** -> `from entering`.",
    },
    {
      level: "Medium",
      q: "Improve the bracketed phrase: 'She insisted [on checking] every invoice herself before signing.'",
      options: [
        "to check",
        "for checking",
        "No improvement",
        "in checking",
      ],
      ans: "C",
      sol: "`Insist` pairs strictly with **`on + V-ing`** (`insisted on checking`), so the bracketed phrase is already idiomatic and exact: **No improvement**.",
    },
    {
      level: "Hard",
      q: "Improve the bracketed phrase: 'He talks [as if he is knowing] every answer in the handbook.'",
      options: [
        "as if he knows",
        "as if he has known",
        "as if he was knowing",
        "as if he knew",
      ],
      ans: "D",
      sol: "Two rules apply: (1) stative verb `know` does not take `-ing` (`is knowing` is wrong), and (2) `as if` for an unreal present claim requires subjunctive past **`knew`** -> `as if he knew`.",
    },
    {
      level: "Hard",
      q: "Improve the bracketed phrase: '[No sooner he reached] the gate than the bus drove away.'",
      options: [
        "No sooner had he reached",
        "No sooner did he reached",
        "No sooner he had reached",
        "No improvement",
      ],
      ans: "A",
      sol: "`No sooner` at the front demands inversion (`helper + subject`). Option A (`had he reached`) is exact; Option B incorrectly keeps `reached` after `did`, and C fails to invert.",
    },
    {
      level: "Hard",
      q: "Improve the bracketed phrase: 'All applicants must [comply to] the updated rules and submit valid proof.'",
      options: [
        "comply for",
        "comply with",
        "comply on",
        "No improvement",
      ],
      ans: "B",
      sol: "The exact idiom is **`comply with`** (obey/follow). Compare with `abide by` and `adhere to` — never `comply to`.",
    },
    {
      level: "Hard",
      q: "Improve the bracketed phrase: 'The passengers [are waiting] on Platform 3 since two o'clock.'",
      options: [
        "waited",
        "were waiting",
        "have been waiting",
        "No improvement",
      ],
      ans: "C",
      sol: "`Since two o'clock` tracks an action continuing from a past starting point right up to now, requiring Present Perfect Continuous: **`have been waiting`**.",
    },
    {
      level: "Hard",
      q: "Improve the bracketed phrase: '[Had they noticed] the leak earlier, they would have saved the entire batch.'",
      options: [
        "If they would have noticed",
        "If they noticed",
        "Have they noticed",
        "No improvement",
      ],
      ans: "D",
      sol: "`Had they noticed` is the exact, concise inverted form of `If they had noticed` and pairs cleanly with `would have saved`. Therefore, **No improvement**.",
    },
    {
      level: "Hard",
      q: "Improve the bracketed phrase: 'Not only [the team finished early], but it also made zero errors.'",
      options: [
        "did the team finish early",
        "the team had finished early",
        "did the team finished early",
        "No improvement",
      ],
      ans: "A",
      sol: "Opening with `Not only` forces helper-before-subject inversion: Simple Past `finished` splits into **`did the team finish early`**. Option C wrongly keeps `finished` after `did`.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.1,
      headers: ["Strategy Check", "Rule to Apply", "Quick Example"],
      rows: [
        ["Split Comparison", "Group 2-vs-2 options, eliminate flawed branch first", "`despite` vs `despite of`; `were` vs `was`"],
        ["Prepositional Idioms", "Match exact partner + `V-ing` after prepositional `to`", "`cope with`, `comply with`, `look forward to meeting`"],
        ["Tense & Subjunctive", "Align conditional pairs; unreal present -> `were/V2`", "`If I were`; `Had he saved -> would have bought`"],
        ["Conciseness & Seam", "Prefer short exact fixes; check before/after words", "`because` > `due to the fact that`; pick `No improvement` when clean"],
      ],
      colWidths: [22, 40, 38],
    },
    {
      type: "callout",
      fullWidth: false,
      title: "60-Second Exam-Day Checklist",
      items: [
        "**Check seams before/after `[ ]`:** The word right before the bracket often locks in the preposition or verb form.",
        "**Use 2-vs-2 split elimination:** Compare the first diverging word vertically across options to drop 2 choices instantly.",
        "**Preserve exact meaning:** Never turn a contrast into a cause or change a possibility (`may`) into a command (`must`).",
        "**Respect `No improvement`:** If the original is idiomatic, grammatically exact, and concise, leave it untouched.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      redBorder: true,
      title: "Final Red-Flag Traps",
      items: [
        "**Fake prepositions:** Never write `cope up with`, `despite of`, `comprises of`, `discuss about`, or `return back`.",
        "**Infinitive after prepositional `to`:** `look forward to meeting`, `accustomed to waking`, `prevent from entering`.",
        "**`would have` inside `If` clause:** Always replace with `If + had + V3` or inverted `Had + S + V3`.",
        "**Missing subjunctive `were`:** Always pick `If I were`, `wish she were`, `as if he knew` for unreal present.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.0,
      headers: ["Rapid Self-Recall Prompt", "Instant Replacement", "Why It Wins"],
      rows: [
        ["[due to the fact that] rain fell", "`because`", "5-word filler -> 1 exact conjunction"],
        ["[Inspite of] the delay", "`Despite` (or `In spite of`)", "`Inspite` is misspelled; `despite` takes no `of`"],
        ["[If he would have] called earlier", "`Had he` / `If he had`", "Never place `would have` inside `If` clause"],
        ["Not only [he won], but he also...", "`did he win`", "Negative clause opener forces inversion"],
      ],
      colWidths: [34, 30, 36],
    },
  ],
};

const ALL_VA_06_10 = [VA_06, VA_07, VA_08, VA_09, VA_10];

export default ALL_VA_06_10;

export function verify() {
  assert.equal(ALL_VA_06_10.length, 5, "Expected exactly 5 PDF configs (VA_06..VA_10)");

  const globalAns = { A: 0, B: 0, C: 0, D: 0 };
  const globalStems = new Set();

  ALL_VA_06_10.forEach((pdf) => {
    assert.ok(pdf.folderLabel.length <= 22, `${pdf.filename}: folderLabel > 22 chars ("${pdf.folderLabel}")`);
    assert.equal(pdf.practiceQuestions.length, 20, `${pdf.filename}: expected 20 MCQs`);
    const { answers, stems } = checkDistribution(pdf);
    for (const k of ["A", "B", "C", "D"]) globalAns[k] += answers[k];
    for (const s of stems) {
      assert.ok(!globalStems.has(s), `Global duplicate stem in ${pdf.filename}: ${s}`);
      globalStems.add(s);
    }
    checkNoNestedHighlightsAndPolicy(pdf);
    assert.ok(
      pdf.blocks.some((b) => b.type === "diagram" && b.kind === "flow"),
      `${pdf.filename}: expected a flow diagram`
    );
    assert.ok(
      pdf.blocks.some((b) => b.type === "grammar"),
      `${pdf.filename}: expected grammar comparison cards`
    );
  });

  assert.equal(globalStems.size, 100, "Expected 100 unique MCQ stems across VA_06..VA_10");
  assert.deepEqual(globalAns, { A: 25, B: 25, C: 25, D: 25 }, "Expected 25/25/25/25 global answer split");

  // Exact per-question answer-key checks: VA_06 (20 MCQs)
  checkMcqOption(VA_06, 1, "Fresh soup is prepared by the chef daily.");
  checkMcqOption(VA_06, 2, "The wooden door was painted by Riya yesterday.");
  checkMcqOption(VA_06, 3, "An identity card must be carried by every candidate.");
  checkMcqOption(VA_06, 4, "The new bridge is being tested by the engineers.");
  checkMcqOption(VA_06, 5, "The principal will announce the awards.");
  checkMcqOption(VA_06, 6, "My blue bicycle has been stolen.");
  checkMcqOption(VA_06, 7, "The guests arrived before sunset.");
  checkMcqOption(VA_06, 8, "The final report was being typed by the clerk.");
  checkMcqOption(VA_06, 9, "Let all the windows be closed immediately.");
  checkMcqOption(VA_06, 10, "Was the trophy won by the team?");
  checkMcqOption(VA_06, 11, "By whom was the glass vase broken?");
  checkMcqOption(VA_06, 12, "The auditor had reviewed the files before noon.");
  checkMcqOption(VA_06, 13, "The doctor is known to everyone in the town.");
  checkMcqOption(VA_06, 14, "The tunnel will have been completed by them by June.");
  checkMcqOption(VA_06, 15, "Future Continuous");
  checkMcqOption(VA_06, 16, "You are requested not to disturb the sleeping child.");
  checkMcqOption(VA_06, 17, "Who was selected by the committee for the award?");
  checkMcqOption(VA_06, 18, "All of us were surprised at his sudden resignation.");
  checkMcqOption(VA_06, 19, "The manager ought to have been informed by you earlier.");
  checkMcqOption(VA_06, 20, "I was sent two rare stamps by my uncle last week.");

  // Exact per-question answer-key checks: VA_07 (20 MCQs)
  checkMcqOption(VA_07, 1, "He said that he wrote poems every night.");
  checkMcqOption(VA_07, 2, "She says that she is ready for the trip.");
  checkMcqOption(VA_07, 3, "Rohan told me that he would call me the next day.");
  checkMcqOption(VA_07, 4, "Anita said that her bag was there then.");
  checkMcqOption(VA_07, 5, "Maya said that she had finished the book the previous day.");
  checkMcqOption(VA_07, 6, "The guard said that I could enter after noon.");
  checkMcqOption(VA_07, 7, "He requested his sister to pass the salt.");
  checkMcqOption(VA_07, 8, "The teacher said that water boils at 100°C.");
  checkMcqOption(VA_07, 9, "She asked me if I was attending the seminar.");
  checkMcqOption(VA_07, 10, "He asked her where she had bought that watch.");
  checkMcqOption(VA_07, 11, "The doctor advised the patient not to skip breakfast.");
  checkMcqOption(VA_07, 12, "They said that they had booked the tickets.");
  checkMcqOption(VA_07, 13, "Neha told Arjun that his phone was ringing.");
  checkMcqOption(VA_07, 14, "The players exclaimed with joy that they had won the match.");
  checkMcqOption(VA_07, 15, 'She said to him, "Why were you absent yesterday?"');
  checkMcqOption(VA_07, 16, "The librarian forbade the boys to make a noise.");
  checkMcqOption(VA_07, 17, "Kiran suggested that we should start early the next day.");
  checkMcqOption(VA_07, 18, "He said that he had been painting the fence at dusk.");
  checkMcqOption(VA_07, 19, "Meera exclaimed that it was a very brilliant idea.");
  checkMcqOption(VA_07, 20, "The officer asked the traveller if he had carried his passport there that day.");

  // Exact per-question answer-key checks: VA_08 (20 MCQs)
  checkMcqOption(VA_08, 1, "The list of overdue library books is missing from the desk.");
  checkMcqOption(VA_08, 2, "Please return the borrowed folder before Friday.");
  checkMcqOption(VA_08, 3, "Arjun enjoys swimming, cycling, and running.");
  checkMcqOption(VA_08, 4, "The committee published its annual report yesterday.");
  checkMcqOption(VA_08, 5, "She unlocked the gate, entered the room, and switched on the lamp.");
  checkMcqOption(VA_08, 6, "This route is faster than the highway during peak hours.");
  checkMcqOption(VA_08, 7, "He ate only one apple for breakfast.");
  checkMcqOption(VA_08, 8, "She is not only an efficient coder but also a patient mentor.");
  checkMcqOption(VA_08, 9, "The population of Tokyo is larger than that of Zurich.");
  checkMcqOption(VA_08, 10, "The roads of this district are wider than those of the neighboring town.");
  checkMcqOption(VA_08, 11, "Driving through the thick fog, I barely spotted the signboard.");
  checkMcqOption(VA_08, 12, "Iron is more useful than any other metal in modern construction.");
  checkMcqOption(VA_08, 13, "The two sides reached a unanimous agreement to cut delays.");
  checkMcqOption(VA_08, 14, "If she had practiced daily, she would have won the medal.");
  checkMcqOption(VA_08, 15, "When Vikram spoke to Karan, Vikram admitted misreading the chart.");
  checkMcqOption(VA_08, 16, "The new policy aims both to reduce paper waste and to speed up approvals.");
  checkMcqOption(VA_08, 17, "Packed neatly in wooden crates, the antique lamps arrived undamaged at the gallery.");
  checkMcqOption(VA_08, 18, "The salaries of junior clerks here are higher than those of clerks in nearby towns.");
  checkMcqOption(VA_08, 19, "Because the bridge was damaged, officials closed the lane, posted warning signs, and rerouted traffic.");
  checkMcqOption(VA_08, 20, "Having completed the inspection, the engineer returned the keys and noted that this wing's lights were brighter than those of the east wing.");

  // Exact per-question answer-key checks: VA_09 (20 MCQs)
  checkMcqOption(VA_09, 1, "part (a): One of my close friend");
  checkMcqOption(VA_09, 2, "part (b): prefer tea than coffee");
  checkMcqOption(VA_09, 3, "part (c): for last Monday.");
  checkMcqOption(VA_09, 4, "No error");
  checkMcqOption(VA_09, 5, "part (a): He returned back");
  checkMcqOption(VA_09, 6, "part (b): furnitures are being stacked");
  checkMcqOption(VA_09, 7, "part (c): will slip on the wet floor.");
  checkMcqOption(VA_09, 8, "part (d): by the coach and myself.");
  checkMcqOption(VA_09, 9, "part (a): No sooner the speaker began");
  checkMcqOption(VA_09, 10, "part (b): the front door than");
  checkMcqOption(VA_09, 11, "part (c): but the runners finished the race.");
  checkMcqOption(VA_09, 12, "No error");
  checkMcqOption(VA_09, 13, "part (a): My cousin is junior than");
  checkMcqOption(VA_09, 14, "part (b): she could not hardly follow");
  checkMcqOption(VA_09, 15, "part (c): to go with he");
  checkMcqOption(VA_09, 16, "No error");
  checkMcqOption(VA_09, 17, "part (a): One of the rare books that was");
  checkMcqOption(VA_09, 18, "part (b): lest the audience should not");
  checkMcqOption(VA_09, 19, "part (c): repairs the broken culvert.");
  checkMcqOption(VA_09, 20, "No error");

  // Exact per-question answer-key checks: VA_10 (20 MCQs)
  checkMcqOption(VA_10, 1, "cope with");
  checkMcqOption(VA_10, 2, "Despite");
  checkMcqOption(VA_10, 3, "return");
  checkMcqOption(VA_10, 4, "because");
  checkMcqOption(VA_10, 5, "discuss");
  checkMcqOption(VA_10, 6, "comprises");
  checkMcqOption(VA_10, 7, "No improvement");
  checkMcqOption(VA_10, 8, "If I were");
  checkMcqOption(VA_10, 9, "to meeting");
  checkMcqOption(VA_10, 10, "to waking");
  checkMcqOption(VA_10, 11, "would have passed");
  checkMcqOption(VA_10, 12, "If");
  checkMcqOption(VA_10, 13, "from entering");
  checkMcqOption(VA_10, 14, "No improvement");
  checkMcqOption(VA_10, 15, "as if he knew");
  checkMcqOption(VA_10, 16, "No sooner had he reached");
  checkMcqOption(VA_10, 17, "comply with");
  checkMcqOption(VA_10, 18, "have been waiting");
  checkMcqOption(VA_10, 19, "No improvement");
  checkMcqOption(VA_10, 20, "did the team finish early");
}
