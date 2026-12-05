export default [
  {
    section: "Logical Reasoning Questions",
    order: 8,
    title: "Alphanumeric Series",
    pdfFile: "TCS_NQT_Logical_08_Alphanumeric_Series.pdf",
    concepts: [
      {
        heading: "Number, Letter & Mixed Alphanumeric Patterns",
        points: [
          "Always inspect first-order differences, then second-order differences if steps grow linearly.",
          "Look for alternating (interleaved) odd/even position sub-series when terms jump up and down.",
          "For alphanumeric clusters like A1Z, C4X, F9U, analyze the letter streams and number stream independently.",
        ],
      },
      {
        heading: "Symbol-Letter-Number String Scanning",
        points: [
          "'To the left of the left' or 'Right of the right': SUBTRACT positions. 'Left of the right' or 'Right of the left': ADD positions.",
        ],
      },
    ],
    formulas: [
      { title: "Position Shift", formula: "Left from Left / Right from Right -> Subtract  |  Opposite sides -> Add" },
    ],
    examples: [
      {
        title: "Worked Example: Multi-Stream Term",
        problem: "Find the next term: B2E, D5H, F10K, H17N, ?",
        steps: [
          "First letters: B(2), D(4), F(6), H(8) -> +2 -> J(10).",
          "Numbers: 2, 5, 10, 17 -> diffs +3, +5, +7 -> +9 -> 26.",
          "Last letters: E(5), H(8), K(11), N(14) -> +3 -> Q(17).",
        ],
        answer: "J26Q",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Find the missing number in the series: 3, 10, 29, 66, 127, ?",
        answer: "218",
        explanation: [
          "Step 1: Pattern is n^3 + 2 for n = 1, 2, 3, 4, 5.",
          "Step 2: 6^3 + 2 = 216 + 2 = 218.",
        ],
      },
      {
        number: 2,
        question: "Find the wrong number in the series: 4, 9, 19, 39, 79, 160, 319.",
        answer: "160",
        explanation: [
          "Step 1: Rule is previous * 2 + 1: 4*2+1=9, 9*2+1=19, 19*2+1=39, 39*2+1=79.",
          "Step 2: 79 * 2 + 1 = 159 (not 160), and 159 * 2 + 1 = 319.",
        ],
      },
      {
        number: 3,
        question: "In the string '7 @ K 2 $ M 9 # P 4 % R 8 ! T', which element is 4th to the left of the 10th element from the left end?",
        answer: "M",
        explanation: [
          "Step 1: Both directions are 'from the left' -> subtract: 10 - 4 = 6th from the left.",
          "Step 2: Counting 1..6: 7(1), @(2), K(3), 2(4), $(5), M(6) -> M.",
        ],
      },
      {
        number: 4,
        question: "Complete the interleaved series: 2, 15, 4, 12, 6, 9, 8, ?",
        answer: "6",
        explanation: [
          "Step 1: Odd positions: 2, 4, 6, 8 (+2).",
          "Step 2: Even positions: 15, 12, 9 -> -3 -> 6.",
        ],
      },
      {
        number: 5,
        question: "Find the missing group: Z1A, X2D, V6G, T21J, ?",
        answer: "R88M",
        explanation: [
          "Step 1: First letters (-2): Z, X, V, T -> R.",
          "Step 2: Last letters (+3): A, D, G, J -> M.",
          "Step 3: Numbers: 1*1+1=2, 2*2+2=6, 6*3+3=21, 21*4+4 = 88 -> R88M.",
        ],
      },
      {
        number: 6,
        question: "Complete the repeating block pattern: a _ b b c _ a a b _ c c a _ b b c c",
        answer: "a, c, b, a",
        explanation: [
          "Step 1: Group into blocks of 6: [a a b b c c] | [a a b b c c] | [a a b b c c].",
          "Step 2: Missing letters in order: a, c, b, a.",
        ],
      },
    ],
  },
  {
    section: "Logical Reasoning Questions",
    order: 9,
    title: "Syllogism",
    pdfFile: "TCS_NQT_Logical_09_Syllogism.pdf",
    diagramType: "syllogism_venn",
    concepts: [
      {
        heading: "Four Categorical Statements & Minimal Venn Diagrams",
        points: [
          "Four statements: All A are B (A inside B), Some A are B (overlap), No A is B (disjoint), Some A are not B.",
          "A definite conclusion follows ONLY if it holds true across EVERY possible Venn diagram consistent with the statements (if a single counter-diagram violates it, it fails).",
          "Do NOT reverse 'All A are B' into 'All B are A' -- only 'Some B are A' follows definitively.",
        ],
      },
      {
        heading: "Either-Or Complementary Pairs & Possibility",
        points: [
          "Either I or II follows when BOTH individually fail, both share the exact same subject-predicate pair, and one is positive + one negative ('Some + No' or 'Some + Some not').",
          "Possibility ('can be', 'may be') holds true if AT LEAST ONE valid diagram satisfies the claim without contradicting any given premise.",
        ],
      },
    ],
    formulas: [
      { title: "Complementary Either-Or", formula: "(Some A are B + No A is B)  OR  (All A are B + Some A are not B)" },
    ],
    examples: [
      {
        title: "Worked Example: Chain + Possibility",
        problem: "Statements: All cats are dogs. Some dogs are birds. Conclusions: (I) Some cats are birds. (II) All birds being cats is a possibility.",
        steps: [
          "Draw minimal Venn: Cats inside Dogs; Birds overlaps Dogs without touching Cats.",
          "Conclusion I ('Some cats are birds') fails in minimal diagram -> False.",
          "Conclusion II ('possibility') holds by placing Birds inside Cats without violating premises -> True.",
        ],
        answer: "Only Conclusion II follows",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Statements: All pens are pencils. All pencils are erasers. Conclusions: (I) All pens are erasers. (II) Some erasers are pens.",
        answer: "Both I and II follow",
        explanation: [
          "Step 1: Pens subset Pencils subset Erasers -> All pens are erasers (I follows).",
          "Step 2: Since Pens is non-empty inside Erasers, Some erasers are pens (II follows).",
        ],
      },
      {
        number: 2,
        question: "Statements: Some books are papers. No paper is ink. Conclusions: (I) Some books are not ink. (II) Some inks are books.",
        answer: "Only I follows",
        explanation: [
          "Step 1: The portion of Books overlapping Papers cannot intersect Ink -> Some books are not ink (I follows).",
          "Step 2: Books outside Papers might never touch Ink -> II is not definite.",
        ],
      },
      {
        number: 3,
        question: "Statements: Some apples are mangoes. Some mangoes are bananas. Conclusions: (I) Some apples are bananas. (II) No apple is banana.",
        answer: "Either I or II follows",
        explanation: [
          "Step 1: Apples and Bananas may or may not overlap -> neither I nor II follows alone.",
          "Step 2: Both have identical terms and form a complementary pair (Some + No) -> Either I or II follows.",
        ],
      },
      {
        number: 4,
        question: "Statements: No metal is plastic. All plastics are polymers. Conclusions: (I) No polymer is metal. (II) Some polymers are not metals.",
        answer: "Only II follows",
        explanation: [
          "Step 1: Polymers outside Plastics could overlap Metals -> I fails.",
          "Step 2: The Plastics part inside Polymers is completely disjoint from Metals -> Some polymers are not metals (II follows).",
        ],
      },
      {
        number: 5,
        question: "Statements: Only a few rivers are lakes (some are, some are not). All lakes are oceans. Conclusions: (I) Some rivers are oceans. (II) All rivers can be lakes.",
        answer: "Only I follows",
        explanation: [
          "Step 1: Some rivers are lakes, and all lakes are oceans -> Some rivers are oceans (I follows).",
          "Step 2: 'Only a few' strictly means some rivers are NOT lakes, blocking the possibility 'All rivers can be lakes' -> II fails.",
        ],
      },
      {
        number: 6,
        question: "Statements: All cars are vehicles. No vehicle is bicycle. Conclusions: (I) No car is bicycle. (II) Some vehicles are cars.",
        answer: "Both I and II follow",
        explanation: [
          "Step 1: Cars are strictly inside Vehicles, and Vehicles are disjoint from Bicycles -> No car is bicycle (I follows).",
          "Step 2: Cars inside Vehicles guarantees Some vehicles are cars (II follows).",
        ],
      },
    ],
  },
  {
    section: "Logical Reasoning Questions",
    order: 10,
    title: "Data Sufficiency",
    pdfFile: "TCS_NQT_Logical_10_Data_Sufficiency.pdf",
    concepts: [
      {
        heading: "Five-Choice Data Sufficiency Protocol",
        points: [
          "Do NOT solve beyond what is needed to prove uniqueness! A yes/no question is sufficient if you get a definite 'Yes' OR a definite 'No', NOT both.",
          "Evaluate Statement I completely ALONE first; forget Statement I completely while testing Statement II ALONE.",
          "Combine I and II ONLY if neither statement is sufficient by itself.",
        ],
      },
      {
        heading: "Standard Option Key",
        points: [
          "(A) Statement I alone is sufficient.",
          "(B) Statement II alone is sufficient.",
          "(C) Either I alone or II alone is sufficient.",
          "(D) Neither I nor II is sufficient (even together).",
          "(E) Both I and II together are needed to answer.",
        ],
      },
    ],
    formulas: [
      { title: "Unique Value Check", formula: "Sufficient <=> Exactly ONE unambiguous answer exists" },
    ],
    examples: [
      {
        title: "Worked Example: Checking Two Unknowns",
        problem: "What is the value of integer X? I: X^2 = 16. II: X > 0.",
        steps: [
          "I alone gives X = +4 or -4 (not unique -> insufficient).",
          "II alone gives infinitely many positive values (insufficient).",
          "Together I + II fixes X = +4 uniquely -> Both I and II together (E).",
        ],
        answer: "(E) Both I and II together are sufficient",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Is positive integer N divisible by 6? Statements: I: N is divisible by 3. II: N is an even integer.",
        answer: "(E) Both I and II together are sufficient",
        explanation: [
          "Step 1: I alone fails (N=9 -> No, N=12 -> Yes). II alone fails (N=4 -> No, N=12 -> Yes).",
          "Step 2: Together, N is divisible by both 2 and 3 (coprime) -> definitely divisible by 6.",
        ],
      },
      {
        number: 2,
        question: "Among four friends A, B, C, D of different heights, who is the tallest? I: A is taller than B and C, but shorter than D. II: B is shorter than C.",
        answer: "(A) Statement I alone is sufficient",
        explanation: [
          "Step 1: From I alone, D > A > B and D > A > C -> D is strictly tallest.",
          "Step 2: II alone mentions only B and C -> insufficient.",
        ],
      },
      {
        number: 3,
        question: "What is the price of 1 pen? I: 2 pens and 3 pencils cost Rs. 26. II: 4 pens and 6 pencils cost Rs. 52.",
        answer: "(D) Neither I nor II is sufficient even together",
        explanation: [
          "Step 1: Statement II (4x + 6y = 52) is simply 2 * Statement I (2x + 3y = 26).",
          "Step 2: Dependent equations cannot solve two independent variables uniquely.",
        ],
      },
      {
        number: 4,
        question: "On which day of the same week (Mon-Sun) was the exam held? I: Exactly after Wednesday and before Saturday. II: Not on Thursday.",
        answer: "(E) Both I and II together are sufficient",
        explanation: [
          "Step 1: From I alone, day is Thursday or Friday -> not unique.",
          "Step 2: Combining II rules out Thursday -> uniquely Friday.",
        ],
      },
      {
        number: 5,
        question: "What is the area of a square? I: Its perimeter is 24 cm. II: Its diagonal is 6*sqrt(2) cm.",
        answer: "(C) Either I alone or II alone is sufficient",
        explanation: [
          "Step 1: From I, side = 24/4 = 6 -> Area = 36 sq cm (sufficient).",
          "Step 2: From II, Area = d^2 / 2 = 72 / 2 = 36 sq cm (sufficient independently).",
        ],
      },
      {
        number: 6,
        question: "How is Rita related to Mohan? I: Mohan is the only son of Rita's grandfather. II: Rita's mother is the wife of Mohan.",
        answer: "(B) Statement II alone is sufficient",
        explanation: [
          "Step 1: I fails because Mohan could be Rita's father OR maternal grandfather's only son (if maternal, Mohan = maternal uncle).",
          "Step 2: II directly establishes Mohan is Rita's father -> Rita is Mohan's daughter (sufficient).",
        ],
      },
    ],
  },
  {
    section: "Logical Reasoning Questions",
    order: 11,
    title: "Assumptions, Conclusions and Courses of Action",
    pdfFile: "TCS_NQT_Logical_11_Assumptions_Conclusions_and_Courses_of_Action.pdf",
    concepts: [
      {
        heading: "Assumptions vs Conclusions vs Courses of Action",
        points: [
          "Implicit Assumption: an unstated premise the author takes for granted before making the statement (test by negation: if negating it breaks the statement's logic, it is valid).",
          "Conclusion: a direct logical inference derived STRICTLY from the facts stated (never introduce outside general knowledge or extreme words like 'always', 'only', 'never').",
          "Course of Action: a practical, proportionate administrative step that solves or mitigates the stated problem without creating a worse problem.",
        ],
      },
    ],
    formulas: [
      { title: "Negation Test (Assumptions)", formula: "If negating Assumption destroys Statement -> Assumption is Implicit" },
    ],
    examples: [
      {
        title: "Worked Example: Public Notice Assumption",
        problem: "Statement: 'Please switch off mobile phones inside the examination hall.' Assumption I: Exam candidates may carry mobile phones. Assumption II: Switched-off phones do not disturb candidates.",
        steps: [
          "The notice only makes sense if candidates might carry phones (I implicit) and switching them off solves disturbance (II implicit).",
        ],
        answer: "Both I and II are implicit",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Statement: 'Buy pure organic honey at Brand X -- free from added sugar.' Assumptions: (I) Consumers care about purity when buying honey. (II) Some competing brands may contain added sugar.",
        answer: "Both I and II are implicit",
        explanation: [
          "Step 1: Advertising 'pure, free from added sugar' assumes buyers value purity (I) and other options might contain added sugar (II).",
        ],
      },
      {
        number: 2,
        question: "Statement: Heavy unseasonal rain damaged 40% of standing wheat crops in District Z. Courses of Action: (I) Assess crop losses immediately and release farmer relief compensation. (II) Ban wheat farming in District Z permanently.",
        answer: "Only Course of Action I follows",
        explanation: [
          "Step 1: I directly and proportionally aids affected farmers.",
          "Step 2: II is an extreme, disproportionate reaction that harms food supply and livelihoods.",
        ],
      },
      {
        number: 3,
        question: "Statement: All employees who completed the cloud certification received an annual bonus. Conclusions: (I) Rohit received a bonus, so he completed cloud certification. (II) Anyone who completed cloud certification received a bonus.",
        answer: "Only Conclusion II follows",
        explanation: [
          "Step 1: Other employees (e.g., top sales performers) might ALSO receive bonuses for different reasons -> I does not follow.",
          "Step 2: II directly restates the given universal rule -> II follows.",
        ],
      },
      {
        number: 4,
        question: "Statement: Traffic congestion on Highway 9 has doubled in two years. Courses of Action: (I) Deploy smart signal timing and expand public shuttle buses along the corridor. (II) Prohibit all private vehicles permanently without providing alternatives.",
        answer: "Only I follows",
        explanation: [
          "Step 1: Signal optimization and public transit directly ease congestion practically.",
          "Step 2: Blanket prohibition without alternatives creates severe hardship -> invalid.",
        ],
      },
      {
        number: 5,
        question: "Statement: 'Take this umbrella if you step out; dark clouds are gathering.' Assumptions: (I) Dark clouds indicate likely rain. (II) An umbrella protects against rain.",
        answer: "Both I and II are implicit",
        explanation: [
          "Step 1: Advising an umbrella because of dark clouds implicitly assumes dark clouds foretell rain (I) and umbrellas shelter users from rain (II).",
        ],
      },
      {
        number: 6,
        question: "Statement: Government schools in City M reported a 15% drop in attendance during summer heatwaves. Conclusion: (I) Severe heat affects student attendance in City M. (II) Private schools had 100% attendance.",
        answer: "Only I follows",
        explanation: [
          "Step 1: Attendance drop during heatwaves directly supports I.",
          "Step 2: Nothing is stated about private schools -> II is outside scope.",
        ],
      },
    ],
  },
  {
    section: "Logical Reasoning Questions",
    order: 12,
    title: "Cubes and Cuboids",
    pdfFile: "TCS_NQT_Logical_12_Cubes_and_Cuboids.pdf",
    diagramType: "painted_cube",
    concepts: [
      {
        heading: "Painted Cube Slicing Formulas",
        points: [
          "If a large painted cube of side L is cut into smaller cubes of side l, let n = L / l. Total small cubes = n^3.",
          "Minimum cuts along 3 axes to create n * n * n pieces = 3 * (n - 1) cuts.",
          "For a cuboid of dimensions p * q * r small cubes, generalize corners = 8, edges = 4*(p-2 + q-2 + r-2), faces = 2*((p-2)(q-2) + (q-2)(r-2) + (p-2)(r-2)), inner = (p-2)(q-2)(r-2).",
        ],
      },
    ],
    formulas: [
      { title: "3 Faces Painted (Corners)", formula: "8  (always 8 for n >= 2)" },
      { title: "2 Faces Painted (Edges)", formula: "12 * (n - 2)" },
      { title: "1 Face Painted (Centers)", formula: "6 * (n - 2)^2" },
      { title: "0 Faces Painted (Inner)", formula: "(n - 2)^3" },
    ],
    examples: [
      {
        title: "Worked Example: 4x4x4 Painted Cube",
        problem: "A 12 cm cube is painted red on all faces and cut into 3 cm cubes. How many small cubes have exactly 2 faces painted?",
        steps: [
          "n = 12 / 3 = 4.",
          "Cubes with 2 faces painted = 12 * (n - 2) = 12 * (4 - 2) = 24.",
        ],
        answer: "24",
      },
    ],
    questions: [
      {
        number: 1,
        question: "A 5 x 5 x 5 painted cube is cut into 125 unit cubes. How many unit cubes have NO face painted?",
        answer: "27",
        explanation: [
          "Step 1: n = 5.",
          "Step 2: 0 faces painted = (n - 2)^3 = (5 - 2)^3 = 3^3 = 27.",
        ],
      },
      {
        number: 2,
        question: "In the same 5 x 5 x 5 painted cube, how many unit cubes have AT LEAST TWO faces painted?",
        answer: "44",
        explanation: [
          "Step 1: Exactly 3 faces painted = 8.",
          "Step 2: Exactly 2 faces painted = 12 * (5 - 2) = 36.",
          "Step 3: At least 2 faces = 8 + 36 = 44.",
        ],
      },
      {
        number: 3,
        question: "What is the minimum number of straight cuts needed to divide a large cube into 64 identical smaller cubes?",
        answer: "9 cuts",
        explanation: [
          "Step 1: 64 = 4^3 -> n = 4 divisions along each of 3 axes.",
          "Step 2: Cuts needed = 3 * (4 - 1) = 9 cuts.",
        ],
      },
      {
        number: 4,
        question: "How many unit cubes in a painted 4 x 4 x 4 cube have EXACTLY ONE face painted?",
        answer: "24",
        explanation: [
          "Step 1: n = 4.",
          "Step 2: 1 face painted = 6 * (4 - 2)^2 = 6 * 4 = 24.",
        ],
      },
      {
        number: 5,
        question: "A cuboid of size 4 cm x 3 cm x 3 cm is painted on all faces and cut into 1 cm cubes. How many 1 cm cubes have 0 faces painted?",
        answer: "2",
        explanation: [
          "Step 1: Inner unpainted block dimensions = (4 - 2) * (3 - 2) * (3 - 2) = 2 * 1 * 1 = 2 cubes.",
        ],
      },
      {
        number: 6,
        question: "If opposite faces of a 3 x 3 x 3 cube are painted Red (top/bottom), Blue (front/back), and Green (left/right), how many unit cubes have BOTH Red and Blue (and NO Green)?",
        answer: "4",
        explanation: [
          "Step 1: Only the middle (non-corner) cube on each of the 4 edges shared by Red and Blue has strictly Red + Blue.",
          "Step 2: 4 edges * (3 - 2) = 4 cubes.",
        ],
      },
    ],
  },
  {
    section: "Logical Reasoning Questions",
    order: 13,
    title: "Direction Sense",
    pdfFile: "TCS_NQT_Logical_13_Direction_Sense.pdf",
    diagramType: "direction_compass",
    concepts: [
      {
        heading: "8-Direction Compass & Coordinate Vector Method",
        points: [
          "Track movement using (X, Y) coordinates: North (+Y), South (-Y), East (+X), West (-X).",
          "Right turn = +90 deg clockwise (North -> East -> South -> West); Left turn = -90 deg anti-clockwise (North -> West -> South -> East).",
          "Shortest (straight-line) distance from start (0, 0) to (X, Y) is ALWAYS sqrt(X^2 + Y^2).",
        ],
      },
      {
        heading: "Shadow Problems (Morning vs Evening Sun)",
        points: [
          "Sunrise (Morning): Sun is in the EAST -> ALL shadows fall toward the WEST.",
          "Sunset (Evening): Sun is in the WEST -> ALL shadows fall toward the EAST.",
          "At 12:00 noon directly overhead, vertical poles cast negligible/no horizontal shadow.",
        ],
      },
    ],
    formulas: [
      { title: "Shortest Distance", formula: "D = sqrt((X_final)^2 + (Y_final)^2)" },
      { title: "Turn Cancellation", formula: "Left + Right = 0 deg   |   2 Left or 2 Right = 180 deg (Opposite)" },
    ],
    examples: [
      {
        title: "Worked Example: Morning Shadow Direction",
        problem: "One morning after sunrise, Amit and Rohan stood facing each other. Amit's shadow fell directly to Rohan's right. Which direction was Amit facing?",
        steps: [
          "In the morning, Sun is East -> all shadows fall WEST.",
          "Since shadow fell to Rohan's right, Rohan's right = West -> Rohan faces SOUTH.",
          "Since Amit faces Rohan, Amit faces NORTH.",
        ],
        answer: "North",
      },
    ],
    questions: [
      {
        number: 1,
        question: "A person walks 10 m North, turns right and walks 6 m, turns right and walks 2 m. How far and in what direction is he from the starting point?",
        answer: "10 m, North-East",
        explanation: [
          "Step 1: North (+10 Y) -> East (+6 X) -> South (-2 Y).",
          "Step 2: Net X = +6, Net Y = 10 - 2 = +8.",
          "Step 3: Distance = sqrt(6^2 + 8^2) = 10 m, direction = North-East.",
        ],
      },
      {
        number: 2,
        question: "A man faces North-West. He turns 90 deg clockwise, then 180 deg anti-clockwise, then another 90 deg anti-clockwise. Which direction does he face now?",
        answer: "South-East",
        explanation: [
          "Step 1: Net rotation = +90 - 180 - 90 = -180 deg (directly opposite).",
          "Step 2: Opposite of North-West is South-East.",
        ],
      },
      {
        number: 3,
        question: "If North-East becomes West and South-East becomes North, what does South become?",
        answer: "North-East",
        explanation: [
          "Step 1: North-East rotates +135 deg anti-clockwise to reach West.",
          "Step 2: Rotating South +135 deg anti-clockwise gives North-East.",
        ],
      },
      {
        number: 4,
        question: "City B is 5 km East of A. City C is 12 km North of B. Find the shortest straight-line distance from A to C.",
        answer: "13 km",
        explanation: [
          "Step 1: Right triangle with legs 5 km and 12 km.",
          "Step 2: AC = sqrt(5^2 + 12^2) = sqrt(169) = 13 km.",
        ],
      },
      {
        number: 5,
        question: "At 5:00 PM (evening), Seema observes her shadow falling directly behind her. Which direction is she facing?",
        answer: "West",
        explanation: [
          "Step 1: At 5 PM, Sun is in the West, so shadows fall East.",
          "Step 2: Since her shadow is behind her (East), she faces West.",
        ],
      },
      {
        number: 6,
        question: "Karan walks 6 km South from his home, then turns left and walks 8 km. How far and in what direction is he from his home?",
        answer: "10 km, South-East",
        explanation: [
          "Step 1: 6 km South (-6 Y), turning left from South faces East -> 8 km East (+8 X).",
          "Step 2: Distance = sqrt(8^2 + 6^2) = sqrt(64 + 36) = 10 km, South-East.",
        ],
      },
    ],
  },
  {
    section: "Logical Reasoning Questions",
    order: 14,
    title: "Seating Arrangement",
    pdfFile: "TCS_NQT_Logical_14_Seating_Arrangement.pdf",
    diagramType: "seating_circle",
    concepts: [
      {
        heading: "Linear & Circular Orientation Rules",
        points: [
          "Circular facing CENTER: Left = Clockwise, Right = Anti-clockwise.",
          "Circular facing OUTSIDE: Left = Anti-clockwise, Right = Clockwise (exact opposite!).",
          "Always place definite/opposite clues FIRST (e.g., 'A sits 2nd to right of B'), and resolve conditional clues via 2 branch diagrams if needed.",
        ],
      },
      {
        heading: "Parallel Rows & Words Like 'Who' vs 'And'",
        points: [
          "'A sits left of B who faces North' -> 'who' ALWAYS refers to the immediately preceding person (B).",
          "'A sits left of B and faces South' -> 'and' refers back to the primary subject (A).",
        ],
      },
    ],
    formulas: [
      { title: "Circle Facing Center", formula: "Left = Clockwise   |   Right = Anti-clockwise" },
    ],
    examples: [
      {
        title: "Worked Example: 6 Friends in a Circle",
        problem: "Six friends A, B, C, D, E, F sit in a circle facing center. A is opposite D. B is immediately right of A. C is opposite B. E sits immediately left of D. Who sits immediately left of A?",
        steps: [
          "Place A at 6 o'clock -> D is opposite at 12 o'clock.",
          "Right of A (anti-clockwise) is 4 o'clock = B -> C opposite B is at 10 o'clock.",
          "Left of D (clockwise from 12) is 2 o'clock = E -> remaining seat 8 o'clock (clockwise / left of A) must be F.",
        ],
        answer: "F",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Five friends P, Q, R, S, T sit in a row facing North. T sits at an extreme end. P sits 2nd to the right of Q. R sits immediately between P and T. If Q sits at the extreme left end, who sits in the middle?",
        answer: "P",
        explanation: [
          "Step 1: Positions 1..5 left-to-right: Pos 1 = Q.",
          "Step 2: P is 2nd right of Q -> Pos 3 = P (middle!).",
          "Step 3: T at extreme right Pos 5, R between P and T -> Pos 4 = R, Pos 2 = S -> Order: Q, S, P, R, T.",
        ],
      },
      {
        number: 2,
        question: "Six people A, B, C, D, E, F sit around a circular table facing center. E sits opposite B. F sits immediately between E and A. C sits opposite F. A sits opposite D. Who sits immediately left of A?",
        answer: "B",
        explanation: [
          "Step 1: Place E at 12 o'clock -> B is opposite at 6 o'clock.",
          "Step 2: Going clockwise from E(12): place F at 2 o'clock and A at 4 o'clock (so F is between E and A).",
          "Step 3: C opposite F sits at 8 o'clock, and D opposite A sits at 10 o'clock.",
          "Step 4: Left of A (4 o'clock, moving clockwise) is B at 6 o'clock.",
        ],
      },
      {
        number: 3,
        question: "Eight people sit around a circle facing center. If P is 3rd to the right of Q, what is Q's position relative to P?",
        answer: "3rd to the left of P",
        explanation: [
          "Step 1: Moving 3 steps right (anti-clockwise) from Q reaches P.",
          "Step 2: Reversing 3 steps left (clockwise) from P reaches Q.",
        ],
      },
      {
        number: 4,
        question: "Six students sit in two parallel rows of 3 each, Row 1 facing South (L, M, N) and Row 2 facing North (X, Y, Z). L faces X. N sits at the right end of Row 1 (from Row 1's perspective). Y sits at an end and does NOT face N. Who faces N?",
        answer: "Z",
        explanation: [
          "Step 1: Row 1 faces South, so its right end is the viewer's LEFT end -> N is at viewer-left.",
          "Step 2: Row 2 faces North: ends are viewer-left (facing N) and viewer-right. Since Y does not face N, Y is at viewer-right.",
          "Step 3: Remaining spots for L/M and X/Z: L faces X -> M must sit at viewer-middle or viewer-right, so Z sits opposite N.",
        ],
      },
      {
        number: 5,
        question: "Four friends A, B, C, D sit at the four corners of a square table facing center. A is diagonally opposite C. B sits immediately left of A. Who sits immediately right of C?",
        answer: "B",
        explanation: [
          "Step 1: Left of A (clockwise) = B. Opposite A is C -> B lies between A and C on the clockwise side from A.",
          "Step 2: From C (facing center), moving anti-clockwise (right) goes straight back to B.",
        ],
      },
      {
        number: 6,
        question: "In a straight North-facing line of 7 friends, M sits 4th from left, K sits 2nd to the left of M, and R sits 3rd to the right of K. Where is R from the left end?",
        answer: "5th from left",
        explanation: [
          "Step 1: M = 4. K = 4 - 2 = 2nd from left.",
          "Step 2: R = K + 3 = 2 + 3 = 5th from left.",
        ],
      },
    ],
  },
];
