import assert from "node:assert/strict";

// Helpers used inside verify()
const gcd = (a, b) => {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) [x, y] = [y, x % y];
  return x;
};
const lcm = (a, b) => (a / gcd(a, b)) * b;
const ansOpt = (pdf, qNum) => {
  const q = pdf.practiceQuestions[qNum - 1];
  const idx = ["A", "B", "C", "D"].indexOf(q.ans);
  assert.ok(idx >= 0 && idx < 4, `${pdf.filename} Q${qNum} has invalid answer key ${q.ans}`);
  return q.options[idx];
};
const approxEq = (a, b, eps = 1e-9, msg = "") => {
  assert.ok(Math.abs(a - b) <= eps, `${msg} (expected ${b}, got ${a})`);
};

// ============================================================================
// MODULE 05: SURDS AND INDICES
// ============================================================================
const QA_05 = {
  filename: "QA_05_Surds_and_Indices.pdf",
  moduleTag: "MODULE 05",
  folderLabel: "5. Surds & Indices",
  title: "Surds and Indices",
  subtitle: "Master exponent laws, negative and fractional powers, surd simplification, rationalization, comparison, and logarithm basics.",
  keyOutcomes: [
    "Apply all laws of indices confidently, including zero, negative, and fractional exponents.",
    "Simplify, add, subtract, and multiply surds by separating perfect powers and like radicals.",
    "Rationalize denominators using single-term multipliers and binomial conjugates.",
    "Compare surds of different orders quickly using the LCM of root orders.",
    "Use logarithm rules, change of base, and base-10 characteristic to solve power equations.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Understand what powers (indices) and roots (surds) truly mean before using any algebraic shortcuts.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "What Are Indices (Exponents)?",
      red: true,
    },
    {
      type: "text",
      text: "An **index** (also called an **exponent** or **power**) tells you how many times a number—called the **base**—is multiplied by itself. Writing `3^4` is simply shorthand for `3 × 3 × 3 × 3 = 81`. Here, **3** is the base and **4** is the index. Think of indices as a compression language for repeated multiplication.",
    },
    {
      type: "bullets",
      items: [
        "**Positive integer index:** `a^n` means multiply `a` by itself `n` times (`2^5 = 32`).",
        "**Zero index (`a != 0`):** `a^0 = 1`. Why? Because `a^3 ÷ a^3 = a^(3-3) = a^0`, and any nonzero number divided by itself equals **1**.",
        "**Negative index (`a != 0`):** `a^(-n) = 1 / a^n`. Stepping down one power divides by `a`, so stepping below `a^0 = 1` gives `1/a`, `1/a^2`, and so on.",
        "**Fractional index:** `a^(1/n) = n-th root of a`. For example, `8^(1/3) = 2` because multiplying `2` three times gives `8`. In general, `a^(m/n) = (n-th root of a)^m`.",
      ],
    },
    {
      type: "heading",
      text: "What Are Surds (Irrational Roots)?",
      red: true,
    },
    {
      type: "text",
      text: "A **surd** is an unresolved root of a positive rational number that cannot be written exactly as a simple fraction. For example, `sqrt(4) = 2` is **not** a surd because it simplifies cleanly to a rational integer. By contrast, `sqrt(2)`, `sqrt(5)`, and cube root of `7` (`7^(1/3)`) are **surds** because their decimals never terminate or repeat.",
    },
    {
      type: "bullets",
      items: [
        "**Order of a surd:** In `n-th root of a` (`a^(1/n)`), `n` is the **order** and `a` is the **radicand**. `sqrt(5)` is a quadratic surd (order 2); `7^(1/3)` is a cubic surd (order 3).",
        "**Pure vs. Mixed surd:** `sqrt(75)` is a **pure surd** (whole number inside). Pulling out the perfect square `25` gives `5 × sqrt(3)`, which is a **mixed surd**.",
        "**Like vs. Unlike surds:** `3sqrt(2)` and `7sqrt(2)` are **like surds** (same irrational part), so they add to `10sqrt(2)`. `sqrt(2)` and `sqrt(3)` are **unlike surds** and cannot be combined directly.",
      ],
    },
    {
      type: "callout",
      title: "Intuition Check: Always Reduce to Smallest Prime Bases",
      text: "Whenever an equation mixes bases like `4`, `8`, `16`, and `32`, rewrite every number as a power of `2` (`2^2, 2^3, 2^4, 2^5`). Once the bases match, you can simply compare the exponents. The same trick works for `9, 27, 81` (base `3`) and `25, 125` (base `5`).",
      fullWidth: false,
      redBorder: true,
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "Pipeline: How to Simplify and Solve Any Surds & Indices Expression",
      note: "Follow this 4-step workflow to turn messy roots and powers into simple arithmetic.",
      steps: [
        { tag: "STEP 1", title: "Prime Bases", sub: "Rewrite 4, 8, 27 as 2^k, 3^k" },
        { tag: "STEP 2", title: "Apply Laws", sub: "Add / subtract / multiply powers" },
        { tag: "STEP 3", title: "Rationalize", sub: "Clear roots from denominator", highlight: true },
        { tag: "STEP 4", title: "Check & Compare", sub: "Match bases or LCM of orders" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Memorize the pattern, but always remember the simple counting reason behind each law.",
      fullWidth: true,
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "Product & Quotient Laws (Same Base)",
          formula: "a^m × a^n = a^(m+n)   |   a^m ÷ a^n = a^(m-n)",
          why: "Multiplying `m` copies of `a` with `n` copies gives `m + n` copies in total. Dividing cancels `n` common copies from `m`.",
        },
        {
          name: "Power of a Power",
          formula: "(a^m)^n = a^(m × n)   (Note: != a^(m^n))",
          why: "You repeat a group of `m` copies `n` times. Watch out: `(2^3)^2 = 2^6 = 64`, whereas `2^(3^2) = 2^9 = 512`.",
        },
        {
          name: "Power of Product & Quotient",
          formula: "(a × b)^n = a^n × b^n   |   (a / b)^n = a^n / b^n",
          why: "Exponent distributes over multiplication and division, **never** over addition: `(a + b)^2 != a^2 + b^2`.",
        },
        {
          name: "Zero, Negative & Fractional Powers",
          formula: "a^0 = 1  |  a^(-n) = 1 / a^n  |  a^(m/n) = (a^(1/n))^m",
          why: "Take the `n`-th root first to keep numbers small! For `8^(2/3)`, compute `(8^(1/3))^2 = 2^2 = 4`, instead of `64^(1/3)`.",
        },
        {
          name: "Reciprocal Flip Rule",
          formula: "(a / b)^(-n) = (b / a)^n",
          why: "A negative sign on an exponent simply flips the fraction upside down and turns the power positive.",
        },
        {
          name: "Surd Multiplication & Division",
          formula: "(a^(1/n)) × (b^(1/n)) = (ab)^(1/n)   |   sqrt(a) / sqrt(b) = sqrt(a/b)",
          why: "Roots of the **same order** can be merged under one radical sign (for `a, b > 0`).",
        },
        {
          name: "Conjugate Rationalization",
          formula: "(sqrt(a) + sqrt(b))(sqrt(a) - sqrt(b)) = a - b",
          why: "Uses the identity `(x + y)(x - y) = x^2 - y^2` to square both roots and wipe out radicals from the denominator.",
        },
        {
          name: "Nested Square Root Identity",
          formula: "sqrt((a + b) ± 2sqrt(ab)) = sqrt(a) ± sqrt(b)   (a >= b)",
          why: "Because `(sqrt(a) ± sqrt(b))^2 = a + b ± 2sqrt(ab)`. Always pull a `2` outside the inner root first!",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "From classic surd comparisons and nested roots to logarithm rules and base-10 characteristics.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Comparing Surds via LCM of Orders",
      red: true,
    },
    {
      type: "text",
      text: "To compare `2^(1/2)`, `3^(1/3)`, and `5^(1/4)`, you cannot eyeball the values directly because their root orders (`2, 3, 4`) differ. Convert every root to the **same order** using `LCM(2, 3, 4) = 12`:",
    },
    {
      type: "bullets",
      items: [
        "`2^(1/2) = 2^(6/12) = (2^6)^(1/12) = 64^(1/12)`",
        "`3^(1/3) = 3^(4/12) = (3^4)^(1/12) = 81^(1/12)`",
        "`5^(1/4) = 5^(3/12) = (5^3)^(1/12) = 125^(1/12)`",
        "Since `64 < 81 < 125`, the exact ascending order is **`2^(1/2) < 3^(1/3) < 5^(1/4)`**.",
      ],
    },
    {
      type: "heading",
      text: "Type B: Rationalizing Denominators & Telescoping Sums",
      red: true,
    },
    {
      type: "text",
      text: "Dividing by an irrational number like `sqrt(5) - sqrt(3)` is awkward. Multiply numerator and denominator by its **conjugate** `sqrt(5) + sqrt(3)`. Because `(sqrt(5) - sqrt(3))(sqrt(5) + sqrt(3)) = 5 - 3 = 2`, the denominator becomes a clean integer. In telescoping series such as `1/(sqrt(1)+sqrt(2)) + 1/(sqrt(2)+sqrt(3)) + ... + 1/(sqrt(99)+sqrt(100))`, each term flips to `sqrt(k+1) - sqrt(k)` so every middle term cancels, leaving `sqrt(100) - sqrt(1) = 9`.",
    },
    {
      type: "heading",
      text: "Type C: Exponential Equations & Common-Base Trick",
      red: true,
    },
    {
      type: "text",
      text: "If `a^x = a^y` with `a > 0` and `a != 1`, then **`x = y`**. Always factor out the smallest common power in sums like `2^(x+1) + 2^x = 24`: rewrite as `2^x(2 + 1) = 24 => 3 × 2^x = 24 => 2^x = 8 = 2^3 => x = 3`. Never mistakenly add exponents across a `+` sign!",
    },
    {
      type: "heading",
      text: "Type D: Logarithm Basics (Concise Essential Guide)",
      red: true,
    },
    {
      type: "text",
      text: "A **logarithm** is simply an exponent in disguise. It answers: *'What power must I raise the base `a` to, in order to get `b`?'* Formally: **`log_a(b) = x` means `a^x = b`**, valid only when `a > 0`, `a != 1`, and `b > 0`. For instance, `log_2(8) = 3` because `2^3 = 8`, and `log_10(1000) = 3` because `10^3 = 1000`.",
    },
    {
      type: "table",
      fullWidth: true,
      colWidths: [1.5, 2.3, 2.6],
      headers: ["Logarithm Rule", "Formula (valid for a > 0, a != 1, x, y > 0)", "Example / Why It Works"],
      rows: [
        ["Fundamental Identities", "log_a(1) = 0  |  log_a(a) = 1", "Because a^0 = 1 and a^1 = a."],
        ["Product Rule", "log_a(x × y) = log_a(x) + log_a(y)", "Multiplying powers adds their exponents: log_10(20) = log_10(2) + log_10(10)."],
        ["Quotient Rule", "log_a(x / y) = log_a(x) - log_a(y)", "Dividing powers subtracts exponents: log_2(16/4) = 4 - 2 = 2."],
        ["Power Rule", "log_a(x^k) = k × log_a(x)", "Raising to power k multiplies the exponent by k: log_2(8^5) = 5 × 3 = 15."],
        ["Change of Base", "log_a(b) = log_c(b) / log_c(a) = 1 / log_b(a)", "Useful to unify mixed bases: log_4(8) = log_2(8)/log_2(4) = 3/2."],
        ["Base-10 Characteristic", "log_10(N) = Characteristic + Mantissa", "For N >= 1, Characteristic = (digits before decimal) - 1."],
      ],
    },
    {
      type: "diagram",
      kind: "numberLine",
      fullWidth: true,
      title: "Base-10 Characteristic Intuition: Counting Digits Using Powers of 10",
      note: "For any number N between 10^k and 10^(k+1), log_10(N) has integer part (characteristic) k, and N has k + 1 digits.",
      ticks: [
        { label: "1 (10^0)", topLabel: "log = 0" },
        { label: "10 (10^1)", topLabel: "log = 1", highlight: true },
        { label: "100 (10^2)", topLabel: "log = 2" },
        { label: "1000 (10^3)", topLabel: "log = 3", highlight: true },
        { label: "10000 (10^4)", topLabel: "log = 4" },
      ],
      jumps: [
        { from: 1, to: 2, label: "2-digit nums", highlight: false },
        { from: 3, to: 4, label: "4-digit nums", highlight: true },
      ],
    },
    {
      type: "text",
      text: "**Counting Digits with Logs:** Since `log_10(2) ~= 0.3010`, what is `log_10(2^10)`? Using the power rule, `10 × 0.3010 = 3.010`. Its characteristic (integer part) is `3`, so `2^10` has `3 + 1 = 4` digits—indeed `2^10 = 1024`! Similarly, for `0 < N < 1`, say `0.004`, the characteristic is negative (`-3`, written `bar-3`) because there are 2 zeros right after the decimal.",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Worked problems progressing from Easy to Medium to Hard—check every intermediate step.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Fractional & Negative Exponent",
          level: "Easy",
          q: "Evaluate `(27 / 8)^(-2/3)`.",
          steps: [
            "1. Use the negative exponent flip: `(27 / 8)^(-2/3) = (8 / 27)^(2/3)`.",
            "2. Take the cube root first (keeps numbers tiny): `(8^(1/3) / 27^(1/3))^2 = (2 / 3)^2`.",
            "3. Square numerator and denominator: `2^2 / 3^2 = 4/9`.",
          ],
          ans: "4/9",
        },
        {
          title: "Simplifying Like Surds",
          level: "Easy",
          q: "Simplify `sqrt(75) + sqrt(48) - sqrt(27)`.",
          steps: [
            "1. Pull out the largest perfect square from each radicand:",
            "   `sqrt(75) = sqrt(25 × 3) = 5sqrt(3)`",
            "   `sqrt(48) = sqrt(16 × 3) = 4sqrt(3)`",
            "   `sqrt(27) = sqrt(9 × 3) = 3sqrt(3)`",
            "2. Combine the like `sqrt(3)` terms: `(5 + 4 - 3)sqrt(3) = 6sqrt(3)`.",
          ],
          ans: "6sqrt(3)",
        },
        {
          title: "Solving an Exponential Equation",
          level: "Medium",
          q: "Find `x` if `9^(x+1) = 27^(x-1)`.",
          steps: [
            "1. Convert both sides to prime base `3`: `9 = 3^2` and `27 = 3^3`.",
            "2. Substitute: `(3^2)^(x+1) = (3^3)^(x-1)` => `3^(2x+2) = 3^(3x-3)`.",
            "3. Since bases are identical, equate exponents: `2x + 2 = 3x - 3` => `x = 5`.",
            "4. Check: `9^6 = 3^12` and `27^4 = 3^12`. Exact match!",
          ],
          ans: "5",
        },
        {
          title: "Conjugate Rationalization",
          level: "Medium",
          q: "If `x = 1 / (3 - 2sqrt(2))`, find the value of `x + 1/x`.",
          steps: [
            "1. Rationalize `x` using conjugate `3 + 2sqrt(2)`:",
            "   `x = (3 + 2sqrt(2)) / (3^2 - (2sqrt(2))^2) = (3 + 2sqrt(2)) / (9 - 8) = 3 + 2sqrt(2)`.",
            "2. Clearly `1/x = 3 - 2sqrt(2)` (directly from the given fraction!).",
            "3. Add them: `(3 + 2sqrt(2)) + (3 - 2sqrt(2)) = 6`.",
          ],
          ans: "6",
        },
        {
          title: "Nested Surd Simplification",
          level: "Hard",
          q: "Find the positive square root of `14 + 6sqrt(5)`.",
          steps: [
            "1. Keep only `2` outside the inner square root: `6sqrt(5) = 2 × 3sqrt(5) = 2sqrt(9 × 5) = 2sqrt(45)`.",
            "2. We need two numbers whose **sum is 14** and **product is 45**: those are **9 and 5**.",
            "3. Rewrite: `14 + 2sqrt(45) = (sqrt(9) + sqrt(5))^2`.",
            "4. Take the positive square root: `sqrt(9) + sqrt(5) = 3 + sqrt(5)`.",
          ],
          ans: "3 + sqrt(5)",
        },
        {
          title: "Digits of a Large Power via Logs",
          level: "Hard",
          q: "Given `log_10(2) = 0.3010`, how many digits does `2^20` have?",
          steps: [
            "1. Apply the power rule: `log_10(2^20) = 20 × log_10(2) = 20 × 0.3010 = 6.020`.",
            "2. The characteristic (integer part) is `6`.",
            "3. Number of digits = `characteristic + 1 = 6 + 1 = 7`.",
            "4. Sanity check: `2^20 = 1,048,576`, which indeed has **7 digits**.",
          ],
          ans: "7 digits",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "High-speed patterns that save 30+ seconds per problem—and the traps that cost easy marks.",
      fullWidth: true,
    },
    {
      type: "callout",
      title: "High-Speed Shortcuts",
      items: [
        "**Difference-of-Squares Instant Flip:** If `a^2 - b = 1` (like `3^2 - 8 = 1` or `(2)^2 - 3 = 1`), then `1/(a + sqrt(b)) = a - sqrt(b)` instantly—no algebra needed!",
        "**Comparing Equal-Sum Surds:** To compare `sqrt(8) + sqrt(2)` vs `sqrt(7) + sqrt(3)` (both sums inside roots equal `10`), **square both**! Only the product matters: `8 × 2 = 16 < 7 × 3 = 21`, so `sqrt(7) + sqrt(3)` is larger.",
        "**Equal-Difference Surds (Decreasing Gap):** For `sqrt(n+1) - sqrt(n)`, rationalize to `1/(sqrt(n+1) + sqrt(n))`. As `n` grows, the denominator grows, so the value gets **smaller**! Thus `sqrt(5) - sqrt(4) > sqrt(10) - sqrt(9)`.",
        "**Remember Essential Logs:** `log_10(2) ~= 0.3010`, `log_10(3) ~= 0.4771`, `log_10(5) = 1 - log_10(2) ~= 0.6990`, `log_10(7) ~= 0.8451`. Every log from 1 to 10 builds from these!",
      ],
      fullWidth: false,
    },
    { type: "colBreak" },
    {
      type: "callout",
      title: "Common Mistakes to Avoid",
      redBorder: true,
      items: [
        "**Trap 1 — Adding exponents across `+`:** `2^3 + 2^3` is `2 × 2^3 = 2^4 = 16`, **NOT** `2^6 = 64` or `4^3`.",
        "**Trap 2 — Parentheses with negative bases:** `(-3)^2 = +9`, whereas `-3^2 = -(3^2) = -9`.",
        "**Trap 3 — Tower vs. nested powers:** `(2^2)^3 = 2^6 = 64`, while `2^(2^3) = 2^8 = 256`. Work power towers **top-down**.",
        "**Trap 4 — Splitting a square root over `+`:** `sqrt(9 + 16) = sqrt(25) = 5`, **NOT** `sqrt(9) + sqrt(16) = 7`.",
        "**Trap 5 — Sign mistake on logs:** `log(a + b)` does **NOT** equal `log(a) + log(b)`. And `log(a) / log(b)` is `log_b(a)`, **NOT** `log(a - b)`.",
      ],
      fullWidth: false,
    },
    {
      type: "table",
      fullWidth: true,
      colWidths: [1.8, 2.3, 2.0],
      headers: ["What You See", "Fastest First Move", "Typical Trap"],
      rows: [
        ["Mixed bases (4, 8, 16, 32)", "Convert every base to primes (2^k)", "Trying to equate powers before matching bases"],
        ["1 / (a + sqrt(b))", "Check a^2 - b; if 1, flip sign directly", "Forgetting to multiply numerator too"],
        ["Compare a^(1/m), b^(1/n)", "Raise all to LCM(m, n)", "Comparing base values without equalizing order"],
        ["sqrt(p ± 2sqrt(q))", "Split p = x + y with x × y = q", "Forgetting to keep exact '2' outside inner root"],
        ["Digits in a^k", "floor(k × log_10(a)) + 1", "Forgetting the '+1' after taking floor"],
      ],
    },
  ],
  practiceNoteTitle: "Notation & Instructions",
  practiceNote: "Throughout these 20 questions: `a^(1/n)` denotes the positive n-th root of `a`, `sqrt(x)` denotes the principal (positive) square root, and `log_a(b)` denotes the logarithm of `b` to base `a` (`a > 0, a != 1, b > 0`). Solve without a calculator and double-check signs on negative exponents before viewing the Answer Key.",
  practiceQuestions: [
    {
      level: "Easy",
      q: "What is the simplified value of `2^4 × 2^(-2) × 2^3`?",
      options: ["16", "32", "64", "8"],
      ans: "B",
      sol: "With the same base `2`, add the exponents: `4 + (-2) + 3 = 5`. Therefore `2^5 = 32`.",
    },
    {
      level: "Easy",
      q: "Evaluate `(64 / 27)^(-2/3)`.",
      options: ["16/9", "9/16", "3/4", "4/3"],
      ans: "B",
      sol: "Flip the fraction to remove the negative sign: `(27 / 64)^(2/3)`. Take the cube root first: `(3 / 4)^2 = 9/16`.",
    },
    {
      level: "Easy",
      q: "Simplify `sqrt(108) - sqrt(48) + sqrt(12)`.",
      options: ["2sqrt(3)", "3sqrt(3)", "4sqrt(3)", "6sqrt(3)"],
      ans: "C",
      sol: "Extract perfect squares: `sqrt(108) = 6sqrt(3)`, `sqrt(48) = 4sqrt(3)`, `sqrt(12) = 2sqrt(3)`. Combine: `(6 - 4 + 2)sqrt(3) = 4sqrt(3)`.",
    },
    {
      level: "Easy",
      q: "What is the value of `5^0 + 5^(-1) × 25`?",
      options: ["5", "6", "10", "26"],
      ans: "B",
      sol: "`5^0 = 1` and `5^(-1) × 25 = (1/5) × 25 = 5`. Adding both gives `1 + 5 = 6`.",
    },
    {
      level: "Easy",
      q: "Find `log_3(81)`.",
      options: ["3", "4", "9", "27"],
      ans: "B",
      sol: "Ask: what power of `3` gives `81`? Since `3^1 = 3, 3^2 = 9, 3^3 = 27, 3^4 = 81`, `log_3(81) = 4`.",
    },
    {
      level: "Easy",
      q: "If `(3 / 5)^x = 125 / 27`, what is the value of `x`?",
      options: ["3", "-3", "1/3", "-1/3"],
      ans: "B",
      sol: "Notice `125 / 27 = (5 / 3)^3 = (3 / 5)^(-3)`. Comparing exponents with `(3 / 5)^x` gives `x = -3`.",
    },
    {
      level: "Easy",
      q: "Rationalize the denominator of `12 / sqrt(6)`.",
      options: ["2sqrt(6)", "6sqrt(2)", "sqrt(6)", "3sqrt(6)"],
      ans: "A",
      sol: "Multiply top and bottom by `sqrt(6)`: `(12 × sqrt(6)) / 6 = 2sqrt(6)`.",
    },
    {
      level: "Medium",
      q: "Find `x` if `4^(x+1) = 8^(x-2)`.",
      options: ["6", "7", "8", "9"],
      ans: "C",
      sol: "Rewrite in base `2`: `(2^2)^(x+1) = (2^3)^(x-2)` => `2^(2x+2) = 2^(3x-6)`. Equate powers: `2x + 2 = 3x - 6` => `x = 8`.",
    },
    {
      level: "Medium",
      q: "Which of the following surds is the **largest**?",
      options: ["2^(1/2)", "3^(1/3)", "4^(1/4)", "6^(1/6)"],
      ans: "B",
      sol: "LCM of orders `(2, 3, 4, 6)` is `12`. Raise each to power `12`: `(2^(1/2))^12 = 2^6 = 64`; `(3^(1/3))^12 = 3^4 = 81`; `(4^(1/4))^12 = 4^3 = 64`; `(6^(1/6))^12 = 6^2 = 36`. The largest is `81`, corresponding to `3^(1/3)`.",
    },
    {
      level: "Medium",
      q: "If `x = 2 + sqrt(3)`, what is the value of `x + 1/x`?",
      options: ["2sqrt(3)", "4", "7", "2"],
      ans: "B",
      sol: "Check `2^2 - (sqrt(3))^2 = 4 - 3 = 1`. Therefore `1/x = 2 - sqrt(3)`. Adding: `(2 + sqrt(3)) + (2 - sqrt(3)) = 4`.",
    },
    {
      level: "Medium",
      q: "Solve for `x`: `3^(x+2) + 3^x = 90`.",
      options: ["1", "2", "3", "4"],
      ans: "B",
      sol: "Factor out `3^x`: `3^x(3^2 + 1) = 90` => `3^x(10) = 90` => `3^x = 9 = 3^2`, so `x = 2`.",
    },
    {
      level: "Medium",
      q: "Evaluate `(2^3)^2 ÷ 2^(3^2)`.",
      options: ["1", "1/4", "1/8", "8"],
      ans: "C",
      sol: "`(2^3)^2 = 2^(3×2) = 2^6 = 64`, while the power tower `2^(3^2) = 2^9 = 512`. Dividing: `2^6 ÷ 2^9 = 2^(-3) = 1/8`.",
    },
    {
      level: "Medium",
      q: "What is the value of `log_10(25) + log_10(4)`?",
      options: ["1", "2", "3", "100"],
      ans: "B",
      sol: "By the product rule: `log_10(25) + log_10(4) = log_10(25 × 4) = log_10(100) = 2` because `10^2 = 100`.",
    },
    {
      level: "Medium",
      q: "Simplify `log_4(32)` using the change-of-base rule.",
      options: ["2", "5/2", "3/2", "8"],
      ans: "B",
      sol: "Switch to base `2`: `log_4(32) = log_2(32) / log_2(4) = 5 / 2`. Check: `4^(5/2) = (4^(1/2))^5 = 2^5 = 32`.",
    },
    {
      level: "Medium",
      q: "If `a = sqrt(5) + sqrt(3)` and `b = sqrt(5) - sqrt(3)`, what is `a^2 + b^2`?",
      options: ["16", "14", "8", "4sqrt(15)"],
      ans: "A",
      sol: "`a^2 = 5 + 3 + 2sqrt(15) = 8 + 2sqrt(15)` and `b^2 = 8 - 2sqrt(15)`. Adding cancels the cross terms: `8 + 8 = 16`.",
    },
    {
      level: "Hard",
      q: "Find the positive square root of `11 - 2sqrt(30)`.",
      options: ["sqrt(6) + sqrt(5)", "sqrt(6) - sqrt(5)", "sqrt(10) - 1", "3 - sqrt(2)"],
      ans: "B",
      sol: "Find two numbers with sum `11` and product `30`: they are `6` and `5`. Since `6 > 5`, `(sqrt(6) - sqrt(5))^2 = 6 + 5 - 2sqrt(30) = 11 - 2sqrt(30)`. Positive root is `sqrt(6) - sqrt(5)`.",
    },
    {
      level: "Hard",
      q: "Evaluate the telescoping sum `1/(sqrt(1)+sqrt(2)) + 1/(sqrt(2)+sqrt(3)) + ... + 1/(sqrt(24)+sqrt(25))`.",
      options: ["3", "4", "5", "6"],
      ans: "B",
      sol: "Rationalize each term: `1/(sqrt(k)+sqrt(k+1)) = sqrt(k+1) - sqrt(k)`. Summing from `k = 1` to `24`: `(sqrt(2)-sqrt(1)) + (sqrt(3)-sqrt(2)) + ... + (sqrt(25)-sqrt(24)) = sqrt(25) - sqrt(1) = 5 - 1 = 4`.",
    },
    {
      level: "Hard",
      q: "If `2^x = 3^y = 6^(-z)`, what is the value of `1/x + 1/y + 1/z`?",
      options: ["1", "-1", "0", "6"],
      ans: "C",
      sol: "Set `2^x = 3^y = 6^(-z) = k`. Then `2 = k^(1/x)`, `3 = k^(1/y)`, `6 = k^(-1/z)`. Since `2 × 3 = 6`, we get `k^(1/x + 1/y) = k^(-1/z)`. Equating exponents: `1/x + 1/y = -1/z`, so `1/x + 1/y + 1/z = 0`.",
    },
    {
      level: "Hard",
      q: "Given `log_10(2) = 0.3010` and `log_10(3) = 0.4771`, how many digits are in `6^10`?",
      options: ["7", "8", "9", "10"],
      ans: "B",
      sol: "`log_10(6^10) = 10 × log_10(2 × 3) = 10 × (0.3010 + 0.4771) = 10 × 0.7781 = 7.781`. Characteristic is `7`, so number of digits = `7 + 1 = 8`. (Check: `6^10 = 60,466,176` has 8 digits.)",
    },
    {
      level: "Hard",
      q: "If `x = 1 / (2 + sqrt(3))`, find the value of `x^2 - 4x + 5`.",
      options: ["2", "4", "6", "1"],
      ans: "B",
      sol: "Rationalize: `x = 2 - sqrt(3)`. Rearrange: `x - 2 = -sqrt(3)`. Square both sides: `x^2 - 4x + 4 = 3` => `x^2 - 4x = -1`. Therefore `x^2 - 4x + 5 = -1 + 5 = 4`.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      colWidths: [1.4, 2.2, 2.2],
      headers: ["Concept", "Core Rule", "Quick Test Tip"],
      rows: [
        ["Exponent Laws", "a^m × a^n = a^(m+n); (a^m)^n = a^(mn); a^(-n) = 1/a^n", "Rewrite every base into primes (2, 3, 5) first."],
        ["Fractional Powers", "a^(m/n) = (n-th root of a)^m", "Always take the root first to avoid huge integers."],
        ["Rationalization", "(sqrt(a)+sqrt(b))(sqrt(a)-sqrt(b)) = a - b", "If a^2 - b = 1, reciprocal simply flips the sign."],
        ["Comparing Surds", "Raise all terms to LCM of root orders", "For equal-sum sqrt pairs, largest product wins."],
        ["Logarithms", "log_a(b)=x <=> a^x=b; log(xy)=log x + log y", "Digits of N = floor(log_10 N) + 1."],
      ],
    },
    {
      type: "callout",
      title: "Last-Minute Checklist",
      text: "Check **base signs** (`-3^2 != (-3)^2`), watch **power towers** (`2^(3^2) = 512 != 64`), never distribute powers/roots over `+` or `-`, and verify log arguments are strictly positive.",
      fullWidth: true,
      redBorder: true,
    },
  ],
};

// ============================================================================
// MODULE 06: PERCENTAGES
// ============================================================================
const QA_06 = {
  filename: "QA_06_Percentages.pdf",
  moduleTag: "MODULE 06",
  folderLabel: "6. Percentages",
  title: "Percentages",
  subtitle: "Build rock-solid speed with fraction equivalents, multiplying factors, reverse percentages, successive change, elections, and Venn problems.",
  keyOutcomes: [
    "Convert effortlessly between fractions, decimals, and percentages using the 1/2 to 1/16 table.",
    "Avoid the reverse percentage trap when moving between 'more than' and 'less than'.",
    "Compute successive percentage changes with both `a + b + ab/100` and multiplying factors.",
    "Solve `Price × Consumption = Expenditure` problems mentally using reciprocal ratios.",
    "Handle election margins and Venn-based pass/fail percentage questions accurately.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Percentage literally means 'per hundred'—a universal yardstick for comparing unequal totals.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Why Do We Use Percentages?",
      red: true,
    },
    {
      type: "text",
      text: "Imagine scoring `36` out of `50` in Math and `56` out of `80` in Science. Comparing raw scores is misleading because the totals differ. Converting both to a base of **100** makes them comparable instantly: `36/50 × 100 = 72%` and `56/80 × 100 = 70%`. The symbol **`%`** literally means **`/ 100`** (`per centum`).",
    },
    {
      type: "bullets",
      items: [
        "**Percentage to fraction:** Divide by `100` (e.g., `25% = 25/100 = 1/4`).",
        "**Fraction to percentage:** Multiply by `100%` (e.g., `3/8 × 100% = 37.5%`).",
        "**Percentage to decimal:** Shift decimal two places left (`12.5% = 0.125`).",
        "**Base rule ('of' / 'than'):** The number right after **'of'** or **'than'** goes in the **denominator**. 'What % of B is A?' = `(A/B) × 100%`.",
      ],
    },
    {
      type: "heading",
      text: "High-Yield Fraction-to-Percentage Conversion Table",
      red: true,
    },
    {
      type: "text",
      text: "Replacing messy decimal multiplications with simple fractions is the single biggest speed booster in Quantitative Aptitude. Memorize these core equivalents:",
    },
    {
      type: "table",
      fullWidth: true,
      colWidths: [1, 1.3, 1, 1.3, 1, 1.4],
      headers: ["Fraction", "Percent", "Fraction", "Percent", "Fraction", "Percent"],
      rows: [
        ["1/2", "50%", "1/7", "14.28% (14 2/7%)", "1/12", "8.33% (8 1/3%)"],
        ["1/3", "33.33% (33 1/3%)", "1/8", "12.5%", "1/14", "7.14% (7 1/7%)"],
        ["2/3", "66.67% (66 2/3%)", "3/8", "37.5%", "1/15", "6.67% (6 2/3%)"],
        ["1/4", "25%", "5/8", "62.5%", "1/16", "6.25%"],
        ["3/4", "75%", "7/8", "87.5%", "1/20", "5%"],
        ["1/5", "20%", "1/9", "11.11% (11 1/9%)", "1/25", "4%"],
        ["1/6", "16.67% (16 2/3%)", "1/10", "10%", "5/6", "83.33% (83 1/3%)"],
        ["1/11", "9.09% (9 1/11%)", "1/13", "7.69% (7 9/13%)", "1/40", "2.5%"],
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Think in terms of Multiplying Factors (MF) to chain percentage changes effortlessly.",
      fullWidth: true,
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "Percentage Change",
          formula: "% Change = ((New - Old) / Old) × 100%",
          why: "You always measure growth or drop relative to the **original (Old)** starting value, never the new value.",
        },
        {
          name: "Multiplying Factor (MF)",
          formula: "Increase by r%: New = Old × (1 + r/100)  |  Decrease: Old × (1 - r/100)",
          why: "A `20%` jump multiplies by `1.2` (`6/5`); a `25%` drop multiplies by `0.75` (`3/4`). One multiplication beats two steps!",
        },
        {
          name: "Reverse Percentage Rule",
          formula: "If A is r% more than B -> B is [r / (100 + r)] × 100% less than A",
          why: "The denominator switches from `B` (`100`) to `A` (`100 + r`). For `25%` (`+1/4`) more, reverse is `-1/(4+1) = -1/5 = 20%` less!",
        },
        {
          name: "Reverse Decrease Rule",
          formula: "If A is r% less than B -> B is [r / (100 - r)] × 100% more than A",
          why: "If A is `20%` (`-1/5`) less than B, going back up adds `1/(5-1) = +1/4 = 25%` more.",
        },
        {
          name: "Successive % Change (2 Steps)",
          formula: "Net % Change = a + b + (a × b) / 100",
          why: "Use `+` for increase and `-` for decrease. The `ab/100` term accounts for the second change applying to the **already changed** amount.",
        },
        {
          name: "Price × Consumption = Expenditure",
          formula: "Constant Exp => If Price goes +1/x, Consumption goes -1/(x+1)",
          why: "Price and Consumption are inversely related when budget is fixed: `(1 + 1/x) × (1 - 1/(x+1)) = ((x+1)/x) × (x/(x+1)) = 1`.",
        },
        {
          name: "Population Growth / Depreciation",
          formula: "Value after n years = P × (1 ± r/100)^n",
          why: "Each year compounds on the previous year's total—exact same idea as multiplying factors repeated `n` times.",
        },
        {
          name: "Two-Set Venn Inclusion-Exclusion",
          formula: "n(A OR B) = n(A) + n(B) - n(A AND B)",
          why: "Adding `n(A) + n(B)` double-counts the overlap `n(A AND B)`, so subtract it once. Neither = `100% - n(A OR B)`.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "See how real aptitude problems apply percentages across budgets, elections, and pass/fail surveys.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: The Reverse Percentage Trap (+x% and -x% Never Cancel)",
      red: true,
    },
    {
      type: "text",
      text: "Suppose a shirt costs `Rs. 100`. Increase the price by `20%` -> `Rs. 120`. Now cut it by `20%` -> `20%` of `120` is `Rs. 24`, so final price is `Rs. 96` (a net **`4%` loss**)! Using `a + b + ab/100`: `+20 - 20 + (20)(-20)/100 = -4%`. Whenever something changes by `+r%` and `-r%`, you **always** get a net loss of **`(r^2 / 100)%`**.",
    },
    {
      type: "heading",
      text: "Type B: Price × Consumption = Expenditure",
      red: true,
    },
    {
      type: "text",
      text: "When a family fixes its monthly sugar budget (`Expenditure = constant`), rising prices force lower quantity. Use ratio method! If price increases by `25%` (`4 -> 5`), consumption must reverse (`5 -> 4`), a drop of `1/5 = 20%`. If the question gives an exact quantity difference (e.g., 'buys `4 kg` less for `Rs. 400`'), then `1 unit = 4 kg`, so old quantity = `20 kg` (`Rs. 20/kg`) and new quantity = `16 kg` (`Rs. 25/kg`).",
    },
    {
      type: "heading",
      text: "Type C: Elections & Voter Lists",
      red: true,
    },
    {
      type: "text",
      text: "Read carefully whether percentages are taken out of **Total Registered Voters**, **Votes Cast**, or **Valid Votes**! Always draw a top-down tree: `Total Voters -> Subtract non-voters -> Votes Cast -> Subtract invalid votes -> Valid Votes -> Winner vs. Loser`. Remember: if Winner gets `58%` of **valid votes**, Loser gets `42%`, and the **margin** is `58% - 42% = 16%` of valid votes.",
    },
    {
      type: "heading",
      text: "Type D: Venn-Based Pass / Fail Problems",
      red: true,
    },
    {
      type: "text",
      text: "In exam surveys (e.g., `65%` passed Math, `55%` passed English, `30%` passed both), students who passed **both** were counted twice—once inside Math and once inside English. Always label the **center overlap first**, then subtract it to find **'Only Math'** (`65 - 30 = 35%`) and **'Only English'** (`55 - 30 = 25%`). Total who passed at least one subject = `35 + 30 + 25 = 90%`, so **`10%` failed both**!",
    },
    {
      type: "diagram",
      kind: "venn",
      fullWidth: true,
      title: "Venn Diagram for Pass / Fail Percentage Problems (Sample: 65% Math, 55% English, 30% Both)",
      note: "Always place the overlap FIRST! Only-A = A - Both, Only-B = B - Both, Neither = 100% - (Only-A + Both + Only-B).",
      panels: [
        {
          kind: "overlap",
          labels: ["Math 35%", "Eng 25%"],
          mid: "30%",
          caption: "Passed >= 1 subject: 35+30+25 = 90% (Failed both: 10%)",
        },
        {
          kind: "overlap",
          labels: ["Fail M 25%", "Fail E 35%"],
          mid: "10%",
          caption: "Mirror view (same class): Failed >= 1 = 70% (Passed both: 30%)",
        },
      ],
    },
    {
      type: "text",
      text: "**Why both panels agree:** The `35%` who passed *only* Math are the exact same `35%` who failed *only* English! Likewise, the `25%` who passed *only* English failed *only* Math, and the `10%` who failed both sit in the middle of Panel 2. So `Fail Math = 25% + 10% = 35%`, `Fail English = 35% + 10% = 45%`, and `100% - (25 + 10 + 35) = 30%` passed both.",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "Multiplying Factor Chain for 3 Successive Changes (+20%, -10%, +25%)",
      note: "Convert each step to a clean fraction so factors cancel before multiplying!",
      steps: [
        { tag: "START", title: "Base = 100", sub: "Original value" },
        { tag: "+20%", title: "× 6 / 5", sub: "100 -> 120" },
        { tag: "-10%", title: "× 9 / 10", sub: "120 -> 108" },
        { tag: "+25%", title: "× 5 / 4", sub: "108 -> 135 (+35%)", highlight: true },
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six fully worked examples spanning reverse %, expenditure, elections, Venn pass/fail, and successive change.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Reverse Percentage Shortcut",
          level: "Easy",
          q: "Aman's salary is `25%` more than Ravi's salary. By what percentage is Ravi's salary less than Aman's?",
          steps: [
            "1. Fraction equivalent: `25% = +1/4` (if Ravi = `4` units, Aman = `4 + 1 = 5` units).",
            "2. Moving from Aman (`5`) down to Ravi (`4`) drops `1` unit out of **`5`**.",
            "3. Convert: `(1/5) × 100% = 20%`. (Formula check: `25 / (100 + 25) × 100 = 20%`.)",
          ],
          ans: "20%",
        },
        {
          title: "Quick Mental Percentage",
          level: "Easy",
          q: "Find `37.5%` of `640` + `16.67%` of `360`.",
          steps: [
            "1. Use fraction table: `37.5% = 3/8` and `16.67% = 1/6`.",
            "2. First term: `(3/8) × 640 = 3 × 80 = 240`.",
            "3. Second term: `(1/6) × 360 = 60`.",
            "4. Sum: `240 + 60 = 300`.",
          ],
          ans: "300",
        },
        {
          title: "Price × Consumption Budget",
          level: "Medium",
          q: "When the price of rice rises by `20%`, a household buys `5 kg` less for `Rs. 600`. Find the new price per kg.",
          steps: [
            "1. Price rises `20%` = `+1/5`, so ratio `Old P : New P = 5 : 6`.",
            "2. For fixed budget (`Rs. 600`), consumption reverses: `Old Q : New Q = 6 : 5`.",
            "3. Difference is `6 - 5 = 1 unit = 5 kg`.",
            "4. Therefore `New Q = 5 × 5 = 25 kg` -> `New Price = 600 / 25 = Rs. 24/kg`.",
            "   (Check: Old Q = 30 kg, Old P = Rs. 20/kg, `+20%` of 20 = 24!)",
          ],
          ans: "Rs. 24/kg",
        },
        {
          title: "Election with Invalid Votes",
          level: "Medium",
          q: "In a two-candidate election, `10%` of voters did not vote and `10%` of votes cast were invalid. The winner got `55%` of valid votes and won by `1,620` votes. Find total registered voters.",
          steps: [
            "1. Let total voters = `T`.",
            "2. Votes cast = `90%` of `T` = `0.9T`. Valid votes = `90%` of `0.9T` = `0.81T`.",
            "3. Winner gets `55%`, loser gets `45%` of valid votes -> margin = **`10%`** of valid votes.",
            "4. `0.10 × 0.81T = 1,620` => `0.081T = 1,620` => `T = 1,620 / 0.081 = 20,000`.",
          ],
          ans: "20,000 voters",
        },
        {
          title: "Venn Pass / Fail Problem",
          level: "Hard",
          q: "In an exam, `68%` passed Physics, `54%` passed Chemistry, and `18%` failed both. If `160` students passed **both** subjects, find the total number of students.",
          steps: [
            "1. Since `18%` failed both, `100% - 18% = 82%` passed **at least one** subject.",
            "2. By inclusion-exclusion: `82% = 68% + 54% - Both%` => `Both% = 122% - 82% = 40%`.",
            "3. Given `40%` of Total = `160` -> Total = `160 × (100 / 40) = 400`.",
          ],
          ans: "400 students",
        },
        {
          title: "Income, Savings & Expenditure",
          level: "Hard",
          q: "Meera spends `75%` of her income. Her income rises by `20%` and her expenditure rises by `10%`. Find the percentage increase in her savings.",
          steps: [
            "1. Assume Income = `100`. Then Expenditure = `75`, Savings = `25`.",
            "2. New Income = `120` (`+20%`). New Expenditure = `75 × 1.10 = 82.5` (`+10%`).",
            "3. New Savings = `120 - 82.5 = 37.5`.",
            "4. Increase in Savings = `37.5 - 25 = 12.5` -> `% Increase = (12.5 / 25) × 100% = 50%`.",
          ],
          ans: "50%",
        },
      ],
    },
    { type: "pageBreak" },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Small mental habits that eliminate silly base-errors and double your calculation speed.",
      fullWidth: true,
    },
    {
      type: "callout",
      title: "Time-Saving Shortcuts",
      items: [
        "**Reversibility Trick (`a% of b = b% of a`):** Need `16% of 25`? Flip it to `25% of 16 = 4`! Works for every pair of numbers.",
        "**10% - 1% Building Blocks:** Break `18% of 450` into `20% - 2%` = `90 - 9 = 81`. Much faster than multiplying by `0.18`.",
        "**AB Constant Ratio Trick:** If `+x%` change is written as fraction `+p/q`, the reverse drop to return to original is always `-p/(q+p)`.",
        "**Assume Total = 100 (or LCM):** Whenever the question only gives and asks for percentages (no rupees/counts), pick `100` to kill all algebra!",
      ],
      fullWidth: false,
    },
    { type: "colBreak" },
    {
      type: "callout",
      title: "Common Mistakes to Avoid",
      redBorder: true,
      items: [
        "**Trap 1 — Wrong base:** Changing from `80` to `100` is `+25%` (on `80`), while changing from `100` to `80` is `-20%` (on `100`).",
        "**Trap 2 — Percentage points vs. percent:** Moving from `20%` to `25%` is `+5 percentage points`, **not** `+5%`—it is a **`25%` relative increase** (`5/20`).",
        "**Trap 3 — Adding successive percentages:** `+10%` then `+20%` is **`+32%`**, NOT `+30%`. Always include `ab/100`!",
        "**Trap 4 — Election denominator mix-up:** 'Invalid votes were 10% of votes **cast**' is NOT the same as '10% of **registered** voters'. Track the base step by step.",
      ],
      fullWidth: false,
    },
    {
      type: "table",
      fullWidth: true,
      colWidths: [1.8, 2.3, 2.1],
      headers: ["Common Problem Type", "One-Line Mental Anchor", "Quick Example Check"],
      rows: [
        ["+r% then -r%", "Always net loss = (r^2 / 100)%", "+20% then -20% -> -4%"],
        ["Fixed Budget (P × Q = E)", "Price +p/q -> Consumption -p/(q+p)", "Price +25% (+1/4) -> Qty -20% (-1/5)"],
        ["Fresh -> Dry Fruit", "Equate unchanged pulp weight", "20% of 100 kg = 80% of 25 kg"],
        ["Two-Subject Pass/Fail", "At least 1 = A + B - Both", "60% + 50% - 20% = 90% (10% neither)"],
        ["Election Margin", "Margin = (W% - L%) × Valid Votes", "58% vs 42% -> 16% margin"],
      ],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "What is `16%` of `250`?",
      options: ["32", "36", "40", "45"],
      ans: "C",
      sol: "Use the flip rule: `16% of 250 = 250% of 16 = 2.5 × 16 = 40`. (Or `0.16 × 250 = 40`.)",
    },
    {
      level: "Easy",
      q: "Express the fraction `5/8` as a percentage.",
      options: ["58.5%", "62.5%", "65%", "67.5%"],
      ans: "B",
      sol: "Multiply by `100%`: `(5/8) × 100% = 500/8% = 62.5%`.",
    },
    {
      level: "Easy",
      q: "A number increases from `80` to `100`. What is the percentage increase?",
      options: ["20%", "22%", "25%", "30%"],
      ans: "C",
      sol: "Increase = `100 - 80 = 20`. Base (original) = `80`. `% Increase = (20/80) × 100% = 25%`.",
    },
    {
      level: "Easy",
      q: "If `30%` of a number is `126`, what is the number?",
      options: ["380", "400", "420", "450"],
      ans: "C",
      sol: "`0.30 × N = 126` => `N = 126 / 0.30 = 1260 / 3 = 420`.",
    },
    {
      level: "Easy",
      q: "If `A` is `20%` less than `B`, by what percent is `B` more than `A`?",
      options: ["20%", "25%", "16.67%", "30%"],
      ans: "B",
      sol: "`20% = -1/5`, so let `B = 5`, `A = 4`. Then `B` exceeds `A` by `1` on base `4`: `(1/4) × 100% = 25%`.",
    },
    {
      level: "Easy",
      q: "A student scores `45` marks and fails by `15` marks. If the passing mark is `40%`, what are the maximum marks?",
      options: ["120", "140", "150", "180"],
      ans: "C",
      sol: "Passing marks = `45 + 15 = 60`. Given `40%` of Max = `60` => `Max = 60 × (100/40) = 150`.",
    },
    {
      level: "Easy",
      q: "Compute `66.67%` (exact `2/3`) of `270` plus `12.5%` of `160`.",
      options: ["190", "200", "210", "220"],
      ans: "B",
      sol: "`(2/3) × 270 = 180` and `(1/8) × 160 = 20`. Total = `180 + 20 = 200`.",
    },
    {
      level: "Medium",
      q: "A price is increased by `20%` and then decreased by `20%`. What is the net percentage change?",
      options: ["No change", "2% decrease", "4% decrease", "4% increase"],
      ans: "C",
      sol: "Using `a + b + ab/100`: `+20 + (-20) + (20 × -20)/100 = -4%`, i.e. a **4% decrease**.",
    },
    {
      level: "Medium",
      q: "The length of a rectangle increases by `25%` and its breadth decreases by `12%`. Find the net percentage change in area.",
      options: ["10% increase", "13% increase", "8% increase", "12% increase"],
      ans: "A",
      sol: "`a = +25`, `b = -12`. Net change = `25 - 12 + (25 × -12)/100 = 13 - 3 = +10%` (10% increase).",
    },
    {
      level: "Medium",
      q: "If sugar price rises by `25%`, by what percent must a family cut its consumption so expenditure stays unchanged?",
      options: ["25%", "20%", "18%", "15%"],
      ans: "B",
      sol: "Price ratio is `4 : 5` (`+25%`), so consumption ratio reverses to `5 : 4`. Reduction = `(1/5) × 100% = 20%`.",
    },
    {
      level: "Medium",
      q: "A town's population grows `10%` in year 1 and `20%` in year 2. If it started at `50,000`, what is the population after 2 years?",
      options: ["65,000", "66,000", "64,000", "67,500"],
      ans: "B",
      sol: "Multiply successively: `50,000 × 1.10 × 1.20 = 55,000 × 1.20 = 66,000`.",
    },
    {
      level: "Medium",
      q: "A machine worth `Rs. 1,00,000` depreciates by `10%` every year. What is its value after `3` years?",
      options: ["Rs. 70,000", "Rs. 72,000", "Rs. 72,900", "Rs. 75,000"],
      ans: "C",
      sol: "Value = `1,00,000 × (0.9)^3 = 1,00,000 × 0.729 = Rs. 72,900`.",
    },
    {
      level: "Medium",
      q: "In an election between two candidates, the winner receives `58%` of valid votes and wins by a margin of `640` votes. How many valid votes were cast?",
      options: ["3,600", "4,000", "4,200", "4,800"],
      ans: "B",
      sol: "Winner = `58%`, Loser = `42%`. Margin = `58% - 42% = 16%` of valid votes = `640`. Valid votes = `640 / 0.16 = 4,000`.",
    },
    {
      level: "Medium",
      q: "In a class, `60%` passed Math, `50%` passed Science, and `20%` passed both. What percentage failed **both** subjects?",
      options: ["10%", "15%", "20%", "25%"],
      ans: "A",
      sol: "Passed at least one = `60% + 50% - 20% = 90%`. Therefore failed both = `100% - 90% = 10%`.",
    },
    {
      level: "Medium",
      q: "After a `15%` salary hike, Kabir earns `Rs. 27,600`. What was his original salary?",
      options: ["Rs. 23,460", "Rs. 24,000", "Rs. 24,200", "Rs. 25,000"],
      ans: "B",
      sol: "Original × `1.15 = 27,600` => Original = `27,600 / 1.15 = Rs. 24,000`. (Never subtract `15%` from `27,600`!)",
    },
    {
      level: "Medium",
      q: "Fresh grapes contain `80%` water and dry grapes contain `20%` water. How many kg of dry grapes come from `100 kg` of fresh grapes?",
      options: ["20 kg", "25 kg", "30 kg", "40 kg"],
      ans: "B",
      sol: "Focus on the **unchanged pulp**: Fresh grapes have `20%` pulp -> `20% of 100 = 20 kg`. Dry grapes have `80%` pulp -> `0.80 × D = 20` => `D = 25 kg`.",
    },
    {
      level: "Hard",
      q: "When petrol price drops by `20%`, a biker buys `6 litres` more for `Rs. 1,200`. What was the **original** price per litre?",
      options: ["Rs. 40", "Rs. 45", "Rs. 50", "Rs. 60"],
      ans: "C",
      sol: "Price ratio `Old : New = 5 : 4` (`-20%`). Quantity ratio `Old : New = 4 : 5`. Difference `1 unit = 6 L`, so `Old Q = 4 × 6 = 24 L`. Original price = `1,200 / 24 = Rs. 50/L`.",
    },
    {
      level: "Hard",
      q: "In an election, `20%` of registered voters did not cast their votes and `500` votes were declared invalid. The winner got `60%` of valid votes and won by `1,500` votes. Find total registered voters.",
      options: ["8,000", "9,375", "10,000", "10,500"],
      ans: "C",
      sol: "Winner margin = `60% - 40% = 20%` of valid votes = `1,500` => Valid votes = `1,500 / 0.20 = 7,500`. Add back invalid votes: Votes cast = `7,500 + 500 = 8,000`. Since `8,000` is `80%` of registered voters, Total = `8,000 / 0.80 = 10,000`.",
    },
    {
      level: "Hard",
      q: "In a test, `72%` passed English, `65%` passed Quant, and `15%` failed both. If `208` students passed both subjects, how many total students appeared?",
      options: ["350", "380", "400", "450"],
      ans: "C",
      sol: "Passed at least one = `100% - 15% = 85%`. Overlap (passed both) = `72% + 65% - 85% = 52%`. Since `52%` = `208`, Total = `208 / 0.52 = 400`.",
    },
    {
      level: "Hard",
      q: "Raj spends `80%` of his income. If his income rises by `25%` and his expenditure rises by `20%`, by what percent do his savings increase?",
      options: ["25%", "35%", "45%", "50%"],
      ans: "C",
      sol: "Assume Income = `100`, Exp = `80`, Savings = `20`. New Income = `125`, New Exp = `80 × 1.20 = 96`, New Savings = `125 - 96 = 29`. Increase = `9` on `20` -> `(9/20) × 100% = 45%`.",
    },
    {
      level: "Hard",
      q: "A candidate scoring `32%` marks fails by `24` marks, while another scoring `48%` gets `40` marks more than the passing mark. What is the passing percentage?",
      options: ["36%", "38%", "40%", "42%"],
      ans: "B",
      sol: "Difference in % = `48% - 32% = 16%`. Difference in marks = `40 - (-24) = 64`. So `1% = 4` marks (Max = `400`). Passing marks = `32% + 24/4% = 32% + 6% = 38%`. (Check: `48% - 40/4% = 38%`!)",
    },
    {
      level: "Hard",
      q: "Three successive changes of `+20%`, `-25%`, and `+50%` are equivalent to what single percentage change?",
      options: ["+35%", "+40%", "+45%", "+30%"],
      ans: "A",
      sol: "Chain multiplying factors: `(6/5) × (3/4) × (3/2) = 54 / 40 = 1.35`. That equals **`+35%`** net increase.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      colWidths: [1.5, 2.2, 2.3],
      headers: ["Pattern", "Fastest Formula / Method", "Key Trap to Watch"],
      rows: [
        ["Reverse %", "+1/x more <-> -1/(x+1) less", "Never assume +25% and -25% cancel."],
        ["Successive %", "a + b + ab/100  or  MF1 × MF2 × MF3", "Use negative sign for decreases/discounts."],
        ["Fixed Budget", "Price ratio p:q -> Quantity ratio q:p", "Solve unit difference = extra/less quantity."],
        ["Elections", "Margin = (Winner% - Loser%) of Valid Votes", "Check if invalid % is on Cast or Registered."],
        ["Venn Pass/Fail", "Passed >=1 = A + B - Both; Neither = 100 - (A OR B)", "Always place center overlap first."],
      ],
    },
    {
      type: "callout",
      title: "Mental Speed Mantra",
      text: "Flip **`a% of b = b% of a`**, convert **`12.5%=1/8, 16.67%=1/6, 37.5%=3/8, 66.67%=2/3`**, and in mixture/fruit problems track the **unchanged component** (pulp, salt, milk).",
      fullWidth: true,
      redBorder: true,
    },
  ],
};

