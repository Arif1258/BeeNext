import assert from "node:assert/strict";

const FACT = (n) => {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
};
const NPR = (n, r) => FACT(n) / FACT(n - r);
const NCR = (n, r) => {
  if (r < 0 || r > n) return 0;
  return FACT(n) / (FACT(r) * FACT(n - r));
};
const GCD = (a, b) => {
  let x = Math.abs(a), y = Math.abs(b);
  while (y) { [x, y] = [y, x % y]; }
  return x;
};
const FRAC = (num, den) => {
  const g = GCD(num, den);
  return `${num / g}/${den / g}`;
};

const QA_19 = {
  filename: "QA_19_Permutations_and_Combinations.pdf",
  moduleTag: "MODULE 19",
  folderLabel: "19. Perm & Comb",
  title: "Permutations and Combinations",
  subtitle: "Count arrangements, selections, constraints, and circular seating accurately from first principles.",
  keyOutcomes: [
    "Choose cleanly between addition (OR) and multiplication (AND) counting rules",
    "Distinguish permutations (order matters) from combinations (order does not matter)",
    "Handle repeated letters, leading-zero traps, and digit divisibility conditions",
    "Apply the bundle method for 'together' and the gap method for 'never together'",
    "Solve circular tables, necklaces, committee constraints, handshakes, and diagonals",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Turn messy listing problems into fast, guaranteed counting steps.",
    },
    {
      type: "text",
      text: "Imagine choosing a **3-digit ATM PIN** or picking **3 teammates** out of 10 friends. Listing every single possibility by hand quickly becomes impossible. **Permutations and Combinations (P&C)** gives us structured rules to count every valid outcome exactly once - without missing a case or counting the same case twice.",
    },
    {
      type: "heading",
      text: "Fundamental Principles of Counting",
      red: true,
    },
    {
      type: "bullets",
      items: [
        "**Multiplication Principle (AND - sequential tasks):** If task A can be done in `m` ways **AND** then task B can be done in `n` ways, both together take ==m × n== ways. *Example:* 3 shirts AND 2 trousers give `3 × 2 = 6` full outfits.",
        "**Addition Principle (OR - separate cases):** If task A can be done in `m` ways **OR** mutually exclusive task B can be done in `n` ways (never both at once), either takes ==m + n== ways. *Example:* Travel by 3 bus routes OR 2 train routes gives `3 + 2 = 5` ways.",
        "**Factorial Notation (`n!`):** `n!` means multiplying every counting number from `n` down to `1`: `n! = n × (n - 1) × ... × 2 × 1`.",
        "**Why `0! = 1`:** By pattern, `n! = n × (n - 1)!`. Putting `n = 1` gives `1! = 1 × 0!`, which forces ==0! to be 1==. Conceptually, there is exactly `1` way to arrange zero objects: leave the shelf empty.",
      ],
    },
    {
      type: "table",
      headers: ["n", "0!", "1!", "2!", "3!", "4!", "5!", "6!", "7!", "8!"],
      rows: [["Value", "1", "1", "2", "6", "24", "120", "720", "5,040", "40,320"]],
      colWidths: [1.2, 0.7, 0.7, 0.7, 0.7, 0.8, 0.9, 0.9, 1.1, 1.2],
      fullWidth: true,
      fontSize: 7.5,
    },
    {
      type: "diagram",
      kind: "flow",
      title: "Quick Decision Map: Which Counting Formula Should I Use?",
      note: "Always pause and ask two questions first: (1) Does changing the order create a different outcome? (2) Are any items repeated or seated in a circle?",
      height: 68,
      fullWidth: true,
      steps: [
        { tag: "STEP 1", title: "List the Task", sub: "Break into AND / OR cases" },
        { tag: "STEP 2", title: "Order Matters?", sub: "YES -> Permute | NO -> Choose", highlight: true },
        { tag: "STEP 3", title: "Check Repeats", sub: "Divide by p!q! or use n^r" },
        { tag: "STEP 4", title: "Line or Circle?", sub: "Line: n! | Circle: (n-1)!", highlight: true },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Understand why each formula divides or multiplies - never memorize blindly.",
    },
    {
      type: "table",
      headers: ["Feature", "Permutation (nPr)", "Combination (nCr)"],
      rows: [
        ["Core Meaning", "Selection + Arrangement", "Selection Only (Grouping)"],
        ["Does Order Matter?", "YES: AB and BA are different", "NO: AB and BA are the same group"],
        ["Everyday Keywords", "Arrange, seat, rank, code, PIN, word", "Select, choose, team, committee, handshake"],
        ["Formula", "n! / (n - r)!", "n! / (r! × (n - r)!)"],
        ["Example (from A,B,C pick 2)", "AB, BA, AC, CA, BC, CB (6 ways)", "AB, AC, BC (3 ways)"],
        ["Exact Link", "nPr = nCr × r! (arrange after picking)", "nCr = nPr ÷ r! (remove order copies)"],
      ],
      colWidths: [1.9, 2.5, 2.5],
      fullWidth: true,
      fontSize: 7.45,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Linear Permutation (Distinct)",
          formula: "nPr = n! / (n - r)!   |   All n items: nPn = n!",
          why: "You have `n` choices for slot 1, `(n - 1)` for slot 2, down to `(n - r + 1)` for slot `r`. That truncated product equals `n! / (n - r)!`.",
        },
        {
          name: "Combination & Complementary Rule",
          formula: "nCr = n! / (r! × (n - r)!)   |   nCr = nC(n - r)",
          why: "Each group of `r` people can be rearranged in `r!` ways inside itself, so we divide `nPr` by `r!`. Picking `r` items to keep is identical to picking `(n - r)` items to leave out (`10C8 = 10C2 = 45`).",
        },
        {
          name: "Permutations with Identical Objects",
          formula: "Ways = n! / (p! × q! × r! ...)",
          why: "If `p` letters are identical (like the three `S`s), swapping them produces zero new words. Dividing by `p!` cancels those identical duplicates.",
        },
        {
          name: "Arrangements with Repetition Allowed",
          formula: "Ways = n^r",
          why: "When items can be reused (like PIN digits or letters in a password), every one of the `r` slots independently has all `n` choices.",
        },
        {
          name: "Circular Arrangements & Necklaces",
          formula: "Table (clockwise != anticlockwise): (n - 1)!   |   Necklace/Garland: (n - 1)! / 2",
          why: "Rotating a circle shifts everyone without changing who sits beside whom, so we **fix 1 item** and arrange the remaining `(n - 1)`. A necklace can also be flipped upside down, making clockwise and anticlockwise look identical, so we divide by `2`.",
        },
        {
          name: "Handshakes, Diagonals & Non-Empty Subsets",
          formula: "Handshakes = n(n - 1)/2 = nC2  |  Diagonals = n(n - 3)/2  |  Subsets = 2^n - 1",
          why: "One handshake needs 2 people (`nC2`). An `n`-sided polygon has `nC2` total point pairs, minus its `n` outer sides = `n(n - 3)/2` diagonals. Each of `n` distinct items is either picked or skipped (`2^n` ways), minus `1` empty choice.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Master the exact patterns tested across placement and aptitude assessments.",
    },
    {
      type: "heading",
      text: "Type A: Digit & Word Formation",
    },
    {
      type: "bullets",
      items: [
        "**Leading-Zero Trap:** A 3-digit number **cannot start with `0`**. Always fill the leftmost (highest place value) slot first, or fill the restricted condition slot (even/odd/divisible by 5) before filling the remaining slots.",
        "**Even/Odd/Divisible by 5:** Fill the **units digit first**. For an even number containing `0` without repetition, **split into 2 cases**: Case 1 ends in `0`, Case 2 ends in another even digit (so `0` is still blocked from the first slot!).",
        "**Repeated Letters:** Count total letters `n`, then list the frequency of every repeated letter (`p, q, ...`). Compute `n! / (p! q! ...)`. Single-occurrence letters contribute `1! = 1`.",
      ],
    },
    {
      type: "heading",
      text: "Type B: Bundle (String) Method vs Gap Method",
    },
    {
      type: "text",
      text: "**1. Always Together -> Bundle Method:** Tie the items that must stay together into **1 super-block** using a string. Count arrangements of `(remaining items + 1 bundle)`, then **multiply by the internal arrangements** inside the bundle. *Remember:* if `k` items inside the bundle contain repeats, divide internal arrangements by their duplicate factorials too.",
    },
    {
      type: "text",
      text: "**2. Never Together -> Gap Method:** First arrange the **unrestricted** `m` items in `m!` ways. They create ==m + 1 gaps== (including both outer ends!). Now place `k` restricted items into those gaps in `(m + 1)Pk` ways (or `(m + 1)Ck` if identical). Total = `m! × (m + 1)Pk`. Note: `k` must satisfy `k <= m + 1`, otherwise the answer is `0`.",
    },
    {
      type: "diagram",
      kind: "linearSeat",
      title: "Visualizing the Gap Method: 3 Boys (B1-B3) Create 4 Gaps for Girls",
      note: "Seat the 3 boys first (3! = 6 ways). Placing 2 girls in ANY 2 of the 4 red gap boxes (4P2 = 12 ways) guarantees they never sit side by side: 6 × 12 = 72 ways.",
      height: 82,
      fullWidth: true,
      rows: [
        {
          label: "GAP SLOTS",
          seats: [
            { pos: "Gap 1", name: "G?", highlight: true },
            { pos: "Fixed", name: "B1" },
            { pos: "Gap 2", name: "G?", highlight: true },
            { pos: "Fixed", name: "B2" },
            { pos: "Gap 3", name: "G?", highlight: true },
            { pos: "Fixed", name: "B3" },
            { pos: "Gap 4", name: "G?", highlight: true },
          ],
        },
      ],
    },
    {
      type: "heading",
      text: "Type C: Committees, Circles & Geometry",
    },
    {
      type: "bullets",
      items: [
        "**Committees with 'At Least' / 'At Most':** Split into clean mutually exclusive cases and **add** them (`OR`). Shortcut: when only one unwanted case exists (e.g., 'at least 1 woman'), compute ==Total - (0 women)== instead of adding 4 cases!",
        "**Always Include / Never Include:** If `p` specific people must be included in an `r`-member team from `n`, lock them in first and select `(r - p)` from `(n - p)`. If `q` must be excluded, drop them first and pick `r` from `(n - q)`.",
        "**Collinear Points in Geometry:** Out of `n` points where `k` lie on one straight line: **straight lines** = `nC2 - kC2 + 1` (the `+1` restores the single line connecting those `k` collinear points); **triangles** = `nC3 - kC3` (collinear points form zero triangles, so no `+1`).",
        "**Dictionary Rank Intuition:** List distinct letters in alphabetical order. For each position from left to right, count how many smaller unused letters could sit there, multiply by `(remaining positions)!`, and finally add **`+1`** for the word itself.",
      ],
    },
    {
      type: "diagram",
      kind: "circularSeat",
      title: "Circular Seating: Fix 1 Seat to Remove Rotational Duplicates",
      note: "Rotating everyone one seat clockwise gives the exact same circular neighbors. Fixing A at the top leaves 5 open positions (P1-P5) for B, C, D, E, F -> 5! = 120 distinct seating arrangements.",
      height: 178,
      fullWidth: true,
      centerLabel: "(n-1)! = 5!",
      facing: "in",
      seats: [
        { name: "A", sub: "Fixed", highlight: true },
        { name: "B", sub: "P1" },
        { name: "C", sub: "P2" },
        { name: "D", sub: "P3" },
        { name: "E", sub: "P4" },
        { name: "F", sub: "P5" },
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six graded problems walking through Easy, Medium, and Hard exam reasoning.",
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "3-Digit Even Numbers (No Zero Present)",
          level: "Easy",
          q: "How many 3-digit **even** numbers can be formed from the digits `{1, 2, 3, 4, 5}` without repetition?",
          steps: [
            "Step 1: Fill the **units digit** first (most restricted). Even choices are `{2, 4}` -> **2 ways**.",
            "Step 2: Fill the **hundreds digit** from the remaining 4 digits -> **4 ways**.",
            "Step 3: Fill the **tens digit** from the remaining 3 digits -> **3 ways**.",
            "Step 4: Multiply (sequential AND steps): `2 × 4 × 3 = 24`.",
          ],
          ans: "24 numbers",
        },
        {
          title: "Committee with 'At Least 2 Women'",
          level: "Easy",
          q: "A team of 3 is to be chosen from 6 men and 4 women so that it has **at least 2 women**. How many ways?",
          steps: [
            "Step 1: List valid disjoint cases for `(women, men)` totaling 3:",
            "  - Case 1 (2 women, 1 man): `4C2 × 6C1 = 6 × 6 = 36` ways.",
            "  - Case 2 (3 women, 0 men): `4C3 × 6C0 = 4 × 1 = 4` ways.",
            "Step 2: Add the two cases (OR rule): `36 + 4 = 40`.",
          ],
          ans: "40 ways",
        },
        {
          title: "Arranging a Word with Repeated Letters",
          level: "Medium",
          q: "In how many distinct ways can the letters of the word **BALLOON** be arranged?",
          steps: [
            "Step 1: Count total letters: `B, A, L, L, O, O, N` -> `n = 7`.",
            "Step 2: Count repeats: `L` appears **2** times, `O` appears **2** times; B, A, N appear once each.",
            "Step 3: Apply identical-objects formula: `7! / (2! × 2!) = 5040 / (2 × 2) = 5040 / 4 = 1260`.",
          ],
          ans: "1,260 distinct ways",
        },
        {
          title: "Row Seating: Together vs Never Together",
          level: "Medium",
          q: "In how many ways can 4 boys and 3 girls sit in a row if **(a)** all 3 girls sit together, and **(b)** no two girls sit together?",
          steps: [
            "Part (a) - Bundle Method: Tie the 3 girls into 1 block. Now arrange `4 boys + 1 block = 5` items in `5! = 120` ways. Arrange the 3 girls inside their block in `3! = 6` ways. Total = `120 × 6 = 720`.",
            "Part (b) - Gap Method: Seat the 4 boys first in `4! = 24` ways. They create `4 + 1 = 5` gaps (`_ B _ B _ B _ B _`). Place 3 girls in 3 of those 5 gaps in `5P3 = 5 × 4 × 3 = 60` ways.",
            "Total for (b) = `24 × 60 = 1440`.",
          ],
          ans: "(a) 720 ways  |  (b) 1,440 ways",
        },
        {
          title: "Circular Table Constraint vs Necklace",
          level: "Hard",
          q: "Find **(a)** ways to seat 6 people around a circular table if A and B **must sit together**, and **(b)** ways to string 6 distinct beads into a necklace.",
          steps: [
            "Part (a): Bundle A and B into 1 super-person. Now we have `4 others + 1 bundle = 5` units around a **circle** -> `(5 - 1)! = 4! = 24` ways.",
            "Inside the bundle, A and B can swap places in `2! = 2` ways (`AB` or `BA`). Total = `24 × 2 = 48`.",
            "Part (b): A necklace has no fixed start AND can be flipped over, so `(6 - 1)! / 2 = 120 / 2 = 60`.",
          ],
          ans: "(a) 48 ways  |  (b) 60 necklaces",
        },
        {
          title: "Lines and Triangles with Collinear Points",
          level: "Hard",
          q: "Out of 10 points in a plane, exactly 4 points are collinear (no other 3 lie on a line). Find the number of **(a)** straight lines and **(b)** triangles formed.",
          steps: [
            "Part (a) - Lines: Without restriction, 10 points give `10C2 = 45` lines. The 4 collinear points would give `4C2 = 6` pairs, which actually lie on only **1** line. Lines = `45 - 6 + 1 = 40`.",
            "Part (b) - Triangles: `10C3 = (10 × 9 × 8) / 6 = 120`. Subtract `4C3 = 4` flat triples on the line (no `+1` here!). Triangles = `120 - 4 = 116`.",
          ],
          ans: "(a) 40 lines  |  (b) 116 triangles",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Build speed while sidestepping the traps that cost easy marks.",
    },
    {
      type: "callout",
      title: "Speed Shortcuts",
      items: [
        "**Shrink `r` with Symmetry:** Never compute `12C10` directly - rewrite it as `12C2 = (12 × 11) / 2 = 66`.",
        "**Multiply Only After Canceling:** Write `9C3` as `(9 × 8 × 7) / (3 × 2 × 1)` and cancel before multiplying to avoid huge factorials.",
        "**Complement Trick for 'At Least One':** Always check whether `Total - None` is faster than summing 3 or 4 separate cases.",
        "**Fill Restricted Slots First:** Leading digits, even/odd endings, and fixed seats come before free slots.",
        "**Quick Sanity Check on Words:** Check that the sum of frequencies matches `n` before dividing by `p! q!`.",
      ],
    },
    {
      type: "callout",
      title: "Common Mistakes to Avoid",
      redBorder: true,
      items: [
        "**Trap 1 - 'Total - Together' for 3+ Items:** Subtracting 'all 3 together' from total gives *'not all 3 together'* (still allows 2 together!). For **no two together**, always use the ==Gap Method==.",
        "**Trap 2 - Leading Zero:** Forgetting that `042` is a 2-digit number, not a 3-digit number.",
        "**Trap 3 - Forgetting Internal Swaps:** In the Bundle Method, locking 3 people together creates `3!` internal orders - do not drop that multiplier!",
        "**Trap 4 - Confusing Table with Necklace:** Seated people have left vs right hands -> `(n - 1)!`. Beads on a necklace can flip -> `(n - 1)! / 2`.",
        "**Trap 5 - Adding `+1` for Triangles:** Only **lines** add back `+1` for collinear points; **triangles** never do.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      headers: ["Counting Situation", "Formula / Method", "Key Mental Check"],
      rows: [
        ["Order matters, distinct items", "nPr = n! / (n - r)!", "Different sequences count separately (PINs, ranks)"],
        ["Order ignored, distinct items", "nCr = n! / [r! (n - r)!]", "Use symmetry nCr = nC(n-r) to shrink r"],
        ["Permute n items with repeats p, q", "n! / (p! q!)", "Ensure frequencies sum to n"],
        ["Items MUST sit together", "Bundle Method: (n - k + 1)! × k!", "Do not forget internal k! swaps inside bundle"],
        ["No two restricted items adjacent", "Gap Method: (m)! × (m + 1)Pk", "Use for 3+ restricted items instead of Total - Together"],
        ["Circular table vs flip-able necklace", "(n - 1)! vs (n - 1)! / 2", "People distinguish L/R; beads flip identically"],
      ],
      colWidths: [34, 34, 32],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "What is the exact value of `0! + 3! + 4!`?",
      options: ["29", "31", "30", "36"],
      ans: "B",
      sol: "Compute each factorial carefully: `0! = 1`, `3! = 3 × 2 × 1 = 6`, and `4! = 4 × 3 × 2 × 1 = 24`. Add them: `1 + 6 + 24 = 31`.",
    },
    {
      level: "Easy",
      q: "Evaluate the permutation `6P2`.",
      options: ["12", "15", "30", "36"],
      ans: "C",
      sol: "Using `nPr = n! / (n - r)!`, we get `6P2 = 6! / 4! = 6 × 5 = 30`. (Note: `15` is `6C2`, where order is ignored.)",
    },
    {
      level: "Easy",
      q: "Evaluate the combination `7C3`.",
      options: ["35", "42", "70", "210"],
      ans: "A",
      sol: "`7C3 = (7 × 6 × 5) / (3 × 2 × 1)`. Cancel `3 × 2 = 6` in numerator and denominator, leaving `7 × 5 = 35`.",
    },
    {
      level: "Easy",
      q: "A traveler has 4 shirts, 3 pairs of trousers, and 2 pairs of shoes. How many different complete outfits can be worn?",
      options: ["9", "12", "18", "24"],
      ans: "D",
      sol: "Wearing one shirt AND one pair of trousers AND one pair of shoes are sequential stages. By the multiplication principle: `4 × 3 × 2 = 24` outfits.",
    },
    {
      level: "Easy",
      q: "In how many ways can all the letters of the word **TABLE** be arranged?",
      options: ["60", "120", "24", "720"],
      ans: "B",
      sol: "The word `TABLE` has 5 distinct letters (`T, A, B, L, E`) with zero repeats. Arrangements = `5! = 5 × 4 × 3 × 2 × 1 = 120`.",
    },
    {
      level: "Easy",
      q: "At a meetup, 9 friends each shake hands with every other friend exactly once. How many handshakes take place?",
      options: ["72", "45", "36", "18"],
      ans: "C",
      sol: "One handshake needs any 2 distinct friends, and order does not matter (A shaking B equals B shaking A). Ways = `9C2 = (9 × 8) / 2 = 36`.",
    },
    {
      level: "Easy",
      q: "How many diagonals does a regular octagon (8-sided polygon) have?",
      options: ["20", "28", "16", "24"],
      ans: "A",
      sol: "Using diagonals = `n(n - 3) / 2` with `n = 8`: `8 × (8 - 3) / 2 = (8 × 5) / 2 = 20`. (Equivalently, `8C2 - 8 = 28 - 8 = 20`.)",
    },
    {
      level: "Medium",
      q: "How many distinct words (with or without meaning) can be formed using all letters of **APPLE**?",
      options: ["120", "30", "24", "60"],
      ans: "D",
      sol: "`APPLE` has `n = 5` letters, where `P` repeats twice. Divide out the 2 identical swaps: `5! / 2! = 120 / 2 = 60`.",
    },
    {
      level: "Medium",
      q: "How many 3-digit numbers can be formed using `{0, 2, 4, 6, 8}` **without repetition**?",
      options: ["60", "48", "64", "36"],
      ans: "B",
      sol: "A 3-digit number cannot start with `0`. Fill hundreds digit: 4 choices (`2, 4, 6, 8`). Tens digit: 4 remaining choices (now `0` is allowed!). Units digit: 3 remaining choices. Total = `4 × 4 × 3 = 48`.",
    },
    {
      level: "Medium",
      q: "How many 3-digit **odd** numbers can be formed using `{1, 2, 3, 4, 5, 6}` **with repetition allowed**?",
      options: ["72", "96", "108", "60"],
      ans: "C",
      sol: "Units digit must be odd (`1, 3, 5`) -> 3 choices. Since repetition is allowed, hundreds digit has 6 choices and tens digit has 6 choices. Total = `6 × 6 × 3 = 108`.",
    },
    {
      level: "Medium",
      q: "In how many ways can 5 people sit in a straight row so that A and B **always sit together**?",
      options: ["48", "24", "96", "60"],
      ans: "A",
      sol: "Bundle A and B as 1 block. Now arrange `3 others + 1 block = 4` units in `4! = 24` ways. Inside the block, A and B can swap in `2! = 2` ways. Total = `24 × 2 = 48`.",
    },
    {
      level: "Medium",
      q: "In how many ways can 4 boys and 2 girls stand in a row so that the **2 girls never stand together**?",
      options: ["240", "360", "504", "480"],
      ans: "D",
      sol: "Method 1 (Gap): Arrange 4 boys in `4! = 24` ways, creating 5 gaps. Place 2 girls in `5P2 = 5 × 4 = 20` ways -> `24 × 20 = 480`. Method 2 (Total - Together): `6! - 5! × 2! = 720 - 240 = 480`.",
    },
    {
      level: "Medium",
      q: "How many arrangements of the word **ORANGE** keep all **vowels together**?",
      options: ["72", "144", "120", "288"],
      ans: "B",
      sol: "Vowels are `O, A, E` (3 distinct letters); consonants are `R, N, G` (3 distinct letters). Tie `(OAE)` into 1 bundle -> arrange 4 units (`R, N, G, [OAE]`) in `4! = 24` ways. Arrange vowels inside in `3! = 6` ways. Total = `24 × 6 = 144`.",
    },
    {
      level: "Medium",
      q: "A committee of 4 is formed from 5 men and 4 women. How many committees contain **exactly 2 men and 2 women**?",
      options: ["45", "50", "60", "120"],
      ans: "C",
      sol: "Pick 2 men out of 5 (`5C2 = 10`) AND 2 women out of 4 (`4C2 = 6`). Multiply: `10 × 6 = 60` committees.",
    },
    {
      level: "Medium",
      q: "In how many distinct ways can 7 guests be seated around a circular dining table?",
      options: ["720", "5,040", "360", "120"],
      ans: "A",
      sol: "Around a circular table, clockwise and anticlockwise orders are distinct, so fix 1 guest and arrange the remaining 6: `(7 - 1)! = 6! = 720`.",
    },
    {
      level: "Medium",
      q: "In how many distinct ways can 7 different colored beads be threaded to make a necklace?",
      options: ["720", "5,040", "120", "360"],
      ans: "D",
      sol: "A necklace can be flipped over, so clockwise and anticlockwise versions are identical. Ways = `(7 - 1)! / 2 = 6! / 2 = 720 / 2 = 360`.",
    },
    {
      level: "Hard",
      q: "From 6 boys and 4 girls, a team of 4 is selected containing **at least 3 girls**. How many valid teams exist?",
      options: ["24", "25", "45", "210"],
      ans: "B",
      sol: "Split into disjoint cases: (3 girls, 1 boy) -> `4C3 × 6C1 = 4 × 6 = 24`; (4 girls, 0 boys) -> `4C4 × 6C0 = 1 × 1 = 1`. Total = `24 + 1 = 25`.",
    },
    {
      level: "Hard",
      q: "How many distinct permutations can be made using all letters of the word **STATISTICS**?",
      options: ["100,800", "25,200", "50,400", "30,240"],
      ans: "C",
      sol: "Count letters: `S` = 3, `T` = 3, `I` = 2, `A` = 1, `C` = 1 (total `n = 10`). Permutations = `10! / (3! × 3! × 2!) = 3,628,800 / (6 × 6 × 2) = 3,628,800 / 72 = 50,400`.",
    },
    {
      level: "Hard",
      q: "How many 4-digit numbers **greater than 4,000** can be formed from `{2, 3, 4, 5, 6}` without repetition?",
      options: ["72", "48", "96", "120"],
      ans: "A",
      sol: "For the number to exceed 4,000 (with no zeros and distinct digits), the thousands digit must be `4, 5,` or `6` -> **3 choices**. Fill the remaining 3 positions from the remaining 4 digits in `4P3 = 4 × 3 × 2 = 24` ways. Total = `3 × 24 = 72`.",
    },
    {
      level: "Hard",
      q: "In how many ways can 5 boys and 3 girls sit in a row such that **no two girls sit together**?",
      options: ["4,320", "7,200", "36,000", "14,400"],
      ans: "D",
      sol: "Use the Gap Method! Arrange the 5 boys first in `5! = 120` ways. They create `5 + 1 = 6` gaps. Place 3 girls into 3 gaps in `6P3 = 6 × 5 × 4 = 120` ways. Total = `120 × 120 = 14,400`.",
    },
    {
      level: "Hard",
      q: "There are 8 points in a plane, exactly 3 of which are collinear. How many distinct **triangles** can be formed using them?",
      options: ["56", "53", "55", "25"],
      ans: "C",
      sol: "Any 3 non-collinear points form a triangle: `8C3 = (8 × 7 × 6) / 6 = 56`. Subtract the 1 degenerate triple formed by the 3 collinear points (`3C3 = 1`). Total = `56 - 1 = 55`.",
    },
    {
      level: "Hard",
      q: "A student has 6 distinct books on a desk. In how many ways can the student select **at least 1 book** to carry?",
      options: ["64", "63", "31", "62"],
      ans: "B",
      sol: "Each of the 6 books has 2 choices (take or leave), giving `2^6 = 64` total subsets. Subtract the 1 case where zero books are selected: `64 - 1 = 63` ways.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      headers: ["Situation", "Formula", "Quick Cue"],
      rows: [
        ["Arrange r of n (distinct)", "nPr = n! / (n - r)!", "Order matters, no repeat"],
        ["Choose r of n (group)", "nCr = n! / (r!(n - r)!)", "Order ignored; nCr = nC(n-r)"],
        ["Identical objects", "n! / (p! q! ...)", "Divide out duplicate swaps"],
        ["Always together", "(n - k + 1)! × k!", "Bundle into 1 super-block"],
        ["Never together", "m! × (m + 1)Pk", "Seat m free items -> m+1 gaps"],
        ["Circle / Necklace", "(n - 1)!  /  (n - 1)! ÷ 2", "Fix 1 seat; flip necklace ÷ 2"],
        ["Handshakes / Diagonals", "n(n - 1)/2  |  n(n - 3)/2", "Polygon sides subtracted"],
      ],
      colWidths: [1.9, 2.2, 2.3],
      fullWidth: true,
      fontSize: 7.4,
    },
    {
      type: "callout",
      title: "3-Second Pre-Answer Check",
      text: "Before picking an option, ask: **(1)** Did I exclude leading `0`? **(2)** If bundled, did I multiply by `k!`? **(3)** Did I use the Gap Method instead of `Total - Together` when 3+ items must stay apart? **(4)** Is it a necklace (divide by 2) or seated table?",
      fullWidth: true,
    },
  ],
};

const QA_20 = {
  filename: "QA_20_Probability.pdf",
  moduleTag: "MODULE 20",
  folderLabel: "20. Probability",
  title: "Probability",
  subtitle: "Master sample spaces, coins, dice sums, 52-card decks, replacement, Venn rules, and conditional probability.",
  keyOutcomes: [
    "Build exact sample spaces and apply P(E) = favorable / total and complement 1 - P(E)",
    "Recall two-dice sum frequencies (2 to 12) and the full 52-card deck layout instantly",
    "Distinguish draws with replacement vs without replacement (and simultaneous nCr draws)",
    "Separate mutually exclusive events from independent events without confusing formulas",
    "Solve 'at least one', union (OR), and basic conditional probability P(A | B) questions",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Measure uncertainty cleanly on a scale from 0 (impossible) to 1 (certain).",
    },
    {
      type: "text",
      text: "**Probability** measures how likely an event is to happen when outcomes occur by chance. Think of it as the **share of fair outcomes** that satisfy your target condition. An impossible event (rolling `7` on a standard 6-sided die) has probability ==0==; a sure event (rolling `1` to `6`) has probability ==1==.",
    },
    {
      type: "diagram",
      kind: "numberLine",
      title: "The Probability Scale: Every Valid Answer Must Lie Between 0 and 1",
      note: "If your calculation ever produces a negative number or a number greater than 1 (like 23/20), stop immediately - you forgot to subtract the overlap or flipped numerator and denominator!",
      height: 76,
      fullWidth: true,
      ticks: [
        { label: "0", topLabel: "Impossible", highlight: true },
        { label: "0.25", topLabel: "Unlikely" },
        { label: "0.50", topLabel: "Even Chance", highlight: true },
        { label: "0.75", topLabel: "Likely" },
        { label: "1", topLabel: "Certain", highlight: true },
      ],
      jumps: [
        { from: 0, to: 2, label: "P(E) < 0.5" },
        { from: 2, to: 4, label: "P(E) > 0.5", highlight: true },
      ],
    },
    {
      type: "bullets",
      items: [
        "**Random Experiment:** A repeatable action whose exact outcome cannot be predicted beforehand (tossing a coin, rolling a die, drawing a card).",
        "**Sample Space (`S`):** The complete set of ALL possible outcomes. *Example:* 1 coin -> `{H, T}`, so `n(S) = 2`.",
        "**Event (`E`):** Any subset of `S` we care about. *Example:* Getting a prime on a die -> `E = {2, 3, 5}`, `n(E) = 3`.",
        "**Odds in Favor vs Odds Against:** If **odds in favor** are `a : b`, then `P(E) = a / (a + b)` (favorable : unfavorable). If **odds against** are `b : a`, unfavorable comes first, so `P(E)` is still `a / (a + b)`!",
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Five core laws handle virtually every placement probability problem.",
    },
    {
      type: "formulas",
      items: [
        {
          name: "Classical Definition & Complement Rule",
          formula: "P(E) = n(E) / n(S)    |    P(not E) = 1 - P(E)",
          why: "When all outcomes are equally likely, probability is the favorable fraction. Since an event either happens or does not, `P(E) + P(not E) = 1`. Use `1 - P(none)` for every **at least one** question!",
        },
        {
          name: "Addition Rule (Union: A OR B)",
          formula: "P(A or B) = P(A) + P(B) - P(A and B)",
          why: "Adding `P(A)` and `P(B)` counts their overlap `P(A and B)` **twice**, so subtract it once. If A and B are **mutually exclusive** (cannot happen together), `P(A and B) = 0`.",
        },
        {
          name: "Multiplication Rule (Intersection: A AND B)",
          formula: "Independent: P(A and B) = P(A) × P(B)   |   General: P(A and B) = P(A) × P(B | A)",
          why: "Think sequentially: first event A happens with probability `P(A)`, and given A happened, B follows with probability `P(B | A)`. For independent events (like two separate coins), A never affects B, so `P(B | A) = P(B)`.",
        },
        {
          name: "Conditional Probability (A Given B)",
          formula: "P(A | B) = P(A and B) / P(B) = n(A and B) / n(B)   (where P(B) > 0)",
          why: "Once you are **told** event B definitely happened, the universe shrinks from `S` down to just `B`!",
        },
      ],
    },
    {
      type: "diagram",
      kind: "venn",
      title: "Venn View of Probability Rules",
      note: "Left: overlapping events require subtracting the center once. Middle: disjoint (mutually exclusive) events share zero outcomes. Right: when A is a subset of B, P(A and B) = P(A) and P(A) <= P(B).",
      height: 118,
      fullWidth: true,
      panels: [
        { kind: "overlap", labels: ["A", "B"], mid: "A & B", caption: "P(A)+P(B)-P(A&B)" },
        { kind: "disjoint", labels: ["A", "B"], caption: "Mutually Exclusive: 0 overlap" },
        { kind: "subset", labels: ["A", "B"], caption: "Subset: P(A) <= P(B)" },
      ],
    },
    {
      type: "table",
      headers: ["Concept", "Mutually Exclusive Events", "Independent Events"],
      rows: [
        ["Plain-English Meaning", "Cannot happen at the same time", "One happening does NOT change the other's chance"],
        ["Key Formula", "P(A and B) = 0", "P(A and B) = P(A) × P(B)"],
        ["Union P(A or B)", "P(A) + P(B)", "P(A) + P(B) - P(A) × P(B)"],
        ["Classic Example", "Single die rolling 2 vs rolling 5", "Coin toss giving H and die rolling 6"],
      ],
      colWidths: [1.6, 2.5, 2.7],
      fullWidth: true,
      fontSize: 7.4,
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Master coins, two-dice sums, the 52-card deck, balls in bags, and years.",
    },
    {
      type: "heading",
      text: "Coins & Two-Dice Sum Distribution",
    },
    {
      type: "text",
      text: "Tossing `n` fair coins gives **`2^n`** equally likely outcomes: 1 coin = 2, 2 coins = 4 (`HH, HT, TH, TT`), 3 coins = 8 (`HHH, HHT, HTH, THH, HTT, THT, TTH, TTT`). Rolling `n` fair dice gives **`6^n`** outcomes (2 dice = **36** pairs).",
    },
    {
      type: "table",
      headers: ["Sum (2 Dice)", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
      rows: [
        ["Ways (of 36)", "1", "2", "3", "4", "5", "6", "5", "4", "3", "2", "1"],
        ["Probability", "1/36", "1/18", "1/12", "1/9", "5/36", "1/6", "5/36", "1/9", "1/12", "1/18", "1/36"],
      ],
      colWidths: [1.6, 0.55, 0.62, 0.62, 0.58, 0.62, 0.58, 0.62, 0.58, 0.62, 0.62, 0.62],
      fullWidth: true,
      fontSize: 7.25,
    },
    {
      type: "diagram",
      kind: "dice",
      title: "Two Fair Dice Visual Check: Pairs Add symmetrically Around Sum = 7",
      note: "Notice the peak at Sum = 7 (6 ways: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1) and the symmetric triangle slope 1-2-3-4-5-6-5-4-3-2-1.",
      height: 98,
      fullWidth: true,
      dice: [
        { front: 1, top: 6, right: 2, label: "1+6 = 7" },
        { front: 2, top: 5, right: 3, label: "2+5 = 7" },
        { front: 3, top: 4, right: 1, label: "3+4 = 7" },
        { front: 6, top: 6, right: 4, label: "Max: 6+6 = 12" },
      ],
    },
    {
      type: "heading",
      text: "Standard 52-Card Deck Complete Breakdown",
      red: true,
    },
    {
      type: "table",
      headers: ["Suit", "Color", "Total Cards", "Face Cards (J,Q,K)", "Number Cards (2-10)", "Aces"],
      rows: [
        ["Spades", "Black", "13", "3 (J, Q, K)", "9 (2 to 10)", "1 (A)"],
        ["Clubs", "Black", "13", "3 (J, Q, K)", "9 (2 to 10)", "1 (A)"],
        ["Hearts", "Red", "13", "3 (J, Q, K)", "9 (2 to 10)", "1 (A)"],
        ["Diamonds", "Red", "13", "3 (J, Q, K)", "9 (2 to 10)", "1 (A)"],
        ["DECK TOTAL", "26 Black / 26 Red", "52", "12 Face Cards", "36 Number Cards", "4 Aces"],
      ],
      colWidths: [1.3, 1.4, 1.0, 1.3, 1.4, 0.9],
      fullWidth: true,
      fontSize: 7.35,
    },
    {
      type: "bullets",
      items: [
        "**Crucial Card Fact:** **Ace is NOT a face card** (only Jack, Queen, King have human faces = **12** face cards). **Honors** = A, K, Q, J = **16** cards total (4 per suit).",
        "**With vs Without Replacement:** Drawing **with replacement** puts the first ball back, so total stays `N` on the 2nd draw (independent). Drawing **without replacement** shrinks total to `N - 1` (dependent) - and matches simultaneous `nCr` selection!",
        "**Order Trap in Mixed Draws:** Drawing '1 red and 1 blue' sequentially without replacement can happen as **(Red then Blue) OR (Blue then Red)**, so multiply by `2` (or use the cleaner `rC1 × bC1 / NC2` formula!).",
        "**Calendar Years:** A **non-leap year** has `365 days = 52 weeks + 1 odd day`, so P(53 Mondays) is ==1/7==. A **leap year** has `366 days = 52 weeks + 2 consecutive odd days`, giving 7 pairs (`Mon-Tue` to `Sun-Mon`), so P(53 Mondays) is ==2/7==.",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six graded solutions showing every intermediate fraction and cancellation.",
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "Two-Dice Sum Events",
          level: "Easy",
          q: "Two fair dice are thrown simultaneously. Find the probability of getting **(a)** a sum of 8, and **(b)** a sum of 10 or more.",
          steps: [
            "Total equally likely outcomes: `n(S) = 6 × 6 = 36`.",
            "Part (a): Pairs summing to 8 -> `(2,6), (3,5), (4,4), (5,3), (6,2)` = **5 ways**. `P(sum = 8) = 5/36`.",
            "Part (b): Sum >= 10 means sum `10` (3 ways) OR `11` (2 ways) OR `12` (1 way) -> `3 + 2 + 1 = 6` ways. `P(sum >= 10) = 6/36 = 1/6`.",
          ],
          ans: "(a) 5/36  |  (b) 1/6",
        },
        {
          title: "Overlapping Card Event (Red OR King)",
          level: "Easy",
          q: "One card is drawn at random from a standard 52-card deck. What is the probability that it is **either a Red card OR a King**?",
          steps: [
            "Red cards: `26` -> `P(Red) = 26/52`. Kings: `4` -> `P(King) = 4/52`.",
            "Overlap (Red Kings: King of Hearts, King of Diamonds): `2` -> `P(Red AND King) = 2/52`.",
            "Addition rule: `P(Red OR King) = 26/52 + 4/52 - 2/52 = 28/52 = 7/13`.",
          ],
          ans: "7/13",
        },
        {
          title: "Drawing Balls Without Replacement",
          level: "Medium",
          q: "A bag has 5 red, 4 blue, and 3 green balls (12 total). Two balls are drawn **without replacement**. Find P(**both red**) and P(**1 red and 1 blue**).",
          steps: [
            "Total ways to choose 2 of 12 balls: `12C2 = (12 × 11) / 2 = 66`.",
            "Both red: `5C2 / 66 = 10/66 = 5/33`. (Sequential check: `(5/12) × (4/11) = 20/132 = 5/33`.)",
            "One red AND one blue: `(5C1 × 4C1) / 66 = 20/66 = 10/33`. (Sequential check: `2 × (5/12) × (4/11) = 10/33`.)",
          ],
          ans: "Both red: 5/33  |  1 red & 1 blue: 10/33",
        },
        {
          title: "Three Fair Coins",
          level: "Medium",
          q: "Three fair coins are tossed together. Find P(**at least 2 heads**) and P(**at most 1 head**).",
          steps: [
            "Sample space has `2^3 = 8` outcomes: `{HHH, HHT, HTH, THH, HTT, THT, TTH, TTT}`.",
            "At least 2 heads means 2 heads (3 ways) + 3 heads (1 way) = `4` ways -> `4/8 = 1/2`.",
            "Notice 'at most 1 head' is the exact complement of 'at least 2 heads': `1 - 1/2 = 1/2`.",
          ],
          ans: "At least 2 heads: 1/2  |  At most 1 head: 1/2",
        },
        {
          title: "Independent Problem Solvers",
          level: "Hard",
          q: "A, B, and C try a puzzle independently with solving probabilities `1/3`, `1/4`, and `1/5`. Find P(**at least one solves it**) and P(**exactly one solves it**).",
          steps: [
            "Failure probabilities: `P(A') = 2/3`, `P(B') = 3/4`, `P(C') = 4/5`.",
            "At least one solves = `1 - P(none solves) = 1 - (2/3)(3/4)(4/5) = 1 - 24/60 = 1 - 2/5 = 3/5`.",
            "Exactly one solves: `(1/3)(3/4)(4/5) + (2/3)(1/4)(4/5) + (2/3)(3/4)(1/5) = 12/60 + 8/60 + 6/60 = 26/60 = 13/30`.",
          ],
          ans: "At least one: 3/5  |  Exactly one: 13/30",
        },
        {
          title: "Conditional Probability from a Survey",
          level: "Hard",
          q: "Among 100 students, 60 like tea, 50 like coffee, and 20 like both. One student is picked randomly. Find **(a)** P(coffee | tea), and **(b)** P(neither tea nor coffee).",
          steps: [
            "Part (a): Given the student likes tea, the reduced sample space is `n(Tea) = 60`. Among them, `20` also like coffee. `P(Coffee | Tea) = 20/60 = 1/3`.",
            "Part (b): `n(Tea OR Coffee) = 60 + 50 - 20 = 90`. Students liking neither = `100 - 90 = 10`.",
            "So `P(neither) = 10/100 = 1/10`.",
          ],
          ans: "(a) 1/3  |  (b) 1/10",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Use symmetry, complements, and nCr to finish probability questions in seconds.",
    },
    {
      type: "callout",
      title: "Speed Shortcuts",
      items: [
        "**Memorize the Dice Triangle:** Ways for sums `2..12` go `1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1`. Notice sums adding to `14` (like `4` and `10`) always share the same count!",
        "**Always Use `1 - P(none)` for 'At Least One':** Saves computing multiple long branches on independent coin/target/solver problems.",
        "**Use `nCr` for Simultaneous Draws:** Writing `(rC1 × bC1) / NC2` automatically counts both orders `(RB and BR)` with zero chance of forgetting `× 2`.",
        "**Shrink the Denominator in Conditional Questions:** Read 'given that...' first and replace `n(S)` with the conditioned group immediately.",
      ],
    },
    {
      type: "callout",
      title: "Common Mistakes to Avoid",
      redBorder: true,
      items: [
        "**Trap 1 - Counting Ace as a Face Card:** Only **J, Q, K** are face cards (`12` total, NOT `16`).",
        "**Trap 2 - Forgetting the Overlap in 'OR':** `P(Red OR King)` is NOT `26/52 + 4/52`; subtract the `2` red kings!",
        "**Trap 3 - Confusing Mutually Exclusive with Independent:** Mutually exclusive means `P(A and B) = 0`; independent means `P(A and B) = P(A) × P(B)`. Two positive-probability events CANNOT be both!",
        "**Trap 4 - Missing Order in '1 Red, 1 Blue':** Multiplying `(5/12) × (4/11)` only counts Red FIRST then Blue. You must add Blue then Red (`× 2`)!",
        "**Trap 5 - Ignoring 'Without Replacement':** Always check whether the denominator drops from `N` to `N - 1`.",
      ],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "A fair 6-sided die is rolled once. What is the probability of getting a **prime number**?",
      options: ["1/3", "2/3", "1/2", "1/6"],
      ans: "C",
      sol: "Sample space `S = {1, 2, 3, 4, 5, 6}` (6 outcomes). Prime numbers are `{2, 3, 5}` (note: `1` is NOT prime!) -> 3 outcomes. `P = 3/6 = 1/2`.",
    },
    {
      level: "Easy",
      q: "If the probability that a machine passes inspection is `0.38`, what is the probability that it **does not** pass?",
      options: ["0.62", "0.38", "0.52", "0.72"],
      ans: "A",
      sol: "By the complement rule, `P(not E) = 1 - P(E) = 1 - 0.38 = 0.62`.",
    },
    {
      level: "Easy",
      q: "The **odds in favor** of a team winning a match are `3 : 5`. What is the probability that the team wins?",
      options: ["3/5", "5/8", "5/3", "3/8"],
      ans: "D",
      sol: "Odds in favor = favorable : unfavorable = `3 : 5`. Total equal parts = `3 + 5 = 8`. Probability of winning = `3/8`.",
    },
    {
      level: "Easy",
      q: "One card is drawn randomly from a standard 52-card deck. What is the probability of getting a **Queen**?",
      options: ["1/26", "1/13", "3/13", "1/4"],
      ans: "B",
      sol: "There are 4 Queens (one in each suit) out of 52 cards. `P(Queen) = 4/52 = 1/13`.",
    },
    {
      level: "Easy",
      q: "Two fair coins are tossed simultaneously. What is the probability of getting **exactly one Head**?",
      options: ["1/2", "1/4", "3/4", "1/3"],
      ans: "A",
      sol: "Sample space = `{HH, HT, TH, TT}` (4 outcomes). Favorable for exactly one head = `{HT, TH}` (2 outcomes). `P = 2/4 = 1/2`.",
    },
    {
      level: "Easy",
      q: "A bag contains 6 red, 4 blue, and 5 green balls. One ball is drawn at random. What is the probability that it is **not blue**?",
      options: ["4/15", "2/5", "1/3", "11/15"],
      ans: "D",
      sol: "Total balls = `6 + 4 + 5 = 15`. Non-blue balls = `6 + 5 = 11`. Thus `P(not blue) = 11/15`. (Check: `1 - 4/15 = 11/15`.)",
    },
    {
      level: "Easy",
      q: "Two fair dice are thrown together. What is the probability that the **sum of faces is 7**?",
      options: ["1/12", "5/36", "1/6", "7/36"],
      ans: "C",
      sol: "Favorable pairs = `(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)` -> 6 outcomes out of 36. `P(sum = 7) = 6/36 = 1/6`.",
    },
    {
      level: "Medium",
      q: "Three fair coins are tossed once. What is the probability of getting **at least 2 Heads**?",
      options: ["3/8", "1/2", "5/8", "7/8"],
      ans: "B",
      sol: "Total outcomes = `2^3 = 8`. Exactly 2 heads: `{HHT, HTH, THH}` (3 ways). Exactly 3 heads: `{HHH}` (1 way). Total favorable = `3 + 1 = 4`. `P = 4/8 = 1/2`.",
    },
    {
      level: "Medium",
      q: "Two fair dice are rolled. What is the probability that the **sum is at least 9**?",
      options: ["5/18", "1/6", "1/4", "7/36"],
      ans: "A",
      sol: "Sum >= 9 means sum 9 (4 ways) + sum 10 (3 ways) + sum 11 (2 ways) + sum 12 (1 way) = `10` favorable pairs out of 36. `P = 10/36 = 5/18`.",
    },
    {
      level: "Medium",
      q: "One card is drawn from a 52-card deck. What is the probability that it is a **black face card**?",
      options: ["3/13", "1/13", "2/13", "3/26"],
      ans: "D",
      sol: "Black suits are Spades and Clubs (2 suits). Each suit has 3 face cards (`J, Q, K`). Total black face cards = `2 × 3 = 6`. `P = 6/52 = 3/26`.",
    },
    {
      level: "Medium",
      q: "One card is drawn from a 52-card deck. What is the probability of drawing a **Heart OR an Ace**?",
      options: ["17/52", "1/4", "4/13", "5/13"],
      ans: "C",
      sol: "Hearts = 13, Aces = 4, overlap (Ace of Hearts) = 1. By inclusion-exclusion: `(13 + 4 - 1) / 52 = 16/52 = 4/13`.",
    },
    {
      level: "Medium",
      q: "Two cards are drawn simultaneously from a well-shuffled 52-card deck. What is the probability that **both are Aces**?",
      options: ["1/169", "1/221", "1/13", "2/221"],
      ans: "B",
      sol: "Using combinations: `4C2 / 52C2 = 6 / 1326 = 1/221`. (Sequential check: `(4/52) × (3/51) = (1/13) × (1/17) = 1/221`.)",
    },
    {
      level: "Medium",
      q: "A bag has 4 red and 6 blue balls. Two balls are drawn one after another **with replacement**. What is P(**both red**)?",
      options: ["4/25", "2/15", "6/25", "1/5"],
      ans: "A",
      sol: "With replacement, total stays 10 on both draws, so draws are independent. `P(both red) = (4/10) × (4/10) = 16/100 = 4/25`.",
    },
    {
      level: "Medium",
      q: "A bag has 4 red and 6 blue balls. Two balls are drawn one after another **without replacement**. What is P(**both red**)?",
      options: ["4/25", "1/15", "1/5", "2/15"],
      ans: "D",
      sol: "First red: `4/10`. Now 3 red remain out of 9 total, so second red: `3/9`. Multiply: `(4/10) × (3/9) = 12/90 = 2/15`.",
    },
    {
      level: "Medium",
      q: "What is the probability that a randomly selected **non-leap year** contains **53 Mondays**?",
      options: ["2/7", "1/7", "52/365", "1/365"],
      ans: "B",
      sol: "A non-leap year has `365 = 52 × 7 + 1` days: 52 full weeks plus 1 extra day. That extra day can be any of the 7 days of the week, so `P(53 Mondays) = 1/7`.",
    },
    {
      level: "Medium",
      q: "For two events A and B, `P(A) = 0.40`, `P(B) = 0.50`, and `P(A and B) = 0.15`. Find `P(A or B)`.",
      options: ["0.90", "0.85", "0.75", "0.20"],
      ans: "C",
      sol: "Use the general addition rule: `P(A or B) = P(A) + P(B) - P(A and B) = 0.40 + 0.50 - 0.15 = 0.75`.",
    },
    {
      level: "Hard",
      q: "Events A and B are **independent** with `P(A) = 2/5` and `P(B) = 3/4`. What is `P(A or B)`?",
      options: ["17/20", "23/20", "3/10", "7/20"],
      ans: "A",
      sol: "Because A and B are independent, `P(A and B) = (2/5) × (3/4) = 6/20 = 3/10`. Therefore `P(A or B) = 2/5 + 3/4 - 3/10 = (8 + 15 - 6) / 20 = 17/20`.",
    },
    {
      level: "Hard",
      q: "A bag has 5 white and 3 black balls. Two balls are drawn **without replacement**. What is P(**one white and one black**)?",
      options: ["15/56", "15/64", "5/14", "15/28"],
      ans: "D",
      sol: "Using combinations: `(5C1 × 3C1) / 8C2 = (5 × 3) / 28 = 15/28`. (Sequential check: `(5/8)(3/7) + (3/8)(5/7) = 30/56 = 15/28`.)",
    },
    {
      level: "Hard",
      q: "Archer A hits a target with probability `3/5` and Archer B hits independently with probability `2/3`. If both shoot once, what is P(**the target is hit**)?",
      options: ["2/15", "11/15", "13/15", "7/15"],
      ans: "C",
      sol: "Use the complement: target is missed only if **both miss**. `P(A misses) = 1 - 3/5 = 2/5`; `P(B misses) = 1 - 2/3 = 1/3`. `P(hit) = 1 - (2/5)(1/3) = 1 - 2/15 = 13/15`.",
    },
    {
      level: "Hard",
      q: "A single card drawn from a standard 52-card deck is **known to be black**. What is the probability that it is a **King or a Queen**?",
      options: ["1/13", "2/13", "4/52", "1/26"],
      ans: "B",
      sol: "Conditioned on being black, the sample space shrinks to `26` black cards (Spades + Clubs). Among them are 2 Kings and 2 Queens = `4` favorable cards. `P = 4/26 = 2/13`.",
    },
    {
      level: "Hard",
      q: "In a class of 60 students, 35 play cricket, 25 play football, and 10 play both. A random student plays cricket. What is the probability that the student **also plays football**?",
      options: ["2/7", "2/5", "1/6", "5/12"],
      ans: "A",
      sol: "We need `P(Football | Cricket) = n(Both) / n(Cricket) = 10 / 35 = 2/7`. (Notice the total class size 60 cancels out in the conditional ratio!)",
    },
    {
      level: "Hard",
      q: "Five friends including A and B sit randomly around a circular table. What is the probability that **A and B sit next to each other**?",
      options: ["1/3", "2/5", "1/4", "1/2"],
      ans: "D",
      sol: "Total circular arrangements = `(5 - 1)! = 4! = 24`. Treat `(A, B)` as 1 bundle -> `4` circular units give `(4 - 1)! = 6`, times `2! = 2` internal swaps = `12`. Probability = `12/24 = 1/2`. (Shortcut: once A sits, 2 of the 4 remaining seats are adjacent -> `2/4 = 1/2`!)",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      headers: ["Rule / Fact", "Key Formula / Count", "Memory Anchor"],
      rows: [
        ["Basic / Complement", "P(E) = n(E)/n(S)  |  P(E') = 1 - P(E)", "Always in [0, 1]"],
        ["Union (OR)", "P(A) + P(B) - P(A and B)", "Drop overlap if disjoint"],
        ["Independent (AND)", "P(A) × P(B)", "Coin + die do not interact"],
        ["Conditional", "P(A | B) = n(A and B) / n(B)", "Shrink denominator to B"],
        ["Two Dice Peak", "Sum 7 -> 6/36 = 1/6", "Slope 1-2-3-4-5-6-5-4-3-2-1"],
        ["52-Card Deck", "26 R, 26 B, 12 Face, 4 Aces", "Ace is NOT a face card"],
        ["Leap / Non-Leap", "53 same-day: 2/7 (leap) | 1/7", "366 = 52w+2 | 365 = 52w+1"],
      ],
      colWidths: [1.7, 2.5, 2.3],
      fullWidth: true,
      fontSize: 7.4,
    },
    {
      type: "callout",
      title: "High-Yield Exam Checks",
      text: "Check **(1)** With vs without replacement? **(2)** For mixed sequential draws, did you include both orders (`RB + BR`)? **(3)** Is 'at least one' faster via `1 - P(none)`? **(4)** Reduce final fractions completely using GCD.",
      fullWidth: true,
    },
  ],
};

const QA_21 = {
  filename: "QA_21_Mensuration.pdf",
  moduleTag: "MODULE 21",
  folderLabel: "21. Mensuration",
  title: "Mensuration",
  subtitle: "2D area and perimeter, 3D surface area and volume, hollow solids, and melting/recasting problems.",
  keyOutcomes: [
    "Separate perimeter (1D), area/surface area (2D), and volume/capacity (3D) units cleanly",
    "Apply Heron's formula, rhombus diagonal rules, circle sectors, and arc lengths confidently",
    "Compute CSA, TSA, and volume for cubes, cuboids, cylinders, cones, spheres, and hemispheres",
    "Solve hollow cylinder, rectangular path, wheel revolution, and room-diagonal problems",
    "Use volume conservation (melting/recasting) and k -> k^2 -> k^3 scaling shortcuts",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Think of fencing, painting, and water-filling before choosing any formula.",
    },
    {
      type: "text",
      text: "**Mensuration** is the practical math of measuring geometric shapes. Before touching a formula, anchor every word to a real-life picture: **Perimeter** is the fence around a flat field (cm, m); **Area / Surface Area** is the paint needed to cover a surface (cm^2, m^2); **Volume** is the water needed to fill a container (cm^3, m^3, liters).",
    },
    {
      type: "diagram",
      kind: "geometry",
      title: "Essential 2D Shapes & Key Dimension Labels",
      note: "Always use the PERPENDICULAR height (h) for area - never the slanted side of a triangle or parallelogram! Use pi = 22/7 when radius is a multiple of 7, otherwise 3.14.",
      height: 118,
      fullWidth: true,
      shapes: [
        { kind: "triangle", caption: "Triangle: 1/2 × b × h", labels: { bottom: "base (b)", top: "h" } },
        { kind: "rightTriangle", caption: "Right Tri: a^2 + b^2 = c^2", labels: { bottom: "b", left: "a", right: "c (hyp)" } },
        { kind: "rect", caption: "Rectangle: l × b", labels: { bottom: "length (l)", left: "b", diag: "d" } },
        { kind: "circle", caption: "Circle: pi × r^2", labels: { r: "r" } },
      ],
    },
    {
      type: "table",
      headers: ["Unit Conversion", "Exact Value", "Fast Pythagorean Triplets (a, b, c)"],
      rows: [
        ["1 m  /  1 m^2", "100 cm  /  10,000 cm^2", "3, 4, 5  (multiples: 6,8,10 | 9,12,15)"],
        ["1 hectare", "10,000 m^2", "5, 12, 13  (multiples: 10,24,26)"],
        ["1 m^3  /  1 Liter", "1,000 L  /  1,000 cm^3", "7, 24, 25  (very common in cones!)"],
        ["1 km  /  pi approx", "1,000 m  /  22/7 ~= 3.14", "8, 15, 17   and   9, 40, 41"],
      ],
      colWidths: [1.5, 2.0, 2.8],
      fullWidth: true,
      fontSize: 7.35,
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Complete 2D and 3D formula tables with the visual logic behind key rules.",
    },
    {
      type: "heading",
      text: "2D Plane Shapes: Area & Perimeter",
      red: true,
    },
    {
      type: "table",
      headers: ["2D Shape", "Area Formula", "Perimeter / Special Formula"],
      rows: [
        ["Triangle (general)", "1/2 × base × height", "Sum of 3 sides (a + b + c)"],
        ["Equilateral Triangle (side a)", "(sqrt(3) / 4) × a^2", "P = 3a   |   Height h = (sqrt(3) / 2) × a"],
        ["Heron's Formula (a, b, c)", "sqrt(s(s - a)(s - b)(s - c))", "Semi-perimeter s = (a + b + c) / 2"],
        ["Rectangle (l, b)", "l × b", "P = 2(l + b)   |   Diagonal d = sqrt(l^2 + b^2)"],
        ["Square (side a)", "a^2 = d^2 / 2", "P = 4a   |   Diagonal d = a × sqrt(2)"],
        ["Parallelogram (b, h)", "base × perpendicular height", "P = 2(a + b)"],
        ["Rhombus (diagonals d1, d2)", "1/2 × d1 × d2", "Side a = sqrt((d1/2)^2 + (d2/2)^2), P = 4a"],
        ["Trapezium (parallel a, b)", "1/2 × (a + b) × h", "Avg of parallel sides × height"],
        ["Circle (radius r)", "pi × r^2", "Circumference = 2 × pi × r = pi × d"],
        ["Semicircle (radius r)", "(pi × r^2) / 2", "Perimeter = pi × r + 2r  (includes diameter!)"],
        ["Sector (angle theta°)", "(theta / 360) × pi × r^2", "Arc l = (theta / 360) × 2 × pi × r;  P = l + 2r"],
        ["Circular Ring (R > r)", "pi × (R^2 - r^2)", "Outer area minus inner area"],
      ],
      colWidths: [2.0, 2.2, 2.6],
      fullWidth: true,
      fontSize: 7.2,
    },
    {
      type: "diagram",
      kind: "geometry",
      title: "3D Curved Solids: Cylinder vs Right Circular Cone",
      note: "A cone shares the exact same base radius (r) and height (h) as its enclosing cylinder - and holds EXACTLY 1/3 of the cylinder's volume! Slant height follows Pythagoras: l = sqrt(r^2 + h^2).",
      height: 118,
      fullWidth: true,
      shapes: [
        { kind: "cylinder", caption: "Cylinder: V = pi × r^2 × h", labels: { r: "r", h: "h" } },
        { kind: "cone", caption: "Cone: V = (1/3) pi × r^2 × h", labels: { h: "h", l: "l" } },
      ],
    },
    {
      type: "heading",
      text: "3D Solid Shapes: CSA/LSA, TSA & Volume",
      red: true,
    },
    {
      type: "table",
      headers: ["3D Solid", "Curved / Lateral SA (Sides Only)", "Total Surface Area (All Faces)", "Volume"],
      rows: [
        ["Cube (edge a)", "4a^2  (4 walls)", "6a^2", "a^3  |  diag = a × sqrt(3)"],
        ["Cuboid (l, b, h)", "2h(l + b)  (4 walls)", "2(lb + bh + hl)", "l × b × h  |  diag = sqrt(l^2+b^2+h^2)"],
        ["Cylinder (r, h)", "2 × pi × r × h", "2 × pi × r × (r + h)", "pi × r^2 × h"],
        ["Hollow Cylinder (R, r, h)", "2 × pi × (R + r) × h", "2 pi(R+r)h + 2 pi(R^2-r^2)", "pi × (R^2 - r^2) × h"],
        ["Cone (r, h, l)", "pi × r × l", "pi × r × (r + l)", "(1/3) × pi × r^2 × h"],
        ["Sphere (r)", "4 × pi × r^2", "4 × pi × r^2", "(4/3) × pi × r^3"],
        ["Solid Hemisphere (r)", "2 × pi × r^2  (dome only)", "3 × pi × r^2  (dome + flat circle)", "(2/3) × pi × r^3"],
      ],
      colWidths: [1.75, 1.7, 1.85, 1.6],
      fullWidth: true,
      fontSize: 7.15,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Why Rhombus Area is (1/2) × d1 × d2",
          formula: "Area(Rhombus) = (d1 × d2) / 2",
          why: "A rhombus's diagonals cut each other at **90°** right inside the middle, so it occupies exactly half of the surrounding `d1 × d2` rectangle.",
        },
        {
          name: "Why Solid Hemisphere TSA is 3 pi r^2 (Not 2 pi r^2)",
          formula: "TSA(Solid Hemisphere) = 2 pi r^2 + pi r^2 = 3 pi r^2",
          why: "Slicing a sphere in half cuts the curved shell to `2 pi r^2`, **AND exposes one new flat circular face** of area `pi r^2`! An open bowl (hollow, thin) only has `2 pi r^2`.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "High-frequency aptitude applications beyond direct formula substitution.",
    },
    {
      type: "bullets",
      items: [
        "**Paths & Borders Around a Rectangle:** An **outer path** of uniform width `w` adds `w` on the left AND `w` on the right, so outer dimensions are `(l + 2w) × (b + 2w)`. Path area = `(l + 2w)(b + 2w) - lb`. An **inner path** subtracts `2w`: `lb - (l - 2w)(b - 2w)`.",
        "**Rolling Wheels & Revolutions:** In **1 complete revolution**, a wheel travels a distance equal to its circumference (2 pi r). Therefore ==Distance is Revolutions × 2 pi r==. Always match units (cm vs m) before dividing!",
        "**Longest Rod in a Room (Space Diagonal):** A cuboid's interior diagonal is `sqrt(l^2 + b^2 + h^2)`. It applies Pythagoras twice: first along the floor (`l^2 + b^2`), then vertically (`+ h^2`).",
        "**Melting & Recasting (Conservation of Volume):** When metal is melted and poured into new shapes, surface area changes, **total volume stays constant** (ignoring wastage). ==Count is Volume_large ÷ Volume_small==. Cancel pi before multiplying!",
        "**Percentage Scaling Law (`k -> k^2 -> k^3`):** If every linear dimension (or radius) multiplies by factor `k`, then **Perimeter** multiplies by `k`, **Area / SA** by ==k^2==, and **Volume** by ==k^3==. *Example:* +10% radius (`k = 1.1`) -> Area +21% (`1.21`), Volume +33.1% (`1.331`).",
        "**Joining / Cutting Cubes:** Joining `n` identical cubes of side `a` in a line forms a cuboid of `na × a × a`. Notice two touching faces vanish at every joint, reducing surface area!",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six graded solutions covering 2D Heron's, rhombus, sectors, cones, hollow pipes, and recasting.",
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "Heron's Formula for a Scalene Triangle",
          level: "Easy",
          q: "Find the area of a triangle whose sides are `13 cm`, `14 cm`, and `15 cm`.",
          steps: [
            "Step 1: Semi-perimeter `s = (13 + 14 + 15) / 2 = 42 / 2 = 21 cm`.",
            "Step 2: Differences: `s - a = 8`, `s - b = 7`, `s - c = 6`.",
            "Step 3: Area = `sqrt(21 × 8 × 7 × 6) = sqrt((3 × 7) × (2^3) × 7 × (2 × 3)) = sqrt(7^2 × 3^2 × 2^4) = 7 × 3 × 4 = 84 cm^2`.",
          ],
          ans: "84 cm^2",
        },
        {
          title: "Rhombus: Area, Side, and Perimeter",
          level: "Easy",
          q: "The diagonals of a rhombus measure `16 cm` and `12 cm`. Find its **(a)** area and **(b)** perimeter.",
          steps: [
            "Part (a): Area = `(1/2) × d1 × d2 = (1/2) × 16 × 12 = 96 cm^2`.",
            "Part (b): Diagonals bisect at 90°, forming 4 right triangles with legs `16/2 = 8 cm` and `12/2 = 6 cm`.",
            "Side = `sqrt(8^2 + 6^2) = sqrt(64 + 36) = sqrt(100) = 10 cm`. Perimeter = `4 × 10 = 40 cm`.",
          ],
          ans: "Area: 96 cm^2  |  Perimeter: 40 cm",
        },
        {
          title: "Sector Arc Length, Area & Perimeter",
          level: "Medium",
          q: "A sector of central angle `60°` is cut from a circle of radius `21 cm` (`pi = 22/7`). Find its **(a)** arc length, **(b)** area, and **(c)** total perimeter.",
          steps: [
            "Fraction of full circle = `60 / 360 = 1/6`.",
            "Arc length `l = (1/6) × 2 × (22/7) × 21 = (1/6) × 132 = 22 cm`.",
            "Area = `(1/6) × (22/7) × 21 × 21 = (1/6) × 1386 = 231 cm^2`.",
            "Total perimeter includes the 2 straight radii: `l + 2r = 22 + 2(21) = 64 cm`.",
          ],
          ans: "Arc: 22 cm  |  Area: 231 cm^2  |  Perimeter: 64 cm",
        },
        {
          title: "Right Circular Cone (CSA, TSA & Volume)",
          level: "Medium",
          q: "A solid cone has base radius `7 cm` and vertical height `24 cm` (`pi = 22/7`). Find its slant height `l`, CSA, TSA, and Volume.",
          steps: [
            "Slant height (7-24-25 triplet): `l = sqrt(7^2 + 24^2) = sqrt(625) = 25 cm`.",
            "CSA = `pi × r × l = (22/7) × 7 × 25 = 550 cm^2`.",
            "TSA = `CSA + pi × r^2 = 550 + 154 = 704 cm^2`.",
            "Volume = `(1/3) × (22/7) × 7 × 7 × 24 = 22 × 7 × 8 = 1,232 cm^3`.",
          ],
          ans: "l: 25 cm  |  CSA: 550 cm^2  |  TSA: 704 cm^2  |  V: 1,232 cm^3",
        },
        {
          title: "Hollow Metallic Pipe (Metal Volume & TSA)",
          level: "Hard",
          q: "An open metallic pipe of length `14 cm` has outer radius `R = 5 cm` and inner radius `r = 4 cm` (`pi = 22/7`). Find the volume of metal used and its total surface area.",
          steps: [
            "Metal volume = `pi(R^2 - r^2)h = (22/7) × (25 - 16) × 14 = 44 × 9 = 396 cm^3`.",
            "Outer CSA + Inner CSA = `2 × (22/7) × (5 + 4) × 14 = 88 × 9 = 792 cm^2`.",
            "Area of 2 flat rings (top and bottom edges) = `2 × (22/7) × (25 - 16) = (44 × 9) / 7 = 396/7 ~= 56.57 cm^2`.",
            "Total SA = `792 + 396/7 = 5940/7 ~= 848.57 cm^2`.",
          ],
          ans: "Volume: 396 cm^3  |  TSA: 5940/7 cm^2 (~848.57 cm^2)",
        },
        {
          title: "Melting & Recasting Spheres (% SA Jump)",
          level: "Hard",
          q: "A solid metallic sphere of radius `6 cm` is melted into small solid spheres of radius `2 cm`. Find **(a)** the count of small spheres, and **(b)** the % increase in total surface area.",
          steps: [
            "Part (a): `N = ((4/3) pi × 6^3) ÷ ((4/3) pi × 2^3) = (6 / 2)^3 = 3^3 = 27` spheres.",
            "Part (b): Original SA = `4 pi × 6^2 = 144 pi`. New total SA = `27 × (4 pi × 2^2) = 27 × 16 pi = 432 pi`.",
            "Notice `432 pi` is **3 times** `144 pi`! Increase = `288 pi`. % increase = `(288 / 144) × 100 = 200%`.",
          ],
          ans: "27 spheres  |  200% increase in total surface area",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Memorize anchor values and avoid the classic +2r and unit traps.",
    },
    {
      type: "callout",
      title: "Speed Shortcuts",
      items: [
        "**Standard Circle Anchor (`r = 7`):** `r = 7 -> Circumference = 44, Area = 154`. Scale directly: `r = 14` (`×2`) -> `C = 88, A = 154 × 4 = 616`; `r = 3.5` (`÷2`) -> `C = 22, A = 154 ÷ 4 = 38.5`.",
        "**Factor Heron's Inside the Root:** Never multiply `21 × 8 × 7 × 6` into a big number first - factor into primes (`7^2 × 3^2 × 2^4`) and pull pairs out cleanly!",
        "**Cancel `pi` Immediately:** In every melting/recasting and ratio problem, write `pi` as a symbol and cancel it before using `22/7`.",
        "**Remember `× 100` for Scaling %:** Going from `k` to `k^2` or `k^3` solves dimension-change percentage questions in 5 seconds.",
      ],
    },
    {
      type: "callout",
      title: "Common Mistakes to Avoid",
      redBorder: true,
      items: [
        "**Trap 1 - Semicircle / Sector Perimeter:** Forgetting to add the **2 straight radii (`+ 2r`)** after computing the curved arc!",
        "**Trap 2 - Solid Hemisphere TSA:** Writing `2 pi r^2` instead of ==3 pi r^2== (forgetting the flat circular base).",
        "**Trap 3 - Diameter Given Instead of Radius:** Always halve the diameter **before** squaring or cubing.",
        "**Trap 4 - Rectangular Outer Path:** Adding only `+ w` instead of `+ 2w` (the border surrounds **both** opposite sides!).",
        "**Trap 5 - Mixed Units:** Dividing distance in **meters** by wheel circumference in **centimeters** gives an answer off by 100×.",
      ],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "What is the area of a rectangle of length `14 cm` and breadth `9 cm`?",
      options: ["46 cm^2", "126 cm^2", "112 cm^2", "144 cm^2"],
      ans: "B",
      sol: "Area of rectangle = `l × b = 14 × 9 = 126 cm^2`. (Note: `46 cm` is its perimeter `2(14 + 9)`.)",
    },
    {
      level: "Easy",
      q: "Find the length of the diagonal of a square whose side measures `10 cm`.",
      options: ["20 cm", "40 cm", "5 sqrt(2) cm", "10 sqrt(2) cm"],
      ans: "D",
      sol: "Using Pythagoras, diagonal `d = sqrt(10^2 + 10^2) = sqrt(200) = 10 sqrt(2) cm` (formula: `a sqrt(2)`).",
    },
    {
      level: "Easy",
      q: "What is the area of an equilateral triangle of side `8 cm`?",
      options: ["16 sqrt(3) cm^2", "32 sqrt(3) cm^2", "8 sqrt(3) cm^2", "64 sqrt(3) cm^2"],
      ans: "A",
      sol: "Area = `(sqrt(3) / 4) × a^2 = (sqrt(3) / 4) × 8^2 = (sqrt(3) / 4) × 64 = 16 sqrt(3) cm^2`.",
    },
    {
      level: "Easy",
      q: "A parallelogram has a base of `15 cm` and a perpendicular height of `8 cm`. Find its area.",
      options: ["60 cm^2", "46 cm^2", "120 cm^2", "90 cm^2"],
      ans: "C",
      sol: "Area of a parallelogram = `base × perpendicular height = 15 × 8 = 120 cm^2`. (Do NOT divide by 2 - that is for a triangle!)",
    },
    {
      level: "Easy",
      q: "The parallel sides of a trapezium are `12 cm` and `18 cm`, and the distance between them is `10 cm`. Find its area.",
      options: ["150 cm^2", "300 cm^2", "108 cm^2", "120 cm^2"],
      ans: "A",
      sol: "Area = `(1/2) × (a + b) × h = (1/2) × (12 + 18) × 10 = (1/2) × 30 × 10 = 150 cm^2`.",
    },
    {
      level: "Easy",
      q: "Find the circumference of a circle of radius `14 cm` (take `pi = 22/7`).",
      options: ["44 cm", "154 cm", "616 cm", "88 cm"],
      ans: "D",
      sol: "Circumference = `2 × pi × r = 2 × (22/7) × 14 = 2 × 22 × 2 = 88 cm`.",
    },
    {
      level: "Easy",
      q: "What is the volume of a cube whose edge is `6 cm`?",
      options: ["144 cm^3", "216 cm^3", "36 cm^3", "108 cm^3"],
      ans: "B",
      sol: "Volume of cube = `a^3 = 6 × 6 × 6 = 216 cm^3`.",
    },
    {
      level: "Medium",
      q: "Using Heron's formula, find the area of a triangle with sides `9 cm`, `10 cm`, and `17 cm`.",
      options: ["45 cm^2", "42 cm^2", "36 cm^2", "72 cm^2"],
      ans: "C",
      sol: "Semi-perimeter `s = (9 + 10 + 17) / 2 = 36 / 2 = 18 cm`. Differences: `18 - 9 = 9`, `18 - 10 = 8`, `18 - 17 = 1`. Area = `sqrt(18 × 9 × 8 × 1) = sqrt(1,296) = 36 cm^2`.",
    },
    {
      level: "Medium",
      q: "The diagonals of a rhombus are `24 cm` and `10 cm`. What is the **perimeter** of the rhombus?",
      options: ["52 cm", "120 cm", "68 cm", "48 cm"],
      ans: "A",
      sol: "Half-diagonals are `12 cm` and `5 cm`, perpendicular to each other. Side = `sqrt(12^2 + 5^2) = sqrt(144 + 25) = sqrt(169) = 13 cm`. Perimeter = `4 × 13 = 52 cm`.",
    },
    {
      level: "Medium",
      q: "Find the **perimeter** of a semicircle of radius `7 cm` (take `pi = 22/7`).",
      options: ["22 cm", "44 cm", "29 cm", "36 cm"],
      ans: "D",
      sol: "A closed semicircle consists of the curved half-circle (`pi × r`) **plus the straight diameter (`2r`)**: `(22/7) × 7 + 2(7) = 22 + 14 = 36 cm`.",
    },
    {
      level: "Medium",
      q: "What is the area of a circular sector of radius `14 cm` and central angle `90°` (take `pi = 22/7`)?",
      options: ["308 cm^2", "154 cm^2", "77 cm^2", "22 cm^2"],
      ans: "B",
      sol: "Area = `(90 / 360) × (22/7) × 14 × 14 = (1/4) × 22 × 28 = 22 × 7 = 154 cm^2`.",
    },
    {
      level: "Medium",
      q: "A rectangular park measuring `20 m × 14 m` has a uniform path `2 m` wide **outside** all four sides. What is the area of the path?",
      options: ["136 m^2", "144 m^2", "152 m^2", "280 m^2"],
      ans: "C",
      sol: "Outer dimensions add `2w = 4 m` to both length and breadth: `(20 + 4) × (14 + 4) = 24 × 18 = 432 m^2`. Inner park area = `20 × 14 = 280 m^2`. Path area = `432 - 280 = 152 m^2`.",
    },
    {
      level: "Medium",
      q: "Find the length of the longest straight rod that can fit inside a cuboid room of dimensions `12 m × 9 m × 8 m`.",
      options: ["17 m", "15 m", "29 m", "19 m"],
      ans: "A",
      sol: "Space diagonal = `sqrt(l^2 + b^2 + h^2) = sqrt(12^2 + 9^2 + 8^2) = sqrt(144 + 81 + 64) = sqrt(289) = 17 m`.",
    },
    {
      level: "Medium",
      q: "Find the **total surface area (TSA)** of a solid cylinder with radius `7 cm` and height `10 cm` (take `pi = 22/7`).",
      options: ["440 cm^2", "594 cm^2", "1,540 cm^2", "748 cm^2"],
      ans: "D",
      sol: "TSA = `2 × pi × r × (r + h) = 2 × (22/7) × 7 × (7 + 10) = 44 × 17 = 748 cm^2`. (Note: `440` is only the curved side area.)",
    },
    {
      level: "Medium",
      q: "What is the **total surface area (TSA)** of a **solid hemisphere** of radius `7 cm` (take `pi = 22/7`)?",
      options: ["308 cm^2", "462 cm^2", "616 cm^2", "154 cm^2"],
      ans: "B",
      sol: "A solid hemisphere has curved dome (`2 pi r^2`) + flat base circle (`pi r^2`) = `3 pi r^2 = 3 × (22/7) × 49 = 3 × 154 = 462 cm^2`.",
    },
    {
      level: "Medium",
      q: "Find the **volume** of a right circular cone of base radius `7 cm` and vertical height `12 cm` (take `pi = 22/7`).",
      options: ["1,848 cm^3", "308 cm^3", "616 cm^3", "924 cm^3"],
      ans: "C",
      sol: "Volume = `(1/3) × pi × r^2 × h = (1/3) × (22/7) × 49 × 12 = 22 × 7 × 4 = 616 cm^3`.",
    },
    {
      level: "Hard",
      q: "A circular wheel of **diameter `70 cm`** makes `500` complete revolutions. What distance (in **meters**) does it cover (take `pi = 22/7`)?",
      options: ["1,100 m", "550 m", "2,200 m", "110 m"],
      ans: "A",
      sol: "Radius `r = 70 / 2 = 35 cm`. Circumference = `2 × (22/7) × 35 = 220 cm = 2.2 m`. Total distance = `500 × 2.2 m = 1,100 m`.",
    },
    {
      level: "Hard",
      q: "A hollow metallic cylinder of height `14 cm` has outer radius `10 cm` and inner radius `7 cm`. Find the **volume of metal** (take `pi = 22/7`).",
      options: ["4,400 cm^3", "2,156 cm^3", "1,122 cm^3", "2,244 cm^3"],
      ans: "D",
      sol: "Metal volume = `pi × (R^2 - r^2) × h = (22/7) × (100 - 49) × 14 = 22 × 51 × 2 = 44 × 51 = 2,244 cm^3`.",
    },
    {
      level: "Hard",
      q: "A solid metallic sphere of radius `9 cm` is melted and recast into small solid spheres of radius `3 cm`. How many small spheres are formed?",
      options: ["3", "9", "27", "81"],
      ans: "C",
      sol: "By conservation of volume, `N = ((4/3) pi × 9^3) ÷ ((4/3) pi × 3^3) = (9 / 3)^3 = 3^3 = 27` spheres.",
    },
    {
      level: "Hard",
      q: "A solid cylinder of radius `6 cm` and height `8 cm` is melted and recast into identical cones of radius `3 cm` and height `4 cm`. How many cones are obtained?",
      options: ["16", "24", "8", "12"],
      ans: "B",
      sol: "`V_cylinder = pi × 6^2 × 8 = 288 pi`. `V_cone = (1/3) × pi × 3^2 × 4 = 12 pi`. Number of cones = `288 pi ÷ 12 pi = 24`.",
    },
    {
      level: "Hard",
      q: "If the radius of a sphere is increased by **10%**, what is the exact percentage increase in its **volume**?",
      options: ["33.1%", "30%", "21%", "31%"],
      ans: "A",
      sol: "New radius factor `k = 1.10`. Volume scales by `k^3 = (1.10)^3 = 1.331`. Net percentage increase = `(1.331 - 1) × 100 = 33.1%`.",
    },
    {
      level: "Hard",
      q: "Three identical cubes, each of edge `4 cm`, are joined end-to-end in a straight row to form a cuboid. What is the **TSA** of the resulting cuboid?",
      options: ["288 cm^2", "256 cm^2", "192 cm^2", "224 cm^2"],
      ans: "D",
      sol: "Joined cuboid dimensions: `l = 4 + 4 + 4 = 12 cm`, `b = 4 cm`, `h = 4 cm`. TSA = `2(lb + bh + hl) = 2(12×4 + 4×4 + 4×12) = 2(48 + 16 + 48) = 2 × 112 = 224 cm^2`.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      headers: ["Category", "Top High-Yield Formulas", "Classic Exam Trap"],
      rows: [
        ["Triangles & Quads", "Equil: (sqrt(3)/4)a^2 | Rhomb: (d1×d2)/2 | Trap: (a+b)h/2", "Never use slant side as h"],
        ["Circles & Sectors", "A = pi r^2 | Arc = (theta/360)2 pi r", "Perimeter = arc + 2r"],
        ["Cylinder & Hollow", "V = pi r^2 h | Hollow V = pi(R^2-r^2)h", "TSA = curved + 2 rings"],
        ["Cone & Sphere", "Cone V = (1/3)pi r^2 h | Sphere V = (4/3)pi r^3", "Solid hemi TSA = 3 pi r^2"],
        ["Scaling & Recast", "Linear k -> Area k^2 -> Vol k^3", "Cancel pi first; match units"],
      ],
      colWidths: [1.5, 3.0, 2.0],
      fullWidth: true,
      fontSize: 7.25,
    },
    {
      type: "callout",
      title: "Unit & Formula Check Before Answering",
      text: "Check **(1)** Radius vs diameter? **(2)** Same unit across all measurements (cm vs m)? **(3)** Open vs closed solid (cylinder/hemisphere/pipe)? **(4)** Outer path adds `+2w` to BOTH length and breadth.",
      fullWidth: true,
    },
  ],
};

const QA_22 = {
  filename: "QA_22_Algebra.pdf",
  moduleTag: "MODULE 22",
  folderLabel: "22. Algebra",
  title: "Algebra",
  subtitle: "Identities, linear systems, quadratic equations, inequalities, modulus, and polynomial theorems made simple.",
  keyOutcomes: [
    "Apply square, cube, and sum-of-cubes identities (including a+b+c = 0) effortlessly",
    "Use reciprocal shortcuts (x + 1/x = k) to evaluate higher powers without solving for x",
    "Classify linear equation systems (unique, no, infinite solutions) instantly by ratios",
    "Solve quadratics via factoring, formula, discriminant, and Vieta's sum/product rules",
    "Handle linear/quadratic inequalities, modulus intervals, and Remainder/Factor theorems",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Algebra is simply arithmetic with labeled placeholders for unknown values.",
    },
    {
      type: "text",
      text: "Think of an **equation** as a balanced weighing scale: whatever operation you do on the left side (`+`, `-`, `×`, `÷`), you must do the exact same operation on the right side to keep it balanced. **Algebra** replaces unknown numbers with variables like `x, y, a, b` so we can model real relationships and solve for them systematically.",
    },
    {
      type: "bullets",
      items: [
        "**Expression vs Equation vs Identity:** `3x + 5` is an **expression** (no `=`). `3x + 5 = 11` is an **equation** (true only for `x = 2`). `(a + b)^2 = a^2 + 2ab + b^2` is an **identity** (true for ALL values of `a` and `b`).",
        "**Polynomial Degree:** The highest power of the variable: degree `1` -> **linear** (`ax + b`), degree `2` -> **quadratic** (`ax^2 + bx + c`), degree `3` -> **cubic**.",
        "**Sign Rules to Lock In:** `(-) × (-) = (+)` and `(-) × (+) = (-)`. Distributing a minus sign flips **every** term inside the bracket: `-(x - 4) = -x + 4`, NOT `-x - 4`.",
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Core identities, linear consistency rules, and quadratic root machinery.",
    },
    {
      type: "heading",
      text: "Essential Algebraic Identities & Reciprocal Chains",
      red: true,
    },
    {
      type: "table",
      headers: ["Identity Name", "Expanded / Factored Form", "Fast Placement Shortcut"],
      rows: [
        ["Square of Sum", "(a + b)^2 = a^2 + 2ab + b^2", "Add: (a+b)^2+(a-b)^2 = 2(a^2+b^2)"],
        ["Square of Difference", "(a - b)^2 = a^2 - 2ab + b^2", "Sub: (a+b)^2-(a-b)^2 = 4ab"],
        ["Difference of Squares", "a^2 - b^2 = (a - b)(a + b)", "104×96 = (100+4)(100-4) = 9984"],
        ["Cube of Sum / Diff", "(a ± b)^3 = a^3 ± b^3 ± 3ab(a ± b)", "Solve a^3+b^3 when a+b, ab known"],
        ["Sum / Diff of Cubes", "a^3 ± b^3 = (a ± b)(a^2 -/+ ab + b^2)", "Signs: same, opposite, always +"],
        ["3-Variable Square", "(a+b+c)^2 = a^2+b^2+c^2+2(ab+bc+ca)", "Links sum, sq-sum, pair-sum"],
        ["3-Cube Identity", "a^3+b^3+c^3-3abc = (a+b+c)(a^2+b^2+c^2-ab-bc-ca)", "If a+b+c = 0 => a^3+b^3+c^3 = 3abc"],
      ],
      colWidths: [1.6, 2.8, 2.3],
      fullWidth: true,
      fontSize: 7.1,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Reciprocal Power Shortcuts (Huge Time-Saver!)",
          formula: "If x + 1/x = k:   x^2 + 1/x^2 = k^2 - 2   |   x^3 + 1/x^3 = k^3 - 3k",
          why: "Squaring `(x + 1/x)` yields `x^2 + 2(x)(1/x) + 1/x^2`, and `x × (1/x)` cancels to `1`, leaving `+2`. Subtract `2`! Similarly, for **`x - 1/x = k`**: `x^2 + 1/x^2 = k^2 + 2` and `x^3 - 1/x^3 = k^3 + 3k`.",
        },
        {
          name: "Quadratic Formula & Vieta's Root Relations",
          formula: "x = (-b ± sqrt(b^2 - 4ac)) / (2a)   |   alpha + beta = -b/a   |   alpha × beta = c/a",
          why: "For `ax^2 + bx + c = 0 (a != 0)`, `D = b^2 - 4ac` is the **discriminant**. Rebuild any quadratic from its sum `S` and product `P` as `x^2 - Sx + P = 0`.",
        },
      ],
    },
    {
      type: "diagram",
      kind: "flow",
      title: "Discriminant (D = b^2 - 4ac) Decision Tree for Nature of Quadratic Roots",
      note: "When D is a perfect square (and a, b, c are rational), the roots are rational and factoring works cleanly!",
      height: 68,
      fullWidth: true,
      steps: [
        { tag: "COMPUTE", title: "D = b^2 - 4ac", sub: "From ax^2 + bx + c = 0" },
        { tag: "D > 0", title: "2 Distinct Real", sub: "Square D -> rational roots", highlight: true },
        { tag: "D = 0", title: "2 Equal Real", sub: "Repeated root x = -b/(2a)", highlight: true },
        { tag: "D < 0", title: "No Real Roots", sub: "Complex conjugate pair" },
      ],
    },
    {
      type: "table",
      headers: ["Linear System: a1x+b1y=c1, a2x+b2y=c2", "Ratio Condition", "Graph", "Solutions"],
      rows: [
        ["Consistent (Independent)", "a1/a2 != b1/b2", "Intersecting lines", "Exactly 1 (Unique)"],
        ["Inconsistent", "a1/a2 = b1/b2 != c1/c2", "Parallel lines", "0 (No solution)"],
        ["Consistent (Dependent)", "a1/a2 = b1/b2 = c1/c2", "Same overlapping line", "Infinitely many"],
      ],
      colWidths: [2.3, 1.8, 1.4, 1.3],
      fullWidth: true,
      fontSize: 7.3,
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Inequalities, modulus intervals, and polynomial remainder/factor theorems.",
    },
    {
      type: "bullets",
      items: [
        "**Solving 2-Variable Linear Systems:** Use **Elimination** (multiply equations to match `x` or `y` coefficient, then add/subtract) or **Substitution** (isolate one variable and plug into the other). Always plug `(x, y)` back into **both** equations to verify!",
        "**Symmetric Functions of Roots:** Without solving for `alpha, beta`, write `alpha^2 + beta^2 = (alpha + beta)^2 - 2(alpha × beta)` and `1/alpha + 1/beta = (alpha + beta) / (alpha × beta)`.",
        "**Inequalities Sign-Flip Rule:** Adding or subtracting any number keeps `<` / `>` unchanged. Multiplying or dividing by a **negative** number ==REVERSES the inequality sign==! (`-2x < 6 => x > -3`.)",
        "**Quadratic Inequality Intuition:** Factor into `(x - r1)(x - r2)` with `r1 < r2`. For `<= 0`, `x` lies **between** the roots (`r1 <= x <= r2`). For `>= 0`, `x` lies **outside** (`x <= r1` or `x >= r2`).",
        "**Modulus (Absolute Value `|x|`):** Measures distance from `0` (always `>= 0`). In general: `|x - a| <= d` means `a - d <= x <= a + d` (inside the window); `|x - a| >= d` means `x <= a - d` OR `x >= a + d` (outside).",
        "**Remainder & Factor Theorems:** When polynomial `P(x)` is divided by `(x - a)`, the remainder equals ==P(a)==! (Watch the sign: for `(x + 3)`, set `x + 3 = 0 => x = -3`, so remainder is `P(-3)`.) `(x - a)` is an **exact factor** if and only if `P(a) = 0`.",
      ],
    },
    {
      type: "diagram",
      kind: "numberLine",
      title: "Visualizing Modulus as Distance: |x - 3| <= 2  =>  1 <= x <= 5",
      note: "Read |x - 3| <= 2 as: 'all numbers x whose distance from 3 is at most 2 units'. Moving 2 left lands on 1; moving 2 right lands on 5.",
      height: 78,
      fullWidth: true,
      ticks: [
        { label: "0" },
        { label: "1", topLabel: "Min (3-2)", highlight: true },
        { label: "2" },
        { label: "3", topLabel: "Center", highlight: true },
        { label: "4" },
        { label: "5", topLabel: "Max (3+2)", highlight: true },
        { label: "6" },
      ],
      jumps: [
        { from: 3, to: 1, label: "-2 units", highlight: true },
        { from: 3, to: 5, label: "+2 units", highlight: true },
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six graded algebra problems solved with clear step-by-step derivations.",
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "Reciprocal Identity Chain",
          level: "Easy",
          q: "If `x + 1/x = 5`, find **(a)** `x^2 + 1/x^2` and **(b)** `x^3 + 1/x^3`.",
          steps: [
            "Part (a): `x^2 + 1/x^2 = k^2 - 2 = 5^2 - 2 = 25 - 2 = 23`.",
            "Part (b): `x^3 + 1/x^3 = k^3 - 3k = 5^3 - 3(5) = 125 - 15 = 110`.",
          ],
          ans: "(a) 23  |  (b) 110",
        },
        {
          title: "No-Solution Linear System Condition",
          level: "Easy",
          q: "Find `k` so that `2x + 3y = 7` and `4x + ky = 10` have **no solution**.",
          steps: [
            "Parallel lines (no solution) require `a1/a2 = b1/b2 != c1/c2`.",
            "Here `2/4 = 3/k => 1/2 = 3/k => k = 6`.",
            "Check constant ratio: `c1/c2 = 7/10 != 1/2` -> confirmed inconsistent (no solution)!",
          ],
          ans: "k is 6",
        },
        {
          title: "Zero-Sum Cube Shortcut",
          level: "Medium",
          q: "Without cubing each number directly, evaluate `15^3 + (-9)^3 + (-6)^3`.",
          steps: [
            "Set `a = 15, b = -9, c = -6`. Check sum: `a + b + c = 15 - 9 - 6 = 0`!",
            "Since `a + b + c = 0`, apply `a^3 + b^3 + c^3 = 3abc`.",
            "`3 × 15 × (-9) × (-6) = 45 × 54 = 2,430`.",
          ],
          ans: "2,430",
        },
        {
          title: "Vieta's Formulas on Non-Monic Quadratic",
          level: "Medium",
          q: "If `alpha` and `beta` are roots of `2x^2 - 7x + 3 = 0`, find **(a)** `alpha^2 + beta^2` and **(b)** `1/alpha + 1/beta`.",
          steps: [
            "Sum `S = alpha + beta = -(-7)/2 = 7/2`; Product `P = alpha × beta = 3/2`.",
            "Part (a): `alpha^2 + beta^2 = S^2 - 2P = (7/2)^2 - 2(3/2) = 49/4 - 3 = (49 - 12)/4 = 37/4`.",
            "Part (b): `1/alpha + 1/beta = S / P = (7/2) ÷ (3/2) = 7/3`.",
          ],
          ans: "(a) 37/4  |  (b) 7/3",
        },
        {
          title: "Modulus Inequality & Integer Count",
          level: "Hard",
          q: "Solve `|2x - 5| <= 7` and count how many **integer values** of `x` satisfy it.",
          steps: [
            "Unwrap modulus: `-7 <= 2x - 5 <= 7`.",
            "Add `5` to all three parts: `-2 <= 2x <= 12`.",
            "Divide by `+2`: `-1 <= x <= 6`.",
            "Integers in `[-1, 6]` are `{-1, 0, 1, 2, 3, 4, 5, 6}` -> `6 - (-1) + 1 = 8` integers.",
          ],
          ans: "[-1, 6]  (8 integers)",
        },
        {
          title: "Finding Unknowns via Remainder & Factor Theorems",
          level: "Hard",
          q: "Polynomial `P(x) = x^3 + ax^2 + bx + 6` is exactly divisible by `(x - 2)` and leaves remainder `12` when divided by `(x - 1)`. Find `a` and `b`.",
          steps: [
            "Factor `(x - 2)` => `P(2) = 0`: `8 + 4a + 2b + 6 = 0 => 4a + 2b = -14 => 2a + b = -7` (Eq 1).",
            "Remainder `12` with `(x - 1)` => `P(1) = 12`: `1 + a + b + 6 = 12 => a + b = 5` (Eq 2).",
            "Subtract Eq 2 from Eq 1: `a = -12`. Substitute back: `-12 + b = 5 => b = 17`.",
          ],
          ans: "a: -12,  b: 17",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Catch sign slips immediately and avoid losing valid roots.",
    },
    {
      type: "callout",
      title: "Speed Shortcuts",
      items: [
        "**Check `a + b + c = 0` First:** Whenever you see three cubes added or subtracted, immediately test if the bases sum to zero -> instant `3abc`!",
        "**Test Simple Values on Identity MCQs:** Plugging `a = 1, b = 2` lets you verify simplified algebraic expressions in seconds (just ensure options don't tie!).",
        "**Never Solve for `alpha, beta` Individually:** Use Vieta's `S = -b/a` and `P = c/a` directly for `alpha^2 + beta^2`, `alpha^3 + beta^3`, and `1/alpha + 1/beta`.",
        "**For Integer Counts in `[L, R]`:** Inclusive count = `R - L + 1`; strictly between `(L, R)` = `R - L - 1`.",
      ],
    },
    {
      type: "callout",
      title: "Common Mistakes to Avoid",
      redBorder: true,
      items: [
        "**Trap 1 - Freshman's Dream:** `(a + b)^2` is **NOT** `a^2 + b^2`! Never drop the middle term `2ab`.",
        "**Trap 2 - Forgetting to Flip `<` / `>`:** Dividing `-3x <= 9` by `-3` gives ==x greater than or equal to -3==, NOT `x <= -3`.",
        "**Trap 3 - Sign Flip in Remainder Theorem:** Dividing by `(x + 2)` means plugging **`x = -2`**, NOT `+2`.",
        "**Trap 4 - Dividing Both Sides by `x`:** Solving `x^2 = 5x` by canceling `x` gives only `x = 5` and **loses the valid root `x = 0`**! Always move terms to one side: `x(x - 5) = 0`.",
        "**Trap 5 - Dropping the Leading Negative in `-b/a`:** In `3x^2 - 12x + 7 = 0`, `b = -12`, so `-b/a = -(-12)/3 = +4`.",
      ],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Expand `(3x - 2)^2` completely.",
      options: ["9x^2 - 4", "9x^2 + 12x + 4", "9x^2 - 12x + 4", "6x^2 - 12x + 4"],
      ans: "C",
      sol: "Apply `(a - b)^2 = a^2 - 2ab + b^2` with `a = 3x` and `b = 2`: `(3x)^2 - 2(3x)(2) + 2^2 = 9x^2 - 12x + 4`.",
    },
    {
      level: "Easy",
      q: "Evaluate `104 × 96` using the difference-of-squares identity.",
      options: ["9,984", "9,996", "10,016", "9,884"],
      ans: "A",
      sol: "Rewrite as `(100 + 4)(100 - 4) = 100^2 - 4^2 = 10,000 - 16 = 9,984`.",
    },
    {
      level: "Easy",
      q: "Solve for `x`: `5x - 7 = 2x + 11`.",
      options: ["4", "5", "8", "6"],
      ans: "D",
      sol: "Subtract `2x` from both sides: `3x - 7 = 11`. Add `7`: `3x = 18`. Divide by `3`: `x = 6`. Check: `5(6)-7 = 23` and `2(6)+11 = 23`.",
    },
    {
      level: "Easy",
      q: "If `x + 1/x = 4`, what is the value of `x^2 + 1/x^2`?",
      options: ["16", "14", "18", "12"],
      ans: "B",
      sol: "Square both sides: `(x + 1/x)^2 = x^2 + 2 + 1/x^2 = 16`. Subtract `2`: `x^2 + 1/x^2 = 14`.",
    },
    {
      level: "Easy",
      q: "What is the **sum of the roots** of `3x^2 - 12x + 7 = 0`?",
      options: ["-4", "7/3", "4", "12"],
      ans: "C",
      sol: "Here `a = 3, b = -12, c = 7`. By Vieta's formula, sum `= -b/a = -(-12) / 3 = 12 / 3 = 4`.",
    },
    {
      level: "Easy",
      q: "What is the **product of the roots** of `2x^2 + 5x - 14 = 0`?",
      options: ["-7", "7", "-5/2", "-14"],
      ans: "A",
      sol: "Here `a = 2, b = 5, c = -14`. By Vieta's formula, product `= c/a = -14 / 2 = -7`.",
    },
    {
      level: "Easy",
      q: "By the Remainder Theorem, find the remainder when `P(x) = x^2 + 3x + 5` is divided by `(x - 2)`.",
      options: ["5", "11", "13", "15"],
      ans: "D",
      sol: "Set `x - 2 = 0 => x = 2`. Remainder = `P(2) = 2^2 + 3(2) + 5 = 4 + 6 + 5 = 15`.",
    },
    {
      level: "Medium",
      q: "Solve the linear system `2x + y = 11` and `x - y = 1`. What is the value of `x × y`?",
      options: ["7", "12", "16", "9"],
      ans: "B",
      sol: "Add the two equations to eliminate `y`: `3x = 12 => x = 4`. Substitute into `x - y = 1`: `4 - y = 1 => y = 3`. Product `x × y = 4 × 3 = 12`.",
    },
    {
      level: "Medium",
      q: "For what value of `k` do `3x + 2y = 5` and `6x + ky = 10` have **infinitely many solutions**?",
      options: ["4", "2", "-4", "6"],
      ans: "A",
      sol: "Infinitely many solutions require `a1/a2 = b1/b2 = c1/c2`. Since `3/6 = 5/10 = 1/2`, we need `2/k = 1/2 => k = 4`.",
    },
    {
      level: "Medium",
      q: "If `x - 1/x = 3`, find the value of `x^3 - 1/x^3`.",
      options: ["18", "27", "36", "45"],
      ans: "C",
      sol: "Cube both sides: `(x - 1/x)^3 = x^3 - 1/x^3 - 3(x - 1/x)`. So `x^3 - 1/x^3 = 3^3 + 3(3) = 27 + 9 = 36`.",
    },
    {
      level: "Medium",
      q: "Evaluate `12^3 + (-7)^3 + (-5)^3`.",
      options: ["0", "-1,260", "420", "1,260"],
      ans: "D",
      sol: "Notice `12 + (-7) + (-5) = 0`! Apply `a^3 + b^3 + c^3 = 3abc = 3 × 12 × (-7) × (-5) = 36 × 35 = 1,260`.",
    },
    {
      level: "Medium",
      q: "For what **positive** value of `p` does the quadratic `x^2 + px + 16 = 0` have **two equal real roots**?",
      options: ["4", "8", "16", "32"],
      ans: "B",
      sol: "Equal real roots occur when discriminant `D = b^2 - 4ac = 0`: `p^2 - 4(1)(16) = 0 => p^2 = 64`. Since `p > 0`, `p = 8`.",
    },
    {
      level: "Medium",
      q: "If `alpha` and `beta` are the roots of `x^2 - 6x + 5 = 0`, find `1/alpha + 1/beta`.",
      options: ["6/5", "5/6", "-6/5", "11/5"],
      ans: "A",
      sol: "Combine over a common denominator: `1/alpha + 1/beta = (alpha + beta) / (alpha × beta)`. Here `S = 6` and `P = 5`, so the value is `6/5`.",
    },
    {
      level: "Medium",
      q: "Solve the linear inequality `-3x + 5 <= 14`.",
      options: ["x <= -3", "x <= 3", "x >= -3", "x >= 3"],
      ans: "C",
      sol: "Subtract `5` from both sides: `-3x <= 9`. Divide both sides by `-3` and **flip the inequality sign**: `x >= -3`.",
    },
    {
      level: "Medium",
      q: "If `(x + 1)` is a factor of `P(x) = x^3 + 2x^2 + kx + 4`, find the value of `k`.",
      options: ["-5", "3", "-3", "5"],
      ans: "D",
      sol: "By the Factor Theorem, `(x + 1)` is a factor iff `P(-1) = 0`: `(-1)^3 + 2(-1)^2 + k(-1) + 4 = 0 => -1 + 2 - k + 4 = 0 => 5 - k = 0 => k = 5`.",
    },
    {
      level: "Medium",
      q: "What is the value of the **discriminant** `D` of the quadratic equation `2x^2 + 5x - 3 = 0`?",
      options: ["49", "1", "25", "-49"],
      ans: "A",
      sol: "Here `a = 2, b = 5, c = -3`. Substitute carefully: `D = b^2 - 4ac = 5^2 - 4(2)(-3) = 25 - (-24) = 25 + 24 = 49`. (Watch the double negative on `-4ac`!)",
    },
    {
      level: "Hard",
      q: "If `a + b + c = 10` and `ab + bc + ca = 31`, find `a^2 + b^2 + c^2`.",
      options: ["69", "38", "162", "62"],
      ans: "B",
      sol: "From `(a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)`: `10^2 = (a^2 + b^2 + c^2) + 2(31) => 100 = (a^2 + b^2 + c^2) + 62 => a^2 + b^2 + c^2 = 38`.",
    },
    {
      level: "Hard",
      q: "If `x + 1/x = 3`, find the value of `x^4 + 1/x^4`.",
      options: ["47", "49", "51", "79"],
      ans: "A",
      sol: "Apply the square shortcut twice! First: `x^2 + 1/x^2 = 3^2 - 2 = 7`. Second: `x^4 + 1/x^4 = (x^2 + 1/x^2)^2 - 2 = 7^2 - 2 = 49 - 2 = 47`.",
    },
    {
      level: "Hard",
      q: "If `alpha` and `beta` are the roots of `2x^2 - 8x + 3 = 0`, find `alpha^2 + beta^2`.",
      options: ["16", "10", "13", "19"],
      ans: "C",
      sol: "Sum `S = -(-8)/2 = 4`; Product `P = 3/2`. Therefore `alpha^2 + beta^2 = S^2 - 2P = 4^2 - 2(3/2) = 16 - 3 = 13`.",
    },
    {
      level: "Hard",
      q: "How many **integer values** of `x` satisfy the strict modulus inequality `|x - 4| < 3`?",
      options: ["7", "6", "3", "5"],
      ans: "D",
      sol: "`|x - 4| < 3` means `-3 < x - 4 < 3`. Add `4` throughout: `1 < x < 7`. Valid integers are `{2, 3, 4, 5, 6}` -> `5` integers.",
    },
    {
      level: "Hard",
      q: "Solve the quadratic inequality `x^2 - 5x + 6 <= 0`.",
      options: ["x <= 2 or x >= 3", "2 <= x <= 3", "-3 <= x <= -2", "2 < x < 3"],
      ans: "B",
      sol: "Factor the quadratic: `(x - 2)(x - 3) <= 0`. The product of two factors is `<= 0` when they have opposite signs (or equal 0), which occurs between the roots: `2 <= x <= 3`.",
    },
    {
      level: "Hard",
      q: "If `x + 1/x = 2` (for a real number `x`), what is the value of `x^7 + 1/x^7`?",
      options: ["1", "128", "2", "14"],
      ans: "C",
      sol: "Multiply by `x`: `x^2 + 1 = 2x => x^2 - 2x + 1 = 0 => (x - 1)^2 = 0`, which forces `x = 1`. Therefore `x^7 + 1/x^7 = 1^7 + 1/1^7 = 1 + 1 = 2`.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      headers: ["Topic", "Must-Know Formula", "Instant Check"],
      rows: [
        ["Core Identities", "(a±b)^2 | a^2-b^2 | (a+b+c)^2", "If a+b+c=0 => sum cubes = 3abc"],
        ["Reciprocals", "x+1/x=k => sq: k^2-2, cube: k^3-3k", "For x-1/x=k => +2 and +3k"],
        ["Linear Systems", "a1/a2 vs b1/b2 vs c1/c2", "!= unique | =,!= none | =,= inf"],
        ["Quadratics", "D=b^2-4ac | S=-b/a | P=c/a", "D>0 two | D=0 equal | D<0 none"],
        ["Modulus & Poly", "|x-a|<=d => [a-d, a+d] | rem = P(a)", "For (x+k), plug x = -k"],
      ],
      colWidths: [1.5, 2.8, 2.3],
      fullWidth: true,
      fontSize: 7.25,
    },
    {
      type: "callout",
      title: "Top 5 Algebra Error Checks",
      text: "Check **(1)** Middle term `2ab` in `(a±b)^2`? **(2)** Flipped `<`/`>` when dividing by a negative? **(3)** Correct sign for `-b/a`? **(4)** Plugged `-k` for divisor `(x+k)`? **(5)** Did not divide out variable `x` and lose `x = 0`?",
      fullWidth: true,
    },
  ],
};

export default [QA_19, QA_20, QA_21, QA_22];

function optVal(pdf, qNum, expected) {
  const q = pdf.practiceQuestions[qNum - 1];
  const idx = { A: 0, B: 1, C: 2, D: 3 }[q.ans];
  assert.equal(q.options[idx], expected, `${pdf.filename} Q${qNum}: expected '${expected}' at ${q.ans}, got '${q.options[idx]}'`);
}

function checkMeta(pdf, expectedLen) {
  assert.equal(pdf.practiceQuestions.length, expectedLen, `${pdf.filename} MCQ count`);
  assert.ok(pdf.folderLabel.length <= 22, `${pdf.filename} folderLabel too long: ${pdf.folderLabel}`);
  const counts = { A: 0, B: 0, C: 0, D: 0 };
  const lvls = { Easy: 0, Medium: 0, Hard: 0 };
  for (const q of pdf.practiceQuestions) {
    counts[q.ans]++;
    lvls[q.level]++;
  }
  assert.ok(counts.A >= 4 && counts.B >= 4 && counts.C >= 4 && counts.D >= 4, `${pdf.filename} unbalanced answers: ${JSON.stringify(counts)}`);
  assert.ok(lvls.Easy >= 5 && lvls.Medium >= 5 && lvls.Hard >= 5, `${pdf.filename} unbalanced levels: ${JSON.stringify(lvls)}`);
}

export function verify() {
  // Meta & distribution checks
  checkMeta(QA_19, 22);
  checkMeta(QA_20, 22);
  checkMeta(QA_21, 22);
  checkMeta(QA_22, 22);

  // ---- QA_19 Worked Examples ----
  assert.equal(2 * 4 * 3, 24);
  assert.equal(NCR(4, 2) * NCR(6, 1) + NCR(4, 3) * NCR(6, 0), 40);
  assert.equal(FACT(7) / (FACT(2) * FACT(2)), 1260);
  assert.equal(FACT(5) * FACT(3), 720);
  assert.equal(FACT(4) * NPR(5, 3), 1440);
  assert.equal(FACT(4) * FACT(2), 48);
  assert.equal(FACT(5) / 2, 60);
  assert.equal(NCR(10, 2) - NCR(4, 2) + 1, 40);
  assert.equal(NCR(10, 3) - NCR(4, 3), 116);

  // ---- QA_19 MCQs (all 22) ----
  optVal(QA_19, 1, String(FACT(0) + FACT(3) + FACT(4)));
  optVal(QA_19, 2, String(NPR(6, 2)));
  optVal(QA_19, 3, String(NCR(7, 3)));
  optVal(QA_19, 4, String(4 * 3 * 2));
  optVal(QA_19, 5, String(FACT(5)));
  optVal(QA_19, 6, String(NCR(9, 2)));
  optVal(QA_19, 7, String((8 * (8 - 3)) / 2));
  optVal(QA_19, 8, String(FACT(5) / FACT(2)));
  // Brute force 3-digit numbers from {0,2,4,6,8} no repeat
  let c9 = 0;
  for (const a of [2, 4, 6, 8])
    for (const b of [0, 2, 4, 6, 8])
      for (const c of [0, 2, 4, 6, 8])
        if (a !== b && b !== c && a !== c) c9++;
  optVal(QA_19, 9, String(c9));
  // Brute force 3-digit odd numbers from {1..6} with repeat
  let c10 = 0;
  for (let a = 1; a <= 6; a++)
    for (let b = 1; b <= 6; b++)
      for (let c = 1; c <= 6; c++)
        if (c % 2 === 1) c10++;
  optVal(QA_19, 10, String(c10));
  optVal(QA_19, 11, String(FACT(4) * FACT(2)));
  optVal(QA_19, 12, String(FACT(6) - FACT(5) * FACT(2)));
  assert.equal(FACT(4) * NPR(5, 2), 480);
  optVal(QA_19, 13, String(FACT(4) * FACT(3)));
  optVal(QA_19, 14, String(NCR(5, 2) * NCR(4, 2)));
  optVal(QA_19, 15, String(FACT(6)));
  optVal(QA_19, 16, String(FACT(6) / 2));
  optVal(QA_19, 17, String(NCR(4, 3) * NCR(6, 1) + NCR(4, 4) * NCR(6, 0)));
  optVal(QA_19, 18, (FACT(10) / (FACT(3) * FACT(3) * FACT(2))).toLocaleString("en-US"));
  // Brute force 4-digit > 4000 from {2,3,4,5,6} no repeat
  let c19 = 0;
  const ds = [2, 3, 4, 5, 6];
  for (const a of ds)
    for (const b of ds)
      for (const c of ds)
        for (const d of ds)
          if (new Set([a, b, c, d]).size === 4 && a * 1000 + b * 100 + c * 10 + d > 4000) c19++;
  optVal(QA_19, 19, String(c19));
  optVal(QA_19, 20, (FACT(5) * NPR(6, 3)).toLocaleString("en-US"));
  optVal(QA_19, 21, String(NCR(8, 3) - NCR(3, 3)));
  optVal(QA_19, 22, String(2 ** 6 - 1));

  // ---- QA_20 Worked Examples ----
  const dicePairs = [];
  for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) dicePairs.push(i + j);
  assert.equal(FRAC(dicePairs.filter((s) => s === 8).length, 36), "5/36");
  assert.equal(FRAC(dicePairs.filter((s) => s >= 10).length, 36), "1/6");
  assert.equal(FRAC(26 + 4 - 2, 52), "7/13");
  assert.equal(FRAC(NCR(5, 2), NCR(12, 2)), "5/33");
  assert.equal(FRAC(NCR(5, 1) * NCR(4, 1), NCR(12, 2)), "10/33");
  assert.equal(FRAC(1 - (2 / 3) * (3 / 4) * (4 / 5) < 0 ? 0 : 60 - 2 * 3 * 4, 60), "3/5");
  assert.equal(FRAC(1 * 3 * 4 + 2 * 1 * 4 + 2 * 3 * 1, 60), "13/30");
  assert.equal(FRAC(20, 60), "1/3");
  assert.equal(FRAC(100 - (60 + 50 - 20), 100), "1/10");

  // ---- QA_20 MCQs (all 22) ----
  optVal(QA_20, 1, FRAC(3, 6));
  optVal(QA_20, 2, (1 - 0.38).toFixed(2));
  optVal(QA_20, 3, FRAC(3, 3 + 5));
  optVal(QA_20, 4, FRAC(4, 52));
  optVal(QA_20, 5, FRAC(2, 4));
  optVal(QA_20, 6, FRAC(6 + 5, 6 + 4 + 5));
  optVal(QA_20, 7, FRAC(dicePairs.filter((s) => s === 7).length, 36));
  optVal(QA_20, 8, FRAC(NCR(3, 2) + NCR(3, 3), 8));
  optVal(QA_20, 9, FRAC(dicePairs.filter((s) => s >= 9).length, 36));
  optVal(QA_20, 10, FRAC(6, 52));
  optVal(QA_20, 11, FRAC(13 + 4 - 1, 52));
  optVal(QA_20, 12, FRAC(NCR(4, 2), NCR(52, 2)));
  optVal(QA_20, 13, FRAC(4 * 4, 10 * 10));
  optVal(QA_20, 14, FRAC(4 * 3, 10 * 9));
  optVal(QA_20, 15, FRAC(1, 7));
  optVal(QA_20, 16, (0.4 + 0.5 - 0.15).toFixed(2));
  optVal(QA_20, 17, FRAC(2 * 4 + 3 * 5 - 2 * 3, 20));
  optVal(QA_20, 18, FRAC(NCR(5, 1) * NCR(3, 1), NCR(8, 2)));
  optVal(QA_20, 19, FRAC(15 - 2 * 1, 15));
  optVal(QA_20, 20, FRAC(4, 26));
  optVal(QA_20, 21, FRAC(10, 35));
  optVal(QA_20, 22, FRAC(FACT(3) * FACT(2), FACT(4)));

  // ---- QA_21 Worked Examples ----
  assert.equal(Math.sqrt(21 * 8 * 7 * 6), 84);
  assert.equal(0.5 * 16 * 12, 96);
  assert.equal(4 * Math.hypot(8, 6), 40);
  assert.equal((60 * 2 * 22 * 21) / (360 * 7), 22);
  assert.equal((60 * 22 * 21 * 21) / (360 * 7), 231);
  assert.equal(22 + 42, 64);
  assert.equal(Math.hypot(7, 24), 25);
  assert.equal((22 * 7 * 25) / 7, 550);
  assert.equal(550 + (22 * 49) / 7, 704);
  assert.equal((22 * 49 * 24) / (3 * 7), 1232);
  assert.equal((22 * (25 - 16) * 14) / 7, 396);
  assert.equal((2 * 22 * (5 + 4) * 14) / 7, 792);
  assert.equal((6 / 2) ** 3, 27);
  assert.equal(((27 * 4 * 4 - 4 * 36) / (4 * 36)) * 100, 200);

  // ---- QA_21 MCQs (all 22) ----
  optVal(QA_21, 1, `${14 * 9} cm^2`);
  optVal(QA_21, 2, "10 sqrt(2) cm");
  assert.ok(Math.abs(Math.hypot(10, 10) - 10 * Math.sqrt(2)) < 1e-9);
  optVal(QA_21, 3, "16 sqrt(3) cm^2");
  assert.equal((8 * 8) / 4, 16);
  optVal(QA_21, 4, `${15 * 8} cm^2`);
  optVal(QA_21, 5, `${0.5 * (12 + 18) * 10} cm^2`);
  optVal(QA_21, 6, `${2 * (22 / 7) * 14} cm`);
  optVal(QA_21, 7, `${6 ** 3} cm^3`);
  optVal(QA_21, 8, `${Math.sqrt(18 * 9 * 8 * 1)} cm^2`);
  optVal(QA_21, 9, `${4 * Math.hypot(12, 5)} cm`);
  optVal(QA_21, 10, `${(22 / 7) * 7 + 2 * 7} cm`);
  optVal(QA_21, 11, `${(90 / 360) * (22 / 7) * 14 * 14} cm^2`);
  optVal(QA_21, 12, `${24 * 18 - 20 * 14} m^2`);
  optVal(QA_21, 13, `${Math.sqrt(12 ** 2 + 9 ** 2 + 8 ** 2)} m`);
  optVal(QA_21, 14, `${2 * (22 / 7) * 7 * (7 + 10)} cm^2`);
  optVal(QA_21, 15, `${3 * (22 / 7) * 7 * 7} cm^2`);
  optVal(QA_21, 16, `${(22 * 49 * 12) / (3 * 7)} cm^3`);
  optVal(QA_21, 17, `${((500 * 2 * 22 * 35) / (7 * 100)).toLocaleString("en-US")} m`);
  optVal(QA_21, 18, `${((22 * (100 - 49) * 14) / 7).toLocaleString("en-US")} cm^3`);
  optVal(QA_21, 19, String((9 / 3) ** 3));
  optVal(QA_21, 20, String((36 * 8) / ((1 / 3) * 9 * 4)));
  optVal(QA_21, 21, `${((1.1 ** 3 - 1) * 100).toFixed(1)}%`);
  optVal(QA_21, 22, `${2 * (12 * 4 + 4 * 4 + 4 * 12)} cm^2`);

  // ---- QA_22 Worked Examples ----
  assert.equal(5 ** 2 - 2, 23);
  assert.equal(5 ** 3 - 3 * 5, 110);
  assert.equal(2 / 4, 3 / 6);
  assert.notEqual(2 / 4, 7 / 10);
  assert.equal(15 ** 3 + (-9) ** 3 + (-6) ** 3, 2430);
  assert.equal(3 * 15 * -9 * -6, 2430);
  assert.equal((7 / 2) ** 2 - 2 * (3 / 2), 37 / 4);
  assert.equal((7 / 2) / (3 / 2), 7 / 3);
  let intEx5 = 0;
  for (let x = -20; x <= 20; x++) if (Math.abs(2 * x - 5) <= 7) intEx5++;
  assert.equal(intEx5, 8);
  const Pex6 = (x) => x ** 3 + (-12) * x ** 2 + 17 * x + 6;
  assert.equal(Pex6(2), 0);
  assert.equal(Pex6(1), 12);

  // ---- QA_22 MCQs (all 22) ----
  for (const x of [-3, 0, 2, 5]) assert.equal((3 * x - 2) ** 2, 9 * x * x - 12 * x + 4);
  optVal(QA_22, 1, "9x^2 - 12x + 4");
  optVal(QA_22, 2, (104 * 96).toLocaleString("en-US"));
  assert.equal(5 * 6 - 7, 2 * 6 + 11);
  optVal(QA_22, 3, "6");
  optVal(QA_22, 4, String(4 ** 2 - 2));
  optVal(QA_22, 5, String(-(-12) / 3));
  optVal(QA_22, 6, String(-14 / 2));
  optVal(QA_22, 7, String(2 ** 2 + 3 * 2 + 5));
  assert.equal(2 * 4 + 3, 11);
  assert.equal(4 - 3, 1);
  optVal(QA_22, 8, String(4 * 3));
  assert.equal(3 / 6, 2 / 4);
  assert.equal(2 / 4, 5 / 10);
  optVal(QA_22, 9, "4");
  optVal(QA_22, 10, String(3 ** 3 + 3 * 3));
  assert.equal(12 ** 3 + (-7) ** 3 + (-5) ** 3, 1260);
  optVal(QA_22, 11, (3 * 12 * -7 * -5).toLocaleString("en-US"));
  assert.equal(8 ** 2 - 4 * 1 * 16, 0);
  optVal(QA_22, 12, "8");
  optVal(QA_22, 13, FRAC(6, 5));
  for (const x of [-10, -4, -3, -2, 0, 5]) assert.equal(-3 * x + 5 <= 14, x >= -3);
  optVal(QA_22, 14, "x >= -3");
  assert.equal((-1) ** 3 + 2 * (-1) ** 2 + 5 * (-1) + 4, 0);
  optVal(QA_22, 15, "5");
  optVal(QA_22, 16, String(5 ** 2 - 4 * 2 * -3));
  optVal(QA_22, 17, String(10 ** 2 - 2 * 31));
  optVal(QA_22, 18, String((3 ** 2 - 2) ** 2 - 2));
  optVal(QA_22, 19, String(4 ** 2 - 2 * (3 / 2)));
  let int20 = 0;
  for (let x = -20; x <= 20; x++) if (Math.abs(x - 4) < 3) int20++;
  optVal(QA_22, 20, String(int20));
  for (const x of [0, 1, 2, 2.5, 3, 4]) assert.equal(x * x - 5 * x + 6 <= 0, x >= 2 && x <= 3);
  optVal(QA_22, 21, "2 <= x <= 3");
  assert.equal((1 - 1) ** 2, 0);
  optVal(QA_22, 22, String(1 ** 7 + 1 / 1 ** 7));
}
