import assert from "node:assert/strict";

// ---------------------------------------------------------------------------
// Internal Math & Logic Verification Helpers (used inside exported verify())
// ---------------------------------------------------------------------------

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function gcdAll(nums) {
  return nums.reduce((acc, n) => gcd(acc, n));
}

function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

function lcmAll(nums) {
  return nums.reduce((acc, n) => lcm(acc, n));
}

function isPrime(n) {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function primeFactors(n) {
  const map = new Map();
  let d = 2;
  let rem = n;
  while (d * d <= rem) {
    while (rem % d === 0) {
      map.set(d, (map.get(d) || 0) + 1);
      rem /= d;
    }
    d = d === 2 ? 3 : d + 2;
  }
  if (rem > 1) map.set(rem, (map.get(rem) || 0) + 1);
  return map;
}

function countFactors(n) {
  let c = 1;
  for (const exp of primeFactors(n).values()) c *= exp + 1;
  return c;
}

function countOddFactors(n) {
  let c = 1;
  for (const [p, exp] of primeFactors(n).entries()) {
    if (p !== 2) c *= exp + 1;
  }
  return c;
}

function countEvenFactors(n) {
  return countFactors(n) - countOddFactors(n);
}

function sumFactors(n) {
  let s = 1;
  for (const [p, exp] of primeFactors(n).entries()) {
    s *= (p ** (exp + 1) - 1) / (p - 1);
  }
  return s;
}

function legendrePrimePower(n, p) {
  let total = 0;
  let pk = p;
  while (pk <= n) {
    total += Math.floor(n / pk);
    pk *= p;
  }
  return total;
}

function modPow(base, exp, mod) {
  let result = 1n;
  let b = BigInt(base) % BigInt(mod);
  let e = BigInt(exp);
  const m = BigInt(mod);
  while (e > 0n) {
    if (e & 1n) result = (result * b) % m;
    e >>= 1n;
    b = (b * b) % m;
  }
  return Number(result);
}

function digitalSum(n) {
  let s = Math.abs(n);
  if (s === 0) return 0;
  const r = s % 9;
  return r === 0 ? 9 : r;
}

function reduceFrac(num, den) {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  const g = gcd(num, den);
  return [num / g, den / g];
}

function addFrac(a, b) {
  return reduceFrac(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
}

function divFrac(a, b) {
  return reduceFrac(a[0] * b[1], a[1] * b[0]);
}

function fracHcf(fracs) {
  const red = fracs.map(([n, d]) => reduceFrac(n, d));
  const num = gcdAll(red.map((f) => f[0]));
  const den = lcmAll(red.map((f) => f[1]));
  return reduceFrac(num, den);
}

function fracLcm(fracs) {
  const red = fracs.map(([n, d]) => reduceFrac(n, d));
  const num = lcmAll(red.map((f) => f[0]));
  const den = gcdAll(red.map((f) => f[1]));
  return reduceFrac(num, den);
}

function isTerminatingFrac(num, den) {
  let [, q] = reduceFrac(num, den);
  while (q % 2 === 0) q /= 2;
  while (q % 5 === 0) q /= 5;
  return q === 1;
}

function recurringToFrac(intPart, nonRepStr, repStr) {
  const allStr = nonRepStr + repStr;
  const allVal = Number(allStr);
  const nonRepVal = nonRepStr.length ? Number(nonRepStr) : 0;
  const num = allVal - nonRepVal;
  const den = Number("9".repeat(repStr.length) + "0".repeat(nonRepStr.length));
  return addFrac([intPart, 1], reduceFrac(num, den));
}

function fmtFrac([n, d]) {
  return d === 1 ? String(n) : `${n}/${d}`;
}

function checkMcqOption(pdf, qNum, expectedOptText) {
  const q = pdf.practiceQuestions[qNum - 1];
  const idx = { A: 0, B: 1, C: 2, D: 3 }[q.ans];
  assert.ok(idx !== undefined, `${pdf.filename} Q${qNum}: invalid answer letter ${q.ans}`);
  assert.equal(
    q.options[idx],
    expectedOptText,
    `${pdf.filename} Q${qNum}: option ${q.ans} is "${q.options[idx]}", expected "${expectedOptText}"`
  );
  assert.equal(new Set(q.options.map((o) => o.trim().toLowerCase())).size, 4, `${pdf.filename} Q${qNum}: duplicate options`);
}

function checkDistribution(pdf) {
  const levels = { Easy: 0, Medium: 0, Hard: 0 };
  const answers = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of pdf.practiceQuestions) {
    assert.ok(levels[q.level] !== undefined, `${pdf.filename}: bad level ${q.level}`);
    levels[q.level]++;
    answers[q.ans]++;
  }
  assert.ok(pdf.practiceQuestions.length >= 20, `${pdf.filename}: need >= 20 MCQs`);
  assert.ok(levels.Easy >= 5 && levels.Medium >= 6 && levels.Hard >= 5, `${pdf.filename}: unbalanced difficulty ${JSON.stringify(levels)}`);
  for (const [k, v] of Object.entries(answers)) {
    assert.ok(v >= 4 && v <= 7, `${pdf.filename}: unbalanced answer key (${k}=${v}) ${JSON.stringify(answers)}`);
  }
}

// ---------------------------------------------------------------------------
// MODULE 01: QA_01_Number_System.pdf (22 MCQs)
// ---------------------------------------------------------------------------

const QA_01 = {
  filename: "QA_01_Number_System.pdf",
  moduleTag: "MODULE 01",
  folderLabel: "1. Number System",
  title: "Number System",
  subtitle: "Master number types, primes, divisibility (2-19), unit digits, remainders, factors, trailing zeros, and bases.",
  keyOutcomes: [
    "Classify real numbers accurately and test whether a number is prime or composite using sqrt(n).",
    "Apply divisibility rules from 2 to 19, including seed shortcuts for 7, 13, 17, and 19.",
    "Find unit digits via cyclicity patterns and solve large-power remainders using negative remainders.",
    "Count and sum all, even, and odd factors of a number and compute trailing zeros in factorials.",
    "Convert numbers cleanly between binary, octal, decimal, and hexadecimal bases.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Think of numbers like nested storage boxes - every bigger box holds all smaller boxes inside it.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "The **Number System** is the foundation of every Quantitative Aptitude topic. Almost every placement question on averages, ratios, HCF/LCM, percentages, or algebra relies on spotting divisibility, remainders, last digits, and factor counts quickly.",
    },
    {
      type: "bullets",
      items: [
        "**Natural Numbers (N):** Counting numbers `1, 2, 3, 4, ...` (zero is NOT included).",
        "**Whole Numbers (W):** Natural numbers plus zero: `0, 1, 2, 3, ...`.",
        "**Integers (Z):** Negative, zero, and positive whole steps: `..., -3, -2, -1, 0, 1, 2, 3, ...`.",
        "**Rational Numbers (Q):** Any number written as `p/q` with integers `p, q` and `q != 0` (terminating or repeating decimals like `0.25`, `0.333...`, `-7`).",
        "**Irrational Numbers:** Non-terminating, non-repeating decimals like `sqrt(2)`, `sqrt(5)`, and `pi`. Together, Rational + Irrational = **Real Numbers (R)**.",
      ],
    },
    {
      type: "text",
      text: "**Place Value vs Face Value:** In `47,293`, the digit `7` has **face value** `7` (the digit itself) and **place value** `7 × 1000 = 7000` (its value from its position). **Parity Rules:** Even ± Even = Even; Odd ± Odd = Even; Even ± Odd = Odd; Even × Any integer = Even; Odd × Odd = Odd.",
    },
    {
      type: "callout",
      title: "Prime, Composite, Co-Prime & Perfect Numbers",
      items: [
        "**Prime number:** Exactly **2** positive factors (`1` and itself): `2, 3, 5, 7, 11, 13, ...`. Note: **1 is neither prime nor composite**; **2 is the only even prime**.",
        "**Prime count landmarks:** `1 to 50` has **15** primes; `51 to 100` has **10** primes; `1 to 100` has **25** primes.",
        "**6k ± 1 filter:** Every prime greater than `3` leaves remainder `1` or `5` when divided by `6`. (Converse is FALSE: `25 = 6(4)+1` is composite!)",
        "**How to test if n is prime:** Divide `n` only by primes `p <= sqrt(n)`. If none divides `n`, then `n` is prime. Example: for `97`, check primes `2, 3, 5, 7` (since `11^2 = 121 > 97`).",
        "**Co-prime pairs:** Two numbers with `HCF = 1`, e.g., `(8, 15)` - they do NOT need to be prime individually! **Perfect number:** Sum of proper factors equals the number itself (`6 = 1+2+3`, `28 = 1+2+4+7+14`).",
      ],
    },
    {
      type: "diagram",
      kind: "numberLine",
      fullWidth: true,
      height: 100,
      title: "Number Line: Integers, Zero & Negative-to-Positive Remainder Wrap (mod 5)",
      note: "Left of 0 are negative integers (-4 to -1); 0..5 are whole numbers; 1..5 are natural numbers. Stepping +5 wraps -2 to +3, showing remainder -2 (mod 5) equals positive remainder 3.",
      ticks: [
        { label: "-4" },
        { label: "-3" },
        { label: "-2", highlight: true, topLabel: "rem -2" },
        { label: "-1" },
        { label: "0", highlight: true, topLabel: "Zero" },
        { label: "1" },
        { label: "2" },
        { label: "3", highlight: true, topLabel: "rem +3" },
        { label: "4" },
        { label: "5", topLabel: "+5" },
      ],
      jumps: [
        { from: 2, to: 7, label: "+5 (add divisor)", highlight: true },
        { from: 4, to: 9, label: "+5 cycle", highlight: false },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Category", "Symbol", "Definition", "Examples", "Common Trap"],
      rows: [
        ["Natural Numbers", "N", "Counting numbers starting at 1", "1, 2, 3, 15, 100", "0 is NOT natural."],
        ["Whole Numbers", "W", "0 and all natural numbers", "0, 1, 2, 3, 45", "Negatives are NOT whole."],
        ["Integers", "Z", "Whole numbers and their negatives", "-4, -1, 0, 2, 9", "0 is neither positive nor negative, but IS even."],
        ["Rational Numbers", "Q", "Expressible as p/q (q != 0)", "3/4, -2, 0.75, 0.333...", "Repeating decimals ARE rational."],
        ["Irrational Numbers", "R \\ Q", "Non-terminating, non-repeating decimals", "sqrt(2), sqrt(3), pi", "22/7 is rational; pi is irrational."],
        ["Prime / Composite", "P / C", "2 factors (prime) vs >2 factors (composite)", "Primes: 2, 3, 5; Comp: 4, 6, 9", "1 is neither prime nor composite."],
      ],
      colWidths: [18, 10, 28, 22, 22],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Core identities, divisibility rules (2 to 19), and unit-digit cyclicity patterns explained from first principles.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Division Algorithm",
          formula: "Dividend = (Divisor × Quotient) + Remainder   (0 <= R < D)",
          why: "If Remainder is negative (-r), add the Divisor once: positive remainder = D - r.",
        },
        {
          name: "Series Sum Formulas",
          formula: "1+2+...+n = n(n+1)/2  |  1+3+5+...(n terms) = n^2  |  2+4+...+2n = n(n+1)",
          why: "Pairing first and last term gives (n+1) across n/2 pairs for consecutive integers.",
        },
        {
          name: "Squares & Cubes Sums",
          formula: "Sum(k^2) = n(n+1)(2n+1)/6  |  Sum(k^3) = [n(n+1)/2]^2",
          why: "The sum of the first n cubes is always the square of the sum of the first n numbers.",
        },
        {
          name: "Count, Sum & Product of Factors",
          formula: "If N = p^a × q^b × r^c:  d(N) = (a+1)(b+1)(c+1)  |  Sum = [(p^(a+1)-1)/(p-1)] × ...",
          why: "Each prime p offers (a+1) exponent choices: 0, 1, ..., a. Product of all factors = N^(d(N)/2).",
        },
        {
          name: "Even & Odd Factors",
          formula: "Odd factors: exclude 2 -> (b+1)(c+1)  |  Even factors: total - odd = a(b+1)(c+1)",
          why: "An odd factor cannot include any 2; an even factor must include at least one 2 (a choices).",
        },
        {
          name: "Highest Power of Prime p in n!",
          formula: "v_p(n!) = floor(n/p) + floor(n/p^2) + floor(n/p^3) + ...   (stop when p^k > n)",
          why: "Multiples of p give 1 copy, multiples of p^2 give a second copy, p^3 a third, and so on.",
        },
        {
          name: "Trailing Zeros in n!",
          formula: "Zeros(n!) = v_5(n!) = floor(n/5) + floor(n/25) + floor(n/125) + ...",
          why: "Each trailing zero needs one pair (2 × 5). Because 2s always outnumber 5s in n!, count only 5s.",
        },
        {
          name: "Fermat Power Remainder Shortcut",
          formula: "If p is prime and HCF(a, p) = 1:   a^(p-1) leaves remainder 1 when divided by p",
          why: "Lets you reduce huge exponents modulo (p-1) whenever the divisor p is prime.",
        },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.9,
      headers: ["Div", "Divisibility Rule (Why It Works)", "Quick Check Example", "Div", "Divisibility Rule (Seed / Co-Prime Split)", "Quick Check Example"],
      rows: [
        ["2", "Last digit is even (0, 2, 4, 6, 8).", "486 ends in 6 -> Yes", "11", "|(Sum odd places) - (Sum even places)| is 0 or 11k.", "1331: (1+3)-(3+1)=0 -> Yes"],
        ["3", "Sum of digits is divisible by 3 (10 ≡ 1 mod 3).", "714: 7+1+4=12 -> Yes", "12", "Divisible by BOTH co-prime 3 and 4.", "516: sum 12, last 16 -> Yes"],
        ["4", "Last 2 digits form a multiple of 4 (100 div by 4).", "1924: 24/4=6 -> Yes", "13", "Remove last digit u; check rest + 4u (repeat).", "338 -> 33+32=65 (13×5) -> Yes"],
        ["5", "Last digit is 0 or 5.", "735 ends in 5 -> Yes", "14", "Divisible by BOTH co-prime 2 and 7.", "294: even & 29-8=21 -> Yes"],
        ["6", "Divisible by BOTH co-prime 2 and 3.", "432: even & sum 9 -> Yes", "15", "Divisible by BOTH co-prime 3 and 5.", "675: sum 18 & ends 5 -> Yes"],
        ["7", "Remove last digit u; check rest - 2u (repeat).", "343 -> 34-6=28 -> Yes", "16", "Last 4 digits form a multiple of 16.", "21632: 1632/16=102 -> Yes"],
        ["8", "Last 3 digits form a multiple of 8 (1000 div by 8).", "7256: 256/8=32 -> Yes", "17", "Remove last digit u; check rest - 5u (repeat).", "289 -> 28-45=-17 -> Yes"],
        ["9", "Sum of digits is divisible by 9.", "6219: sum 18 -> Yes", "18", "Divisible by BOTH co-prime 2 and 9.", "558: even & sum 18 -> Yes"],
        ["10", "Last digit is 0.", "940 ends in 0 -> Yes", "19", "Remove last digit u; check rest + 2u (repeat).", "361 -> 36+2=38 (19×2) -> Yes"],
      ],
      colWidths: [5, 29, 16, 5, 29, 16],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Last Digit of Base", "Cycle Length", "Repeating Last Digits (Power 1, 2, 3, 4...)", "Shortcut for Exponent E >= 1"],
      rows: [
        ["0, 1, 5, 6", "1", "Always stays 0, 1, 5, or 6 respectively", "Copy the same digit immediately."],
        ["4", "2", "Odd power -> 4  |  Even power -> 6", "Check only whether E is odd (4) or even (6)."],
        ["9", "2", "Odd power -> 9  |  Even power -> 1", "Check only whether E is odd (9) or even (1)."],
        ["2", "4", "2, 4, 8, 6  (then repeats)", "Find r = E mod 4; if r = 0, use r = 4 (last digit 6)."],
        ["3", "4", "3, 9, 7, 1  (then repeats)", "Find r = E mod 4; if r = 0, use r = 4 (last digit 1)."],
        ["7", "4", "7, 9, 3, 1  (then repeats)", "Find r = E mod 4; if r = 0, use r = 4 (last digit 1)."],
        ["8", "4", "8, 4, 2, 6  (then repeats)", "Find r = E mod 4; if r = 0, use r = 4 (last digit 6)."],
      ],
      colWidths: [17, 11, 35, 37],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Deep conceptual walkthroughs of every high-frequency Number System pattern.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Unit Digit of Powers, Products & Differences",
      red: true,
    },
    {
      type: "text",
      text: "Only the **last digit** of the base affects the last digit of a product or power. Reduce `E` by `E mod 4` (since every digit's cycle divides 4). **Critical rule:** If `E` is divisible by `4`, replace remainder `0` with `4` - never evaluate to power `0`! For subtractions like `A - B`, if `unit(A) < unit(B)`, borrow `10` first (`10 + unit(A) - unit(B)`).",
    },
    {
      type: "heading",
      text: "Type B: Remainder Theorem & Negative Remainders",
      red: true,
    },
    {
      type: "text",
      text: "Remainders obey addition, subtraction, and multiplication modulo the divisor `d`: `rem(a + b) = rem(rem(a) + rem(b))`. Using a **negative remainder** keeps numbers tiny! Example: `8 ≡ -1 (mod 9)`, so `8^99 ≡ (-1)^99 = -1 ≡ 8 (mod 9)`. **Divisor-factor rule:** If a number leaves remainder `R` when divided by `D`, and `d` divides `D`, then dividing the number by `d` leaves remainder `R mod d`.",
    },
    {
      type: "heading",
      text: "Type C: Counting & Summing Factors",
      red: true,
    },
    {
      type: "text",
      text: "Always break `N` into **prime** powers first (`12 = 2^2 × 3^1`, NOT `4 × 3`). Imagine building a factor by choosing how many copies of each prime to take: for `2^2 × 3^1`, take `0, 1, or 2` twos (3 choices) and `0 or 1` three (2 choices) -> `3 × 2 = 6` factors (`1, 2, 3, 4, 6, 12`). To count **odd** factors, force `0` twos. To count **even** factors, force at least `1` two. Note: Only **perfect squares** have an **odd** total number of factors!",
    },
    {
      type: "heading",
      text: "Type D: Trailing Zeros & Highest Power in Factorials",
      red: true,
    },
    {
      type: "text",
      text: "To count trailing zeros of `n!`, repeatedly integer-divide `n` by `5` and add the quotients until the quotient hits `0`. Example for `100!`: `100/5 = 20`, `20/5 = 4`, `4/5 = 0` -> `20 + 4 = 24` zeros. For a **composite** divisor like `6 = 2 × 3`, count both `v_2(n!)` and `v_3(n!)` and take the **minimum** (the larger prime is almost always the bottleneck).",
    },
    {
      type: "heading",
      text: "Type E: Number Base Conversions",
      red: true,
    },
    {
      type: "bullets",
      items: [
        "**Decimal -> Base b:** Divide repeatedly by `b` and record remainders; read remainders from **bottom to top** (last remainder is the leftmost digit).",
        "**Base b -> Decimal:** Multiply each digit from right to left by `b^0, b^1, b^2, ...` and add.",
        "**Binary <-> Octal (base 8 = 2^3):** Group binary bits in **3s** from the right (pad left with 0s). Map each 3-bit chunk to `0-7`.",
        "**Binary <-> Hexadecimal (base 16 = 2^4):** Group bits in **4s** from the right. Map `10..15` to `A..F` (`A=10, B=11, C=12, D=13, E=14, F=15`).",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six fully worked problems progressing from Easy to Hard with zero skipped steps.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Missing Digit for Divisibility by 11",
          level: "Easy",
          q: "If the 5-digit number `5x748` is completely divisible by 11, find the digit `x`.",
          steps: [
            "Odd-position digits (1st, 3rd, 5th from right): `8 + 7 + 5 = 20`.",
            "Even-position digits (2nd, 4th from right): `4 + x`.",
            "Difference = `20 - (4 + x) = 16 - x`.",
            "For divisibility by 11, `16 - x` must equal `0, 11, -11, ...`. Since `0 <= x <= 9`, only `16 - x = 11` works -> `x = 5`.",
            "Check: `55748 ÷ 11 = 5068` (exact).",
          ],
          ans: "x = 5",
        },
        {
          title: "Unit Digit of a Difference of Powers",
          level: "Easy",
          q: "Find the unit digit of `7^95 - 3^58`.",
          steps: [
            "Cycle length of both `7` and `3` is `4`.",
            "For `7^95`: `95 mod 4 = 3` -> `7^3 = 343` -> unit digit is `3`.",
            "For `3^58`: `58 mod 4 = 2` -> `3^2 = 9` -> unit digit is `9`.",
            "Subtracting unit digits: `3 - 9` is negative, so borrow `10`: `(10 + 3) - 9 = 4`.",
          ],
          ans: "4",
        },
        {
          title: "Total, Odd, Even & Sum of Factors",
          level: "Medium",
          q: "For `N = 360`, find (a) total factors, (b) odd factors, (c) even factors, and (d) sum of all factors.",
          steps: [
            "Prime factorize: `360 = 36 × 10 = (2^2 × 3^2) × (2 × 5) = 2^3 × 3^2 × 5^1`.",
            "(a) Total factors: `(3+1)(2+1)(1+1) = 4 × 3 × 2 = 24`.",
            "(b) Odd factors (skip prime 2): `(2+1)(1+1) = 3 × 2 = 6`.",
            "(c) Even factors: `24 - 6 = 18` (check: `3 × 3 × 2 = 18`).",
            "(d) Sum of factors: `(1+2+4+8) × (1+3+9) × (1+5) = 15 × 13 × 6 = 1170`.",
          ],
          ans: "Total = 24, Odd = 6, Even = 18, Sum = 1170",
        },
        {
          title: "Trailing Zeros in a Factorial",
          level: "Medium",
          q: "How many trailing zeros appear at the end of `125!`?",
          steps: [
            "Count factors of `5` in `125!`: divide repeatedly by `5` and keep only integer quotients.",
            "`floor(125/5) = 25`; `floor(25/5) = 5`; `floor(5/5) = 1`; `floor(1/5) = 0`.",
            "Add them up: `25 + 5 + 1 = 31`.",
            "Double check directly: `floor(125/5) + floor(125/25) + floor(125/125) = 25 + 5 + 1 = 31`.",
          ],
          ans: "31 trailing zeros",
        },
        {
          title: "Large-Power Remainder via Grouping",
          level: "Hard",
          q: "Find the remainder when `7^84` is divided by `342`.",
          steps: [
            "Notice how close a power of `7` is to `342`: `7^3 = 343 = 342 + 1`.",
            "Therefore `7^3 ≡ 1 (mod 342)`.",
            "Write `84 = 3 × 28`, so `7^84 = (7^3)^28`.",
            "Replace `7^3` with its remainder `1`: `(1)^28 = 1 (mod 342)`.",
          ],
          ans: "1",
        },
        {
          title: "Binary to Decimal & Hexadecimal",
          level: "Hard",
          q: "Convert `(10110110)_2` to both decimal (base 10) and hexadecimal (base 16).",
          steps: [
            "Decimal: place weights from right are `1, 2, 4, 8, 16, 32, 64, 128`.",
            "Sum active bits: `128 + 32 + 16 + 4 + 2 = 182`.",
            "Hexadecimal: split into 4-bit groups from right: `(1011) (0110)`.",
            "`1011 = 8+2+1 = 11 -> B`; `0110 = 4+2 = 6 -> 6`.",
            "Check: `11 × 16 + 6 = 176 + 6 = 182` (matches!).",
          ],
          ans: "(182)_10 and (B6)_16",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "High-speed exam habits and traps that cost easy marks.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: true,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Combined 7-11-13 test:** Since `7 × 11 × 13 = 1001`, split a large number into 3-digit blocks from the right and take the alternating difference (`block3 - block2 + block1`). Test that tiny result against 7, 11, or 13!",
        "**Negative-1 power trick:** Whenever `a` is `d - 1`, `a^even ≡ +1` and `a^odd ≡ -1 ≡ d - 1 (mod d)`.",
        "**Quick odd-parity identity:** For any odd `a` and `b`, `(a^n + b^n)` is divisible by `(a + b)` whenever `n` is **odd**; `(a^n - b^n)` is divisible by `(a - b)` for ALL `n`, and by `(a + b)` for **even** `n`.",
        "**Trailing zeros of `n!`:** Keep dividing the previous quotient by 5 mentally: `65 -> 13 -> 2` (`15` zeros in 2 seconds).",
        "**Perfect-square factor clue:** If a problem asks for numbers with an odd count of factors, count only **perfect squares**!",
      ],
    },
    {
      type: "callout",
      fullWidth: true,
      redBorder: true,
      title: "Common Mistakes to Avoid",
      items: [
        "**Calling 1 prime:** 1 has only ONE factor, not two. The smallest prime is `2`.",
        "**Using exponent 0 in unit digits:** `7^40` has `40 mod 4 = 0`, which means the **4th** term of the cycle (`1`), NOT `7^0` (though `7^0` happens to be 1, `2^40` ends in `6`, NOT `2^0 = 1`!).",
        "**Non-co-prime split for divisibility:** Checking 12 using `2` and `6` fails on `18`! Always split into co-prime factors (`3` and `4` for 12; `2` and `9` for 18).",
        "**Reporting a negative remainder:** A valid remainder must satisfy `0 <= R < Divisor`. Always convert `-4 (mod 9)` to `9 - 4 = 5`.",
        "**Stopping trailing-zero division early:** For `25!`, `25/5 = 5` is NOT the final answer - divide once more (`5/5 = 1`) to get `6` zeros.",
        "**Reversing base-conversion remainders:** Read repeated-division remainders **bottom to top**, never top to bottom.",
      ],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "How many prime numbers lie between 1 and 50?",
      options: ["14", "15", "16", "17"],
      ans: "B",
      sol: "List all primes from 1 to 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47. Counting carefully gives exactly 15 primes. (1 is neither prime nor composite.)",
    },
    {
      level: "Easy",
      q: "What is the difference between the place value and the face value of the digit 7 in 47,293?",
      options: ["6993", "7007", "6930", "6997"],
      ans: "A",
      sol: "The digit 7 is in the thousands place, so its place value is 7 × 1000 = 7000. Its face value is always the digit itself, 7. Difference = 7000 - 7 = 6993.",
    },
    {
      level: "Easy",
      q: "If the 5-digit number 4x728 is divisible by 9, what is the value of the digit x?",
      options: ["4", "5", "6", "7"],
      ans: "C",
      sol: "A number is divisible by 9 if its digit sum is a multiple of 9. Sum = 4 + x + 7 + 2 + 8 = 21 + x. The next multiple of 9 after 21 is 27, so 21 + x = 27 => x = 6.",
    },
    {
      level: "Easy",
      q: "What is the unit digit of 3^25?",
      options: ["1", "3", "7", "9"],
      ans: "B",
      sol: "The unit digit of powers of 3 cycles with length 4: (3, 9, 7, 1). Divide exponent 25 by 4: 25 = 4 × 6 + 1, remainder 1. Therefore the unit digit matches 3^1 = 3.",
    },
    {
      level: "Easy",
      q: "What remainder is left when 142 is divided by 9?",
      options: ["4", "5", "6", "7"],
      ans: "D",
      sol: "The remainder modulo 9 equals the remainder of the sum of digits modulo 9. Sum = 1 + 4 + 2 = 7. Check: 9 × 15 = 135, and 142 - 135 = 7.",
    },
    {
      level: "Easy",
      q: "How many positive factors does 72 have?",
      options: ["8", "9", "10", "12"],
      ans: "D",
      sol: "Prime factorize: 72 = 8 × 9 = 2^3 × 3^2. Total positive factors = (3 + 1)(2 + 1) = 4 × 3 = 12.",
    },
    {
      level: "Easy",
      q: "Convert the binary number (110101)_2 into decimal (base 10).",
      options: ["51", "53", "55", "57"],
      ans: "B",
      sol: "Place values from left to right for 6 bits are 32, 16, 8, 4, 2, 1. Add positions with bit 1: 32 + 16 + 0 + 4 + 0 + 1 = 53.",
    },
    {
      level: "Medium",
      q: "If the 5-digit number 5y748 is completely divisible by 11, find the digit y.",
      options: ["3", "4", "5", "6"],
      ans: "C",
      sol: "Sum of digits in odd positions (from right) = 8 + 7 + 5 = 20. Sum in even positions = 4 + y. Difference = 20 - (4 + y) = 16 - y. Setting 16 - y = 11 gives y = 5.",
    },
    {
      level: "Medium",
      q: "Which of the following numbers is completely divisible by 7?",
      options: ["3452", "3454", "3456", "3458"],
      ans: "D",
      sol: "Test 3458 using rest - 2u: 345 - 2(8) = 345 - 16 = 329 -> 32 - 2(9) = 14, which is a multiple of 7! Check directly: 3458 ÷ 7 = 494. Since the options differ by 2, none of 3452, 3454, or 3456 can be divisible by 7.",
    },
    {
      level: "Medium",
      q: "What is the unit digit of (24^37) × (37^22)?",
      options: ["4", "6", "8", "2"],
      ans: "B",
      sol: "For 24^37: base ends in 4 and 37 is odd, so its unit digit is 4. For 37^22: base ends in 7 (cycle 4), 22 mod 4 = 2, so 7^2 = 49 -> unit digit 9. Product unit digit = 4 × 9 = 36 -> 6.",
    },
    {
      level: "Medium",
      q: "Find the unit digit of 7^44 + 8^20.",
      options: ["5", "6", "7", "8"],
      ans: "C",
      sol: "Both 7 and 8 have cycle length 4. Since 44 mod 4 = 0, use the 4th term for 7: 7^4 ends in 1. Since 20 mod 4 = 0, use the 4th term for 8: 8^4 ends in 6. Sum = 1 + 6 = 7.",
    },
    {
      level: "Medium",
      q: "What is the sum of all positive factors of 60?",
      options: ["156", "160", "164", "168"],
      ans: "D",
      sol: "Prime factorize: 60 = 2^2 × 3^1 × 5^1. Sum of factors = (1 + 2 + 4)(1 + 3)(1 + 5) = 7 × 4 × 6 = 168.",
    },
    {
      level: "Medium",
      q: "How many odd positive factors does 180 have?",
      options: ["6", "8", "9", "12"],
      ans: "A",
      sol: "Prime factorize: 180 = 4 × 45 = 2^2 × 3^2 × 5^1. Odd factors contain no factor of 2, so ignore 2^2. Count = (2 + 1)(1 + 1) = 3 × 2 = 6 (specifically: 1, 3, 5, 9, 15, 45).",
    },
    {
      level: "Medium",
      q: "How many trailing zeros are there at the end of 65!?",
      options: ["12", "13", "14", "15"],
      ans: "D",
      sol: "Count factors of 5 in 65!: floor(65/5) + floor(65/25) = 13 + 2 = 15. (125 > 65, so stop.)",
    },
    {
      level: "Medium",
      q: "Convert the decimal number 157 into octal (base 8).",
      options: ["233", "235", "245", "253"],
      ans: "B",
      sol: "Divide repeatedly by 8: 157 ÷ 8 = 19 R 5; 19 ÷ 8 = 2 R 3; 2 ÷ 8 = 0 R 2. Read remainders bottom to top: (235)_8. Check: 2×64 + 3×8 + 5 = 128 + 24 + 5 = 157.",
    },
    {
      level: "Hard",
      q: "What is the remainder when 2^65 is divided by 9?",
      options: ["5", "4", "2", "7"],
      ans: "A",
      sol: "Group as powers of 2^3 = 8, because 8 ≡ -1 (mod 9). Write 65 = 3 × 21 + 2, so 2^65 = (2^3)^21 × 2^2 = 8^21 × 4 ≡ (-1)^21 × 4 = -4 (mod 9). Convert to positive remainder: 9 - 4 = 5.",
    },
    {
      level: "Hard",
      q: "Find the remainder when (19^41 + 21^41) is divided by 20.",
      options: ["0", "1", "2", "19"],
      ans: "A",
      sol: "Modulo 20: 19 ≡ -1 and 21 ≡ +1. Thus 19^41 + 21^41 ≡ (-1)^41 + (1)^41 = -1 + 1 = 0 (mod 20). (Also, a^n + b^n is always divisible by a + b = 40 when n is odd, hence by 20.)",
    },
    {
      level: "Hard",
      q: "What is the highest power of 6 that completely divides 25!?",
      options: ["8", "9", "10", "12"],
      ans: "C",
      sol: "Factor 6 = 2 × 3. Count both primes in 25!: v_2(25!) = 12 + 6 + 3 + 1 = 22; v_3(25!) = floor(25/3) + floor(25/9) = 8 + 2 = 10. Each 6 needs one 2 and one 3, so limiting count = min(22, 10) = 10.",
    },
    {
      level: "Hard",
      q: "How many even positive factors does 240 have?",
      options: ["10", "12", "15", "16"],
      ans: "D",
      sol: "Prime factorize: 240 = 16 × 15 = 2^4 × 3^1 × 5^1. Total factors = (4+1)(1+1)(1+1) = 5 × 2 × 2 = 20. Odd factors = (1+1)(1+1) = 4. Even factors = 20 - 4 = 16.",
    },
    {
      level: "Hard",
      q: "A number when divided by 84 leaves a remainder of 53. What remainder does it leave when divided by 12?",
      options: ["3", "5", "7", "9"],
      ans: "B",
      sol: "Write N = 84q + 53. Since 12 divides 84 evenly (84 = 12 × 7), the term 84q leaves remainder 0. Only divide 53 by 12: 53 = 12 × 4 + 5, so remainder is 5.",
    },
    {
      level: "Hard",
      q: "What is the sum of the first 40 positive odd natural numbers?",
      options: ["1520", "1560", "1600", "1640"],
      ans: "C",
      sol: "The sum of the first n positive odd natural numbers (1 + 3 + 5 + ... up to the n-th odd number 2n - 1) is always n^2. For n = 40: 40^2 = 1600.",
    },
    {
      level: "Hard",
      q: "Convert the hexadecimal number (2F)_16 into binary (base 2).",
      options: ["101111", "101101", "101110", "110111"],
      ans: "A",
      sol: "Map each hex digit to a 4-bit binary chunk: 2 -> 0010, and F (= 15 = 8+4+2+1) -> 1111. Combining gives 00101111, or 101111 without leading zeros. Check: 32 + 8 + 4 + 2 + 1 = 47 = 2×16 + 15.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Concept", "Core Formula / Rule", "Instant Check / Watch-Out"],
      rows: [
        ["Primes", "Check prime divisors p <= sqrt(n)", "1 is neither prime nor composite; 25 primes in 1..100."],
        ["Divisibility (7, 13, 17, 19)", "7: rest - 2u | 13: rest + 4u | 17: rest - 5u | 19: rest + 2u", "For composite divisors, ALWAYS split into co-prime factors."],
        ["Unit Digit Cyclicity", "0,1,5,6 -> cycle 1 | 4,9 -> cycle 2 | 2,3,7,8 -> cycle 4", "When E mod 4 = 0, use power 4 (never power 0)."],
        ["Negative Remainder", "If remainder = -r mod d, positive remainder = d - r", "If d divides D, rem(N mod d) = rem(R mod d)."],
        ["Factors of p^a q^b r^c", "Total=(a+1)(b+1)(c+1) | Odd=(b+1)(c+1) | Even=a(b+1)(c+1)", "Only perfect squares have an odd total number of factors."],
        ["Trailing Zeros in n!", "floor(n/5) + floor(n/25) + floor(n/125) + ...", "For composite b in n!, take min over prime factors of b."],
        ["Base Conversions", "Decimal->b: divide & read bottom-up | 2<->8: 3 bits | 2<->16: 4 bits", "Hex digits: A=10, B=11, C=12, D=13, E=14, F=15."],
      ],
      colWidths: [22, 42, 36],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "Pre-Test Checklist",
      items: [
        "Factor into **primes** first before counting factors, sums, or highest powers in `n!`.",
        "Borrow `10` when subtracting unit digits gives a negative result (`3 - 9 -> 13 - 9 = 4`).",
        "Always check whether a final remainder sits cleanly in `0 <= R < Divisor`.",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// MODULE 02: QA_02_HCF_and_LCM.pdf (20 MCQs)
// ---------------------------------------------------------------------------

const QA_02 = {
  filename: "QA_02_HCF_and_LCM.pdf",
  moduleTag: "MODULE 02",
  folderLabel: "2. HCF & LCM",
  title: "HCF and LCM",
  subtitle: "Learn prime factorization, Euclid's method, fraction HCF/LCM, remainder traps, bells, and co-prime pairs.",
  keyOutcomes: [
    "Compute HCF and LCM reliably using prime factorization and Euclid's repeated division algorithm.",
    "Apply HCF(a, b) × LCM(a, b) = a × b correctly (and remember it applies strictly to two numbers).",
    "Find HCF and LCM of fractions and decimals after reducing every fraction to lowest terms.",
    "Solve all four classic remainder word-problem templates without confusing +r and -d.",
    "Tackle synchronization problems (bells, lights, runners) and count valid co-prime integer pairs.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Splitting things equally uses HCF (smaller or equal); meeting together again uses LCM (larger or equal).",
      fullWidth: true,
    },
    {
      type: "text",
      text: "A **factor** divides a number evenly (`4` is a factor of `12`), while a **multiple** is a result of multiplying the number (`24` is a multiple of `12`). **HCF** (Highest Common Factor, also called GCD) is the **largest** number that divides all given numbers evenly. **LCM** (Least Common Multiple) is the **smallest positive** number divisible by all given numbers.",
    },
    {
      type: "bullets",
      items: [
        "**Size rule:** `HCF <= smallest given number` and `LCM >= largest given number`.",
        "**Golden link:** `HCF` **always divides** `LCM` with zero remainder. If a problem claims `HCF = 12` and `LCM = 100`, no such numbers exist!",
        "**Co-prime shortcut:** Two numbers are co-prime when `HCF = 1`; then `LCM(a, b) = a × b`.",
        "**Ratio representation:** If `HCF(a, b) = H`, write `a = Hx` and `b = Hy`, where **`HCF(x, y) = 1`** (strictly co-prime!). Then `LCM = Hxy`.",
      ],
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 70,
      title: "Decision Flow: Picking HCF vs LCM in Any Word Problem",
      note: "Always convert mixed units (hours/minutes/seconds or m/cm) to the SAME smallest unit BEFORE finding HCF or LCM.",
      steps: [
        { tag: "STEP 1", title: "Scan Keywords", sub: "max/cut -> HCF | next/least -> LCM" },
        { tag: "STEP 2", title: "Check Answer Size", sub: "HCF <= min | LCM >= max", highlight: true },
        { tag: "STEP 3", title: "Match Template", sub: "Plain, Fractions, Remainder, Sync" },
        { tag: "STEP 4", title: "Sanity Verify", sub: "HCF divides LCM & test remainder" },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Property", "HCF (GCD)", "LCM"],
      rows: [
        ["Plain English Meaning", "Largest common divisor (cuts items equally)", "Smallest common multiple (events align together)"],
        ["Prime Factorization Rule", "Common primes with **lowest** exponent", "ALL primes present with **highest** exponent"],
        ["Position Relative to Inputs", "Always <= smallest input", "Always >= largest input"],
        ["Word-Problem Clues", "greatest length, maximum tile size, largest divisor", "least number, bells toll together, next meeting time"],
        ["For Co-Prime Numbers (a, b)", "1", "a × b"],
      ],
      colWidths: [24, 38, 38],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Memorize the structure behind each formula so you never add when you should subtract.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Product Rule (TWO Numbers Only!)",
          formula: "HCF(a, b) × LCM(a, b) = a × b",
          why: "Prime powers add up: min(e1, e2) + max(e1, e2) = e1 + e2. Does NOT hold generally for 3+ numbers!",
        },
        {
          name: "HCF & LCM of Fractions (Reduce First!)",
          formula: "HCF(a/b, c/d) = HCF(a, c) / LCM(b, d)   |   LCM(a/b, c/d) = LCM(a, c) / HCF(b, d)",
          why: "The output type requested always sits in the numerator; the opposite type sits in the denominator.",
        },
        {
          name: "Euclid's Repeated Division",
          formula: "HCF(a, b) = HCF(b, a mod b)   until remainder reaches 0",
          why: "Any common divisor of a and b also divides (a - qb). Ideal for big numbers with hard prime factors.",
        },
        {
          name: "Co-Prime Pair Equations",
          formula: "Sum = H(x + y)  |  Product = H^2 × x × y  |  LCM = H × x × y   with HCF(x, y) = 1",
          why: "Solving for (x, y) requires rejecting any pair sharing a factor > 1 (otherwise HCF becomes larger than H!).",
        },
        {
          name: "LCM Remainder Rules",
          formula: "Same rem r: k×LCM + r   |   Diff rems with common gap d = (div - rem): k×LCM - d",
          why: "For same rem, add r to the multiple. For common gap d, notice N + d is divisible by every divisor, so N = k×LCM - d.",
        },
        {
          name: "HCF Remainder Rules",
          formula: "Known rems (r1, r2, r3): HCF(a-r1, b-r2, c-r3)   |   Same unknown rem: HCF(|a-b|, |b-c|, |c-a|)",
          why: "If a, b, c leave the same remainder r when divided by H, subtracting any two cancels r completely!",
        },
        {
          name: "Bell / Light Synchronization Count",
          formula: "Meetings in time T (including start at t = 0) = floor(T / LCM) + 1",
          why: "Add +1 only when the question includes the initial simultaneous ring at t = 0.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Six core exam patterns and the exact steps to solve each one cleanly.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A & B: Prime Factorization vs Euclid's Algorithm",
      red: true,
    },
    {
      type: "text",
      text: "Use **prime factorization** for small/medium numbers (like `24, 36, 60`). Take **minimum** powers of **common** primes for HCF and **maximum** powers of **all** primes for LCM. Use **Euclid's method** when two numbers look unfamiliar (like `527` and `629`): repeatedly divide the larger by the smaller until remainder `0`; the last non-zero divisor is the HCF!",
    },
    {
      type: "heading",
      text: "Type C: Fractions & Decimals",
      red: true,
    },
    {
      type: "text",
      text: "**Always reduce every fraction to lowest terms FIRST** (e.g., rewrite `6/9` as `2/3`), otherwise unreduced numerators/denominators inflate the answer! For **decimals**, pad trailing zeros until all numbers share the same decimal places (e.g., `0.36` and `1.20` -> `36` and `120`), find HCF/LCM of the integers (`HCF = 12`), and shift the decimal back (`0.12`).",
    },
    {
      type: "heading",
      text: "Type D: The 4 Remainder Word-Problem Templates",
      red: true,
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.05,
      headers: ["Question Phrasing", "Use", "Exact Formula", "Mental Check"],
      rows: [
        ["Least number divided by a, b, c leaving same rem r", "LCM", "k × LCM(a, b, c) + r", "Plug answer back: div by a -> rem r."],
        ["Least number divided by a, b, c leaving rems r1, r2, r3 (a-r1 = b-r2 = c-r3 = d)", "LCM", "k × LCM(a, b, c) - d", "Check k=1 gives a positive number."],
        ["Greatest divisor of a, b, c leaving rems r1, r2, r3", "HCF", "HCF(a - r1, b - r2, c - r3)", "Answer MUST exceed max(r1, r2, r3)."],
        ["Greatest divisor of a, b, c leaving SAME (unknown) rem", "HCF", "HCF(|a - b|, |b - c|, |c - a|)", "Subtracting cancels the unknown rem r."],
      ],
      colWidths: [34, 8, 30, 28],
    },
    {
      type: "heading",
      text: "Type E & F: Synchronization & Counting Co-Prime Pairs",
      red: true,
    },
    {
      type: "text",
      text: "For bells, traffic lights, or circular-track runners starting together at `t = 0`, they next align at `LCM(intervals)`. For **co-prime pairs** given `HCF = H` and `Sum = S` (or `Product = P`), divide `S/H = x + y` (or `P/H^2 = x × y`) and list integer pairs with **`HCF(x, y) = 1`**. Unless the question says 'ordered pairs', treat `(1, 7)` and `(7, 1)` as **one** unordered pair.",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples covering every template from Easy to Hard.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Prime Factorization of Three Numbers",
          level: "Easy",
          q: "Find the HCF and LCM of `24`, `36`, and `60`, and verify that HCF divides LCM.",
          steps: [
            "`24 = 2^3 × 3^1`, `36 = 2^2 × 3^2`, `60 = 2^2 × 3^1 × 5^1`.",
            "HCF (common primes, min power): `2^2 × 3^1 = 4 × 3 = 12`.",
            "LCM (all primes, max power): `2^3 × 3^2 × 5^1 = 8 × 9 × 5 = 360`.",
            "Check: `360 ÷ 12 = 30` (exact integer!).",
          ],
          ans: "HCF = 12, LCM = 360",
        },
        {
          title: "Euclid's Division Algorithm",
          level: "Easy",
          q: "Find the HCF of `391` and `437` using Euclid's method.",
          steps: [
            "`437 = 1 × 391 + 46`.",
            "`391 = 8 × 46 + 23` (since `8 × 46 = 368`).",
            "`46 = 2 × 23 + 0` (remainder hits `0`!).",
            "The last non-zero divisor is `23`.",
          ],
          ans: "23",
        },
        {
          title: "HCF and LCM of Fractions",
          level: "Medium",
          q: "Find both the HCF and LCM of `2/3`, `4/9`, and `8/15`.",
          steps: [
            "Confirm all three fractions are already in lowest terms (yes!).",
            "HCF = `HCF(2, 4, 8) / LCM(3, 9, 15) = 2 / 45`.",
            "LCM = `LCM(2, 4, 8) / HCF(3, 9, 15) = 8 / 3`.",
            "Sanity check: `2/45` is smaller than `2/3`; `8/3` is larger than `2/3`.",
          ],
          ans: "HCF = 2/45, LCM = 8/3",
        },
        {
          title: "Same Remainder vs Different Remainders",
          level: "Medium",
          q: "Find the least positive number divided by `12, 15, 18` that leaves: (a) remainder `3` in each case; (b) remainders `7, 10, 13` respectively.",
          steps: [
            "`LCM(12, 15, 18)`: `12 = 2^2×3`, `15 = 3×5`, `18 = 2×3^2` -> `LCM = 2^2 × 3^2 × 5 = 180`.",
            "(a) Same remainder `3`: `180 + 3 = 183`.",
            "(b) Check common gap: `12 - 7 = 5`, `15 - 10 = 5`, `18 - 13 = 5` (constant gap `d = 5`!).",
            "Subtract gap `d`: `180 - 5 = 175`. Check: `175 mod 12 = 7`, `175 mod 15 = 10`, `175 mod 18 = 13`.",
          ],
          ans: "(a) 183, (b) 175",
        },
        {
          title: "Five Bells Tolling Together",
          level: "Hard",
          q: "Five bells toll at intervals of `4, 6, 8, 12,` and `15` seconds. Starting together at `t = 0`, how many times do they toll together in `30` minutes (including `t = 0`)?",
          steps: [
            "Find `LCM(4, 6, 8, 12, 15)`: `2^3 × 3 × 5 = 120` seconds.",
            "Convert `120` seconds to minutes: `120 / 60 = 2` minutes.",
            "In `30` minutes, intervals = `30 / 2 = 15`.",
            "Include the initial toll at `t = 0`: `15 + 1 = 16` times.",
          ],
          ans: "16 times",
        },
        {
          title: "Counting Valid Co-Prime Pairs",
          level: "Hard",
          q: "The sum of two positive integers is `216` and their HCF is `27`. How many unordered pairs of such numbers exist?",
          steps: [
            "Write numbers as `27x` and `27y` with `HCF(x, y) = 1`.",
            "`27(x + y) = 216` => `x + y = 216 / 27 = 8`.",
            "List unordered positive pairs summing to 8: `(1, 7), (2, 6), (3, 5), (4, 4)`.",
            "Keep only co-prime pairs: `(1, 7)` [OK], `(2, 6)` [X, gcd=2], `(3, 5)` [OK], `(4, 4)` [X, gcd=4].",
            "Pairs are `(27, 189)` and `(81, 135)` -> **2** unordered pairs.",
          ],
          ans: "2 pairs",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Instant elimination tricks and traps to dodge under time pressure.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: true,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Difference trick for HCF:** The HCF of any set of numbers **must divide the difference** between any two of them. For `48` and `56`, diff = `8`, and `8` divides both -> HCF = `8` immediately!",
        "**Greatest k-digit multiple:** Subtract `(Limit mod LCM)` from `Limit`. For largest 4-digit multiple of `540`: `9999 mod 540 = 279` -> `9999 - 279 = 9720`.",
        "**LCM elimination test:** In MCQs asking for `k×LCM + r`, subtract `r` from each option and test divisibility by the easiest divisors (`9`, `5`, `4`, `11`).",
        "**Always verify ratio answers:** If ratio is `a : b` (reduced) and `HCF = H`, then `LCM = H × a × b` in one line!",
      ],
    },
    {
      type: "callout",
      fullWidth: true,
      redBorder: true,
      title: "Common Mistakes to Avoid",
      items: [
        "**Extending product rule to 3 numbers:** `HCF × LCM != a × b × c`! Counterexample: `2, 4, 6` -> `HCF = 2`, `LCM = 12`, `2 × 12 = 24`, NOT `48`.",
        "**Skipping fraction reduction:** Always reduce `6/9 -> 2/3` before applying fraction HCF/LCM formulas.",
        "**Mixing up `+ r` and `- d`:** Adding `d` instead of subtracting `d` gives wrong remainders; always plug your final number back into one divisor to check!",
        "**Off-by-one bell count:** Re-read carefully whether the question counts the ring at `t = 0` (`+1`) or only future rings after start.",
        "**Counting non-co-prime pairs:** In `x + y = 8`, `(2, 6)` gives numbers `54` and `162` whose HCF is `54`, NOT `27`!",
      ],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Find the HCF of 48, 72, and 120.",
      options: ["12", "18", "24", "36"],
      ans: "C",
      sol: "Prime factorize: 48 = 2^4 × 3, 72 = 2^3 × 3^2, 120 = 2^3 × 3 × 5. Common primes with lowest powers: 2^3 × 3^1 = 8 × 3 = 24.",
    },
    {
      level: "Easy",
      q: "Find the LCM of 12, 18, and 24.",
      options: ["36", "48", "60", "72"],
      ans: "D",
      sol: "Prime factorize: 12 = 2^2 × 3, 18 = 2 × 3^2, 24 = 2^3 × 3. All primes with highest powers: 2^3 × 3^2 = 8 × 9 = 72.",
    },
    {
      level: "Easy",
      q: "The HCF and LCM of two numbers are 14 and 280 respectively. If one number is 56, find the other number.",
      options: ["60", "70", "84", "98"],
      ans: "B",
      sol: "Use the two-number product rule: a × b = HCF × LCM => 56 × b = 14 × 280 => b = (14 × 280) / 56 = 280 / 4 = 70.",
    },
    {
      level: "Easy",
      q: "If two numbers are in the ratio 3 : 5 and their HCF is 12, what is their LCM?",
      options: ["60", "120", "150", "180"],
      ans: "D",
      sol: "The numbers are 3 × 12 = 36 and 5 × 12 = 60. Since 3 and 5 are co-prime, LCM = HCF × 3 × 5 = 12 × 15 = 180.",
    },
    {
      level: "Easy",
      q: "Which of the following pairs of numbers is co-prime?",
      options: ["(14, 25)", "(15, 21)", "(18, 24)", "(26, 39)"],
      ans: "A",
      sol: "Co-prime pairs have HCF = 1. Check: HCF(14, 25) = 1 (14 = 2×7, 25 = 5^2). Others share factors: HCF(15, 21) = 3, HCF(18, 24) = 6, HCF(26, 39) = 13.",
    },
    {
      level: "Easy",
      q: "What is the HCF of 0.36 and 1.2?",
      options: ["0.06", "0.12", "0.24", "0.36"],
      ans: "B",
      sol: "Equalize decimal places: 0.36 and 1.20. Treat as integers 36 and 120: 36 = 2^2 × 3^2, 120 = 2^3 × 3 × 5, so HCF(36, 120) = 12. Put back two decimal places: 0.12.",
    },
    {
      level: "Medium",
      q: "Find the HCF of 527 and 629 using Euclid's division algorithm.",
      options: ["13", "17", "19", "23"],
      ans: "B",
      sol: "629 = 1 × 527 + 102; 527 = 5 × 102 + 17 (since 5×102 = 510); 102 = 6 × 17 + 0. Last non-zero divisor is 17.",
    },
    {
      level: "Medium",
      q: "Find the LCM of 3/4, 5/6, and 7/8.",
      options: ["105/2", "105/4", "35/2", "210/3"],
      ans: "A",
      sol: "All three fractions are already in lowest terms. LCM = LCM(3, 5, 7) / HCF(4, 6, 8) = 105 / 2.",
    },
    {
      level: "Medium",
      q: "Find the HCF of 4/9, 10/21, and 16/15.",
      options: ["1/315", "2/105", "4/315", "2/315"],
      ans: "D",
      sol: "All three fractions are already reduced. HCF = HCF(4, 10, 16) / LCM(9, 21, 15). Numerator: HCF(4, 10, 16) = 2. Denominator: 9=3^2, 21=3×7, 15=3×5 -> LCM = 9×5×7 = 315. Answer = 2/315.",
    },
    {
      level: "Medium",
      q: "Find the least positive number which when divided by 8, 12, and 16 leaves a remainder of 5 in each case.",
      options: ["43", "48", "53", "59"],
      ans: "C",
      sol: "LCM(8, 12, 16) = 48 (since 8=2^3, 12=2^2×3, 16=2^4 -> 2^4×3 = 48). Add the common remainder: 48 + 5 = 53.",
    },
    {
      level: "Medium",
      q: "Find the least positive number which when divided by 15, 20, and 25 leaves remainders 11, 16, and 21 respectively.",
      options: ["296", "300", "304", "286"],
      ans: "A",
      sol: "Check constant gap: 15 - 11 = 4, 20 - 16 = 4, 25 - 21 = 4 (d = 4). LCM(15, 20, 25) = 2^2 × 3 × 5^2 = 300. Answer = 300 - 4 = 296.",
    },
    {
      level: "Medium",
      q: "Find the greatest number that divides 134, 159, and 184 leaving a remainder of 9 in each case.",
      options: ["15", "20", "25", "30"],
      ans: "C",
      sol: "Subtract the remainder 9 from each number: 125, 150, 175. Now find HCF(125, 150, 175) = HCF(5^3, 2×3×5^2, 5^2×7) = 5^2 = 25.",
    },
    {
      level: "Medium",
      q: "Three traffic lights change every 24, 36, and 48 seconds. If they change together at 8:00:00 AM, when will they next change together?",
      options: ["8:01:24 AM", "8:01:48 AM", "8:02:12 AM", "8:02:24 AM"],
      ans: "D",
      sol: "LCM(24, 36, 48): 24=2^3×3, 36=2^2×3^2, 48=2^4×3 -> LCM = 2^4 × 3^2 = 144 seconds. Convert: 144 s = 2 min 24 s. Next simultaneous change: 8:02:24 AM.",
    },
    {
      level: "Medium",
      q: "The LCM of two numbers is 120 and their HCF is 10. Which of the following CAN be the sum of the two numbers?",
      options: ["70", "80", "90", "110"],
      ans: "A",
      sol: "Write numbers as 10x and 10y with HCF(x, y) = 1. Then 10xy = 120 => xy = 12. Co-prime factor pairs of 12 are (1, 12) giving sum 10(13) = 130, and (3, 4) giving sum 10(7) = 70. (Note (2, 6) gives sum 80, but gcd(2, 6) = 2 != 1!)",
    },
    {
      level: "Hard",
      q: "Find the greatest number that divides 62, 132, and 237 leaving the same remainder in each case.",
      options: ["25", "30", "35", "45"],
      ans: "C",
      sol: "For the same unknown remainder, take HCF of pairwise differences: |132 - 62| = 70, |237 - 132| = 105, |237 - 62| = 175. HCF(70, 105, 175) = 35. (Check: 62, 132, 237 all leave remainder 27 when divided by 35!)",
    },
    {
      level: "Hard",
      q: "Find the greatest 4-digit number that is completely divisible by 12, 15, 18, and 27.",
      options: ["9620", "9720", "9840", "9900"],
      ans: "B",
      sol: "LCM(12, 15, 18, 27) = 2^2 × 3^3 × 5 = 540. Divide largest 4-digit number 9999 by 540: 540 × 18 = 9720, remainder = 279. Answer = 9999 - 279 = 9720.",
    },
    {
      level: "Hard",
      q: "Find the least positive multiple of 13 that leaves a remainder of 4 when divided by 6, 8, and 12.",
      options: ["52", "76", "100", "124"],
      ans: "A",
      sol: "LCM(6, 8, 12) = 24, so the number has the form 24k + 4. Test small non-negative integers k for divisibility by 13: k = 0 -> 4 (no); k = 1 -> 28 (no); k = 2 -> 52 = 13 × 4 (yes!). Check: 52 mod 6 = 4, 52 mod 8 = 4, 52 mod 12 = 4.",
    },
    {
      level: "Hard",
      q: "Four bells ring at intervals of 6, 8, 12, and 18 seconds. Starting together at t = 0, how many times do they ring together in 12 minutes (including t = 0)?",
      options: ["8", "9", "10", "11"],
      ans: "D",
      sol: "LCM(6, 8, 12, 18) = 2^3 × 3^2 = 72 seconds. Convert 12 minutes to seconds: 12 × 60 = 720 seconds. Number of intervals = 720 / 72 = 10. Including t = 0 gives 10 + 1 = 11 times.",
    },
    {
      level: "Hard",
      q: "How many unordered pairs of positive integers have HCF = 15 and product = 2700?",
      options: ["1", "2", "3", "4"],
      ans: "B",
      sol: "Write numbers as 15x and 15y with HCF(x, y) = 1. Then 225xy = 2700 => xy = 12. Unordered pairs multiplying to 12: (1, 12), (2, 6), (3, 4). Reject (2, 6) since gcd = 2. Valid pairs: (1, 12) -> (15, 180) and (3, 4) -> (45, 60). Total = 2 pairs.",
    },
    {
      level: "Hard",
      q: "Three runners complete one lap of a circular track in 18, 24, and 30 minutes respectively. If they start together from the same point moving in the same direction, how many hours later will they first meet again at the starting point?",
      options: ["4 hours", "5 hours", "6 hours", "8 hours"],
      ans: "C",
      sol: "They return together at the starting point after LCM(18, 24, 30) minutes. 18=2×3^2, 24=2^3×3, 30=2×3×5 -> LCM = 2^3 × 3^2 × 5 = 360 minutes. Convert to hours: 360 / 60 = 6 hours.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Template", "Exact Rule", "Key Check"],
      rows: [
        ["Product Rule (2 nums)", "a × b = HCF × LCM", "Never apply directly to 3+ numbers."],
        ["Fractions (reduce first!)", "HCF = HCF(N)/LCM(D)  |  LCM = LCM(N)/HCF(D)", "Requested type always goes on top."],
        ["Same rem r (LCM)", "k × LCM(a, b, c) + r", "Remainder r < smallest divisor."],
        ["Common diff d (LCM)", "k × LCM(a, b, c) - d  where d = a-r1 = b-r2", "Verify by dividing back."],
        ["Known / Same rem (HCF)", "HCF(a-r1, b-r2, c-r3)  |  HCF(|a-b|, |b-c|, |c-a|)", "Difference cancels unknown rem."],
        ["Co-prime pairs", "a = Hx, b = Hy with HCF(x, y) = 1", "Drop pairs with gcd(x, y) > 1."],
        ["Bells / Synchronization", "floor(T / LCM) + 1 (if t = 0 counts)", "Convert all units to seconds or minutes first."],
      ],
      colWidths: [25, 42, 33],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "Pre-Test Checklist",
      items: [
        "Always check **HCF divides LCM** to catch impossible pairs or arithmetic slips immediately.",
        "Convert **mixed time/length units** before computing LCM/HCF.",
        "For **unordered co-prime pairs**, do not double-count `(x, y)` and `(y, x)`.",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// MODULE 03: QA_03_Simplification_and_Approximation.pdf (20 MCQs)
// ---------------------------------------------------------------------------

const QA_03 = {
  filename: "QA_03_Simplification_and_Approximation.pdf",
  moduleTag: "MODULE 03",
  folderLabel: "3. Simplification",
  title: "Simplification and Approximation",
  subtitle: "Speed up calculations with VBODMAS, squaring/cubing tricks, root estimation, digital sums, and smart rounding.",
  keyOutcomes: [
    "Evaluate nested expressions in strict VBODMAS order, including vinculum bars and 'of'.",
    "Compute squares ending in 5 and near 50 or 100 mentally without long multiplication.",
    "Extract exact cube roots via last-digit mapping and estimate square roots accurately.",
    "Use digital sum (mod 9) to verify exact calculations and recognize when it cannot eliminate traps.",
    "Apply algebraic identity shortcuts and compensating rounding for fast placement-test approximations.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Wrong operation order turns easy marks into traps; clean mental shortcuts cut solving time in half.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "In Simplification, you compute the **exact** value of an expression using strict priority rules (**VBODMAS**). In Approximation, you safely **round** messy decimals (`49.98%`, `19.95`) to clean integers to hit the closest option fast without calculating 5 digits by hand.",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 70,
      title: "VBODMAS Strict Evaluation Priority",
      note: "D and M share equal priority (evaluate LEFT to RIGHT); A and S also share equal priority (evaluate LEFT to RIGHT). 'Of' is evaluated BEFORE ÷ and ×!",
      steps: [
        { tag: "1", title: "V - Vinculum", sub: "Bar over expr: bar(a - b)", highlight: true },
        { tag: "2", title: "B - Brackets", sub: "Inside out: ( ) -> { } -> [ ]" },
        { tag: "3", title: "O - Of / Order", sub: "Powers, roots & 'of' mult", highlight: true },
        { tag: "4", title: "D & M", sub: "Divide / Multiply (L -> R)" },
        { tag: "5", title: "A & S", sub: "Add / Subtract (L -> R)" },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Letter", "Name", "Symbols / Meaning", "Mini Example", "Tie-Break Rule"],
      rows: [
        ["V", "Vinculum (Bar)", "Horizontal bar grouping terms; ignores minus sign outside it", "8 - bar(5 - 2) = 8 - 3 = 5", "Always evaluate FIRST."],
        ["B", "Brackets", "Round ( ), then Curly { }, then Square [ ]", "[10 - {6 - (4 - 1)}] = 7", "Strict innermost to outermost."],
        ["O", "Of / Order", "Powers (x^2), roots (sqrt), and 'of' (tight multiplication)", "12 ÷ 3 of 2 = 12 ÷ 6 = 2", "'of' beats plain ÷ and ×!"],
        ["D, M", "Division & Mult.", "÷ and × have EQUAL priority", "18 ÷ 3 × 2 = 6 × 2 = 12", "Strictly LEFT to RIGHT."],
        ["A, S", "Addition & Sub.", "+ and - have EQUAL priority", "10 - 4 + 3 = 6 + 3 = 9", "Strictly LEFT to RIGHT."],
      ],
      colWidths: [9, 17, 34, 22, 18],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Algebraic identities, mental squaring tricks, root anchors, and the casting-out-nines check.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "High-Speed Algebraic Identities",
          formula: "a^2 - b^2 = (a-b)(a+b)  |  (a+b)^2 + (a-b)^2 = 2(a^2+b^2)  |  (a+b)^2 - (a-b)^2 = 4ab",
          why: "Turns messy 3-digit squares into trivial cancellations yielding 2, 4, (a+b), or (a-b).",
        },
        {
          name: "Sum & Difference of Cubes",
          formula: "(a^3 + b^3)/(a^2 - ab + b^2) = a + b   |   (a^3 - b^3)/(a^2 + ab + b^2) = a - b",
          why: "Whenever the denominator has opposite middle sign and matches a^2, ab, b^2, cancel immediately!",
        },
        {
          name: "Squaring Numbers Ending in 5",
          formula: "(10n + 5)^2 = 100 × n(n + 1) + 25",
          why: "For 85^2, take n = 8: 8 × 9 = 72, append 25 -> 7225! Works identically for 3.5, 6.5, 11.5.",
        },
        {
          name: "Base-100 & Base-50 Squaring",
          formula: "(100 + d)^2 = 100(100 + 2d) + d^2   |   (50 + d)^2 = 100(25 + d) + d^2",
          why: "Always pad d^2 to EXACTLY 2 digits (e.g., 97^2: d = -3 -> 94 and 09 -> 9409!).",
        },
        {
          name: "Linear Square-Root Estimation",
          formula: "sqrt(S + d) ~= sqrt(S) + d / (2 × sqrt(S))   (S = nearest perfect square)",
          why: "Gives 2-decimal accuracy instantly for non-perfect squares like sqrt(52) ~= 7 + 3/14 ~= 7.21.",
        },
        {
          name: "Digital Sum (Casting Out Nines)",
          formula: "DS(a op b) = DS(DS(a) op DS(b))   for +, -, × (never blindly for rounding!)",
          why: "Add digits repeatedly until 1-9 (treat 9 as 0 during addition). Fast filter for exact MCQs.",
        },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 6.95,
      headers: ["n", "n^2", "n^3", "n", "n^2", "n^3", "Cube-Root Last Digit", "Perfect-Square Ending Rule"],
      rows: [
        ["1", "1", "1", "9", "81", "729", "1 -> 1 | 4 -> 4", "Squares ONLY end in:"],
        ["2", "4", "8", "10", "100", "1000", "5 -> 5 | 6 -> 6", "0, 1, 4, 5, 6, or 9."],
        ["3", "9", "27", "11", "121", "1331", "9 -> 9 | 0 -> 0", "NEVER end in: 2, 3, 7, 8!"],
        ["4", "16", "64", "12", "144", "1728", "Flip pairs:", "Also 2^2=4, 15^2=225,"],
        ["5", "25", "125", "13", "169", "2197", "2 <-> 8", "16^2=256, 20^2=400,"],
        ["6", "36", "216", "14", "196", "2744", "3 <-> 7", "24^2=576, 25^2=625,"],
        ["7", "49", "343", "15", "225", "3375", "(sum = 10!)", "29^2=841, 30^2=900."],
        ["8", "64", "512", "16", "256", "4096", "Check 3-digit head!", "Keep 1..30 squares ready."],
      ],
      colWidths: [6, 8, 9, 6, 8, 10, 26, 27],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "How to pick the fastest mental tool for every simplification & approximation question.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Exact Cube Roots & Square Roots by Splitting",
      red: true,
    },
    {
      type: "text",
      text: "**Exact Cube Root:** Split off the **last 3 digits**. Its unit digit uniquely names the answer's unit digit (`2<->8`, `3<->7`, all others stay the same!). Then find the largest `k` whose `k^3 <= remaining prefix`. Example: `19,683` -> prefix `19` (`2^3=8 <= 19 < 27`) -> `2`; last digit `3` -> `7`. Answer: `27`!",
    },
    {
      type: "text",
      text: "**Exact Square Root:** Split off the **last 2 digits**. Its unit digit gives 2 candidates (e.g., `1 -> 1 or 9`, `4 -> 2 or 8`). Find `k` with `k^2 <= prefix`. Compare `prefix` to `k(k + 1)`: if `prefix < k(k+1)` pick the **smaller** candidate; if `>=` pick the **larger** candidate! Example: `46,24` -> `k = 6` (`6^2=36 <= 46 < 49`), `6×7 = 42 < 46` -> pick larger of `{2, 8}` = `8` -> `68`!",
    },
    {
      type: "heading",
      text: "Type B: Digital Sum (Mod 9) - Speed & Limits",
      red: true,
    },
    {
      type: "text",
      text: "To test `123 × 456 = 56088`: `DS(123) = 6`, `DS(456) = 6`, `6 × 6 = 36 -> DS = 9`; `DS(56088) = 27 -> 9` (match!). **When Digital Sum fails:** (1) Approximations (rounding breaks mod-9!); (2) Two options differing by a multiple of 9 or rearranged digits. Always combine **Unit Digit + Digital Sum** for airtight elimination!",
    },
    {
      type: "heading",
      text: "Type C: Smart Rounding in Approximation Questions",
      red: true,
    },
    {
      type: "bullets",
      items: [
        "**Compensating multiply (`a × b`):** If you round `a` slightly **up**, round `b` slightly **down** so errors cancel out (e.g., `19.92 × 25.12 ~= 20 × 25 = 500`).",
        "**Matching divide (`a ÷ b`):** Round both numerator and denominator in the **same** direction.",
        "**Percentages:** Swap `a% of b` with `b% of a` whenever `b` is cleaner (`24% of 250 = 250% of 24 = 60`!).",
        "**Watch option spacing:** If options are far apart (`260, 300, 340, 380`), round to integers; if close (`301, 306, 311`), keep one decimal on key terms.",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples covering VBODMAS, tricks, roots, identities, and approximations.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Nested Brackets with a Vinculum Bar",
          level: "Easy",
          q: "Evaluate: `48 - [24 - {16 - (10 - bar(6 - 2))}]`",
          steps: [
            "Vinculum first: `bar(6 - 2) = 4` (ignore the minus sign in front!).",
            "Round bracket: `10 - 4 = 6`.",
            "Curly bracket: `16 - 6 = 10`.",
            "Square bracket: `24 - 10 = 14`.",
            "Final subtraction: `48 - 14 = 34`.",
          ],
          ans: "34",
        },
        {
          title: "'Of' vs Plain Multiplication Trap",
          level: "Easy",
          q: "Compare (a) `36 ÷ 6 of 2 + 4 × 3` and (b) `36 ÷ 6 × 2 + 4 × 3`.",
          steps: [
            "(a) `'of'` binds tighter than `÷`: `6 of 2 = 12`. Then `36 ÷ 12 + 4 × 3 = 3 + 12 = 15`.",
            "(b) `÷` and `×` share priority, go left-to-right: `(36 ÷ 6) × 2 + 4 × 3 = 6 × 2 + 12 = 12 + 12 = 24`.",
            "Notice how `'of'` changed the result completely (`15` vs `24`).",
          ],
          ans: "(a) 15, (b) 24",
        },
        {
          title: "Base-100 & Ending-in-5 Squaring",
          level: "Medium",
          q: "Compute `94^2` and `65^2` mentally without long multiplication.",
          steps: [
            "`94^2` (base 100, `d = -6`): left part = `94 - 6 = 88`; right part = `(-6)^2 = 36` (2 digits). Combine: `8836`.",
            "`65^2` (ends in 5, `n = 6`): left part = `6 × 7 = 42`; append `25`. Combine: `4225`.",
            "Verify: `(90+4)^2 = 8100 + 720 + 16 = 8836`; `(60+5)^2 = 3600 + 600 + 25 = 4225`.",
          ],
          ans: "8836 and 4225",
        },
        {
          title: "Exact Cube Root & Square Root",
          level: "Medium",
          q: "Find exact values of `cbrt(54872)` and `sqrt(4624)`.",
          steps: [
            "`cbrt(54,872)`: last digit `2` maps to `8`. Prefix `54`: `3^3 = 27 <= 54 < 64 = 4^3` -> `3`. Result = `38` (check: `38^3 = 54872`).",
            "`sqrt(46,24)`: last digit `4` gives `{2, 8}`. Prefix `46`: `6^2 = 36 <= 46 < 49` -> `k = 6`.",
            "Compare `46` with `6 × 7 = 42`: since `46 >= 42`, pick larger candidate `8`. Result = `68` (check: `68^2 = 4624`).",
          ],
          ans: "38 and 68",
        },
        {
          title: "Algebraic Identity Cancellation",
          level: "Hard",
          q: "Simplify: [(0.87)^3 + (0.13)^3] / [(0.87)^2 - 0.87×0.13 + (0.13)^2] + [(456+144)^2 - (456-144)^2] / (456×144).",
          steps: [
            "First fraction matches (a^3 + b^3) / (a^2 - ab + b^2) = a + b with a = 0.87, b = 0.13 -> 0.87 + 0.13 = 1.",
            "Second fraction matches [(x + y)^2 - (x - y)^2] / (xy) = 4xy / xy = 4.",
            "Add both results: 1 + 4 = 5.",
          ],
          ans: "5",
        },
        {
          title: "Fast Placement Approximation",
          level: "Hard",
          q: "Estimate: `sqrt(150) + 19.98% of 750.2 + (11.99)^2`.",
          steps: [
            "`sqrt(150)`: nearest square `144 = 12^2`, `d = +6` -> `12 + 6/24 = 12.25`.",
            "`19.98% of 750.2 ~= 20% of 750 = 1/5 × 750 = 150`.",
            "`(11.99)^2 ~= 12^2 = 144`.",
            "Total ~= `12.25 + 150 + 144 = 306.25 ~= 306`.",
          ],
          ans: "306 (approx.)",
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
      subtitle: "High-speed multiplication tricks and the classic pitfalls in VBODMAS and roots.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: true,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Fast multiply by 25 / 125 / 15:** `n × 25 = (n ÷ 4) × 100`; `n × 125 = (n ÷ 8) × 1000`; `n × 15 = 10n + 5n` (just add half!).",
        "**Percent swap:** `a% of b = b% of a`. Example: `16% of 25 = 25% of 16 = 4`.",
        "**Spot identities before computing:** Whenever you see ugly decimals repeated 3 times in a numerator/denominator, look for `a^2 - b^2`, `a^3 ± b^3`, `2(a^2+b^2)`, or `4ab`.",
        "**Unit digit + DS double check:** Eliminates 3 wrong options in 3 seconds on exact arithmetic MCQs without full multiplication.",
      ],
    },
    {
      type: "callout",
      fullWidth: true,
      redBorder: true,
      title: "Common Mistakes to Avoid",
      items: [
        "**Evaluating × before ÷:** `24 ÷ 6 × 2` is `(24 ÷ 6) × 2 = 8`, NOT `24 ÷ 12 = 2`.",
        "**Evaluating ÷ before 'of':** `60 ÷ 5 of 4` is `60 ÷ 20 = 3`, NOT `12 × 4 = 48`.",
        "**Dragging minus inside a vinculum:** `10 - bar(5 - 2)` is `10 - 3 = 7`, NOT `10 + (-5 - 2) = 3`.",
        "**Forgetting zero-padding in base squaring:** `97^2` gives `d^2 = 9`, written as `09` -> `9409`, NOT `949`!",
        "**Using Digital Sum on approximations:** Rounded decimals do not preserve mod-9 remainders.",
      ],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Evaluate: 24 + 12 ÷ 4 × 3 - 5",
      options: ["20", "24", "28", "32"],
      ans: "C",
      sol: "Go left-to-right for ÷ and ×: 12 ÷ 4 = 3, then 3 × 3 = 9. Now left-to-right for + and -: 24 + 9 - 5 = 33 - 5 = 28.",
    },
    {
      level: "Easy",
      q: "Evaluate: 60 ÷ 5 of 4 + 7",
      options: ["10", "19", "48", "55"],
      ans: "A",
      sol: "Evaluate 'of' before ÷: 5 of 4 = 20. Then 60 ÷ 20 = 3. Finally 3 + 7 = 10.",
    },
    {
      level: "Easy",
      q: "Evaluate: 30 - [18 - {12 - (9 - bar(5 - 2))}]",
      options: ["12", "15", "18", "21"],
      ans: "C",
      sol: "Vinculum: bar(5 - 2) = 3. Round bracket: 9 - 3 = 6. Curly bracket: 12 - 6 = 6. Square bracket: 18 - 6 = 12. Final: 30 - 12 = 18.",
    },
    {
      level: "Easy",
      q: "Using the ending-in-5 shortcut, what is 85^2?",
      options: ["6925", "7025", "7125", "7225"],
      ans: "D",
      sol: "Here n = 8. Compute n(n + 1) = 8 × 9 = 72, and append 25 -> 7225.",
    },
    {
      level: "Easy",
      q: "What is the digital sum (single digit from 1 to 9) of 4789 × 325?",
      options: ["1", "4", "7", "9"],
      ans: "A",
      sol: "DS(4789): 4 + 7 + 8 + 9 = 28 -> 2 + 8 = 10 -> 1. DS(325): 3 + 2 + 5 = 10 -> 1. Product DS = 1 × 1 = 1. (Exact product 1,556,425 has sum 28 -> 1.)",
    },
    {
      level: "Easy",
      q: "Which of the following numbers can be a perfect square?",
      options: ["1762", "1764", "1767", "1768"],
      ans: "B",
      sol: "A perfect square can ONLY end in 0, 1, 4, 5, 6, or 9 - never in 2, 3, 7, or 8. Only 1764 qualifies, and indeed 42^2 = 1764.",
    },
    {
      level: "Medium",
      q: "Compute 97^2 using the base-100 shortcut.",
      options: ["9109", "9309", "9390", "9409"],
      ans: "D",
      sol: "Base 100 offset d = -3. Left part: 97 - 3 = 94. Right part (2 digits): (-3)^2 = 09. Combine: 9409.",
    },
    {
      level: "Medium",
      q: "Compute 58^2 using the base-50 shortcut.",
      options: ["3364", "3464", "3564", "3664"],
      ans: "A",
      sol: "Base 50 offset d = +8. Left part: 25 + 8 = 33. Right part (2 digits): 8^2 = 64. Combine: 3364.",
    },
    {
      level: "Medium",
      q: "Find the exact cube root of 19683.",
      options: ["17", "21", "23", "27"],
      ans: "D",
      sol: "Split off the last 3 digits: (19)(683). Unit digit 3 maps to 7 (3 <-> 7). For prefix 19, 2^3 = 8 <= 19 < 27 = 3^3, so tens digit is 2. Result = 27. Check: 27^3 = 19683.",
    },
    {
      level: "Medium",
      q: "Find the exact square root of 7921.",
      options: ["81", "83", "87", "89"],
      ans: "D",
      sol: "Split off last 2 digits: (79)(21). Last digit 1 -> candidate units {1, 9}. For prefix 79, 8^2 = 64 <= 79 < 81 = 9^2 -> k = 8. Compare 79 with 8 × 9 = 72: 79 >= 72, so pick larger digit 9 -> 89.",
    },
    {
      level: "Medium",
      q: "Simplify: [(738 + 262)^2 + (738 - 262)^2] / (738^2 + 262^2)",
      options: ["2", "1", "4", "1000"],
      ans: "A",
      sol: "Apply the identity (a + b)^2 + (a - b)^2 = 2(a^2 + b^2). Dividing by (a^2 + b^2) cancels completely, leaving exactly 2.",
    },
    {
      level: "Medium",
      q: "Simplify: [(8.4)^2 - (1.6)^2] / (8.4 - 1.6)",
      options: ["6.8", "8.4", "10", "16.8"],
      ans: "C",
      sol: "Factor numerator as a^2 - b^2 = (a - b)(a + b). Cancelling (a - b) leaves a + b = 8.4 + 1.6 = 10.",
    },
    {
      level: "Medium",
      q: "Simplify: [(0.64)^3 - (0.14)^3] / [(0.64)^2 + 0.64 × 0.14 + (0.14)^2]",
      options: ["0.25", "0.5", "0.78", "1.0"],
      ans: "B",
      sol: "Use a^3 - b^3 = (a - b)(a^2 + ab + b^2). The quadratic factor cancels with the denominator, leaving a - b = 0.64 - 0.14 = 0.5.",
    },
    {
      level: "Medium",
      q: "What approximate value should replace ? in: 29.97% of 599.8 + 14.95 × 8.02 ~= ?",
      options: ["300", "320", "340", "360"],
      ans: "A",
      sol: "Round safely: 30% of 600 = 180. Compensating product: 15 × 8 = 120. Sum = 180 + 120 = 300.",
    },
    {
      level: "Hard",
      q: "Evaluate: [(5/6) ÷ (1/2 of 5/3)] + (3/4 × 8/9) - 1/3",
      options: ["1", "4/3", "5/3", "2"],
      ans: "B",
      sol: "First bracket: 1/2 of 5/3 = 5/6, so (5/6) ÷ (5/6) = 1. Second bracket: (3/4) × (8/9) = 24/36 = 2/3. Combine: 1 + 2/3 - 1/3 = 1 + 1/3 = 4/3.",
    },
    {
      level: "Hard",
      q: "Evaluate: [(12.96)^2 - (7.04)^2] / 5.92 + sqrt(1681)",
      options: ["51", "56", "61", "66"],
      ans: "C",
      sol: "Notice 12.96 - 7.04 = 5.92, so the fraction equals (12.96 + 7.04) = 20. For sqrt(1681): 40^2 = 1600, so 41^2 = 1600 + 80 + 1 = 1681. Total = 20 + 41 = 61.",
    },
    {
      level: "Hard",
      q: "Using linear estimation sqrt(S + d) ~= sqrt(S) + d / (2 × sqrt(S)), find the closest value of sqrt(52) rounded to 2 decimal places.",
      options: ["7.14", "7.21", "7.28", "7.35"],
      ans: "B",
      sol: "Nearest perfect square is S = 49 (sqrt(49) = 7), with d = 52 - 49 = +3. Estimate = 7 + 3/(2 × 7) = 7 + 3/14 = 7 + 0.2143 ~= 7.21.",
    },
    {
      level: "Hard",
      q: "Find the closest approximate value: sqrt(624.8) × 11.97 + (15.01)^2 - 174.9 ~= ?",
      options: ["325", "350", "375", "400"],
      ans: "B",
      sol: "Round: sqrt(625) = 25; 11.97 ~= 12 -> 25 × 12 = 300. Next, (15)^2 = 225, and -175. Total = 300 + 225 - 175 = 350.",
    },
    {
      level: "Hard",
      q: "Without full multiplication, use digital sum and unit digit to identify the exact value of 123 × 456.",
      options: ["55988", "56078", "56088", "56188"],
      ans: "C",
      sol: "All four options end in 8 (3×6 = 18). Check digital sum: DS(123) = 6, DS(456) = 6 -> DS(product) = DS(36) = 9. Test options: 55988 -> 35 -> 8 (no); 56078 -> 26 -> 8 (no); 56088 -> 27 -> 9 (match!); 56188 -> 28 -> 1 (no).",
    },
    {
      level: "Hard",
      q: "Simplify: [(243)^(2/5) × (64)^(1/3)] / (9)^(1/2) + (16)^(3/4)",
      options: ["14", "16", "18", "20"],
      ans: "D",
      sol: "243 = 3^5 -> (3^5)^(2/5) = 3^2 = 9. 64^(1/3) = 4. 9^(1/2) = 3. 16^(3/4) = (2^4)^(3/4) = 2^3 = 8. Combine: (9 × 4) / 3 + 8 = 12 + 8 = 20.",
    },
    {
      level: "Easy",
      q: "Evaluate: 100 - 3 × (12 + 8) ÷ 4",
      options: ["85", "90", "92", "95"],
      ans: "A",
      sol: "Bracket first: 12 + 8 = 20. Next left-to-right for × and ÷: 3 × 20 = 60, then 60 ÷ 4 = 15. Final subtraction: 100 - 15 = 85.",
    },
    {
      level: "Medium",
      q: "Compute 43^2 using the base-50 shortcut.",
      options: ["1749", "1849", "1949", "1869"],
      ans: "B",
      sol: "Base 50 offset d = 43 - 50 = -7. Left part: 25 + (-7) = 18. Right part (2 digits): (-7)^2 = 49. Combine: 1849.",
    },
    {
      level: "Medium",
      q: "Find the exact cube root of 42875.",
      options: ["25", "33", "35", "45"],
      ans: "C",
      sol: "Split off the last 3 digits: (42)(875). Unit digit 5 stays 5. For prefix 42, 3^3 = 27 <= 42 < 64 = 4^3, so tens digit is 3. Result = 35. Check: 35^3 = 42875.",
    },
    {
      level: "Hard",
      q: "Using the shortcut x × 125 = (x ÷ 8) × 1000, evaluate 648 × 125.",
      options: ["79000", "80000", "80500", "81000"],
      ans: "D",
      sol: "Divide 648 by 8: 640 ÷ 8 = 80 and 8 ÷ 8 = 1, so 648 ÷ 8 = 81. Multiply by 1000: 81 × 1000 = 81000.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Shortcut Tool", "Rule / Formula", "Fast Trigger Example"],
      rows: [
        ["VBODMAS Priority", "V -> B -> O(of/power) -> D,M (L->R) -> A,S (L->R)", "12 ÷ 3 of 2 = 2, NOT 8"],
        ["Square ending in 5", "n(n+1) followed by 25", "85^2 = (8×9)|25 = 7225"],
        ["Base 100 / Base 50", "(100+2d)|d^2   |   (25+d)|d^2 (2-digit d^2!)", "97^2 = 94|09 = 9409"],
        ["Exact Cube Root", "Split last 3 digits; flip 2<->8, 3<->7", "cbrt(19683) = 27"],
        ["Square-Root Estimate", "sqrt(S + d) ~= sqrt(S) + d / (2×sqrt(S))", "sqrt(52) ~= 7 + 3/14 = 7.21"],
        ["Digital Sum Check", "DS(a op b) = DS(DS(a) op DS(b))", "Exact arithmetic only, never rounding."],
        ["Rounding Safety", "Multiply: a↑ × b↓ | Divide: a↑ ÷ b↑", "a% of b = b% of a"],
      ],
      colWidths: [24, 42, 34],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "Pre-Test Checklist",
      items: [
        "Always check for a **vinculum bar** or **'of'** before jumping into division or multiplication.",
        "Spot algebraic identities (`a^2 - b^2`, `a^3 ± b^3`, `4ab`, `2(a^2+b^2)`) before multiplying ugly numbers.",
        "Double-check option spacing before rounding in approximation problems.",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// MODULE 04: QA_04_Fractions_and_Decimals.pdf (20 MCQs)
// ---------------------------------------------------------------------------

const QA_04 = {
  filename: "QA_04_Fractions_and_Decimals.pdf",
  moduleTag: "MODULE 04",
  folderLabel: "4. Fractions & Decimals",
  title: "Fractions and Decimals",
  subtitle: "Master fraction types, fast comparisons, decimal arithmetic, recurring-to-p/q rules, and fraction-percent conversions.",
  keyOutcomes: [
    "Identify proper, improper, mixed, equivalent, unit, and continued (ladder) fractions effortlessly.",
    "Compare and order fractions rapidly using cross-multiplication, gap method, and decimal anchors.",
    "Determine instantly whether a reduced fraction produces a terminating or repeating decimal.",
    "Convert pure and mixed recurring decimals like 0.3636... and 0.12323... into lowest p/q form.",
    "Memorize key fraction-to-percentage equivalents and solve telescoping series in seconds.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Think of a fraction as slices of a pizza: denominator = total equal slices, numerator = slices taken.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "A **fraction** `a/b` (with `b != 0`) represents part of a whole. A **decimal** is simply a fraction whose denominator is a power of 10 (`10, 100, 1000, ...`). Mastering both forms lets you switch effortlessly between exact ratios (`3/8`) and fast percentages (`37.5%`).",
    },
    {
      type: "diagram",
      kind: "numberLine",
      fullWidth: true,
      height: 92,
      title: "Benchmark Fractions & Percentage Equivalents from 0 to 1",
      note: "Spacing key anchors evenly along the unit line makes quick comparisons instant (e.g., 5/6 = 83.3% sits above 3/4 = 75%). Jumps show equal +1/4 (+0.25) steps.",
      ticks: [
        { label: "0", topLabel: "0%" },
        { label: "1/6", topLabel: "16.7%" },
        { label: "1/4", highlight: true, topLabel: "25%" },
        { label: "1/3", topLabel: "33.3%" },
        { label: "1/2", highlight: true, topLabel: "50%" },
        { label: "2/3", topLabel: "66.7%" },
        { label: "3/4", highlight: true, topLabel: "75%" },
        { label: "5/6", topLabel: "83.3%" },
        { label: "1", topLabel: "100%" },
      ],
      jumps: [
        { from: 2, to: 4, label: "+1/4 (+0.25)", highlight: true },
        { from: 4, to: 6, label: "+1/4 (+0.25)", highlight: true },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Fraction Type", "Condition", "Example", "Key Property / Usage"],
      rows: [
        ["Proper Fraction", "Numerator < Denominator", "3/5, 7/9", "Always strictly less than 1 (for positive terms)."],
        ["Improper Fraction", "Numerator >= Denominator", "7/4, 11/11", "Always >= 1; convert to mixed number to visualize size."],
        ["Mixed Fraction", "Whole part + Proper fraction", "2 3/4 = 11/4", "Add/subtract whole parts and fraction parts separately!"],
        ["Like / Unlike", "Same vs Different denominators", "2/7, 5/7  vs  2/3, 3/4", "Only like fractions can be added directly."],
        ["Equivalent", "Same lowest-terms ratio", "2/3 = 4/6 = 10/15", "Always reduce before comparing or testing termination."],
        ["Continued (Ladder)", "Nested fractions inside denominators", "1 + 1/(2 + 1/3)", "Simplify strictly from bottom to top, one flip at a time."],
      ],
      colWidths: [19, 25, 21, 35],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Comparison rules, terminating decimal test, recurring-to-p/q conversion, and percent table.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Cross-Multiplication Test (Positive b, d)",
          formula: "a/b > c/d   <=>   a × d > b × c",
          why: "Equivalent to converting both fractions to the common positive denominator b × d without computing it.",
        },
        {
          name: "Equal-Gap Rule (Proper vs Improper!)",
          formula: "Proper (D-N = k): larger N is LARGER  |  Improper (N-D = k): larger N is SMALLER",
          why: "Proper 7/8 = 1 - 1/8 misses less than 3/4 = 1 - 1/4. Improper 5/4 = 1 + 1/4 adds more than 7/6 = 1 + 1/6!",
        },
        {
          name: "Terminating Decimal Test",
          formula: "Reduced fraction p/q terminates  <=>  q = 2^m × 5^n  (no other prime factors)",
          why: "Base 10 uses only primes 2 and 5. Any other prime left in q after reducing forces endless repetition.",
        },
        {
          name: "Pure Recurring Decimal to Fraction",
          formula: "0.(R)_bar (k repeating digits) = R / (10^k - 1)   [k nines in denominator]",
          why: "For x = 0.3636..., 100x = 36.3636...; subtract x to kill the tail: 99x = 36 -> x = 36/99 = 4/11.",
        },
        {
          name: "Mixed Recurring Decimal to Fraction",
          formula: "0.(M)(R)_bar (m non-rep, k rep digits) = (MR - M) / (k nines followed by m zeros)",
          why: "For x = 0.12323..., 1000x - 10x = 123 - 1 = 122 -> 990x = 122 -> x = 122/990 = 61/495.",
        },
        {
          name: "Telescoping Fraction Sum",
          formula: "1/[n(n + d)] = (1/d) × [1/n - 1/(n + d)]",
          why: "Adjacent middle terms cancel like a folding telescope, leaving only the first and last term!",
        },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.0,
      headers: ["Fraction", "Decimal", "Percent", "Fraction", "Decimal", "Percent"],
      rows: [
        ["1/2", "0.5000", "50%", "1/7", "0.142857...", "14.29%"],
        ["1/3", "0.3333...", "33.33%", "1/8", "0.1250", "12.5%"],
        ["2/3", "0.6667...", "66.67%", "3/8", "0.3750", "37.5%"],
        ["1/4", "0.2500", "25%", "5/8", "0.6250", "62.5%"],
        ["3/4", "0.7500", "75%", "7/8", "0.8750", "87.5%"],
        ["1/5", "0.2000", "20%", "1/9", "0.1111...", "11.11%"],
        ["2/5", "0.4000", "40%", "1/11", "0.0909...", "9.09%"],
        ["3/5", "0.6000", "60%", "1/12", "0.0833...", "8.33%"],
        ["4/5", "0.8000", "80%", "1/16", "0.0625", "6.25%"],
        ["1/6", "0.1667...", "16.67%", "1/20", "0.0500", "5%"],
        ["5/6", "0.8333...", "83.33%", "1/25", "0.0400", "4%"],
      ],
      colWidths: [14, 18, 18, 14, 18, 18],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Exact workflows for comparing, converting, terminating checks, and ladder/telescoping fractions.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Decimal Operations (Zero Place-Value Errors)",
      red: true,
    },
    {
      type: "bullets",
      items: [
        "**Addition / Subtraction:** Line up the decimal points vertically and pad trailing zeros (`3.5 + 0.08 = 3.50 + 0.08 = 3.58`).",
        "**Multiplication:** Multiply ignoring decimals, then count the **sum** of decimal places (`0.04 × 0.3`: `4 × 3 = 12`, `2 + 1 = 3` places -> `0.012`).",
        "**Division:** Shift BOTH decimal points right by the same count until the divisor is a whole number (`0.144 ÷ 0.012 = 144 ÷ 12 = 12`).",
      ],
    },
    {
      type: "heading",
      text: "Type B: Comparing Fractions (3-Tool Ladder)",
      red: true,
    },
    {
      type: "text",
      text: "1. **Same gap check:** If `D - N` is constant across proper fractions (`3/4, 5/6, 7/8`), larger numerator wins instantly. (For improper fractions, **smaller** numerator wins!) 2. **Anchor check:** Split candidates around `1/2` (`0.5`) or `3/4` (`0.75`). 3. **Cross-multiply pairs:** Compare remaining close pairs using `a × d` vs `b × c`.",
    },
    {
      type: "heading",
      text: "Type C: Recurring Decimals, 0.999... & Whole Parts",
      red: true,
    },
    {
      type: "text",
      text: "If there is a non-zero whole part like `2.14545...`, keep the `2` aside (`2 + 0.14545...`), convert only the fractional decimal `(145 - 1)/990 = 144/990 = 8/55`, and recombine: `2 + 8/55 = 118/55`. Also remember: `0.9999... = 9/9 = 1` **exactly**, not 'almost 1'!",
    },
    {
      type: "heading",
      text: "Type D: Continued (Ladder) & Telescoping Fractions",
      red: true,
    },
    {
      type: "text",
      text: "Evaluate a ladder fraction strictly **bottom-up**, replacing `1 / (p/q)` with `q/p` at each step. For telescoping sums like `1/(2×3) + 1/(3×4) + ... + 1/(9×10)`, rewrite each term as `(1/2 - 1/3) + (1/3 - 1/4) + ... + (1/9 - 1/10)`. Every interior term cancels, leaving just `1/2 - 1/10 = 4/10 = 2/5`!",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples covering comparisons, decimals, recurring proofs, ladders, and telescoping sums.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Ordering Proper Fractions Quickly",
          level: "Easy",
          q: "Arrange `5/7`, `3/4`, `7/9`, and `11/13` in ascending order.",
          steps: [
            "Notice every proper fraction here has gap `D - N = 2`! (Rewrite `3/4 = 6/8` to also have gap `2`!)",
            "So the fractions are `5/7`, `6/8`, `7/9`, `11/13` - all with identical gap `2`.",
            "For proper fractions with equal gap, larger numerator means larger value: `5 < 6 < 7 < 11`.",
            "Order: `5/7 < 3/4 < 7/9 < 11/13`. (Check decimals: `0.714 < 0.750 < 0.778 < 0.846`.)",
          ],
          ans: "5/7 < 3/4 < 7/9 < 11/13",
        },
        {
          title: "Decimal Multiplication & Division",
          level: "Easy",
          q: "Evaluate: `(0.0144 × 0.25) ÷ 0.012`.",
          steps: [
            "Handle `0.0144 ÷ 0.012` first: shift both right 3 places -> `14.4 ÷ 12 = 1.2`.",
            "Now multiply `1.2 × 0.25` (remember `0.25 = 1/4`!).",
            "`1.2 ÷ 4 = 0.3`.",
          ],
          ans: "0.3",
        },
        {
          title: "Pure & Mixed Recurring Decimals to p/q",
          level: "Medium",
          q: "Convert (a) `0.363636...` (`36` repeats) and (b) `0.1232323...` (`23` repeats) into lowest `p/q` form.",
          steps: [
            "(a) Let `x = 0.3636...`. Then `100x = 36.3636...`. Subtract: `99x = 36` -> `x = 36/99 = 4/11`.",
            "(b) Let `y = 0.12323...` (`1` non-repeating digit, `2` repeating digits).",
            "`10y = 1.2323...` and `1000y = 123.2323...`. Subtract: `990y = 122`.",
            "Reduce by 2: `122/990 = 61/495` (61 is prime and does not divide 495).",
          ],
          ans: "(a) 4/11, (b) 61/495",
        },
        {
          title: "Terminating vs Repeating Trap",
          level: "Medium",
          q: "Which of `21/70`, `13/24`, `7/40`, and `9/45` produce **terminating** decimals?",
          steps: [
            "Reduce EVERY fraction first! `21/70 = 3/10` (`10 = 2 × 5` -> **terminates!**).",
            "`13/24` is already reduced; `24 = 2^3 × 3` (contains prime `3` -> **repeats**).",
            "`7/40` is already reduced; `40 = 2^3 × 5` (only 2 and 5 -> **terminates!**).",
            "`9/45 = 1/5` (`5 = 5^1` -> **terminates!**).",
          ],
          ans: "21/70, 7/40, and 9/45 (only 13/24 repeats)",
        },
        {
          title: "Continued (Ladder) Fraction",
          level: "Hard",
          q: "Evaluate: `1 + 1 / (2 + 1 / (3 + 1/4))`.",
          steps: [
            "Bottom step: `3 + 1/4 = 13/4`.",
            "Flip it: `1 / (13/4) = 4/13`.",
            "Next step: `2 + 4/13 = 30/13`.",
            "Flip again: `1 / (30/13) = 13/30`.",
            "Top step: `1 + 13/30 = 43/30`.",
          ],
          ans: "43/30",
        },
        {
          title: "Telescoping Sum Shortcut",
          level: "Hard",
          q: "Compute: `1/(2×3) + 1/(3×4) + 1/(4×5) + ... + 1/(9×10)`.",
          steps: [
            "Here common difference `d = 1`, so `1/[n(n+1)] = 1/n - 1/(n+1)`.",
            "Rewrite: `(1/2 - 1/3) + (1/3 - 1/4) + ... + (1/9 - 1/10)`.",
            "Cancel all middle pairs `-1/3 + 1/3`, `-1/4 + 1/4`, ..., `-1/9 + 1/9`.",
            "Remaining: `1/2 - 1/10 = 5/10 - 1/10 = 4/10 = 2/5`.",
          ],
          ans: "2/5 (or 0.4)",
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
      subtitle: "High-speed fraction tricks and the sneaky mistakes that flip comparisons.",
      fullWidth: true,
    },
    {
      type: "callout",
      fullWidth: true,
      title: "Shortcuts & Time-Saving Techniques",
      items: [
        "**Ninths & Elevenths trick:** `k/9 = 0.kkkk...` (`4/9 = 0.444...`); `ab/99 = 0.abab...` (`27/99 = 3/11 = 0.2727...`). Multiply numerator by 9 to spot `/11` instantly!",
        "**The magic 1/7 cycle:** `1/7 = 0.142857...`. Multiples `2/7..6/7` rotate the exact same 6 digits (`285714`, `428571`, `571428`, `714285`, `857142`)!",
        "**Split mixed numbers:** For `12 3/5 + 7 1/2 - 4 1/10`, combine wholes `(12 + 7 - 4 = 15)` separately from fractions `(6/10 + 5/10 - 1/10 = 1)` -> `16` in seconds!",
        "**General telescoping formula:** Sum of `k` terms with gap `d` = `(1/d) × (1/first - 1/last)`.",
      ],
    },
    {
      type: "callout",
      fullWidth: true,
      redBorder: true,
      title: "Common Mistakes to Avoid",
      items: [
        "**Reversing improper gap comparisons:** `7/5 = 1.4` is **larger** than `9/7 ~= 1.286`, even though both have gap `N - D = 2`! Always check whether the fraction is `< 1` or `> 1` first.",
        "**Forgetting to reduce before testing termination:** `21/70` terminates because `7` cancels out (`3/10`)!",
        "**Subtracting the repeating part instead of non-repeating:** For `0.12323...` (`23` repeats), subtract `1` (`123 - 1 = 122`), NOT `12`!",
        "**Dropping zeros in decimal products:** `0.2 × 0.3` has **2** decimal places -> `0.06`, NOT `0.6`.",
        "**Forgetting the `1/d` factor in telescoping sums:** `1/(1×4) = (1/3)(1 - 1/4)`, NOT `(1 - 1/4)`!",
      ],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Which of the following fractions is the largest?",
      options: ["5/6", "7/9", "3/4", "11/15"],
      ans: "A",
      sol: "Convert to decimals (or compare against 3/4 = 0.75): 5/6 = 0.8333..., 7/9 = 0.7777..., 3/4 = 0.7500, 11/15 = 0.7333.... Clearly 5/6 is the largest.",
    },
    {
      level: "Easy",
      q: "Convert the recurring decimal 0.727272... (72 repeats) into a fraction in lowest terms.",
      options: ["7/9", "9/11", "36/49", "8/11"],
      ans: "D",
      sol: "Pure recurring decimal with 2 repeating digits: 72 / 99. Divide numerator and denominator by 9: 72/99 = 8/11.",
    },
    {
      level: "Easy",
      q: "Evaluate: (0.4 × 0.05) ÷ 0.002",
      options: ["1", "5", "10", "20"],
      ans: "C",
      sol: "Numerator: 0.4 × 0.05 = 0.020 (3 decimal places). Divide by 0.002: shift both 3 places right -> 20 ÷ 2 = 10.",
    },
    {
      level: "Easy",
      q: "Which of the following fractions produces a NON-terminating repeating decimal?",
      options: ["7/20", "11/40", "9/75", "5/24"],
      ans: "D",
      sol: "Reduce each fraction first: 7/20 (2^2×5 -> terminates), 11/40 (2^3×5 -> terminates), 9/75 = 3/25 (5^2 -> terminates). Only 5/24 (2^3×3) keeps prime factor 3, so it repeats endlessly.",
    },
    {
      level: "Easy",
      q: "What is 3/8 expressed as a percentage?",
      options: ["32.5%", "35%", "37.5%", "38.5%"],
      ans: "C",
      sol: "1/8 = 12.5%, so 3/8 = 3 × 12.5% = 37.5%. (Check: 300 ÷ 8 = 37.5.)",
    },
    {
      level: "Easy",
      q: "Evaluate: 2 1/3 + 3 1/2 - 1 1/6",
      options: ["4 1/2", "4 2/3", "4 5/6", "5"],
      ans: "B",
      sol: "Separate wholes and fractions: Wholes = 2 + 3 - 1 = 4. Fractions = 1/3 + 1/2 - 1/6 = (2 + 3 - 1)/6 = 4/6 = 2/3. Combined = 4 2/3 (= 14/3).",
    },
    {
      level: "Medium",
      q: "If a = 4/5, b = 7/8, c = 5/6, and d = 2/3, which is the correct ascending order?",
      options: ["d < a < c < b", "d < c < a < b", "a < d < c < b", "d < a < b < c"],
      ans: "A",
      sol: "All are proper fractions with constant gap D - N = 1! Larger numerator gives larger fraction: 2/3 < 4/5 < 5/6 < 7/8, i.e., d < a < c < b.",
    },
    {
      level: "Medium",
      q: "Convert 0.1232323... (where '23' repeats) into a fraction in lowest terms.",
      options: ["123/990", "61/495", "111/900", "62/495"],
      ans: "B",
      sol: "Let x = 0.12323... -> 1000x - 10x = 123 - 1 = 122, so 990x = 122. Divide both by 2: 122/990 = 61/495.",
    },
    {
      level: "Medium",
      q: "Convert 2.1454545... (where '45' repeats) into an improper fraction in lowest terms.",
      options: ["117/55", "236/99", "214/99", "118/55"],
      ans: "D",
      sol: "Keep 2 aside: 0.14545... = (145 - 1)/990 = 144/990. Divide top and bottom by 18: 144/18 = 8, 990/18 = 55 -> 8/55. Recombine: 2 + 8/55 = (110 + 8)/55 = 118/55.",
    },
    {
      level: "Medium",
      q: "Which of the following improper fractions is the LARGEST?",
      options: ["7/5", "9/7", "11/9", "13/11"],
      ans: "A",
      sol: "All four improper fractions have constant gap N - D = 2: write as 1 + 2/5, 1 + 2/7, 1 + 2/9, 1 + 2/11. Since 2/5 is the largest extra piece, 7/5 (= 1.40) is the largest!",
    },
    {
      level: "Medium",
      q: "What is the exact value of 0.363636... + 0.636363...?",
      options: ["0.99", "99/100", "1", "10/9"],
      ans: "C",
      sol: "Convert both to fractions: 36/99 + 63/99 = 99/99 = 1. (Equivalently, 0.9999... = 9/9 = 1 exactly.)",
    },
    {
      level: "Medium",
      q: "Evaluate: 1/6 + 1/12 + 1/20 + 1/30 + 1/42",
      options: ["5/14", "4/13", "3/7", "1/2"],
      ans: "A",
      sol: "Factor denominators as consecutive products: 1/(2×3) + 1/(3×4) + 1/(4×5) + 1/(5×6) + 1/(6×7) = (1/2 - 1/3) + ... + (1/6 - 1/7) = 1/2 - 1/7 = (7 - 2)/14 = 5/14.",
    },
    {
      level: "Medium",
      q: "Express 1/7 as a decimal rounded to 4 decimal places.",
      options: ["0.1426", "0.1427", "0.1428", "0.1429"],
      ans: "D",
      sol: "1/7 = 0.142857... (6-digit repeating block). The 5th decimal digit is 5 (followed by 7), so round the 4th digit up from 8 to 9: 0.1429.",
    },
    {
      level: "Medium",
      q: "Evaluate: (0.0081 ÷ 0.09) + (0.12 × 0.5)",
      options: ["0.15", "0.24", "0.69", "0.96"],
      ans: "A",
      sol: "First term: shift both right 2 places -> 0.81 ÷ 9 = 0.09. Second term: 0.12 × 0.5 = 0.06. Sum = 0.09 + 0.06 = 0.15.",
    },
    {
      level: "Hard",
      q: "Evaluate the continued fraction: 2 + 1 / (1 + 1 / (3 + 1/2))",
      options: ["19/7", "23/9", "26/9", "25/9"],
      ans: "D",
      sol: "Work bottom-up: 3 + 1/2 = 7/2; flip -> 2/7; 1 + 2/7 = 9/7; flip -> 7/9; top step: 2 + 7/9 = (18 + 7)/9 = 25/9.",
    },
    {
      level: "Hard",
      q: "Evaluate: (0.454545... + 0.272727...) ÷ 0.181818...",
      options: ["3", "3.5", "4", "4.5"],
      ans: "C",
      sol: "Convert pure recurring decimals: 45/99 + 27/99 = 72/99; divisor = 18/99. Dividing cancels /99 immediately: 72 ÷ 18 = 4.",
    },
    {
      level: "Hard",
      q: "Find the exact value of: 1/(1×4) + 1/(4×7) + 1/(7×10) + 1/(10×13)",
      options: ["3/13", "4/13", "6/13", "12/13"],
      ans: "B",
      sol: "Here common gap d = 3, so 1/[n(n+3)] = (1/3)[1/n - 1/(n+3)]. Summing collapses middle terms: (1/3)(1/1 - 1/13) = (1/3)(12/13) = 4/13.",
    },
    {
      level: "Hard",
      q: "If p/q = 0.1666... + 0.2222... + 0.090909... in lowest terms (6 repeats, 2 repeats, 09 repeats), find p + q.",
      options: ["198", "285", "293", "301"],
      ans: "C",
      sol: "Convert each: 0.1666... = (16-1)/90 = 15/90 = 1/6; 0.2222... = 2/9; 0.0909... = 9/99 = 1/11. LCM(6, 9, 11) = 198. Sum = (33 + 44 + 18)/198 = 95/198. Since gcd(95, 198) = 1, p = 95, q = 198 -> p + q = 293.",
    },
    {
      level: "Hard",
      q: "Which of the following fractions lies strictly between 3/7 and 5/11?",
      options: ["2/5", "4/9", "6/13", "7/15"],
      ans: "B",
      sol: "Compute decimals: 3/7 ~= 0.4286 and 5/11 ~= 0.4545. Check options: 2/5 = 0.4000 (too small); 4/9 = 0.4444 (strictly between!); 6/13 ~= 0.4615 (too big); 7/15 ~= 0.4667 (too big).",
    },
    {
      level: "Hard",
      q: "Simplify: (1 - 1/2) × (1 - 1/3) × (1 - 1/4) × ... × (1 - 1/50)",
      options: ["1/49", "1/50", "49/50", "1/100"],
      ans: "B",
      sol: "Rewrite each factor: (1/2) × (2/3) × (3/4) × ... × (49/50). Every numerator cancels with the previous denominator diagonally, leaving only the very first numerator (1) and very last denominator (50): 1/50.",
    },
    {
      level: "Easy",
      q: "What is 5/8 expressed as a decimal?",
      options: ["0.625", "0.525", "0.675", "0.725"],
      ans: "A",
      sol: "Since 1/8 = 0.125, multiply by 5: 5 × 0.125 = 0.625. (Check: 5000 ÷ 8 = 625.)",
    },
    {
      level: "Medium",
      q: "Which of the following fractions is the smallest?",
      options: ["7/10", "5/8", "2/3", "11/16"],
      ans: "B",
      sol: "Convert each to decimal: 7/10 = 0.7000, 5/8 = 0.6250, 2/3 = 0.6667, 11/16 = 0.6875. The smallest value is 5/8.",
    },
    {
      level: "Medium",
      q: "Convert 0.272727... (27 repeats) into a fraction in lowest terms.",
      options: ["2/9", "3/9", "3/11", "4/11"],
      ans: "C",
      sol: "Pure recurring decimal with 2 repeating digits: 27 / 99. Divide numerator and denominator by 9: 27/99 = 3/11.",
    },
    {
      level: "Hard",
      q: "Simplify: (1 + 1/2) × (1 + 1/3) × (1 + 1/4) × ... × (1 + 1/19)",
      options: ["8", "9", "9.5", "10"],
      ans: "D",
      sol: "Rewrite each factor: (3/2) × (4/3) × (5/4) × ... × (20/19). Each numerator cancels with the next denominator diagonally, leaving 20 / 2 = 10.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      fontSize: 7.2,
      headers: ["Skill", "Rule / Formula", "Watch-Out"],
      rows: [
        ["Cross-Multiply", "a/b > c/d <=> a×d > b×c", "Valid for positive denominators b, d."],
        ["Equal-Gap Rule", "Proper: big N wins | Improper: small N wins", "Check < 1 vs > 1 first!"],
        ["Terminating Decimal", "Reduced p/q terminates <=> q = 2^m × 5^n", "ALWAYS reduce before checking q."],
        ["Pure Recurring", "0.(R)_bar = R / (k nines)", "0.999... = 9/9 = 1 exactly."],
        ["Mixed Recurring", "0.(M)(R)_bar = (MR - M) / (k nines, m zeros)", "Subtract M (non-rep), NOT R."],
        ["Telescoping Sum", "1/[n(n+d)] = (1/d)(1/n - 1/(n+d))", "Don't drop the outer 1/d factor."],
        ["Key % Anchors", "1/6=16.67%, 1/7=14.29%, 1/8=12.5%, 1/11=9.09%", "3/8=37.5%, 5/8=62.5%, 7/8=87.5%."],
      ],
      colWidths: [22, 43, 35],
    },
    {
      type: "callout",
      fullWidth: true,
      title: "Pre-Test Checklist",
      items: [
        "Keep whole-number parts separate in mixed fraction arithmetic and in mixed recurring conversions like `2.14545...`.",
        "Shift numerator and denominator equally right when dividing by a decimal.",
        "Work ladder (continued) fractions strictly bottom-up one reciprocal at a time.",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Export PDFs & Comprehensive Automated Mathematical Verification
// ---------------------------------------------------------------------------

export default [QA_01, QA_02, QA_03, QA_04];

export function verify() {
  // ===== Distribution & Structural Checks =====
  for (const pdf of [QA_01, QA_02, QA_03, QA_04]) {
    checkDistribution(pdf);
  }
  assert.equal(QA_01.practiceQuestions.length, 22);
  assert.equal(QA_02.practiceQuestions.length, 20);
  assert.equal(QA_03.practiceQuestions.length, 24);
  assert.equal(QA_04.practiceQuestions.length, 24);

  // ===== QA_01 Worked Examples =====
  assert.equal(55748 % 11, 0);
  assert.equal((modPow(7, 95, 10) - modPow(3, 58, 10) + 10) % 10, 4);
  assert.equal(countFactors(360), 24);
  assert.equal(countOddFactors(360), 6);
  assert.equal(countEvenFactors(360), 18);
  assert.equal(sumFactors(360), 1170);
  assert.equal(legendrePrimePower(125, 5), 31);
  assert.equal(modPow(7, 84, 342), 1);
  assert.equal(parseInt("10110110", 2), 182);
  assert.equal((182).toString(16).toUpperCase(), "B6");
  // Divisibility table examples
  assert.equal(343 % 7, 0);
  assert.equal(338 % 13, 0);
  assert.equal(294 % 14, 0);
  assert.equal(289 % 17, 0);
  assert.equal(361 % 19, 0);
  assert.equal(21632 % 16, 0);

  // ===== QA_01 MCQs (all 22) =====
  let primes50 = 0;
  for (let i = 1; i <= 50; i++) if (isPrime(i)) primes50++;
  assert.equal(primes50, 15);
  checkMcqOption(QA_01, 1, String(primes50));
  checkMcqOption(QA_01, 2, String(7000 - 7));
  assert.equal(46728 % 9, 0);
  checkMcqOption(QA_01, 3, "6");
  checkMcqOption(QA_01, 4, String(modPow(3, 25, 10)));
  checkMcqOption(QA_01, 5, String(142 % 9));
  checkMcqOption(QA_01, 6, String(countFactors(72)));
  checkMcqOption(QA_01, 7, String(parseInt("110101", 2)));
  assert.equal(55748 % 11, 0);
  checkMcqOption(QA_01, 8, "5");
  assert.deepEqual([3452, 3454, 3456, 3458].filter((n) => n % 7 === 0), [3458]);
  checkMcqOption(QA_01, 9, "3458");
  checkMcqOption(QA_01, 10, String((modPow(24, 37, 10) * modPow(37, 22, 10)) % 10));
  checkMcqOption(QA_01, 11, String((modPow(7, 44, 10) + modPow(8, 20, 10)) % 10));
  checkMcqOption(QA_01, 12, String(sumFactors(60)));
  checkMcqOption(QA_01, 13, String(countOddFactors(180)));
  checkMcqOption(QA_01, 14, String(legendrePrimePower(65, 5)));
  checkMcqOption(QA_01, 15, (157).toString(8));
  checkMcqOption(QA_01, 16, String(modPow(2, 65, 9)));
  checkMcqOption(QA_01, 17, String((modPow(19, 41, 20) + modPow(21, 41, 20)) % 20));
  checkMcqOption(QA_01, 18, String(Math.min(legendrePrimePower(25, 2), legendrePrimePower(25, 3))));
  checkMcqOption(QA_01, 19, String(countEvenFactors(240)));
  checkMcqOption(QA_01, 20, String(53 % 12));
  let sumOdd40 = 0;
  for (let i = 0; i < 40; i++) sumOdd40 += 2 * i + 1;
  assert.equal(sumOdd40, 1600);
  checkMcqOption(QA_01, 21, String(sumOdd40));
  checkMcqOption(QA_01, 22, parseInt("2F", 16).toString(2));

  // ===== QA_02 Worked Examples =====
  assert.equal(gcdAll([24, 36, 60]), 12);
  assert.equal(lcmAll([24, 36, 60]), 360);
  assert.equal(gcd(391, 437), 23);
  assert.equal(fmtFrac(fracHcf([[2, 3], [4, 9], [8, 15]])), "2/45");
  assert.equal(fmtFrac(fracLcm([[2, 3], [4, 9], [8, 15]])), "8/3");
  assert.equal(lcmAll([12, 15, 18]) + 3, 183);
  assert.equal(lcmAll([12, 15, 18]) - 5, 175);
  assert.equal(175 % 12, 7);
  assert.equal(175 % 15, 10);
  assert.equal(175 % 18, 13);
  assert.equal(Math.floor((30 * 60) / lcmAll([4, 6, 8, 12, 15])) + 1, 16);
  let pairs216 = 0;
  for (let x = 1; x <= 4; x++) if (gcd(x, 8 - x) === 1) pairs216++;
  assert.equal(pairs216, 2);

  // ===== QA_02 MCQs (all 20) =====
  checkMcqOption(QA_02, 1, String(gcdAll([48, 72, 120])));
  checkMcqOption(QA_02, 2, String(lcmAll([12, 18, 24])));
  checkMcqOption(QA_02, 3, String((14 * 280) / 56));
  checkMcqOption(QA_02, 4, String(lcm(3 * 12, 5 * 12)));
  assert.deepEqual([[14, 25], [15, 21], [18, 24], [26, 39]].filter(([a, b]) => gcd(a, b) === 1), [[14, 25]]);
  checkMcqOption(QA_02, 5, "(14, 25)");
  checkMcqOption(QA_02, 6, (gcd(36, 120) / 100).toFixed(2));
  checkMcqOption(QA_02, 7, String(gcd(527, 629)));
  checkMcqOption(QA_02, 8, fmtFrac(fracLcm([[3, 4], [5, 6], [7, 8]])));
  checkMcqOption(QA_02, 9, fmtFrac(fracHcf([[4, 9], [10, 21], [16, 15]])));
  checkMcqOption(QA_02, 10, String(lcmAll([8, 12, 16]) + 5));
  checkMcqOption(QA_02, 11, String(lcmAll([15, 20, 25]) - 4));
  checkMcqOption(QA_02, 12, String(gcdAll([134 - 9, 159 - 9, 184 - 9])));
  assert.equal(lcmAll([24, 36, 48]), 144);
  checkMcqOption(QA_02, 13, "8:02:24 AM");
  const validSums120 = [];
  for (let x = 1; x * x <= 12; x++) {
    if (12 % x === 0 && gcd(x, 12 / x) === 1) validSums120.push(10 * (x + 12 / x));
  }
  assert.deepEqual(validSums120.sort((a, b) => a - b), [70, 130]);
  checkMcqOption(QA_02, 14, "70");
  checkMcqOption(QA_02, 15, String(gcdAll([132 - 62, 237 - 132, 237 - 62])));
  const l540 = lcmAll([12, 15, 18, 27]);
  checkMcqOption(QA_02, 16, String(9999 - (9999 % l540)));
  let m13 = 4;
  while (m13 % 13 !== 0) m13 += lcmAll([6, 8, 12]);
  checkMcqOption(QA_02, 17, String(m13));
  checkMcqOption(QA_02, 18, String(Math.floor((12 * 60) / lcmAll([6, 8, 12, 18])) + 1));
  let pairsProd = 0;
  for (let x = 1; x * x <= 12; x++) if (12 % x === 0 && gcd(x, 12 / x) === 1) pairsProd++;
  checkMcqOption(QA_02, 19, String(pairsProd));
  checkMcqOption(QA_02, 20, `${lcmAll([18, 24, 30]) / 60} hours`);

  // ===== QA_03 Worked Examples =====
  assert.equal(48 - (24 - (16 - (10 - (6 - 2)))), 34);
  assert.equal(36 / (6 * 2) + 4 * 3, 15);
  assert.equal((36 / 6) * 2 + 4 * 3, 24);
  assert.equal(94 ** 2, 8836);
  assert.equal(65 ** 2, 4225);
  assert.equal(38 ** 3, 54872);
  assert.equal(68 ** 2, 4624);
  assert.ok(Math.abs(((0.87 ** 3 + 0.13 ** 3) / (0.87 ** 2 - 0.87 * 0.13 + 0.13 ** 2)) + (((456 + 144) ** 2 - (456 - 144) ** 2) / (456 * 144)) - 5) < 1e-9);
  assert.equal(Math.round(Math.sqrt(150) + 0.1998 * 750.2 + 11.99 ** 2), 306);

  // ===== QA_03 MCQs (all 20) =====
  checkMcqOption(QA_03, 1, String(24 + (12 / 4) * 3 - 5));
  checkMcqOption(QA_03, 2, String(60 / (5 * 4) + 7));
  checkMcqOption(QA_03, 3, String(30 - (18 - (12 - (9 - (5 - 2))))));
  checkMcqOption(QA_03, 4, String(85 ** 2));
  checkMcqOption(QA_03, 5, String(digitalSum(4789 * 325)));
  assert.deepEqual([1762, 1764, 1767, 1768].filter((n) => Number.isInteger(Math.sqrt(n))), [1764]);
  checkMcqOption(QA_03, 6, "1764");
  checkMcqOption(QA_03, 7, String(97 ** 2));
  checkMcqOption(QA_03, 8, String(58 ** 2));
  assert.equal(27 ** 3, 19683);
  checkMcqOption(QA_03, 9, "27");
  assert.equal(89 ** 2, 7921);
  checkMcqOption(QA_03, 10, "89");
  checkMcqOption(QA_03, 11, String(((738 + 262) ** 2 + (738 - 262) ** 2) / (738 ** 2 + 262 ** 2)));
  checkMcqOption(QA_03, 12, String(Math.round(((8.4 ** 2 - 1.6 ** 2) / (8.4 - 1.6)) * 100) / 100));
  checkMcqOption(QA_03, 13, String(Math.round(((0.64 ** 3 - 0.14 ** 3) / (0.64 ** 2 + 0.64 * 0.14 + 0.14 ** 2)) * 100) / 100));
  assert.equal(Math.round(0.2997 * 599.8 + 14.95 * 8.02), 300);
  checkMcqOption(QA_03, 14, "300");
  checkMcqOption(QA_03, 15, fmtFrac(addFrac(addFrac(divFrac([5, 6], [5, 6]), [2, 3]), [-1, 3])));
  assert.ok(Math.abs(((12.96 ** 2 - 7.04 ** 2) / 5.92 + Math.sqrt(1681)) - 61) < 1e-9);
  checkMcqOption(QA_03, 16, "61");
  checkMcqOption(QA_03, 17, (7 + 3 / 14).toFixed(2));
  assert.equal(Math.round(Math.sqrt(624.8) * 11.97 + 15.01 ** 2 - 174.9), 350);
  checkMcqOption(QA_03, 18, "350");
  assert.equal(123 * 456, 56088);
  assert.deepEqual([55988, 56078, 56088, 56188].filter((n) => digitalSum(n) === 9), [56088]);
  checkMcqOption(QA_03, 19, "56088");
  checkMcqOption(QA_03, 20, String((Math.round(243 ** 0.4) * Math.round(Math.cbrt(64))) / Math.sqrt(9) + Math.round(16 ** 0.75)));
  checkMcqOption(QA_03, 21, String(100 - (3 * (12 + 8)) / 4));
  checkMcqOption(QA_03, 22, String(43 ** 2));
  assert.equal(35 ** 3, 42875);
  checkMcqOption(QA_03, 23, "35");
  checkMcqOption(QA_03, 24, String(648 * 125));

  // ===== QA_04 Worked Examples =====
  assert.ok(5 / 7 < 3 / 4 && 3 / 4 < 7 / 9 && 7 / 9 < 11 / 13);
  assert.ok(Math.abs((0.0144 * 0.25) / 0.012 - 0.3) < 1e-12);
  assert.equal(fmtFrac(recurringToFrac(0, "", "36")), "4/11");
  assert.equal(fmtFrac(recurringToFrac(0, "1", "23")), "61/495");
  assert.deepEqual([[21, 70], [13, 24], [7, 40], [9, 45]].map(([n, d]) => isTerminatingFrac(n, d)), [true, false, true, true]);
  assert.equal(fmtFrac(addFrac([1, 1], divFrac([1, 1], addFrac([2, 1], divFrac([1, 1], addFrac([3, 1], [1, 4])))))), "43/30");
  let teleEx = [0, 1];
  for (let n = 2; n <= 9; n++) teleEx = addFrac(teleEx, [1, n * (n + 1)]);
  assert.equal(fmtFrac(teleEx), "2/5");

  // ===== QA_04 MCQs (all 20) =====
  assert.equal(Math.max(5 / 6, 7 / 9, 3 / 4, 11 / 15), 5 / 6);
  checkMcqOption(QA_04, 1, "5/6");
  checkMcqOption(QA_04, 2, fmtFrac(recurringToFrac(0, "", "72")));
  assert.ok(Math.abs((0.4 * 0.05) / 0.002 - 10) < 1e-12);
  checkMcqOption(QA_04, 3, "10");
  assert.deepEqual([[7, 20], [11, 40], [9, 75], [5, 24]].filter(([n, d]) => !isTerminatingFrac(n, d)), [[5, 24]]);
  checkMcqOption(QA_04, 4, "5/24");
  checkMcqOption(QA_04, 5, `${(3 / 8) * 100}%`);
  assert.equal(fmtFrac(addFrac(addFrac([7, 3], [7, 2]), [-7, 6])), "14/3");
  checkMcqOption(QA_04, 6, "4 2/3");
  assert.ok(2 / 3 < 4 / 5 && 4 / 5 < 5 / 6 && 5 / 6 < 7 / 8);
  checkMcqOption(QA_04, 7, "d < a < c < b");
  checkMcqOption(QA_04, 8, fmtFrac(recurringToFrac(0, "1", "23")));
  checkMcqOption(QA_04, 9, fmtFrac(recurringToFrac(2, "1", "45")));
  assert.equal(Math.max(7 / 5, 9 / 7, 11 / 9, 13 / 11), 7 / 5);
  checkMcqOption(QA_04, 10, "7/5");
  checkMcqOption(QA_04, 11, fmtFrac(addFrac(recurringToFrac(0, "", "36"), recurringToFrac(0, "", "63"))));
  let q12 = [0, 1];
  for (const d of [6, 12, 20, 30, 42]) q12 = addFrac(q12, [1, d]);
  checkMcqOption(QA_04, 12, fmtFrac(q12));
  checkMcqOption(QA_04, 13, (1 / 7).toFixed(4));
  checkMcqOption(QA_04, 14, (0.0081 / 0.09 + 0.12 * 0.5).toFixed(2));
  checkMcqOption(QA_04, 15, fmtFrac(addFrac([2, 1], divFrac([1, 1], addFrac([1, 1], divFrac([1, 1], addFrac([3, 1], [1, 2])))))));
  checkMcqOption(QA_04, 16, fmtFrac(divFrac(addFrac(recurringToFrac(0, "", "45"), recurringToFrac(0, "", "27")), recurringToFrac(0, "", "18"))));
  let q17 = [0, 1];
  for (const n of [1, 4, 7, 10]) q17 = addFrac(q17, [1, n * (n + 3)]);
  checkMcqOption(QA_04, 17, fmtFrac(q17));
  const q18 = addFrac(addFrac(recurringToFrac(0, "1", "6"), recurringToFrac(0, "", "2")), recurringToFrac(0, "", "09"));
  assert.equal(fmtFrac(q18), "95/198");
  checkMcqOption(QA_04, 18, String(q18[0] + q18[1]));
  assert.deepEqual([[2, 5], [4, 9], [6, 13], [7, 15]].filter(([n, d]) => n / d > 3 / 7 && n / d < 5 / 11), [[4, 9]]);
  checkMcqOption(QA_04, 19, "4/9");
  let q20 = [1, 1];
  for (let k = 2; k <= 50; k++) q20 = reduceFrac(q20[0] * (k - 1), q20[1] * k);
  checkMcqOption(QA_04, 20, fmtFrac(q20));
  checkMcqOption(QA_04, 21, (5 / 8).toFixed(3));
  assert.equal(Math.min(7 / 10, 5 / 8, 2 / 3, 11 / 16), 5 / 8);
  checkMcqOption(QA_04, 22, "5/8");
  checkMcqOption(QA_04, 23, fmtFrac(recurringToFrac(0, "", "27")));
  let q24 = [1, 1];
  for (let k = 2; k <= 19; k++) q24 = reduceFrac(q24[0] * (k + 1), q24[1] * k);
  checkMcqOption(QA_04, 24, fmtFrac(q24));
}