// ============================================================================
// MODULE 07: RATIO AND PROPORTION
// ============================================================================
const QA_07 = {
  filename: "QA_07_Ratio_and_Proportion.pdf",
  moduleTag: "MODULE 07",
  folderLabel: "7. Ratio & Proportion",
  title: "Ratio and Proportion",
  subtitle: "Learn to simplify and combine ratios, divide totals, apply direct/inverse proportion, componendo-dividendo, and solve coin problems.",
  keyOutcomes: [
    "Simplify ratios cleanly (including fractions and mixed units) into lowest integer form.",
    "Combine `A:B`, `B:C`, and `C:D` into a single unified ratio using the bridge-scaling method.",
    "Distinguish direct proportion (`x/y = k`) from inverse proportion (`xy = k`).",
    "Compute mean, third, and fourth proportionals and apply componendo-dividendo rapidly.",
    "Solve total-division, income-savings, and coin/denomination problems without messy equations.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Ratios compare relative sizes ('how many times'), while proportion says two ratios are equal.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "What Is a Ratio?",
      red: true,
    },
    {
      type: "text",
      text: "A **ratio** `a : b` (read 'a is to b', with `b != 0`) compares two quantities of the **same kind and same unit** by division (`a / b`). Saying boys to girls in a class is `3 : 2` does **not** mean there are 3 boys and 2 girls—it means for every `3` boys there are `2` girls. The real counts are `3k` and `2k` for some positive multiplier `k`.",
    },
    {
      type: "bullets",
      items: [
        "**Same units rule:** Never compare `50 cm : 2 m` as `50 : 2`. Convert to `50 cm : 200 cm = 1 : 4`.",
        "**Equivalent ratios:** Multiplying or dividing both terms by the same nonzero number keeps the ratio unchanged (`2:3 = 4:6 = 10:15`).",
        "**Clearing fractions:** For `1/2 : 1/3 : 1/4`, multiply every term by `LCM(2, 3, 4) = 12` to get `6 : 4 : 3`.",
        "**Order matters:** `3 : 5` is NOT the same as `5 : 3` (`3` parts vs `5` parts).",
      ],
    },
    {
      type: "heading",
      text: "Special Ratio Terms & Proportion",
      red: true,
    },
    {
      type: "bullets",
      items: [
        "**Duplicate ratio** of `a:b` is `a^2 : b^2`. **Sub-duplicate** is `sqrt(a) : sqrt(b)`.",
        "**Triplicate ratio** of `a:b` is `a^3 : b^3`. **Sub-triplicate** is `a^(1/3) : b^(1/3)`.",
        "**Inverse (reciprocal) ratio** of `a:b` is `b : a` (and for `a:b:c`, it is `1/a : 1/b : 1/c`).",
        "**Proportion (`a : b :: c : d`):** Two equal ratios (`a/b = c/d`). Here `a, d` are **extremes** and `b, c` are **means**. Cross-multiplying gives **`a × d = b × c`** (product of extremes = product of means).",
      ],
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      title: "Bridge-Scaling Method: Combining A:B = 2:3 and B:C = 4:5 into A:B:C",
      note: "Make the shared bridge term B equal in both ratios using LCM(3, 4) = 12.",
      steps: [
        { tag: "GIVEN", title: "A:B = 2:3 | B:C = 4:5", sub: "Bridge term B differs (3 vs 4)" },
        { tag: "SCALE 1", title: "A:B × 4 -> 8 : 12", sub: "Multiply first pair by 4" },
        { tag: "SCALE 2", title: "B:C × 3 -> 12 : 15", sub: "Multiply second pair by 3" },
        { tag: "MERGE", title: "A : B : C = 8 : 12 : 15", sub: "Check GCD(8,12,15) = 1", highlight: true },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Keep these six core identities at your fingertips for zero-friction algebra.",
      fullWidth: true,
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "Dividing a Total T in Ratio a : b : c",
          formula: "First share = [a / (a + b + c)] × T",
          why: "If the total splits into `(a+b+c)` equal parts, 1 part equals `T/(a+b+c)`. Multiply by each person's share.",
        },
        {
          name: "Mean Proportional (between a and b)",
          formula: "x = sqrt(a × b)   (from a : x = x : b)",
          why: "Cross-multiplying `a/x = x/b` gives `x^2 = ab`. Also known as the geometric mean.",
        },
        {
          name: "Third Proportional (to a and b)",
          formula: "c = b^2 / a   (from a : b = b : c)",
          why: "In continued proportion `a:b = b:c`, solving `a × c = b^2` isolates `c`.",
        },
        {
          name: "Fourth Proportional (to a, b, c)",
          formula: "d = (b × c) / a   (from a : b = c : d)",
          why: "From product of extremes = product of means (`a × d = b × c`), divide by `a`.",
        },
        {
          name: "Direct vs. Inverse Proportion",
          formula: "Direct: x1/y1 = x2/y2 (x/y = k)  |  Inverse: x1·y1 = x2·y2 (xy = k)",
          why: "More books cost more money (**direct**). More workers finish the same wall in fewer days (**inverse**).",
        },
        {
          name: "Componendo & Dividendo (C & D)",
          formula: "If a/b = c/d, then (a + b)/(a - b) = (c + d)/(c - d)",
          why: "Adding/subtracting denominator kills mirrored terms instantly when solving equations like `(x+y)/(x-y) = 5/3`!",
        },
        {
          name: "Invertendo & Alternendo",
          formula: "a/b = c/d => b/a = d/c  and  a/c = b/d",
          why: "Flipping both fractions or swapping diagonals preserves equality (`ad = bc` stays intact).",
        },
        {
          name: "Compounded Ratio",
          formula: "(a:b) and (c:d) -> (a × c) : (b × d)",
          why: "Equivalent to multiplying the corresponding fractions `(a/b) × (c/d)`.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Master the exact ratio patterns that appear across arithmetic word problems.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      colWidths: [1.5, 2.5, 2.5],
      headers: ["Question Type", "Core Setup Strategy", "Watch Out For"],
      rows: [
        ["Chain Ratios (A:B:C:D)", "Use N-pattern or LCM bridging to align shared letters.", "Simplify the final ratio by dividing by GCD."],
        ["Direct / Inverse Proportion", "Ask: 'If X doubles, does Y double (direct) or halve (inverse)?'", "Check units (hours vs minutes, cm vs m)."],
        ["Dividing Sum in Ratio", "Sum parts -> 1 unit = Total / Sum -> multiply shares.", "Check if asked for difference (a-b), not share a!"],
        ["Coins & Denominations", "Count ratio × Coin value = Value ratio (or reverse: Value ÷ Denom).", "Convert paise and rupees into the SAME unit."],
        ["Income, Exp & Savings", "Write Income - Exp = Savings; use cross-multiplication or `k`.", "Income and Exp need SEPARATE multipliers (x and y)."],
        ["Adding/Removing in Ratio", "If `3x` and `5x` get `+10` each -> `(3x+10)/(5x+10) = new ratio`.", "If same number added to both, their gap stays fixed!"],
      ],
    },
    {
      type: "heading",
      text: "Deep Dive: Coins & Denomination Problems",
      red: true,
    },
    {
      type: "text",
      text: "A bag contains `Rs. 1`, `50-paise`, and `25-paise` coins. There are **two distinct variants**—do not mix them up!",
    },
    {
      type: "bullets",
      items: [
        "**Variant 1 (Count ratio given + Total VALUE known):** Suppose count ratio is `2 : 3 : 4` and total value is `Rs. 90`. Convert to value of 1 pack: `(2 × 1) + (3 × 0.50) + (4 × 0.25) = 2 + 1.5 + 1 = Rs. 4.50`. Number of packs `k = 90 / 4.50 = 20`. So coin counts are `40, 60, 80`.",
        "**Variant 2 (Value ratio given + Total COUNT known):** Suppose value ratio is `2 : 3 : 4` and total coins = `240`. Convert each value to coin count: `Rs. 1 -> 2/1 = 2`, `50p -> 3/0.5 = 6`, `25p -> 4/0.25 = 16`. Ratio of counts = `2:6:16 = 1:3:8` (`12` parts). `1 part = 240/12 = 20` -> counts are `20, 60, 160`.",
      ],
    },
    {
      type: "heading",
      text: "Deep Dive: Componendo-Dividendo Shortcut",
      red: true,
    },
    {
      type: "text",
      text: "If `(3x + 2y) / (3x - 2y) = 7 / 3`, don't waste time cross-multiplying! Apply C&D once: `[(3x+2y) + (3x-2y)] / [(3x+2y) - (3x-2y)] = (7+3) / (7-3)` -> `6x / 4y = 10 / 4` -> `x / y = 10 / 6 = 5 / 3`. Check: `(15+6)/(15-6) = 21/9 = 7/3`!",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six fully verified worked examples covering every high-yield ratio subtopic.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Combining Three-Part Chain Ratio",
          level: "Easy",
          q: "If `A : B = 3 : 4` and `B : C = 6 : 7`, find `A : B : C`.",
          steps: [
            "1. The shared bridge is `B`, with values `4` and `6`. `LCM(4, 6) = 12`.",
            "2. Scale `A : B` by `3` -> `9 : 12`.",
            "3. Scale `B : C` by `2` -> `12 : 14`.",
            "4. Combine: `A : B : C = 9 : 12 : 14` (already simplest since `GCD(9,12,14) = 1`).",
          ],
          ans: "9 : 12 : 14",
        },
        {
          title: "Dividing a Fractional Ratio",
          level: "Easy",
          q: "Divide `Rs. 1,300` among P, Q, and R in the ratio `1/2 : 1/3 : 1/4`. Find P's share.",
          steps: [
            "1. Clear fractions using `LCM(2, 3, 4) = 12`: `6 : 4 : 3`.",
            "2. Sum of parts = `6 + 4 + 3 = 13`.",
            "3. `1 part = 1,300 / 13 = Rs. 100`.",
            "4. P's share = `6 × 100 = Rs. 600`.",
          ],
          ans: "Rs. 600",
        },
        {
          title: "Mean & Third Proportional",
          level: "Medium",
          q: "Find the ratio of the **mean proportional** between `4` and `9` to the **third proportional** to `3` and `6`.",
          steps: [
            "1. Mean proportional between `4` and `9` = `sqrt(4 × 9) = sqrt(36) = 6`.",
            "2. Third proportional to `3` and `6` = `6^2 / 3 = 36 / 3 = 12`.",
            "3. Required ratio = `6 : 12 = 1 : 2`.",
          ],
          ans: "1 : 2",
        },
        {
          title: "Coins & Denominations",
          level: "Medium",
          q: "A purse has `Rs. 1`, `50-paise`, and `25-paise` coins in the count ratio `3 : 4 : 8`. If the total amount is `Rs. 140`, find the number of `50-paise` coins.",
          steps: [
            "1. Compute the rupee value of one basic ratio pack:",
            "   `3 × 1 + 4 × 0.50 + 8 × 0.25 = 3 + 2 + 2 = Rs. 7`.",
            "2. Number of packs `k = 140 / 7 = 20`.",
            "3. Number of `50-paise` coins = `4 × 20 = 80`.",
          ],
          ans: "80 coins",
        },
        {
          title: "Same-Difference Ratio Shift",
          level: "Hard",
          q: "Two numbers are in the ratio `3 : 5`. If `9` is subtracted from each, the new ratio becomes `12 : 23`. Find the smaller number.",
          steps: [
            "1. Equal amount subtracted means the **gap stays constant**! Initial gap: `5 - 3 = 2`. New gap: `23 - 12 = 11`.",
            "2. Equalize gaps using `LCM(2, 11) = 22`:",
            "   Initial `× 11` -> `33 : 55` (gap 22); New `× 2` -> `24 : 46` (gap 22).",
            "3. Each number dropped `33 - 24 = 9 units = 9` -> **`1 unit = 1`**.",
            "4. Smaller number = `33 × 1 = 33`. (Check: `(33-9)/(55-9) = 24/46 = 12/23`!)",
          ],
          ans: "33",
        },
        {
          title: "Income, Expenditure & Savings",
          level: "Hard",
          q: "The monthly incomes of A and B are in the ratio `4 : 3`, and their expenditures are in the ratio `3 : 2`. If each saves `Rs. 6,000`, find A's monthly income.",
          steps: [
            "1. Equal savings (`Rs. 6,000`) means Income minus Expenditure gap is identical for both!",
            "2. Check gaps: A's gap = `4 - 3 = 1` unit; B's gap = `3 - 2 = 1` unit. Already equal!",
            "3. Therefore `1 unit = Rs. 6,000`.",
            "4. A's income = `4 × 6,000 = Rs. 24,000`. (Check: B earns `18,000`, exp `18,000` and `12,000`, both save `6,000`!)",
          ],
          ans: "Rs. 24,000",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Speed tricks and pitfall checks so you never confuse counts with values or direct with inverse.",
      fullWidth: true,
    },
    {
      type: "callout",
      title: "Shortcuts That Save Minutes",
      items: [
        "**If `2A = 3B = 4C`, find `A:B:C` (Cover-Up Rule):** To find A, multiply the other two coefficients (`3×4 = 12`); for B (`2×4 = 8`); for C (`2×3 = 6`). Simplify `12:8:6 -> 6:4:3`!",
        "**Direct Plug-in for Homogeneous Ratios:** If asked `(3a + 2b) / (5a - b)` given `a:b = 2:3`, just plug in `a = 2, b = 3` directly (every term has the same degree 1!).",
        "**Fixed-Difference Shortcut:** Whenever the same number is added to or subtracted from two quantities, **equalize the ratio gap** instead of cross-multiplying quadratic/linear equations.",
      ],
      fullWidth: false,
    },
    { type: "colBreak" },
    {
      type: "callout",
      title: "Common Mistakes to Avoid",
      redBorder: true,
      items: [
        "**Trap 1 — Plugging into non-homogeneous expressions:** If `a:b = 2:3`, you can find `(a+b)/(a-b)`, **NOT** `a + b` (you don't know the multiplier `k`).",
        "**Trap 2 — Reusing `k` across two unrelated ratios:** Income ratio `4:3` is `4x, 3x`, and expenditure `3:2` is `3y, 2y`—using `x` for both assumes income and expenditure share the same scale!",
        "**Trap 3 — Inverting wrongly:** The inverse ratio of `2 : 3 : 4` is **NOT** `4 : 3 : 2`! It is `1/2 : 1/3 : 1/4 = 6 : 4 : 3`.",
        "**Trap 4 — Third vs. Mean Proportional mix-up:** Third proportional to `a, b` uses `b^2 / a`, whereas fourth uses `bc / a` and mean uses `sqrt(ab)`.",
      ],
      fullWidth: false,
    },
    {
      type: "table",
      fullWidth: true,
      colWidths: [1.7, 2.3, 2.2],
      headers: ["Ratio Scenario", "Fastest Technique", "Common Pitfall"],
      rows: [
        ["2A = 3B = 4C", "LCM cover-up: 12/2 : 12/3 : 12/4 = 6:4:3", "Writing 2:3:4 directly"],
        ["Count ratio + Total Rs.", "Multiply each part by coin value first", "Mixing paise and rupees in one sum"],
        ["Value ratio + Total coins", "Divide each part by coin value first", "Forgetting to simplify new count ratio"],
        ["Same +/- added to both", "Equalize difference between ratio terms", "Using single variable x for different scales"],
        ["Symmetric fraction (x+y)/(x-y)", "Apply Componendo & Dividendo once", "Forgetting to apply C&D on right side too"],
      ],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Simplify the ratio `75 cm : 3 m` to lowest terms.",
      options: ["25 : 1", "1 : 4", "3 : 4", "1 : 3"],
      ans: "B",
      sol: "Convert to the same unit first: `3 m = 300 cm`. So `75 : 300 = 1 : 4` (dividing both by `75`).",
    },
    {
      level: "Easy",
      q: "If `A : B = 2 : 3` and `B : C = 5 : 7`, what is `A : B : C`?",
      options: ["10 : 15 : 21", "2 : 15 : 7", "10 : 12 : 21", "6 : 15 : 21"],
      ans: "A",
      sol: "Bridge on `B`: `LCM(3, 5) = 15`. Multiply `A:B` by `5` -> `10:15`, multiply `B:C` by `3` -> `15:21`. Merged ratio = `10 : 15 : 21`.",
    },
    {
      level: "Easy",
      q: "Divide `Rs. 840` between Ravi and Sita in the ratio `3 : 4`. What is Sita's share?",
      options: ["Rs. 360", "Rs. 420", "Rs. 480", "Rs. 520"],
      ans: "C",
      sol: "Total parts = `3 + 4 = 7`. `1 part = 840 / 7 = Rs. 120`. Sita's share = `4 × 120 = Rs. 480`.",
    },
    {
      level: "Easy",
      q: "Find the **fourth proportional** to `4, 6, 10`.",
      options: ["12", "14", "15", "16"],
      ans: "C",
      sol: "`4 / 6 = 10 / d` => `d = (6 × 10) / 4 = 60 / 4 = 15`.",
    },
    {
      level: "Easy",
      q: "What is the **mean proportional** between `9` and `16`?",
      options: ["12", "12.5", "13", "14"],
      ans: "A",
      sol: "Mean proportional = `sqrt(9 × 16) = sqrt(144) = 12`.",
    },
    {
      level: "Easy",
      q: "If `12` workers build a wall in `10` days, how many days will `15` workers take (at the same rate)?",
      options: ["12.5 days", "8 days", "9 days", "7.5 days"],
      ans: "B",
      sol: "Inverse proportion (`workers × days = constant`): `12 × 10 = 15 × d` => `d = 120 / 15 = 8 days`.",
    },
    {
      level: "Easy",
      q: "If `a : b = 3 : 4`, find the ratio `(2a + b) : (4a - b)`.",
      options: ["5 : 4", "5 : 3", "10 : 9", "2 : 1"],
      ans: "A",
      sol: "Expression is homogeneous of degree 1, so substitute `a = 3, b = 4`: `(2(3) + 4) : (4(3) - 4) = 10 : 8 = 5 : 4`.",
    },
    {
      level: "Medium",
      q: "If `2A = 3B = 5C`, what is `A : B : C`?",
      options: ["2 : 3 : 5", "15 : 10 : 6", "10 : 15 : 6", "6 : 10 : 15"],
      ans: "B",
      sol: "Use the cover-up rule (`LCM(2,3,5) = 30`): `A = 30/2 = 15`, `B = 30/3 = 10`, `C = 30/5 = 6`. Thus `A : B : C = 15 : 10 : 6`.",
    },
    {
      level: "Medium",
      q: "Find the **third proportional** to `8` and `12`.",
      options: ["16", "18", "20", "24"],
      ans: "B",
      sol: "From `8 : 12 = 12 : c`, we get `c = 12^2 / 8 = 144 / 8 = 18`.",
    },
    {
      level: "Medium",
      q: "What is the **inverse (reciprocal) ratio** of `2 : 3 : 4`?",
      options: ["4 : 3 : 2", "6 : 4 : 3", "3 : 4 : 6", "1 : 2 : 3"],
      ans: "B",
      sol: "Inverse ratio is `1/2 : 1/3 : 1/4`. Multiply through by `LCM(2, 3, 4) = 12` to get `6 : 4 : 3`.",
    },
    {
      level: "Medium",
      q: "A bag contains `Rs. 1`, `50-paise`, and `25-paise` coins in the ratio `2 : 3 : 4`. If the total value is `Rs. 180`, how many `25-paise` coins are in the bag?",
      options: ["120", "140", "160", "180"],
      ans: "C",
      sol: "Value of one pack = `2(1) + 3(0.50) + 4(0.25) = 2 + 1.5 + 1 = Rs. 4.50`. Number of packs = `180 / 4.50 = 40`. Count of `25p` coins = `4 × 40 = 160`.",
    },
    {
      level: "Medium",
      q: "Using componendo-dividendo, solve for `x : y` if `(x + y) / (x - y) = 7 / 3`.",
      options: ["5 : 2", "2 : 5", "7 : 4", "4 : 7"],
      ans: "A",
      sol: "Apply C&D: `[(x+y)+(x-y)] / [(x+y)-(x-y)] = (7+3) / (7-3)` => `2x / 2y = 10 / 4` => `x / y = 5 / 2`.",
    },
    {
      level: "Medium",
      q: "If `A : B = 2 : 3`, `B : C = 4 : 5`, and `C : D = 3 : 7`, find `A : D`.",
      options: ["8 : 35", "6 : 35", "4 : 15", "2 : 7"],
      ans: "A",
      sol: "Multiply the fractions along the chain: `(A/D) = (A/B)(B/C)(C/D) = (2/3) × (4/5) × (3/7) = 24 / 105 = 8 / 35`.",
    },
    {
      level: "Medium",
      q: "A sum of `Rs. 1,050` is divided among A, B, and C so that `A : B = 2 : 3` and `B : C = 4 : 5`. How much does B receive?",
      options: ["Rs. 240", "Rs. 320", "Rs. 360", "Rs. 450"],
      ans: "C",
      sol: "Combine: `A:B = 8:12`, `B:C = 12:15` -> `A:B:C = 8:12:15` (sum = `35`). `1 unit = 1,050 / 35 = Rs. 30`. B gets `12 × 30 = Rs. 360`.",
    },
    {
      level: "Medium",
      q: "The **sub-duplicate ratio** of `16 : 25` compounded with the **duplicate ratio** of `3 : 2` equals:",
      options: ["9 : 5", "12 : 5", "6 : 5", "3 : 2"],
      ans: "A",
      sol: "Sub-duplicate of `16:25` is `4:5`. Duplicate of `3:2` is `9:4`. Compounded ratio = `(4/5) × (9/4) = 9/5`, i.e. **`9 : 5`**.",
    },
    {
      level: "Hard",
      q: "In a bag of `Rs. 2`, `Rs. 1`, and `50-paise` coins, the **value** ratio is `6 : 4 : 3`. If there are `260` coins in total, find the number of `50-paise` coins.",
      options: ["80", "100", "120", "140"],
      ans: "C",
      sol: "Convert value ratio to **count** ratio by dividing each value by its denomination: `(6/2) : (4/1) : (3/0.5) = 3 : 4 : 6`. Sum of parts = `3 + 4 + 6 = 13`. `1 part = 260 / 13 = 20`. Therefore `50-paise` coins = `6 × 20 = 120`.",
    },
    {
      level: "Hard",
      q: "Two numbers are in the ratio `4 : 7`. When `12` is added to each, their ratio becomes `2 : 3`. Find the **larger** number.",
      options: ["32", "42", "48", "56"],
      ans: "B",
      sol: "Equalize gaps: `4:7` has gap `3`; `2:3` scaled by `3` gives `6:9` (gap `3`). Both increase by `6 - 4 = 2 units = 12` -> `1 unit = 6`. Larger number = `7 × 6 = 42`.",
    },
    {
      level: "Hard",
      q: "The incomes of P and Q are in the ratio `5 : 4` and their expenditures are in the ratio `3 : 2`. If P saves `Rs. 4,000` and Q saves `Rs. 4,000`, find the sum of their monthly incomes.",
      options: ["Rs. 16,000", "Rs. 18,000", "Rs. 20,000", "Rs. 22,000"],
      ans: "B",
      sol: "Gap between income and expenditure: P = `5 - 3 = 2`, Q = `4 - 2 = 2` (equal!). So `2 units = 4,000` => `1 unit = Rs. 2,000`. Sum of incomes = `(5 + 4) × 2,000 = Rs. 18,000`.",
    },
    {
      level: "Hard",
      q: "A `60-litre` mixture contains milk and water in the ratio `2 : 1`. How many litres of **water** must be added so the ratio becomes `1 : 2`?",
      options: ["40 L", "50 L", "60 L", "80 L"],
      ans: "C",
      sol: "Initially Milk = `40 L`, Water = `20 L`. Milk stays unchanged (`40 L`). For `Milk : Water = 1 : 2`, new water must be `2 × 40 = 80 L`. Extra water needed = `80 - 20 = 60 L`.",
    },
    {
      level: "Hard",
      q: "If `x = (4sqrt(6)) / (sqrt(2) + sqrt(3))`, find `(x + 2sqrt(2))/(x - 2sqrt(2)) + (x + 2sqrt(3))/(x - 2sqrt(3))`.",
      options: ["1", "2", "4", "sqrt(6)"],
      ans: "B",
      sol: "Classic C&D identity! Rewrite `x / (2sqrt(2)) = 2sqrt(3) / (sqrt(2)+sqrt(3))`. By C&D, first term = `(3sqrt(3)+sqrt(2))/(sqrt(3)-sqrt(2))`. Similarly `x / (2sqrt(3)) = 2sqrt(2)/(sqrt(2)+sqrt(3))`, giving second term = `(3sqrt(2)+sqrt(3))/(sqrt(2)-sqrt(3)) = -(3sqrt(2)+sqrt(3))/(sqrt(3)-sqrt(2))`. Sum = `(2sqrt(3)-2sqrt(2))/(sqrt(3)-sqrt(2)) = 2`!",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      colWidths: [1.5, 2.2, 2.3],
      headers: ["Rule", "Formula", "Quick Use"],
      rows: [
        ["Chain Ratio", "Scale shared term to LCM", "For A:D directly, multiply (A/B)(B/C)(C/D)."],
        ["Proportionals", "Mean=sqrt(ab), Third=b^2/a, Fourth=bc/a", "Memorize continued form a:b = b:c."],
        ["C & D", "a/b = c/d => (a+b)/(a-b) = (c+d)/(c-d)", "Crushes symmetric fraction equations."],
        ["Direct / Inverse", "x/y = k  vs  x × y = k", "Workers vs days is inverse; cost vs qty is direct."],
        ["Coins", "Value = Count × Denomination", "Convert Rs. and paise to the SAME unit."],
      ],
    },
    {
      type: "callout",
      title: "Ratio Sanity Check",
      text: "Always check three things before marking an option: (1) Same **units**? (2) Does the question ask for a **count**, **value**, **share**, or **difference**? (3) Keep **fixed quantities** (gap, milk, unchanged member) fixed!",
      fullWidth: true,
      redBorder: true,
    },
  ],
};

