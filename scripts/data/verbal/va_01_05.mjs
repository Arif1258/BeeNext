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
      answers[k] >= 4 && answers[k] <= 6,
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
    } else if (Array.isArray(val)) {
      val.forEach((v, i) => scan(v, `${path}[${i}]`));
    } else if (val && typeof val === "object") {
      Object.entries(val).forEach(([k, v]) => scan(v, `${path}.${k}`));
    }
  };
  scan(pdf);
}

// ===========================================================================
// MODULE 01: VA_01_Parts_of_Speech.pdf (20 MCQs)
// ===========================================================================

const VA_01 = {
  filename: "VA_01_Parts_of_Speech.pdf",
  moduleTag: "MODULE 01",
  folderLabel: "1. Parts of Speech",
  title: "Parts of Speech",
  subtitle: "Identify all 8 word classes from sentence context, master countable nouns, pronoun cases, and adjective-vs-adverb traps.",
  keyOutcomes: [
    "Classify nouns, pronouns, verbs, adjectives, adverbs, prepositions, conjunctions, interjections, and determiners.",
    "Determine a word's part of speech by its JOB in the sentence, not by memorizing a fixed label.",
    "Handle uncountable nouns (advice, furniture, luggage, news) and match quantifiers accurately.",
    "Choose the correct pronoun case and avoid classic adjective-vs-adverb traps (good/well, hard/hardly).",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Think of a sentence like a team: every word plays a specific role, and the same player can switch roles between sentences.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "In English grammar, words are grouped into **8 traditional parts of speech** by what ==job== they perform in a sentence. A word does NOT belong to one fixed box: in `He runs fast`, **fast** is an adverb; in `a fast runner`, it is an adjective. Always ask: **What question does this word answer here?**",
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Quick Case Test: Drop the Other Person",
      text: "Confused between **Riya and I** vs **Riya and me**? Drop *Riya and*: say **I attended** (Subject), NOT *Me attended*; and **sent it to me** (Object after preposition), NOT *sent it to I*!",
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.25,
      headers: ["Part of Speech", "Core Job (Simple Meaning)", "Question It Answers", "Everyday Examples"],
      rows: [
        ["Noun", "Names a person, place, thing, idea, or quality", "Who? / What?", "teacher, Mumbai, chair, honesty"],
        ["Pronoun", "Replaces a noun to avoid repetition", "Replaces Who? / What?", "I, me, she, them, who, this"],
        ["Verb", "Shows action, state of being, or happening", "Does what? / Is what?", "write, become, seem, run, is"],
        ["Adjective", "Describes a noun or pronoun", "Which? What kind? How many?", "tall, clever, blue, five, quick"],
        ["Adverb", "Modifies a verb, adjective, or adverb", "How? When? Where? Often?", "quickly, very, yesterday, never"],
        ["Preposition", "Links a noun/pronoun for time/place/relation", "Where? When? With what?", "in, on, at, under, between, by"],
        ["Conjunction", "Joins words, phrases, or clauses", "How are ideas linked?", "and, but, or, because, although"],
        ["Interjection", "Shows sudden emotion (stands alone)", "What emotion?", "Oh! Alas! Wow! Ouch! Hurrah!"],
      ],
      colWidths: [15, 35, 24, 26],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "Bonus: Determiners (Noun-Signal Words)",
      text: "Determiners sit **before a noun**: **Articles** (`a, an, the`), **Demonstratives** (`this, that, these, those`), **Possessives** (`my, your, his, her, our, their`), **Quantifiers** (`some, any, many, much, few, little, each`). **Test:** `my` in `my bag` = determiner; `mine` in `That is mine` = standalone pronoun.",
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Pronoun case grid, quantifier pairing rules, and the linking-verb test that eliminates adverb errors.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Context-First Rule",
          formula: "Sentence job > habit  (Modifies Noun = Adj  |  Verb/Adj/Adv = Adv)",
          why: "`fast`, `run`, `well`, `back`, and `still` switch class by context.",
        },
        {
          name: "Countable vs Uncountable Quantifiers",
          formula: "Countable -> many/few/a few  |  Uncountable -> much/little/a little",
          why: "Uncountable nouns (`advice`, `luggage`) NEVER take `-s` or `a/an`.",
        },
        {
          name: "Linking-Verb Adjective Formula",
          formula: "Subj + (be/seem/look/feel/smell/taste/sound) + ADJECTIVE",
          why: "Describes subject STATE (`soup tastes good`), not an action.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Pronoun Case Master Table",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.35,
      headers: ["Subject", "Object", "Poss. Det.", "Poss. Pron.", "Reflexive"],
      rows: [
        ["I", "me", "my", "mine", "myself"],
        ["we", "us", "our", "ours", "ourselves"],
        ["you", "you", "your", "yours", "yourself/selves"],
        ["he", "him", "his", "his", "himself"],
        ["she", "her", "her", "hers", "herself"],
        ["it", "it", "its", "—", "itself"],
        ["they", "them", "their", "theirs", "themselves"],
        ["who", "whom", "whose", "whose", "—"],
      ],
      colWidths: [17, 17, 19, 19, 28],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Context-shifting words, countable vs uncountable traps, pronoun confusions, and adjective-vs-adverb accuracy.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Same Word, Different Parts of Speech",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.85,
      headers: ["Word", "Use 1 (Class)", "Use 2 (Class)"],
      rows: [
        ["fast", "a fast car (Adjective)", "drives fast (Adverb)"],
        ["run", "a morning run (Noun)", "run daily (Verb)"],
        ["well", "are you well? (Adj.) / a deep well (Noun)", "sings well (Adverb)"],
        ["back", "back door (Adj.) / hurt my back (Noun)", "came back (Adverb)"],
        ["hard", "a hard exam (Adjective)", "works hard (Adverb)"],
        ["light", "switch on the light (Noun)", "a light bag (Adj.) / light a lamp (Verb)"],
        ["before", "before noon (Preposition)", "before she left (Conjunction)"],
        ["still", "still water (Adjective)", "is still waiting (Adverb)"],
        ["round", "a round table (Adjective)", "walk round the park (Preposition)"],
      ],
      colWidths: [16, 42, 42],
    },
    {
      type: "heading",
      text: "Type B: Common Uncountable Noun Traps",
      red: true,
    },
    {
      type: "bullets",
      items: [
        "**Never add `-s` to these:** `advice`, `information`, `furniture`, `luggage`, `baggage`, `equipment`, `news`, `scenery`, `bread`, `homework`, `traffic`, `poetry`, `jewelry`.",
        "**How to count them:** Add a unit word -> `a piece of advice`, `two pieces of furniture`, `three slices of bread`, `an item of luggage`, `a piece of information`.",
        "**Plural-form singular noun:** `news` ends in `-s` yet stays uncountable and singular: `The news is surprising` (NOT `are`).",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Type C: Adjective vs Adverb Comparison Cards",
      red: true,
    },
    {
      type: "grammar",
      items: [
        {
          wrong: "He speaks English very ==good== and writes ==neat==.",
          right: "He speaks English very ==well== and writes ==neatly==.",
          why: "Speaks and writes are action verbs, so they need adverbs (`well`, `neatly`), not adjectives (`good`, `neat`).",
        },
        {
          wrong: "The fresh mangoes taste ==sweetly== in summer.",
          right: "The fresh mangoes taste ==sweet== in summer.",
          why: "`Taste` is a linking verb describing the mangoes (a noun), so use the adjective `sweet`, not the adverb `sweetly`.",
        },
        {
          wrong: "She worked ==hardly== to clear the final round.",
          right: "She worked ==hard== to clear the final round.",
          why: "`Hard` = with great effort (both adj. and adv.). `Hardly` means `almost not at all` — it reverses the meaning!",
        },
        {
          wrong: "Please give me ==an advice== about my ==luggages==.",
          right: "Please give me ==some advice== about my ==luggage==.",
          why: "`Advice` and `luggage` are uncountable nouns; never put `a/an` before them or add a plural `-s`.",
        },
        {
          wrong: "This secret must remain between ==you and I==.",
          right: "This secret must remain between ==you and me==.",
          why: "`Between` is a preposition. Every preposition takes the OBJECT pronoun form (`me, him, her, us, them`).",
        },
        {
          wrong: "The puppy wagged ==it's== tail and followed ==hers== sister.",
          right: "The puppy wagged ==its== tail and followed ==her== sister.",
          why: "`Its` shows possession (`it's` means `it is`). Before a noun (`sister`), use possessive determiner `her`, not standalone `hers`.",
        },
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six walkthroughs progressing from Easy context checks to Hard multi-trap sentence diagnostics.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Identify Word Class of 'Fast'",
          level: "Easy",
          q: "Name the part of speech of the marked word in: 'He missed the ==fast== train because he ran too slowly.'",
          steps: [
            "Step 1: Look at the word sitting directly after `fast` -> `train`.",
            "Step 2: `Train` is a noun (a thing).",
            "Step 3: Ask: What kind of train? Answer: `fast`. Any word describing a noun is an adjective.",
          ],
          ans: "Adjective (modifies the noun 'train')",
        },
        {
          title: "Choose Quantifier for Uncountable Noun",
          level: "Easy",
          q: "Fill the blank: 'There is very ____ information available on that old brochure.'",
          steps: [
            "Step 1: Check whether `information` is countable or uncountable -> uncountable (cannot say 'two informations').",
            "Step 2: Eliminate countable options (`few`, `many`, `several`).",
            "Step 3: For negative scarcity with an uncountable noun, pick `little` (or `a little` if some small amount helps).",
          ],
          ans: "little",
        },
        {
          title: "Pronoun After Preposition",
          level: "Medium",
          q: "Fix the error: 'The manager divided the bonus equally among Rohan, Meera, and ==I==.'",
          steps: [
            "Step 1: Find the governing word before the pronoun list -> `among` (a preposition).",
            "Step 2: Apply the drop-the-others test: 'divided the bonus among I' vs 'among me'.",
            "Step 3: Prepositions always require object case (`me`), never subject case (`I`).",
          ],
          ans: "me",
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
          title: "'Hard' vs 'Hardly' Meaning Trap",
          level: "Medium",
          q: "Identify the error: 'I have not seen Neha ==lately==; she ==hardly== works ten hours a day now.' (Context: she is extremely busy.)",
          steps: [
            "Step 1: Check `lately` -> adverb meaning 'recently'. That fits 'have not seen lately'.",
            "Step 2: Check `hardly` -> negative adverb meaning 'almost never'. That clashes with 'she is extremely busy'!",
            "Step 3: Replace `hardly` with `hard` (or remove `hardly` if ten hours is literal); better: 'she works hard for ten hours a day'.",
          ],
          ans: "Replace 'hardly' with 'hard' (placed after 'works')",
        },
        {
          title: "Dual-Class Word 'Before'",
          level: "Hard",
          q: "Label the word `before` in (1) 'Finish the task before dinner' and (2) 'Finish the task before dinner begins.'",
          steps: [
            "Step 1: Check what follows `before` in (1) -> `dinner` (just a noun phrase, NO verb).",
            "Step 2: A word linking a noun phrase to the rest of the sentence is a **Preposition**.",
            "Step 3: Check what follows `before` in (2) -> `dinner begins` (a full clause with subject + verb). Linking two clauses makes it a **Subordinating Conjunction**.",
          ],
          ans: "(1) Preposition  |  (2) Subordinating Conjunction",
        },
        {
          title: "Spot Both Errors in One Sentence",
          level: "Hard",
          q: "Correct: 'The newly bought ==furnitures== looks ==beautifully== inside the spacious hall.'",
          steps: [
            "Step 1: `Furnitures` is wrong -> `furniture` is uncountable and takes no `-s`.",
            "Step 2: Check `looks` -> here it is a linking verb describing the appearance of `furniture`, not an action of looking with eyes.",
            "Step 3: Linking verb needs an adjective -> change `beautifully` to `beautiful`.",
          ],
          ans: "The newly bought furniture looks beautiful inside the spacious hall.",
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
      subtitle: "Fast diagnostic checks for word-class questions and the exact traps that cost easy marks.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Article-slot test for Nouns:** If you can cleanly put `the` or `a/an` right before the word (`a morning run`), it is acting as a **noun**.",
        "**Subject-drop test for Pronouns:** Remove the other name in `X and I/me`; your ear spots the right case in 2 seconds.",
        "**`IS`-swap test for Linking Verbs:** If `looks/tastes/feels/smells` can be swapped with `is` (`The milk tastes sour` = `The milk is sour`), follow it with an **adjective**.",
        "**Clause vs Noun test:** After `before/after/until/since`, see a `subject + verb`? It is a **conjunction**. Just a noun? It is a **preposition**.",
        "**`-ly` is a clue, NOT a guarantee:** `friendly`, `lovely`, `elderly`, `silly`, and `lonely` end in `-ly` yet are **adjectives**!",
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
        "**Thinking `fastly` exists:** There is NO standard word `fastly`; `fast` is both adjective and adverb.",
        "**Pluralizing uncountable nouns:** Never write `advices`, `informations`, `furnitures`, `luggages`, `equipments`, or `sceneries`.",
        "**Putting an apostrophe in `its` for possession:** `its` = belonging to it; `it's` = `it is / it has`. Same for `whose` vs `who's` and `their` vs `they're`.",
        "**Using `good` as an adverb:** `good` modifies nouns; `well` modifies verbs (though `well` can mean 'healthy' as an adjective).",
        "**Confusing `less` and `fewer`:** Use `fewer` for countable plurals (`fewer mistakes`) and `less` for uncountable quantities (`less water`).",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Trap Word / Pattern", "Common Wrong Usage", "Correct Rule / Fast Check"],
      rows: [
        ["`hard` vs `hardly`", "He studies hardly for exams.", "`hard` = with effort; `hardly` = almost not at all."],
        ["`late` vs `lately`", "She came to office lately today.", "`late` = after expected time; `lately` = recently."],
        ["`near` vs `nearly`", "The bank is nearly the station.", "`near` = close in space; `nearly` = almost."],
        ["`friendly / lovely / elderly`", "He greeted us very friendly.", "`-ly` adjectives cannot modify verbs; say `in a friendly manner`."],
        ["`good` vs `well`", "The team played really good.", "Action verb `played` needs adverb `well`."],
        ["`fewer` vs `less`", "There are less chairs in Room 2.", "`chairs` are countable -> use `fewer chairs`."],
      ],
      colWidths: [26, 33, 41],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Identify the part of speech of the marked word: 'The old watchmaker repaired the ==broken== clock carefully.'",
      options: ["Adjective", "Adverb", "Verb", "Pronoun"],
      ans: "A",
      sol: "`Broken` sits directly before the noun `clock` and tells us what kind of clock it is. Therefore, it functions as an adjective (specifically a past participle adjective).",
    },
    {
      level: "Easy",
      q: "Identify the part of speech of the marked word: 'She climbed the steep staircase ==slowly==.'",
      options: ["Adjective", "Adverb", "Preposition", "Conjunction"],
      ans: "B",
      sol: "`Slowly` answers the question 'How did she climb?' It modifies the action verb `climbed`, which makes it an adverb of manner.",
    },
    {
      level: "Easy",
      q: "Which word is an **uncountable noun**?",
      options: ["Chair", "Suitcase", "Ticket", "Luggage"],
      ans: "D",
      sol: "You can count chairs, suitcases, and tickets (two chairs, three suitcases), but `luggage` is a mass/uncountable noun — you cannot say 'two luggages'.",
    },
    {
      level: "Easy",
      q: "Choose the correct word to complete the sentence: 'The students placed ____ notebooks neatly on the front desk.'",
      options: ["there", "they're", "theirs", "their"],
      ans: "D",
      sol: "A possessive determiner is required before the noun `notebooks`. `Their` shows possession before a noun (`theirs` stands alone without a noun, `there` shows place, and `they're` = `they are`).",
    },
    {
      level: "Easy",
      q: "Identify the part of speech of the marked word: '==Alas!== The last ferry left ten minutes ago.'",
      options: ["Conjunction", "Adverb", "Interjection", "Noun"],
      ans: "C",
      sol: "`Alas!` expresses sudden sorrow or regret and stands grammatically independent of the rest of the sentence, making it an interjection.",
    },
    {
      level: "Easy",
      q: "Choose the correct word: 'Rohan completed his assignment very ____ and received full praise.'",
      options: ["well", "good", "best", "fine"],
      ans: "A",
      sol: "The blank modifies the action verb `completed` (answering 'how did he complete it?'). `Well` is the adverb form corresponding to the adjective `good`.",
    },
    {
      level: "Easy",
      q: "Identify the part of speech of the marked word: 'We stayed indoors ==because== a heavy storm arrived.'",
      options: ["Conjunction", "Preposition", "Pronoun", "Interjection"],
      ans: "A",
      sol: "`Because` joins two complete clauses (`We stayed indoors` and `a heavy storm arrived`) and shows reason. Joining clauses makes it a subordinating conjunction.",
    },
    {
      level: "Medium",
      q: "Identify the part of speech of `fast` in: 'Devout volunteers observe a ==fast== every Tuesday.'",
      options: ["Verb", "Adjective", "Adverb", "Noun"],
      ans: "D",
      sol: "Use the article-slot test: `fast` is preceded directly by the article `a` and refers to a practice/event (the act of abstaining from food). Thus, it functions as a noun.",
    },
    {
      level: "Medium",
      q: "Choose the grammatically correct sentence using an uncountable noun.",
      options: [
        "The teacher gave me many useful advices before the interview.",
        "The teacher gave me a useful advice before the interview.",
        "The teacher gave me much useful advice before the interview.",
        "The teacher gave me several useful advices before the interview.",
      ],
      ans: "C",
      sol: "`Advice` is uncountable: it never takes `-s`, `a/an`, `many`, or `several`. Option C correctly pairs uncountable `advice` with `much`.",
    },
    {
      level: "Medium",
      q: "Choose the correct pronoun: 'The dispute should be settled privately between you and ____.'",
      options: ["I", "me", "mine", "myself"],
      ans: "B",
      sol: "`Between` is a preposition and requires an object pronoun. Using the drop-test: 'between me' (correct), not 'between I'. `Myself` is reflexive and is wrong when the subject is `the dispute`.",
    },
    {
      level: "Medium",
      q: "Choose the correct word: 'After standing outside in the rain, the wet jacket smells ____.'",
      options: ["damply", "badly", "worse thanly", "damp"],
      ans: "D",
      sol: "Here `smells` acts as a linking verb describing the condition of the jacket (`the jacket IS damp`). Linking verbs take an adjective (`damp`), not an adverb (`damply` or `badly`).",
    },
    {
      level: "Medium",
      q: "Which sentence uses `hardly` CORRECTLY?",
      options: [
        "He ran hardly to catch the moving train.",
        "The old radio is so faint that I can hardly hear the news.",
        "She practiced hardly for six months before the recital.",
        "This rock is hardly enough to break glass.",
      ],
      ans: "B",
      sol: "`Hardly` means `almost not at all`. Only option B fits that negative meaning ('I can almost not hear the news'). Options A, C, and D incorrectly substitute `hardly` where `hard` is required.",
    },
    {
      level: "Medium",
      q: "Choose the correct option: 'There are ____ spelling errors in your draft than in your first copy.'",
      options: ["fewer", "less", "little", "much"],
      ans: "A",
      sol: "`Spelling errors` is a plural countable noun. Use `fewer` for countable nouns in comparisons (`less`, `little`, and `much` pair with uncountable nouns).",
    },
    {
      level: "Medium",
      q: "Identify the part of speech of `round` in: 'The children chased the puppy ==round== the courtyard.'",
      options: ["Adjective", "Noun", "Preposition", "Verb"],
      ans: "C",
      sol: "`Round` links the verb `chased` to the noun phrase `the courtyard` to show spatial path/position (meaning `around`). That makes it a preposition.",
    },
    {
      level: "Hard",
      q: "Identify the parts of speech of `before` in (1) 'Think carefully before you speak' and (2) 'He had left before noon.'",
      options: [
        "(1) Preposition, (2) Conjunction",
        "(1) Conjunction, (2) Preposition",
        "(1) Adverb, (2) Preposition",
        "(1) Conjunction, (2) Adverb",
      ],
      ans: "B",
      sol: "In (1), `before` is followed by a full clause (`you speak`, subject + verb), so it is a subordinating conjunction. In (2), `before` is followed by a single noun (`noon`), so it is a preposition.",
    },
    {
      level: "Hard",
      q: "Select the sentence with NO grammatical error.",
      options: [
        "The cat licked it's paws and jumped onto the chair.",
        "That green umbrella near the door is her.",
        "The elderly greeted the guests in a friendly manner.",
        "He approached the manager very friendly during lunch.",
      ],
      ans: "C",
      sol: "`Friendly` ends in `-ly` but is an ADJECTIVE, so it must be used inside `in a friendly manner` to modify the verb `greeted` (C). Option A confuses `it's` (`it is`) with `its`; B uses `her` instead of standalone `hers`; D misuses `friendly` as an adverb.",
    },
    {
      level: "Hard",
      q: "Identify the part of speech of `well` in: 'Tears began to ==well== up in her eyes after the farewell speech.'",
      options: ["Verb", "Adverb", "Adjective", "Noun"],
      ans: "A",
      sol: "`Well` appears directly after the infinitive marker `to` (`to well up`), meaning 'to rise to the surface like water in a spring'. Therefore it functions as a verb.",
    },
    {
      level: "Hard",
      q: "Choose the correct sentence regarding possessive and object pronoun cases.",
      options: [
        "It was generous of you to invite Aarav and myself to dinner.",
        "The librarian asked who we returned the study guide to.",
        "My brother and me visited the museum on Sunday.",
        "Between him and me, the second proposal looks far more practical.",
      ],
      ans: "D",
      sol: "After preposition `between`, both pronouns must be in object case (`him` and `me`), so D is exact. A misuses reflexive `myself` instead of `me`; B uses `who` instead of object `whom` after `to`; C misuses object `me` as a subject instead of `I`.",
    },
    {
      level: "Hard",
      q: "Identify the error-free sentence involving uncountable nouns and linking verbs.",
      options: [
        "The newly purchased equipments look sturdy and reliable.",
        "The newly purchased equipment looks sturdy and reliable.",
        "The newly purchased equipment looks sturdily and reliably.",
        "The newly purchased equipments look sturdily and reliably.",
      ],
      ans: "B",
      sol: "`Equipment` is uncountable, so it has no `-s` plural form and takes singular verb `looks`. Because `looks` is a linking verb describing the state of `equipment`, it must be followed by adjectives (`sturdy and reliable`), not adverbs.",
    },
    {
      level: "Hard",
      q: "Identify the part of speech of `still` in: 'The lake remained completely ==still== even though the guests were ==still== talking.'",
      options: [
        "First: Adverb, Second: Adjective",
        "First: Noun, Second: Verb",
        "First: Adjective, Second: Adverb",
        "First: Adjective, Second: Conjunction",
      ],
      ans: "C",
      sol: "First `still` follows linking verb `remained` and describes the noun `lake` (meaning motionless) -> Adjective. Second `still` modifies the verb `were talking` (meaning continuing up to now) -> Adverb.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Quick Check", "Golden Rule", "Example Contrast"],
      rows: [
        ["Word Class", "Judge by sentence JOB, never by habit", "a fast car (adj.) vs runs fast (adv.) vs a fast (noun)"],
        ["Uncountable Nouns", "No `-s`, no `a/an`, pair with `much/little`", "much advice / a piece of luggage (NOT advices/luggages)"],
        ["Pronoun Cases", "Subject before verb; Object after verb/prep.", "Riya and I won; handed to Riya and me"],
        ["Possessives", "No apostrophe in pronouns; det. before noun", "its tail (NOT it's); my bag vs mine"],
        ["Adj. vs Adv.", "Action verb -> adverb; Linking verb -> adj.", "writes neatly vs soup tastes sweet"],
        ["`-ly` Traps", "`friendly/lovely/silly` are adjectives", "in a friendly way (NOT spoke friendly)"],
      ],
      colWidths: [18, 40, 42],
    },
  ],
};

