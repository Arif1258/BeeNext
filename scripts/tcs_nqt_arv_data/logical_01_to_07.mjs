export default [
  {
    section: "Logical Reasoning Questions",
    order: 1,
    title: "Clocks",
    pdfFile: "TCS_NQT_Logical_01_Clocks.pdf",
    diagramType: "clock_angles",
    concepts: [
      {
        heading: "Hand Speeds & Relative Motion",
        points: [
          "Minute hand completes 360 deg in 60 min -> 6 deg/min. Hour hand completes 360 deg in 12 hours -> 0.5 deg/min (30 deg/hr).",
          "Relative speed of minute hand over hour hand = 6 - 0.5 = 5.5 deg/min (11/2 deg/min).",
          "Angle between hands at H hours M minutes: theta = |30*H - 5.5*M| (take 360 - theta for the reflex angle if asked for smaller/acute).",
        ],
      },
      {
        heading: "Coinciding, Straight & Right Angles / Faulty Clocks",
        points: [
          "Hands coincide (0 deg) 11 times in 12 hours and 22 times in 24 hours (skipping 12:00-1:00 overlap once around 12).",
          "Hands are opposite (180 deg) 11 times in 12 hours (22 times/day); hands are at right angles (90 deg) 22 times in 12 hours (44 times/day).",
          "Correct clock coincidence interval is 65 5/11 minutes (= 720/11 min). Faster intervals mean the clock gains time; slower means it loses time.",
        ],
      },
    ],
    formulas: [
      { title: "Angle Between Hands", formula: "Angle = |30 * H - (11/2) * M|  (smaller angle = min(Angle, 360 - Angle))" },
      { title: "Time for Given Angle theta", formula: "M = (2 / 11) * (30 * H +/- theta)" },
      { title: "Faulty Clock Rate", formula: "Correct Interval = 65 5/11 min = 720 / 11 min" },
    ],
    examples: [
      {
        title: "Worked Example: Hands Coinciding Between 4 and 5",
        problem: "At what time between 4 and 5 o'clock do the minute and hour hands coincide?",
        steps: [
          "Set H = 4 and theta = 0: M = (2/11) * (30 * 4) = 240 / 11 = 21 9/11 minutes.",
          "Hands coincide at 4 : 21 9/11.",
        ],
        answer: "21 9/11 minutes past 4",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Find the smaller angle between the hour hand and minute hand at 3:40.",
        answer: "130 degrees",
        explanation: [
          "Step 1: Apply |30*H - 5.5*M| with H = 3, M = 40.",
          "Step 2: |30*3 - 5.5*40| = |90 - 220| = 130 degrees.",
        ],
      },
      {
        number: 2,
        question: "At what time between 7 and 8 o'clock are the hands of a clock in a straight line but NOT together (180 degrees apart)?",
        answer: "5 5/11 minutes past 7",
        explanation: [
          "Step 1: M = (2/11) * (30*7 - 180) = (2/11) * (210 - 180) = 60/11 = 5 5/11 minutes.",
          "Step 2: (Choosing +180 gives >60 min, which falls past 8.) Answer: 7 : 5 5/11.",
        ],
      },
      {
        number: 3,
        question: "How many times in 24 hours do the hands of a clock form a 90-degree angle?",
        answer: "44 times",
        explanation: [
          "Step 1: Hands make 90 deg twice almost every hour, except around 2-4 and 8-10 where 3:00 and 9:00 are shared -> 22 times in 12 hours.",
          "Step 2: In 24 hours = 22 * 2 = 44 times.",
        ],
      },
      {
        number: 4,
        question: "A watch gains 5 seconds every 3 minutes and is set right at 7:00 AM. What time will it show at 4:00 PM on the same day?",
        answer: "4:15 PM",
        explanation: [
          "Step 1: Elapsed correct time from 7:00 AM to 4:00 PM = 9 hours = 540 minutes.",
          "Step 2: Gain per 3 min is 5 sec -> total gain = (540 / 3) * 5 = 180 * 5 = 900 seconds = 15 minutes.",
          "Step 3: Faulty clock shows 4:15 PM.",
        ],
      },
      {
        number: 5,
        question: "If a clock shows 8:15 in a mirror, what is the actual time?",
        answer: "3:45",
        explanation: [
          "Step 1: Mirror image time = 11:60 - Shown time.",
          "Step 2: 11:60 - 8:15 = 3:45.",
        ],
      },
      {
        number: 6,
        question: "Through what angle does the hour hand move from 12:00 noon to 3:20 PM?",
        answer: "100 degrees",
        explanation: [
          "Step 1: Total minutes elapsed = 3 * 60 + 20 = 200 minutes.",
          "Step 2: Hour hand speed = 0.5 deg/min -> angle = 200 * 0.5 = 100 degrees.",
        ],
      },
    ],
  },
  {
    section: "Logical Reasoning Questions",
    order: 2,
    title: "Calendar",
    pdfFile: "TCS_NQT_Logical_02_Calendar.pdf",
    concepts: [
      {
        heading: "Odd Days & Leap Year Criteria",
        points: [
          "Odd days = remainder when total days are divided by 7. Every 7 days brings back the same weekday.",
          "Ordinary year (365 days) = 52 weeks + 1 odd day. Leap year (366 days) = 52 weeks + 2 odd days.",
          "Century years (divisible by 100) are leap years ONLY if divisible by 400 (e.g., 1600, 2000 are leap; 1900, 2100 are NOT).",
        ],
      },
      {
        heading: "Century Odd Days & Calendar Repetition",
        points: [
          "Odd days per century: 100 yrs = 5, 200 yrs = 3, 300 yrs = 1, 400 yrs = 0.",
          "Weekday cycle codes: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat.",
          "Calendar repetition shortcuts: leap year repeats after 28 years; leap+1 after 6 years; leap+2 or leap+3 after 11 years (within same 400-yr structure without non-leap century break).",
        ],
      },
    ],
    formulas: [
      { title: "Century Odd Days", formula: "100 yrs -> 5  |  200 yrs -> 3  |  300 yrs -> 1  |  400 yrs -> 0" },
      { title: "Month Odd Days (Normal/Leap)", formula: "Jan=3, Feb=0/1, Mar=3, Apr=2, May=3, Jun=2, Jul=3, Aug=3, Sep=2, Oct=3, Nov=2, Dec=3" },
    ],
    examples: [
      {
        title: "Worked Example: Weekday of 15 August 1947",
        problem: "What day of the week was 15 August 1947?",
        steps: [
          "Completed years = 1946 = 1600 (0) + 300 (1) + 46 years.",
          "In 46 years: floor(46/4) = 11 leap + 35 ordinary = 22 + 35 = 57 odd days == 1 (mod 7).",
          "Months in 1947 up to Aug 15: Jan(3)+Feb(0)+Mar(3)+Apr(2)+May(3)+Jun(2)+Jul(3)+15(1) = 17 == 3 (mod 7).",
          "Total odd days = 0 + 1 + 1 + 3 = 5 -> Friday.",
        ],
        answer: "Friday",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Today is Monday. What day of the week will it be after 61 days?",
        answer: "Saturday",
        explanation: [
          "Step 1: Odd days in 61 days = 61 mod 7 = 5.",
          "Step 2: Monday + 5 days = Saturday.",
        ],
      },
      {
        number: 2,
        question: "What day of the week was 26 January 1950?",
        answer: "Thursday",
        explanation: [
          "Step 1: Completed years = 1949 = 1600(0) + 300(1) + 49 years.",
          "Step 2: In 49 years: 12 leap + 37 ordinary -> 24 + 37 = 61 odd days == 5 (mod 7).",
          "Step 3: Jan 26 adds 26 mod 7 = 5 odd days. Total = 0 + 1 + 5 + 5 = 11 == 4 (mod 7) -> Thursday.",
        ],
      },
      {
        number: 3,
        question: "Which year after 2023 has the exact same calendar as the year 2023?",
        answer: "2034",
        explanation: [
          "Step 1: 2023 is Leap + 3 (2020 + 3).",
          "Step 2: A Leap + 3 year repeats after 11 years -> 2023 + 11 = 2034.",
        ],
      },
      {
        number: 4,
        question: "If 1 January 2024 was a Monday, what day of the week was 1 January 2025?",
        answer: "Wednesday",
        explanation: [
          "Step 1: 2024 is a leap year (February has 29 days), contributing 2 odd days.",
          "Step 2: Monday + 2 days = Wednesday.",
        ],
      },
      {
        number: 5,
        question: "Which of the following years is NOT a leap year: 1600, 1800, 2000, 2400?",
        answer: "1800",
        explanation: [
          "Step 1: Century years must be divisible by 400 to be leap years.",
          "Step 2: 1800 / 400 leaves remainder 200 -> NOT a leap year.",
        ],
      },
      {
        number: 6,
        question: "In an ordinary year, which two months start on the exact same day of the week as March?",
        answer: "February and November",
        explanation: [
          "Step 1: Odd days between Feb 1 and Mar 1 = 28 mod 7 = 0 -> same weekday.",
          "Step 2: Odd days from Mar 1 to Nov 1 = 3(Mar)+2(Apr)+3(May)+2(Jun)+3(Jul)+3(Aug)+2(Sep)+3(Oct) = 21 == 0 (mod 7).",
        ],
      },
    ],
  },
  {
    section: "Logical Reasoning Questions",
    order: 3,
    title: "Blood Relations",
    pdfFile: "TCS_NQT_Logical_03_Blood_Relations.pdf",
    diagramType: "blood_tree",
    concepts: [
      {
        heading: "Family Tree Notation & Generation Levels",
        points: [
          "Draw clear family trees vertically by generation: grandparents (+2), parents/aunts/uncles (+1), self/siblings/cousins (0), children (-1).",
          "Use (+) for Male, (-) for Female, (=) for Married Couple, and horizontal line (--) for Siblings.",
          "NEVER assume gender from a person's name alone unless explicitly defined by relationship words (e.g., brother, mother, aunt).",
        ],
      },
      {
        heading: "Coded & Pointing-to-Person Problems",
        points: [
          "For pointing puzzles ('Pointing to a photograph, X said...'), break phrases backward starting from 'MY' (the speaker).",
          "For coded expressions (A + B means A is father of B), scan symbol-by-symbol paying careful attention to left-to-right vs right-to-left definitions.",
        ],
      },
    ],
    formulas: [
      { title: "Key Terms", formula: "Brother-in-law = Sister's husband or Spouse's brother | Sibling's child = Nephew/Niece" },
      { title: "Maternal vs Paternal", formula: "Paternal = Father's side   |   Maternal = Mother's side" },
    ],
    examples: [
      {
        title: "Worked Example: Pointing Puzzle",
        problem: "Pointing to a man on stage, Priya says, 'He is the only son of the father of my mother.' How is the man related to Priya?",
        steps: [
          "Priya's mother's father = Priya's maternal grandfather.",
          "Only son of maternal grandfather = Priya's maternal uncle (Mama).",
        ],
        answer: "Maternal Uncle",
      },
    ],
    questions: [
      {
        number: 1,
        question: "A is B's sister. C is B's mother. D is C's father. E is D's mother. How is A related to D?",
        answer: "Granddaughter",
        explanation: [
          "Step 1: C is mother of both A and B; A is female (sister).",
          "Step 2: D is father of C -> D is maternal grandfather of A -> A is D's granddaughter.",
        ],
      },
      {
        number: 2,
        question: "If P + Q means P is the father of Q, P - Q means P is the mother of Q, and P * Q means P is the brother of Q, what does A + B * C - D mean for A's relation to D?",
        answer: "Maternal Grandfather",
        explanation: [
          "Step 1: C - D -> C is mother of D.",
          "Step 2: B * C -> B is brother of C.",
          "Step 3: A + B -> A is father of B (and thus father of C) -> A is D's maternal grandfather.",
        ],
      },
      {
        number: 3,
        question: "Introducing a boy, a girl said, 'He is the son of the daughter of the father of my uncle.' How is the boy related to the girl?",
        answer: "Brother",
        explanation: [
          "Step 1: Father of girl's uncle = girl's grandfather.",
          "Step 2: Daughter of grandfather = girl's mother (assuming no aunt specified in direct clue).",
          "Step 3: Son of girl's mother = Brother.",
        ],
      },
      {
        number: 4,
        question: "In a family of 6 members P, Q, R, S, T, U: P and Q are a married couple (P is male). S is the only son of R, who is the brother of P. T is the sister of S. Q is daughter-in-law of U, whose husband has died. How is U related to T?",
        answer: "Grandmother",
        explanation: [
          "Step 1: U is mother of P (since Q is U's daughter-in-law and U's husband died -> U is female).",
          "Step 2: R is P's brother, and T is daughter of R -> U is T's paternal grandmother.",
        ],
      },
      {
        number: 5,
        question: "Pointing to a photo, Rohit said, 'I have no brother or sister, but that man's father is my father's son.' Whose photo is it?",
        answer: "His son's photograph",
        explanation: [
          "Step 1: 'My father's son' with no siblings means Rohit himself.",
          "Step 2: That man's father = Rohit -> the man in the photo is Rohit's son.",
        ],
      },
      {
        number: 6,
        question: "X and Y are brothers. R is the father of Y. S is the brother of T, and T is the maternal uncle of X. How is T related to R?",
        answer: "Brother-in-law",
        explanation: [
          "Step 1: X and Y are sons of R. T is maternal uncle of X -> T is brother of R's wife.",
          "Step 2: Wife's brother is R's brother-in-law.",
        ],
      },
    ],
  },
  {
    section: "Logical Reasoning Questions",
    order: 4,
    title: "Analogy",
    pdfFile: "TCS_NQT_Logical_04_Analogy.pdf",
    concepts: [
      {
        heading: "Semantic, Letter & Number Analogy Categories",
        points: [
          "Word analogies test exact relationship types: Synonym/Antonym, Tool-Worker, Study-Subject, Unit-Quantity, Animal-Habitat/Young, Part-Whole.",
          "Number analogies commonly test n^2 +/- k, n^3 +/- n, prime jumps, digit-sum/digit-product transforms, or ratio scaling.",
          "Letter analogies test alphabetical forward/backward shifts (A=1..Z=26) or opposite-letter pairs (A-Z, B-Y, sum=27).",
        ],
      },
    ],
    formulas: [
      { title: "Opposite Letter Rule", formula: "Pos(Letter) + Pos(Opposite) = 27   [e.g., A(1) <-> Z(26), C(3) <-> X(24)]" },
      { title: "Common Number Pattern", formula: "Check: n^3 - n, n^2 + n, digit sum, prime offset, or factor product" },
    ],
    examples: [
      {
        title: "Worked Example: Cube Pattern Analogy",
        problem: "5 : 130 :: 6 : ?",
        steps: [
          "Observe 5^3 + 5 = 125 + 5 = 130.",
          "Apply n^3 + n to 6: 6^3 + 6 = 216 + 6 = 222.",
        ],
        answer: "222",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Thermometer : Temperature :: Barometer : ?",
        answer: "Atmospheric Pressure",
        explanation: [
          "Step 1: A thermometer measures temperature.",
          "Step 2: A barometer measures atmospheric pressure.",
        ],
      },
      {
        number: 2,
        question: "6 : 42 :: 9 : ?",
        answer: "90",
        explanation: [
          "Step 1: Relationship is n : n * (n + 1) -> 6 * 7 = 42.",
          "Step 2: For 9: 9 * 10 = 90.",
        ],
      },
      {
        number: 3,
        question: "ACE : FHJ :: OQS : ?",
        answer: "TVX",
        explanation: [
          "Step 1: Each letter shifts +5 forward: A(1)->F(6), C(3)->H(8), E(5)->J(10).",
          "Step 2: O(15)+5 = T(20), Q(17)+5 = V(22), S(19)+5 = X(24) -> TVX.",
        ],
      },
      {
        number: 4,
        question: "Ornithology : Birds :: Entomology : ?",
        answer: "Insects",
        explanation: [
          "Step 1: Ornithology is the scientific study of birds.",
          "Step 2: Entomology is the scientific study of insects.",
        ],
      },
      {
        number: 5,
        question: "24 : 60 :: 120 : ?",
        answer: "210",
        explanation: [
          "Step 1: 24 = 3^3 - 3, 60 = 4^3 - 4, 120 = 5^3 - 5.",
          "Step 2: Next term = 6^3 - 6 = 216 - 6 = 210 (or 120 * 7/4 = 210).",
        ],
      },
      {
        number: 6,
        question: "CAT : XZG :: DOG : ?",
        answer: "WLT",
        explanation: [
          "Step 1: Opposite pairs (sum = 27): C(3)<->X(24), A(1)<->Z(26), T(20)<->G(7).",
          "Step 2: D(4)<->W(23), O(15)<->L(12), G(7)<->T(20) -> WLT.",
        ],
      },
    ],
  },
  {
    section: "Logical Reasoning Questions",
    order: 5,
    title: "Coding and Decoding",
    pdfFile: "TCS_NQT_Logical_05_Coding_and_Decoding.pdf",
    concepts: [
      {
        heading: "Alphabet Positions & Cipher Mechanisms",
        points: [
          "Memorize EJOTY (5, 10, 15, 20, 25) to retrieve any letter rank instantaneously.",
          "Common patterns: constant shift (+k/-k), alternating shift (+1, -2, +3...), reverse word before shifting, pairwise/half-word swaps, or opposite letters (27 - pos).",
          "In number-word coding, check direct positions, reverse positions (27 - pos), sum of letters, or vowel/consonant rules.",
        ],
      },
      {
        heading: "Sentence / Fictitious Language Substitution",
        points: [
          "Compare two coded sentences sharing exactly ONE common word: the unique shared code word maps directly to that word.",
        ],
      },
    ],
    formulas: [
      { title: "EJOTY Anchor", formula: "E=5, J=10, O=15, T=20, Y=25   |   Opposite = 27 - Rank" },
    ],
    examples: [
      {
        title: "Worked Example: Reverse + Shift Cipher",
        problem: "If 'MIND' is coded as 'KGLB', how is 'ARGUE' coded?",
        steps: [
          "Each letter shifts -2 backward: M->K, I->G, N->L, D->B.",
          "Apply -2 to ARGUE: A(-2)=Y, R(-2)=P, G(-2)=E, U(-2)=S, E(-2)=C.",
        ],
        answer: "YPESC",
      },
    ],
    questions: [
      {
        number: 1,
        question: "If 'COMPUTER' is written as 'RFUVQNPC', how is 'MEDICINE' written in the same code?",
        answer: "EOJDJEFM",
        explanation: [
          "Step 1: Keep ends reversed or inspect pattern: C->C? Reverse 'COMPUTER' -> 'RETUPMOC'. Shift inner letters +1 and swap ends? Wait: R(last)->R? No: reverse is R E T U P M O C -> R (+0)=R, E(+1)=F, T(+1)=U, U(+1)=V, P(+1)=Q, M(+1)=N, O(+1)=P, C(+0)=C!",
          "Step 2: Reverse 'MEDICINE' -> 'ENICIDEM'. Keep first E and last M, shift middle +1: O, J, D, J, E, F -> EOJDJEFM.",
        ],
      },
      {
        number: 2,
        question: "In a code, 'GO' = 32 and 'SHE' = 49. Find the code for 'SOME'.",
        answer: "56",
        explanation: [
          "Step 1: Using reverse positions (Z=1..A=26): G(20) + O(12) = 32.",
          "Step 2: Check SHE: S(8) + H(19) + E(22) = 49.",
          "Step 3: SOME = S(8) + O(12) + M(14) + E(22) = 56.",
        ],
      },
      {
        number: 3,
        question: "If 'pit na som' means 'bring me water', 'na jo tod' means 'water is life', and 'tub od pit' means 'give me toy', what is the code for 'bring'?",
        answer: "som",
        explanation: [
          "Step 1: Comparing 1st & 2nd gives 'na' = 'water'.",
          "Step 2: Comparing 1st & 3rd gives 'pit' = 'me'.",
          "Step 3: Remaining word in 1st sentence: 'som' = 'bring'.",
        ],
      },
      {
        number: 4,
        question: "If 'WHITE' is coded as 23-8-9-20-5, how is 'BLACK' coded?",
        answer: "2-12-1-3-11",
        explanation: [
          "Step 1: Each letter maps directly to its alphabetical rank (A=1..Z=26).",
          "Step 2: B=2, L=12, A=1, C=3, K=11 -> 2-12-1-3-11.",
        ],
      },
      {
        number: 5,
        question: "If 'blue' is called 'green', 'green' is called 'white', 'white' is called 'red', and 'red' is called 'yellow', what is the colour of milk in this code?",
        answer: "red",
        explanation: [
          "Step 1: The actual colour of milk is white.",
          "Step 2: According to the rule, 'white' is called 'red'.",
        ],
      },
      {
        number: 6,
        question: "If 'DELHI' is coded as 'EDMGJ', how is 'NEPAL' coded?",
        answer: "ODQZM",
        explanation: [
          "Step 1: Pattern is alternating +1, -1: D+1=E, E-1=D, L+1=M, H-1=G, I+1=J.",
          "Step 2: Apply +1, -1 to NEPAL: N+1=O, E-1=D, P+1=Q, A-1=Z, L+1=M -> ODQZM.",
        ],
      },
    ],
  },
  {
    section: "Logical Reasoning Questions",
    order: 6,
    title: "Puzzles",
    pdfFile: "TCS_NQT_Logical_06_Puzzles.pdf",
    concepts: [
      {
        heading: "Grid Elimination & Constraint Propagation",
        points: [
          "Build a structured grid/table with entities as rows and attributes (city, profession, floor, color, day) as columns.",
          "Lock in all direct positive facts first, cross out negative clues, and deduce remaining cells via mutual exclusion.",
          "For floor/building puzzles, number floors bottom-up (Floor 1 = ground, Floor N = top) consistently.",
        ],
      },
      {
        heading: "Sequential Comparison & Scheduling",
        points: [
          "Use inequality chains (A > B > C) for heights, weights, ranks, or ages.",
          "Verify EVERY given constraint against your completed assignment before picking the final answer.",
        ],
      },
    ],
    formulas: [
      { title: "Rank Counting", formula: "Total = Rank_Left + Rank_Right - 1" },
    ],
    examples: [
      {
        title: "Worked Example: Ordering Puzzle",
        problem: "Five friends P, Q, R, S, T scored distinct marks. P scored more than T only. Q scored less than S only. Who scored the median (3rd highest) marks?",
        steps: [
          "Q scored less than S only -> order starts S > Q > ...",
          "P scored more than T only -> order ends ... > P > T.",
          "Only R remains for the middle slot: S > Q > R > P > T -> Median scorer is R.",
        ],
        answer: "R",
      },
    ],
    questions: [
      {
        number: 1,
        question: "In a row of 40 students, Ravi is 14th from the left end. What is his rank from the right end?",
        answer: "27th",
        explanation: [
          "Step 1: Rank_Right = Total - Rank_Left + 1.",
          "Step 2: 40 - 14 + 1 = 27th.",
        ],
      },
      {
        number: 2,
        question: "Four friends A, B, C, D live on floors 1 to 4 (1 = ground). A lives immediately below D. C does not live on an odd floor, and B does not live adjacent to C. Who lives on Floor 1?",
        answer: "B",
        explanation: [
          "Step 1: Even floors are 2 and 4. If C = Floor 4, B cannot be on 3 -> B could be 1 or 2; A immediately below D forces (D,A) = (3,2), so B = Floor 1.",
          "Step 2: Check C = Floor 2: B cannot be on 1 or 3, so B = Floor 4, then (D,A) cannot sit adjacently on remaining {1, 3} -> invalid. Thus Floor 1 = B.",
        ],
      },
      {
        number: 3,
        question: "Three closed boxes hold Apples, Oranges, and Mixed (Apples & Oranges), ALL labeled incorrectly. You pick one fruit from the box labeled 'Mixed' and get an Apple. What is inside the box labeled 'Oranges'?",
        answer: "Mixed (both Apples and Oranges)",
        explanation: [
          "Step 1: Since every label is wrong, 'Mixed' cannot contain Mixed -> pulling an Apple means 'Mixed' box holds only Apples.",
          "Step 2: Remaining labels are 'Apples' and 'Oranges' for contents {Oranges, Mixed}.",
          "Step 3: Since 'Oranges' cannot hold Oranges, 'Oranges' holds Mixed (and 'Apples' holds Oranges).",
        ],
      },
      {
        number: 4,
        question: "Among five parcels P, Q, R, S, T of different weights: Q is heavier than R and T; S is lighter than P only; T is not the lightest. Which parcel is the lightest?",
        answer: "R",
        explanation: [
          "Step 1: S is lighter than P only -> P > S > (Q, R, T).",
          "Step 2: Q > R and Q > T, and T is not lightest -> R must be lightest (P > S > Q > T > R).",
        ],
      },
      {
        number: 5,
        question: "Six lectures M, N, O, P, Q, R occur Monday to Saturday (one/day). O is on Thursday. M is immediately before P. N is neither on Monday nor Friday. R is on Wednesday. If Q is on Monday, which day is P?",
        answer: "Saturday",
        explanation: [
          "Step 1: Fixed slots: Mon=Q, Wed=R, Thu=O. Remaining slots: Tue, Fri, Sat for M, P, N.",
          "Step 2: Since M and P are consecutive, they must take Fri and Sat (Mon/Wed blocked around Tue) -> M=Fri, P=Sat, N=Tue (valid since N not Mon/Fri).",
        ],
      },
      {
        number: 6,
        question: "A snail climbs 3 m up a 10 m wall during the day and slips 2 m down each night. On which day does it reach the top?",
        answer: "Day 8",
        explanation: [
          "Step 1: Net gain per full day-night cycle = 3 - 2 = 1 m.",
          "Step 2: After 7 cycles (end of Night 7), snail reaches 7 m. On Day 8, climbing +3 m reaches 10 m and escapes without slipping.",
        ],
      },
    ],
  },
  {
    section: "Logical Reasoning Questions",
    order: 7,
    title: "Dice",
    pdfFile: "TCS_NQT_Logical_07_Dice.pdf",
    diagramType: "dice_net",
    concepts: [
      {
        heading: "Standard vs General Dice",
        points: [
          "Standard Dice: opposite faces ALWAYS sum to 7 (1<->6, 2<->5, 3<->4), and NO two adjacent faces sum to 7.",
          "General Dice: opposite faces need not sum to 7; if two adjacent faces sum to 7, it is guaranteed to be a General Dice.",
        ],
      },
      {
        heading: "One-Common-Face, Two-Common-Face & Unfolded Nets",
        points: [
          "One common face: rotate clockwise from the common face in both views; matching positions are opposite each other!",
          "Two common faces: the remaining 3rd faces in the two views are strictly opposite each other.",
          "In any unfolded 2D cube net, alternate squares along a straight strip (skipping 1 square between them) fold to become opposite faces.",
        ],
      },
    ],
    formulas: [
      { title: "Standard Dice Rule", formula: "Opposite Sum = 7  (1<->6, 2<->5, 3<->4)" },
      { title: "Cube Folding", formula: "2 faces cannot appear together on any view if they are opposite in the net" },
    ],
    examples: [
      {
        title: "Worked Example: One Common Face Clockwise Rule",
        problem: "View 1 shows (2, 4, 6) and View 2 shows (2, 3, 5). Find the face opposite 4.",
        steps: [
          "Common face is 2. Clockwise from 2 in View 1: 2 -> 4 -> 6.",
          "Clockwise from 2 in View 2: 2 -> 3 -> 5.",
          "Aligning positions: 4 <-> 3 and 6 <-> 5 (and 2 <-> 1).",
        ],
        answer: "3",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Two views of a dice show faces (1, 3, 5) and (1, 4, 6) clockwise around face 1 respectively: 1->3->5 and 1->4->6. Which number is opposite to 3?",
        answer: "4",
        explanation: [
          "Step 1: One common face is 1.",
          "Step 2: Writing clockwise from 1: (3, 5) vs (4, 6) -> 3 is opposite 4, and 5 is opposite 6.",
        ],
      },
      {
        number: 2,
        question: "View 1 shows faces (2, 5, 6) and View 2 shows faces (4, 5, 6). Which face is opposite to 2?",
        answer: "4",
        explanation: [
          "Step 1: Two faces (5 and 6) are common between the views.",
          "Step 2: By the two-common-face rule, the remaining faces 2 and 4 are opposite each other.",
        ],
      },
      {
        number: 3,
        question: "If a standard dice has 2 on top and 3 on the front face, what number is on the bottom face?",
        answer: "5",
        explanation: [
          "Step 1: In a standard dice, opposite faces sum to 7.",
          "Step 2: Bottom = 7 - 2 = 5.",
        ],
      },
      {
        number: 4,
        question: "In a straight cross-shaped net, a horizontal strip has 4 squares labeled A, B, C, D left-to-right, with E above B and F below B. Which face is opposite to B?",
        answer: "D",
        explanation: [
          "Step 1: In a linear strip A-B-C-D, skipping 1 square gives opposite pairs: A <-> C and B <-> D.",
          "Step 2: Side flaps E and F fold onto the remaining opposite pair E <-> F.",
        ],
      },
      {
        number: 5,
        question: "Three positions of a dice show (1, 2, 3), (3, 4, 5), and (5, 6, 1) with 3 appearing adjacent to 1, 2, 4, 5. What face is opposite 3?",
        answer: "6",
        explanation: [
          "Step 1: Faces visible adjacent to 3 are 1, 2, 4, and 5.",
          "Step 2: The only remaining face out of {1..6} is 6 -> 6 is opposite 3.",
        ],
      },
      {
        number: 6,
        question: "When a cube has letters P, Q, R, S, T, U such that P is opposite S, Q is opposite T, and R is opposite U, which triplet of faces CANNOT meet at a corner: (P, Q, R), (P, T, U), (S, Q, T), or (R, S, Q)?",
        answer: "(S, Q, T)",
        explanation: [
          "Step 1: Faces meeting at a vertex must all be adjacent (none can be opposite pairs).",
          "Step 2: Since Q and T are opposite, (S, Q, T) cannot share a corner.",
        ],
      },
    ],
  },
];