// ============================================================================
// MODULE 08: AVERAGES (WITH BASIC STATISTICS)
// ============================================================================
const QA_08 = {
  filename: "QA_08_Averages.pdf",
  moduleTag: "MODULE 08",
  folderLabel: "8. Averages",
  title: "Averages",
  subtitle: "Master weighted averages, deviation shortcuts, replacement/joining shifts, consecutive series, average speed, and basic statistics.",
  keyOutcomes: [
    "Think of average as a physical balance point where total sum = average × count.",
    "Calculate averages mentally using the assumed-mean (deviation) shortcut.",
    "Solve member joining, leaving, replacement, and misread-entry questions in seconds.",
    "Apply exact formulas for consecutive numbers and avoid the average-speed trap.",
    "Distinguish Mean, Median, Mode, Range, Variance, and Standard Deviation intuitively.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "An average levels out unequal values into one fair share—think of it as a seesaw balance point.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "The Balance-Point Analogy",
      red: true,
    },
    {
      type: "text",
      text: "The **arithmetic mean** (simply called **average**) is `Sum of all observations ÷ Total number of observations`. Imagine placing weights of `14, 16, 20, 22, and 28` along a number line. Where does the seesaw balance perfectly? At **`20`**. Why? Because the pull to the left (`-6` and `-4`, total `-10`) cancels the pull to the right (`+2` and `+8`, total `+10`)!",
    },
    {
      type: "diagram",
      kind: "numberLine",
      fullWidth: true,
      title: "Balance-Point View of Average = 20 for {14, 16, 20, 22, 28}",
      note: "Deviations below mean (-6, -4 = -10) balance deviations above mean (+2, +8 = +10) exactly to zero!",
      ticks: [
        { label: "14", topLabel: "-6" },
        { label: "16", topLabel: "-4" },
        { label: "20 (Mean)", topLabel: "0", highlight: true },
        { label: "22", topLabel: "+2" },
        { label: "28", topLabel: "+8" },
      ],
      jumps: [
        { from: 0, to: 2, label: "Left total = -10", highlight: false },
        { from: 2, to: 4, label: "Right total = +10", highlight: true },
      ],
    },
    {
      type: "bullets",
      items: [
        "**Golden equation:** `Sum = Average × Count`. Whenever you see an average, translate it into total sum mentally!",
        "**Effect of constant operations:** Adding `k` to every item adds `k` to the average. Multiplying every item by `k` multiplies the average by `k`.",
        "**Bounds check:** The true average of distinct numbers always lies **strictly between** the smallest and largest value—use this to eliminate impossible options!",
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Turn long additions into tiny mental shifts around an assumed mean.",
      fullWidth: true,
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "Basic & Weighted Average",
          formula: "Avg = Sum / n   |   Weighted Avg = (n1·A1 + n2·A2) / (n1 + n2)",
          why: "A bigger group pulls the combined average closer to itself. Never take `(A1 + A2)/2` unless `n1 = n2`!",
        },
        {
          name: "Assumed-Mean (Deviation) Shortcut",
          formula: "Avg = A_0 + (Sum of (x_i - A_0)) / n",
          why: "Pick any convenient guess `A_0` near the middle, add tiny `+` and `-` gaps, divide by `n`, and adjust `A_0`.",
        },
        {
          name: "Joining / Leaving Member",
          formula: "New member = Old Avg + New Count × (Change in Avg)",
          why: "Use `-` if leaving or if average decreases. Every person in the new group gets shifted by `Change in Avg`!",
        },
        {
          name: "Replacement of One Member",
          formula: "New value = Replaced value + n × (Change in Avg)",
          why: "Count `n` stays unchanged, so the total must rise by `n × delta_avg`, entirely supplied by the incoming item.",
        },
        {
          name: "Consecutive Numbers / Arithmetic Progression",
          formula: "Avg = (First + Last) / 2   (= exact middle term)",
          why: "Symmetric pairs from outside in share the exact same midpoint! Works for any AP (even, odd, multiples of 5).",
        },
        {
          name: "First n Natural Numbers",
          formula: "Avg(1..n) = (n+1)/2  |  Odd: n  |  Even: n+1",
          why: "For `1..n`: `(1+n)/2`. First `n` odd sums to `n^2 -> avg n`. First `n` even sums to `n(n+1) -> avg n+1`.",
        },
        {
          name: "Average Speed (Equal Distances!)",
          formula: "Avg Speed = Total Dist / Total Time = (2xy) / (x + y)",
          why: "For equal halves at speeds `x` and `y`, you spend **more time** at the slower speed, so harmonic mean `< (x+y)/2`.",
        },
        {
          name: "Misread Entry Correction",
          formula: "Correct Avg = Wrong Avg + (Right - Wrong) / n",
          why: "Add back what was left out, subtract the wrong number entered, and spread the difference over all `n` items.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Basic Statistics",
      subtitle: "Beyond arithmetic mean: master the five core descriptive statistics tested in aptitude exams.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "The Average Speed Warning",
      red: true,
    },
    {
      type: "text",
      text: "If you drive `60 km` to a city at `30 km/h` (takes `2 hours`) and return `60 km` at `60 km/h` (takes `1 hour`), is your average speed `45 km/h`? **NO!** Total distance = `120 km`, total time = `3 hours`, so average speed = `120 / 3 = 40 km/h` (`2×30×60 / (30+60)`). Use `(x + y)/2` **only** when traveling for **equal times**, never equal distances!",
    },
    {
      type: "heading",
      text: "Concise Guide: Basic Statistics (Central Tendency & Spread)",
      red: true,
    },
    {
      type: "text",
      text: "Statistics measures two things about a dataset: where the **center** lies (`Mean, Median, Mode`) and how **spread out** the numbers are (`Range, Variance, Standard Deviation`).",
    },
    {
      type: "table",
      fullWidth: true,
      colWidths: [1.2, 2.2, 2.8],
      headers: ["Measure", "Definition / Formula", "Intuition & Example on {2, 4, 4, 6, 9}"],
      rows: [
        ["Mean", "Sum / n", "Balance point: (2+4+4+6+9)/5 = 25/5 = 5. Sensitive to outliers!"],
        ["Median", "Middle value after sorting", "Odd n: (n+1)/2-th term. Even n: avg of two middle terms. Here = 4."],
        ["Mode", "Most frequently occurring value", "Here 4 appears twice -> Mode = 4. A set can have 2 modes or none."],
        ["Range", "Maximum - Minimum", "Simplest spread measure: 9 - 2 = 7."],
        ["Variance (s^2)", "Sum of (x_i - Mean)^2 / n", "Avg squared distance from mean. Population: (9+1+1+1+16)/5 = 5.6."],
        ["Std. Dev. (s)", "sqrt(Variance)", "Brings spread back to original units: sqrt(5.6) ~= 2.37."],
      ],
    },
    {
      type: "bullets",
      items: [
        "**Shift vs. Scale on Variance/SD:** Adding `+10` to every number moves the whole cluster together, so **Range, Variance, and SD stay unchanged**! Multiplying every number by `k` multiplies **SD and Range by `|k|`** and **Variance by `k^2`**.",
        "**Zero SD rule:** Standard deviation equals `0` if and only if **every observation is identical** (zero spread).",
        "**Empirical link (moderate skew):** `Mode ~= 3 × Median - 2 × Mean` is a classic quick approximation connecting the three centers.",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples ranging from assumed-mean tricks to variance and replacement shifts.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Assumed-Mean (Deviation) Trick",
          level: "Easy",
          q: "Find the average of `48, 53, 47, 56, 51` mentally.",
          steps: [
            "1. Pick assumed mean `A_0 = 50`.",
            "2. Deviations `(x - 50)`: `-2, +3, -3, +6, +1`.",
            "3. Sum of deviations = `-2 + 3 - 3 + 6 + 1 = +5`.",
            "4. Average = `50 + 5/5 = 50 + 1 = 51`.",
          ],
          ans: "51",
        },
        {
          title: "Consecutive Even Numbers",
          level: "Easy",
          q: "The average of `7` consecutive even numbers is `24`. What is the largest number?",
          steps: [
            "1. In any odd-count consecutive list, the average equals the exact **middle (4th) term** = `24`.",
            "2. Even numbers step by `+2`. From 4th to 7th is `3` steps.",
            "3. Largest = `24 + 3 × 2 = 30`. (List: 18, 20, 22, **24**, 26, 28, 30.)",
          ],
          ans: "30",
        },
        {
          title: "Replacement Shift Formula",
          level: "Medium",
          q: "The average weight of `8` men increases by `2.5 kg` when a new man replaces one weighing `65 kg`. Find the new man's weight.",
          steps: [
            "1. Count stays `8`. Total weight rises by `8 × 2.5 = 20 kg`.",
            "2. Since only the incoming man differs from the leaving man (`65 kg`), he must bring the extra `20 kg`.",
            "3. New weight = `65 + 20 = 85 kg`.",
          ],
          ans: "85 kg",
        },
        {
          title: "Weighted Average of Two Sections",
          level: "Medium",
          q: "Section A has `30` students averaging `68` marks, and Section B has `20` students averaging `78` marks. Find the combined average.",
          steps: [
            "1. Ratio of group sizes = `30 : 20 = 3 : 2` (simplifies arithmetic!).",
            "2. Weighted average = `(3 × 68 + 2 × 78) / (3 + 2) = (204 + 156) / 5 = 360 / 5 = 72`.",
            "3. Check: `72` is closer to `68` (gap 4) than `78` (gap 6) because Section A is larger (`4:6 = 2:3`!).",
          ],
          ans: "72 marks",
        },
        {
          title: "Batting Average Innings Problem",
          level: "Hard",
          q: "A batter has an average after `11` innings. In the `12th` innings, scoring `90` runs raises his average by `5` runs. What is his new average?",
          steps: [
            "1. Let old average after `11` innings = `A`. New average = `A + 5`.",
            "2. Total runs: `11A + 90 = 12(A + 5) = 12A + 60`.",
            "3. Solve: `A = 90 - 60 = 30`. New average = `30 + 5 = 35`.",
            "4. Shortcut check: `90` gave `+5` to the previous `11` innings (`55` runs) and kept **`90 - 55 = 35`** for himself!",
          ],
          ans: "35 runs",
        },
        {
          title: "Population Variance & SD",
          level: "Hard",
          q: "Find the population variance and standard deviation of `{4, 6, 8, 10, 12}`.",
          steps: [
            "1. Symmetric AP -> Mean = middle term = `8`.",
            "2. Deviations from `8`: `-4, -2, 0, +2, +4`.",
            "3. Squared deviations: `16, 4, 0, 4, 16` -> Sum = `40`.",
            "4. Population Variance = `40 / 5 = 8`. SD = `sqrt(8) = 2sqrt(2) ~= 2.83`.",
          ],
          ans: "Variance: 8, SD: 2sqrt(2)",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Think in shifts instead of multiplying large 3-digit sums.",
      fullWidth: true,
    },
    {
      type: "callout",
      title: "Power Shortcuts",
      items: [
        "**Ratio-of-Gaps (Seesaw) for Weighted Avg:** Groups averaging `68` and `78` with sizes `30:20 = 3:2` split the gap `10` inversely as `2:3` -> `4` from `68` = **`72`**!",
        "**Even-Count Consecutive Numbers:** Average of `4` consecutive even numbers is `25` -> `25` sits between the middle two, so the numbers are `22, 24, 26, 28`.",
        "**Adding the Next Consecutive Number:** Adding 1 next integer to a consecutive list raises average by **`+0.5`**; adding 1 next even/odd number raises it by **`+1`**!",
        "**Shift Invariance in Stats:** Asked the SD of `{1002, 1004, 1006}`? Subtract `1004` from all -> find SD of `{-2, 0, +2}` = `sqrt(8/3)`!",
      ],
      fullWidth: false,
    },
    { type: "colBreak" },
    {
      type: "callout",
      title: "Common Mistakes to Avoid",
      redBorder: true,
      items: [
        "**Trap 1 — Unweighted average of averages:** `(Avg1 + Avg2)/2` is **wrong** whenever group sizes differ.",
        "**Trap 2 — Forgetting to sort before finding Median:** Taking the middle of unsorted `{9, 2, 7}` gives `2` instead of `7`!",
        "**Trap 3 — Average speed with equal distances:** Always use `2xy/(x+y)`, **never** `(x+y)/2`.",
        "**Trap 4 — New vs. Old average:** Read the final line carefully—many problems trick you into answering `A` instead of `A + 5` (or vice versa).",
      ],
      fullWidth: false,
    },
    {
      type: "table",
      fullWidth: true,
      colWidths: [1.8, 1.4, 1.4, 1.4],
      headers: ["Transformation Applied to Every x_i", "Mean / Median / Mode", "Range / SD", "Variance (s^2)"],
      rows: [
        ["Add constant (+c)", "Shifts by +c", "No change", "No change"],
        ["Subtract constant (-c)", "Shifts by -c", "No change", "No change"],
        ["Multiply by constant (×k)", "Multiplies by k", "Multiplies by |k|", "Multiplies by k^2"],
        ["Scale and shift (a·x + b)", "Becomes a·M + b", "Multiplies by |a|", "Multiplies by a^2"],
      ],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Find the average of `12, 18, 24, 30, 36`.",
      options: ["22", "24", "25", "26"],
      ans: "B",
      sol: "It is an evenly spaced arithmetic progression of 5 terms. Average = `(12 + 36)/2 = 24` (the exact middle term).",
    },
    {
      level: "Easy",
      q: "The average of `6` numbers is `15`. If one number `25` is removed, what is the average of the remaining `5` numbers?",
      options: ["12", "13", "14", "15"],
      ans: "B",
      sol: "Initial sum = `6 × 15 = 90`. Remaining sum = `90 - 25 = 65`. New average = `65 / 5 = 13`.",
    },
    {
      level: "Easy",
      q: "What is the average of the first `20` odd natural numbers?",
      options: ["19", "20", "21", "20.5"],
      ans: "B",
      sol: "The sum of the first `n` odd natural numbers is `n^2`, so their average is simply `n^2 / n = n = 20`.",
    },
    {
      level: "Easy",
      q: "Find the **median** of `{14, 7, 19, 11, 25, 9}`.",
      options: ["12.5", "13", "11", "14"],
      ans: "A",
      sol: "Sort first: `{7, 9, 11, 14, 19, 25}`. With `n = 6` (even), median is the average of the 3rd and 4th values: `(11 + 14) / 2 = 12.5`.",
    },
    {
      level: "Easy",
      q: "What is the **mode** and **range** of `{5, 8, 3, 8, 12, 8, 4}` respectively?",
      options: ["8 and 9", "8 and 8", "5 and 9", "4 and 8"],
      ans: "A",
      sol: "`8` appears three times (most frequent), so Mode = `8`. Range = `Max - Min = 12 - 3 = 9`.",
    },
    {
      level: "Easy",
      q: "If every value in a dataset with mean `40` is multiplied by `2` and then increased by `5`, what is the new mean?",
      options: ["80", "85", "90", "45"],
      ans: "B",
      sol: "Mean obeys linear transformations identically: `New Mean = 2 × 40 + 5 = 85`.",
    },
    {
      level: "Easy",
      q: "The average of `5` consecutive natural numbers is `17`. What is the smallest number?",
      options: ["13", "14", "15", "16"],
      ans: "C",
      sol: "The average equals the middle (3rd) number = `17`. Subtract `2` steps to reach the 1st: `17 - 2 = 15`. (Set: `15, 16, 17, 18, 19`.)",
    },
    {
      level: "Medium",
      q: "A class has `24` boys averaging `50` marks and `16` girls averaging `60` marks. Find the average marks of the entire class.",
      options: ["54", "55", "56", "53.5"],
      ans: "A",
      sol: "Size ratio `24 : 16 = 3 : 2`. Weighted avg = `(3 × 50 + 2 × 60) / 5 = (150 + 120) / 5 = 270 / 5 = 54`.",
    },
    {
      level: "Medium",
      q: "The average weight of `10` students increases by `1.5 kg` when a student weighing `42 kg` is replaced by a new student. What is the new student's weight?",
      options: ["55 kg", "57 kg", "58 kg", "60 kg"],
      ans: "B",
      sol: "Total weight increase = `10 × 1.5 = 15 kg`. New student's weight = `42 + 15 = 57 kg`.",
    },
    {
      level: "Medium",
      q: "A car travels from A to B at `40 km/h` and returns from B to A along the same route at `60 km/h`. Find its average speed for the entire round trip.",
      options: ["50 km/h", "48 km/h", "46 km/h", "52 km/h"],
      ans: "B",
      sol: "Equal distances! Use `2xy / (x + y) = (2 × 40 × 60) / (40 + 60) = 4,800 / 100 = 48 km/h`.",
    },
    {
      level: "Medium",
      q: "The mean of `20` observations was calculated as `65`. Later, `78` was found to be wrongly recorded as `38`. What is the correct mean?",
      options: ["66", "67", "68", "69"],
      ans: "B",
      sol: "Net adjustment = `Right - Wrong = 78 - 38 = +40`. Spread over `20` items: `+40 / 20 = +2`. Correct mean = `65 + 2 = 67`.",
    },
    {
      level: "Medium",
      q: "When a new teacher joins a group of `14` students whose average age is `15` years, the average age becomes `17` years. How old is the teacher?",
      options: ["43 years", "45 years", "47 years", "42 years"],
      ans: "B",
      sol: "Old sum = `14 × 15 = 210`. New sum = `15 × 17 = 255`. Teacher's age = `255 - 210 = 45 years`. (Shortcut: `15 + 15 × 2 = 45`.)",
    },
    {
      level: "Medium",
      q: "The average of `6` consecutive even numbers is `27`. Find the product of the smallest and largest numbers.",
      options: ["680", "700", "704", "728"],
      ans: "C",
      sol: "`27` lies right between the 3rd and 4th terms, so the six even numbers are `22, 24, 26, 28, 30, 32`. Product = `22 × 32 = 704`.",
    },
    {
      level: "Medium",
      q: "What is the population **variance** of `{2, 4, 6, 8}`?",
      options: ["4", "5", "6", "2.24"],
      ans: "B",
      sol: "Mean = `5`. Deviations = `-3, -1, +1, +3`. Squared deviations = `9, 1, 1, 9` (sum = `20`). Population variance = `20 / 4 = 5`.",
    },
    {
      level: "Medium",
      q: "If the standard deviation of a dataset is `4`, what is the new **variance** after multiplying every element by `3` and adding `10`?",
      options: ["12", "22", "144", "154"],
      ans: "C",
      sol: "Adding `10` does **not** change spread! Multiplying by `3` scales SD to `3 × 4 = 12`. Therefore new Variance = `12^2 = 144`.",
    },
    {
      level: "Hard",
      q: "In his `17th` innings, a cricketer scores `85` runs and thereby increases his batting average by `3` runs. What is his average **after** the `17th` innings?",
      options: ["34", "37", "38", "40"],
      ans: "B",
      sol: "Let old average (16 innings) = `A`. `16A + 85 = 17(A + 3) = 17A + 51` => `A = 34`. Average **after** 17th innings = `34 + 3 = 37`.",
    },
    {
      level: "Hard",
      q: "The average of `11` numbers is `50`. The average of the first `6` is `49`, and the average of the last `6` is `52`. Find the `6th` number.",
      options: ["54", "56", "58", "60"],
      ans: "B",
      sol: "Total sum = `11 × 50 = 550`. First 6 + Last 6 counts the **6th number twice**: `6 × 49 + 6 × 52 = 294 + 312 = 606`. Thus 6th number = `606 - 550 = 56`.",
    },
    {
      level: "Hard",
      q: "A dataset has **mean** `24` and **median** `26`. Using the empirical relation `Mode ~= 3 × Median - 2 × Mean`, estimate the mode.",
      options: ["28", "30", "32", "22"],
      ans: "B",
      sol: "`Mode ~= 3(26) - 2(24) = 78 - 48 = 30`.",
    },
    {
      level: "Hard",
      q: "A motorist travels the first `1/3` of a distance at `20 km/h`, the next `1/3` at `30 km/h`, and the final `1/3` at `60 km/h`. Find the average speed.",
      options: ["30 km/h", "33.3 km/h", "36.7 km/h", "35 km/h"],
      ans: "A",
      sol: "Assume each leg = `LCM(20, 30, 60) = 60 km`. Total distance = `180 km`. Times = `60/20 + 60/30 + 60/60 = 3 + 2 + 1 = 6 h`. Average speed = `180 / 6 = 30 km/h`.",
    },
    {
      level: "Hard",
      q: "The average of `5` numbers is `28`. If one number is excluded, the mean decreases by `2`. If instead a new number `x` is **added** to the original `5`, the mean rises to `30`. Find the sum of the excluded number and `x`.",
      options: ["72", "74", "76", "78"],
      ans: "C",
      sol: "Original sum = `5 × 28 = 140`. Excluding one gives `4 × 26 = 104`, so excluded = `140 - 104 = 36`. Adding `x` gives `6 × 30 = 180`, so `x = 180 - 140 = 40`. Required sum = `36 + 40 = 76`.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      colWidths: [1.5, 2.2, 2.3],
      headers: ["Concept", "Core Formula", "Instant Check"],
      rows: [
        ["Weighted Avg", "(n1·A1 + n2·A2) / (n1 + n2)", "Result leans closer to the larger group."],
        ["Replacement / Join", "New = Old + Count × (delta Avg)", "Check if count stayed n or changed to n±1."],
        ["Consecutive / AP", "(First + Last) / 2", "Odd count -> exact middle term is avg."],
        ["Avg Speed", "Total Dist / Total Time  (2xy/(x+y))", "Never use (x+y)/2 for equal distances!"],
        ["Basic Statistics", "Var = sum(x-mean)^2/n; SD = sqrt(Var)", "Shift (+c): SD same. Scale (×k): SD × |k|."],
      ],
    },
    {
      type: "callout",
      title: "Golden Rule of Averages",
      text: "Always compute **deviations** around a smart midpoint rather than huge sums, sort values before picking the **Median**, and confirm whether a problem asks for the **old** or **new** average.",
      fullWidth: true,
      redBorder: true,
    },
  ],
};

// ============================================================================
// MODULE 09: PROBLEMS ON AGES
// ============================================================================
const QA_09 = {
  filename: "QA_09_Problems_on_Ages.pdf",
  moduleTag: "MODULE 09",
  folderLabel: "9. Problems on Ages",
  title: "Problems on Ages",
  subtitle: "Turn confusing word puzzles into effortless timelines using fixed age differences, gap-equalized ratios, and family average shifts.",
  keyOutcomes: [
    "Use the fixed age-difference principle (`A - B` never changes) to cut equations in half.",
    "Map past (`-t`), present (`0`), and future (`+t`) clues cleanly on a single timeline.",
    "Apply the ratio gap-equalization shortcut to solve two-time-point age problems in 10 seconds.",
    "Track family total ages across births, marriages, and elapsed years accurately.",
    "Run sanity checks on every solution to prevent negative ages or off-by-`t` errors.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Ages problems are just linear equations in disguise—and one unbreakable rule makes them remarkably simple.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "The Unbreakable Law: Fixed Age Difference",
      red: true,
    },
    {
      type: "text",
      text: "Suppose today Maya is `30` years old and her brother is `20` years old. Their difference is `30 - 20 = 10` years. What was their difference `5` years ago (`25 - 15`)? Still **`10` years**! What will it be `10` years from now (`40 - 30`)? Still **`10` years**! Both people age by the **exact same amount**, so while their **ratio changes over time** (`25:15 = 5:3`, `30:20 = 3:2`, `40:30 = 4:3`), their **difference stays locked forever**.",
    },
    {
      type: "diagram",
      kind: "numberLine",
      fullWidth: true,
      title: "Age Timeline: Both People Shift Equally, So Difference Stays Constant (10 Years)",
      note: "Ratio shrinks over time (5:3 -> 3:2 -> 4:3), yet difference is always 10 years!",
      ticks: [
        { label: "5 yrs ago (25, 15)", topLabel: "Ratio 5:3 | Diff 10" },
        { label: "Present (30, 20)", topLabel: "Ratio 3:2 | Diff 10", highlight: true },
        { label: "10 yrs hence (40, 30)", topLabel: "Ratio 4:3 | Diff 10" },
      ],
      jumps: [
        { from: 0, to: 1, label: "+5 yrs each", highlight: false },
        { from: 1, to: 2, label: "+10 yrs each", highlight: true },
      ],
    },
    {
      type: "heading",
      text: "Timeline Translation Dictionary",
      red: true,
    },
    {
      type: "bullets",
      items: [
        "**Present anchor:** Unless told otherwise, always assign variables (`A, B` or `3x, 5x`) to **present ages**.",
        "**'t years ago':** Subtract `t` from **every** living person -> `(A - t, B - t)`.",
        "**'t years hence / from now / after t years':** Add `t` to **every** person -> `(A + t, B + t)`.",
        "**Total of N people after t years:** Total age increases by **`N × t`** (NOT just `t`!).",
        "**Birth clue ('When he was born'):** A person's age equals `0` at birth, so the parent's age at that moment equals their **fixed age difference**.",
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Four core rules handle virtually every age problem you will ever encounter.",
      fullWidth: true,
    },
    {
      type: "formulas",
      fullWidth: false,
      items: [
        {
          name: "Difference Invariance",
          formula: "A(t) - B(t) = A(0) - B(0) = constant",
          why: "Adding `+t` to both cancels out: `(A + t) - (B + t) = A - B`. Use this to equalize ratio gaps!",
        },
        {
          name: "Gap-Equalization Shortcut",
          formula: "Scale ratios so (p2 - q2) = (p1 - q1); then 1 unit = years / (p2 - p1)",
          why: "Once both ratios share the same gap, every single unit represents the exact same number of real years!",
        },
        {
          name: "Family Total & Average Shift",
          formula: "New Sum = Old Sum + (N × t)   |   New Avg = Old Avg + t",
          why: "If nobody enters or leaves, every single family member ages by `t` years, lifting the average by exactly `t`.",
        },
        {
          name: "Time Span Between Two Anchors",
          formula: "From 'a yrs ago' to 'b yrs hence' = (a + b) years",
          why: "Moving from `-5` to `+7` spans `5 + 7 = 12` years, **not** `7 - 5 = 2` years!",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Recognize the exact archetype and pick the fastest method immediately.",
      fullWidth: true,
    },
    {
      type: "table",
      fullWidth: true,
      colWidths: [1.5, 2.3, 2.6],
      headers: ["Archetype", "Best Method", "Example Mental Anchor"],
      rows: [
        ["Two Ratios (Past & Future)", "Gap-Equalization Shortcut", "Scale both ratios to same difference; divide time span by shift."],
        ["'k Times as Old'", "Convert wording into ratio `k : 1`", "Note: '3 times older than' strictly means `3x` in most aptitude problems, check carefully."],
        ["Sum & Ratio Given", "Divide total by sum of ratio parts", "If sum was 40 five years ago, present sum for 2 people is 50!"],
        ["Family Average + Birth/Join", "Total Age = N × Average; track N changes", "A baby born 2 yrs ago adds `0` at birth, `2` today (not -t!)."],
        ["'When I was your age...'", "Equal-Gap Timeline Table", "If Father says 'When I was your age, you were 4', gap is `(F - S) = (S - 4)`."],
        ["Product of Ages", "Factor pair check / quadratic", "Keep only positive integer roots matching the statement."],
      ],
    },
    {
      type: "heading",
      text: "Deep Dive: Solving the 'When I Was Your Age' Classic",
      red: true,
    },
    {
      type: "text",
      text: "Suppose a father (age `F`) tells his son (age `S`): *'When I was as old as you are now, you were `4` years old.'* How many years ago was that? Exactly `(F - S)` years ago (because `F - (F - S) = S`). At that same past moment, the son was `S - (F - S) = 2S - F = 4`. Rearranging gives **`F + 4 = 2S`**, which simply means **`S` is halfway between `4` and `F`**! No guessing needed.",
    },
    {
      type: "heading",
      text: "Deep Dive: Baby Born & Family Average Problems",
      red: true,
    },
    {
      type: "text",
      text: "Watch out for the subtle difference between **same people aging** and a **new member arriving**. If a family of `4` had average age `28` ten years ago, their total ten years ago was `4 × 28 = 112`. Today those same `4` people sum to `112 + 4 × 10 = 152` (`avg 38`). If a baby arrived in between so now **5 members** average `31`, the family total today is `5 × 31 = 155`. Thus the baby's age today is **`155 - 152 = 3 years`**!",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Compare the ratio shortcut against traditional algebra so you build bulletproof intuition.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Sum & Past Ratio",
          level: "Easy",
          q: "The present sum of ages of A and B is `50` years. `5` years ago, their ages were in the ratio `3 : 1`. Find A's present age.",
          steps: [
            "1. Shift sum to `5` years ago: `50 - 2 × 5 = 40` years (subtract `5` for **each** person!).",
            "2. Ratio `3 : 1` has `4` parts = `40` -> `1 part = 10`.",
            "3. `5` years ago, A was `3 × 10 = 30`.",
            "4. A's **present** age = `30 + 5 = 35` years. (B is `15`; check: `35+15=50`, `30:10=3:1`!)",
          ],
          ans: "35 years",
        },
        {
          title: "Gap-Equalization Shortcut",
          level: "Easy",
          q: "Present ages of Ravi and Kiran are in the ratio `5 : 3`. After `6` years, the ratio will be `7 : 5`. Find Ravi's present age.",
          steps: [
            "1. Check ratio gaps: `5 - 3 = 2` and `7 - 5 = 2` (already equal!).",
            "2. Shift from present to `+6` yrs: `7 - 5 = 2 units = 6 years`.",
            "3. Therefore `1 unit = 3 years`.",
            "4. Ravi's present age = `5 × 3 = 15 years`.",
          ],
          ans: "15 years",
        },
        {
          title: "Unequal Ratio Gaps (Two Anchors)",
          level: "Medium",
          q: "`5` years ago, a mother was `4` times as old as her daughter. `5` years from now, she will be `2` times as old as her daughter. Find the mother's present age.",
          steps: [
            "1. Ratios: At `-5 yrs`: `4 : 1` (gap `3`). At `+5 yrs`: `2 : 1` (gap `1`).",
            "2. Equalize gaps using `LCM(3, 1) = 3`: scale `+5 yrs` by `3` -> `6 : 3` (gap `3`).",
            "3. Total time span from `-5` to `+5` is `5 + 5 = 10 years`.",
            "4. Shift in units: `6 - 4 = 2 units = 10 yrs` => **`1 unit = 5 yrs`**.",
            "5. Mother at `-5 yrs` = `4 × 5 = 20` -> Present age = `20 + 5 = 25 years`.",
            "   (Check: daughter is `10` now; at `-5`: `20` vs `5` = `4x`; at `+5`: `30` vs `15` = `2x`!)",
          ],
          ans: "25 years",
        },
        {
          title: "Family Average with a Child",
          level: "Medium",
          q: "`4` years ago, the average age of a family of `4` was `24` years. A baby having been born, the average age of the family today is `23` years. Find the baby's age.",
          steps: [
            "1. Sum of original `4` members, `4` years ago = `4 × 24 = 96`.",
            "2. Sum of those same `4` members **today** = `96 + 4 × 4 = 112`.",
            "3. Sum of all `5` members today = `5 × 23 = 115`.",
            "4. Baby's present age = `115 - 112 = 3 years`.",
          ],
          ans: "3 years",
        },
        {
          title: "'When I Was Your Age' Classic",
          level: "Hard",
          q: "A father tells his son, 'I was of your present age at the time of your birth.' If the father's present age is `44` years, what will be the son's age `6` years from now?",
          steps: [
            "1. Let son's present age = `S`. At birth, father's age = `44 - S`.",
            "2. Given this equals son's present age: `44 - S = S` => `2S = 44` => `S = 22`.",
            "3. Son's age **`6` years from now** = `22 + 6 = 28 years`.",
          ],
          ans: "28 years",
        },
        {
          title: "Husband, Wife & Marriage Timeline",
          level: "Hard",
          q: "The average age of a husband and wife at marriage was `25` years. After `6` years, they have a `2-year-old` child. Find the average age of the family of `3` right now.",
          steps: [
            "1. At marriage: sum of couple = `2 × 25 = 50`.",
            "2. After `6` years: couple's sum = `50 + 2 × 6 = 62`.",
            "3. Add the `2-year-old` child: total for `3` members = `62 + 2 = 64`.",
            "4. Exact average = `64 / 3 = 21 1/3 years` (`21 years 4 months`, since `(1/3) × 12 = 4 months`).",
          ],
          ans: "21 years 4 months (64/3 yrs)",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Five seconds of sanity checking eliminates 95% of wrong-option clicks on Ages questions.",
      fullWidth: true,
    },
    {
      type: "callout",
      title: "Speed Shortcuts & Sanity Checks",
      items: [
        "**Divisibility Elimination:** If the present ratio is `7 : 5`, the older person's present age **must be a multiple of `7`** (assuming integer ages). Check options first!",
        "**Cross-Verify BOTH Time Anchors:** Once you find ages, plug them back into *both* the past sentence and the future sentence—takes 3 seconds and guarantees 100% accuracy.",
        "**Always Scale Sums by `N × t`:** Remember `3` friends grow by `30` combined years in `10` years, NOT `10`!",
        "**Negative / Fractional Check:** If a calculation produces a baby older than a parent or a negative age, you flipped a `+` and `-` sign.",
      ],
      fullWidth: false,
    },
    { type: "colBreak" },
    {
      type: "callout",
      title: "Common Mistakes to Avoid",
      redBorder: true,
      items: [
        "**Trap 1 — Answering the wrong time point:** You solve `x = 12` (present age) and click `12`, missing that the last four words asked 'age **after 5 years**' (`17`)!",
        "**Trap 2 — Subtracting instead of adding span:** From `4 years ago` to `6 years hence` is `4 + 6 = 10` years, **NOT** `6 - 4 = 2`.",
        "**Trap 3 — Shifting only one person:** When going back `t` years for a ratio `(A-t)/(B-t)`, never forget to subtract `t` from **both** numerator and denominator.",
        "**Trap 4 — Forgetting the extra member in family average:** `Old family (4)` vs `New family (5)` have different denominators—always compute totals first.",
      ],
      fullWidth: false,
    },
    {
      type: "table",
      fullWidth: true,
      colWidths: [2.1, 2.0, 2.1],
      headers: ["Word Clue in Problem", "Algebraic Meaning", "Example"],
      rows: [
        ["t years ago / earlier", "Subtract t from each person", "Sum of 3 drops by 3t"],
        ["t years hence / later", "Add t to each person", "Avg of 5 rises by +t"],
        ["From -a yrs to +b yrs", "Total span = (a + b) yrs", "-4 yrs to +6 yrs = 10 yrs"],
        ["When you were born", "Parent age = (P - S)", "If P - S = S, then P = 2S"],
        ["When I was your age", "Time back = (P - S)", "Other person was S - (P - S)"],
      ],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "The ratio of present ages of A and B is `3 : 5`, and their sum is `64` years. Find B's present age.",
      options: ["24 years", "32 years", "40 years", "44 years"],
      ans: "C",
      sol: "Sum of parts = `3 + 5 = 8`. `1 part = 64 / 8 = 8`. B's present age = `5 × 8 = 40 years`.",
    },
    {
      level: "Easy",
      q: "Father is `28` years older than his son. If the son is `14` years old today, after how many years will the father be exactly **twice** as old as the son?",
      options: ["10 years", "12 years", "14 years", "16 years"],
      ans: "C",
      sol: "Father today = `14 + 28 = 42`. When father is twice son's age, the fixed difference (`28`) equals `1` son's age -> son must be **`28`**. Years needed = `28 - 14 = 14 years`. (Check: `56` and `28`!)",
    },
    {
      level: "Easy",
      q: "The average age of `5` siblings is `18` years. What will be the sum of their ages `4` years from now?",
      options: ["94 years", "100 years", "110 years", "114 years"],
      ans: "C",
      sol: "Present sum = `5 × 18 = 90`. In `4` years, each of the `5` siblings gains `4` years -> `+20`. Future sum = `90 + 20 = 110 years`.",
    },
    {
      level: "Easy",
      q: "Present ages of P and Q are in the ratio `4 : 3`. After `5` years, the ratio becomes `5 : 4`. Find P's present age.",
      options: ["16 years", "20 years", "24 years", "25 years"],
      ans: "B",
      sol: "Both gaps are `1` (`4-3=1`, `5-4=1`). Shift `5-4 = 1 unit = 5 years`. P's present age = `4 × 5 = 20 years`.",
    },
    {
      level: "Easy",
      q: "If the ratio of ages of Neha and Riya `6` years ago was `3 : 2`, and the difference between their ages is `7` years, what is Neha's **present** age?",
      options: ["21 years", "25 years", "27 years", "28 years"],
      ans: "C",
      sol: "Difference is always `7` -> `3 - 2 = 1 unit = 7`. Six years ago Neha was `3 × 7 = 21`. Today she is `21 + 6 = 27 years`.",
    },
    {
      level: "Easy",
      q: "Five years ago, the sum of the ages of two friends was `32` years. What is the sum of their ages `3` years from now?",
      options: ["40 years", "42 years", "45 years", "48 years"],
      ans: "D",
      sol: "Time span from `-5` to `+3` is `8` years. For **2** friends, total rises by `2 × 8 = 16`. Future sum = `32 + 16 = 48 years`.",
    },
    {
      level: "Easy",
      q: "Meena is `3` times as old as her daughter. If the sum of their present ages is `48` years, how old was the daughter `4` years ago?",
      options: ["6 years", "8 years", "10 years", "12 years"],
      ans: "B",
      sol: "Ratio `3 : 1` -> `4 parts = 48` -> daughter today = `12` years. Four years ago she was `12 - 4 = 8 years`.",
    },
    {
      level: "Medium",
      q: "`4` years ago, the ratio of ages of X and Y was `5 : 3`. `4` years from now, it will be `7 : 5`. Find X's present age.",
      options: ["20 years", "22 years", "24 years", "26 years"],
      ans: "C",
      sol: "Gaps are equal (`2`). Time span = `4 + 4 = 8 years`. Shift = `7 - 5 = 2 units = 8` -> `1 unit = 4 yrs`. At `-4 yrs`, X = `5 × 4 = 20`. Present age = `20 + 4 = 24 years`.",
    },
    {
      level: "Medium",
      q: "`6` years ago, A was `3` times as old as B. `6` years hence, A will be `2` times as old as B. Find B's **present** age.",
      options: ["16 years", "18 years", "20 years", "24 years"],
      ans: "B",
      sol: "At `-6`: `3 : 1` (gap `2`). At `+6`: `2 : 1` (gap `1`) -> scale ×2 to `4 : 2` (gap `2`). Time span = `12 yrs` = `4 - 3 = 1 unit`. At `-6`, B = `1 × 12 = 12`. Present age = `12 + 6 = 18 years`.",
    },
    {
      level: "Medium",
      q: "A man is `24` years older than his son. In `2` years, his age will be twice his son's age. What is the son's present age?",
      options: ["20 years", "22 years", "24 years", "26 years"],
      ans: "B",
      sol: "In `2` years, fixed gap `24` = son's future age (`2x - x = x`). So son in `2` yrs = `24`. Present age = `24 - 2 = 22 years`.",
    },
    {
      level: "Medium",
      q: "Ten years ago, the average age of a family of `4` members was `24` years. Two children having been born (with `2` years age difference), the present average age of the family of `6` is still `24` years. Find the present age of the **younger** child.",
      options: ["2 years", "3 years", "4 years", "5 years"],
      ans: "B",
      sol: "Ten years ago sum of `4` = `96`. Today those `4` sum to `96 + 40 = 136`. Today all `6` sum to `6 × 24 = 144`. Sum of two children = `144 - 136 = 8`. With gap `2`: `(y) + (y + 2) = 8` => `y = 3 years`.",
    },
    {
      level: "Medium",
      q: "The present ages of three friends are in the ratio `4 : 7 : 9`. Eight years ago, their sum was `56`. Find the present age of the **eldest** friend.",
      options: ["32 years", "34 years", "36 years", "40 years"],
      ans: "C",
      sol: "Present sum = `56 + 3 × 8 = 80`. Ratio parts = `4 + 7 + 9 = 20`. `1 part = 80 / 20 = 4`. Eldest = `9 × 4 = 36 years`.",
    },
    {
      level: "Medium",
      q: "The product of the present ages of two brothers is `160`. Four years ago, the elder brother was `2` times as old as the younger. Find the elder brother's present age.",
      options: ["12 years", "16 years", "18 years", "20 years"],
      ans: "B",
      sol: "Let ages `4` years ago be `2y` and `y`. Present ages are `(2y + 4)` and `(y + 4)`. Product: `(2y + 4)(y + 4) = 160` => `2(y + 2)(y + 4) = 160` => `(y + 2)(y + 4) = 80`. Two numbers differing by `2` with product `80` are **`8` and `10`**, so `y = 6`. Present ages = `16` and `10`; elder = **`16 years`**.",
    },
    {
      level: "Medium",
      q: "Present ages of A and B are in the ratio `5 : 6`. Seven years hence, this ratio becomes `6 : 7`. What is A's age **`3` years ago**?",
      options: ["32 years", "35 years", "39 years", "28 years"],
      ans: "A",
      sol: "Both gaps equal `1`. Shift = `6 - 5 = 1 unit = 7 yrs`. A's present age = `5 × 7 = 35`. Three years ago A was `35 - 3 = 32 years`.",
    },
    {
      level: "Medium",
      q: "At the time of marriage, a couple's average age was `23` years. Five years later, they have a `1-year-old` baby. What is the present average age of the family?",
      options: ["18 years", "19 years", "20 years", "21 years"],
      ans: "B",
      sol: "At marriage: sum = `2 × 23 = 46`. After `5` years: couple sum = `46 + 10 = 56`. Add `1`-year-old baby: total = `57` for `3` people. Average = `57 / 3 = 19 years`.",
    },
    {
      level: "Hard",
      q: "A father says to his son: 'I was as old as you are today when you were born.' If the father is `38` years old today, what was the son's age **`5` years ago**?",
      options: ["14 years", "15 years", "19 years", "24 years"],
      ans: "A",
      sol: "Father's age at son's birth = `38 - S = S` => `2S = 38` => `S = 19` today. Five years ago, son was `19 - 5 = 14 years`.",
    },
    {
      level: "Hard",
      q: "`3` years ago, the average age of a family of `5` was `17` years. A baby was born, yet the average age of the family today is **still `17` years**. What is the baby's present age?",
      options: ["1 year", "2 years", "3 years", "4 years"],
      ans: "B",
      sol: "Sum of `5` members, `3` yrs ago = `5 × 17 = 85`. Today those `5` sum to `85 + 5 × 3 = 100`. Today all `6` sum to `6 × 17 = 102`. Baby's age = `102 - 100 = 2 years`.",
    },
    {
      level: "Hard",
      q: "The ratio of the ages of a grandmother and grandson today is `7 : 3`. Four years ago, the ratio was `5 : 2`. After how many years from today will the ratio become **`2 : 1`**?",
      options: ["4 years", "6 years", "8 years", "12 years"],
      ans: "D",
      sol: "Equalize gaps: today `7:3` (gap `4`) and `-4 yrs` `5:2` (gap `3`). Using `LCM(4,3) = 12`: today `21:9`, `-4 yrs` `20:8`. Shift = `1 unit = 4 yrs`. So today ages are `21×4 = 84` and `9×4 = 36` (check `-4`: `80:32 = 5:2`). For ratio `2:1`, fixed gap `84 - 36 = 48` equals grandson's age -> `48 - 36 = 12 years` from today (`96` and `48`!).",
    },
    {
      level: "Hard",
      q: "The average age of `A, B`, and `C` is `26` years. The average age of `A` and `C` is `29` years. What is B's age `5` years from now?",
      options: ["20 years", "23 years", "25 years", "27 years"],
      ans: "C",
      sol: "Sum `A + B + C = 3 × 26 = 78`. Sum `A + C = 2 × 29 = 58`. Therefore `B = 78 - 58 = 20` today. In `5` years, `B = 20 + 5 = 25 years`.",
    },
    {
      level: "Hard",
      q: "A mentor tells his student: 'When I was your present age, you were `5` years old. When you reach my present age, the sum of our ages will be `110`.' Find the mentor's present age.",
      options: ["40 years", "45 years", "50 years", "55 years"],
      ans: "B",
      sol: "Let mentor = `M`, student = `S`, gap `d = M - S`. First clue: `S - d = 5` => `2S - M = 5`. Second clue: when student reaches `M`, mentor is `M + d = 2M - S`, so `M + (2M - S) = 110` => `3M - S = 110`. Multiply by 2: `6M - 2S = 220`. Add `(2S - M = 5)` -> `5M = 225` => **`M = 45 years`**. (Check: `S = 25`, gap = `20`. At `-20`: `25` and `5`. At `+20`: `65` and `45`, sum = `110`!)",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      colWidths: [1.5, 2.2, 2.3],
      headers: ["Concept", "Rule / Formula", "Quick Check"],
      rows: [
        ["Fixed Gap", "A - B stays constant forever", "Ratios change; difference never changes."],
        ["Gap Equalization", "Scale ratios to same diff -> 1 unit = span / shift", "Span from -a to +b is (a + b), NOT (b - a)."],
        ["Family Sum", "Sum after t yrs = Old Sum + (N × t)", "New baby age = New Total(N+1) - Aged Total(N)."],
        ["Birth Clue", "Father's age at birth = Father - Son", "If equal to Son's age today, Father = 2 × Son."],
        ["Final Answer", "Re-read: past, present, or future?", "Subtract/add t at the very last step."],
      ],
    },
    {
      type: "callout",
      title: "3-Second Sanity Test",
      text: "Check that every computed age is **positive**, parents are older than children, and plugging the ages back satisfies **every** ratio statement in the prompt.",
      fullWidth: true,
      redBorder: true,
    },
  ],
};

// Deterministically position answer choices so every module has balanced A/B/C/D keys
function rebalanceOptions(pdf, targetSeq) {
  const letters = ["A", "B", "C", "D"];
  assert.equal(pdf.practiceQuestions.length, targetSeq.length);
  pdf.practiceQuestions.forEach((q, idx) => {
    const curIdx = letters.indexOf(q.ans);
    const tgtIdx = letters.indexOf(targetSeq[idx]);
    if (curIdx !== tgtIdx) {
      const opts = [...q.options];
      [opts[curIdx], opts[tgtIdx]] = [opts[tgtIdx], opts[curIdx]];
      q.options = opts;
      q.ans = targetSeq[idx];
    }
  });
}

rebalanceOptions(QA_05, "CDABDBCADBCABDCADBCA");
rebalanceOptions(QA_06, "DBACDCABDBCACBADBADCBC");
rebalanceOptions(QA_07, "CADBACBDBCABDCADBCAB");
rebalanceOptions(QA_08, "BDACDBACBADCBACDBACD");
rebalanceOptions(QA_09, "ACDBCBADCBDACDBCADBA");

const PDFS = [QA_05, QA_06, QA_07, QA_08, QA_09];
export default PDFS;

// ============================================================================
// MATHEMATICAL & STRUCTURAL VERIFICATION
// ============================================================================
export function verify() {
  // ---- Structural checks across all 5 modules ----
  for (const pdf of PDFS) {
    assert.ok(pdf.folderLabel.length <= 22, `${pdf.filename}: folderLabel > 22 chars`);
    assert.ok(pdf.practiceQuestions.length >= 20, `${pdf.filename}: need >= 20 MCQs`);
    const counts = { A: 0, B: 0, C: 0, D: 0 };
    const lvls = { Easy: 0, Medium: 0, Hard: 0 };
    const stems = new Set();
    pdf.practiceQuestions.forEach((q, idx) => {
      assert.equal(q.options.length, 4, `${pdf.filename} Q${idx + 1}: must have 4 options`);
      assert.equal(new Set(q.options.map((o) => o.toLowerCase().trim())).size, 4, `${pdf.filename} Q${idx + 1}: duplicate option`);
      assert.ok(q.ans in counts, `${pdf.filename} Q${idx + 1}: invalid ans ${q.ans}`);
      assert.ok(q.level in lvls, `${pdf.filename} Q${idx + 1}: invalid level ${q.level}`);
      assert.ok(!stems.has(q.q), `${pdf.filename} Q${idx + 1}: duplicate stem`);
      stems.add(q.q);
      counts[q.ans]++;
      lvls[q.level]++;
    });
    // Ensure balanced distribution (no single letter dominates)
    for (const k of ["A", "B", "C", "D"]) {
      assert.ok(counts[k] >= 2, `${pdf.filename}: option ${k} used only ${counts[k]} times (${JSON.stringify(counts)})`);
    }
    assert.ok(lvls.Easy >= 5 && lvls.Medium >= 6 && lvls.Hard >= 4, `${pdf.filename}: unbalanced difficulty ${JSON.stringify(lvls)}`);
  }

  assert.equal(QA_05.practiceQuestions.length, 20);
  assert.equal(QA_06.practiceQuestions.length, 22);
  assert.equal(QA_07.practiceQuestions.length, 20);
  assert.equal(QA_08.practiceQuestions.length, 20);
  assert.equal(QA_09.practiceQuestions.length, 20);

  // ---- QA_05: Surds and Indices ----
  // Worked Examples
  approxEq((27 / 8) ** (-2 / 3), 4 / 9, 1e-12, "QA05 Ex1");
  approxEq(Math.sqrt(75) + Math.sqrt(48) - Math.sqrt(27), 6 * Math.sqrt(3), 1e-12, "QA05 Ex2");
  assert.equal(9 ** (5 + 1), 27 ** (5 - 1), "QA05 Ex3");
  { const x = 1 / (3 - 2 * Math.sqrt(2)); approxEq(x + 1 / x, 6, 1e-12, "QA05 Ex4"); }
  approxEq(Math.sqrt(14 + 6 * Math.sqrt(5)), 3 + Math.sqrt(5), 1e-12, "QA05 Ex5");
  assert.equal(String(2 ** 20).length, 7, "QA05 Ex6 digits");
  // MCQs 1..20
  assert.equal(ansOpt(QA_05, 1), String(2 ** 4 * 2 ** -2 * 2 ** 3));
  approxEq((64 / 27) ** (-2 / 3), 9 / 16); assert.equal(ansOpt(QA_05, 2), "9/16");
  approxEq(Math.sqrt(108) - Math.sqrt(48) + Math.sqrt(12), 4 * Math.sqrt(3)); assert.equal(ansOpt(QA_05, 3), "4sqrt(3)");
  assert.equal(ansOpt(QA_05, 4), String(5 ** 0 + 5 ** -1 * 25));
  assert.equal(ansOpt(QA_05, 5), String(Math.round(Math.log(81) / Math.log(3))));
  approxEq((3 / 5) ** -3, 125 / 27); assert.equal(ansOpt(QA_05, 6), "-3");
  approxEq(12 / Math.sqrt(6), 2 * Math.sqrt(6)); assert.equal(ansOpt(QA_05, 7), "2sqrt(6)");
  assert.equal(4 ** (8 + 1), 8 ** (8 - 2)); assert.equal(ansOpt(QA_05, 8), "8");
  {
    const vals = [2 ** (1 / 2), 3 ** (1 / 3), 4 ** (1 / 4), 6 ** (1 / 6)];
    assert.equal(vals.indexOf(Math.max(...vals)), 1);
    assert.equal(ansOpt(QA_05, 9), "3^(1/3)");
  }
  { const x = 2 + Math.sqrt(3); approxEq(x + 1 / x, 4); assert.equal(ansOpt(QA_05, 10), "4"); }
  assert.equal(3 ** (2 + 2) + 3 ** 2, 90); assert.equal(ansOpt(QA_05, 11), "2");
  approxEq(((2 ** 3) ** 2) / (2 ** (3 ** 2)), 1 / 8); assert.equal(ansOpt(QA_05, 12), "1/8");
  approxEq(Math.log10(25) + Math.log10(4), 2); assert.equal(ansOpt(QA_05, 13), "2");
  approxEq(Math.log(32) / Math.log(4), 5 / 2); assert.equal(ansOpt(QA_05, 14), "5/2");
  {
    const a = Math.sqrt(5) + Math.sqrt(3), b = Math.sqrt(5) - Math.sqrt(3);
    approxEq(a * a + b * b, 16); assert.equal(ansOpt(QA_05, 15), "16");
  }
  approxEq(Math.sqrt(11 - 2 * Math.sqrt(30)), Math.sqrt(6) - Math.sqrt(5)); assert.equal(ansOpt(QA_05, 16), "sqrt(6) - sqrt(5)");
  {
    let sum = 0;
    for (let k = 1; k <= 24; k++) sum += 1 / (Math.sqrt(k) + Math.sqrt(k + 1));
    approxEq(sum, 4); assert.equal(ansOpt(QA_05, 17), "4");
  }
  {
    const k = 7.5;
    const x = Math.log(k) / Math.log(2), y = Math.log(k) / Math.log(3), z = -Math.log(k) / Math.log(6);
    approxEq(1 / x + 1 / y + 1 / z, 0); assert.equal(ansOpt(QA_05, 18), "0");
  }
  assert.equal(Math.floor(10 * (0.3010 + 0.4771)) + 1, 8);
  assert.equal(String(6 ** 10).length, 8); assert.equal(ansOpt(QA_05, 19), "8");
  { const x = 1 / (2 + Math.sqrt(3)); approxEq(x * x - 4 * x + 5, 4); assert.equal(ansOpt(QA_05, 20), "4"); }

  // ---- QA_06: Percentages ----
  // Worked Examples
  approxEq((25 / 125) * 100, 20);
  approxEq((3 / 8) * 640 + (1 / 6) * 360, 300);
  assert.equal(600 / 25, 24); approxEq(20 * 1.2, 24); assert.equal(600 / 20 - 600 / 24, 5);
  approxEq(0.1 * 0.9 * 0.9 * 20000, 1620);
  approxEq((0.68 + 0.54 - (1 - 0.18)) * 400, 160);
  approxEq(((120 - 75 * 1.1 - 25) / 25) * 100, 50);
  // MCQs 1..22
  assert.equal(ansOpt(QA_06, 1), String(0.16 * 250));
  assert.equal(ansOpt(QA_06, 2), "62.5%"); approxEq((5 / 8) * 100, 62.5);
  assert.equal(ansOpt(QA_06, 3), "25%"); approxEq(((100 - 80) / 80) * 100, 25);
  assert.equal(ansOpt(QA_06, 4), String(126 / 0.3));
  assert.equal(ansOpt(QA_06, 5), "25%"); approxEq((20 / 80) * 100, 25);
  assert.equal(ansOpt(QA_06, 6), String((45 + 15) / 0.4));
  assert.equal(ansOpt(QA_06, 7), String((2 / 3) * 270 + (1 / 8) * 160));
  assert.equal(ansOpt(QA_06, 8), "4% decrease"); approxEq(20 - 20 + (20 * -20) / 100, -4);
  assert.equal(ansOpt(QA_06, 9), "10% increase"); approxEq(25 - 12 + (25 * -12) / 100, 10);
  assert.equal(ansOpt(QA_06, 10), "20%"); approxEq((25 / 125) * 100, 20);
  assert.equal(ansOpt(QA_06, 11), "66,000"); approxEq(50000 * 1.1 * 1.2, 66000);
  assert.equal(ansOpt(QA_06, 12), "Rs. 72,900"); approxEq(100000 * 0.9 ** 3, 72900);
  assert.equal(ansOpt(QA_06, 13), "4,000"); approxEq(640 / (0.58 - 0.42), 4000);
  assert.equal(ansOpt(QA_06, 14), "10%"); approxEq(100 - (60 + 50 - 20), 10);
  assert.equal(ansOpt(QA_06, 15), "Rs. 24,000"); approxEq(27600 / 1.15, 24000);
  assert.equal(ansOpt(QA_06, 16), "25 kg"); approxEq((0.2 * 100) / 0.8, 25);
  assert.equal(ansOpt(QA_06, 17), "Rs. 50"); assert.equal(1200 / 40 - 1200 / 50, 6);
  assert.equal(ansOpt(QA_06, 18), "10,000"); approxEq((0.8 * 10000 - 500) * (0.6 - 0.4), 1500);
  assert.equal(ansOpt(QA_06, 19), "400"); approxEq((0.72 + 0.65 - 0.85) * 400, 208);
  assert.equal(ansOpt(QA_06, 20), "45%"); approxEq(((125 - 80 * 1.2 - 20) / 20) * 100, 45);
  assert.equal(ansOpt(QA_06, 21), "38%"); { const max = 64 / 0.16; approxEq(((0.32 * max + 24) / max) * 100, 38); }
  assert.equal(ansOpt(QA_06, 22), "+35%"); approxEq((1.2 * 0.75 * 1.5 - 1) * 100, 35);

  // ---- QA_07: Ratio and Proportion ----
  // Worked Examples
  assert.equal(lcm(4, 6), 12); assert.equal(gcd(gcd(9, 12), 14), 1);
  assert.equal((6 / (6 + 4 + 3)) * 1300, 600);
  approxEq(Math.sqrt(4 * 9) / (36 / 3), 1 / 2);
  assert.equal((140 / (3 + 2 + 2)) * 4, 80);
  approxEq((33 - 9) / (55 - 9), 12 / 23);
  // MCQs 1..20
  assert.equal(ansOpt(QA_07, 1), "1 : 4"); assert.equal(75 / gcd(75, 300), 1); assert.equal(300 / gcd(75, 300), 4);
  assert.equal(ansOpt(QA_07, 2), "10 : 15 : 21");
  assert.equal(ansOpt(QA_07, 3), "Rs. 480"); assert.equal((4 / 7) * 840, 480);
  assert.equal(ansOpt(QA_07, 4), "15"); assert.equal((6 * 10) / 4, 15);
  assert.equal(ansOpt(QA_07, 5), "12"); assert.equal(Math.sqrt(9 * 16), 12);
  assert.equal(ansOpt(QA_07, 6), "8 days"); assert.equal((12 * 10) / 15, 8);
  assert.equal(ansOpt(QA_07, 7), "5 : 4"); approxEq((2 * 3 + 4) / (4 * 3 - 4), 5 / 4);
  assert.equal(ansOpt(QA_07, 8), "15 : 10 : 6"); assert.equal(2 * 15, 3 * 10); assert.equal(3 * 10, 5 * 6);
  assert.equal(ansOpt(QA_07, 9), "18"); assert.equal((12 * 12) / 8, 18);
  assert.equal(ansOpt(QA_07, 10), "6 : 4 : 3");
  assert.equal(ansOpt(QA_07, 11), "160"); assert.equal((180 / (2 + 1.5 + 1)) * 4, 160);
  assert.equal(ansOpt(QA_07, 12), "5 : 2"); approxEq((5 + 2) / (5 - 2), 7 / 3);
  assert.equal(ansOpt(QA_07, 13), "8 : 35"); approxEq((2 / 3) * (4 / 5) * (3 / 7), 8 / 35);
  assert.equal(ansOpt(QA_07, 14), "Rs. 360"); assert.equal((12 / (8 + 12 + 15)) * 1050, 360);
  assert.equal(ansOpt(QA_07, 15), "9 : 5"); approxEq((4 / 5) * (9 / 4), 9 / 5);
  assert.equal(ansOpt(QA_07, 16), "120");
  { const c2 = 60, c1 = 80, c50 = 120; assert.equal(c2 + c1 + c50, 260); approxEq((c2 * 2) / (c1 * 1), 6 / 4); approxEq((c1 * 1) / (c50 * 0.5), 4 / 3); }
  assert.equal(ansOpt(QA_07, 17), "42"); approxEq((24 + 12) / (42 + 12), 2 / 3);
  assert.equal(ansOpt(QA_07, 18), "Rs. 18,000"); assert.equal(10000 - 6000, 4000); assert.equal(8000 - 4000, 4000);
  assert.equal(ansOpt(QA_07, 19), "60 L"); approxEq(40 / (20 + 60), 1 / 2);
  {
    const x = (4 * Math.sqrt(6)) / (Math.sqrt(2) + Math.sqrt(3));
    const v = (x + 2 * Math.sqrt(2)) / (x - 2 * Math.sqrt(2)) + (x + 2 * Math.sqrt(3)) / (x - 2 * Math.sqrt(3));
    approxEq(v, 2); assert.equal(ansOpt(QA_07, 20), "2");
  }

  // ---- QA_08: Averages & Basic Statistics ----
  // Worked Examples
  approxEq((48 + 53 + 47 + 56 + 51) / 5, 51);
  assert.equal(24 + 3 * 2, 30);
  assert.equal(65 + 8 * 2.5, 85);
  approxEq((30 * 68 + 20 * 78) / 50, 72);
  assert.equal(11 * 30 + 90, 12 * 35);
  { const d = [4, 6, 8, 10, 12]; const m = 8; approxEq(d.reduce((s, x) => s + (x - m) ** 2, 0) / 5, 8); }
  // MCQs 1..20
  assert.equal(ansOpt(QA_08, 1), String((12 + 18 + 24 + 30 + 36) / 5));
  assert.equal(ansOpt(QA_08, 2), String((6 * 15 - 25) / 5));
  assert.equal(ansOpt(QA_08, 3), String((() => { let s = 0; for (let i = 0; i < 20; i++) s += 2 * i + 1; return s / 20; })()));
  { const a = [14, 7, 19, 11, 25, 9].sort((x, y) => x - y); assert.equal(ansOpt(QA_08, 4), String((a[2] + a[3]) / 2)); }
  assert.equal(ansOpt(QA_08, 5), "8 and 9"); assert.equal(12 - 3, 9);
  assert.equal(ansOpt(QA_08, 6), String(40 * 2 + 5));
  assert.equal(ansOpt(QA_08, 7), "15"); assert.equal((15 + 16 + 17 + 18 + 19) / 5, 17);
  assert.equal(ansOpt(QA_08, 8), String((24 * 50 + 16 * 60) / 40));
  assert.equal(ansOpt(QA_08, 9), "57 kg"); assert.equal(42 + 10 * 1.5, 57);
  assert.equal(ansOpt(QA_08, 10), "48 km/h"); approxEq((2 * 40 * 60) / (40 + 60), 48);
  assert.equal(ansOpt(QA_08, 11), String(65 + (78 - 38) / 20));
  assert.equal(ansOpt(QA_08, 12), "45 years"); assert.equal(15 * 17 - 14 * 15, 45);
  assert.equal(ansOpt(QA_08, 13), String(22 * 32)); assert.equal((22 + 24 + 26 + 28 + 30 + 32) / 6, 27);
  { const d = [2, 4, 6, 8]; approxEq(d.reduce((s, x) => s + (x - 5) ** 2, 0) / 4, 5); assert.equal(ansOpt(QA_08, 14), "5"); }
  assert.equal(ansOpt(QA_08, 15), String((4 * 3) ** 2));
  assert.equal(ansOpt(QA_08, 16), "37"); assert.equal(16 * 34 + 85, 17 * 37);
  assert.equal(ansOpt(QA_08, 17), String(6 * 49 + 6 * 52 - 11 * 50));
  assert.equal(ansOpt(QA_08, 18), String(3 * 26 - 2 * 24));
  assert.equal(ansOpt(QA_08, 19), "30 km/h"); approxEq(180 / (60 / 20 + 60 / 30 + 60 / 60), 30);
  assert.equal(ansOpt(QA_08, 20), String((140 - 4 * 26) + (6 * 30 - 140)));

  // ---- QA_09: Problems on Ages ----
  // Worked Examples
  assert.equal(35 + 15, 50); approxEq((35 - 5) / (15 - 5), 3);
  approxEq((15 + 6) / (9 + 6), 7 / 5);
  approxEq((25 - 5) / (10 - 5), 4); approxEq((25 + 5) / (10 + 5), 2);
  assert.equal(5 * 23 - (4 * 24 + 16), 3);
  assert.equal(44 - 22, 22); assert.equal(22 + 6, 28);
  approxEq((2 * 25 + 12 + 2) / 3, 64 / 3);
  // MCQs 1..20
  assert.equal(ansOpt(QA_09, 1), "40 years"); assert.equal((5 / 8) * 64, 40);
  assert.equal(ansOpt(QA_09, 2), "14 years"); assert.equal(42 + 14, 2 * (14 + 14));
  assert.equal(ansOpt(QA_09, 3), "110 years"); assert.equal(5 * 18 + 5 * 4, 110);
  assert.equal(ansOpt(QA_09, 4), "20 years"); approxEq((20 + 5) / (15 + 5), 5 / 4);
  assert.equal(ansOpt(QA_09, 5), "27 years"); assert.equal(27 - 20, 7); approxEq((27 - 6) / (20 - 6), 3 / 2);
  assert.equal(ansOpt(QA_09, 6), "48 years"); assert.equal(32 + 2 * 8, 48);
  assert.equal(ansOpt(QA_09, 7), "8 years"); assert.equal(36 + 12, 48); assert.equal(12 - 4, 8);
  assert.equal(ansOpt(QA_09, 8), "24 years"); approxEq((24 - 4) / (16 - 4), 5 / 3); approxEq((24 + 4) / (16 + 4), 7 / 5);
  assert.equal(ansOpt(QA_09, 9), "18 years"); approxEq((42 - 6) / (18 - 6), 3); approxEq((42 + 6) / (18 + 6), 2);
  assert.equal(ansOpt(QA_09, 10), "22 years"); assert.equal(46 + 2, 2 * (22 + 2));
  assert.equal(ansOpt(QA_09, 11), "3 years"); assert.equal(4 * 24 + 40 + 3 + 5, 6 * 24);
  assert.equal(ansOpt(QA_09, 12), "36 years"); assert.equal(16 + 28 + 36 - 24, 56);
  assert.equal(ansOpt(QA_09, 13), "16 years"); assert.equal(16 * 10, 160); assert.equal(16 - 4, 2 * (10 - 4));
  assert.equal(ansOpt(QA_09, 14), "32 years"); approxEq((35 + 7) / (42 + 7), 6 / 7); assert.equal(35 - 3, 32);
  assert.equal(ansOpt(QA_09, 15), "19 years"); approxEq((2 * 23 + 10 + 1) / 3, 19);
  assert.equal(ansOpt(QA_09, 16), "14 years"); assert.equal(38 - 19, 19); assert.equal(19 - 5, 14);
  assert.equal(ansOpt(QA_09, 17), "2 years"); assert.equal(5 * 17 + 15 + 2, 6 * 17);
  assert.equal(ansOpt(QA_09, 18), "12 years"); approxEq((84 - 4) / (36 - 4), 5 / 2); approxEq((84 + 12) / (36 + 12), 2);
  assert.equal(ansOpt(QA_09, 19), "25 years"); assert.equal(3 * 26 - 2 * 29 + 5, 25);
  assert.equal(ansOpt(QA_09, 20), "45 years"); assert.equal(25 - (45 - 25), 5); assert.equal(45 + 20 + 45, 110);
}