// ===========================================================================
// MODULE 02: VA_02_Tenses.pdf (20 MCQs)
// ===========================================================================

const VA_02 = {
  filename: "VA_02_Tenses.pdf",
  moduleTag: "MODULE 02",
  folderLabel: "2. Tenses",
  title: "Tenses",
  subtitle: "Master the 12-tense matrix, timeline sequencing, since vs for, stative verbs, conditionals, and sequence of tenses.",
  keyOutcomes: [
    "Build and recognize all 12 tenses (3 times x 4 aspects) with exact verb formulas and clue words.",
    "Distinguish `since` (point) vs `for` (duration) and order two past actions using `had + V3`.",
    "Avoid continuous-tense errors with stative verbs (`know`, `own`, `understand`, `believe`).",
    "Apply Conditional Types 0, 1, 2, 3 and Sequence of Tenses (including universal truth exceptions).",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Tense tells you TWO things together: WHEN an action happens (Time) and HOW it unfolds (Aspect).",
      fullWidth: true,
    },
    {
      type: "text",
      text: "Every verb tense combines a **Time** (`Present`, `Past`, `Future`) with an **Aspect** (`Simple` = fact/habit, `Continuous` = in progress, `Perfect` = completed before a point, `Perfect Continuous` = started earlier and still running). That gives **3 x 4 = 12 tenses**. Think of `V1` (base: *write*), `V2` (past: *wrote*), `V3` (past participle: *written*), and `V-ing` (*writing*).",
    },
    {
      type: "diagram",
      kind: "numberLine",
      fullWidth: true,
      height: 92,
      title: "Master Tense Timeline: Anchor Every Verb to a Point in Time",
      note: "When two past events happen, mark the EARLIER one with `had + V3` (Past Perfect) and the LATER one with `V2` (Simple Past).",
      ticks: [
        { label: "Past Perfect", topLabel: "had + V3", highlight: true },
        { label: "Simple Past", topLabel: "V2 (done)" },
        { label: "Present Perf.", topLabel: "has/have+V3" },
        { label: "NOW", topLabel: "V1 / is+V-ing", highlight: true },
        { label: "Future", topLabel: "will + V1" },
        { label: "Future Perf.", topLabel: "will have+V3" },
      ],
      jumps: [
        { from: 0, to: 1, label: "Earlier -> Later", highlight: true },
        { from: 2, to: 3, label: "since / for -> NOW", highlight: false },
        { from: 3, to: 5, label: "by next week", highlight: true },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "The complete 12-tense 3x4 matrix with exact helping verbs, main verb forms, and exam clue words.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.85,
      headers: ["Aspect \\ Time", "PRESENT (Now / Always)", "PAST (Finished Before Now)", "FUTURE (After Now)"],
      rows: [
        [
          "Simple (Fact / Habit)",
          "V1 / V1+s(es)\nClues: always, daily, every, usually",
          "V2 (did + V1 in neg/Q)\nClues: yesterday, ago, last week, in 2020",
          "will/shall + V1\nClues: tomorrow, soon, next month",
        ],
        [
          "Continuous (In Progress)",
          "am/is/are + V-ing\nClues: now, right now, at present, look!",
          "was/were + V-ing\nClues: while, at 8 pm yesterday, when",
          "will be + V-ing\nClues: this time tomorrow, at 9 pm tonight",
        ],
        [
          "Perfect (Completed Before)",
          "has/have + V3\nClues: just, already, yet, ever, so far",
          "had + V3\nClues: before, after, by the time (past)",
          "will have + V3\nClues: by tomorrow, by 5 pm, by next year",
        ],
        [
          "Perfect Cont. (Duration)",
          "has/have been + V-ing\nClues: since (point), for (duration)",
          "had been + V-ing\nClues: for 2 hrs before he arrived",
          "will have been + V-ing\nClues: for 5 years by next June",
        ],
      ],
      colWidths: [18, 27, 28, 27],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "High-frequency tense rules tested in error spotting, fill-in-the-blanks, and sentence improvement.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Core Rule Set A: Time Linkers & Stative Verbs",
      red: true,
    },
    {
      type: "bullets",
      items: [
        "**`since` vs `for`:** Use `since` with a ==starting point== (`since Monday`, `since 2021`, `since morning`, `since I joined`). Use `for` with a ==length/duration== (`for three hours`, `for five days`, `for a long time`).",
        "**Do NOT use Simple Present with `since/for`:** Ongoing duration up to now needs `has/have + been + V-ing` (or `has/have + V3` for stative verbs like `know`).",
        "**Two past actions (`had + V3`):** Never put `had + V3` on a single standalone past event! Use it ONLY for the ==earlier== of two past actions (`The train had left before we reached`).",
        "**Stative verbs avoid `-ing`:** Verbs of mental state, possession, emotion, and senses (`know, believe, understand, remember, own, belong, love, hate, prefer, seem, contain`) normally stay in Simple tenses (`I know him`, NOT `I am knowing him`).",
        "**Dual-meaning exceptions:** `think` = opinion (stative) vs considering (action: `I am thinking about the offer`). `have` = possess (stative) vs experiencing (`She is having lunch`).",
      ],
    },
    {
      type: "heading",
      text: "Core Rule Set B: Conditional Sentences (0 / 1 / 2 / 3)",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.75,
      headers: ["Type", "If-Clause", "Main Clause", "Meaning"],
      rows: [
        ["Type 0", "Present Simple", "Present Simple", "Always true / scientific fact"],
        ["Type 1", "Present Simple", "will + V1", "Real possible future condition"],
        ["Type 2", "Past Simple / were", "would + V1", "Unreal / imaginary present"],
        ["Type 3", "had + V3", "would have + V3", "Unreal / regret about past"],
      ],
      colWidths: [14, 28, 28, 30],
    },
    {
      type: "text",
      text: "**Sequence of Tenses:** If the main reporting verb is in the **Past** (`He said that...`), shift the subordinate verb to the **Past** (`...he was busy`). **Exception:** Universal truths stay Present Simple (`He said that the earth revolves around the sun`).",
      size: 7.7,
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Tense Error Comparison Cards",
      red: true,
    },
    {
      type: "grammar",
      items: [
        {
          wrong: "I ==am living== in Pune ==since== 2021.",
          right: "I ==have been living== in Pune ==since== 2021.",
          why: "Actions starting in the past and continuing to NOW require Present Perfect Continuous (not Present Continuous).",
        },
        {
          wrong: "She ==has completed== the report ==yesterday==.",
          right: "She ==completed== the report ==yesterday==.",
          why: "Finished past time markers (`yesterday`, `ago`, `last week`) require Simple Past (`V2`), never Present Perfect.",
        },
        {
          wrong: "I ==am knowing== the exact answer to this puzzle.",
          right: "I ==know== the exact answer to this puzzle.",
          why: "`Know` is a stative verb (mental state); do not use it in `-ing` continuous form.",
        },
        {
          wrong: "When we reached the hall, the concert ==already started==.",
          right: "When we reached the hall, the concert ==had already started==.",
          why: "Two past events: the earlier action (`started`) takes Past Perfect (`had + V3`), while the later action (`reached`) takes `V2`.",
        },
        {
          wrong: "If I ==will study== hard, I will clear the exam.",
          right: "If I ==study== hard, I will clear the exam.",
          why: "In Type 1 conditionals, NEVER put `will` inside the `if`-clause; keep the `if`-clause in Simple Present.",
        },
        {
          wrong: "If he had left earlier, he ==would catch== the bus.",
          right: "If he had left earlier, he ==would have caught== the bus.",
          why: "Type 3 conditional pairs `had + V3` in the `if`-clause with `would have + V3` in the main clause.",
        },
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples covering timeline ordering, stative traps, conditionals, and sequence of tenses.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "'Since' vs 'For' with Perfect Continuous",
          level: "Easy",
          q: "Fill in both blanks: 'Maya has been practicing the violin ____ two hours, ____ 5 pm.'",
          steps: [
            "Step 1: Inspect `two hours` -> it measures a duration (length of time) -> pair with `for`.",
            "Step 2: Inspect `5 pm` -> it names an exact starting point on the clock -> pair with `since`.",
          ],
          ans: "for  /  since",
        },
        {
          title: "Finished Past Time Marker",
          level: "Easy",
          q: "Correct: 'Our team ==has visited== the manufacturing plant last Monday.'",
          steps: [
            "Step 1: Spot the explicit finished-past marker -> `last Monday`.",
            "Step 2: Present Perfect (`has visited`) cannot attach to a finished past time marker.",
            "Step 3: Switch to Simple Past (`V2`) -> `visited`.",
          ],
          ans: "Our team visited the manufacturing plant last Monday.",
        },
        {
          title: "Stative Verb + Duration",
          level: "Medium",
          q: "Fill the blank: 'We ____ each other since our first year of college.' (know)",
          steps: [
            "Step 1: `since` signals an ongoing connection starting in the past -> needs a Perfect form.",
            "Step 2: Check whether `know` can take `-ing` -> NO, `know` is stative.",
            "Step 3: Use Present Perfect (NOT Perfect Continuous): `have known`.",
          ],
          ans: "have known",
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
          title: "Type 2 Imaginary Conditional",
          level: "Medium",
          q: "Fix: 'If I ==was== the project lead, I ==will== approve flexible hours.'",
          steps: [
            "Step 1: Recognize the imaginary/hypothetical present condition -> Type 2 Conditional.",
            "Step 2: For formal subjunctive Type 2 with `be`, always use `were` (even with `I/he/she`).",
            "Step 3: Match the main clause with `would + V1` -> `would approve`.",
          ],
          ans: "If I were the project lead, I would approve flexible hours.",
        },
        {
          title: "Hardly / Scarcely + Past Perfect",
          level: "Hard",
          q: "Fill both blanks: 'Hardly ____ the speaker ____ the stage when the lights went out.' (step)",
          steps: [
            "Step 1: `Hardly ... when` compares two past events; stepping onto the stage happened FIRST (`had + V3`).",
            "Step 2: Because the sentence starts with the negative adverb `Hardly`, invert subject and auxiliary: `Hardly had the speaker stepped`.",
          ],
          ans: "had  /  stepped",
        },
        {
          title: "Sequence of Tenses vs Universal Truth",
          level: "Hard",
          q: "Choose correct verbs: 'The mentor explained that he (be) exhausted, yet added that water (boil) at 100°C.'",
          steps: [
            "Step 1: Reporting verb `explained / added` is Past -> backshift temporary state (`he was exhausted`).",
            "Step 2: `water boils at 100°C` is a permanent scientific universal truth -> NEVER backshift!",
            "Step 3: Keep the second verb in Simple Present: `boils`.",
          ],
          ans: "was  /  boils",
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
      subtitle: "Signal-word triggers that pinpoint the exact tense in seconds and classic verb-form traps.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Look at the time marker first:** `yesterday / ago / last` -> `V2`; `just / yet / already / so far` -> `has/have + V3`; `by + future` -> `will have + V3`.",
        "**`No will in if/when` rule:** In future time/conditional clauses starting with `if, unless, when, until, as soon as`, use Simple Present (`V1`), NOT `will`.",
        "**`did / didn't` resets the verb:** Always follow `did / didn't` with base `V1` (`didn't go`, never `didn't went`).",
        "**`It is high time` shortcut:** Follow `It is time / It is high time + subject` directly with **Simple Past `V2`** (`It is high time we started`).",
        "**Draw the 2-dot arrow:** Whenever you see `before/after/when` linking two past actions, dot #1 = `had + V3`, dot #2 = `V2`.",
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
        "**Using `have/has + V3` with `yesterday` or `last year`:** Past time anchors ALWAYS lock the verb to Simple Past (`V2`).",
        "**Adding `-ing` to stative verbs:** Avoid `am knowing`, `is belonging`, `was understanding`, `am owning`, `are believing`.",
        "**Double past with `did`:** Writing `She did not wrote` or `Did he came?` is always wrong; use `write` and `come`.",
        "**Mixing Type 2 and Type 3 conditionals:** Do not pair `had + V3` with `would + V1` unless talking about a rare mixed present result.",
        "**Backshifting universal truths:** `He said that the sun rose in the east` is wrong; keep `rises` in Present Simple.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Signal Word / Structure", "Required Tense Formula", "Quick Example"],
      rows: [
        ["yesterday / ago / last month / in 2019", "Simple Past (V2)", "They launched the app two months ago."],
        ["since + point / for + duration (still true)", "has/have been + V-ing (or has/have + V3 stative)", "She has been coding since morning."],
        ["by tomorrow / by 6 pm / by next month", "Future Perfect (will have + V3)", "By Friday, I will have finished the draft."],
        ["when / before / after (2 past actions)", "Earlier: had + V3  |  Later: V2", "The movie had begun before we arrived."],
        ["if / unless / as soon as (future meaning)", "If-clause: V1  |  Main: will + V1", "If it rains, we will cancel the trek."],
        ["It is time / It is high time + subject", "Simple Past (V2) for present urgency", "It is high time you revised the notes."],
      ],
      colWidths: [32, 33, 35],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Choose the correct verb form: 'Every morning, the bakery ____ fresh sourdough loaves before sunrise.'",
      options: ["is bake", "has baking", "baked", "bakes"],
      ans: "D",
      sol: "`Every morning` signals a repeated daily habit. Habits take Present Simple, and the singular subject `the bakery` takes `V1 + s` -> `bakes`.",
    },
    {
      level: "Easy",
      q: "Choose the correct option: 'The courier package ____ two days ago.'",
      options: ["has arrived", "had arrived", "arrives", "arrived"],
      ans: "D",
      sol: "`Two days ago` is an explicit finished-past time marker. It requires Simple Past (`V2`) -> `arrived`, never Present Perfect (`has arrived`).",
    },
    {
      level: "Easy",
      q: "Choose the right time preposition: 'Ritu has been learning Japanese ____ eight months.'",
      options: ["for", "since", "from", "by"],
      ans: "A",
      sol: "`Eight months` measures a duration (length of time), not a starting point. Present Perfect Continuous pairs durations with `for`.",
    },
    {
      level: "Easy",
      q: "Choose the correct form: 'Look! The kids ____ paper boats across the puddle right now.'",
      options: ["float", "floated", "are floating", "have floated"],
      ans: "C",
      sol: "`Look!` and `right now` point to an action in progress at the moment of speaking, so use Present Continuous: `are floating`.",
    },
    {
      level: "Easy",
      q: "Complete the sentence: 'By the time you reach home tonight, I ____ dinner.'",
      options: ["will have cooked", "cooked", "am cooking", "cook"],
      ans: "A",
      sol: "`By the time` + future time marker (`tonight`) signals an action completed before a future point, which requires Future Perfect: `will have cooked`.",
    },
    {
      level: "Easy",
      q: "Spot the correct question form.",
      options: [
        "Did you finished the assignment?",
        "Did you finish the assignment?",
        "Do you finished the assignment?",
        "Have you finish the assignment?",
      ],
      ans: "B",
      sol: "Auxiliary `did` already carries the past tense, so the main verb must return to its base `V1` form: `Did you finish`.",
    },
    {
      level: "Easy",
      q: "Choose the correct tense: 'He usually ____ tea, but today he is drinking black coffee.'",
      options: ["drank", "is drinking", "has drunk", "drinks"],
      ans: "D",
      sol: "`Usually` marks a regular habit (Present Simple: `drinks`), contrasting neatly with the temporary exception `today ... is drinking`.",
    },
    {
      level: "Medium",
      q: "Choose the correct option: 'When the firefighters arrived, the warehouse ____ down completely.'",
      options: ["already burns", "has already burnt", "had already burnt", "was already burn"],
      ans: "C",
      sol: "Two past events: the warehouse burning occurred BEFORE the firefighters arrived (`arrived` = `V2`). The earlier past action requires Past Perfect: `had already burnt`.",
    },
    {
      level: "Medium",
      q: "Select the grammatically correct sentence.",
      options: [
        "I am understanding every step of this proof now.",
        "I understand every step of this proof now.",
        "I am knowing the answer since morning.",
        "She is owning two apartments near the coast.",
      ],
      ans: "B",
      sol: "`Understand`, `know`, and `own` are stative verbs (mental state or possession) and do not take continuous `-ing` forms. Only option B uses Simple Present correctly.",
    },
    {
      level: "Medium",
      q: "Choose the correct form: 'My uncle ____ in this hospital since he graduated in 2016.'",
      options: ["has been working", "is working", "worked", "works"],
      ans: "A",
      sol: "`Since he graduated in 2016` names a past starting point continuing to the present. That requires Present Perfect Continuous: `has been working`.",
    },
    {
      level: "Medium",
      q: "Complete the Type 1 conditional: 'Unless you ____ the form before Friday, your seat will be cancelled.'",
      options: ["will submit", "submitted", "had submitted", "submit"],
      ans: "D",
      sol: "A future-meaning conditional clause starting with `if` or `unless` never takes `will`; it uses Simple Present (`submit`) while the main clause takes `will be cancelled`.",
    },
    {
      level: "Medium",
      q: "Choose the correct verb: 'While Sneha ____ notes, the power suddenly went out.'",
      options: ["took", "was taking", "has taken", "had took"],
      ans: "B",
      sol: "A longer background action interrupted by a shorter past event (`went out`) uses Past Continuous (`was taking`) for the ongoing action.",
    },
    {
      level: "Medium",
      q: "Choose the correct form: 'I ____ him for ten years, yet he never mentioned his hometown.'",
      options: ["have been knowing", "am knowing", "have known", "knew since"],
      ans: "C",
      sol: "`For ten years` demands a Perfect aspect, and because `know` is stative (no `-ing`), Present Perfect (`have known`) is the exact correct form.",
    },
    {
      level: "Medium",
      q: "Complete the Type 2 conditional: 'If she ____ closer to the campus, she would walk every day.'",
      options: ["lived", "lives", "will live", "had lived"],
      ans: "A",
      sol: "The main clause `would walk` signals Type 2 conditional (unreal present). The `if`-clause must therefore be Simple Past (`lived`).",
    },
    {
      level: "Hard",
      q: "Complete the Type 3 conditional: 'If the crew had checked the weather radar, they ____ through the storm.'",
      options: [
        "would not fly",
        "will not have flown",
        "would not have flown",
        "had not flown",
      ],
      ans: "C",
      sol: "Type 3 conditional structure: `If + had + V3, ... would (not) have + V3`. With `fly -> flew -> flown`, the main clause must be `would not have flown`.",
    },
    {
      level: "Hard",
      q: "Choose the correct sentence using `It is high time`.",
      options: [
        "It is high time we renew our annual membership.",
        "It is high time we renewed our annual membership.",
        "It is high time we will renew our annual membership.",
        "It is high time we had renewed our annual membership.",
      ],
      ans: "B",
      sol: "`It is time / It is high time + subject` expresses present urgency and is always followed by the Simple Past form (`V2`): `renewed`.",
    },
    {
      level: "Hard",
      q: "Choose the correct verbs: 'Hardly ____ the train ____ the platform when the passengers began waving.'",
      options: [
        "did, left",
        "had, leave",
        "has, left",
        "had, left",
      ],
      ans: "D",
      sol: "`Hardly ... when` marks two past events with the first completed just before the second. Starting with negative adverb `Hardly` requires inversion with Past Perfect: `Hardly had the train left`.",
    },
    {
      level: "Hard",
      q: "Identify the sentence that correctly follows Sequence of Tenses.",
      options: [
        "The professor reminded us that light traveled faster than sound.",
        "The professor reminded us that light travels faster than sound.",
        "The professor reminds us that he was tired yesterday and will slept early.",
        "She promised yesterday that she will send the file by last evening.",
      ],
      ans: "B",
      sol: "Although the reporting verb `reminded` is past, `light travels faster than sound` is a permanent universal truth and MUST remain in Simple Present (`travels`).",
    },
    {
      level: "Hard",
      q: "Choose the best completion: 'By next April, Arjun ____ at this research lab for exactly six years.'",
      options: [
        "will have been working",
        "is working",
        "has been working",
        "will work",
      ],
      ans: "A",
      sol: "Combining a future endpoint (`By next April`) with an ongoing duration (`for exactly six years`) requires Future Perfect Continuous: `will have been working`.",
    },
    {
      level: "Hard",
      q: "Which sentence uses the verb `think` CORRECTLY in continuous aspect?",
      options: [
        "I am thinking that honesty is the best policy.",
        "Are you thinking she is right about the fee?",
        "I am thinking of switching to a quieter workspace next month.",
        "He is thinking that water freezes at 0°C.",
      ],
      ans: "C",
      sol: "When `think` means 'hold an opinion or belief' (A, B, D), it is stative and must be `think`. Only when it means 'actively considering/planning' (C) is `am thinking` grammatical.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Concept", "Exact Rule", "Must-Remember Check"],
      rows: [
        ["12-Tense Core", "Time (Past/Pres/Fut) x Aspect (Simple/Cont/Perf/Perf-Cont)", "Check `did + V1`, `has/have + V3`, `will have + V3`"],
        ["since vs for", "since = starting point; for = duration length", "since 9 am / since 2022  |  for 3 hours / for 2 years"],
        ["Past Perfect", "Earlier of 2 past actions = `had + V3`; later = `V2`", "Never use `had + V3` for a single finished event"],
        ["Stative Verbs", "No `-ing` for `know, believe, own, understand, seem`", "Use `have known`, NOT `have been knowing`"],
        ["Conditionals", "0: V1/V1 | 1: V1/will | 2: V2(were)/would | 3: had V3/would have V3", "Zero `will` inside the `if / unless` clause!"],
        ["Sequence", "Past main -> past subordinate (except universal truth)", "He said that the earth orbits (NOT orbited) the sun"],
      ],
      colWidths: [16, 44, 40],
    },
  ],
};

