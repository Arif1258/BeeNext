export default [
  {
    section: "Verbal Ability and English Practice",
    order: 1,
    title: "Word Order",
    pdfFile: "TCS_NQT_Verbal_01_Word_Order.pdf",
    concepts: [
      {
        heading: "Canonical English Clause Structure (SVO + Modifiers)",
        points: [
          "Standard declarative word order follows Subject -> Verb -> Indirect/Direct Object -> Manner -> Place -> Time (MPT).",
          "Adjectives before a noun follow OSASCOMP order: Opinion -> Size -> Age -> Shape -> Color -> Origin -> Material -> Purpose.",
          "Frequency adverbs (always, often, never, rarely) go BEFORE main verbs but AFTER 'be' verbs and first auxiliary verbs.",
        ],
      },
      {
        heading: "Inversion Rules After Negative Adverbials",
        points: [
          "When a sentence starts with 'Seldom', 'Never', 'Hardly', 'Scarcely', 'Not only', or 'No sooner', invert Auxiliary + Subject before the main verb (e.g., 'Seldom have I seen...').",
        ],
      },
    ],
    formulas: [
      { title: "Adverb Order", formula: "Manner (how) -> Place (where) -> Time (when)   [at end of clause]" },
      { title: "Adjective Order", formula: "Opinion - Size - Age - Shape - Color - Origin - Material - Purpose" },
    ],
    examples: [
      {
        title: "Worked Example: Rearranging Split Parts (P/Q/R/S)",
        problem: "Arrange to form a grammatically sound sentence: (P) who worked tirelessly  (Q) the dedicated engineer  (R) solved the critical bug  (S) before the launch.",
        steps: [
          "Identify Subject NP: (Q) 'the dedicated engineer'.",
          "Attach relative modifier: (P) 'who worked tirelessly'.",
          "Main Verb + Object: (R) 'solved the critical bug' + Time: (S) 'before the launch'.",
        ],
        answer: "Q P R S",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Arrange (P/Q/R/S): (P) every morning  (Q) in the park  (R) jogs briskly  (S) my elder brother",
        answer: "S R Q P (My elder brother jogs briskly in the park every morning.)",
        explanation: [
          "Step 1: Subject (S) precedes Verb + Manner (R).",
          "Step 2: Place (Q) precedes Time (P) following Manner-Place-Time order.",
        ],
      },
      {
        number: 2,
        question: "Arrange (P/Q/R/S): (P) despite the heavy rain  (Q) reached the venue  (R) all delegates  (S) well before noon",
        answer: "P R Q S (Despite the heavy rain, all delegates reached the venue well before noon.)",
        explanation: [
          "Step 1: Concessive opener (P) sets context -> Subject (R) -> Verb + Place (Q) -> Time (S).",
        ],
      },
      {
        number: 3,
        question: "Arrange: (P) wooden  (Q) round  (R) an antique  (S) dining table -> Choose the grammatical noun phrase order.",
        answer: "R Q P S (an antique round wooden dining table)",
        explanation: [
          "Step 1: Follow OSASCOMP: Article/Age (an antique = R) -> Shape (round = Q) -> Material (wooden = P) -> Purpose + Noun (dining table = S).",
        ],
      },
      {
        number: 4,
        question: "Arrange: (P) had the train arrived  (Q) than passengers rushed  (R) no sooner  (S) onto the platform",
        answer: "R P Q S (No sooner had the train arrived than passengers rushed onto the platform.)",
        explanation: [
          "Step 1: Negative opener 'No sooner' (R) triggers auxiliary inversion 'had the train arrived' (P).",
          "Step 2: Paired conjunction 'than' introduces the second clause (Q -> S).",
        ],
      },
      {
        number: 5,
        question: "Arrange: (P) to check the output  (Q) forgot  (R) before submitting  (S) the hurried candidate",
        answer: "S Q P R (The hurried candidate forgot to check the output before submitting.)",
        explanation: [
          "Step 1: Subject (S) -> Verb (Q) -> Infinitive object (P) -> Time clause (R).",
        ],
      },
      {
        number: 6,
        question: "Arrange: (P) rarely  (Q) does a company  (R) offer such flexibility  (S) in its first year",
        answer: "P Q R S (Rarely does a company offer such flexibility in its first year.)",
        explanation: [
          "Step 1: Restrictive adverb opener 'Rarely' (P) takes inverted auxiliary 'does a company' (Q), followed by base verb + object (R) and prepositional phrase (S).",
        ],
      },
    ],
  },
  {
    section: "Verbal Ability and English Practice",
    order: 2,
    title: "Sentence Ordering",
    pdfFile: "TCS_NQT_Verbal_02_Sentence_Ordering.pdf",
    concepts: [
      {
        heading: "Para-Jumble Coherence Anchors",
        points: [
          "Opening sentence: introduces the central noun/topic independently WITHOUT backward pronouns ('it', 'they', 'this', 'such', 'however').",
          "Pronoun & Acronym linking: full names/terms precede acronyms (World Health Organization -> WHO); nouns precede pronouns ('scientists' -> 'they').",
          "Chronological & Logical transitions: Cause -> Effect ('therefore', 'consequently'), Contrast ('however', 'nevertheless'), General -> Specific Example.",
        ],
      },
    ],
    formulas: [
      { title: "Mandatory Pair Strategy", formula: "Indefinite Noun ('a system') -> Definite ('the system') -> Pronoun ('it')" },
    ],
    examples: [
      {
        title: "Worked Example: 4-Sentence Para-Jumble",
        problem: "Order A-D: (A) Consequently, urban heat islands intensify during peak summer. (B) Rapid urbanization replaces reflective vegetation with dark asphalt surfaces. (C) City planners can mitigate this through rooftop gardens and cool pavements. (D) These heat-absorbing surfaces trap solar radiation throughout the day.",
        steps: [
          "(B) introduces urbanization and dark surfaces (no backward pronoun).",
          "(D) links via 'These heat-absorbing surfaces'.",
          "(A) states the effect ('Consequently...').",
          "(C) offers the concluding solution.",
        ],
        answer: "B D A C",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Order (P/Q/R/S): (P) It allows developers to ship updates quickly without breaking existing features. (Q) Automated testing has become essential in modern software engineering. (R) Without such tests, manual verification becomes slow and error-prone. (S) Therefore, teams invest heavily in unit and integration suites.",
        answer: "Q P R S",
        explanation: [
          "Step 1: (Q) introduces Automated testing independently.",
          "Step 2: (P) refers to it via 'It'; (R) expands via 'such tests'; (S) concludes with 'Therefore'.",
        ],
      },
      {
        number: 2,
        question: "Order (P/Q/R/S): (P) First, define the constraints and input bounds clearly. (Q) Solving algorithmic problems efficiently requires a disciplined process. (R) Finally, verify edge cases before writing the final loop. (S) Next, pick an appropriate data structure to meet time targets.",
        answer: "Q P S R",
        explanation: [
          "Step 1: (Q) is the broad topic opener.",
          "Step 2: Sequence markers follow chronologically: First (P) -> Next (S) -> Finally (R).",
        ],
      },
      {
        number: 3,
        question: "Order (P/Q/R/S): (P) However, excessive screen exposure late at night disrupts melatonin release. (Q) Digital devices have transformed how students access educational content. (R) Experts therefore recommend dimming screens and enabling warm night filters. (S) They offer instant access to lectures, code editors, and practice sheets.",
        answer: "Q S P R",
        explanation: [
          "Step 1: (Q) introduces digital devices; (S) elaborates via 'They'.",
          "Step 2: (P) contrasts with 'However'; (R) concludes with 'therefore' recommendation.",
        ],
      },
      {
        number: 4,
        question: "Order (P/Q/R/S): (P) This shift compelled factories to train operators in predictive maintenance. (Q) Sensors began streaming vibration and temperature readings continuously. (R) Traditional manufacturing relied on fixed-interval scheduled servicing. (S) Over the last decade, Industrial IoT changed that reactive model.",
        answer: "R S Q P",
        explanation: [
          "Step 1: Past baseline (R) precedes transition (S).",
          "Step 2: Mechanism (Q) feeds 'This shift' (P).",
        ],
      },
      {
        number: 5,
        question: "Order (P/Q/R/S): (P) For example, planting native trees stabilizes topsoil against monsoon runoff. (Q) Soil erosion threatens agricultural productivity across hilly regions. (R) Terracing slopes is another proven defense alongside afforestation. (S) Fortunately, practical conservation methods can reverse this loss.",
        answer: "Q S P R",
        explanation: [
          "Step 1: Problem (Q) -> Solution overview ('this loss') (S).",
          "Step 2: Example 1 ('For example') (P) -> Example 2 ('another proven defense') (R).",
        ],
      },
      {
        number: 6,
        question: "Order (P/Q/R/S): (P) Before signing a contract, verify notice periods and non-compete clauses. (Q) Receiving your first software job offer is an exciting milestone. (R) Understanding every compensation component prevents surprises on payday. (S) Yet rushing to accept without reading terms can create future friction.",
        answer: "Q S P R",
        explanation: [
          "Step 1: Positive opener (Q) -> Contrast 'Yet' (S) -> Actionable check (P) -> Concluding insight (R).",
        ],
      },
    ],
  },
  {
    section: "Verbal Ability and English Practice",
    order: 3,
    title: "Spotting Errors",
    pdfFile: "TCS_NQT_Verbal_03_Spotting_Errors.pdf",
    concepts: [
      {
        heading: "High-Frequency Grammar Traps",
        points: [
          "Subject-Verb Agreement: 'Each/Every/Neither/Either/None' takes a SINGULAR verb. With 'Neither A nor B' or 'Not only A but also B', the verb agrees with the CLOSEST subject B.",
          "Additive phrases ('along with', 'as well as', 'together with', 'besides') do NOT change subject number -- match the FIRST subject.",
          "Time/Condition clauses: use simple present (NOT 'will') after 'if', 'when', 'until', 'unless' for future conditions.",
        ],
      },
      {
        heading: "Pronoun, Tense, Preposition & Modifier Rules",
        points: [
          "Fixed prepositions: prefer A to B (not 'than'), senior/junior/inferior to, discuss/comprise/enter/emphasize (NO preposition after active verb!).",
          "Uncountable nouns (information, advice, luggage, furniture, equipment, news) take singular verbs and NO plural '-s'.",
          "'Since' marks a point in time (since 2020); 'for' marks a duration (for 3 years).",
        ],
      },
    ],
    formulas: [
      { title: "Conditional Tense Rule", formula: "If + Simple Present, Simple Future  |  If + Past Perfect, would have + V3" },
      { title: "Correlative Pairs", formula: "Scarcely/Hardly...when | No sooner...than | Neither...nor | Between...and" },
    ],
    examples: [
      {
        title: "Worked Example: Preposition + Agreement Check",
        problem: "Find the error: 'The manager, along with his three analysts, (A) are attending (B) the quarterly review (C) No error (D).'",
        steps: [
          "Subject before 'along with' is 'The manager' (singular).",
          "'are attending' in part (B) must be singular 'is attending'.",
        ],
        answer: "Part (B): replace 'are' with 'is'",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Spot the error: 'Neither the captain (A) nor the players (B) was present at the ground (C) No error (D).'",
        answer: "(C) Replace 'was' with 'were'",
        explanation: [
          "Step 1: With 'Neither...nor', the verb agrees with the nearer subject ('the players', plural).",
          "Step 2: Therefore, 'was' must be 'were'.",
        ],
      },
      {
        number: 2,
        question: "Spot the error: 'She has been working (A) on this database migration (B) since four months (C) No error (D).'",
        answer: "(C) Replace 'since' with 'for'",
        explanation: [
          "Step 1: 'four months' denotes a duration, not a starting point in time.",
          "Step 2: Duration requires 'for four months'.",
        ],
      },
      {
        number: 3,
        question: "Spot the error: 'We discussed about (A) the deployment architecture (B) during the morning stand-up (C) No error (D).'",
        answer: "(A) Remove 'about' after 'discussed'",
        explanation: [
          "Step 1: 'Discuss' is a transitive verb meaning 'talk about'; adding 'about' is redundant.",
        ],
      },
      {
        number: 4,
        question: "Spot the error: 'Every candidate (A) must bring their (B) original mark sheets tomorrow (C) No error (D).'",
        answer: "(B) In formal standard grammar, replace 'their' with 'his or her'",
        explanation: [
          "Step 1: 'Every candidate' is grammatically singular, matching singular possessive pronoun 'his or her'.",
        ],
      },
      {
        number: 5,
        question: "Spot the error: 'Scarcely had he finished (A) the online coding test (B) than the power went out (C) No error (D).'",
        answer: "(C) Replace 'than' with 'when'",
        explanation: [
          "Step 1: 'Scarcely' and 'Hardly' pair strictly with 'when', whereas 'No sooner' pairs with 'than'.",
        ],
      },
      {
        number: 6,
        question: "Spot the error: 'The technician gave me (A) many useful advices (B) regarding memory leaks (C) No error (D).'",
        answer: "(B) Replace 'many useful advices' with 'much useful advice' or 'pieces of useful advice'",
        explanation: [
          "Step 1: 'Advice' is uncountable in English and takes neither plural '-s' nor 'many'.",
        ],
      },
    ],
  },
  {
    section: "Verbal Ability and English Practice",
    order: 4,
    title: "One-Word Substitution",
    pdfFile: "TCS_NQT_Verbal_04_One_Word_Substitution.pdf",
    concepts: [
      {
        heading: "Root-Word Strategy (Latin & Greek Prefixes/Suffixes)",
        points: [
          "-phile (lover), -phobia (fear), -cide (killing), -logy (study), -cracy (rule), -ist / -er (practitioner), omni- (all), pan- (every).",
          "Negative prefixes: a-/an- (without), mis- (hate/wrong), mono- (one), poly- (many), bi- (two), equ-/iso- (equal).",
        ],
      },
    ],
    formulas: [
      { title: "Root Decoder", formula: "-cide = killing | -cracy = government | omni- = all | poly- = many | mis- = hatred" },
    ],
    examples: [
      {
        title: "Worked Example: Decoding by Roots",
        problem: "One who knows or sees everything -> ?",
        steps: [
          "Omni- = all; -scient (from scientia = knowledge) -> Omniscient.",
        ],
        answer: "Omniscient",
      },
    ],
    questions: [
      {
        number: 1,
        question: "A person who leaves their own country to settle permanently in another country:",
        answer: "Emigrant (whereas one entering a new country is an Immigrant)",
        explanation: [
          "Step 1: E- (ex = out) -> Emigrant exits home country; Im- (in) -> Immigrant arrives into destination.",
        ],
      },
      {
        number: 2,
        question: "A speech delivered without any prior preparation:",
        answer: "Extempore (or Impromptu)",
        explanation: [
          "Step 1: 'Extempore' literally means 'out of the moment' without rehearsed notes.",
        ],
      },
      {
        number: 3,
        question: "A remedy believed to cure all diseases or solve all difficulties:",
        answer: "Panacea",
        explanation: [
          "Step 1: Prefix 'pan-' means 'all' (like pandemic, panorama) -> Panacea.",
        ],
      },
      {
        number: 4,
        question: "One who is present everywhere at the same time:",
        answer: "Omnipresent",
        explanation: [
          "Step 1: Omni- (all) + present -> Omnipresent (all-powerful = Omnipotent; all-knowing = Omniscient).",
        ],
      },
      {
        number: 5,
        question: "Handwriting that cannot be read clearly:",
        answer: "Illegible",
        explanation: [
          "Step 1: Il- (not) + legible (readable) -> Illegible (distinct from 'ineligible' meaning unqualified).",
        ],
      },
      {
        number: 6,
        question: "A person who speaks multiple languages fluently:",
        answer: "Polyglot",
        explanation: [
          "Step 1: Poly- (many) + glot (tongue/language) -> Polyglot.",
        ],
      },
    ],
  },
  {
    section: "Verbal Ability and English Practice",
    order: 5,
    title: "Sentence Correction",
    pdfFile: "TCS_NQT_Verbal_05_Sentence_Correction.pdf",
    concepts: [
      {
        heading: "Parallelism, Dangling Modifiers & Faulty Comparisons",
        points: [
          "Parallelism: items linked by 'and', 'or', 'both...and', 'not only...but also' MUST share identical grammatical form (all infinitives, all gerunds, or all nouns).",
          "Dangling/Misplaced modifier: an opening participle phrase ('Walking down the street, ...') MUST be immediately followed by the person/thing performing that action.",
          "Compare apples to apples: use 'that of' (singular) or 'those of' (plural) instead of comparing an attribute directly to a city/object.",
        ],
      },
      {
        heading: "Conciseness & Subjunctive Mood",
        points: [
          "Avoid redundancies: 'return back' -> 'return'; 'repeat again' -> 'repeat'; 'revert back' -> 'revert'; 'consensus of opinion' -> 'consensus'.",
          "Hypothetical wishes use 'were' for all subjects ('If I were the lead...').",
        ],
      },
    ],
    formulas: [
      { title: "Comparison Rule", formula: "The climate of Pune is cooler than THAT OF Mumbai  (not 'cooler than Mumbai')" },
    ],
    examples: [
      {
        title: "Worked Example: Fixing a Dangling Modifier",
        problem: "Correct: 'Running to catch the bus, my laptop slipped from the bag.'",
        steps: [
          "'Running to catch the bus' modifies the subject immediately after the comma ('my laptop' cannot run!).",
          "Rewrite with the true actor: 'While I was running to catch the bus, my laptop slipped from the bag.'",
        ],
        answer: "While I was running to catch the bus, my laptop slipped from the bag.",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Correct the underlined error: 'She enjoys coding in Java, solving puzzles, and TO LEARN algorithms.'",
        answer: "...coding in Java, solving puzzles, and learning algorithms.",
        explanation: [
          "Step 1: Maintain gerund parallelism: 'coding', 'solving', and 'learning'.",
        ],
      },
      {
        number: 2,
        question: "Correct the sentence: 'The salary of a senior developer is higher than a junior analyst.'",
        answer: "The salary of a senior developer is higher than that of a junior analyst.",
        explanation: [
          "Step 1: Compare 'salary' to 'salary' using singular pronoun 'that of'.",
        ],
      },
      {
        number: 3,
        question: "Correct the sentence: 'If he would have studied harder, he would have cleared the interview.'",
        answer: "If he had studied harder, he would have cleared the interview.",
        explanation: [
          "Step 1: Third conditional requires Past Perfect ('had studied') in the if-clause, not 'would have'.",
        ],
      },
      {
        number: 4,
        question: "Correct the sentence: 'Kindly revert back to me with the final invoice.'",
        answer: "Kindly reply to me with the final invoice (or 'revert' without 'back').",
        explanation: [
          "Step 1: 'Revert back' is tautological; use 'reply' or 'respond' cleanly.",
        ],
      },
      {
        number: 5,
        question: "Correct the sentence: 'The team is comprised of six backend engineers.'",
        answer: "The team comprises six backend engineers (or 'is composed of').",
        explanation: [
          "Step 1: Standard usage: the whole 'comprises' the parts (never 'comprised of' in formal tests).",
        ],
      },
      {
        number: 6,
        question: "Correct the sentence: 'Having completed the sprint, the server was deployed by the engineers.'",
        answer: "Having completed the sprint, the engineers deployed the server.",
        explanation: [
          "Step 1: Only the engineers completed the sprint; placing 'the engineers' right after the comma eliminates the dangling participle.",
        ],
      },
    ],
  },
  {
    section: "Verbal Ability and English Practice",
    order: 6,
    title: "Synonyms and Antonyms",
    pdfFile: "TCS_NQT_Verbal_06_Synonyms_and_Antonyms.pdf",
    concepts: [
      {
        heading: "Tone Polarity, Part-of-Speech & Context Clues",
        points: [
          "Match the EXACT part of speech (noun->noun, adjective->adjective, verb->verb) and positive/negative connotation before locking an answer.",
          "Group high-frequency placement vocabulary into semantic families (brevity, clarity, abundance, hostility, diligence, deception).",
          "Break unfamiliar words via prefixes: bene- (good), mal- (bad), eu- (pleasant), circum- (around), vac- (empty).",
        ],
      },
    ],
    formulas: [
      { title: "Elimination Rule", formula: "Verify identical Part of Speech + Tone Polarity before choosing synonym/antonym" },
    ],
    examples: [
      {
        title: "Worked Example: Connotation & Root Match",
        problem: "Choose the closest synonym of 'BENEVOLENT': (a) Hostile  (b) Charitable  (c) Indifferent  (d) Reckless.",
        steps: [
          "'Bene-' means good/well-wishing -> positive tone -> Charitable.",
        ],
        answer: "(b) Charitable",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Find the closest SYNONYM of 'MITIGATE': (a) Aggravate  (b) Alleviate  (c) Neglect  (d) Provoke.",
        answer: "(b) Alleviate",
        explanation: [
          "Step 1: 'Mitigate' means to make less severe or painful -> Alleviate.",
        ],
      },
      {
        number: 2,
        question: "Find the closest ANTONYM of 'EPHEMERAL': (a) Fleeting  (b) Brief  (c) Eternal  (d) Fragile.",
        answer: "(c) Eternal",
        explanation: [
          "Step 1: 'Ephemeral' means lasting a very short time -> opposite is Eternal (permanent).",
        ],
      },
      {
        number: 3,
        question: "Find the closest SYNONYM of 'PRAGMATIC': (a) Practical  (b) Dreamy  (c) Impulsive  (d) Rigid.",
        answer: "(a) Practical",
        explanation: [
          "Step 1: 'Pragmatic' describes dealing with things sensibly and realistically -> Practical.",
        ],
      },
      {
        number: 4,
        question: "Find the closest ANTONYM of 'VERBOSE': (a) Wordy  (b) Concise  (c) Fluent  (d) Polite.",
        answer: "(b) Concise",
        explanation: [
          "Step 1: 'Verbose' means using excessive words -> opposite is Concise (brief and clear).",
        ],
      },
      {
        number: 5,
        question: "Find the closest SYNONYM of 'METICULOUS': (a) Careless  (b) Thorough  (c) Hasty  (d) Ordinary.",
        answer: "(b) Thorough",
        explanation: [
          "Step 1: 'Meticulous' means showing great attention to precision and detail -> Thorough.",
        ],
      },
      {
        number: 6,
        question: "Find the closest ANTONYM of 'OBSOLETE': (a) Outdated  (b) Modern  (c) Ancient  (d) Scarce.",
        answer: "(b) Modern",
        explanation: [
          "Step 1: 'Obsolete' means no longer produced or used -> opposite is Modern (current).",
        ],
      },
    ],
  },
  {
    section: "Verbal Ability and English Practice",
    order: 7,
    title: "Fill in the Blanks",
    pdfFile: "TCS_NQT_Verbal_07_Fill_in_the_Blanks.pdf",
    concepts: [
      {
        heading: "Context Signal Words & Collocations",
        points: [
          "Contrast markers ('although', 'despite', 'however', 'yet', 'whereas') demand an OPPOSITE tone across clauses.",
          "Cause-and-effect markers ('because', 'therefore', 'consequently', 'thus') demand a CONSISTENT tone.",
          "Watch fixed verb-preposition collocations: 'abide BY', 'comply WITH', 'acquit OF', 'conducive TO', 'insist ON'.",
        ],
      },
    ],
    formulas: [
      { title: "Key Collocations", formula: "comply WITH  |  exempt FROM  |  prone TO  |  confident OF  |  abstain FROM" },
    ],
    examples: [
      {
        title: "Worked Example: Contrast Clue Selection",
        problem: "Although the deadline looked ______, the team delivered the patch ahead of schedule. (daunting / trivial / relaxed)",
        steps: [
          "'Although' signals contrast against positive outcome ('delivered ahead of schedule'), requiring a challenging adjective -> daunting.",
        ],
        answer: "daunting",
      },
    ],
    questions: [
      {
        number: 1,
        question: "All contractors must strictly ______ the data privacy guidelines: (a) comply with  (b) comply to  (c) comply for  (d) comply on.",
        answer: "(a) comply with",
        explanation: [
          "Step 1: The fixed idiomatic verb-preposition pairing is 'comply with'.",
        ],
      },
      {
        number: 2,
        question: "Despite receiving several warnings, he remained ______ to changing his risky deployment habits: (a) eager  (b) averse  (c) prone  (d) grateful.",
        answer: "(b) averse",
        explanation: [
          "Step 1: 'Despite warnings' implies refusal/opposition -> 'averse to' means strongly opposed to.",
        ],
      },
      {
        number: 3,
        question: "Hardly ______ the release finished when customers noticed the speed improvement: (a) did  (b) had  (c) was  (d) were.",
        answer: "(b) had",
        explanation: [
          "Step 1: Past participle 'finished' + 'when' requires Past Perfect inversion: 'Hardly had...'.",
        ],
      },
      {
        number: 4,
        question: "Regular sleep is highly conducive ______ sustained mental focus during exams: (a) for  (b) of  (c) to  (d) with.",
        answer: "(c) to",
        explanation: [
          "Step 1: 'Conducive' always takes the preposition 'to'.",
        ],
      },
      {
        number: 5,
        question: "The witness's detailed timeline helped ______ the defendant of all charges: (a) convict  (b) accuse  (c) exonerate  (d) implicate.",
        answer: "(c) exonerate",
        explanation: [
          "Step 1: 'Of all charges' aligns with clearing blame -> exonerate (declare not guilty).",
        ],
      },
      {
        number: 6,
        question: "Between the two proposed algorithms, the second one is clearly ______ for large inputs: (a) more better  (b) preferable  (c) best  (d) most superior.",
        answer: "(b) preferable",
        explanation: [
          "Step 1: For two items, avoid superlatives ('best', 'most') and double comparatives ('more better'); 'preferable' is grammatically exact.",
        ],
      },
    ],
  },
  {
    section: "Verbal Ability and English Practice",
    order: 8,
    title: "Idioms and Phrases",
    pdfFile: "TCS_NQT_Verbal_08_Idioms_and_Phrases.pdf",
    concepts: [
      {
        heading: "Figurative Meaning vs Literal Traps",
        points: [
          "Idioms convey non-literal figurative meanings; ALWAYS eliminate choices that merely repeat literal words from the idiom.",
          "Notice slight preposition differences between phrasal verbs: 'give up' (quit) vs 'give in' (surrender) vs 'give off' (emit).",
          "Infer unfamiliar idioms from common workplace, nautical, and everyday metaphors (e.g., 'burn the midnight oil' = work late into the night).",
        ],
      },
    ],
    formulas: [
      { title: "Elimination Rule", formula: "Literal word-for-word restatements are almost always wrong distractors" },
    ],
    examples: [
      {
        title: "Worked Example: Contextual Idiom",
        problem: "What does 'hit the nail on the head' mean in 'Maya hit the nail on the head during the root-cause review'?",
        steps: [
          "Literally striking a nail cleanly -> figuratively identifying the exact point or true cause accurately.",
        ],
        answer: "To identify or describe the exact cause or point accurately",
      },
    ],
    questions: [
      {
        number: 1,
        question: "What does the idiom 'burn the midnight oil' mean?",
        answer: "To work or study late into the night",
        explanation: [
          "Step 1: Refers historically to burning lamp oil after midnight to finish important work.",
        ],
      },
      {
        number: 2,
        question: "What does 'a blessing in disguise' mean?",
        answer: "An apparent misfortune that unexpectedly results in a positive outcome",
        explanation: [
          "Step 1: Something that initially seems bad or inconvenient turns out beneficial later.",
        ],
      },
      {
        number: 3,
        question: "What does 'break the ice' mean in a meeting or group setting?",
        answer: "To initiate conversation and ease social tension or awkwardness",
        explanation: [
          "Step 1: Figuratively breaking frozen awkward silence so participants feel comfortable speaking.",
        ],
      },
      {
        number: 4,
        question: "What does 'bite the bullet' mean?",
        answer: "To face a difficult, unpleasant, or unavoidable situation with courage",
        explanation: [
          "Step 1: Denotes enduring something tough resolutely instead of postponing it.",
        ],
      },
      {
        number: 5,
        question: "What does 'under the weather' mean?",
        answer: "Feeling slightly unwell, tired, or mildly sick",
        explanation: [
          "Step 1: Common expression used when someone feels mildly ill rather than literally outdoors.",
        ],
      },
      {
        number: 6,
        question: "What does 'leave no stone unturned' mean?",
        answer: "To try every possible method or effort to achieve a goal or find an answer",
        explanation: [
          "Step 1: Originating from searching exhaustively everywhere, meaning complete thoroughness.",
        ],
      },
    ],
  },
];
