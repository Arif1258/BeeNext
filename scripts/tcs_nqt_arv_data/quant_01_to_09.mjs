export default [
  {
    section: "Quantitative Aptitude Questions",
    order: 1,
    title: "Speed, Time and Distance",
    pdfFile: "TCS_NQT_Quant_01_Speed_Time_and_Distance.pdf",
    diagramType: "speed_relative",
    concepts: [
      {
        heading: "Core Relationship & Unit Conversion",
        points: [
          "Speed measures distance covered per unit time. Increasing speed reduces travel time proportionally when distance stays constant.",
          "To convert km/h into m/s, multiply by 5/18. To convert m/s into km/h, multiply by 18/5.",
          "When speed is constant, distance is directly proportional to time (D1 / D2 = T1 / T2). When distance is constant, speed is inversely proportional to time (S1 / S2 = T2 / T1).",
        ],
      },
      {
        heading: "Average Speed, Stoppages & Relative Speed",
        points: [
          "Average speed is ALWAYS Total Distance / Total Time, never the arithmetic mean of speeds (unless time intervals are equal).",
          "Stoppage time per hour = (Speed without stoppages - Speed with stoppages) / Speed without stoppages.",
          "Opposite directions: relative speed = S1 + S2. Same direction: relative speed = |S1 - S2|.",
        ],
      },
    ],
    formulas: [
      { title: "Basic Equations", formula: "Distance = Speed * Time  |  Speed = Distance / Time  |  Time = Distance / Speed" },
      { title: "Equal Distance Avg Speed", formula: "Avg Speed = (2 * S1 * S2) / (S1 + S2)  [for 2 equal stretches]" },
      { title: "Equal Time Avg Speed", formula: "Avg Speed = (S1 + S2) / 2" },
      { title: "Circular Track (2 runners)", formula: "First meeting (opposite) = L / (S1 + S2)  |  (same dir) = L / |S1 - S2|  |  At start = LCM(L/S1, L/S2)" },
    ],
    examples: [
      {
        title: "Worked Example: Average Speed & Late/Early Shortcut",
        problem: "Walking at 4/5 of usual speed, a commuter arrives 15 minutes late. Find the usual travel time.",
        steps: [
          "Let usual speed = S and usual time = T. New speed = (4/5)S, so new time = (5/4)T.",
          "Extra time = (5/4)T - T = T/4 = 15 minutes.",
          "Therefore usual time T = 15 * 4 = 60 minutes = 1 hour.",
        ],
        answer: "60 minutes (1 hour)",
      },
    ],
    questions: [
      {
        number: 1,
        question: "A cyclist travels the first half of a distance at 20 km/h and the second half at 30 km/h. What is the average speed for the entire journey?",
        answer: "24 km/h",
        explanation: [
          "Step 1: Since both stretches cover equal distances, apply the harmonic mean formula.",
          "Step 2: Average speed = (2 * 20 * 30) / (20 + 30) = 1200 / 50 = 24 km/h.",
        ],
      },
      {
        number: 2,
        question: "Excluding stoppages, a bus travels at 54 km/h. Including stoppages, its overall speed drops to 45 km/h. For how many minutes per hour does the bus stop?",
        answer: "10 minutes per hour",
        explanation: [
          "Step 1: Distance lost in 1 hour due to stoppages = 54 - 45 = 9 km.",
          "Step 2: Time needed at normal speed (54 km/h) to cover 9 km = 9 / 54 = 1/6 hour.",
          "Step 3: Convert to minutes: (1/6) * 60 = 10 minutes per hour.",
        ],
      },
      {
        number: 3,
        question: "Two cities A and B are 360 km apart. Car P leaves A at 8:00 AM at 40 km/h toward B. Car Q leaves B at 9:00 AM at 60 km/h toward A. At what time do they meet?",
        answer: "12:12 PM",
        explanation: [
          "Step 1: Between 8:00 AM and 9:00 AM, Car P alone covers 40 * 1 = 40 km.",
          "Step 2: Remaining distance at 9:00 AM = 360 - 40 = 320 km.",
          "Step 3: Relative speed (opposite directions) = 40 + 60 = 100 km/h.",
          "Step 4: Meeting time after 9:00 AM = 320 / 100 = 3.2 hours = 3 hours 12 minutes -> 12:12 PM.",
        ],
      },
      {
        number: 4,
        question: "Convert a speed of 72 km/h into metres per second, and find the distance covered in 25 seconds.",
        answer: "20 m/s, 500 metres",
        explanation: [
          "Step 1: Speed in m/s = 72 * (5 / 18) = 4 * 5 = 20 m/s.",
          "Step 2: Distance = 20 * 25 = 500 metres.",
        ],
      },
      {
        number: 5,
        question: "On a 600 m circular track, two runners start from the same point in the same direction at 8 m/s and 5 m/s. After how long do they meet at the starting point for the first time?",
        answer: "600 seconds (10 minutes)",
        explanation: [
          "Step 1: Lap time of runner 1 = 600 / 8 = 75 seconds.",
          "Step 2: Lap time of runner 2 = 600 / 5 = 120 seconds.",
          "Step 3: First meeting at the start = LCM(75, 120) = 600 seconds = 10 minutes.",
        ],
      },
      {
        number: 6,
        question: "A motorist goes to an office at 40 km/h and returns along the same route at 60 km/h. If the total round-trip time is 5 hours, find the one-way distance.",
        answer: "120 km",
        explanation: [
          "Step 1: Let one-way distance = D km.",
          "Step 2: D/40 + D/60 = 5 -> (3D + 2D)/120 = 5 -> 5D = 600 -> D = 120 km.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 2,
    title: "Number System",
    pdfFile: "TCS_NQT_Quant_02_Number_System.pdf",
    concepts: [
      {
        heading: "Classification, Divisibility & Unit Digit Cycles",
        points: [
          "Integers decompose into primes uniquely (Fundamental Theorem of Arithmetic). Number 1 is neither prime nor composite; 2 is the only even prime.",
          "Divisibility rules: 3 or 9 (digit sum); 4 (last 2 digits); 8 (last 3 digits); 11 (|sum of odd-placed digits - sum of even-placed digits| divisible by 11).",
          "Unit digits of powers repeat in cycles of at most 4: {0, 1, 5, 6} stay constant; {4, 9} cycle with length 2; {2, 3, 7, 8} cycle with length 4.",
        ],
      },
      {
        heading: "Remainders, Trailing Zeros & Factor Counting",
        points: [
          "If N = p1^a * p2^b * p3^c, total divisors = (a + 1)(b + 1)(c + 1).",
          "Trailing zeros in N! equal the exponent of 5 in N!, computed by floor(N/5) + floor(N/25) + floor(N/125) + ...",
          "Remainder theorem: (A * B) mod M = ((A mod M) * (B mod M)) mod M; similarly for addition.",
        ],
      },
    ],
    formulas: [
      { title: "Division Algorithm", formula: "Dividend = (Divisor * Quotient) + Remainder,  0 <= Remainder < Divisor" },
      { title: "Number of Divisors", formula: "tau(N) = (a + 1)(b + 1)... for prime factorization p1^a * p2^b * ..." },
      { title: "Exponent of prime p in N!", formula: "E_p(N!) = floor(N/p) + floor(N/p^2) + floor(N/p^3) + ..." },
      { title: "Sum of 1..N", formula: "Sum = N(N + 1) / 2   |   Sum of squares = N(N + 1)(2N + 1) / 6" },
    ],
    examples: [
      {
        title: "Worked Example: Remainder via Negative Remainder Trick",
        problem: "Find the remainder when 17^25 is divided by 18.",
        steps: [
          "Write 17 == -1 (mod 18).",
          "Then 17^25 == (-1)^25 = -1 (mod 18).",
          "Convert negative remainder to positive: -1 + 18 = 17.",
        ],
        answer: "17",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Find the unit digit of (237)^143 * (418)^92.",
        answer: "8",
        explanation: [
          "Step 1: Cycle of 7 has length 4 (7, 9, 3, 1). 143 mod 4 = 3, so unit digit of 237^143 is 3.",
          "Step 2: Cycle of 8 has length 4 (8, 4, 2, 6). 92 mod 4 = 0 -> 4th power, so unit digit of 418^92 is 6.",
          "Step 3: Product unit digit = (3 * 6) mod 10 = 18 mod 10 = 8.",
        ],
      },
      {
        number: 2,
        question: "How many trailing zeros are there at the end of 125! ?",
        answer: "31",
        explanation: [
          "Step 1: Trailing zeros equal the highest power of 5 dividing 125!.",
          "Step 2: floor(125/5) + floor(125/25) + floor(125/125) = 25 + 5 + 1 = 31.",
        ],
      },
      {
        number: 3,
        question: "Find the total number of positive divisors of 720.",
        answer: "30",
        explanation: [
          "Step 1: Prime factorize 720 = 16 * 9 * 5 = 2^4 * 3^2 * 5^1.",
          "Step 2: Total divisors = (4 + 1)(2 + 1)(1 + 1) = 5 * 3 * 2 = 30.",
        ],
      },
      {
        number: 4,
        question: "What smallest digit should replace * in 5432*7 so that the 6-digit number is divisible by 9?",
        answer: "6",
        explanation: [
          "Step 1: Sum of known digits = 5 + 4 + 3 + 2 + 7 = 21.",
          "Step 2: Next multiple of 9 above 21 is 27. Thus * = 27 - 21 = 6.",
        ],
      },
      {
        number: 5,
        question: "A number when divided by 899 leaves remainder 63. What remainder does it leave when divided by 29?",
        answer: "5",
        explanation: [
          "Step 1: Notice 899 = 29 * 31, so 29 divides 899 completely.",
          "Step 2: Let N = 899k + 63 = 29*(31k) + 29*2 + 5 = 29(31k + 2) + 5.",
          "Step 3: Remainder when divided by 29 is 5.",
        ],
      },
      {
        number: 6,
        question: "Find the remainder when 2^50 is divided by 7.",
        answer: "4",
        explanation: [
          "Step 1: Note 2^3 = 8 == 1 (mod 7).",
          "Step 2: Write 2^50 = (2^3)^16 * 2^2 == 1^16 * 4 = 4 (mod 7).",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 3,
    title: "HCF and LCM",
    pdfFile: "TCS_NQT_Quant_03_HCF_and_LCM.pdf",
    concepts: [
      {
        heading: "Definitions & Euclidean Properties",
        points: [
          "HCF (GCD) is the greatest integer dividing every given number evenly; LCM is the smallest positive integer divisible by every given number.",
          "Two numbers are coprime if their HCF is 1 (even if neither number is prime, e.g., 8 and 15).",
          "When numbers are expressed as powers of primes, HCF takes minimum exponents of common primes; LCM takes maximum exponents of all primes.",
        ],
      },
      {
        heading: "Fraction Rules & Classic Remainder Templates",
        points: [
          "Greatest number dividing a, b, c leaving same remainder r: HCF(|a - b|, |b - c|, |c - a|).",
          "Smallest number leaving remainder r when divided by d1, d2, d3: LCM(d1, d2, d3) + r.",
          "Smallest number leaving remainders r1, r2, r3 with common difference k = d1 - r1 = d2 - r2: LCM(d1, d2, d3) - k.",
        ],
      },
    ],
    formulas: [
      { title: "Two-Number Identity", formula: "HCF(a, b) * LCM(a, b) = a * b  [strictly for 2 numbers]" },
      { title: "HCF of Fractions", formula: "HCF(a/b, c/d) = HCF(a, c) / LCM(b, d)" },
      { title: "LCM of Fractions", formula: "LCM(a/b, c/d) = LCM(a, c) / HCF(b, d)" },
    ],
    examples: [
      {
        title: "Worked Example: Constant Difference Remainder",
        problem: "Find the smallest positive integer which leaves remainders 3, 4, and 5 when divided by 5, 6, and 7 respectively.",
        steps: [
          "Check difference d - r: 5 - 3 = 2, 6 - 4 = 2, 7 - 5 = 2 (constant k = 2).",
          "LCM(5, 6, 7) = 210.",
          "Required smallest number = 210 - 2 = 208.",
        ],
        answer: "208",
      },
    ],
    questions: [
      {
        number: 1,
        question: "The HCF and LCM of two numbers are 12 and 336 respectively. If one number is 84, find the other number.",
        answer: "48",
        explanation: [
          "Step 1: Product of two numbers = HCF * LCM = 12 * 336 = 4032.",
          "Step 2: Second number = 4032 / 84 = 48.",
        ],
      },
      {
        number: 2,
        question: "Find the LCM of 2/3, 4/9, and 8/15.",
        answer: "8/3",
        explanation: [
          "Step 1: LCM of fractions = LCM(numerators) / HCF(denominators).",
          "Step 2: LCM(2, 4, 8) = 8; HCF(3, 9, 15) = 3.",
          "Step 3: Required LCM = 8/3.",
        ],
      },
      {
        number: 3,
        question: "Find the greatest number that divides 43, 91, and 183 leaving the exact same remainder in each case.",
        answer: "4",
        explanation: [
          "Step 1: Compute pairwise differences: |91 - 43| = 48, |183 - 91| = 92, |183 - 43| = 140.",
          "Step 2: Required number = HCF(48, 92, 140).",
          "Step 3: 48 = 4 * 12, 92 = 4 * 23, 140 = 4 * 35 -> HCF = 4.",
        ],
      },
      {
        number: 4,
        question: "Four bells ring at intervals of 6, 8, 12, and 18 seconds. If they toll together at 9:00:00 AM, how many times will they toll together in the next 6 minutes (excluding 9:00:00)?",
        answer: "5 times",
        explanation: [
          "Step 1: Simultaneous toll interval = LCM(6, 8, 12, 18) = 72 seconds.",
          "Step 2: 6 minutes = 360 seconds. Count after start = 360 / 72 = 5 times.",
        ],
      },
      {
        number: 5,
        question: "The sum of two positive integers is 156 and their HCF is 13. How many unordered pairs of such numbers exist?",
        answer: "2 pairs",
        explanation: [
          "Step 1: Let the numbers be 13a and 13b where gcd(a, b) = 1.",
          "Step 2: 13(a + b) = 156 -> a + b = 12.",
          "Step 3: Coprime unordered pairs summing to 12: (1, 11) and (5, 7) -> 2 pairs.",
        ],
      },
      {
        number: 6,
        question: "Find the largest 4-digit number divisible by 12, 15, 18, and 27.",
        answer: "9720",
        explanation: [
          "Step 1: LCM(12, 15, 18, 27) = 540.",
          "Step 2: 9999 / 540 = 18 remainder 279.",
          "Step 3: Largest 4-digit multiple = 9999 - 279 = 9720.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 4,
    title: "Time and Work",
    pdfFile: "TCS_NQT_Quant_04_Time_and_Work.pdf",
    concepts: [
      {
        heading: "LCM Efficiency Method",
        points: [
          "Assume Total Work = LCM of individual completion days so every person's 1-day rate (efficiency) is an integer.",
          "Combined efficiency of workers equals the sum of their individual efficiencies when working together.",
          "If worker A leaves or joins partway, subtract work done during completed days and divide remaining work by active team efficiency.",
        ],
      },
      {
        heading: "Man-Days-Hours & Wage Distribution",
        points: [
          "Chain rule: M1 * D1 * H1 / W1 = M2 * D2 * H2 / W2.",
          "Wages are shared strictly in the ratio of total work performed by each worker (if all work equal days, ratio of efficiencies).",
          "Efficiency is inversely proportional to time taken for the same fixed job.",
        ],
      },
    ],
    formulas: [
      { title: "One-Day Rate", formula: "Rate = Total Work / Time Taken  =>  Total Time = Total Work / Combined Rate" },
      { title: "Pair Combined Time", formula: "T(A + B) = (a * b) / (a + b)  [if A takes a days, B takes b days]" },
      { title: "Chain Rule", formula: "(M1 * D1 * H1) / W1 = (M2 * D2 * H2) / W2" },
    ],
    examples: [
      {
        title: "Worked Example: Alternating Days",
        problem: "A completes a job in 10 days and B in 15 days. Working on alternate days starting with A, in how many days is the work finished?",
        steps: [
          "Total Work = LCM(10, 15) = 30 units. A's rate = 3/day, B's rate = 2/day.",
          "In 2 days (A + B), work done = 3 + 2 = 5 units.",
          "To complete 30 units: 30 / 5 = 6 cycles of 2 days = 12 days.",
        ],
        answer: "12 days",
      },
    ],
    questions: [
      {
        number: 1,
        question: "A alone takes 12 days and B alone takes 18 days to complete a task. Together they finish it and earn Rs. 1500. What is A's share?",
        answer: "Rs. 900",
        explanation: [
          "Step 1: Total Work = LCM(12, 18) = 36 units. A's rate = 3, B's rate = 2.",
          "Step 2: Ratio of shares = 3 : 2.",
          "Step 3: A's share = (3 / 5) * 1500 = Rs. 900.",
        ],
      },
      {
        number: 2,
        question: "A, B, and C can finish a project in 10, 15, and 30 days respectively. All three start together, and A leaves after 3 days. How many more days do B and C need to finish the remaining work?",
        answer: "4 days",
        explanation: [
          "Step 1: Total Work = LCM(10, 15, 30) = 30 units. Rates: A = 3, B = 2, C = 1.",
          "Step 2: Work done in first 3 days = (3 + 2 + 1) * 3 = 18 units.",
          "Step 3: Remaining work = 30 - 18 = 12 units. Combined B + C rate = 2 + 1 = 3 units/day.",
          "Step 4: Remaining time = 12 / 3 = 4 days.",
        ],
      },
      {
        number: 3,
        question: "15 workers working 8 hours a day complete a bridge in 18 days. How many days will 20 workers working 9 hours a day take for the same work?",
        answer: "12 days",
        explanation: [
          "Step 1: Use M1 * D1 * H1 = M2 * D2 * H2.",
          "Step 2: 15 * 18 * 8 = 20 * D2 * 9 -> 2160 = 180 * D2 -> D2 = 12 days.",
        ],
      },
      {
        number: 4,
        question: "A is twice as efficient as B, and together they complete a task in 14 days. How long would A alone take?",
        answer: "21 days",
        explanation: [
          "Step 1: Let B's rate = 1 unit/day and A's rate = 2 units/day.",
          "Step 2: Total Work = (2 + 1) * 14 = 42 units.",
          "Step 3: Time for A alone = 42 / 2 = 21 days.",
        ],
      },
      {
        number: 5,
        question: "A and B finish a work in 12 days, B and C in 15 days, and C and A in 20 days. In how many days can A, B, and C together finish it?",
        answer: "10 days",
        explanation: [
          "Step 1: Total Work = LCM(12, 15, 20) = 60 units. Rates: A+B = 5, B+C = 4, C+A = 3.",
          "Step 2: Adding: 2(A + B + C) = 12 -> A + B + C = 6 units/day.",
          "Step 3: Combined time = 60 / 6 = 10 days.",
        ],
      },
      {
        number: 6,
        question: "6 men or 10 women can reap a field in 15 days. How many days will 3 men and 5 women together take?",
        answer: "15 days",
        explanation: [
          "Step 1: 6 men = 10 women -> 3 men = 5 women.",
          "Step 2: Team of 3 men + 5 women = 5 women + 5 women = 10 women.",
          "Step 3: Since 10 women take 15 days, 3 men and 5 women take 15 days.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 5,
    title: "Pipes and Cisterns",
    pdfFile: "TCS_NQT_Quant_05_Pipes_and_Cisterns.pdf",
    concepts: [
      {
        heading: "Inlet vs Outlet Rates",
        points: [
          "Pipes and Cisterns follows the exact same math as Time and Work, except outlet/leak pipes have NEGATIVE rates.",
          "Assign Tank Capacity = LCM of all fill/empty durations.",
          "If net combined rate is positive, the tank fills; if negative (when starting full), the tank empties.",
        ],
      },
      {
        heading: "Leak Detection & Alternate Pipe Operation",
        points: [
          "Leak emptying rate = Fill pipe rate - (Fill + Leak combined rate).",
          "For alternating inlet + outlet cycles, track progress cleanly up to the last fill stroke so you never overshoot full capacity.",
        ],
      },
    ],
    formulas: [
      { title: "Net Fill Rate", formula: "Net Rate = Sum(Inlet Rates) - Sum(Outlet Rates)" },
      { title: "Leak Empty Time", formula: "T_leak = (T_fill * T_both) / (T_both - T_fill)" },
    ],
    examples: [
      {
        title: "Worked Example: Leak in Bottom",
        problem: "A pipe fills a tank in 6 hours, but due to a leak at the bottom it takes 8 hours. If the tank is full, how long will the leak alone take to empty it?",
        steps: [
          "Tank Capacity = LCM(6, 8) = 24 units. Pipe rate = +4/hr; Pipe + Leak = +3/hr.",
          "Leak rate = 3 - 4 = -1 unit/hr.",
          "Time to empty full 24 units = 24 / 1 = 24 hours.",
        ],
        answer: "24 hours",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Pipe A fills a cistern in 12 minutes and Pipe B fills it in 15 minutes, while outlet Pipe C empties it in 10 minutes. If all three are opened together, how long does it take to fill the empty cistern?",
        answer: "20 minutes",
        explanation: [
          "Step 1: Capacity = LCM(12, 15, 10) = 60 units.",
          "Step 2: Rates: A = +5, B = +4, C = -6. Net rate = 5 + 4 - 6 = +3 units/min.",
          "Step 3: Time = 60 / 3 = 20 minutes.",
        ],
      },
      {
        number: 2,
        question: "Two pipes X and Y can fill a tank in 20 minutes and 30 minutes respectively. Both start together, and X is turned off after 5 minutes. How many total minutes are needed to fill the tank?",
        answer: "22.5 minutes",
        explanation: [
          "Step 1: Capacity = LCM(20, 30) = 60 units. X = 3/min, Y = 2/min.",
          "Step 2: Work in first 5 mins = (3 + 2) * 5 = 25 units.",
          "Step 3: Remaining = 35 units filled by Y alone in 35 / 2 = 17.5 mins. Total = 5 + 17.5 = 22.5 minutes.",
        ],
      },
      {
        number: 3,
        question: "A cistern has 3 taps: A fills in 3 hours, B fills in 4 hours, and C empties in 1 hour. If taps A, B, C are opened at 3 PM, 4 PM, and 5 PM respectively, at what time will the cistern be empty?",
        answer: "7:12 PM",
        explanation: [
          "Step 1: Capacity = LCM(3, 4, 1) = 12 units. A = +4, B = +3, C = -12.",
          "Step 2: From 3 to 4 PM: A adds 4. From 4 to 5 PM: A + B add 7 -> tank holds 11 units at 5 PM.",
          "Step 3: After 5 PM net rate = 4 + 3 - 12 = -5 units/hr. Time to empty 11 units = 11 / 5 = 2.2 hours = 2h 12m -> 7:12 PM.",
        ],
      },
      {
        number: 4,
        question: "A fill pipe works 3 times faster than a second pipe, and together they fill a tank in 36 minutes. How many minutes will the slower pipe alone take?",
        answer: "144 minutes",
        explanation: [
          "Step 1: Let slower rate = 1, faster rate = 3. Combined rate = 4 units/min.",
          "Step 2: Capacity = 4 * 36 = 144 units.",
          "Step 3: Slower pipe alone takes 144 / 1 = 144 minutes.",
        ],
      },
      {
        number: 5,
        question: "Pipe A fills a tank in 8 hours and Pipe B empties it in 12 hours. If opened on alternate hours starting with A (empty tank), in how many hours is the tank full?",
        answer: "43 hours",
        explanation: [
          "Step 1: Capacity = LCM(8, 12) = 24 units. A = +3/hr, B = -2/hr. Net per 2-hr cycle = +1 unit.",
          "Step 2: Reserve the final +3 fill stroke: reach 21 units. After 20 cycles (40 hours), tank has 20 units.",
          "Step 3: Hour 41 (A adds +3 -> 23 units), Hour 42 (B empties -2 -> 21 units), Hour 43 (A adds +3 -> 24 units, full).",
        ],
      },
      {
        number: 6,
        question: "A pipe fills 3/5 of a cistern in 12 minutes. How many more minutes are required to fill the remaining part at the same rate?",
        answer: "8 minutes",
        explanation: [
          "Step 1: Time for full cistern = 12 * (5/3) = 20 minutes.",
          "Step 2: Remaining time = 20 - 12 = 8 minutes.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 6,
    title: "Trains, Boats and Streams",
    pdfFile: "TCS_NQT_Quant_06_Trains_Boats_and_Streams.pdf",
    diagramType: "trains_boats",
    concepts: [
      {
        heading: "Train Crossing Rules",
        points: [
          "Crossing a pole, tree, or standing person: distance = Train Length (L).",
          "Crossing a platform, bridge, or tunnel: distance = Train Length + Object Length (L + P).",
          "Two trains passing each other: distance = L1 + L2; relative speed = S1 + S2 (opposite) or |S1 - S2| (same direction).",
        ],
      },
      {
        heading: "Boats & Streams Mechanics",
        points: [
          "Let B = boat speed in still water and W = stream speed (B > W).",
          "Downstream speed (with stream) D = B + W; Upstream speed (against stream) U = B - W.",
          "Recover B and W instantly: B = (D + U) / 2 and W = (D - U) / 2.",
        ],
      },
    ],
    formulas: [
      { title: "Train Crossing Time", formula: "T = (L_train + L_object) / Relative_Speed" },
      { title: "Downstream & Upstream", formula: "D = B + W   |   U = B - W" },
      { title: "Still Water & Current", formula: "B = (D + U) / 2   |   W = (D - U) / 2" },
    ],
    examples: [
      {
        title: "Worked Example: Train Passing a Platform",
        problem: "A 180 m long train running at 54 km/h crosses a platform in 25 seconds. Find the length of the platform.",
        steps: [
          "Convert speed: 54 * (5/18) = 15 m/s.",
          "Total distance covered in 25 s = 15 * 25 = 375 m.",
          "Platform length = 375 - 180 = 195 m.",
        ],
        answer: "195 metres",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Two trains of lengths 140 m and 160 m travel in opposite directions at 54 km/h and 36 km/h. How long will they take to completely pass each other?",
        answer: "12 seconds",
        explanation: [
          "Step 1: Total distance = 140 + 160 = 300 m.",
          "Step 2: Relative speed = 54 + 36 = 90 km/h = 90 * (5/18) = 25 m/s.",
          "Step 3: Time = 300 / 25 = 12 seconds.",
        ],
      },
      {
        number: 2,
        question: "A train passes a stationary man in 10 seconds and a 240 m long bridge in 22 seconds. Find the length and speed of the train.",
        answer: "200 m, 72 km/h",
        explanation: [
          "Step 1: Extra 22 - 10 = 12 seconds are spent covering the 240 m bridge.",
          "Step 2: Speed = 240 / 12 = 20 m/s = 20 * (18/5) = 72 km/h.",
          "Step 3: Train length = 20 * 10 = 200 m.",
        ],
      },
      {
        number: 3,
        question: "A boat goes 36 km downstream in 3 hours and returns upstream in 4.5 hours. Find the speed of the boat in still water and the stream speed.",
        answer: "Boat = 10 km/h, Stream = 2 km/h",
        explanation: [
          "Step 1: Downstream D = 36 / 3 = 12 km/h. Upstream U = 36 / 4.5 = 8 km/h.",
          "Step 2: Still water B = (12 + 8) / 2 = 10 km/h.",
          "Step 3: Stream speed W = (12 - 8) / 2 = 2 km/h.",
        ],
      },
      {
        number: 4,
        question: "A swimmer has speed 9 km/h in still water, and a river flows at 3 km/h. How long does it take to swim 24 km upstream and return 24 km downstream?",
        answer: "6 hours",
        explanation: [
          "Step 1: Upstream speed = 9 - 3 = 6 km/h -> time = 24 / 6 = 4 hours.",
          "Step 2: Downstream speed = 9 + 3 = 12 km/h -> time = 24 / 12 = 2 hours.",
          "Step 3: Total round-trip time = 4 + 2 = 6 hours.",
        ],
      },
      {
        number: 5,
        question: "A faster train of length 150 m running at 68 km/h overtakes a slower train of length 100 m running in the same direction at 50 km/h. Find the overtaking time.",
        answer: "50 seconds",
        explanation: [
          "Step 1: Total distance = 150 + 100 = 250 m.",
          "Step 2: Relative speed = 68 - 50 = 18 km/h = 18 * (5/18) = 5 m/s.",
          "Step 3: Time = 250 / 5 = 50 seconds.",
        ],
      },
      {
        number: 6,
        question: "If a boat travels twice as long upstream as downstream for the same distance and the stream speed is 4 km/h, find the boat speed in still water.",
        answer: "12 km/h",
        explanation: [
          "Step 1: Since T_up = 2 * T_down for equal distance, D = 2 * U.",
          "Step 2: B + 4 = 2(B - 4) -> B + 4 = 2B - 8 -> B = 12 km/h.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 7,
    title: "Permutations and Combinations",
    pdfFile: "TCS_NQT_Quant_07_Permutations_and_Combinations.pdf",
    concepts: [
      {
        heading: "Counting Principles, Permutations & Combinations",
        points: [
          "Multiplication principle applies when tasks happen in sequence (AND); addition principle applies to mutually exclusive alternatives (OR).",
          "Permutation counts ordered arrangements P(n, r); Combination counts unordered selections C(n, r).",
          "Repeated elements: arrangements of N objects with identical frequencies p, q = N! / (p! * q!).",
        ],
      },
      {
        heading: "Circular Arrangements & Grouping Constraints",
        points: [
          "Circular permutations of N distinct items: (N - 1)! (or (N - 1)!/2 for necklaces if clockwise/anticlockwise coincide).",
          "Items always together: tie them into 1 super-block, arrange blocks, then multiply by internal permutations.",
          "No two special items adjacent: arrange remaining M items first, then place special items in the M + 1 gaps.",
        ],
      },
    ],
    formulas: [
      { title: "Permutation", formula: "nPr = n! / (n - r)!" },
      { title: "Combination", formula: "nCr = n! / (r! * (n - r)!)  |  nCr = nC(n - r)" },
      { title: "Identical Objects (Stars & Bars)", formula: "Non-negative integer solutions to x1+...+xk = n is C(n + k - 1, k - 1)" },
    ],
    examples: [
      {
        title: "Worked Example: Vowels Never Together",
        problem: "In how many ways can the letters of 'TABLE' be arranged so that the vowels A and E are never adjacent?",
        steps: [
          "Total permutations of 5 distinct letters = 5! = 120.",
          "Count arrangements where A and E ARE together: treat (AE) as 1 block + T, B, L = 4! * 2! = 24 * 2 = 48.",
          "Vowels never together = 120 - 48 = 72.",
        ],
        answer: "72",
      },
    ],
    questions: [
      {
        number: 1,
        question: "How many distinct arrangements can be formed from all letters of the word 'APPLE'?",
        answer: "60",
        explanation: [
          "Step 1: Total letters = 5, with 'P' repeated 2 times.",
          "Step 2: Distinct arrangements = 5! / 2! = 120 / 2 = 60.",
        ],
      },
      {
        number: 2,
        question: "A committee of 4 members is to be formed from 6 men and 4 women. In how many ways can it contain at least 2 women?",
        answer: "115",
        explanation: [
          "Step 1: Case 1 (2W, 2M): C(4,2) * C(6,2) = 6 * 15 = 90.",
          "Step 2: Case 2 (3W, 1M): C(4,3) * C(6,1) = 4 * 6 = 24.",
          "Step 3: Case 3 (4W, 0M): C(4,4) * C(6,0) = 1 * 1 = 1.",
          "Step 4: Total = 90 + 24 + 1 = 115.",
        ],
      },
      {
        number: 3,
        question: "In how many ways can 7 people sit around a circular table if 2 specific people insist on sitting next to each other?",
        answer: "240",
        explanation: [
          "Step 1: Tie the 2 specific people into 1 unit; total units around circle = 6.",
          "Step 2: Circular arrangements of 6 units = (6 - 1)! = 5! = 120.",
          "Step 3: Internal swap of the 2 people = 2! = 2 -> 120 * 2 = 240.",
        ],
      },
      {
        number: 4,
        question: "How many 3-digit even numbers can be formed using digits {1, 2, 3, 4, 5, 6} without repetition?",
        answer: "60",
        explanation: [
          "Step 1: Units digit must be from {2, 4, 6} -> 3 choices.",
          "Step 2: Remaining 2 positions can be filled from remaining 5 digits in 5 * 4 = 20 ways.",
          "Step 3: Total = 20 * 3 = 60.",
        ],
      },
      {
        number: 5,
        question: "How many diagonals does a regular polygon with 10 sides (decagon) have?",
        answer: "35",
        explanation: [
          "Step 1: Number of diagonals = C(n, 2) - n = n(n - 3)/2.",
          "Step 2: For n = 10: 10 * 7 / 2 = 35.",
        ],
      },
      {
        number: 6,
        question: "In how many ways can 5 identical chocolates be distributed among 3 children if every child can get zero or more?",
        answer: "21",
        explanation: [
          "Step 1: By Stars and Bars with n = 5, k = 3: C(5 + 3 - 1, 3 - 1) = C(7, 2).",
          "Step 2: C(7, 2) = (7 * 6) / 2 = 21.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 8,
    title: "Probability",
    pdfFile: "TCS_NQT_Quant_08_Probability.pdf",
    concepts: [
      {
        heading: "Sample Space, Complement & Independence",
        points: [
          "Probability P(E) = Favorable Outcomes / Total Equally Likely Outcomes, always in [0, 1].",
          "Complement rule: P(not E) = 1 - P(E), ideal for 'at least one' problems.",
          "Independent events: P(A and B) = P(A) * P(B); mutually exclusive events: P(A and B) = 0.",
        ],
      },
      {
        heading: "Conditional Probability & Standard Decks/Dice",
        points: [
          "Standard deck: 52 cards (4 suits of 13; 26 red, 26 black; 12 face cards).",
          "Dice sums: 2 dice produce 36 ordered outcomes; sum 7 is most likely (6/36 = 1/6).",
          "Conditional probability: P(A | B) = P(A and B) / P(B).",
        ],
      },
    ],
    formulas: [
      { title: "Addition Rule", formula: "P(A or B) = P(A) + P(B) - P(A and B)" },
      { title: "Complement", formula: "P(at least one) = 1 - P(none)" },
      { title: "Conditional", formula: "P(A | B) = P(A and B) / P(B)" },
    ],
    examples: [
      {
        title: "Worked Example: At Least One Defective Item",
        problem: "A box has 4 defective and 6 good bulbs. If 2 bulbs are picked at random without replacement, find the probability that at least 1 is defective.",
        steps: [
          "Total ways to pick 2 bulbs = C(10, 2) = 45.",
          "Ways to pick 0 defective (both good) = C(6, 2) = 15 -> P(none defective) = 15/45 = 1/3.",
          "P(at least 1 defective) = 1 - 1/3 = 2/3.",
        ],
        answer: "2/3",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Two unbiased dice are rolled together. What is the probability that the sum of numbers shown is 9?",
        answer: "1/9",
        explanation: [
          "Step 1: Total outcomes = 6 * 6 = 36.",
          "Step 2: Favorable pairs summing to 9: (3,6), (4,5), (5,4), (6,3) -> 4 outcomes.",
          "Step 3: Probability = 4 / 36 = 1/9.",
        ],
      },
      {
        number: 2,
        question: "A card is drawn at random from a 52-card pack. Find the probability that it is either a King or a Spade.",
        answer: "4/13",
        explanation: [
          "Step 1: P(King) = 4/52, P(Spade) = 13/52, P(King of Spades) = 1/52.",
          "Step 2: P(King or Spade) = (4 + 13 - 1) / 52 = 16 / 52 = 4/13.",
        ],
      },
      {
        number: 3,
        question: "Four coins are tossed simultaneously. What is the probability of getting at least 3 heads?",
        answer: "5/16",
        explanation: [
          "Step 1: Total outcomes = 2^4 = 16.",
          "Step 2: Exactly 3 heads = C(4, 3) = 4; exactly 4 heads = C(4, 4) = 1.",
          "Step 3: Probability = (4 + 1) / 16 = 5/16.",
        ],
      },
      {
        number: 4,
        question: "A bag holds 5 red and 3 blue balls. Two balls are drawn sequentially without replacement. Find the probability that both are red.",
        answer: "5/14",
        explanation: [
          "Step 1: P(1st red) = 5/8.",
          "Step 2: Given 1st is red, P(2nd red) = 4/7.",
          "Step 3: Combined probability = (5/8) * (4/7) = 20/56 = 5/14.",
        ],
      },
      {
        number: 5,
        question: "A speaks the truth in 75% of cases and B in 80% of cases independently. What is the probability they contradict each other on a statement?",
        answer: "7/20 (35%)",
        explanation: [
          "Step 1: P(A true) = 3/4, P(A false) = 1/4; P(B true) = 4/5, P(B false) = 1/5.",
          "Step 2: Contradiction occurs if (A true, B false) OR (A false, B true).",
          "Step 3: Probability = (3/4)*(1/5) + (1/4)*(4/5) = 3/20 + 4/20 = 7/20.",
        ],
      },
      {
        number: 6,
        question: "What is the probability that a randomly selected non-leap year has 53 Sundays?",
        answer: "1/7",
        explanation: [
          "Step 1: A non-leap year has 365 days = 52 weeks + 1 extra day.",
          "Step 2: Out of 7 possible days for that extra day, 1 is Sunday -> Probability = 1/7.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 9,
    title: "Geometry",
    pdfFile: "TCS_NQT_Quant_09_Geometry.pdf",
    diagramType: "geometry_circle_triangle",
    concepts: [
      {
        heading: "Lines, Angles & Triangle Properties",
        points: [
          "Sum of interior angles of an n-gon = (n - 2) * 180 deg; sum of exterior angles of any convex polygon is always 360 deg.",
          "Triangle inequality: sum of any two sides > third side; difference < third side.",
          "Exterior angle of a triangle equals the sum of the two opposite interior angles.",
        ],
      },
      {
        heading: "Circle Theorems & Similarity",
        points: [
          "Angle subtended by an arc at the center is twice the angle subtended at the circumference; angle in a semicircle is 90 deg.",
          "Tangent at any point on a circle is perpendicular to the radius; two tangents from an external point have equal length.",
          "Opposite angles of a cyclic quadrilateral sum to 180 deg.",
        ],
      },
    ],
    formulas: [
      { title: "Polygon Interior Sum", formula: "Sum = (n - 2) * 180 deg   |   Each regular angle = (n - 2)*180 / n" },
      { title: "Similar Triangles Ratio", formula: "Area1 / Area2 = (Side1 / Side2)^2" },
      { title: "Alternate Segment / Secant", formula: "PA * PB = PT^2  [secant PAB and tangent PT]" },
    ],
    examples: [
      {
        title: "Worked Example: External Tangent Length",
        problem: "From point P at distance 13 cm from circle center O of radius 5 cm, find the length of tangent PT.",
        steps: [
          "Tangent PT is perpendicular to radius OT at T, forming right triangle OTP.",
          "By Pythagoras: PT = sqrt(OP^2 - OT^2) = sqrt(13^2 - 5^2) = sqrt(169 - 25) = sqrt(144) = 12 cm.",
        ],
        answer: "12 cm",
      },
    ],
    questions: [
      {
        number: 1,
        question: "If each interior angle of a regular polygon is 144 degrees, how many sides does the polygon have?",
        answer: "10 sides",
        explanation: [
          "Step 1: Exterior angle = 180 - 144 = 36 degrees.",
          "Step 2: Number of sides = 360 / Exterior angle = 360 / 36 = 10.",
        ],
      },
      {
        number: 2,
        question: "In triangle ABC, DE is parallel to BC with D on AB and E on AC. If AD = 3 cm, DB = 6 cm, and Area(ADE) = 12 sq cm, find Area(ABC).",
        answer: "108 sq cm",
        explanation: [
          "Step 1: Triangle ADE is similar to triangle ABC. Ratio AD / AB = 3 / (3 + 6) = 1/3.",
          "Step 2: Area(ADE) / Area(ABC) = (1/3)^2 = 1/9 -> Area(ABC) = 12 * 9 = 108 sq cm.",
        ],
      },
      {
        number: 3,
        question: "A chord of length 24 cm is at a perpendicular distance of 5 cm from the center of a circle. Find the radius of the circle.",
        answer: "13 cm",
        explanation: [
          "Step 1: The perpendicular from center bisects the chord into two segments of 12 cm each.",
          "Step 2: Radius r = sqrt(12^2 + 5^2) = sqrt(144 + 25) = 13 cm.",
        ],
      },
      {
        number: 4,
        question: "In cyclic quadrilateral PQRS, angle P = 72 degrees and angle Q = 105 degrees. Find angle R and angle S.",
        answer: "Angle R = 108 deg, Angle S = 75 deg",
        explanation: [
          "Step 1: Opposite angles of a cyclic quadrilateral sum to 180 deg.",
          "Step 2: Angle R = 180 - 72 = 108 deg; Angle S = 180 - 105 = 75 deg.",
        ],
      },
      {
        number: 5,
        question: "Two supplementary angles differ by 44 degrees. Find the smaller angle.",
        answer: "68 degrees",
        explanation: [
          "Step 1: Let the angles be x and 180 - x.",
          "Step 2: (180 - x) - x = 44 -> 2x = 136 -> x = 68 degrees.",
        ],
      },
      {
        number: 6,
        question: "A secant PAB intersects a circle at A and B with PA = 4 cm and AB = 5 cm. Find the length of tangent PT drawn from P to the circle.",
        answer: "6 cm",
        explanation: [
          "Step 1: PB = PA + AB = 4 + 5 = 9 cm.",
          "Step 2: PT^2 = PA * PB = 4 * 9 = 36 -> PT = 6 cm.",
        ],
      },
    ],
  },
];