// ===========================================================================
// MODULE 03: VA_03_Articles.pdf (20 MCQs)
// ===========================================================================

const VA_03 = {
  filename: "VA_03_Articles.pdf",
  moduleTag: "MODULE 03",
  folderLabel: "3. Articles",
  title: "Articles",
  subtitle: "Choose `a`, `an`, `the`, or zero article accurately using vowel sounds, uniqueness, proper-noun rules, and purpose traps.",
  keyOutcomes: [
    "Pick `a` vs `an` strictly by initial PRONUNCIATION SOUND (`an MBA`, `a university`), never by spelling letter.",
    "Apply `the` correctly for specific mentions, superlatives, rivers, mountain ranges, and musical instruments.",
    "Know when to use ZERO article before languages, meals, sports, general plurals, and most proper nouns.",
    "Distinguish `the + adjective` plural groups and primary vs secondary purpose (`school`, `hospital`, `prison`).",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Articles are tiny noun-markers (`a`, `an`, `the`) that tell the listener whether a noun is general or specific.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "English has **two types of articles** plus the **zero article** (no article at all). **Indefinite articles (`a / an`)** introduce ==any one== non-specific singular countable noun (`I saw a dog` = any dog, first mention). The **definite article (`the`)** points to a ==specific, known, or unique== noun (`The dog barked again` = the exact dog just mentioned). The **zero article** applies when talking about concepts, languages, sports, or plurals in general.",
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Article Type", "Words", "When to Use", "Quick Example"],
      rows: [
        ["Indefinite (General)", "a / an", "Singular countable noun; first mention; meaning 'one/any'", "She bought a notebook and an eraser."],
        ["Definite (Specific)", "the", "Specific/known noun, second mention, unique item, superlative", "The notebook she bought is blue."],
        ["Zero Article (None)", "(blank)", "General plurals, uncountable nouns, languages, sports, meals", "Books build habits. Cricket is popular."],
      ],
      colWidths: [18, 12, 40, 30],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "The sound rule for `a`/`an` is the #1 tested article trap — listen to the FIRST spoken sound, not the first letter!",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "The Sound Rule for A vs AN",
          formula: "Consonant SOUND -> a  |  Vowel SOUND (a, e, i, o, u sound) -> an",
          why: "Pronounce the next word OUT LOUD mentally: `university` starts with a `yoo` consonant sound (`a`), while `hour` starts with a silent `h` -> `our` vowel sound (`an`).",
        },
        {
          name: "The + Adjective = Plural Group Rule",
          formula: "the + adjective (rich, poor, elderly, brave, injured)  =  Plural People  ->  PLURAL verb",
          why: "`The rich` means `rich people as a whole group`, so say `The rich are` (never `is` and never `the riches`).",
        },
        {
          name: "Repeated Article Counting Rule",
          formula: "the A and B = 1 person/thing  |  the A and the B = 2 distinct people/things",
          why: "Each extra article opens a fresh noun slot: `a black and white dog` (1 spotted dog) vs `a black and a white dog` (2 dogs).",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Sound-Trap Cheat Table (`a` vs `an`)",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.9,
      headers: ["Starts with Consonant Letter -> AN", "Starts with Vowel Letter -> A"],
      rows: [
        ["an hour ('our', silent h)", "a university ('yoo-ni-ver-si-ty')"],
        ["an honest person ('on-est')", "a uniform ('yoo-ni-form')"],
        ["an heir / an honor (silent h)", "a European ('yoo-ro-pe-an')"],
        ["an MBA ('em-bee-ay')", "a useful tool ('yoo-s-ful')"],
        ["an FIR ('ef-eye-ar')", "a one-rupee note ('wun')"],
        ["an MLA / an NGO ('em/en')", "a one-way street ('wun')"],
        ["an X-ray / an SMS ('eks/es')", "a union / a unique idea ('yoo')"],
      ],
      colWidths: [50, 50],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Where `the` is mandatory, where zero article is required, and the institution-purpose contrast.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Mandatory `THE` vs Zero Article Matrix",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.7,
      headers: ["Use `THE` Here", "Use ZERO Article Here"],
      rows: [
        ["Unique: the sun, the moon, the sky", "Continents / Cities: Asia, Delhi, Japan"],
        ["Superlatives & ordinals: the best, the first", "Single peaks/lakes: Mount Everest, Lake Erie"],
        ["Double comparatives: the higher, the colder", "Languages: English, Tamil, French"],
        ["Rivers/Seas/Oceans: the Ganga, the Pacific", "General meals: breakfast, lunch, dinner"],
        ["Mountain ranges/Islands: the Alps, the Maldives", "Sports/Subjects: chess, football, physics"],
        ["Union/Kingdom/States: the USA, the UK, the UAE", "Most countries: India, Brazil, Germany"],
        ["Holy books/Newspapers: the Gita, the Hindu", "Festivals/Days/Months: Diwali, Monday, June"],
        ["Musical instruments (played): play the guitar", "Transport mode: by bus, by train, on foot"],
        ["Directions (noun): in the north, to the west", "General plurals/mass: Dogs bark; Gold shines"],
      ],
      colWidths: [50, 50],
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Primary vs Secondary Purpose (Institution Nouns)",
      text: "For `school, college, hospital, prison, church, temple, bed, court, market`: **No `the`** when going for its **primary purpose** (`He is in hospital` = he is a patient). Use **`the`** for a **secondary purpose** (`I went to the hospital to visit him`).",
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Article Error Comparison Cards",
      red: true,
    },
    {
      type: "grammar",
      items: [
        {
          wrong: "She applied to ==an university== with ==a honest== statement.",
          right: "She applied to ==a university== with ==an honest== statement.",
          why: "`University` starts with a `/y/` consonant sound (`a`); `honest` has a silent `h` and starts with an `/o/` vowel sound (`an`).",
        },
        {
          wrong: "==The French== is easier to speak than ==the German==.",
          right: "==French== is easier to speak than ==German==.",
          why: "Names of languages take ZERO article. (Note: `The French` means the people of France, NOT the language!)",
        },
        {
          wrong: "Mount Everest is highest peak in ==Himalayas==.",
          right: "Mount Everest is ==the== highest peak in ==the Himalayas==.",
          why: "Single peak `Mount Everest` takes zero article; superlative `the highest` and mountain range `the Himalayas` require `the`.",
        },
        {
          wrong: "He plays ==piano== well and goes to work by ==the train==.",
          right: "He plays ==the piano== well and goes to work by ==train==.",
          why: "Musical instruments being played take `the`; `by + mode of transport` takes zero article.",
        },
        {
          wrong: "==The poor== needs better access to healthcare.",
          right: "==The poor== need better access to healthcare.",
          why: "`The + adjective` refers to a plural group (`poor people`), so it MUST take the plural verb `need`.",
        },
        {
          wrong: "We had ==a breakfast== early and left for ==school== to repair the gate.",
          right: "We had ==breakfast== early and left for ==the school== to repair the gate.",
          why: "General meals take zero article; repairing the gate is a secondary purpose, so use `the school`.",
        },
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples walking through sound checks, geographic names, idioms, and double comparatives.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Acronym Sound Check",
          level: "Easy",
          q: "Fill both blanks: 'My cousin holds ____ MBA degree and wants to launch ____ NGO.'",
          steps: [
            "Step 1: Say `MBA` aloud -> starts with 'em' (vowel sound `/e/`) -> `an MBA`.",
            "Step 2: Say `NGO` aloud -> starts with 'en' (vowel sound `/e/`) -> `an NGO`.",
          ],
          ans: "an  /  an",
        },
        {
          title: "First Mention vs Second Mention",
          level: "Easy",
          q: "Fill both blanks: 'I spotted ____ eagle circling overhead. Suddenly ____ eagle dived toward the lake.'",
          steps: [
            "Step 1: First mention introduces any eagle (`eagle` starts with `/i/` vowel sound) -> `an eagle`.",
            "Step 2: Second mention points to that exact eagle -> `the eagle`.",
          ],
          ans: "an  /  the",
        },
        {
          title: "Single Country vs Plural/United Name",
          level: "Medium",
          q: "Fill both blanks: 'She traveled from ____ India to ____ United Kingdom last winter.'",
          steps: [
            "Step 1: `India` is a standard singular country name -> zero article.",
            "Step 2: `United Kingdom` contains the descriptor `Kingdom` -> requires `the`.",
          ],
          ans: "(no article)  /  the",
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
          title: "Double Comparative Rule",
          level: "Medium",
          q: "Correct: '==More== you practice grammar, ==better== your accuracy becomes.'",
          steps: [
            "Step 1: Recognize the parallel comparative structure (`more ..., better ...`).",
            "Step 2: English requires `the` before BOTH comparatives to express linked change.",
          ],
          ans: "The more you practice grammar, the better your accuracy becomes.",
        },
        {
          title: "Article Counting (1 Person vs 2 People)",
          level: "Hard",
          q: "Contrast: (1) 'The founder and CEO is arriving.' vs (2) 'The founder and the CEO are arriving.'",
          steps: [
            "Step 1: In (1), `the` appears only ONCE before `founder and CEO` -> ONE person holds both titles -> singular `is`.",
            "Step 2: In (2), `the` repeats before `CEO` -> TWO separate individuals -> plural `are`.",
          ],
          ans: "(1) 1 person (singular)  |  (2) 2 people (plural)",
        },
        {
          title: "Specific Uncountable Noun vs General",
          level: "Hard",
          q: "Fill both blanks: '____ honesty is priceless, yet ____ honesty he showed yesterday surprised everyone.'",
          steps: [
            "Step 1: First blank speaks about honesty in general (abstract uncountable concept) -> zero article.",
            "Step 2: Second blank is narrowed down by `he showed yesterday` (specific instance) -> `the`.",
          ],
          ans: "(no article)  /  the",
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
      subtitle: "Instant sound and specificity checks to eliminate wrong options fast.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Whisper the next word:** Say the word RIGHT AFTER the blank (`a European` -> 'yoo'; `an hour` -> 'our'). Note: pick `a/an` from the **immediately following** word (`an honest man`, NOT `a honest`).",
        "**Of-phrase specificity test:** When a general uncountable/plural noun is followed by `of ...` or a defining clause (`the water in this bottle`, `the honesty he showed`), add `the`!",
        "**One-vs-Many geography check:** **Single** peak/island/lake/country = NO `the`. **Group/range/plural/Union/Republic** = USE `the`.",
        "**Count the articles:** Two nouns joined by `and` -> 1 article = 1 entity; 2 articles = 2 entities.",
        "**Check `purpose` on buildings:** Patient/student/prisoner = NO `the`. Visitor/parent/inspector/plumber = USE `the`.",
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
        "**Looking at spelling instead of sound:** `an university` and `a hour` are classic wrong answers.",
        "**Adding `the` before languages, sports, or meals:** Avoid `the Hindi`, `the cricket`, `the dinner` (unless narrowed to a specific event like `the dinner we ate`).",
        "**Using `a/an` before uncountable nouns:** Never say `a furniture`, `an advice`, `a scenery`, or `an equipment`.",
        "**Putting `the` before single countries/peaks:** Avoid `the India`, `the Mount Everest`, `the Lake Chilika`.",
        "**Forgetting `a` in fixed idioms:** Keep `in a hurry`, `make a noise`, `tell a lie`, `have a headache`, `what a pity!`, `such a nice day`.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Context Clue", "Article Choice", "Exact Example"],
      rows: [
        ["Starts with `/y/` or `/w/` sound (`u`, `eu`, `one`)", "`a` (consonant sound)", "a unique plan, a European, a one-way road"],
        ["Silent `h` or vowel-sound acronym (`M, F, N, S, X`)", "`an` (vowel sound)", "an hour, an FIR, an MLA, an X-ray"],
        ["General abstract / uncountable / plural", "Zero article", "Honesty matters. Water freezes at 0°C."],
        ["Same noun narrowed by clause or `of` phrase", "`the` (specific)", "The water of this well is sweet."],
        ["`the` + adjective representing a group", "`the` + plural verb", "The brave deserve respect."],
        ["Fixed phrases (`by bus`, `in a hurry`, `tell a lie`)", "Keep exact idiom", "He left in a hurry by train."],
      ],
      colWidths: [34, 24, 42],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Fill the blank: 'The meeting started exactly ____ hour after the keynote speech.'",
      options: ["a", "an", "the", "no article"],
      ans: "B",
      sol: "In `hour`, the initial `h` is silent, so the word begins with the vowel sound `/our/`. Indefinite singular noun `hour` therefore takes `an`.",
    },
    {
      level: "Easy",
      q: "Fill the blank: 'She wants to study engineering at ____ university near the coast.'",
      options: ["an", "the", "no article", "a"],
      ans: "D",
      sol: "`University` begins with the consonant sound `/y/` (`yoo-ni-ver-si-ty`), not a vowel sound. For a non-specific university, use `a`.",
    },
    {
      level: "Easy",
      q: "Fill the blank: '____ sun rises in the east and sets in the west.'",
      options: ["The", "A", "An", "No article"],
      ans: "A",
      sol: "Unique heavenly bodies (`the sun`, `the moon`, `the earth`, `the sky`) always take the definite article `the`.",
    },
    {
      level: "Easy",
      q: "Choose the correct option: 'He gave the shopkeeper ____ one-rupee coin.'",
      options: ["an", "the", "no article", "a"],
      ans: "D",
      sol: "`One` begins with the consonant sound `/w/` (`wun`), so it takes `a`, NOT `an`.",
    },
    {
      level: "Easy",
      q: "Fill the blank: 'We usually eat ____ dinner at eight in the evening.'",
      options: ["a", "the", "no article", "an"],
      ans: "C",
      sol: "Names of regular meals (`breakfast`, `lunch`, `dinner`) take zero article when mentioned generally.",
    },
    {
      level: "Easy",
      q: "Fill the blank: 'Nitin is ____ best chess player in our entire college.'",
      options: ["the", "a", "an", "no article"],
      ans: "A",
      sol: "Superlative adjectives (`best`, `tallest`, `oldest`, `most useful`) always take `the`.",
    },
    {
      level: "Easy",
      q: "Fill the blank: 'A local citizen filed ____ FIR at the police station this morning.'",
      options: ["a", "an", "the", "no article"],
      ans: "B",
      sol: "Pronounce `FIR` letter by letter: `ef-eye-ar`. The opening sound is the vowel `/e/`, so it requires `an FIR`.",
    },
    {
      level: "Medium",
      q: "Fill both blanks: 'I bought ____ umbrella yesterday. ____ umbrella has a wooden handle.'",
      options: [
        "a, The",
        "an, An",
        "an, The",
        "the, An",
      ],
      ans: "C",
      sol: "`Umbrella` starts with a vowel sound (`/uh/`), so first mention takes `an`. Second mention refers to that specific umbrella, so it takes `The`.",
    },
    {
      level: "Medium",
      q: "Fill the blank: 'My cousin plays ____ violin for the city youth orchestra.'",
      options: ["a", "an", "no article", "the"],
      ans: "D",
      sol: "Standard English uses `the` before names of musical instruments when talking about playing them (`play the violin`, `play the guitar`).",
    },
    {
      level: "Medium",
      q: "Fill both blanks: 'Our trek crossed ____ Nile valley, yet we never saw ____ Mount Kilimanjaro.'",
      options: [
        "the, no article",
        "no article, the",
        "the, the",
        "a, the",
      ],
      ans: "A",
      sol: "Rivers take `the` (`the Nile`), whereas single mountain peaks take zero article (`Mount Kilimanjaro`).",
    },
    {
      level: "Medium",
      q: "Choose the correct sentence regarding languages and countries.",
      options: [
        "The Japanese is spoken widely across the Japan.",
        "Japanese is spoken widely across the Japan.",
        "Japanese is spoken widely across Japan.",
        "The Japanese is spoken widely across Japan.",
      ],
      ans: "C",
      sol: "Both languages (`Japanese`) and singular standard country names (`Japan`) take zero article.",
    },
    {
      level: "Medium",
      q: "Fill the blank: 'She prefers traveling to work by ____ metro because it saves time.'",
      options: ["the", "no article", "a", "an"],
      ans: "B",
      sol: "In the structure `by + mode of transport` (`by train`, `by bus`, `by air`, `by metro`), no article is used.",
    },
    {
      level: "Medium",
      q: "Fill both blanks: '____ higher you climb a mountain, ____ thinner the air becomes.'",
      options: ["A, a", "No article, no article", "A, the", "The, the"],
      ans: "D",
      sol: "Parallel double comparatives showing proportional change MUST take `the` before both comparatives: `The higher ..., the thinner ...`.",
    },
    {
      level: "Medium",
      q: "Which sentence uses `a/an` CORRECTLY?",
      options: [
        "A European delegate handed me an useful brochure.",
        "A European delegate handed me a useful brochure.",
        "An European delegate handed me a useful brochure.",
        "An European delegate handed me an useful brochure.",
      ],
      ans: "B",
      sol: "Both `European` (`yoo-ro-pe-an`) and `useful` (`yoo-s-ful`) begin with the consonant sound `/y/`, so both require `a`.",
    },
    {
      level: "Hard",
      q: "Choose the correct sentence about visiting an institution for a SECONDARY purpose.",
      options: [
        "The electrician went to the school to fix the wiring.",
        "The electrician went to school to fix the wiring.",
        "My injured friend is recovering in a hospital we never named.",
        "The judge sent the thief to the prison for two years.",
      ],
      ans: "A",
      sol: "An electrician visiting a school to repair wiring is a secondary purpose, so `the school` is mandatory (A). A patient in hospital or a convict in prison uses primary purpose (zero article: `in hospital`, `to prison`).",
    },
    {
      level: "Hard",
      q: "What does the sentence 'The editor and the publisher have signed the letter' mean?",
      options: [
        "One person holds both jobs and signed the letter.",
        "The editor signed alone without the publisher.",
        "Two different people signed the letter.",
        "The sentence is grammatically incorrect because `have` is plural.",
      ],
      ans: "C",
      sol: "Because `the` is repeated before both nouns (`the editor` and `the publisher`), it refers to TWO separate individuals, which also explains the plural verb `have`.",
    },
    {
      level: "Hard",
      q: "Choose the grammatically correct sentence using `the + adjective`.",
      options: [
        "The elderly deserves comfortable seating on buses.",
        "The elderlies deserve comfortable seating on buses.",
        "Elderly deserves comfortable seating on buses.",
        "The elderly deserve comfortable seating on buses.",
      ],
      ans: "D",
      sol: "`The + adjective` (`the elderly`) represents a plural group (`elderly people`). It takes NO plural `-s` and MUST take a plural verb (`deserve`).",
    },
    {
      level: "Hard",
      q: "Fill both blanks: '____ gold is a precious metal, but ____ gold in this antique ring is 22-karat.'",
      options: [
        "The, the",
        "No article, the",
        "No article, no article",
        "A, the",
      ],
      ans: "B",
      sol: "Uncountable material noun `gold` in general takes zero article. Once narrowed by `in this antique ring`, it refers to specific gold and requires `the`.",
    },
    {
      level: "Hard",
      q: "Select the sentence with NO article error.",
      options: [
        "He was in hurry, so he forgot to tell truth.",
        "What nice weather we are having during the Diwali!",
        "She had a headache and spoke in a quiet voice.",
        "He returned from the United States to the India via the Dubai.",
      ],
      ans: "C",
      sol: "Fixed idioms `have a headache` and `in a quiet voice` are correct in C. A misses `a` (`in a hurry`) and `the` (`tell the truth`); B misuses `the` before festival `Diwali`; D misuses `the` before `India` and `Dubai`.",
    },
    {
      level: "Hard",
      q: "Fill both blanks: 'He is ____ honorable mentor and ____ heir to a proud family tradition.'",
      options: ["an, an", "a, a", "an, a", "a, an"],
      ans: "A",
      sol: "Both `honorable` and `heir` have a silent initial `h`! They open with vowel sounds (`on-or-a-ble` and `air`), so both require `an`.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Rule", "Use `a` / `an`", "Use `the`", "Zero Article"],
      rows: [
        ["First vs Second", "First mention (singular count.)", "Second / known / specific", "General plurals & mass nouns"],
        ["Sound Check", "a = cons. sound; an = vowel sound", "Same spelling (`the`)", "—"],
        ["Geography", "a country / a river (generic)", "Rivers, ranges, oceans, USA/UK/UAE", "Single peaks, lakes, cities, India"],
        ["Daily Life", "Idioms: a hurry, a noise, a lie", "Specific meal: the dinner we ate", "General meals, sports, languages"],
        ["Buildings", "a school (any building)", "Secondary visit (the hospital)", "Primary purpose (in hospital)"],
        ["Adjective Group", "—", "the rich / the brave (+ plural verb)", "—"],
      ],
      colWidths: [16, 28, 29, 27],
    },
  ],
};

