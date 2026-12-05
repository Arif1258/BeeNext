export default [
  {
    section: "Quantitative Aptitude Questions",
    order: 18,
    title: "Compound Interest",
    pdfFile: "TCS_NQT_Quant_18_Compound_Interest.pdf",
    concepts: [
      {
        heading: "Exponential Compounding & Compounding Frequency",
        points: [
          "Compound Interest (CI) calculates interest on Principal PLUS accumulated previous interest: A = P * (1 + R/100)^T.",
          "Compounded half-yearly: rate becomes R/2 and periods become 2T. Compounded quarterly: rate becomes R/4 and periods become 4T.",
          "If a sum multiplies by factor m in T years at CI, it becomes m^k times in k*T years.",
        ],
      },
      {
        heading: "CI - SI Difference Shortcuts",
        points: [
          "For 2 years at rate R%: CI - SI = P * (R / 100)^2.",
          "For 3 years at rate R%: CI - SI = P * (R / 100)^2 * (3 + R / 100).",
          "Effective 2-year CI% = 2R + R^2 / 100.",
        ],
      },
    ],
    formulas: [
      { title: "Compound Amount", formula: "A = P * (1 + R / (100 * k))^(k * T)   |   CI = A - P" },
      { title: "2-Year CI - SI", formula: "Diff_2 = P * (R / 100)^2" },
      { title: "3-Year CI - SI", formula: "Diff_3 = P * (R / 100)^2 * (300 + R) / 100" },
    ],
    examples: [
      {
        title: "Worked Example: Sum Doubling Under CI",
        problem: "A sum doubles in 4 years at Compound Interest. In how many years will it become 8 times itself?",
        steps: [
          "8 = 2^3, so 3 doubling cycles of 4 years are required.",
          "Total time = 3 * 4 = 12 years.",
        ],
        answer: "12 years",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Find the Compound Interest on Rs. 10000 at 10% per annum for 2 years compounded annually.",
        answer: "Rs. 2100",
        explanation: [
          "Step 1: Amount A = 10000 * (1.10)^2 = 10000 * 1.21 = Rs. 12100.",
          "Step 2: CI = 12100 - 10000 = Rs. 2100.",
        ],
      },
      {
        number: 2,
        question: "The difference between CI and SI on a sum for 2 years at 10% p.a. is Rs. 65. Find the principal.",
        answer: "Rs. 6500",
        explanation: [
          "Step 1: Diff_2 = P * (10 / 100)^2 = P * 0.01 = 65.",
          "Step 2: P = 65 / 0.01 = Rs. 6500.",
        ],
      },
      {
        number: 3,
        question: "Find the compound interest on Rs. 8000 for 1.5 years at 10% p.a. compounded half-yearly.",
        answer: "Rs. 1261",
        explanation: [
          "Step 1: Half-yearly rate = 5%, number of half-years = 3.",
          "Step 2: A = 8000 * (21/20)^3 = 8000 * (9261 / 8000) = Rs. 9261.",
          "Step 3: CI = 9261 - 8000 = Rs. 1261.",
        ],
      },
      {
        number: 4,
        question: "A sum amounts to Rs. 2420 in 2 years and Rs. 2662 in 3 years at compound interest compounded annually. Find the annual rate.",
        answer: "10% p.a.",
        explanation: [
          "Step 1: Growth from Year 2 to Year 3 = 2662 - 2420 = Rs. 242.",
          "Step 2: Annual rate = (242 / 2420) * 100 = 10% p.a.",
        ],
      },
      {
        number: 5,
        question: "Find the difference between CI and SI on Rs. 10000 for 3 years at 10% p.a.",
        answer: "Rs. 310",
        explanation: [
          "Step 1: SI = 10000 * 0.30 = 3000. CI = 10000 * (1.331 - 1) = 3310.",
          "Step 2: Difference = 3310 - 3000 = Rs. 310.",
        ],
      },
      {
        number: 6,
        question: "What annual effective rate corresponds to 12% nominal p.a. compounded half-yearly?",
        answer: "12.36%",
        explanation: [
          "Step 1: Half-yearly rate = 6%.",
          "Step 2: Effective rate = 6 + 6 + (6 * 6)/100 = 12.36%.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 19,
    title: "Averages",
    pdfFile: "TCS_NQT_Quant_19_Averages.pdf",
    concepts: [
      {
        heading: "Mean, Deviation Balancing & Replacement",
        points: [
          "Average = Sum of observations / Number of observations. Total = Average * Count.",
          "Replacement rule: if a person of value V_old leaves and V_new enters among N members, change in average = (V_new - V_old) / N.",
          "Addition rule: if a newcomer enters a group of N with existing average A and shifts average to A_new, Newcomer = A_new + N * (A_new - A).",
        ],
      },
      {
        heading: "Special Series & Cricket/Age Applications",
        points: [
          "Average of any Arithmetic Progression = (First + Last) / 2.",
          "Average of first N natural numbers = (N + 1) / 2; first N odd numbers = N; first N even numbers = N + 1.",
          "Average speed over two equal distances is harmonic mean (2 * S1 * S2) / (S1 + S2).",
        ],
      },
    ],
    formulas: [
      { title: "Average Change on Addition", formula: "New Value = Old Avg + (N_new * Change in Avg)" },
      { title: "Consecutive AP Mean", formula: "Avg(AP) = (First + Last) / 2" },
    ],
    examples: [
      {
        title: "Worked Example: Replacement Shortcut",
        problem: "The average weight of 8 persons increases by 2.5 kg when a new person replaces one weighing 65 kg. Find the new person's weight.",
        steps: [
          "Total increase in weight = 8 * 2.5 = 20 kg.",
          "New person's weight = 65 + 20 = 85 kg.",
        ],
        answer: "85 kg",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Find the average of 7 consecutive odd numbers if the smallest of them is 15.",
        answer: "21",
        explanation: [
          "Step 1: Seven consecutive odd numbers starting at 15 are 15, 17, 19, 21, 23, 25, 27.",
          "Step 2: Middle (4th) term = (15 + 27) / 2 = 21.",
        ],
      },
      {
        number: 2,
        question: "The average of 11 results is 50. The average of the first 6 is 49 and that of the last 6 is 52. Find the 6th result.",
        answer: "56",
        explanation: [
          "Step 1: Total of 11 results = 11 * 50 = 550.",
          "Step 2: Sum(first 6) + Sum(last 6) = 6*49 + 6*52 = 294 + 312 = 606.",
          "Step 3: The 6th result was counted twice -> 606 - 550 = 56.",
        ],
      },
      {
        number: 3,
        question: "A batsman scores 87 runs in his 17th inning, raising his batting average by 3 runs. Find his average after the 17th inning.",
        answer: "39",
        explanation: [
          "Step 1: Extra runs distributed across first 16 innings = 16 * 3 = 48.",
          "Step 2: New average = 87 - 48 = 39.",
        ],
      },
      {
        number: 4,
        question: "The average marks of 40 students was computed as 65, but one student's score of 84 was misread as 44. Find the correct average.",
        answer: "66",
        explanation: [
          "Step 1: Correction needed = 84 - 44 = +40 marks.",
          "Step 2: Average increase = +40 / 40 = +1 -> Correct average = 65 + 1 = 66.",
        ],
      },
      {
        number: 5,
        question: "The average of 20 numbers is 0. At most how many of them can be strictly greater than zero?",
        answer: "19",
        explanation: [
          "Step 1: Sum of all 20 numbers = 0.",
          "Step 2: 19 numbers can be positive (say +1 each) if the 20th number equals -(sum of those 19) = -19.",
        ],
      },
      {
        number: 6,
        question: "In a class of 30 boys and 20 girls, the boys' average score is 70 and girls' average score is 80. Find the combined class average.",
        answer: "74",
        explanation: [
          "Step 1: Combined Avg = (30 * 70 + 20 * 80) / (30 + 20) = (2100 + 1600) / 50 = 3700 / 50 = 74.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 20,
    title: "Ratio and Proportion",
    pdfFile: "TCS_NQT_Quant_20_Ratio_and_Proportion.pdf",
    concepts: [
      {
        heading: "Combining Ratios & Proportions",
        points: [
          "If A : B = m : n and B : C = p : q, equalize the shared B term by scaling: A : B : C = (m*p) : (n*p) : (n*q).",
          "Four quantities a, b, c, d are in proportion (a : b :: c : d) iff product of extremes equals product of means: a*d = b*c.",
          "Componendo and Dividendo: if a/b = c/d, then (a + b)/(a - b) = (c + d)/(c - d).",
        ],
      },
      {
        heading: "Mean, Third & Fourth Proportionals",
        points: [
          "Fourth proportional to a, b, c is (b * c) / a.",
          "Third proportional to a, b (from a : b :: b : x) is b^2 / a.",
          "Mean proportional between a and b is sqrt(a * b).",
        ],
      },
    ],
    formulas: [
      { title: "Proportion Rule", formula: "a : b :: c : d  <=>  a * d = b * c" },
      { title: "Mean Proportional", formula: "Mean proportional of a and b = sqrt(a * b)" },
      { title: "Third Proportional", formula: "Third proportional to a and b = b^2 / a" },
    ],
    examples: [
      {
        title: "Worked Example: Merging Three Ratios",
        problem: "If A : B = 2 : 3 and B : C = 4 : 5, find A : B : C.",
        steps: [
          "LCM of common term B (3 and 4) is 12.",
          "Scale A : B = 8 : 12 and B : C = 12 : 15.",
          "Combined ratio A : B : C = 8 : 12 : 15.",
        ],
        answer: "8 : 12 : 15",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Find the fourth proportional to 4, 9, and 12.",
        answer: "27",
        explanation: [
          "Step 1: 4 : 9 :: 12 : x -> 4x = 9 * 12 = 108.",
          "Step 2: x = 108 / 4 = 27.",
        ],
      },
      {
        number: 2,
        question: "Find the mean proportional between 9 and 25.",
        answer: "15",
        explanation: [
          "Step 1: Mean proportional = sqrt(9 * 25) = 3 * 5 = 15.",
        ],
      },
      {
        number: 3,
        question: "A bag contains Re. 1, 50-paisa, and 25-paisa coins in the ratio 5 : 6 : 8, totaling Rs. 200. Find the number of 50-paisa coins.",
        answer: "120 coins",
        explanation: [
          "Step 1: Value of 1 ratio set = 5*(1) + 6*(0.50) + 8*(0.25) = 5 + 3 + 2 = Rs. 10.",
          "Step 2: Multiplier = 200 / 10 = 20.",
          "Step 3: 50-paisa coins = 6 * 20 = 120.",
        ],
      },
      {
        number: 4,
        question: "Two numbers are in the ratio 3 : 5. If 9 is subtracted from each, the new ratio becomes 12 : 23. Find the smaller number.",
        answer: "33",
        explanation: [
          "Step 1: (3x - 9) / (5x - 9) = 12 / 23 -> 69x - 207 = 60x - 108.",
          "Step 2: 9x = 99 -> x = 11 -> Smaller number = 3 * 11 = 33.",
        ],
      },
      {
        number: 5,
        question: "Divide Rs. 1170 among A, B, C in the ratio 1/2 : 1/3 : 1/4. What is A's share?",
        answer: "Rs. 540",
        explanation: [
          "Step 1: Multiply fractions by LCM(2, 3, 4) = 12 -> ratio 6 : 4 : 3 (total = 13 parts).",
          "Step 2: A's share = (6 / 13) * 1170 = 6 * 90 = Rs. 540.",
        ],
      },
      {
        number: 6,
        question: "If x : y = 7 : 3, find the value of (xy + y^2) / (x^2 - y^2).",
        answer: "3/4",
        explanation: [
          "Step 1: Substitute x = 7k, y = 3k (or direct 7 and 3 since homogeneous degree 2).",
          "Step 2: Numerator = 7*3 + 9 = 30. Denominator = 49 - 9 = 40 -> 30 / 40 = 3/4.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 21,
    title: "Mensuration",
    pdfFile: "TCS_NQT_Quant_21_Mensuration.pdf",
    diagramType: "mensuration_solids",
    concepts: [
      {
        heading: "2D Perimeter & Area Essentials",
        points: [
          "Equilateral triangle of side a: Area = (sqrt(3)/4) * a^2; Height = (sqrt(3)/2) * a.",
          "Scalene triangle by Heron's formula: s = (a+b+c)/2, Area = sqrt(s(s-a)(s-b)(s-c)).",
          "Circle: Area = pi * r^2, Circumference = 2 * pi * r; Sector of angle theta: Area = (theta/360) * pi * r^2.",
        ],
      },
      {
        heading: "3D Surface Area & Volume Conservation",
        points: [
          "Melting and recasting a solid into smaller solids ALWAYS conserves total Volume.",
          "Cylinder Volume = pi * r^2 * h; Cone Volume = (1/3) * pi * r^2 * h; Sphere Volume = (4/3) * pi * r^3.",
          "Percentage scaling: if each linear dimension scales by +x%, area scales by (1 + x/100)^2 and volume by (1 + x/100)^3.",
        ],
      },
    ],
    formulas: [
      { title: "Cylinder", formula: "CSA = 2*pi*r*h   |   TSA = 2*pi*r*(r+h)   |   Vol = pi*r^2*h" },
      { title: "Cone", formula: "l = sqrt(r^2 + h^2)   |   CSA = pi*r*l   |   Vol = (1/3)*pi*r^2*h" },
      { title: "Sphere / Hemisphere", formula: "Sphere TSA = 4*pi*r^2, Vol = (4/3)*pi*r^3   |   Hemi TSA = 3*pi*r^2" },
    ],
    examples: [
      {
        title: "Worked Example: Melting Sphere into Smaller Spheres",
        problem: "A solid metal sphere of radius 6 cm is melted and recast into smaller spheres of radius 2 cm. How many smaller spheres are formed?",
        steps: [
          "Count = Volume(large) / Volume(small) = ((4/3)*pi*6^3) / ((4/3)*pi*2^3).",
          "Count = (6 / 2)^3 = 3^3 = 27 spheres.",
        ],
        answer: "27 spheres",
      },
    ],
    questions: [
      {
        number: 1,
        question: "The length of a rectangle is increased by 20% and its breadth is decreased by 10%. Find the net percentage change in area.",
        answer: "+8% (Increase)",
        explanation: [
          "Step 1: Net% = 20 - 10 + (20 * (-10)) / 100.",
          "Step 2: 10 - 2 = +8% increase.",
        ],
      },
      {
        number: 2,
        question: "Find the total surface area and volume of a cube whose longest space diagonal measures 6*sqrt(3) cm.",
        answer: "TSA = 216 sq cm, Volume = 216 cu cm",
        explanation: [
          "Step 1: Space diagonal of cube = a * sqrt(3) = 6 * sqrt(3) -> side a = 6 cm.",
          "Step 2: TSA = 6 * a^2 = 6 * 36 = 216 sq cm; Volume = a^3 = 216 cu cm.",
        ],
      },
      {
        number: 3,
        question: "The perimeter of a semicircle is 36 cm (use pi = 22/7). Find its radius and area.",
        answer: "Radius = 7 cm, Area = 77 sq cm",
        explanation: [
          "Step 1: Perimeter = pi*r + 2r = r*(22/7 + 2) = r*(36/7) = 36 -> r = 7 cm.",
          "Step 2: Area = (1/2) * (22/7) * 7 * 7 = 77 sq cm.",
        ],
      },
      {
        number: 4,
        question: "A right circular cylinder and a cone have equal base radii and equal heights. If the cylinder volume is 450 cu cm, find the cone volume.",
        answer: "150 cu cm",
        explanation: [
          "Step 1: Volume of cone = (1/3) * Volume of cylinder with same base and height.",
          "Step 2: 450 / 3 = 150 cu cm.",
        ],
      },
      {
        number: 5,
        question: "Find the area of a rhombus whose diagonals measure 16 cm and 12 cm, and find its perimeter.",
        answer: "Area = 96 sq cm, Perimeter = 40 cm",
        explanation: [
          "Step 1: Area = (1/2) * d1 * d2 = (1/2) * 16 * 12 = 96 sq cm.",
          "Step 2: Diagonals bisect at 90 deg -> side = sqrt(8^2 + 6^2) = 10 cm -> Perimeter = 4 * 10 = 40 cm.",
        ],
      },
      {
        number: 6,
        question: "How many tiles of size 25 cm by 20 cm are needed to pave a rectangular hall 10 m long and 8 m wide?",
        answer: "1600 tiles",
        explanation: [
          "Step 1: Hall area in sq cm = (1000 * 800) sq cm = 800000 sq cm.",
          "Step 2: One tile area = 25 * 20 = 500 sq cm -> Tiles = 800000 / 500 = 1600.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 22,
    title: "Partnership",
    pdfFile: "TCS_NQT_Quant_22_Partnership.pdf",
    concepts: [
      {
        heading: "Simple vs Compound Partnership",
        points: [
          "Simple Partnership (equal duration): profit is divided strictly in the ratio of investments (I1 : I2 : I3).",
          "Compound Partnership (varying durations): profit is divided in the ratio of effective capital = (Investment * Duration): (I1*T1) : (I2*T2) : (I3*T3).",
          "Working partner salary: deduct the active partner's fixed salary or commission from total profit first, then split remaining profit by capital-time ratio.",
        ],
      },
    ],
    formulas: [
      { title: "Profit Share Ratio", formula: "P1 : P2 : P3 = (I1 * T1) : (I2 * T2) : (I3 * T3)" },
      { title: "Time Inference", formula: "T1 : T2 = (P1 / I1) : (P2 / I2)" },
    ],
    examples: [
      {
        title: "Worked Example: Mid-Year Entry",
        problem: "A starts a business with Rs. 20000. Four months later B joins with Rs. 30000. If total annual profit is Rs. 16000, find B's share.",
        steps: [
          "A invests for 12 months -> 20000 * 12 = 240000.",
          "B invests for 8 months -> 30000 * 8 = 240000.",
          "Ratio = 1 : 1 -> B's share = 16000 / 2 = Rs. 8000.",
        ],
        answer: "Rs. 8000",
      },
    ],
    questions: [
      {
        number: 1,
        question: "P, Q, and R invest Rs. 12000, Rs. 16000, and Rs. 20000 for 1 year. Out of total profit Rs. 14400, find R's share.",
        answer: "Rs. 6000",
        explanation: [
          "Step 1: Ratio of investments = 12 : 16 : 20 = 3 : 4 : 5 (sum = 12 parts).",
          "Step 2: R's share = (5 / 12) * 14400 = 5 * 1200 = Rs. 6000.",
        ],
      },
      {
        number: 2,
        question: "A invests Rs. 45000 for 8 months and B invests Rs. 60000 for 9 months. What is the ratio of their profits?",
        answer: "2 : 3",
        explanation: [
          "Step 1: Effective capital A : B = (45000 * 8) : (60000 * 9) = 360 : 540 = 2 : 3.",
        ],
      },
      {
        number: 3,
        question: "A, B, C share profits in the ratio 3 : 4 : 5, and their investment durations are 6, 4, and 3 months respectively. Find the ratio of their investments.",
        answer: "3 : 6 : 10",
        explanation: [
          "Step 1: I = P / T -> ratio = (3/6) : (4/4) : (5/3) = (1/2) : 1 : (5/3).",
          "Step 2: Multiply by LCM(2, 3) = 6 -> 3 : 6 : 10.",
        ],
      },
      {
        number: 4,
        question: "X invests Rs. 50000. After 6 months he withdraws Rs. 20000 while Y joins with Rs. 60000 at that same time. Find X : Y profit ratio at the end of 1 year.",
        answer: "4 : 3",
        explanation: [
          "Step 1: X's effective capital = 50000*6 + 30000*6 = 300000 + 180000 = 480000.",
          "Step 2: Y's effective capital = 60000*6 = 360000 -> Ratio = 480 : 360 = 4 : 3.",
        ],
      },
      {
        number: 5,
        question: "A and B invest Rs. 30000 and Rs. 50000 for 1 year. A is a working partner and gets 20% of total profit as salary; the rest is shared by investment ratio. If total profit is Rs. 10000, find A's total income.",
        answer: "Rs. 5000",
        explanation: [
          "Step 1: A's salary = 20% of 10000 = Rs. 2000.",
          "Step 2: Remaining profit = Rs. 8000, split in 3 : 5 -> A gets (3/8)*8000 = Rs. 3000.",
          "Step 3: A's total = 2000 + 3000 = Rs. 5000.",
        ],
      },
      {
        number: 6,
        question: "A invested Rs. 25000 and B joined later with Rs. 40000. At year end, profits were divided in ratio 5 : 4. After how many months did B join?",
        answer: "6 months",
        explanation: [
          "Step 1: (25000 * 12) / (40000 * T_B) = 5 / 4 -> 300 / (40 * T_B) = 5 / 4.",
          "Step 2: 200 * T_B = 1200 -> T_B = 6 months invested.",
          "Step 3: Therefore B joined after 12 - 6 = 6 months.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 23,
    title: "Logarithms",
    pdfFile: "TCS_NQT_Quant_23_Logarithms.pdf",
    concepts: [
      {
        heading: "Definition & Core Laws of Logarithms",
        points: [
          "log_a(x) = y is equivalent to a^y = x, defined strictly for base a > 0 (a != 1) and argument x > 0.",
          "Common logarithm has base 10; natural logarithm ln(x) has base e.",
          "log_a(1) = 0 and log_a(a) = 1 for any valid base a.",
        ],
      },
      {
        heading: "Change of Base & Characteristic/Mantissa",
        points: [
          "Change of base: log_b(a) = log(a) / log(b) = 1 / log_a(b).",
          "Exponent rule: log_(a^k)(x^m) = (m/k) * log_a(x).",
          "Number of digits in N = floor(log10(N)) + 1.",
        ],
      },
    ],
    formulas: [
      { title: "Product & Quotient", formula: "log(M*N) = log(M) + log(N)   |   log(M/N) = log(M) - log(N)" },
      { title: "Power Rule", formula: "log_a(M^p) = p * log_a(M)   |   log_(a^q)(M^p) = (p/q) * log_a(M)" },
      { title: "Chain Rule", formula: "log_b(a) * log_c(b) = log_c(a)" },
    ],
    examples: [
      {
        title: "Worked Example: Digit Count via log10",
        problem: "Given log10(2) = 0.3010, find the number of digits in 2^20.",
        steps: [
          "log10(2^20) = 20 * 0.3010 = 6.020.",
          "Number of digits = floor(6.020) + 1 = 6 + 1 = 7 digits.",
        ],
        answer: "7 digits",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Evaluate: log_2(32) + log_3(27) - log_5(1).",
        answer: "8",
        explanation: [
          "Step 1: log_2(2^5) = 5; log_3(3^3) = 3; log_5(1) = 0.",
          "Step 2: 5 + 3 - 0 = 8.",
        ],
      },
      {
        number: 2,
        question: "If log10(2) = 0.3010 and log10(3) = 0.4771, find log10(18).",
        answer: "1.2552",
        explanation: [
          "Step 1: 18 = 2 * 3^2, so log10(18) = log10(2) + 2*log10(3).",
          "Step 2: 0.3010 + 2 * 0.4771 = 0.3010 + 0.9542 = 1.2552.",
        ],
      },
      {
        number: 3,
        question: "Solve for x: log_2(x) + log_2(x - 2) = 3.",
        answer: "x = 4",
        explanation: [
          "Step 1: Combine logs (x > 2): log_2(x(x - 2)) = 3 -> x(x - 2) = 2^3 = 8.",
          "Step 2: x^2 - 2x - 8 = 0 -> (x - 4)(x + 2) = 0.",
          "Step 3: Domain x > 2 excludes x = -2, so x = 4.",
        ],
      },
      {
        number: 4,
        question: "Simplify: log_3(5) * log_5(7) * log_7(9).",
        answer: "2",
        explanation: [
          "Step 1: By chain rule, product telescopes to log_3(9).",
          "Step 2: log_3(3^2) = 2.",
        ],
      },
      {
        number: 5,
        question: "Evaluate: log_8(16).",
        answer: "4/3",
        explanation: [
          "Step 1: Write base and argument as powers of 2: log_(2^3)(2^4).",
          "Step 2: Value = 4/3 * log_2(2) = 4/3.",
        ],
      },
      {
        number: 6,
        question: "If log_10(x) - log_10(2) = 2, find x.",
        answer: "200",
        explanation: [
          "Step 1: log_10(x / 2) = 2 -> x / 2 = 10^2 = 100.",
          "Step 2: x = 200.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 24,
    title: "Percentages",
    pdfFile: "TCS_NQT_Quant_24_Percentages.pdf",
    concepts: [
      {
        heading: "Fraction-to-Percentage Equivalents & Base Rule",
        points: [
          "Percentage change is ALWAYS computed relative to the ORIGINAL base: ((New - Old) / Old) * 100.",
          "Key fractions: 1/2=50%, 1/3=33.33%, 1/4=25%, 1/5=20%, 1/6=16.67%, 1/8=12.5%, 1/9=11.11%, 1/11=9.09%.",
          "If A is x% MORE than B, then B is (x / (100 + x)) * 100% LESS than A.",
        ],
      },
      {
        heading: "Successive Changes & Expenditure Balancing",
        points: [
          "Two successive changes of a% and b% combine to (a + b + ab/100)%.",
          "If price rises by x%, reduce consumption by (x / (100 + x)) * 100% to keep expenditure unchanged.",
          "Population after n years at growth r% p.a.: P * (1 + r/100)^n.",
        ],
      },
    ],
    formulas: [
      { title: "Successive Net Change", formula: "Net% = a + b + (a * b) / 100" },
      { title: "Reciprocal Comparison", formula: "If A > B by R%, then B < A by [R / (100 + R)] * 100 %" },
    ],
    examples: [
      {
        title: "Worked Example: Constant Expenditure Consumption Cut",
        problem: "Sugar price increases by 25%. By what percentage should a household reduce consumption to keep expenditure unchanged?",
        steps: [
          "Percentage reduction = (25 / (100 + 25)) * 100% = (25 / 125) * 100% = 20%.",
        ],
        answer: "20%",
      },
    ],
    questions: [
      {
        number: 1,
        question: "In an election between two candidates, the winner gets 62% of total valid votes and wins by 1440 votes. Find total valid votes.",
        answer: "6000",
        explanation: [
          "Step 1: Loser gets 100% - 62% = 38%. Winning margin = 62% - 38% = 24%.",
          "Step 2: 24% of Total = 1440 -> Total = (1440 / 24) * 100 = 60 * 100 = 6000.",
        ],
      },
      {
        number: 2,
        question: "A student scores 32% marks and fails by 16 marks, while another scores 42% and gets 24 marks above passing marks. Find the maximum marks.",
        answer: "400",
        explanation: [
          "Step 1: Difference in % = 42% - 32% = 10%. Difference in marks = 24 - (-16) = 40.",
          "Step 2: 10% of Max = 40 -> Max marks = 400.",
        ],
      },
      {
        number: 3,
        question: "A town's population is 100000. It increases by 10% in the first year and decreases by 10% in the second year. Find the population after 2 years.",
        answer: "99000",
        explanation: [
          "Step 1: Net% = 10 - 10 - (10 * 10)/100 = -1%.",
          "Step 2: Population = 100000 * 0.99 = 99000.",
        ],
      },
      {
        number: 4,
        question: "If A's salary is 20% less than B's salary, by what percentage is B's salary more than A's?",
        answer: "25%",
        explanation: [
          "Step 1: % more = (20 / (100 - 20)) * 100 = (20 / 80) * 100 = 25%.",
        ],
      },
      {
        number: 5,
        question: "A man spends 75% of his income. His income rises by 20% and his expenditure rises by 10%. Find the percentage increase in his savings.",
        answer: "50%",
        explanation: [
          "Step 1: Let initial Income = 100, Expenditure = 75, Savings = 25.",
          "Step 2: New Income = 120, New Expenditure = 75 * 1.1 = 82.5 -> New Savings = 120 - 82.5 = 37.5.",
          "Step 3: Increase in savings = ((37.5 - 25) / 25) * 100 = 50%.",
        ],
      },
      {
        number: 6,
        question: "In an exam, 65% passed in Math, 55% passed in English, and 20% failed in both. What percentage passed in both?",
        answer: "40%",
        explanation: [
          "Step 1: Passed at least one subject = 100% - 20% = 80%.",
          "Step 2: Passed both = 65% + 55% - 80% = 120% - 80% = 40%.",
        ],
      },
    ],
  },
  {
    section: "Quantitative Aptitude Questions",
    order: 25,
    title: "Statistics",
    pdfFile: "TCS_NQT_Quant_25_Statistics.pdf",
    diagramType: "statistics_distribution",
    concepts: [
      {
        heading: "Measures of Central Tendency",
        points: [
          "Mean = sum of all values / N. Sensitive to extreme outliers.",
          "Median = middle value after sorting (or average of middle two for even N). Robust to outliers.",
          "Mode = most frequently occurring value. Empirical relation (moderately skewed): Mode = 3 * Median - 2 * Mean.",
        ],
      },
      {
        heading: "Measures of Dispersion & Scaling Rules",
        points: [
          "Range = Maximum - Minimum.",
          "Population Variance sigma^2 = (1/N) * Sum((x_i - Mean)^2); Standard Deviation (SD) = sqrt(Variance).",
          "Adding a constant K to every value changes Mean/Median/Mode by +K, while Variance and SD stay UNCHANGED. Multiplying every value by K scales SD by |K| and Variance by K^2.",
        ],
      },
    ],
    formulas: [
      { title: "Empirical Relation", formula: "Mode = 3 * Median - 2 * Mean" },
      { title: "Variance & SD", formula: "Var = [Sum(x_i^2) / N] - Mean^2   |   SD = sqrt(Var)" },
      { title: "Coefficient of Variation", formula: "CV = (SD / Mean) * 100%" },
    ],
    examples: [
      {
        title: "Worked Example: Empirical Mode Calculation",
        problem: "In a moderately skewed distribution, Mean = 25 and Median = 27. Estimate the Mode.",
        steps: [
          "Apply Mode = 3 * Median - 2 * Mean.",
          "Mode = 3(27) - 2(25) = 81 - 50 = 31.",
        ],
        answer: "31",
      },
    ],
    questions: [
      {
        number: 1,
        question: "Find the Mean, Median, and Mode of the dataset: 4, 8, 6, 8, 2, 10, 8, 6.",
        answer: "Mean = 6.5, Median = 7, Mode = 8",
        explanation: [
          "Step 1: Sum = 52, count = 8 -> Mean = 52 / 8 = 6.5.",
          "Step 2: Sorted: 2, 4, 6, 6, 8, 8, 8, 10. Median = (4th + 5th)/2 = (6 + 8)/2 = 7.",
          "Step 3: 8 appears 3 times (most frequent) -> Mode = 8.",
        ],
      },
      {
        number: 2,
        question: "Calculate the population variance and standard deviation of the dataset: 2, 4, 6, 8, 10.",
        answer: "Variance = 8, SD = 2*sqrt(2) (approx 2.83)",
        explanation: [
          "Step 1: Mean = (2+4+6+8+10)/5 = 6.",
          "Step 2: Squared deviations from 6: (-4)^2 + (-2)^2 + 0 + 2^2 + 4^2 = 16 + 4 + 0 + 4 + 16 = 40.",
          "Step 3: Variance = 40 / 5 = 8; SD = sqrt(8) = 2*sqrt(2).",
        ],
      },
      {
        number: 3,
        question: "The standard deviation of 10 observations is 5. If every observation is multiplied by 2 and then increased by 3, find the new standard deviation and new variance.",
        answer: "New SD = 10, New Variance = 100",
        explanation: [
          "Step 1: Adding 3 does not affect spread (SD unchanged).",
          "Step 2: Multiplying by 2 scales SD by 2 -> New SD = 5 * 2 = 10.",
          "Step 3: New Variance = 10^2 = 100.",
        ],
      },
      {
        number: 4,
        question: "If the Coefficient of Variation (CV) of a dataset is 40% and its Standard Deviation is 12, find the Mean.",
        answer: "30",
        explanation: [
          "Step 1: CV = (SD / Mean) * 100 -> 40 = (12 / Mean) * 100.",
          "Step 2: Mean = 1200 / 40 = 30.",
        ],
      },
      {
        number: 5,
        question: "Find the median of the sorted dataset: 11, 14, x + 2, x + 4, 30, 35, given that the median is 22. Find x.",
        answer: "x = 19",
        explanation: [
          "Step 1: For 6 sorted observations, median = average of 3rd and 4th terms.",
          "Step 2: ((x + 2) + (x + 4)) / 2 = x + 3 = 22 -> x = 19.",
        ],
      },
      {
        number: 6,
        question: "For a dataset, Mean = 50 and Mode = 56. Find the Median using the empirical relation.",
        answer: "52",
        explanation: [
          "Step 1: Mode = 3 * Median - 2 * Mean -> 56 = 3 * Median - 100.",
          "Step 2: 3 * Median = 156 -> Median = 52.",
        ],
      },
    ],
  },
];
