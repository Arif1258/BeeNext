export default [
  {
    section: "Quantitative Aptitude Questions",
    order: 10,
    title: "Mixtures and Alligation",
    pdfFile: "TCS_NQT_Quant_10_Mixtures_and_Alligation.pdf",
    diagramType: "alligation_cross",
    concepts: [
      {
        heading: "Alligation Rule & Weighted Average",
        points: [
          "Alligation mixes two ingredients of prices/concentrations C (cheaper) and D (dearer) to obtain a mean value M (C < M < D).",
          "Ratio of cheaper quantity to dearer quantity equals (D - M) : (M - C).",
          "Always keep units identical across C, M, D (all cost prices, all selling prices, or all percentage concentrations).",
        ],
      },
      {
        heading: "Repeated Replacement Formula",
        points: [
          "When X litres are drawn from V litres of pure liquid and replaced by water repeatedly N times, remaining pure liquid = V * (1 - X/V)^N.",
          "If different volumes X1, X2 are replaced, multiply sequentially: V * (1 - X1/V) * (1 - X2/V).",
        ],
      },
    ],
    formulas: [
      { title: "Alligation Ratio", formula: "Qty(Cheaper) / Qty(Dearer) = (D - M) / (M - C)" },
      { title: "Weighted Mean", formula: "M = (w1*v1 + w2*v2) / (w1 + w2)" },
      { title: "Repeated Replacement", formula: "Pure_Remaining = V * (1 - X / V)^N" },
    ],
    examples: [
      {
        title: "Worked Example: Mixing Two Tea Varieties",
        problem: "In what ratio must tea costing Rs. 60/kg be mixed with tea costing Rs. 90/kg so the mixture costs Rs. 72/kg?",
        steps: [
          "Cheaper C = 60, Dearer D = 90, Mean M = 72.",
          "Ratio = (90 - 72) : (72 - 60) = 18 : 12 = 3 : 2.",
        ],
        answer: "3 : 2",
      },
    ],
    questions: [
      {
        number: 1,
        question: "A 40-litre container holds pure milk. 4 litres are drawn out and replaced with water. This operation is done twice in total. How much milk remains?",
        answer: "32.4 litres",
        explanation: [
          "Step 1: V = 40, X = 4, N = 2.",
          "Step 2: Milk left = 40 * (1 - 4/40)^2 = 40 * (0.9)^2 = 40 * 0.81 = 32.4 litres.",
        ],
      },
      {
        number: 2,
        question: "How many kg of salt at Rs. 42/kg must be mixed with 25 kg of salt at Rs. 24/kg so that selling the mixture at Rs. 40/kg yields a 25% profit?",
        answer: "20 kg",
        explanation: [
          "Step 1: Mean cost price M = 40 / 1.25 = Rs. 32/kg.",
          "Step 2: Alligation ratio (Cheaper 24 : Dearer 42) = (42 - 32) : (32 - 24) = 10 : 8 = 5 : 4.",
          "Step 3: 5 parts = 25 kg -> 1 part = 5 kg -> Dearer (4 parts) = 20 kg.",
        ],
      },
      {
        number: 3,
        question: "Vessel A has milk and water in ratio 4 : 1 and Vessel B has them in ratio 3 : 2. Equal quantities from both are mixed. Find the resulting ratio of milk to water.",
        answer: "7 : 3",
        explanation: [
          "Step 1: Both totals equal 5 units (4+1 and 3+2), so equal volumes already match scale.",
          "Step 2: Milk = 4 + 3 = 7; Water = 1 + 2 = 3 -> Ratio = 7 : 3.",
        ],
      },
      {
        number: 4,
        question: "In a 60-litre mixture of milk and water in ratio 2 : 1, how much water must be added to reverse the ratio to 1 : 2?",
        answer: "60 litres",
        explanation: [
          "Step 1: Initially Milk = 40 L and Water = 20 L.",
          "Step 2: Milk remains 40 L. For ratio 1 : 2, final Water = 80 L.",
          "Step 3: Water added = 80 - 20 = 60 litres.",
        ],
      },
      {
        number: 5,
        question: "How many litres of water (Rs. 0) must be added to 30 litres of milk costing Rs. 50/litre so the mixture is worth Rs. 37.50/litre?",
        answer: "10 litres",
        explanation: [
          "Step 1: By alligation: Water(0) vs Milk(50) around Mean 37.50.",
          "Step 2: Water : Milk = (50 - 37.5) : (37.5 - 0) = 12.5 : 37.5 = 1 : 3.",
          "Step 3: For 30 L milk, water = 30 / 3 = 10 litres.",
        ],
      },
      {
        number: 6,
        question: "Two acid solutions of 30% and 50% concentration are mixed to get 40 litres of 45% solution. How much of the 50% solution is used?",
        answer: "30 litres",
        explanation: [
          "Step 1: Ratio (30% : 50%) = (50 - 45) : (45 - 30) = 5 : 15 = 1 : 3.",
          "Step 2: 50% solution = (3 / 4) * 40 = 30 litres.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 11,
    title: "Algebra",
    pdfFile: "TCS_NQT_Quant_11_Algebra.pdf",
    concepts: [
      {
        heading: "Algebraic Identities & Reciprocal Shortcuts",
        points: [
          "Standard identities like (a+b)^2, a^2 - b^2, (a+b)^3, and a^3 + b^3 + c^3 - 3abc eliminate brute expansion.",
          "When x + 1/x = k, square to get x^2 + 1/x^2 = k^2 - 2 and cube to get x^3 + 1/x^3 = k^3 - 3k.",
          "If a + b + c = 0, then a^3 + b^3 + c^3 = 3abc.",
        ],
      },
      {
        heading: "Linear & Quadratic Equations",
        points: [
          "For ax^2 + bx + c = 0, discriminant D = b^2 - 4ac determines real distinct (D > 0), equal (D = 0), or complex (D < 0) roots.",
          "Sum of roots = -b/a and product of roots = c/a.",
          "A pair of linear equations a1x + b1y = c1 and a2x + b2y = c2 has a unique solution when a1/a2 != b1/b2.",
        ],
      },
    ],
    formulas: [
      { title: "Quadratic Roots", formula: "x = (-b +/- sqrt(b^2 - 4ac)) / (2a)  |  alpha + beta = -b/a, alpha*beta = c/a" },
      { title: "Reciprocal Squares/Cubes", formula: "If x + 1/x = k => x^2 + 1/x^2 = k^2 - 2  |  x^3 + 1/x^3 = k^3 - 3k" },
      { title: "Cube Identity", formula: "a^3 + b^3 = (a + b)(a^2 - ab + b^2)" },
    ],
    examples: [
      {
        title: "Worked Example: Zero Sum Cubes",
        problem: "Evaluate (15)^3 + (-9)^3 + (-6)^3 without computing full cubes.",
        steps: [
          "Let a = 15, b = -9, c = -6. Check a + b + c = 15 - 9 - 6 = 0.",
          "Therefore a^3 + b^3 + c^3 = 3abc = 3 * 15 * (-9) * (-6) = 45 * 54 = 2430.",
        ],
        answer: "2430",
      },
    ],
    questions: [
      {
        number: 1,
        question: "If x + 1/x = 5, find the value of x^2 + 1/x^2 and x^3 + 1/x^3.",
        answer: "23 and 110",
        explanation: [
          "Step 1: x^2 + 1/x^2 = 5^2 - 2 = 25 - 2 = 23.",
          "Step 2: x^3 + 1/x^3 = 5^3 - 3(5) = 125 - 15 = 110.",
        ],
      },
      {
        number: 2,
        question: "If alpha and beta are roots of 2x^2 - 7x + 3 = 0, find the value of alpha^2 + beta^2.",
        answer: "37/4",
        explanation: [
          "Step 1: alpha + beta = 7/2 and alpha * beta = 3/2.",
          "Step 2: alpha^2 + beta^2 = (alpha + beta)^2 - 2*alpha*beta = 49/4 - 3 = 37/4.",
        ],
      },
      {
        number: 3,
        question: "For what value of k does the system 3x + 4y = 7 and 6x + ky = 15 have NO solution?",
        answer: "k = 8",
        explanation: [
          "Step 1: Parallel lines (no solution) satisfy a1/a2 = b1/b2 != c1/c2.",
          "Step 2: 3/6 = 4/k -> k = 8, and 4/8 != 7/15 holds.",
        ],
      },
      {
        number: 4,
        question: "Find the value of k so that x^2 - 6x + k = 0 has two equal real roots.",
        answer: "k = 9",
        explanation: [
          "Step 1: Equal roots occur when discriminant D = b^2 - 4ac = 0.",
          "Step 2: (-6)^2 - 4(1)(k) = 0 -> 36 = 4k -> k = 9.",
        ],
      },
      {
        number: 5,
        question: "If a + b = 9 and ab = 20, find the value of a^3 + b^3.",
        answer: "189",
        explanation: [
          "Step 1: a^3 + b^3 = (a + b)^3 - 3ab(a + b).",
          "Step 2: 9^3 - 3(20)(9) = 729 - 540 = 189.",
        ],
      },
      {
        number: 6,
        question: "Solve for x: (x - 2)^2 + (y + 3)^2 = 0 for real numbers x and y; find x + y.",
        answer: "-1",
        explanation: [
          "Step 1: Sum of squares of real numbers is zero only if each term is zero.",
          "Step 2: x = 2 and y = -3 -> x + y = 2 + (-3) = -1.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 12,
    title: "Trigonometry, Heights and Distances",
    pdfFile: "TCS_NQT_Quant_12_Trigonometry_Heights_and_Distances.pdf",
    diagramType: "trigonometry_triangle",
    concepts: [
      {
        heading: "Standard Trigonometric Ratios & Identities",
        points: [
          "In a right triangle: sin = Opp/Hyp, cos = Adj/Hyp, tan = Opp/Adj.",
          "Fundamental identities: sin^2(A) + cos^2(A) = 1; 1 + tan^2(A) = sec^2(A); 1 + cot^2(A) = csc^2(A).",
          "Complementary pairs: sin(90 - A) = cos(A), tan(90 - A) = cot(A), sec(90 - A) = csc(A).",
        ],
      },
      {
        heading: "Angle of Elevation & Depression Shortcuts",
        points: [
          "Angle of elevation is measured UPWARD from horizontal eye level; angle of depression is measured DOWNWARD (equal to alternate interior elevation).",
          "Standard 30-60-90 ratio (Opp:Adj:Hyp) = 1 : sqrt(3) : 2; 45-45-90 ratio = 1 : 1 : sqrt(2).",
          "For two observations alpha and beta along the same line toward height H: d = H * (cot(alpha) - cot(beta)).",
        ],
      },
    ],
    formulas: [
      { title: "Standard Values (30/45/60)", formula: "tan(30)=1/sqrt(3)  |  tan(45)=1  |  tan(60)=sqrt(3)  |  sin(30)=1/2" },
      { title: "Two-Angle Distance", formula: "d = H * (cot(alpha) - cot(beta))  [for beta > alpha]" },
    ],
    examples: [
      {
        title: "Worked Example: Tower Shadow",
        problem: "A vertical pole 12 m high casts a shadow 12*sqrt(3) m long on level ground. Find the Sun's angle of elevation.",
        steps: [
          "tan(theta) = Height / Shadow = 12 / (12 * sqrt(3)) = 1 / sqrt(3).",
          "Since tan(30 deg) = 1 / sqrt(3), theta = 30 degrees.",
        ],
        answer: "30 degrees",
      },
    ],
    questions: [
      {
        number: 1,
        question: "The angle of elevation of the top of a tower from a point 30 m away from its base is 60 degrees. Find the height of the tower.",
        answer: "30*sqrt(3) m (approx 51.96 m)",
        explanation: [
          "Step 1: tan(60) = Height / 30.",
          "Step 2: Height = 30 * sqrt(3) m.",
        ],
      },
      {
        number: 2,
        question: "If sin(theta) + cos(theta) = sqrt(2), find the value of tan(theta) + cot(theta) for acute theta.",
        answer: "2",
        explanation: [
          "Step 1: Square both sides: sin^2 + cos^2 + 2*sin*cos = 2 -> 1 + 2*sin*cos = 2 -> sin*cos = 1/2.",
          "Step 2: tan + cot = sin/cos + cos/sin = 1 / (sin*cos) = 2.",
        ],
      },
      {
        number: 3,
        question: "From the top of a 60 m cliff, the angles of depression of two ships directly east of it are 30 deg and 45 deg. Find the distance between the ships.",
        answer: "60*(sqrt(3) - 1) m",
        explanation: [
          "Step 1: Closer ship distance = 60 * cot(45) = 60 m.",
          "Step 2: Farther ship distance = 60 * cot(30) = 60*sqrt(3) m.",
          "Step 3: Distance between ships = 60*sqrt(3) - 60 = 60*(sqrt(3) - 1) m.",
        ],
      },
      {
        number: 4,
        question: "Evaluate: sin(35 deg) / cos(55 deg) + tan(40 deg) * tan(50 deg).",
        answer: "2",
        explanation: [
          "Step 1: sin(35) = cos(90 - 35) = cos(55), so first term = 1.",
          "Step 2: tan(50) = cot(40), so tan(40)*cot(40) = 1.",
          "Step 3: Sum = 1 + 1 = 2.",
        ],
      },
      {
        number: 5,
        question: "If sec(A) + tan(A) = 4, find the value of sec(A) - tan(A).",
        answer: "1/4 (0.25)",
        explanation: [
          "Step 1: Use identity sec^2(A) - tan^2(A) = 1 = (sec + tan)(sec - tan).",
          "Step 2: sec(A) - tan(A) = 1 / 4 = 0.25.",
        ],
      },
      {
        number: 6,
        question: "A 10 m ladder leans against a wall making an angle of 30 degrees with the ground. How high up the wall does the ladder reach?",
        answer: "5 m",
        explanation: [
          "Step 1: Height / Ladder = sin(30 deg) = 1/2.",
          "Step 2: Height = 10 * (1/2) = 5 m.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 13,
    title: "Progressions",
    pdfFile: "TCS_NQT_Quant_13_Progressions.pdf",
    concepts: [
      {
        heading: "Arithmetic Progression (AP)",
        points: [
          "An AP has a constant common difference d between consecutive terms: a, a + d, a + 2d, ...",
          "When selecting 3 AP terms whose sum is given, use (a - d), a, (a + d) so d cancels immediately.",
          "The average of an AP equals (First Term + Last Term) / 2, which also equals the middle term for an odd number of terms.",
        ],
      },
      {
        heading: "Geometric Progression (GP) & Means",
        points: [
          "A GP has a constant common ratio r between consecutive terms: a, a*r, a*r^2, ...",
          "For |r| < 1, the infinite geometric series converges to a / (1 - r).",
          "Arithmetic Mean (AM) >= Geometric Mean (GM) >= Harmonic Mean (HM), and GM^2 = AM * HM for two positive numbers.",
        ],
      },
    ],
    formulas: [
      { title: "AP Formulas", formula: "T_n = a + (n - 1)*d   |   S_n = (n/2)*[2a + (n - 1)*d] = (n/2)*(first + last)" },
      { title: "GP Formulas", formula: "T_n = a * r^(n - 1)   |   S_n = a*(r^n - 1)/(r - 1)   |   S_inf = a / (1 - r)" },
      { title: "Means", formula: "AM = (a+b)/2   |   GM = sqrt(ab)   |   HM = 2ab / (a+b)" },
    ],
    examples: [
      {
        title: "Worked Example: Infinite Bouncing Ball",
        problem: "Find the sum of the infinite geometric series 12 + 6 + 3 + 1.5 + ...",
        steps: [
          "First term a = 12, common ratio r = 6 / 12 = 1/2 (< 1).",
          "S_inf = a / (1 - r) = 12 / (1 - 0.5) = 12 / 0.5 = 24.",
        ],
        answer: "24",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Find the 15th term and sum of first 15 terms of the AP: 3, 7, 11, 15, ...",
        answer: "T_15 = 59, S_15 = 465",
        explanation: [
          "Step 1: a = 3, d = 4. T_15 = 3 + 14 * 4 = 59.",
          "Step 2: S_15 = (15 / 2) * (3 + 59) = (15 * 62) / 2 = 15 * 31 = 465.",
        ],
      },
      {
        number: 2,
        question: "The sum of 3 numbers in an AP is 24 and their product is 440. Find the numbers.",
        answer: "5, 8, 11",
        explanation: [
          "Step 1: Let terms be a - d, a, a + d. Sum = 3a = 24 -> a = 8.",
          "Step 2: Product (8 - d)*8*(8 + d) = 440 -> 64 - d^2 = 55 -> d^2 = 9 -> d = 3.",
          "Step 3: Numbers are 5, 8, 11.",
        ],
      },
      {
        number: 3,
        question: "Find the 6th term of a GP whose 2nd term is 6 and 5th term is 162.",
        answer: "486",
        explanation: [
          "Step 1: T5 / T2 = r^3 = 162 / 6 = 27 -> r = 3.",
          "Step 2: T6 = T5 * r = 162 * 3 = 486.",
        ],
      },
      {
        number: 4,
        question: "How many 2-digit numbers are divisible by 7?",
        answer: "13",
        explanation: [
          "Step 1: Smallest 2-digit multiple = 14, largest = 98, d = 7.",
          "Step 2: n = (98 - 14)/7 + 1 = 84/7 + 1 = 12 + 1 = 13.",
        ],
      },
      {
        number: 5,
        question: "For two positive numbers, AM = 10 and GM = 8. Find their Harmonic Mean (HM).",
        answer: "6.4",
        explanation: [
          "Step 1: Use GM^2 = AM * HM.",
          "Step 2: 64 = 10 * HM -> HM = 6.4.",
        ],
      },
      {
        number: 6,
        question: "Find the sum of all odd numbers between 10 and 50.",
        answer: "600",
        explanation: [
          "Step 1: Sequence is 11, 13, ..., 49 -> n = (49 - 11)/2 + 1 = 20 terms.",
          "Step 2: Sum = (20 / 2) * (11 + 49) = 10 * 60 = 600.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 14,
    title: "Ages",
    pdfFile: "TCS_NQT_Quant_14_Ages.pdf",
    concepts: [
      {
        heading: "Constant Age Difference Principle",
        points: [
          "The age difference between any two people NEVER changes with time (past, present, or future).",
          "Scale ratios from different years so the difference in ratio parts becomes equal.",
          "If present age is x, then t years ago it was x - t and n years ahead it will be x + n.",
        ],
      },
      {
        heading: "Average Age Shifts",
        points: [
          "When everyone in a group ages by K years, the group average increases by exactly K.",
          "Total age of N people = Average Age * N.",
        ],
      },
    ],
    formulas: [
      { title: "Difference Invariance", formula: "Age_A(t) - Age_B(t) = Constant for all years t" },
      { title: "Future Average", formula: "Avg(after t years) = Present Avg + t" },
    ],
    examples: [
      {
        title: "Worked Example: Equalizing Ratio Differences",
        problem: "Present ages of A and B are in ratio 4 : 5. After 6 years the ratio becomes 5 : 6. Find A's present age.",
        steps: [
          "Difference in both ratios is 1 unit (5 - 4 = 1 and 6 - 5 = 1), so 1 unit corresponds to 6 years.",
          "A's present age = 4 * 6 = 24 years.",
        ],
        answer: "24 years",
      },
    ],
    questions: [
      {
        number: 1,
        question: "The sum of ages of a father and son is 50 years. 5 years ago, the father was 7 times as old as the son. Find the son's present age.",
        answer: "10 years",
        explanation: [
          "Step 1: 5 years ago, sum of their ages = 50 - 10 = 40 years.",
          "Step 2: Ratio 7 : 1 -> 8 parts = 40 -> 1 part = 5 years (son's age 5 years ago).",
          "Step 3: Son's present age = 5 + 5 = 10 years.",
        ],
      },
      {
        number: 2,
        question: "Ratio of present ages of P and Q is 3 : 4. Four years ago, the ratio was 5 : 7. Find Q's present age.",
        answer: "32 years",
        explanation: [
          "Step 1: Make ratio differences equal: 3:4 has diff 1, 5:7 has diff 2 -> scale 3:4 to 6:8.",
          "Step 2: Shift from 5:7 to 6:8 is +1 unit = 4 years.",
          "Step 3: Q's present age = 8 * 4 = 32 years.",
        ],
      },
      {
        number: 3,
        question: "The average age of 5 family members 3 years ago was 18 years. A baby was born in the family, and the average age of all 6 members today is still 18 years. Find the baby's present age.",
        answer: "3 years",
        explanation: [
          "Step 1: Sum of the 5 older members today = 5 * (18 + 3) = 105 years.",
          "Step 2: Sum of all 6 members today = 6 * 18 = 108 years.",
          "Step 3: Baby's present age = 108 - 105 = 3 years.",
        ],
      },
      {
        number: 4,
        question: "A father told his son, 'I was as old as you are at present at the time of your birth.' If the father is 38 years old now, what was the son's age 5 years back?",
        answer: "14 years",
        explanation: [
          "Step 1: Let son's present age = x. When son was born (x years ago), father was x, so father's present age = 2x.",
          "Step 2: 2x = 38 -> x = 19 years.",
          "Step 3: Son's age 5 years ago = 19 - 5 = 14 years.",
        ],
      },
      {
        number: 5,
        question: "Ten years ago A was half of B in age. If the ratio of their present ages is 3 : 4, what is the sum of their present ages?",
        answer: "35 years",
        explanation: [
          "Step 1: Let present ages be 3x and 4x.",
          "Step 2: (3x - 10) = 0.5 * (4x - 10) -> 6x - 20 = 4x - 10 -> 2x = 10 -> x = 5.",
          "Step 3: Total present ages = 3x + 4x = 7 * 5 = 35 years.",
        ],
      },
      {
        number: 6,
        question: "Ram is 2 years older than Shyam, and Shyam is twice as old as Bharat. If total ages of Ram, Shyam, and Bharat is 27, how old is Shyam?",
        answer: "10 years",
        explanation: [
          "Step 1: Let Bharat = x, Shyam = 2x, Ram = 2x + 2.",
          "Step 2: 5x + 2 = 27 -> 5x = 25 -> x = 5 -> Shyam = 2 * 5 = 10 years.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 15,
    title: "Profit and Loss",
    pdfFile: "TCS_NQT_Quant_15_Profit_and_Loss.pdf",
    concepts: [
      {
        heading: "CP, SP, Profit, Loss & Marked Price",
        points: [
          "Profit% and Loss% are ALWAYS computed on Cost Price (CP) unless explicitly stated otherwise.",
          "Discount% is ALWAYS computed on Marked Price (MP): SP = MP * (1 - d/100).",
          "CP to MP direct link: CP / MP = (100 - Discount%) / (100 + Profit%).",
        ],
      },
      {
        heading: "False Weights & Same-SP Rule",
        points: [
          "When two items are sold at the same SP, one at x% profit and the other at x% loss, there is ALWAYS an overall loss of (x^2 / 100)%.",
          "Dishonest dealer using w_used instead of w_true at CP: Profit% = ((w_true - w_used) / w_used) * 100.",
        ],
      },
    ],
    formulas: [
      { title: "SP from CP", formula: "SP = CP * (100 + P%) / 100   |   SP = CP * (100 - L%) / 100" },
      { title: "Successive Discounts", formula: "Net Discount% = d1 + d2 - (d1 * d2) / 100" },
      { title: "CP to MP Ratio", formula: "CP / MP = (100 - Discount%) / (100 + Profit%)" },
    ],
    examples: [
      {
        title: "Worked Example: CP to MP Shortcut",
        problem: "A shopkeeper wants 20% profit after giving a 20% discount. By what percentage above CP should he mark the goods?",
        steps: [
          "CP / MP = (100 - 20) / (100 + 20) = 80 / 120 = 2 / 3.",
          "Markup% above CP = ((3 - 2) / 2) * 100 = 50%.",
        ],
        answer: "50% above CP",
      },
    ],
    questions: [
      {
        number: 1,
        question: "If the cost price of 15 articles equals the selling price of 12 articles, find the profit percentage.",
        answer: "25%",
        explanation: [
          "Step 1: Let CP of 1 article = Rs. 1 -> CP of 12 = Rs. 12, SP of 12 = CP of 15 = Rs. 15.",
          "Step 2: Profit% = ((15 - 12) / 12) * 100 = 25%.",
        ],
      },
      {
        number: 2,
        question: "By selling an article for Rs. 540, a trader incurs a 10% loss. At what price must he sell it to earn a 20% profit?",
        answer: "Rs. 720",
        explanation: [
          "Step 1: 90% of CP = 540 -> CP = 600.",
          "Step 2: Required SP = 120% of 600 = Rs. 720.",
        ],
      },
      {
        number: 3,
        question: "A merchant sells two watches for Rs. 1980 each, gaining 10% on one and losing 10% on the other. Find the net percentage profit or loss.",
        answer: "1% Loss",
        explanation: [
          "Step 1: Equal SP with +x% and -x% always produces loss of (x^2 / 100)%.",
          "Step 2: Loss% = (10^2 / 100)% = 1%.",
        ],
      },
      {
        number: 4,
        question: "Find the single equivalent discount for successive discounts of 20% and 15%.",
        answer: "32%",
        explanation: [
          "Step 1: Net discount = 20 + 15 - (20 * 15)/100 = 35 - 3 = 32%.",
        ],
      },
      {
        number: 5,
        question: "A dishonest grocer claims to sell rice at cost price but uses an 800 g weight for 1 kg. Find his profit percentage.",
        answer: "25%",
        explanation: [
          "Step 1: Profit% = ((1000 - 800) / 800) * 100.",
          "Step 2: (200 / 800) * 100 = 25%.",
        ],
      },
      {
        number: 6,
        question: "Marked price of a fan is Rs. 1500. Two successive discounts of 10% and 10% are offered. Find the final selling price.",
        answer: "Rs. 1215",
        explanation: [
          "Step 1: SP = 1500 * 0.90 * 0.90 = 1500 * 0.81 = Rs. 1215.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 16,
    title: "Simplification",
    pdfFile: "TCS_NQT_Quant_16_Simplification.pdf",
    concepts: [
      {
        heading: "VBODMAS Priority Order",
        points: [
          "Evaluate strictly in order: V (Vinculum / bar), B (Brackets: (), {}, []), O (Of / Orders), D & M (Division & Multiplication left-to-right), A & S (Addition & Subtraction left-to-right).",
          "Always resolve 'of' BEFORE division: 12 / 3 of 2 = 12 / 6 = 2 (NOT 4 * 2).",
          "In stacked continued fractions, simplify strictly from bottom-most denominator upward.",
        ],
      },
      {
        heading: "Surds, Indices & Decimal Rounding",
        points: [
          "Index laws: a^m * a^n = a^(m+n); a^m / a^n = a^(m-n); (a^m)^n = a^(mn); a^0 = 1.",
          "For non-terminating repeating decimal 0.abab... = ab / 99; 0.abbb... = (ab - a) / 90.",
          "Use algebraic factorization (e.g., a^2 - b^2) before multiplying large decimals.",
        ],
      },
    ],
    formulas: [
      { title: "VBODMAS", formula: "Vinculum -> Brackets -> Of/Powers -> Division/Multiplication -> Addition/Subtraction" },
      { title: "Difference of Squares", formula: "a^2 - b^2 = (a - b)(a + b)" },
    ],
    examples: [
      {
        title: "Worked Example: Evaluating Mixed Operators Safely",
        problem: "Simplify: 36 / 6 of 2 + 4 * 3 - 5.",
        steps: [
          "Resolve 'of' first: 6 of 2 = 12.",
          "Next Division & Multiplication: 36 / 12 + 12 - 5 = 3 + 12 - 5 = 10.",
        ],
        answer: "10",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Simplify: (0.87^2 - 0.13^2) / (0.87 - 0.13).",
        answer: "1",
        explanation: [
          "Step 1: Factor numerator: (a^2 - b^2) / (a - b) = a + b.",
          "Step 2: 0.87 + 0.13 = 1.",
        ],
      },
      {
        number: 2,
        question: "Evaluate: 18 - [6 - {4 - (8 - 6 + 3)}].",
        answer: "11",
        explanation: [
          "Step 1: Inner parentheses: 8 - 6 + 3 = 5.",
          "Step 2: Curly braces: 4 - 5 = -1.",
          "Step 3: Square brackets: 6 - (-1) = 7 -> 18 - 7 = 11.",
        ],
      },
      {
        number: 3,
        question: "If (2)^x = 32 and (3)^y = 81, find x^2 + y^2.",
        answer: "41",
        explanation: [
          "Step 1: 32 = 2^5 -> x = 5. 81 = 3^4 -> y = 4.",
          "Step 2: x^2 + y^2 = 25 + 16 = 41.",
        ],
      },
      {
        number: 4,
        question: "Express the repeating decimal 0.363636... as a simplified fraction.",
        answer: "4/11",
        explanation: [
          "Step 1: Two repeating digits -> 36 / 99.",
          "Step 2: Divide numerator and denominator by 9 -> 4/11.",
        ],
      },
      {
        number: 5,
        question: "Simplify: 25% of 480 + 15% of 600 - 10.",
        answer: "200",
        explanation: [
          "Step 1: 25% of 480 = 480 / 4 = 120.",
          "Step 2: 15% of 600 = 90.",
          "Step 3: 120 + 90 - 10 = 200.",
        ],
      },
      {
        number: 6,
        question: "Evaluate: (625)^(0.16) * (625)^(0.09).",
        answer: "5",
        explanation: [
          "Step 1: Combine exponents: (625)^(0.16 + 0.09) = 625^(0.25) = 625^(1/4).",
          "Step 2: 625 = 5^4 -> (5^4)^(1/4) = 5.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 17,
    title: "Simple Interest",
    pdfFile: "TCS_NQT_Quant_17_Simple_Interest.pdf",
    concepts: [
      {
        heading: "Linear Growth Under Simple Interest",
        points: [
          "Simple Interest (SI) is computed strictly on the original Principal P every year; yearly interest remains constant.",
          "Total Amount A = P + SI = P * (1 + R*T / 100).",
          "If a sum becomes N times itself in T years at SI, earned interest is (N - 1)*P, so R = ((N - 1) * 100) / T.",
        ],
      },
      {
        heading: "Split Principal & Equal-Amount Shortcuts",
        points: [
          "When two different amounts A1 and A2 are known after T1 and T2 years, yearly SI = (A2 - A1) / (T2 - T1).",
          "Rate difference effect: changing rate by +dR% for T years adds P * dR * T / 100 extra interest.",
        ],
      },
    ],
    formulas: [
      { title: "Simple Interest", formula: "SI = (P * R * T) / 100   |   Amount A = P + SI" },
      { title: "Doubling/N-Times Rule", formula: "R * T = (N - 1) * 100" },
    ],
    examples: [
      {
        title: "Worked Example: Finding Principal from Two Amounts",
        problem: "A sum amounts to Rs. 750 in 2 years and Rs. 900 in 5 years at Simple Interest. Find the Principal and annual rate.",
        steps: [
          "Interest for (5 - 2) = 3 years = 900 - 750 = Rs. 150 -> 1 year SI = Rs. 50.",
          "SI for 2 years = 2 * 50 = Rs. 100 -> Principal P = 750 - 100 = Rs. 650.",
          "Rate R = (50 * 100) / 650 = 100/13 = 7.69% p.a.",
        ],
        answer: "P = Rs. 650, R = 7.69% p.a.",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Find the simple interest on Rs. 4500 at 8% per annum for 3 years.",
        answer: "Rs. 1080",
        explanation: [
          "Step 1: SI = (4500 * 8 * 3) / 100 = 45 * 24 = Rs. 1080.",
        ],
      },
      {
        number: 2,
        question: "At what rate percent per annum will a sum of money triple itself in 16 years at simple interest?",
        answer: "12.5% p.a.",
        explanation: [
          "Step 1: Use R * T = (N - 1) * 100 with N = 3, T = 16.",
          "Step 2: R * 16 = 200 -> R = 200 / 16 = 12.5% p.a.",
        ],
      },
      {
        number: 3,
        question: "A sum earns Rs. 240 more in 4 years when the annual rate is increased by 2%. Find the principal.",
        answer: "Rs. 3000",
        explanation: [
          "Step 1: Extra SI = (P * 2 * 4) / 100 = 240.",
          "Step 2: 8P = 24000 -> P = Rs. 3000.",
        ],
      },
      {
        number: 4,
        question: "A sum doubles itself in 6 years at SI. In how many years will it become 5 times itself at the same rate?",
        answer: "24 years",
        explanation: [
          "Step 1: Adding 1x interest takes 6 years (to go from 1P to 2P).",
          "Step 2: Becoming 5P requires 4x interest -> 4 * 6 = 24 years.",
        ],
      },
      {
        number: 5,
        question: "Rs. 5000 is split into two parts: one lent at 6% and the other at 9% SI. If total annual interest is Rs. 390, find the sum lent at 6%.",
        answer: "Rs. 2000",
        explanation: [
          "Step 1: Effective rate = (390 / 5000) * 100 = 7.8%.",
          "Step 2: By alligation: (9 - 7.8) : (7.8 - 6) = 1.2 : 1.8 = 2 : 3.",
          "Step 3: 6% part = (2 / 5) * 5000 = Rs. 2000.",
        ],
      },
      {
        number: 6,
        question: "Find the simple interest on Rs. 7300 at 10% p.a. from March 10 to May 22 of the same year (inclusive of May 22, excluding March 10).",
        answer: "Rs. 146",
        explanation: [
          "Step 1: Days = 21 (Mar) + 30 (Apr) + 22 (May) = 73 days = 73/365 = 1/5 year.",
          "Step 2: SI = 7300 * (10/100) * (1/5) = Rs. 146.",
        ],
      },
    ],
  },
];