// ===========================================================================
// MODULE 04: VA_04_Prepositions.pdf (20 MCQs)
// ===========================================================================

const VA_04 = {
  filename: "VA_04_Prepositions.pdf",
  moduleTag: "MODULE 04",
  folderLabel: "4. Prepositions",
  title: "Prepositions",
  subtitle: "Conquer time/place/movement prepositions, fixed collocations (`senior to`, `insist on`), and zero-preposition verbs.",
  keyOutcomes: [
    "Choose `at`, `on`, `in`, `by`, `until`, `since`, `for` accurately for time and location expressions.",
    "Distinguish confusable pairs: `between/among`, `above/over`, `below/under`, `beside/besides`, `across/through`, `in/into`.",
    "Memorize 30+ high-frequency fixed prepositions with their exact required partners (`comply with`, `abstain from`).",
    "Avoid inserting redundant prepositions after transitive verbs like `discuss`, `enter`, `reach`, `attack`, and `comprise`.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "A preposition is a tiny relational bridge showing WHEN, WHERE, WHICH WAY, or HOW two parts of a sentence link.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "A **preposition** always sits before a noun, pronoun, or `-ing` gerund (called its **object**) — for example, `on the table`, `at 6 pm`, `good at singing`. Think of the ==At -> On -> In== triangle: **`AT`** is the sharpest point (exact clock time or street corner), **`ON`** is a flat surface or single day/date, and **`IN`** is a wide enclosed box (room, city, country, month, year).",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 70,
      title: "4-Step Preposition Decision Flow (Use Before Guessing)",
      note: "Always check Step 3 (zero-preposition trap) before forcing a preposition into a sentence that sounds slightly longer!",
      steps: [
        { tag: "STEP 1", title: "Time / Place / Motion?", sub: "Pick AT / ON / IN / INTO" },
        { tag: "STEP 2", title: "Fixed Collocation?", sub: "Check verb/adj pair" },
        { tag: "STEP 3", title: "Zero-Prep Trap?", sub: "discuss, enter, despite", highlight: true },
        { tag: "STEP 4", title: "Check Object Form", sub: "Pronoun obj / V-ing" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Clean side-by-side rules for Time, Place/Position, and Movement prepositions.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.9,
      headers: ["Category", "Preposition", "Exact Meaning / Scope", "Clear Example"],
      rows: [
        ["Time", "at / on / in", "at = clock/exact; on = day/date; in = month/year/season/century", "at 7 pm | on Monday, on May 4 | in July, in 2025"],
        ["Time Span", "by vs until/till", "by = deadline (at or before); until = continuous up to point", "Submit by 5 pm. Stay here until 5 pm."],
        ["Time Span", "since / for / during", "since = start; for = length; during = inside named event", "since noon | for 3 days | during the exam"],
        ["Place", "at / on / in", "at = point/address; on = surface/floor; in = enclosed area/city", "at the gate | on the 2nd floor | in Chennai"],
        ["Group", "between vs among", "between = 2 items (or distinct mutual ties); among = 3+ group", "between tea & coffee | among the crowd"],
        ["Vertical", "above/over vs below/under", "above/below = level only; over/under = directly vertical/covering/age", "above sea level | bridge over river | under 18"],
        ["Confusion", "beside vs besides", "beside = next to; besides = in addition to", "sit beside me | besides Hindi, I know Tamil"],
        ["Movement", "into / onto / across / through", "into/onto = inward/upward motion; across = surface; through = 3D", "walk into the room | swim across river | drive through tunnel"],
      ],
      colWidths: [13, 21, 36, 30],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "High-frequency fixed prepositions, zero-preposition verbs, and classic sentence-correction comparisons.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "High-Frequency Fixed Prepositions Table",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.75,
      headers: ["Word + Preposition", "Word + Preposition", "Context Split"],
      rows: [
        ["senior / junior to", "good / bad at", "angry WITH person / AT thing"],
        ["superior / inferior to", "insist on (+ V-ing)", "agree WITH person / TO plan / ON topic"],
        ["prior to / prefer X to Y", "abstain / refrain from", "died OF disease / FROM injury/cause"],
        ["married to (passive/adj)", "comply with (rules)", "apologize TO person / FOR mistake"],
        ["accused / fond / afraid of", "prevent / protect from", "different from (standard)"],
        ["capable / deprived of", "succeed in (+ V-ing)", "congratulate on (+ V-ing)"],
        ["depend / rely on", "interested / absorbed in", "listen to / responsible for"],
        ["look forward to (+ V-ing)", "cope with (NOT up with)", "consist of / divide into"],
      ],
      colWidths: [34, 31, 35],
    },
    {
      type: "heading",
      text: "Zero-Preposition Traps (Active Voice)",
      red: true,
    },
    {
      type: "text",
      text: "These verbs/words ALREADY include the preposition inside their meaning. Adding one makes them redundant: **discuss** (NOT *about*), **enter** physical place (NOT *into*), **reach** (NOT *at/to*), **attack** (NOT *on*), **comprise** (NOT *of*), **resemble** (NOT *with/to*), **emphasize** (NOT *on*), **order** (NOT *for*), **marry** (NOT *with*), **describe** (NOT *about*), **request** (NOT *for*), **investigate** (NOT *into*), **await** (= *wait for*), **despite** (= *in spite of*). *(Exception: `enter into an agreement/contract` IS valid!)*",
      size: 7.55,
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Preposition Error Comparison Cards",
      red: true,
    },
    {
      type: "grammar",
      items: [
        {
          wrong: "She is senior ==than== me and prefers tea ==than== coffee.",
          right: "She is senior ==to== me and prefers tea ==to== coffee.",
          why: "Latin `-ior` adjectives (`senior, junior, superior, inferior, prior`) and `prefer X to Y` ALWAYS take `to`, never `than`.",
        },
        {
          wrong: "We discussed ==about== the budget and entered ==into== the hall.",
          right: "We discussed the budget and entered the hall.",
          why: "`Discuss` and physical `enter` are transitive zero-preposition verbs in active voice.",
        },
        {
          wrong: "I am looking forward ==to meet== you ==on== next Monday.",
          right: "I am looking forward ==to meeting== you next Monday.",
          why: "In `look forward to`, `to` is a PREPOSITION, so follow it with a gerund (`V-ing`). Drop `on` before `next/last/this/every`!",
        },
        {
          wrong: "==Despite of== heavy traffic, she reached ==at== the station on time.",
          right: "==Despite== heavy traffic, she reached the station on time.",
          why: "`Despite` already equals `in spite of` (never write `despite of`). `Reach` takes no `at/to`.",
        },
        {
          wrong: "He could not ==cope up with== the stress and abstained ==of== junk food.",
          right: "He could not ==cope with== the stress and abstained ==from== junk food.",
          why: "The exact idiom is `cope with` (no `up`), and `abstain / refrain` always pair with `from`.",
        },
        {
          wrong: "The book comprises ==of== ten chapters and she is married ==with== a doctor.",
          right: "The book comprises ten chapters and she is married ==to== a doctor.",
          why: "Active `comprise` takes NO `of` (`consist of` takes `of`). `Married` takes `to` (never `with`).",
        },
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples covering deadline vs duration, confusable pairs, and fixed prepositions.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "`At`, `On`, `In` Time Triad",
          level: "Easy",
          q: "Fill all three: 'The seminar begins ____ 9:30 am ____ Friday ____ October.'",
          steps: [
            "Step 1: `9:30 am` = exact clock point -> `at`.",
            "Step 2: `Friday` = single day -> `on`.",
            "Step 3: `October` = month -> `in`.",
          ],
          ans: "at  /  on  /  in",
        },
        {
          title: "`By` vs `Until` Distinction",
          level: "Easy",
          q: "Fill both blanks: 'Please stay in the lobby ____ 4 pm, and submit the receipt ____ 4 pm.'",
          steps: [
            "Step 1: `stay` is a continuous action lasting up to a point -> `until`.",
            "Step 2: `submit` is a one-time deadline completed at or before 4 pm -> `by`.",
          ],
          ans: "until  /  by",
        },
        {
          title: "`Beside` vs `Besides`",
          level: "Medium",
          q: "Fill both blanks: '____ playing guitar, Maya sat ____ her sister during the show.'",
          steps: [
            "Step 1: First blank means 'in addition to' -> `Besides` (with `-s`).",
            "Step 2: Second blank means 'next to / by the side of' -> `beside` (no `-s`).",
          ],
          ans: "Besides  /  beside",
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
          title: "`Across` vs `Through`",
          level: "Medium",
          q: "Fill both blanks: 'The cyclist rode ____ the bridge and then ____ the dark tunnel.'",
          steps: [
            "Step 1: A bridge is a flat open surface (side to side) -> `across`.",
            "Step 2: A tunnel is an enclosed 3D space (in one end, out the other) -> `through`.",
          ],
          ans: "across  /  through",
        },
        {
          title: "Multiple Meaning Verb: `Agree`",
          level: "Hard",
          q: "Fill all three: 'I agree ____ you, agree ____ your proposal, and we agree ____ the final budget.'",
          steps: [
            "Step 1: Agreeing with a PERSON -> `agree with you`.",
            "Step 2: Agreeing to a PLAN/PROPOSAL/OFFER -> `agree to your proposal`.",
            "Step 3: Agreeing about a SUBJECT/MATTER -> `agree on the final budget`.",
          ],
          ans: "with  /  to  /  on",
        },
        {
          title: "Zero-Preposition + Gerund Trap",
          level: "Hard",
          q: "Fix: 'After investigating ==into== the delay, the team insisted ==to revise== the schedule.'",
          steps: [
            "Step 1: `Investigate` is transitive (`examine closely`) -> drop `into` -> `investigating the delay`.",
            "Step 2: `Insist` takes fixed preposition `on` + gerund (`V-ing`), NOT `to + V1` -> `insisted on revising`.",
          ],
          ans: "After investigating the delay, the team insisted on revising the schedule.",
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
      subtitle: "Instant memory hooks for time/place prepositions and the highest-frequency fixed pairs.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Pyramid trick (Time/Place):** Smallest exact point = **AT**; flat surface or day = **ON**; wide box, month, year, or city = **IN**.",
        "**Next / Last / This / Every:** Drop the preposition! Say **see you next Friday** and **met last week** (no *on/in*).",
        "**V-ing after prepositions:** After *at, on, in, of, from, by, with, without* (plus *look forward to* and *used to*), use **V-ing**.",
        "**Latin -ior = to:** Words like *senior, junior, superior, inferior, prior* take **to**, never *than*.",
        "**Built-in preposition check:** *discuss* = talk about, *despite* = in spite of, *await* = wait for — delete the extra word!",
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
        "**Writing cope up with:** There is NO *up*; always write **cope with**.",
        "**Writing good in for skills:** Use **good at** / **bad at** (e.g., *She is good at coding*).",
        "**Using in for motion:** Static = *in the pool*. Moving inward/upward = **into the pool** / **onto the stage**.",
        "**Saying in Monday morning:** Day overrides day-part! Always write **on Monday morning**.",
        "**Adding of after comprise/despite:** Write **comprises five parts** and **despite the rain** (only *consist of* and *in spite of* take *of*).",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Wrong Phrase", "Correct Phrase", "Why It Matters"],
      rows: [
        ["angry on him / angry with the delay", "angry with him / angry at the delay", "Person -> `with`; thing/behavior -> `at`."],
        ["died from cancer / died of overwork", "died of cancer / died from overwork", "Disease -> `of`; external cause/wound -> `from`."],
        ["good in mathematics", "good at mathematics", "Skills/subjects pair with `good at` / `bad at`."],
        ["comply to the rules", "comply with the rules", "`Comply` takes `with` (`abide` takes `by`)."],
        ["look forward to hear from you", "look forward to hearing from you", "`To` here is a preposition -> takes `V-ing`."],
        ["between all five friends", "among all five friends", "3+ collective group uses `among` (`between` for 2)."],
      ],
      colWidths: [34, 34, 32],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Fill the blank: 'The train departs from Platform 4 ____ 6:15 pm sharp.'",
      options: ["at", "on", "in", "by"],
      ans: "A",
      sol: "Exact clock times (`6:15 pm`) always take `at`. (`By` would imply any time up to 6:15 pm, contradicting `sharp`.)",
    },
    {
      level: "Easy",
      q: "Fill the blank: 'All employees must attend the safety drill ____ Tuesday morning.'",
      options: ["on", "in", "at", "during"],
      ans: "A",
      sol: "Whenever a day name (`Tuesday`) is attached to a part of day (`morning`), the day rule wins -> use `on` (`on Tuesday morning`).",
    },
    {
      level: "Easy",
      q: "Fill the blank: 'She is very good ____ solving complex logic puzzles quickly.'",
      options: ["in", "with", "at", "on"],
      ans: "C",
      sol: "Ability or skill in an activity takes the fixed preposition `good at` (followed by a noun or `V-ing` gerund).",
    },
    {
      level: "Easy",
      q: "Fill the blank: 'The cat leaped ____ the open window and landed softly on the rug.'",
      options: ["in", "at", "on", "into"],
      ans: "D",
      sol: "Leaping shows movement from outside to inside. Motion inward requires `into` (whereas `in` shows static location).",
    },
    {
      level: "Easy",
      q: "Fill the blank: 'The library is situated right ____ the chemistry block and the auditorium.'",
      options: ["among", "along", "within", "between"],
      ans: "D",
      sol: "Two specific landmarks (`the chemistry block` and `the auditorium`) take `between`.",
    },
    {
      level: "Easy",
      q: "Fill the blank: 'Rohan walked ____ the dark tunnel for nearly ten minutes before seeing daylight.'",
      options: ["through", "across", "onto", "along"],
      ans: "A",
      sol: "A tunnel is an enclosed three-dimensional space entered at one end and exited at the other -> use `through`.",
    },
    {
      level: "Easy",
      q: "Fill the blank: 'You must return these library books ____ Friday evening at the latest.'",
      options: ["since", "for", "until", "by"],
      ans: "D",
      sol: "`At the latest` confirms a deadline (at or before Friday evening). Deadlines take `by` (whereas `until` is for continuous actions).",
    },
    {
      level: "Medium",
      q: "Fill the blank: 'Doctors strongly advised him to abstain ____ spicy food during recovery.'",
      options: ["of", "from", "with", "against"],
      ans: "B",
      sol: "Both `abstain` and `refrain` take the fixed preposition `from`.",
    },
    {
      level: "Medium",
      q: "Fill the blank: 'All applicants must strictly comply ____ the revised dress code.'",
      options: ["to", "by", "with", "on"],
      ans: "C",
      sol: "`Comply` takes `with` (note the contrast: `abide` takes `by` and `adhere` takes `to`).",
    },
    {
      level: "Medium",
      q: "Fill the blank: 'Arjun insisted ____ paying the entire dinner bill himself.'",
      options: ["on", "for", "to", "about"],
      ans: "A",
      sol: "`Insist` takes the fixed preposition `on` followed by a noun or gerund (`insisted on paying`).",
    },
    {
      level: "Medium",
      q: "Fill both blanks: 'Meera is married ____ a pilot, and her brother is senior ____ me by two years.'",
      options: ["with, than", "to, than", "with, to", "to, to"],
      ans: "D",
      sol: "`Married` takes `to` (never `with`), and Latin `-ior` adjective `senior` takes `to` (never `than`).",
    },
    {
      level: "Medium",
      q: "Choose the sentence that correctly uses `beside` and `besides`.",
      options: [
        "Beside English, she speaks Marathi and sat besides her friend.",
        "Besides English, she speaks Marathi and sat beside her friend.",
        "Besides English, she speaks Marathi and sat besides her friend.",
        "Beside English, she speaks Marathi and sat beside her friend.",
      ],
      ans: "B",
      sol: "`Besides` (with `-s`) means `in addition to` (Besides English). `Beside` (without `-s`) means `next to` (sat beside her friend).",
    },
    {
      level: "Medium",
      q: "Fill both blanks: 'The manager was angry ____ the clerk ____ arriving late again.'",
      options: ["at, about", "on, for", "with, for", "with, at"],
      ans: "C",
      sol: "You are `angry with` a person (`the clerk`) and `angry for/about` a reason (here `arriving late` pairs cleanly with `for` — `angry with someone for doing something`).",
    },
    {
      level: "Medium",
      q: "Choose the grammatically correct sentence using the verb 'discuss'.",
      options: [
        "We discussed about the quarterly plan for two hours.",
        "We discussed on the quarterly plan for two hours.",
        "We discussed the quarterly plan for two hours.",
        "We discussed regarding the quarterly plan for two hours.",
      ],
      ans: "C",
      sol: "`Discuss` is a transitive verb meaning `talk about`. Adding `about`, `on`, or `regarding` directly after `discuss` is redundant.",
    },
    {
      level: "Hard",
      q: "Choose the sentence with NO preposition error.",
      options: [
        "Despite of the sudden storm, the flight reached at the airport safely.",
        "Despite the sudden storm, the flight reached the airport safely.",
        "In spite the sudden storm, the flight reached to the airport safely.",
        "Despite of the sudden storm, the flight reached to the airport safely.",
      ],
      ans: "B",
      sol: "`Despite` takes NO `of` (`in spite OF` takes `of`), and `reach` is a zero-preposition verb (no `at` or `to`). Only option B is error-free.",
    },
    {
      level: "Hard",
      q: "Fill the blank: 'We look forward to ____ your feedback on the draft proposal soon.'",
      options: ["receive", "received", "receiving", "have receive"],
      ans: "C",
      sol: "In the fixed expression `look forward to`, `to` is a preposition (NOT an infinitive marker). Therefore, it must be followed by a noun or gerund (`V-ing`) -> `receiving`.",
    },
    {
      level: "Hard",
      q: "Select the sentence with NO error involving zero-preposition verbs.",
      options: [
        "This textbook comprises of twelve units and resembles to my old guide.",
        "This textbook comprises twelve units and resembles my old guide.",
        "This textbook comprises of twelve units and resembles my old guide.",
        "This textbook comprises twelve units and resembles with my old guide.",
      ],
      ans: "B",
      sol: "In active voice, both `comprise` (no `of`) and `resemble` (no `to/with`) take direct objects with zero preposition.",
    },
    {
      level: "Hard",
      q: "Fill both blanks: 'Sadly, the veteran athlete died ____ pneumonia after suffering ____ exhaustion.'",
      options: ["from, of", "by, from", "of, with", "of, from"],
      ans: "D",
      sol: "Death directly caused by a disease (`pneumonia`) takes `died of`; suffering caused by a condition/external strain (`exhaustion`) takes `suffering from`.",
    },
    {
      level: "Hard",
      q: "Select the sentence that uses `under / below` and `cope` accurately.",
      options: [
        "He struggled to cope with the workload while temperatures stayed below zero.",
        "He struggled to cope up with the workload while temperatures stayed below zero.",
        "He struggled to cope with the workload while temperatures stayed under zero.",
        "He struggled to cope up with the workload while temperatures stayed under zero.",
      ],
      ans: "A",
      sol: "The exact idiom is `cope with` (no `up`). On a vertical scale like temperature (`zero degrees`), use `below` (`below zero`, `below sea level`).",
    },
    {
      level: "Hard",
      q: "Which sentence correctly handles `enter` and `agree`?",
      options: [
        "They entered into the courtroom after agreeing with the new terms.",
        "They entered the courtroom after agreeing on the new terms.",
        "They entered into the courtroom after agreeing on the new terms.",
        "They entered the courtroom after agreeing with the new terms.",
      ],
      ans: "B",
      sol: "Physical movement into a room takes zero preposition (`entered the courtroom`; `enter into` is only for abstract agreements). Agreeing about terms/points takes `agree on` (or `to`), NOT `agree with` (used for people).",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Group", "Must-Know Rule", "Example Pairs"],
      rows: [
        ["Time / Place", "AT (point) -> ON (day/surface) -> IN (month/city/box)", "at 5 pm | on Monday morning | in August"],
        ["Deadlines & Motion", "by = deadline; until = stay; into = inward; through = 3D", "submit by Friday | stay until Friday | through forest"],
        ["Fixed `to` Pairs", "`-ior`, `prefer`, `married`, `look forward to + V-ing`", "senior to | prefer tea to coffee | married to"],
        ["Fixed Others", "good at, insist on, abstain from, comply with, cope with", "accused of | died of (disease) | angry with (person)"],
        ["Zero Preposition", "No extra prep in active voice after transitive verbs", "discuss, enter (room), reach, resemble, comprise, despite"],
        ["Confusables", "between (2) vs among (3+); beside (next) vs besides (+)", "above/below (level) vs over/under (vertical/covering)"],
      ],
      colWidths: [18, 42, 40],
    },
  ],
};

// ===========================================================================
// MODULE 05: VA_05_Subject_Verb_Agreement.pdf (20 MCQs)
// ===========================================================================

const VA_05 = {
  filename: "VA_05_Subject_Verb_Agreement.pdf",
  moduleTag: "MODULE 05",
  folderLabel: "5. Subj-Verb Agr.",
  title: "Subject-Verb Agreement",
  subtitle: "Match every verb to its TRUE subject by stripping distractors, applying the proximity rule, and mastering collective nouns.",
  keyOutcomes: [
    "Apply the golden rule reliably: singular subject -> singular verb (`-s/is/has/was`); plural -> plural verb.",
    "Ignore prepositional and additive phrases (`along with`, `as well as`, `together with`) to find the real subject.",
    "Apply the proximity rule for `either...or / neither...nor / not only...but also` and distinguish `a number of` vs `the number of`.",
    "Handle indefinite pronouns, collective nouns, single-unit amounts, inverted `There is/are`, and `one of those who` clauses.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Find the TRUE owner of the action (ignore the fluff between subject and verb) and make number match.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "The **Golden Rule** of Subject-Verb Agreement is simple: a **singular subject takes a singular verb**, and a **plural subject takes a plural verb**. Watch the ==S-flip trap== that trips beginners: **nouns add `-s` to become PLURAL** (`dog -> dogs`), whereas **present-tense verbs add `-s` to become SINGULAR** (`runs` = singular, `run` = plural)!",
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Subject Type", "Noun Clue", "Matching Singular Verb", "Matching Plural Verb"],
      rows: [
        ["Singular (He/She/It/Book)", "Usually NO `-s` (`book`)", "V1+s (`reads`), is, was, has, does", "—"],
        ["Plural (They/We/Books)", "Usually ends in `-s` (`books`)", "—", "Base V1 (`read`), are, were, have, do"],
        ["First / Second Person (`I / you`)", "Special rule!", "I: `am, was, have, do, read`", "you: `are, were, have, do, read`"],
      ],
      colWidths: [25, 22, 27, 26],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Four core equations that solve over 80% of Subject-Verb Agreement questions.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Ignore Additive / Prepositional Phrases",
          formula: "S1 + (along with / as well as / together with / accompanied by / besides) + S2  ->  Verb matches S1",
          why: "Everything inside the side-phrase only adds extra information; `S1` remains the sole grammatical subject (`The captain, along with the players, IS arriving`).",
        },
        {
          name: "Proximity Rule (Correlative Conjunctions)",
          formula: "(Either...or / Neither...nor / Not only...but also) S1 ... S2  ->  Verb matches CLOSEST subject (S2)",
          why: "When `or/nor` links two subjects, the verb agrees with whichever subject sits directly beside it (`Neither the coach nor the players ARE ready`).",
        },
        {
          name: "A Number Of vs The Number Of",
          formula: "A number of + plural noun -> PLURAL verb  |  The number of + plural noun -> SINGULAR verb",
          why: "`A number of` means `many` (plural students). `The number of` literally refers to one single count/figure (`The number IS 42`).",
        },
        {
          name: "Amounts / Distances / Time as One Unit",
          formula: "Single quantity of money, distance, time, or weight  ->  SINGULAR verb",
          why: "`Ten kilometers` is viewed as one single stretch to walk (`Ten kilometers IS far`); `Five hundred rupees IS enough`.",
        },
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Indefinite Pronouns Quick Sort",
      red: true,
    },
    {
      type: "table",
      fullWidth: false,
      fontSize: 6.85,
      headers: ["ALWAYS Singular", "ALWAYS Plural", "Depends on Noun After `of`"],
      rows: [
        ["each, every", "both", "some of ..."],
        ["either, neither", "few", "all of ..."],
        ["everyone, everybody", "many", "most of ..."],
        ["someone, somebody", "several", "half of ... / 50% of ..."],
        ["anyone, anybody", "others", "plenty of ... / a lot of ..."],
        ["no one, nobody, nothing", "—", "none of ... (context/noun)"],
        ["one of + plural noun", "—", "`Some of the water IS`; `Some of the books ARE`"],
      ],
      colWidths: [34, 22, 44],
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Inverted Sentences (`There / Here` Opener)",
      text: "`There` and `here` are NEVER the subject! Look **after the verb**: `There IS a pile of papers on the desk` (subject = `pile`, singular) vs `There ARE three papers on the desk` (subject = `papers`, plural).",
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Collective nouns, tricky plural-looking words, `and` rules, and `one of those who` relative clauses.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Special Noun & Clause Agreement Rules",
      red: true,
    },
    {
      type: "bullets",
      items: [
        "**Collective nouns (`team, jury, committee, family, crowd, audience, staff`):** Acting as ==ONE united body== -> singular verb (`The jury has reached its verdict`). Acting as ==divided individuals== -> plural verb (`The jury are divided in their opinions`).",
        "**Plural-form SINGULAR nouns:** `news, mathematics, physics, economics, politics, measles, mumps, billiards, ethics` take **singular** verbs (`Physics is fascinating`). *(Exception: `His economics [= financial figures] are weak`.)*",
        "**Pair / Tool nouns:** `scissors, trousers, spectacles, jeans, pliers, tongs` are **plural** (`These scissors are sharp`) — UNLESS preceded by `a pair of` (`A pair of scissors IS on the shelf`).",
        "**Compound `and` rule:** Two nouns joined by `and` take a **plural** verb, EXCEPT single combined ideas (`Bread and butter is my breakfast`; `Slow and steady wins the race`) or one person (`The author and editor is here`).",
        "**`More than one` & `Many a`:** Both take a **singular noun + singular verb** (`More than one student was absent`; `Many a worker has left`).",
        "**Relative clause trap:** `She is one of the players who PLAY hard` (`who` = `players`, plural!). Add `the only`: `She is the only one of the players who PLAYS hard` (`who` = `the only one`, singular!).",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "heading",
      text: "Agreement Error Comparison Cards",
      red: true,
    },
    {
      type: "grammar",
      items: [
        {
          wrong: "The bouquet of red roses ==were== kept on the table.",
          right: "The bouquet of red roses ==was== kept on the table.",
          why: "`Of red roses` is a prepositional phrase. The true subject is singular `bouquet` -> `was`.",
        },
        {
          wrong: "The director, as well as the actors, ==are== attending.",
          right: "The director, as well as the actors, ==is== attending.",
          why: "`As well as` does NOT add subjects like `and`. Agree with the FIRST subject (`director` -> `is`).",
        },
        {
          wrong: "Neither the manager nor the interns ==was== informed.",
          right: "Neither the manager nor the interns ==were== informed.",
          why: "Proximity rule: the subject closest to the verb is plural `interns` -> `were`.",
        },
        {
          wrong: "Each of the five candidates ==have== submitted a CV.",
          right: "Each of the five candidates ==has== submitted a CV.",
          why: "`Each` is always singular! Ignore `of the five candidates` -> `has`.",
        },
        {
          wrong: "A number of errors ==was== spotted; the number of pages ==are== ten.",
          right: "A number of errors ==were== spotted; the number of pages ==is== ten.",
          why: "`A number of` = many (plural `were`). `The number of` = one single count (singular `is`).",
        },
        {
          wrong: "Five hundred rupees ==are== too much for this tiny cup.",
          right: "Five hundred rupees ==is== too much for this tiny cup.",
          why: "A sum of money treated as ONE single price/amount takes a singular verb (`is`).",
        },
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples isolating the true subject inside complex exam-style sentences.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Bracket Out the Prepositional Phrase",
          level: "Easy",
          q: "Choose: 'The quality of these apples (is / are) noticeably better today.'",
          steps: [
            "Step 1: Put brackets around the prepositional phrase: `The quality [of these apples]`.",
            "Step 2: True subject = `quality` (singular uncountable noun).",
            "Step 3: Match with singular verb `is`.",
          ],
          ans: "is",
        },
        {
          title: "Indefinite Pronoun `Everyone`",
          level: "Easy",
          q: "Choose: 'Everyone in the two workshops (has / have) completed the lab sheet.'",
          steps: [
            "Step 1: Ignore `[in the two workshops]`.",
            "Step 2: Subject = `Everyone` -> ALWAYS singular.",
            "Step 3: Pick singular verb `has`.",
          ],
          ans: "has",
        },
        {
          title: "Proximity Rule Order Check",
          level: "Medium",
          q: "Choose: 'Either the students or the teacher (is / are) locking the lab.'",
          steps: [
            "Step 1: `Either ... or` invokes the proximity rule -> check the subject closest to the verb.",
            "Step 2: Closest subject = `the teacher` (singular).",
            "Step 3: Use singular verb `is` (note: flipping the two nouns would change it to `are`!).",
          ],
          ans: "is",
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
          title: "Collective Noun: United vs Divided",
          level: "Medium",
          q: "Choose: (1) 'The committee (has / have) issued its report.' (2) 'The committee (is / are) arguing among themselves.'",
          steps: [
            "Step 1: Sentence (1) has clue `its report` -> ONE united body -> singular `has`.",
            "Step 2: Sentence (2) has clue `among themselves` -> divided individuals -> plural `are`.",
          ],
          ans: "(1) has  |  (2) are",
        },
        {
          title: "`One of Those Who` vs `The Only One`",
          level: "Hard",
          q: "Choose: 'Meera is the only one of the finalists who (has / have) won twice.'",
          steps: [
            "Step 1: Spot the marker `the only one` right before `of the finalists`.",
            "Step 2: The relative pronoun `who` points back to `the only one` (singular), NOT `finalists`!",
            "Step 3: Choose singular verb `has`.",
          ],
          ans: "has",
        },
        {
          title: "Inverted Sentence + `A Pair Of`",
          level: "Hard",
          q: "Choose: 'On the workbench (lie / lies) a pair of iron pliers and three loose bolts.'",
          steps: [
            "Step 1: Sentence starts with a place phrase (`On the workbench`) -> inverted word order!",
            "Step 2: Look AFTER the verb -> compound subject joined by `and`: `[a pair of iron pliers]` + `[three loose bolts]`.",
            "Step 3: Two items joined by `and` = plural subject -> base verb `lie` (no `-s`!).",
          ],
          ans: "lie",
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
      subtitle: "The bracket trick that cuts through long sentences and the exact agreement traps to watch out for.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: false,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Cross out `of / with / along with` phrases:** Mentally delete `[of ...]`, `[along with ...]`, `[as well as ...]`, and `[in addition to ...]`. Whatever remains is the TRUE subject!",
        "**One-vs-Many `Number` hook:** `A` = **A**lot (plural verb); `The` = **T**otal figure (singular verb).",
        "**Cover the left half on `or/nor`:** In `Either A or B ___`, cover `Either A or` with your finger; match the verb straight to `B`.",
        "**Look for `its` vs `their` on collective nouns:** Pronoun clue inside the sentence tells you immediately whether the group is acting as one (`its` -> singular) or separately (`their` -> plural).",
        "**Flip `There/Here` sentences:** Turn `There is/are X` into `X is/are there` — the subject jumps straight to the front!",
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
        "**Matching the verb to the nearest noun blindly:** Only do that for `or / nor`. For `of` phrases and `as well as`, ALWAYS match the FIRST noun!",
        "**Forgetting the `-s` flip:** `The books runs` and `The book run` are wrong — verbs add `-s` for SINGULAR subjects.",
        "**Treating `every / each` as plural:** `Each boy and girl HAS` (singular even with `and`!).",
        "**Pluralizing `a pair of scissors`:** `Scissors ARE`, but `A pair of scissors IS`.",
        "**Missing `the only` before `one of those who`:** `one of the boys who RUN` (plural) vs `the only one of the boys who RUNS` (singular).",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Subject Pattern", "Verb Number", "Instant Proof Example"],
      rows: [
        ["S1 + along with / as well as + S2", "Matches S1 (first)", "The coach, along with the players, is here."],
        ["Either S1 or S2 / Neither S1 nor S2", "Matches S2 (closest)", "Neither the keys nor the wallet was found."],
        ["Each / Every / Everyone / One of + plural", "Always SINGULAR", "Each of the three laptops works smoothly."],
        ["A number of vs The number of + plural", "Plural vs Singular", "A number of fans wait. The number is 500."],
        ["Quantity (time / money / distance) as 1 unit", "SINGULAR", "Three hours is long enough for this exam."],
        ["`the only one of ... who` vs `one of ... who`", "Singular vs Plural", "only one who wins | one of those who win"],
      ],
      colWidths: [34, 22, 44],
    },
  ],
  practiceNoteTitle: "Quick 3-Step Routine Before Choosing Any Verb",
  practiceNote: "Step 1: Mentally bracket out distractor phrases (`of ...`, `along with ...`, `as well as ...`, `in addition to ...`). Step 2: Watch for special triggers (`either...or`, `each/every`, `a number of` vs `the number of`, collective `its/their`, `one of those who` vs `the only one`). Step 3: Apply the **-s flip** — singular present-tense verbs end in `-s` (`is, was, has, runs`), plural verbs do not.",
  practiceQuestions: [
    {
      level: "Easy",
      q: "Choose the correct verb: 'A crate of fresh mangoes ____ delivered to our shop every morning.'",
      options: ["are", "is", "were", "have"],
      ans: "B",
      sol: "Bracket out the prepositional phrase `[of fresh mangoes]`. The true subject is singular `A crate`, so use singular verb `is`.",
    },
    {
      level: "Easy",
      q: "Choose the correct verb: 'Everyone in the seminar halls ____ expected to switch off phones.'",
      options: ["is", "are", "were", "have"],
      ans: "A",
      sol: "`Everyone` is an indefinite pronoun that is ALWAYS singular, regardless of `[in the seminar halls]`. Pair it with `is`.",
    },
    {
      level: "Easy",
      q: "Choose the correct verb: 'The latest news from the coastal stations ____ quite reassuring.'",
      options: ["are", "were", "have been", "is"],
      ans: "D",
      sol: "`News` ends in `-s` yet is an uncountable singular noun. It always takes a singular verb -> `is`.",
    },
    {
      level: "Easy",
      q: "Choose the correct verb: 'There ____ several unused notebooks stacked on the top shelf.'",
      options: ["is", "are", "was", "has"],
      ans: "B",
      sol: "`There` is never the subject. Look after the verb: `several unused notebooks` is plural, so use `are`.",
    },
    {
      level: "Easy",
      q: "Choose the correct verb: 'Both of the final candidates ____ strong communication skills.'",
      options: ["has", "is having", "have", "was having"],
      ans: "C",
      sol: "`Both` is ALWAYS a plural indefinite pronoun. Match it with plural verb `have`.",
    },
    {
      level: "Easy",
      q: "Choose the correct verb: 'Economics ____ my sister's favorite subject during college.'",
      options: ["was", "were", "are", "have been"],
      ans: "A",
      sol: "Academic subject names ending in `-s` (`economics`, `physics`, `mathematics`) are treated as singular -> `was`.",
    },
    {
      level: "Easy",
      q: "Choose the correct verb: 'Neither the desk nor the chairs ____ painted yet.'",
      options: ["has been", "is", "was", "have been"],
      ans: "D",
      sol: "With `neither ... nor`, the proximity rule applies: the subject closest to the verb is plural `the chairs`, so use `have been`.",
    },
    {
      level: "Medium",
      q: "Choose the correct verb: 'The captain, along with his eleven teammates, ____ entering the stadium.'",
      options: ["are", "were", "is", "have"],
      ans: "C",
      sol: "Additive phrase `along with his eleven teammates` does NOT form a plural compound subject. Match the verb to the first subject `The captain` (singular) -> `is`.",
    },
    {
      level: "Medium",
      q: "Choose the correct pair: 'A number of bugs ____ fixed yesterday, so the number of open tickets ____ small.'",
      options: ["was, are", "were, is", "was, is", "were, are"],
      ans: "B",
      sol: "`A number of` means `many` (plural `were`). `The number of` refers to ONE count/total (singular `is`).",
    },
    {
      level: "Medium",
      q: "Choose the correct verb: 'Ten kilometers ____ a comfortable cycling distance on a flat road.'",
      options: ["is", "are", "were", "have been"],
      ans: "A",
      sol: "A distance (`Ten kilometers`) viewed as a single stretch/unit takes a singular verb -> `is`.",
    },
    {
      level: "Medium",
      q: "Choose the correct verb: 'Not only the speakers but also the host ____ nervous before the live broadcast.'",
      options: ["are", "were", "have been", "was"],
      ans: "D",
      sol: "`Not only ... but also` follows the proximity rule. The subject closest to the verb is singular `the host`, so choose `was`.",
    },
    {
      level: "Medium",
      q: "Choose the correct verb: 'A pair of silver spectacles ____ lying beside the leather diary.'",
      options: ["were", "are", "is", "have"],
      ans: "C",
      sol: "Alone, `spectacles` is plural. However, here the subject is singular `A pair` (`[of silver spectacles]` is a prepositional phrase) -> singular `is`.",
    },
    {
      level: "Medium",
      q: "Choose the correct verb: 'Each boy and each girl in the choir ____ given a printed lyric sheet.'",
      options: ["were", "was", "are", "have been"],
      ans: "B",
      sol: "`Each` or `every` repeated before singular nouns linked by `and` keeps the subject strictly singular -> `was`.",
    },
    {
      level: "Medium",
      q: "Choose the correct verb: 'Bread and butter ____ still his simplest breakfast before work.'",
      options: ["are", "were", "have been", "is"],
      ans: "D",
      sol: "`Bread and butter` represents ONE single combined dish/breakfast idea here, so it takes a singular verb -> `is`.",
    },
    {
      level: "Hard",
      q: "Choose the correct verb: 'The jury ____ divided in their opinions and ____ requested extra time.'",
      options: ["are, have", "is, has", "is, have", "are, has"],
      ans: "A",
      sol: "Clue words `divided` and `their opinions` show the collective noun `jury` acting as separate disagreeing individuals -> plural verbs `are` and `have`.",
    },
    {
      level: "Hard",
      q: "Choose the correct verb: 'Riya is one of those rare engineers who always ____ edge cases before coding.'",
      options: ["tests", "is testing", "test", "has tested"],
      ans: "C",
      sol: "Without `the only`, the relative pronoun `who` refers to plural `those rare engineers`, NOT singular `one`. Therefore it takes plural base verb `test`.",
    },
    {
      level: "Hard",
      q: "Choose the correct verb: 'Vikram is the only one of the applicants who ____ fluent in three languages.'",
      options: ["are", "is", "were", "have been"],
      ans: "B",
      sol: "Because `the only` restricts the antecedent to `the only one`, `who` is singular and requires singular verb `is`.",
    },
    {
      level: "Hard",
      q: "Choose the correct verb: 'Many a hopeful candidate ____ waited outside the office since early dawn.'",
      options: ["have", "are", "were", "has"],
      ans: "D",
      sol: "The idiomatic structure `Many a + singular noun` means `many candidates one by one` and grammatically requires a SINGULAR verb -> `has`.",
    },
    {
      level: "Hard",
      q: "Choose the correct sentence regarding compound `and` subjects and articles.",
      options: [
        "The novelist and poet have arrived to inaugurate the book fair.",
        "The novelist and the poet has arrived to inaugurate the book fair.",
        "The novelist and poet has arrived to inaugurate the book fair.",
        "More than one visitor were seen photographing the mural.",
      ],
      ans: "C",
      sol: "One article before `novelist and poet` indicates ONE person holding both roles -> singular `has` (C). A wrongly uses plural `have`; B has two articles (2 people) yet singular `has`; D misuses plural `were` after `More than one + singular noun`.",
    },
    {
      level: "Hard",
      q: "Choose the correct pair: 'Forty percent of the juice ____ gone, and forty percent of the bottles ____ cracked.'",
      options: ["is, are", "are, is", "is, is", "are, are"],
      ans: "A",
      sol: "With fractions/percentages (`percent of`, `half of`, `most of`), match the verb to the noun AFTER `of`: `juice` (uncountable/singular) -> `is`; `bottles` (plural countable) -> `are`.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Rule Family", "Golden Shortcut", "Watch Out For"],
      rows: [
        ["Basic S-Flip", "Noun + s = plural; Verb + s = singular", "`dogs run` vs `dog runs`"],
        ["Distractor Phrases", "`along with / as well as / of ...` -> match S1", "Ignore everything inside side-phrases"],
        ["Or / Nor Proximity", "`either..or / neither..nor / not only..but also` -> match S2", "Swapping S1 and S2 flips the verb!"],
        ["Indefinites", "`each/every/everyone/neither/either` = singular", "`both/few/many/several` = plural"],
        ["Numbers & Units", "`a number of` = plural; `the number of` = singular", "Money/time/distance as 1 unit = singular"],
        ["Who Clauses", "`one of those who` = plural; `the only one ... who` = singular", "`Many a + sing.` and `More than one + sing.` = singular"],
      ],
      colWidths: [18, 44, 38],
    },
  ],
};

const MODULES = [VA_01, VA_02, VA_03, VA_04, VA_05];
export default MODULES;

// ---------------------------------------------------------------------------
// Comprehensive Structural & Linguistic Answer-Key Verification
// ---------------------------------------------------------------------------

export function verify() {
  assert.equal(MODULES.length, 5, "Expected exactly 5 Verbal Ability modules");

  const expectedMeta = [
    ["VA_01_Parts_of_Speech.pdf", "MODULE 01", "1. Parts of Speech", "Parts of Speech"],
    ["VA_02_Tenses.pdf", "MODULE 02", "2. Tenses", "Tenses"],
    ["VA_03_Articles.pdf", "MODULE 03", "3. Articles", "Articles"],
    ["VA_04_Prepositions.pdf", "MODULE 04", "4. Prepositions", "Prepositions"],
    ["VA_05_Subject_Verb_Agreement.pdf", "MODULE 05", "5. Subj-Verb Agr.", "Subject-Verb Agreement"],
  ];

  const globalStems = new Set();
  const globalAns = { A: 0, B: 0, C: 0, D: 0 };

  MODULES.forEach((pdf, i) => {
    const [fn, tag, folder, title] = expectedMeta[i];
    assert.equal(pdf.filename, fn);
    assert.equal(pdf.moduleTag, tag);
    assert.equal(pdf.folderLabel, folder);
    assert.equal(pdf.title, title);
    assert.ok(pdf.folderLabel.length <= 22, `${fn}: folderLabel > 22 chars`);
    assert.equal(pdf.practiceQuestions.length, 20, `${fn}: expected exactly 20 MCQs`);
    assert.ok(pdf.blocks.some((b) => b.type === "grammar"), `${fn}: missing grammar block`);

    // Verify pageBreak -> shortcuts banner -> callout(false) -> colBreak -> callout(false, redBorder) -> table(true)
    const scIdx = pdf.blocks.findIndex((b) => b.type === "banner" && b.id === "shortcuts");
    assert.ok(scIdx > 0, `${fn}: missing shortcuts banner`);
    assert.equal(pdf.blocks[scIdx - 1].type, "pageBreak", `${fn}: expected pageBreak before shortcuts banner`);
    assert.equal(pdf.blocks[scIdx + 1].type, "callout", `${fn}: expected Shortcuts callout`);
    assert.equal(pdf.blocks[scIdx + 1].fullWidth, false, `${fn}: Shortcuts callout must be fullWidth: false`);
    assert.equal(pdf.blocks[scIdx + 2].type, "colBreak", `${fn}: expected colBreak between callouts`);
    assert.equal(pdf.blocks[scIdx + 3].type, "callout", `${fn}: expected Common Mistakes callout`);
    assert.equal(pdf.blocks[scIdx + 3].fullWidth, false, `${fn}: Common Mistakes callout must be fullWidth: false`);
    assert.equal(pdf.blocks[scIdx + 3].redBorder, true, `${fn}: Common Mistakes callout must have redBorder: true`);
    assert.equal(pdf.blocks[scIdx + 4].type, "table", `${fn}: expected quick-trigger table underneath`);
    assert.equal(pdf.blocks[scIdx + 4].fullWidth, true, `${fn}: quick-trigger table must be fullWidth: true`);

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

  // Verify special required diagrams
  assert.ok(VA_02.blocks.some((b) => b.type === "diagram" && b.kind === "numberLine"), "VA_02 must include numberLine diagram");
  assert.ok(VA_04.blocks.some((b) => b.type === "diagram" && b.kind === "flow"), "VA_04 must include flow diagram");

  // Overall 100-MCQ balance check
  assert.equal(globalStems.size, 100, "Expected 100 unique MCQ stems across 5 PDFs");
  for (const k of ["A", "B", "C", "D"]) {
    assert.equal(globalAns[k], 25, `Expected 25 '${k}' answers overall, got ${globalAns[k]}`);
  }

  // Exact per-question answer-key checks: VA_01 (20 MCQs)
  checkMcqOption(VA_01, 1, "Adjective");
  checkMcqOption(VA_01, 2, "Adverb");
  checkMcqOption(VA_01, 3, "Luggage");
  checkMcqOption(VA_01, 4, "their");
  checkMcqOption(VA_01, 5, "Interjection");
  checkMcqOption(VA_01, 6, "well");
  checkMcqOption(VA_01, 7, "Conjunction");
  checkMcqOption(VA_01, 8, "Noun");
  checkMcqOption(VA_01, 9, "The teacher gave me much useful advice before the interview.");
  checkMcqOption(VA_01, 10, "me");
  checkMcqOption(VA_01, 11, "damp");
  checkMcqOption(VA_01, 12, "The old radio is so faint that I can hardly hear the news.");
  checkMcqOption(VA_01, 13, "fewer");
  checkMcqOption(VA_01, 14, "Preposition");
  checkMcqOption(VA_01, 15, "(1) Conjunction, (2) Preposition");
  checkMcqOption(VA_01, 16, "The elderly greeted the guests in a friendly manner.");
  checkMcqOption(VA_01, 17, "Verb");
  checkMcqOption(VA_01, 18, "Between him and me, the second proposal looks far more practical.");
  checkMcqOption(VA_01, 19, "The newly purchased equipment looks sturdy and reliable.");
  checkMcqOption(VA_01, 20, "First: Adjective, Second: Adverb");

  // Exact per-question answer-key checks: VA_02 (20 MCQs)
  checkMcqOption(VA_02, 1, "bakes");
  checkMcqOption(VA_02, 2, "arrived");
  checkMcqOption(VA_02, 3, "for");
  checkMcqOption(VA_02, 4, "are floating");
  checkMcqOption(VA_02, 5, "will have cooked");
  checkMcqOption(VA_02, 6, "Did you finish the assignment?");
  checkMcqOption(VA_02, 7, "drinks");
  checkMcqOption(VA_02, 8, "had already burnt");
  checkMcqOption(VA_02, 9, "I understand every step of this proof now.");
  checkMcqOption(VA_02, 10, "has been working");
  checkMcqOption(VA_02, 11, "submit");
  checkMcqOption(VA_02, 12, "was taking");
  checkMcqOption(VA_02, 13, "have known");
  checkMcqOption(VA_02, 14, "lived");
  checkMcqOption(VA_02, 15, "would not have flown");
  checkMcqOption(VA_02, 16, "It is high time we renewed our annual membership.");
  checkMcqOption(VA_02, 17, "had, left");
  checkMcqOption(VA_02, 18, "The professor reminded us that light travels faster than sound.");
  checkMcqOption(VA_02, 19, "will have been working");
  checkMcqOption(VA_02, 20, "I am thinking of switching to a quieter workspace next month.");

  // Exact per-question answer-key checks: VA_03 (20 MCQs)
  checkMcqOption(VA_03, 1, "an");
  checkMcqOption(VA_03, 2, "a");
  checkMcqOption(VA_03, 3, "The");
  checkMcqOption(VA_03, 4, "a");
  checkMcqOption(VA_03, 5, "no article");
  checkMcqOption(VA_03, 6, "the");
  checkMcqOption(VA_03, 7, "an");
  checkMcqOption(VA_03, 8, "an, The");
  checkMcqOption(VA_03, 9, "the");
  checkMcqOption(VA_03, 10, "the, no article");
  checkMcqOption(VA_03, 11, "Japanese is spoken widely across Japan.");
  checkMcqOption(VA_03, 12, "no article");
  checkMcqOption(VA_03, 13, "The, the");
  checkMcqOption(VA_03, 14, "A European delegate handed me a useful brochure.");
  checkMcqOption(VA_03, 15, "The electrician went to the school to fix the wiring.");
  checkMcqOption(VA_03, 16, "Two different people signed the letter.");
  checkMcqOption(VA_03, 17, "The elderly deserve comfortable seating on buses.");
  checkMcqOption(VA_03, 18, "No article, the");
  checkMcqOption(VA_03, 19, "She had a headache and spoke in a quiet voice.");
  checkMcqOption(VA_03, 20, "an, an");

  // Exact per-question answer-key checks: VA_04 (20 MCQs)
  checkMcqOption(VA_04, 1, "at");
  checkMcqOption(VA_04, 2, "on");
  checkMcqOption(VA_04, 3, "at");
  checkMcqOption(VA_04, 4, "into");
  checkMcqOption(VA_04, 5, "between");
  checkMcqOption(VA_04, 6, "through");
  checkMcqOption(VA_04, 7, "by");
  checkMcqOption(VA_04, 8, "from");
  checkMcqOption(VA_04, 9, "with");
  checkMcqOption(VA_04, 10, "on");
  checkMcqOption(VA_04, 11, "to, to");
  checkMcqOption(VA_04, 12, "Besides English, she speaks Marathi and sat beside her friend.");
  checkMcqOption(VA_04, 13, "with, for");
  checkMcqOption(VA_04, 14, "We discussed the quarterly plan for two hours.");
  checkMcqOption(VA_04, 15, "Despite the sudden storm, the flight reached the airport safely.");
  checkMcqOption(VA_04, 16, "receiving");
  checkMcqOption(VA_04, 17, "This textbook comprises twelve units and resembles my old guide.");
  checkMcqOption(VA_04, 18, "of, from");
  checkMcqOption(VA_04, 19, "He struggled to cope with the workload while temperatures stayed below zero.");
  checkMcqOption(VA_04, 20, "They entered the courtroom after agreeing on the new terms.");

  // Exact per-question answer-key checks: VA_05 (20 MCQs)
  checkMcqOption(VA_05, 1, "is");
  checkMcqOption(VA_05, 2, "is");
  checkMcqOption(VA_05, 3, "is");
  checkMcqOption(VA_05, 4, "are");
  checkMcqOption(VA_05, 5, "have");
  checkMcqOption(VA_05, 6, "was");
  checkMcqOption(VA_05, 7, "have been");
  checkMcqOption(VA_05, 8, "is");
  checkMcqOption(VA_05, 9, "were, is");
  checkMcqOption(VA_05, 10, "is");
  checkMcqOption(VA_05, 11, "was");
  checkMcqOption(VA_05, 12, "is");
  checkMcqOption(VA_05, 13, "was");
  checkMcqOption(VA_05, 14, "is");
  checkMcqOption(VA_05, 15, "are, have");
  checkMcqOption(VA_05, 16, "test");
  checkMcqOption(VA_05, 17, "is");
  checkMcqOption(VA_05, 18, "has");
  checkMcqOption(VA_05, 19, "The novelist and poet has arrived to inaugurate the book fair.");
  checkMcqOption(VA_05, 20, "is, are");
}
