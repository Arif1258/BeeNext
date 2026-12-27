import assert from "node:assert/strict";

// ---------------------------------------------------------------------------
// Shared Dataset for QA_25 (Data Interpretation) — single source of truth
// ---------------------------------------------------------------------------
const DI_YEARS = ["2021", "2022", "2023", "2024", "2025"];
const DI_NOVA_REV = [200, 240, 300, 360, 450]; // Rs. crore
const DI_NOVA_COST = [160, 180, 240, 270, 360]; // Rs. crore
const DI_NOVA_EXP_PCT = [20, 25, 30, 35, 40]; // % of NovaCore Revenue
const DI_PIXEL_REV = [160, 200, 250, 320, 400]; // Rs. crore
const DI_PIXEL_COST = [120, 160, 200, 256, 300]; // Rs. crore

const DI_PIE_2025 = [
  { label: "Salaries", pct: 40 },
  { label: "Technology", pct: 25 },
  { label: "Marketing", pct: 15 },
  { label: "Operations", pct: 12.5 },
  { label: "Misc", pct: 7.5 },
];

// Consistent 4-option set for QA_26 (Data Sufficiency)
const DS_OPTS = [
  "Statement I alone is sufficient",
  "Statement II alone is sufficient",
  "Both I and II together are sufficient",
  "Neither I nor II (even together) is sufficient",
];

// ---------------------------------------------------------------------------
// QA_23: Geometry (including Trigonometry & Heights/Distances) — 22 MCQs
// ---------------------------------------------------------------------------
const QA_23 = {
  filename: "QA_23_Geometry.pdf",
  moduleTag: "MODULE 23",
  folderLabel: "23. Geometry",
  title: "Geometry",
  subtitle:
    "Master lines, angles, triangles, quadrilaterals, polygons, circles, and heights-and-distances trigonometry from first principles.",
  keyOutcomes: [
    "Classify angle pairs and solve parallel-lines-with-transversal problems effortlessly.",
    "Apply triangle angle sum, exterior angle, Pythagoras triplets, congruence, and similarity area ratios.",
    "Compute polygon interior/exterior angles, diagonal counts, and circle chord/tangent/angle results.",
    "Use sin, cos, tan ratios, exact special angles (0° to 90°), and Pythagorean identities cleanly.",
    "Solve angle of elevation and angle of depression problems without trigonometric mistakes.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle:
        "Geometry studies shapes, lengths, and angles. Almost every test question reduces to spotting one hidden triangle, parallel pair, or circle rule.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "1.1 Why Geometry Feels Easier With Pictures",
    },
    {
      type: "text",
      text: "Think of geometry like reading a city map. A **point** is a pin on the map (zero size), a **line** extends forever both ways, a **ray** starts at one point and goes one way (like a torch beam), and a **line segment** has two fixed endpoints (like a road block). An **angle** simply measures how much one ray turns relative to another, measured in degrees (°). One full turn equals ==360°==.",
    },
    {
      type: "bullets",
      items: [
        "**Acute angle:** strictly between 0° and 90° (sharp corner).",
        "**Right angle:** exactly 90° (square corner, marked with a small box).",
        "**Obtuse angle:** strictly between 90° and 180° (wide corner).",
        "**Straight angle:** exactly 180° (a flat line). **Reflex angle:** between 180° and 360°.",
        "**Complementary angles:** two angles whose sum is ==90°== (e.g., 35° and 55°).",
        "**Supplementary angles:** two angles whose sum is ==180°== (e.g., 70° and 110°). Two adjacent angles forming a straight line are a **linear pair** (always sum to 180°).",
        "**Vertically opposite angles:** when two straight lines cross like an X, opposite angles are ==equal==.",
      ],
    },
    {
      type: "heading",
      text: "2.1 Parallel Lines Cut by a Transversal",
    },
    {
      type: "text",
      text: "When two parallel tracks (never meeting) are crossed by a slanted road called a **transversal**, 8 angles are created—4 acute (all equal!) and 4 obtuse (all equal!). Every acute angle + every obtuse angle sums to ==180°==.",
    },
    {
      type: "table",
      headers: ["Angle Pair Name", "Visual Position", "Relationship"],
      rows: [
        ["Corresponding (F-shape)", "Same corner at each crossing", "Equal"],
        ["Alternate interior (Z-shape)", "Between parallels, opposite sides", "Equal"],
        ["Alternate exterior", "Outside parallels, opposite sides", "Equal"],
        ["Co-interior / Allied (C-shape)", "Between parallels, same side", "Sum = 180°"],
        ["Linear pair", "Adjacent along same straight line", "Sum = 180°"],
      ],
      colWidths: [1.3, 1.35, 0.85],
    },
    {
      type: "diagram",
      kind: "geometry",
      fullWidth: true,
      height: 112,
      title: "Core 2D Shapes Overview (Angles, Sides & Key Segments)",
      note: "Always mark known right angles, equal sides, and radii first. A radius drawn to a point of tangency or chord midpoint creates a free right triangle.",
      shapes: [
        { kind: "triangle", caption: "Triangle: A+B+C = 180°", labels: { bottom: "base (b)", top: "vertex" } },
        { kind: "rightTriangle", caption: "Right Triangle: a^2+b^2=c^2", labels: { bottom: "a", left: "b", right: "c (hyp)" } },
        { kind: "rect", caption: "Rectangle: d = sqrt(l^2+b^2)", labels: { bottom: "length (l)", left: "b", diag: "d" } },
        { kind: "circle", caption: "Circle: Circumf. = 2 pi r", labels: { r: "radius r" } },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Learn why each rule holds so you never mix up squares, halves, or 180° vs 360° under test pressure.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Triangle Angle Sum & Exterior Angle",
          formula: "A + B + C = 180°   |   Exterior angle = sum of 2 opposite interior angles",
          why: "Draw a parallel line through the top vertex: alternate interior angles sit beside the top angle and form a straight line (180°). An exterior angle supplements C, so it must equal A + B.",
        },
        {
          name: "Pythagoras Theorem & Area Basics",
          formula: "a^2 + b^2 = c^2   |   Area = (1/2) × b × h   |   Equilateral: (sqrt(3)/4) × a^2",
          why: "Squares on the two legs add up to the square on the hypotenuse c. For any triangle, Area = sqrt(s(s-a)(s-b)(s-c)) where s = (a+b+c)/2 (Heron's formula).",
        },
        {
          name: "Regular Polygon (n Sides)",
          formula: "Interior sum = (n - 2)×180° | Each ext = 360°/n | Diagonals = n(n - 3)/2",
          why: "An n-gon splits into (n-2) triangles from one vertex. Walking around any convex polygon turns exactly 360° total. Each of n vertices connects to (n-3) non-adjacent vertices, divided by 2 to avoid double counting.",
        },
        {
          name: "Circle Angle & Power Theorems",
          formula: "Central = 2 × Inscribed | Chord: PA × PB = PC × PD | Tangent: PT^2 = PA × PB",
          why: "Isosceles triangles formed by two radii force the center angle to double the boundary angle. Thus an angle in a semicircle (central 180°) is always 90°. Opposite angles of a cyclic quadrilateral sum to 180°.",
        },
        {
          name: "Right-Triangle Inradius & Circumradius",
          formula: "Inradius r = (a + b - c)/2   |   Circumradius R = c/2",
          why: "Hypotenuse c is a diameter of the circumcircle, so R = c/2. Tangents from the three corners equate to give r = (a+b-c)/2.",
        },
        {
          name: "Trigonometry Ratios & Identities",
          formula: "sin = O/H, cos = A/H, tan = O/A | sin^2 + cos^2 = 1 | 1 + tan^2 = sec^2 | 1 + cot^2 = cosec^2",
          why: "Divide Pythagoras O^2 + A^2 = H^2 by H^2 to get sin^2 + cos^2 = 1. Divide by A^2 or O^2 for the other two identities. Remember tan = sin/cos.",
        },
      ],
    },
    {
      type: "heading",
      text: "3.1 Common Pythagorean Triplets & Multiples",
    },
    {
      type: "text",
      text: "Multiplying any base triplet by `k` (2, 3, 4, ...) creates a brand-new right triangle instantly (e.g., `3-4-5` scaled by 3 gives `9-12-15`).",
    },
    {
      type: "table",
      headers: ["Base Triplet", "Common Scaled Multiples", "Check (a^2 + b^2 = c^2)"],
      rows: [
        ["3, 4, 5", "6-8-10, 9-12-15, 12-16-20, 15-20-25", "9 + 16 = 25"],
        ["5, 12, 13", "10-24-26, 15-36-39", "25 + 144 = 169"],
        ["8, 15, 17", "16-30-34", "64 + 225 = 289"],
        ["7, 24, 25", "14-48-50", "49 + 576 = 625"],
        ["9, 40, 41", "18-80-82", "81 + 1600 = 1681"],
      ],
      colWidths: [1.0, 1.5, 0.9],
    },
    {
      type: "heading",
      text: "3.2 Quadrilateral Properties at a Glance",
    },
    {
      type: "table",
      headers: ["Shape", "Sides & Angles", "Diagonals & Area"],
      rows: [
        ["Parallelogram", "Opp sides parallel & equal; opp angles equal", "Bisect each other | Area = b × h"],
        ["Rectangle", "All angles 90°; opp sides equal", "Equal & bisect | Area = l × b"],
        ["Rhombus", "All 4 sides equal; opp angles equal", "Bisect at 90° | Area = (1/2) × d1 × d2"],
        ["Square", "All sides equal; all angles 90°", "Equal, bisect at 90° | Area = a^2"],
        ["Trapezium", "One pair of parallel sides (a, b)", "Area = (1/2) × (a + b) × h"],
        ["Kite", "Two pairs of equal adjacent sides", "Meet at 90° | Area = (1/2) × d1 × d2"],
      ],
      colWidths: [0.95, 1.35, 1.25],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Deepen intuition for similarity, congruence, polygons, circle geometry, and heights-and-distances trigonometry.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "5.1 Triangles: Inequality, Congruence & Similarity",
    },
    {
      type: "bullets",
      items: [
        "**Triangle Inequality:** Three lengths form a triangle only if the **sum of any two exceeds the third** (`a + b > c`, equivalently `|a - b| < c < a + b`). Sides 3, 4, 8 cannot close into a triangle because `3 + 4 < 8`.",
        "**Congruence (exact twin: same shape AND size):** Criteria are **SSS, SAS, ASA, AAS, RHS**. Notice AAA only proves shape, NOT size; SSA does not guarantee uniqueness.",
        "**Similarity (photo zoom: same shape, scaled size):** Criteria are **AA, SAS (equal included angle + proportional sides), SSS (all sides proportional)**. If side ratio is `k`, perimeter ratio is `k`, height ratio is `k`, and ==Area ratio is k^2==!",
        "**Midpoint Theorem:** Joining midpoints of two sides of a triangle produces a segment parallel to the third side and equal to **half** its length.",
      ],
    },
    {
      type: "heading",
      text: "5.2 Circles: Chords, Tangents & Cyclic Quadrilaterals",
    },
    {
      type: "bullets",
      items: [
        "**Perpendicular from Center to Chord:** It always **bisects** the chord! To find distance from center, draw a radius to the chord endpoint and use Pythagoras with half the chord.",
        "**Equal Chords Rule:** Equal chords sit at equal perpendicular distances from the center (and vice versa).",
        "**Tangent Rules:** A tangent touches the circle at exactly one point and is **perpendicular (90°)** to the radius there. Two tangents drawn from the same external point P have **equal lengths** (`PA = PB`).",
        "**Angles in the Same Segment:** Two inscribed angles standing on the same arc are equal. Any inscribed angle on a semicircle is ==90°==.",
        "**Cyclic Quadrilateral:** All 4 corners lie on one circle. Opposite angles ALWAYS sum to ==180°== (`A + C = 180°`, `B + D = 180°`).",
      ],
    },
    {
      type: "heading",
      red: true,
      text: "5.3 Trigonometry & Heights and Distances",
    },
    {
      type: "text",
      text: "Trigonometry simply turns right-triangle angle information into side ratios. Relative to an acute angle `theta`, the side across from `theta` is **Opposite (O)**, the touching non-hypotenuse leg is **Adjacent (A)**, and the longest side across from 90° is **Hypotenuse (H)**. Reciprocals: `cosec = 1/sin`, `sec = 1/cos`, `cot = 1/tan`.",
    },
    {
      type: "table",
      headers: ["Ratio", "0°", "30°", "45°", "60°", "90°"],
      rows: [
        ["sin theta", "0", "1/2", "1/sqrt(2)", "sqrt(3)/2", "1"],
        ["cos theta", "1", "sqrt(3)/2", "1/sqrt(2)", "1/2", "0"],
        ["tan theta", "0", "1/sqrt(3)", "1", "sqrt(3)", "Undefined"],
        ["cosec theta", "Undefined", "2", "sqrt(2)", "2/sqrt(3)", "1"],
        ["sec theta", "1", "2/sqrt(3)", "sqrt(2)", "2", "Undefined"],
        ["cot theta", "Undefined", "sqrt(3)", "1", "1/sqrt(3)", "0"],
      ],
      colWidths: [1.1, 0.75, 0.85, 0.9, 0.85, 0.9],
      fullWidth: true,
    },
    {
      type: "callout",
      title: "Zero-Stress Memory Trick for sin & Special Right Triangles",
      items: [
        "For **sin** of `0°, 30°, 45°, 60°, 90°`, compute `sqrt(0/4), sqrt(1/4), sqrt(2/4), sqrt(3/4), sqrt(4/4)` -> `0, 1/2, 1/sqrt(2), sqrt(3)/2, 1`! Reverse the row for **cos**, and divide `sin/cos` for **tan**.",
        "**30°-60°-90° triangle sides:** ratio is ==1 : sqrt(3) : 2== (shortest side faces 30°, middle faces 60°, longest faces 90°).",
        "**45°-45°-90° triangle sides:** ratio is ==1 : 1 : sqrt(2)== (isosceles right triangle).",
        "**Angle of Elevation** = angle turned **UP** from a horizontal eye line to a higher object. **Angle of Depression** = angle turned **DOWN** from a horizontal line to a lower object. Because both horizontals are parallel, the depression angle equals the elevation angle looking back up (alternate interior angles!).",
      ],
    },
    {
      type: "diagram",
      kind: "geometry",
      fullWidth: true,
      height: 118,
      title: "Special Right Triangles & Angle of Elevation Setup",
      note: "In Heights & Distances, ALWAYS draw the horizontal base and vertical tower perpendicular (90°). The angle of elevation sits strictly between the HORIZONTAL ground/eye line and the line of sight.",
      shapes: [
        { kind: "rightTriangle", caption: "30°-60°-90° (1 : sqrt(3) : 2)", labels: { bottom: "sqrt(3) k (adj 30°)", left: "1 k", right: "2 k" } },
        { kind: "rightTriangle", caption: "45°-45°-90° (1 : 1 : sqrt(2))", labels: { bottom: "1 k", left: "1 k", right: "sqrt(2) k" } },
        { kind: "rightTriangle", caption: "Tower Height = d × tan(theta)", labels: { bottom: "dist d", left: "h", right: "sight" } },
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Worked examples moving from Easy to Hard so you can see the exact drawing and logic sequence.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "Parallel Lines & Transversal",
          level: "Easy",
          q: "Two parallel lines are cut by a transversal. A pair of alternate interior angles measure `(4x - 10)°` and `(2x + 30)°`. Find `x` and the measure of each angle.",
          steps: [
            "1. Alternate interior angles between parallel lines are **equal** (Z-shape).",
            "2. Set up the equation: `4x - 10 = 2x + 30`.",
            "3. Subtract `2x` from both sides: `2x - 10 = 30` -> `2x = 40` -> `x = 20`.",
            "4. Substitute back: `4(20) - 10 = 70°`. Quick check: `2(20) + 30 = 70°`.",
          ],
          ans: "x is 20, angle is 70°",
        },
        {
          title: "Triangle Exterior Angle & Ratio",
          level: "Easy",
          q: "In triangle ABC, interior angles A and B are in the ratio `3 : 5`, and the exterior angle at C is `112°`. Find angles A, B, and C.",
          steps: [
            "1. By the exterior angle rule, `A + B = exterior angle at C = 112°`.",
            "2. Let `A = 3k` and `B = 5k`. Then `3k + 5k = 8k = 112°` -> `k = 14°`.",
            "3. Therefore `A = 3 × 14 = 42°`, `B = 5 × 14 = 70°`.",
            "4. Interior angle `C = 180° - 112° = 68°`. Check: `42° + 70° + 68° = 180°`.",
          ],
          ans: "A: 42°, B: 70°, C: 68°",
        },
        {
          title: "Similar Triangles Area Ratio",
          level: "Medium",
          q: "Triangle PQR is similar to triangle XYZ with `PQ = 6 cm` and corresponding side `XY = 9 cm`. If the area of triangle PQR is `32 cm^2`, find the area of triangle XYZ.",
          steps: [
            "1. Find the linear side ratio: `PQ / XY = 6 / 9 = 2 / 3`.",
            "2. Area ratio equals the **square** of the side ratio: `(2/3)^2 = 4 / 9`.",
            "3. Set up proportion: `32 / Area(XYZ) = 4 / 9`.",
            "4. Cross-multiply: `Area(XYZ) = (32 × 9) / 4 = 8 × 9 = 72 cm^2`.",
          ],
          ans: "72 cm^2",
        },
        {
          title: "Regular Polygon Sides & Diagonals",
          level: "Medium",
          q: "Each interior angle of a regular polygon is `150°`. Find its number of sides and total number of diagonals.",
          steps: [
            "1. Fastest trick: find the **exterior angle** first: `180° - 150° = 30°`.",
            "2. Because exterior angles always sum to `360°`: `n = 360° / 30° = 12` sides (dodecagon).",
            "3. Total diagonals formula: `n(n - 3) / 2 = 12 × 9 / 2 = 54` diagonals.",
          ],
          ans: "12 sides, 54 diagonals",
        },
        {
          title: "Circle Chord Distance & Central Angle",
          level: "Hard",
          q: "A chord of length `16 cm` lies inside a circle of radius `10 cm`. Find (a) its perpendicular distance from the center, and (b) the measure of an angle in a semicircle drawn in the same circle.",
          steps: [
            "1. Draw a perpendicular `OM` from center `O` to chord `AB`. It bisects the chord, so `AM = 16 / 2 = 8 cm`.",
            "2. Triangle `OMA` is right-angled at `M` with hypotenuse `OA = 10 cm` and leg `AM = 8 cm`.",
            "3. Recognize the scaled triplet `6-8-10` (or compute `sqrt(10^2 - 8^2) = sqrt(36) = 6 cm`).",
            "4. Any inscribed angle in a semicircle is half the central straight angle (`180° / 2 = 90°`).",
          ],
          ans: "Distance: 6 cm; semicircle angle: 90°",
        },
        {
          title: "Heights & Distances: Two Observation Points",
          level: "Hard",
          q: "A person standing on level ground observes the top of a vertical tower at an angle of elevation of `30°`. After walking `40 m` straight toward the tower, the angle of elevation becomes `60°`. Find the height of the tower.",
          steps: [
            "1. Let tower height be `h` and the closer distance to the tower base be `x`.",
            "2. From the closer point (`60°`): `tan 60° = h / x` -> `sqrt(3) = h / x` -> `x = h / sqrt(3)`.",
            "3. From the farther point (`30°`): `tan 30° = h / (x + 40)` -> `1/sqrt(3) = h / (x + 40)` -> `x + 40 = h × sqrt(3)`.",
            "4. Substitute `x = h / sqrt(3)`: `h/sqrt(3) + 40 = h × sqrt(3)` -> `40 = h × (sqrt(3) - 1/sqrt(3)) = h × (2/sqrt(3))`.",
            "5. Solve: `h = 40 × sqrt(3) / 2 = 20 × sqrt(3) m` (approx `34.64 m`).",
          ],
          ans: "20 sqrt(3) m",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Speed up geometry by recognizing ratios before calculating, and watch out for the six classic traps.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "7.1 High-Speed Geometry Shortcuts",
    },
    {
      type: "bullets",
      items: [
        "**Exterior-First Polygon Method:** Never solve `(n-2)×180/n = 144`! Always do `ext = 180 - 144 = 36°` -> `n = 360 / 36 = 10` in two seconds.",
        "**Spot Scaled Triplets Instantly:** See legs `18` and `24`? Divide by 6 -> `3, 4` -> hypotenuse is `5 × 6 = 30`! Saves squaring big numbers.",
        "**30°-60°-90° & 45°-45°-90° Ratio Skip:** Instead of writing `tan 30°` every time, label sides directly as `k`, `k×sqrt(3)`, and `2k`.",
        "**Area Scaling Rule:** If all sides/radii double (`2×`), area becomes `4×` (`2^2`) and 3D volume becomes `8×` (`2^3`).",
        "**Chord Midpoint Right Triangle:** Whenever a question gives chord length + radius (or distance), split the chord in half FIRST.",
      ],
    },
    {
      type: "callout",
      redBorder: true,
      title: "8.1 Common Mistakes to Avoid",
      items: [
        "**Complementary vs Supplementary mix-up:** *C* comes before *S* in the alphabet, just as `90°` comes before `180°`.",
        "**Using side ratio instead of squared ratio for Area:** Similar triangles with sides `2 : 5` have areas `4 : 25`, NOT `2 : 5`.",
        "**Assuming a figure is drawn to scale:** A corner that looks like `90°` is NOT `90°` unless marked or proven via triplets/theorems.",
        "**Measuring Elevation/Depression from the vertical wall:** Both angles are ALWAYS measured from a **horizontal** line.",
        "**Forgetting radius perpendicular to tangent:** Always mark `90°` between the radius and tangent at the contact point.",
      ],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "What is the supplement of an angle measuring 68°?",
      options: ["22°", "112°", "122°", "292°"],
      ans: "B",
      sol: "Supplementary angles sum to 180°. Therefore supplement = 180° - 68° = 112°. (22° would be the complement, 90° - 68°.)",
    },
    {
      level: "Easy",
      q: "Two complementary angles are in the ratio 2 : 7. What is the measure of the larger angle?",
      options: ["20°", "40°", "50°", "70°"],
      ans: "D",
      sol: "Complementary angles sum to 90°. Let the angles be 2k and 7k. Then 2k + 7k = 9k = 90° => k = 10°. Larger angle = 7 × 10° = 70°.",
    },
    {
      level: "Easy",
      q: "Two parallel lines are cut by a transversal. A pair of co-interior (allied) angles measure (3x + 10)° and (2x + 20)°. Find the value of x.",
      options: ["30", "35", "40", "45"],
      ans: "A",
      sol: "Co-interior angles sum to 180°. So (3x + 10) + (2x + 20) = 180 => 5x + 30 = 180 => 5x = 150 => x = 30. Check: 100° + 80° = 180°.",
    },
    {
      level: "Easy",
      q: "The three interior angles of a triangle are in the ratio 2 : 3 : 4. What is the largest angle?",
      options: ["40°", "60°", "70°", "80°"],
      ans: "D",
      sol: "Sum of triangle angles is 180°. 2k + 3k + 4k = 9k = 180° => k = 20°. Largest angle = 4 × 20° = 80° (angles are 40°, 60°, 80°).",
    },
    {
      level: "Easy",
      q: "Find the hypotenuse of a right-angled triangle whose perpendicular legs measure 9 cm and 12 cm.",
      options: ["15 cm", "18 cm", "21 cm", "13 cm"],
      ans: "A",
      sol: "By Pythagoras: c^2 = 9^2 + 12^2 = 81 + 144 = 225 => c = sqrt(225) = 15 cm. (This is the 3-4-5 triplet scaled by 3.)",
    },
    {
      level: "Easy",
      q: "What is the sum of all interior angles of a regular octagon (8-sided polygon)?",
      options: ["900°", "1080°", "1260°", "1440°"],
      ans: "B",
      sol: "Interior angle sum = (n - 2) × 180°. For n = 8: (8 - 2) × 180° = 6 × 180° = 1080°.",
    },
    {
      level: "Easy",
      q: "What is the exact value of sin 30° + cos 60°?",
      options: ["0", "1/2", "sqrt(3)/2", "1"],
      ans: "D",
      sol: "From the standard table, sin 30° = 1/2 and cos 60° = 1/2. Therefore sin 30° + cos 60° = 1/2 + 1/2 = 1.",
    },
    {
      level: "Medium",
      q: "An exterior angle of a triangle measures 125°. If one of the two opposite interior angles is 48°, what is the other opposite interior angle?",
      options: ["55°", "77°", "83°", "87°"],
      ans: "B",
      sol: "Exterior angle equals the sum of the two opposite interior angles. So other angle = 125° - 48° = 77°. Check: third interior angle is 55°, and 48° + 77° + 55° = 180°.",
    },
    {
      level: "Medium",
      q: "How many diagonals does a convex decagon (10-sided polygon) have?",
      options: ["28", "35", "40", "45"],
      ans: "B",
      sol: "Diagonals = n(n - 3) / 2. For n = 10: 10 × (10 - 3) / 2 = 10 × 7 / 2 = 35.",
    },
    {
      level: "Medium",
      q: "Each interior angle of a regular polygon is 144°. How many sides does the polygon have?",
      options: ["8", "9", "10", "12"],
      ans: "C",
      sol: "Exterior angle = 180° - 144° = 36°. Since all exterior angles sum to 360°, number of sides n = 360° / 36° = 10.",
    },
    {
      level: "Medium",
      q: "The diagonals of a rhombus measure 16 cm and 12 cm. Find the perimeter of the rhombus.",
      options: ["28 cm", "32 cm", "36 cm", "40 cm"],
      ans: "D",
      sol: "Diagonals of a rhombus bisect each other at 90°, forming 4 right triangles with legs 16/2 = 8 cm and 12/2 = 6 cm. Each side = sqrt(8^2 + 6^2) = 10 cm. Perimeter = 4 × 10 = 40 cm.",
    },
    {
      level: "Medium",
      q: "Two similar triangles have corresponding sides in the ratio 3 : 5. If the area of the smaller triangle is 27 cm^2, what is the area of the larger triangle?",
      options: ["45 cm^2", "60 cm^2", "75 cm^2", "81 cm^2"],
      ans: "C",
      sol: "Area ratio = (side ratio)^2 = 3^2 : 5^2 = 9 : 25. So 27 / A = 9 / 25 => A = (27 × 25) / 9 = 3 × 25 = 75 cm^2.",
    },
    {
      level: "Medium",
      q: "In a circle of radius 13 cm, a chord has length 24 cm. Find the perpendicular distance of the chord from the center of the circle.",
      options: ["5 cm", "6 cm", "8 cm", "11 cm"],
      ans: "A",
      sol: "Perpendicular from center bisects the chord into two 12 cm halves. Using Pythagoras with radius 13 cm: d = sqrt(13^2 - 12^2) = sqrt(169 - 144) = sqrt(25) = 5 cm.",
    },
    {
      level: "Medium",
      q: "A minor arc subtends a central angle of 116° at the center of a circle. What is the measure of the inscribed angle subtended by the same arc on the major arc?",
      options: ["29°", "32°", "48°", "58°"],
      ans: "D",
      sol: "The inscribed angle on the major arc equals half the central angle subtended by the same minor arc: 116° / 2 = 58°.",
    },
    {
      level: "Medium",
      q: "A 12 m ladder leans against a vertical wall and makes an angle of 60° with the horizontal ground. How far is the foot of the ladder from the base of the wall?",
      options: ["6 m", "6 sqrt(3) m", "12 sqrt(3) m", "4 m"],
      ans: "A",
      sol: "The ladder is the hypotenuse (12 m) and distance from wall is adjacent to 60°. So cos 60° = d / 12 => 1/2 = d / 12 => d = 6 m.",
    },
    {
      level: "Hard",
      q: "ABCD is a cyclic quadrilateral. If angle A = (2x + 15)° and angle C = (3x - 10)°, find the measure of angle C.",
      options: ["75°", "85°", "95°", "105°"],
      ans: "C",
      sol: "Opposite angles of a cyclic quadrilateral sum to 180°. Thus (2x + 15) + (3x - 10) = 180 => 5x + 5 = 180 => 5x = 175 => x = 35. Therefore angle C = 3(35) - 10 = 105 - 10 = 95° (and angle A = 85°, sum = 180°).",
    },
    {
      level: "Hard",
      q: "An external point P lies 17 cm away from the center O of a circle of radius 8 cm. Find the length of a tangent segment PT drawn from P to the circle.",
      options: ["9 cm", "12 cm", "15 cm", "16 cm"],
      ans: "C",
      sol: "Radius OT is perpendicular to tangent PT at T, so triangle OTP is right-angled at T with hypotenuse OP = 17 cm and leg OT = 8 cm. Thus PT = sqrt(17^2 - 8^2) = sqrt(289 - 64) = sqrt(225) = 15 cm.",
    },
    {
      level: "Hard",
      q: "Two chords AB and CD intersect inside a circle at point P. If AP = 6 cm, PB = 8 cm, and CP = 4 cm, find the length of PD.",
      options: ["12 cm", "14 cm", "16 cm", "18 cm"],
      ans: "A",
      sol: "By the intersecting chords theorem, PA × PB = PC × PD. So 6 × 8 = 4 × PD => 48 = 4 × PD => PD = 12 cm.",
    },
    {
      level: "Hard",
      q: "Each interior angle of a regular polygon is 4 times its exterior angle. Find the number of sides of the polygon.",
      options: ["8", "10", "12", "15"],
      ans: "B",
      sol: "Let exterior angle = e. Then interior angle = 4e. Since e + 4e = 180°, we get 5e = 180° => e = 36°. Number of sides n = 360° / 36° = 10.",
    },
    {
      level: "Hard",
      q: "If tan theta = 3/4 for an acute angle theta, what is the value of (sin theta + cos theta) / (cos theta - sin theta)?",
      options: ["1/7", "5", "7", "12/7"],
      ans: "C",
      sol: "Since tan theta = 3/4, take opposite = 3, adjacent = 4, hypotenuse = 5. Then sin theta = 3/5 and cos theta = 4/5. Numerator = 7/5, denominator = 1/5, so ratio = (7/5) / (1/5) = 7. (Shortcut: divide top & bottom by cos theta to get (1 + tan)/(1 - tan) = (7/4)/(1/4) = 7.)",
    },
    {
      level: "Hard",
      q: "From a point on level ground 20 m from the foot of a vertical tower, the angle of elevation of the top is 45°. If you walk an additional 20(sqrt(3) - 1) m directly away from the tower, what is the new angle of elevation?",
      options: ["15°", "30°", "60°", "75°"],
      ans: "B",
      sol: "At 45° and distance 20 m, height h = 20 × tan 45° = 20 m. New distance = 20 + 20(sqrt(3) - 1) = 20 sqrt(3) m. So tan(new angle) = 20 / (20 sqrt(3)) = 1/sqrt(3) => new angle = 30°.",
    },
    {
      level: "Hard",
      q: "From the top of a 60 m vertical cliff, the angles of depression of two boats aligned on the same side of the cliff base are 60° and 30°. What is the distance between the two boats?",
      options: ["20 sqrt(3) m", "30 sqrt(3) m", "40 sqrt(3) m", "60 sqrt(3) m"],
      ans: "C",
      sol: "Angles of depression equal the angles of elevation from the boats. Distance to closer boat d1 = 60 / tan 60° = 60 / sqrt(3) = 20 sqrt(3) m. Distance to farther boat d2 = 60 / tan 30° = 60 sqrt(3) m. Distance between boats = 60 sqrt(3) - 20 sqrt(3) = 40 sqrt(3) m.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      headers: ["Topic", "Must-Recall Rule", "Fast Check / Trap"],
      rows: [
        ["Lines & Angles", "Comp = 90° | Supp = 180° | Co-interior = 180°", "Alternate/corresponding equal ONLY if parallel"],
        ["Triangles", "Sum = 180° | Ext = sum of 2 opp int | a^2+b^2=c^2", "Similar area ratio = (side ratio)^2, not linear"],
        ["Polygons (n-gon)", "Ext sum = 360° | Each ext = 360°/n | Diags = n(n-3)/2", "Always find exterior angle first"],
        ["Circles", "Central = 2 × Inscribed | Cyclic opp = 180°", "Radius perpendicular to tangent & bisects chord"],
        ["Trigonometry", "sin^2+cos^2=1 | 30-60-90 -> 1:sqrt(3):2", "Elevation/depression from HORIZONTAL only"],
      ],
      colWidths: [1.0, 2.0, 1.5],
    },
  ],
};

// ---------------------------------------------------------------------------
// QA_24: Progressions and Series — 20 MCQs
// ---------------------------------------------------------------------------
const QA_24 = {
  filename: "QA_24_Progressions_and_Series.pdf",
  moduleTag: "MODULE 24",
  folderLabel: "24. Progressions",
  title: "Progressions and Series",
  subtitle:
    "Understand AP, GP, HP, AM-GM-HM inequalities, natural number power sums, and telescoping series with clear intuition.",
  keyOutcomes: [
    "Compute any term, term count, or sum of Arithmetic (AP) and Geometric (GP) progressions.",
    "Evaluate convergent infinite GP sums (|r| < 1) including bouncing-ball distance problems.",
    "Convert Harmonic Progressions (HP) into AP reciprocals cleanly to find any term or harmonic mean.",
    "Apply AM >= GM >= HM to find exact minimums of expressions like ax + b/x for positive x.",
    "Sum natural number powers (n, n^2, n^3) and solve telescoping fraction series by cancellation.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Think of a progression as evenly spaced stepping stones—and a series as adding up the numbers on every stone.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "1.1 Sequence vs Progression vs Series",
    },
    {
      type: "bullets",
      items: [
        "**Sequence:** any ordered list of numbers (`2, 3, 5, 7, 11, ...`).",
        "**Progression:** a sequence that follows a **consistent mathematical rule** between consecutive terms (add the same number, multiply by the same number, or take reciprocals of an AP).",
        "**Series:** the **sum** of a sequence's terms (`3 + 7 + 11 + 15 + ...`). `T_n` means the n-th term; `S_n` means the sum of the first `n` terms.",
      ],
    },
    {
      type: "diagram",
      kind: "numberLine",
      fullWidth: true,
      height: 88,
      title: "Visualizing an Arithmetic Progression (AP): Constant Jumps of d = +4",
      note: "From term 1 (a = 3) to term 6 (23), you take exactly (6 - 1) = 5 jumps of +4, NOT 6 jumps! That is why T_n = a + (n - 1)d.",
      ticks: [
        { label: "3", topLabel: "T1 (a)", highlight: true },
        { label: "7", topLabel: "T2" },
        { label: "11", topLabel: "T3" },
        { label: "15", topLabel: "T4" },
        { label: "19", topLabel: "T5" },
        { label: "23", topLabel: "T6", highlight: true },
      ],
      jumps: [
        { from: 0, to: 1, label: "+4", highlight: true },
        { from: 1, to: 2, label: "+4" },
        { from: 2, to: 3, label: "+4" },
        { from: 3, to: 4, label: "+4" },
        { from: 4, to: 5, label: "+4", highlight: true },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      headers: ["Progression", "Step Rule", "Sample Terms", "Middle Term of (a, b, c)"],
      rows: [
        ["AP (Arithmetic)", "Add constant d each step", "3, 7, 11, 15, ... (d = +4)", "b = (a + c) / 2"],
        ["GP (Geometric)", "Multiply by constant r each step", "2, 6, 18, 54, ... (r = 3)", "b^2 = a × c"],
        ["HP (Harmonic)", "Reciprocals 1/T form an AP", "1/2, 1/5, 1/8, 1/11, ...", "b = 2ac / (a + c)"],
      ],
      colWidths: [1.1, 1.35, 1.4, 1.2],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Memorize fewer formulas by seeing how each one arises from pairing, scaling, or taking reciprocals.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Arithmetic Progression (AP)",
          formula: "T_n = a + (n - 1)d   |   S_n = (n/2)[2a + (n - 1)d] = (n/2)(a + l)   |   n = (l - a)/d + 1",
          why: "Pair first + last terms (a + l), second + second-last (still a + l), and repeat n/2 times! That pairing trick gives S_n = n × (average of first and last).",
        },
        {
          name: "Geometric Progression (GP — Finite)",
          formula: "T_n = a × r^(n - 1)   |   S_n = a(r^n - 1) / (r - 1)  for r != 1   |   S_n = na  for r = 1",
          why: "Multiply S_n by r and subtract S_n: all middle terms cancel cleanly, leaving rS_n - S_n = a(r^n - 1).",
        },
        {
          name: "Infinite GP Sum (Strictly |r| < 1)",
          formula: "S_inf = a / (1 - r)    (only valid when -1 < r < 1)",
          why: "When |r| < 1, raising r to a huge power shrinks r^n toward 0, so a(1 - r^n)/(1 - r) settles to a/(1 - r). If |r| >= 1, terms never vanish and the sum diverges!",
        },
        {
          name: "Harmonic Progression (HP)",
          formula: "If T1, T2, T3... are in HP  <=>  1/T1, 1/T2, 1/T3... are in AP",
          why: "Take reciprocals, solve the AP problem completely using standard AP rules, then flip the final answer back! (Note: HP has NO simple universal sum formula.)",
        },
        {
          name: "Means & AM-GM-HM Inequality (Positive Numbers)",
          formula: "AM = (a+b)/2 >= GM = sqrt(ab) >= HM = 2ab/(a+b)   |   GM^2 = AM × HM",
          why: "Since (sqrt(a) - sqrt(b))^2 >= 0, expanding gives a + b >= 2 sqrt(ab) => AM >= GM. Equality happens ONLY when all numbers are equal!",
        },
        {
          name: "Special Natural Number Sums (1 to n)",
          formula: "Sum(k) = n(n+1)/2  |  Sum(k^2) = n(n+1)(2n+1)/6  |  Sum(k^3) = [n(n+1)/2]^2",
          why: "Check n = 3: 1+2+3 = 6; 1+4+9 = 14 = 3×4×7/6; 1+8+27 = 36 = 6^2. The sum of first n odd numbers = n^2; first n even numbers = n(n+1).",
        },
      ],
    },
    {
      type: "table",
      headers: ["Goal", "Smart Symmetric Choice", "Why It Helps"],
      rows: [
        ["3 terms in AP (sum given)", "a - d, a, a + d", "Adding them instantly cancels d -> 3a = sum!"],
        ["4 terms in AP (sum given)", "a - 3d, a - d, a + d, a + 3d", "Common diff is 2d; sum = 4a!"],
        ["3 terms in GP (product given)", "a/r, a, a×r", "Multiplying cancels r -> a^3 = product!"],
        ["Any term from S_n", "T_n = S_n - S_(n-1)  (T_1 = S_1)", "Removes sum of first (n-1) terms"],
      ],
      colWidths: [1.3, 1.3, 1.45],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Learn when to apply AM-GM, how HP models average speed, and how telescoping fractions collapse to two terms.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "5.1 Why Average Speed Uses HM (Not AM)",
    },
    {
      type: "text",
      text: "If you drive a fixed distance `D` forward at `40 km/h` and return the **same** distance `D` at `60 km/h`, your average speed is NOT `50 km/h`. You spend more time going slower! Total distance / total time = `2D / (D/40 + D/60) = 2×40×60 / (40+60) = 48 km/h` — the exact **Harmonic Mean**. Notice `HM (48) < GM (48.99) < AM (50)`!",
    },
    {
      type: "heading",
      text: "5.2 Telescoping Series (Cancellation Trick)",
    },
    {
      type: "text",
      text: "A **telescoping series** looks scary until each term splits into a **difference** so adjacent terms cancel like a folding pocket telescope. Key identity: `1 / [k(k + d)] = (1/d) × [1/k - 1/(k + d)]`. Check with `d = 1`: `1/k - 1/(k+1) = [(k+1) - k] / [k(k+1)] = 1 / [k(k+1)]`. When summed from `k = 1` to `n`: `(1 - 1/2) + (1/2 - 1/3) + ... + (1/n - 1/(n+1))` simplifies to **1 - 1/(n+1) = n/(n+1)**.",
    },
    {
      type: "heading",
      text: "5.3 Core Exam Question Patterns",
    },
    {
      type: "bullets",
      items: [
        "**Direct AP/GP Finding:** Given two terms (e.g., `T_4` and `T_9`), subtract to get `(9 - 4)d = T_9 - T_4` directly, or divide GP terms to get `r^(q-p) = T_q / T_p`.",
        "**Divisible Multiples Sum:** List first multiple `a`, last multiple `l`, find `n = (l - a)/d + 1`, then multiply `n × (a + l)/2`.",
        "**Infinite GP & Bouncing Ball:** First drop travels `H` once, while **each rebound** goes UP and comes DOWN (`2 × H r + 2 × H r^2 + ...`). Total distance = `H + 2 × [H r / (1 - r)]` = ==H(1 + r)/(1 - r)==!",
        "**AM-GM Optimization:** For `x > 0`, minimize `px + q/x` via `(px + q/x)/2 >= sqrt(px × q/x) = sqrt(pq)`, so minimum = ==2 sqrt(pq)==, achieved when `px = q/x`!",
        "**Quadratic Sum Formula (`S_n = An^2 + Bn`):** Any AP sum with no constant term is an AP! Common difference `d = 2A`, first term `T_1 = A + B`, and `T_n = S_n - S_(n-1)`.",
      ],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six fully worked solutions spanning Easy, Medium, and Hard progression techniques.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "AP Term & Sum",
          level: "Easy",
          q: "Find the 15th term and sum of the first 15 terms of the AP: `4, 9, 14, 19, ...`.",
          steps: [
            "1. Identify `a = 4`, `d = 9 - 4 = 5`, `n = 15`.",
            "2. `T_15 = a + (15 - 1)d = 4 + 14 × 5 = 4 + 70 = 74`.",
            "3. `S_15 = (n/2)(a + l) = (15/2)(4 + 74) = (15/2)(78) = 15 × 39 = 585`.",
          ],
          ans: "T_15: 74, S_15: 585",
        },
        {
          title: "Infinite Geometric Series",
          level: "Easy",
          q: "Evaluate the infinite sum: `12 + 4 + 4/3 + 4/9 + ...`.",
          steps: [
            "1. Check common ratio `r = 4 / 12 = 1/3`. Since `|1/3| < 1`, the infinite sum converges!",
            "2. Apply `S_inf = a / (1 - r)` with `a = 12` and `r = 1/3`.",
            "3. `S_inf = 12 / (1 - 1/3) = 12 / (2/3) = 12 × 3 / 2 = 18`.",
          ],
          ans: "18",
        },
        {
          title: "Three Numbers in AP (Symmetric Trick)",
          level: "Medium",
          q: "Three numbers in AP have a sum of `24` and a product of `440`. Find the three numbers.",
          steps: [
            "1. Choose terms symmetrically: `a - d, a, a + d`.",
            "2. Sum: `(a - d) + a + (a + d) = 3a = 24` -> `a = 8` immediately!",
            "3. Product: `(8 - d)(8)(8 + d) = 440` -> `64 - d^2 = 440 / 8 = 55`.",
            "4. Thus `d^2 = 9` -> `d = +/- 3`. Either way, the three numbers are `5, 8, 11`.",
          ],
          ans: "5, 8, 11",
        },
        {
          title: "Harmonic Progression via Reciprocal AP",
          level: "Medium",
          q: "In an HP, the 3rd term is `1/7` and the 7th term is `1/19`. Find the 12th term of the HP.",
          steps: [
            "1. Flip into the corresponding AP: `T_3(AP) = 7` and `T_7(AP) = 19`.",
            "2. Find `d`: `(7 - 3)d = 19 - 7` -> `4d = 12` -> `d = 3`.",
            "3. Find `a`: `a + 2(3) = 7` -> `a = 1`.",
            "4. Compute `T_12(AP) = 1 + 11 × 3 = 34`. Flip back: `T_12(HP) = 1/34`.",
          ],
          ans: "1/34",
        },
        {
          title: "AM-GM Minimum Value",
          level: "Hard",
          q: "For any positive real number `x > 0`, find the minimum possible value of `4x + 9/x` and the value of `x` where it occurs.",
          steps: [
            "1. Since `x > 0`, both `4x` and `9/x` are strictly positive, so AM >= GM applies.",
            "2. `(4x + 9/x) / 2 >= sqrt(4x × 9/x) = sqrt(36) = 6`.",
            "3. Multiply by 2: `4x + 9/x >= 12`.",
            "4. Equality holds when `4x = 9/x` -> `x^2 = 9/4` -> `x = 3/2` (taking positive root). Check: `4(1.5) + 9/1.5 = 6 + 6 = 12`.",
          ],
          ans: "Minimum 12 at x: 3/2",
        },
        {
          title: "Telescoping Series with Gap d = 2",
          level: "Hard",
          q: "Compute the exact sum: `1/(1×3) + 1/(3×5) + 1/(5×7) + ... + 1/(19×21)`.",
          steps: [
            "1. Notice the denominator gap is `d = 2` (`3 - 1 = 2`, `5 - 3 = 2`, ...).",
            "2. Apply the split identity: `1/[k(k+2)] = (1/2) × [1/k - 1/(k+2)]`.",
            "3. Factor out `1/2`: `(1/2) × [(1/1 - 1/3) + (1/3 - 1/5) + ... + (1/19 - 1/21)]`.",
            "4. All internal fractions cancel, leaving `(1/2) × (1 - 1/21) = (1/2) × (20/21) = 10/21`.",
          ],
          ans: "10/21",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Keep calculations short with middle-term averages and steer clear of the classic infinite-GP and HP traps.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "7.1 Time-Saving Tricks",
    },
    {
      type: "bullets",
      items: [
        "**Odd-Count AP Sum:** For an AP with an odd number of terms, the **middle term IS the average**, so `Sum = n × middle term` (e.g., 5 consecutive terms around 12 sum to `5 × 12 = 60`).",
        "**Sum of Odd / Even Numbers:** First `n` odd integers sum to `n^2` (`1+3+5+7+9 = 25`); first `n` even integers sum to `n(n+1)` (`2+4+6+8 = 20`).",
        "**Instant Common Difference:** Never build simultaneous equations for `a` and `d`! Just compute `d = (T_q - T_p) / (q - p)`.",
        "**Telescoping Sanity Check:** Always plug the first two terms directly to confirm your `1/d` factor before cancelling.",
      ],
    },
    {
      type: "callout",
      redBorder: true,
      title: "8.1 Common Mistakes to Avoid",
      items: [
        "**Off-by-one term count:** From 7 to 127 in steps of 6, `n = (127 - 7)/6 + 1 = 21`, NOT `20`! Always add 1.",
        "**Applying `a/(1-r)` when `|r| >= 1`:** Series like `2 + 4 + 8 + ...` blow up to infinity; never plug `r = 2` into `a/(1-r)`.",
        "**Forgetting `1/d` in telescoping splits:** `1/(1×3) != 1/1 - 1/3`; it equals `(1/2)(1/1 - 1/3)`.",
        "**Double-counting or single-counting the bouncing ball drop:** First drop goes DOWN once; every bounce goes UP and DOWN (2×).",
        "**Using AM-GM on negative values:** `x + 1/x` can be `-2` when `x = -1`. AM >= GM requires strictly positive terms!",
      ],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Find the 12th term of the Arithmetic Progression: 5, 9, 13, 17, ...",
      options: ["49", "53", "57", "61"],
      ans: "A",
      sol: "Here a = 5, d = 9 - 5 = 4, n = 12. T_12 = a + (n - 1)d = 5 + 11 × 4 = 5 + 44 = 49.",
    },
    {
      level: "Easy",
      q: "Find the sum of the first 20 terms of the AP: 3, 7, 11, ...",
      options: ["820", "840", "860", "880"],
      ans: "A",
      sol: "Here a = 3, d = 4, n = 20. S_20 = (20/2)[2(3) + 19(4)] = 10 × (6 + 76) = 10 × 82 = 820.",
    },
    {
      level: "Easy",
      q: "How many terms are in the finite AP: 7, 13, 19, ..., 127?",
      options: ["18", "19", "20", "21"],
      ans: "D",
      sol: "Here a = 7, d = 6, l = 127. Number of terms n = (l - a)/d + 1 = (127 - 7)/6 + 1 = 120/6 + 1 = 20 + 1 = 21.",
    },
    {
      level: "Easy",
      q: "Find the 6th term of the Geometric Progression: 3, 6, 12, 24, ...",
      options: ["96", "108", "128", "192"],
      ans: "A",
      sol: "Here a = 3, r = 6 / 3 = 2, n = 6. T_6 = a × r^(n-1) = 3 × 2^5 = 3 × 32 = 96.",
    },
    {
      level: "Easy",
      q: "What is the sum of the first 15 odd positive integers (1 + 3 + 5 + ... + 29)?",
      options: ["196", "200", "210", "225"],
      ans: "D",
      sol: "The sum of the first n odd positive integers equals n^2. For n = 15: 15^2 = 225.",
    },
    {
      level: "Easy",
      q: "Find the sum of the infinite Geometric Progression: 18 + 6 + 2 + 2/3 + ...",
      options: ["24", "27", "30", "36"],
      ans: "B",
      sol: "First term a = 18, common ratio r = 6/18 = 1/3. Since |r| < 1, S_inf = a / (1 - r) = 18 / (2/3) = 27.",
    },
    {
      level: "Medium",
      q: "Evaluate the sum of squares: 1^2 + 2^2 + 3^2 + ... + 10^2.",
      options: ["385", "405", "425", "455"],
      ans: "A",
      sol: "Using Sum(k^2) = n(n+1)(2n+1)/6 for n = 10: (10 × 11 × 21) / 6 = 2310 / 6 = 385.",
    },
    {
      level: "Medium",
      q: "Evaluate the sum of cubes: 1^3 + 2^3 + 3^3 + 4^3 + 5^3 + 6^3.",
      options: ["216", "343", "400", "441"],
      ans: "D",
      sol: "Using Sum(k^3) = [n(n+1)/2]^2 for n = 6: [6 × 7 / 2]^2 = 21^2 = 441. Check: 1+8+27+64+125+216 = 441.",
    },
    {
      level: "Medium",
      q: "Find the sum of all positive integers from 1 to 100 that are divisible by 4.",
      options: ["1300", "1352", "1400", "1450"],
      ans: "A",
      sol: "The AP is 4, 8, 12, ..., 100. Count n = (100 - 4)/4 + 1 = 25. Sum = (25/2)(4 + 100) = 25 × 52 = 1300.",
    },
    {
      level: "Medium",
      q: "In an AP, the 4th term is 17 and the 9th term is 37. What is the 15th term?",
      options: ["57", "61", "65", "69"],
      ans: "B",
      sol: "d = (T_9 - T_4) / (9 - 4) = (37 - 17) / 5 = 4. Then T_15 = T_9 + (15 - 9)d = 37 + 6 × 4 = 37 + 24 = 61.",
    },
    {
      level: "Medium",
      q: "If 3 arithmetic means are inserted between 6 and 26, what is the 2nd arithmetic mean?",
      options: ["11", "12", "14", "16"],
      ans: "D",
      sol: "Total terms = 5 (6, M1, M2, M3, 26). Common difference d = (26 - 6)/(5 - 1) = 20/4 = 5. Terms are 6, 11, 16, 21, 26. The 2nd arithmetic mean M2 = 16.",
    },
    {
      level: "Medium",
      q: "Find the sum of the first 5 terms of the GP: 2, 6, 18, ...",
      options: ["162", "242", "244", "484"],
      ans: "B",
      sol: "Here a = 2, r = 3, n = 5. S_5 = a(r^n - 1)/(r - 1) = 2(3^5 - 1)/(3 - 1) = 2(243 - 1)/2 = 242.",
    },
    {
      level: "Medium",
      q: "Three numbers in AP have a sum of 30 and the sum of their squares is 318. What is the largest of the three numbers?",
      options: ["11", "12", "13", "15"],
      ans: "C",
      sol: "Let the numbers be a - d, a, a + d. Sum = 3a = 30 => a = 10. Sum of squares = (10-d)^2 + 10^2 + (10+d)^2 = 300 + 2d^2 = 318 => 2d^2 = 18 => d^2 = 9 => d = +/- 3. The numbers are 7, 10, 13, so the largest is 13.",
    },
    {
      level: "Medium",
      q: "For the two numbers 4 and 16, what is the difference AM - HM (Arithmetic Mean minus Harmonic Mean)?",
      options: ["2.0", "2.4", "3.2", "3.6"],
      ans: "D",
      sol: "AM = (4 + 16)/2 = 10. HM = 2 × 4 × 16 / (4 + 16) = 128 / 20 = 6.4. Therefore AM - HM = 10 - 6.4 = 3.6. (GM = sqrt(64) = 8, confirming AM > GM > HM.)",
    },
    {
      level: "Hard",
      q: "In a Harmonic Progression (HP), the 2nd term is 1/5 and the 5th term is 1/11. What is the 10th term of the HP?",
      options: ["1/19", "1/21", "1/23", "1/25"],
      ans: "B",
      sol: "Corresponding AP terms: T_2 = 5, T_5 = 11. So d = (11 - 5)/(5 - 2) = 2, and a = 5 - 2 = 3. Thus T_10(AP) = 3 + 9 × 2 = 21. Taking reciprocal gives T_10(HP) = 1/21.",
    },
    {
      level: "Hard",
      q: "If x is a strictly positive real number (x > 0), what is the minimum possible value of 9x + 16/x?",
      options: ["12", "18", "24", "25"],
      ans: "C",
      sol: "By AM >= GM on positive terms 9x and 16/x: (9x + 16/x)/2 >= sqrt(9x × 16/x) = sqrt(144) = 12. So 9x + 16/x >= 24. Equality occurs when 9x = 16/x => x = 4/3 (check: 12 + 12 = 24).",
    },
    {
      level: "Hard",
      q: "A ball is dropped from a height of 60 m. Each time it hits the ground, it rebounds to 2/3 of its previous height. What is the total vertical distance it travels before coming to rest?",
      options: ["180 m", "240 m", "300 m", "360 m"],
      ans: "C",
      sol: "Initial drop = 60 m. First rebound height = 60 × 2/3 = 40 m. Each rebound goes up and down, so rebound total = 2 × [40 / (1 - 2/3)] = 2 × 120 = 240 m. Total distance = 60 + 240 = 300 m. (Shortcut: H(1+r)/(1-r) = 60 × (5/3)/(1/3) = 300 m.)",
    },
    {
      level: "Hard",
      q: "Evaluate the sum: 1/(1×2) + 1/(2×3) + 1/(3×4) + ... + 1/(99×100).",
      options: ["98/100", "99/100", "100/101", "99/101"],
      ans: "B",
      sol: "Split each term as 1/k - 1/(k+1): (1 - 1/2) + (1/2 - 1/3) + ... + (1/99 - 1/100). All inner terms cancel, leaving 1 - 1/100 = 99/100.",
    },
    {
      level: "Hard",
      q: "Evaluate: 1/(2×5) + 1/(5×8) + 1/(8×11) + 1/(11×14) + 1/(14×17).",
      options: ["1/17", "1/10", "5/34", "5/17"],
      ans: "C",
      sol: "Denominator gap d = 3, so 1/[k(k+3)] = (1/3)[1/k - 1/(k+3)]. Summing cancels middle terms: (1/3)(1/2 - 1/17) = (1/3)(15/34) = 5/34.",
    },
    {
      level: "Hard",
      q: "The sum of the first n terms of a sequence is given by S_n = 3n^2 + 5n. What is the 10th term T_10?",
      options: ["56", "59", "62", "65"],
      ans: "C",
      sol: "T_10 = S_10 - S_9. Compute S_10 = 3(100) + 5(10) = 350. Compute S_9 = 3(81) + 5(9) = 243 + 45 = 288. Therefore T_10 = 350 - 288 = 62.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      headers: ["Concept", "Core Formula", "Watch-Out"],
      rows: [
        ["AP", "T_n = a+(n-1)d | S_n = (n/2)(a+l)", "n = (l-a)/d + 1 (don't skip +1)"],
        ["GP", "T_n = a r^(n-1) | S_inf = a/(1-r)", "Infinite sum valid ONLY for |r| < 1"],
        ["HP & Means", "Flip HP -> AP | AM >= GM >= HM", "GM^2 = AM × HM (positive numbers only)"],
        ["Power Sums", "n(n+1)/2 | n(n+1)(2n+1)/6 | [n(n+1)/2]^2", "First n odds = n^2 | First n evens = n(n+1)"],
        ["Telescoping", "1/[k(k+d)] = (1/d)(1/k - 1/(k+d))", "Don't forget the 1/d factor in front!"],
      ],
      colWidths: [1.0, 2.0, 1.5],
    },
  ],
};

// ---------------------------------------------------------------------------
// QA_25: Data Interpretation — 20 MCQs tied to unified chart + note
// ---------------------------------------------------------------------------
const QA_25 = {
  filename: "QA_25_Data_Interpretation.pdf",
  moduleTag: "MODULE 25",
  folderLabel: "25. Data Interpretation",
  title: "Data Interpretation",
  subtitle:
    "Read tables, bar graphs, line charts, and pie charts accurately, compute ratios and growth rates fast, and avoid percentage-point traps.",
  keyOutcomes: [
    "Extract exact values quickly from tables, grouped bar graphs, line charts, and pie charts.",
    "Convert smoothly between pie chart percentages, rupee/crore values, and central angles (% × 3.6°).",
    "Distinguish clearly between percentage change, absolute change, and percentage points.",
    "Rank ratios and growth rates rapidly using cross-multiplication and 10%/5%/1% benchmarks.",
    "Compare multiple pie charts safely even when their total amounts differ.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Data Interpretation (DI) rewards careful reading and smart estimation more than heavy calculation.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "Every DI set gives you raw facts inside a **table**, **bar graph**, **line chart**, or **pie chart**, then asks arithmetic questions (totals, averages, ratios, % growth, shares). Think of DI as **reading a scoreboard**: verify the units (Rs. lakh vs Rs. crore, thousands vs %), identify the legend color, and pull ONLY the numbers the question actually needs.",
    },
    {
      type: "table",
      fullWidth: true,
      headers: ["Chart Type", "Best Used For", "First Thing to Check"],
      rows: [
        ["Table", "Exact multi-column figures & mixed units", "Row/column headers, unit line, totals row"],
        ["Bar Graph", "Comparing categories side by side", "Y-axis scale & starting value, legend series"],
        ["Line Chart", "Trends & rate of change over time", "Slope steepness = absolute jump (not always % jump)"],
        ["Pie Chart", "Part-to-whole percentage or angle share", "Total value represented by 100% (= 360°)"],
      ],
      colWidths: [0.95, 1.5, 1.55],
    },
    {
      type: "diagram",
      kind: "chart",
      chartType: "bar",
      fullWidth: true,
      height: 128,
      title: "Sample Grouped Bar Graph: Quarterly Units Produced (Plant X vs Plant Y)",
      note: "Dark bars show Plant X, red bars show Plant Y. Notice Q3 has the tallest Plant X bar (150) while Q4 has the widest Plant Y jump (100 -> 140).",
      labels: ["Q1", "Q2", "Q3", "Q4"],
      maxVal: 160,
      series: [
        { name: "Plant X", values: [90, 120, 150, 110] },
        { name: "Plant Y", values: [80, 95, 100, 140] },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Only five core formulas power virtually all Data Interpretation questions.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Percentage Change (Growth / Drop)",
          formula: "% Change = [(New - Old) / Old] × 100%",
          why: "You always measure growth relative to where you STARTED (the Old/base value). Going from 100 to 120 is +20%; dropping back from 120 to 100 is -16.67% because the base changed to 120!",
        },
        {
          name: "Percentage Points vs Percentage Change",
          formula: "Percentage Points = New% - Old%   |   % Change in share = (New% - Old%) / Old% × 100%",
          why: "If market share rises from 20% to 25%, it rose by 5 percentage points—NOT 5%! Relative to 20%, that is (5/20) × 100 = +25% growth.",
        },
        {
          name: "Pie Chart Conversion Rule",
          formula: "Central Angle = % × 3.6°   |   Value = (Angle / 360°) × Total   |   % = (Angle / 360°) × 100",
          why: "A full circle is 360°, which represents 100%. So 1% always equals 360° / 100 = 3.6° (and 10% = 36°, 25% = 90°).",
        },
        {
          name: "Average & Weighted Average",
          formula: "Avg = Sum / Count   |   Combined Avg = (n1×A1 + n2×A2) / (n1 + n2)",
          why: "Never average two averages directly unless their group sizes n1 and n2 are identical!",
        },
        {
          name: "Profit % on Cost (Default Business Rule)",
          formula: "Profit = Revenue - Cost   |   Profit % = (Profit / Cost) × 100%",
          why: "Unless a question explicitly says 'margin on revenue/sales', Profit % is always computed with Cost as the denominator.",
        },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      headers: ["Percentage", "Fraction", "Pie Angle", "Percentage", "Fraction", "Pie Angle"],
      rows: [
        ["5%", "1/20", "18°", "20%", "1/5", "72°"],
        ["10%", "1/10", "36°", "25%", "1/4", "90°"],
        ["12.5%", "1/8", "45°", "33.33%", "1/3", "120°"],
        ["16.67%", "1/6", "60°", "50%", "1/2", "180°"],
      ],
      colWidths: [0.8, 0.75, 0.75, 0.8, 0.75, 0.75],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "See how line charts reveal rate-of-change traps and how pie charts convert shares cleanly.",
      fullWidth: true,
    },
    {
      type: "diagram",
      kind: "chart",
      chartType: "line",
      fullWidth: true,
      height: 122,
      title: "Sample Line Chart: Monthly Orders (in hundreds) — Region A vs Region B",
      note: "Region A grew by the exact same +20 every month (40->60->80->100->120), yet % growth slowed from +50% to +33.3% to +25% to +20% because the starting base grew larger!",
      labels: ["Month 1", "Month 2", "Month 3", "Month 4", "Month 5"],
      maxVal: 140,
      series: [
        { name: "Region A", values: [40, 60, 80, 100, 120] },
        { name: "Region B", values: [60, 40, 55, 75, 95] },
      ],
    },
    {
      type: "diagram",
      kind: "chart",
      chartType: "pie",
      fullWidth: true,
      height: 126,
      title: "Sample Pie Chart: Annual Department Budget (Total = Rs. 500 lakh)",
      note: "Multiply each % by 3.6° for its exact central angle: R&D = 30 × 3.6 = 108°, Marketing = 24 × 3.6 = 86.4°, Ops = 20 × 3.6 = 72°, HR = 16 × 3.6 = 57.6°, Admin = 10 × 3.6 = 36°.",
      segments: [
        { label: "R&D", value: 150 },
        { label: "Marketing", value: 120 },
        { label: "Operations", value: 100 },
        { label: "HR", value: 80 },
        { label: "Admin", value: 50 },
      ],
    },
    {
      type: "heading",
      text: "5.1 Fast Fraction Comparison (No Long Division!)",
    },
    {
      type: "text",
      text: "To check which fraction is larger—say `47/120` vs `59/150`—**cross-multiply**: compare `47 × 150 = 7050` against `59 × 120 = 7080`. Since `7080 > 7050`, `59/150` is strictly larger! Also, if a fraction's numerator grows by a bigger percentage than its denominator, the fraction increases.",
    },
    {
      type: "heading",
      text: "5.2 Comparing Two Pie Charts Safely",
    },
    {
      type: "text",
      text: "A 40% slice of a `Rs. 200 lakh` pie (`Rs. 80 lakh`) is **smaller** than a 25% slice of a `Rs. 500 lakh` pie (`Rs. 125 lakh`). Never compare raw angles or percentages across two pies with different totals—convert to absolute amounts first (or take the ratio `(p1 × T1) / (p2 × T2)`).",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked examples built directly from the sample charts above.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "Bar Graph Total & Average",
          level: "Easy",
          q: "Using the Plant X vs Plant Y bar graph above, find the average quarterly output of Plant X and the total Q4 output of both plants combined.",
          steps: [
            "1. Read Plant X values: Q1=90, Q2=120, Q3=150, Q4=110.",
            "2. Sum = 90 + 120 + 150 + 110 = 470. Average = 470 / 4 = 117.5 units.",
            "3. Q4 combined = Plant X (110) + Plant Y (140) = 250 units.",
          ],
          ans: "Avg: 117.5 units; Q4 total: 250 units",
        },
        {
          title: "Pie Chart Value & Central Angle",
          level: "Easy",
          q: "From the Rs. 500 lakh Department Budget pie chart above, what is the combined central angle for Marketing (Rs. 120 lakh) and Admin (Rs. 50 lakh)?",
          steps: [
            "1. Combined value = 120 + 50 = Rs. 170 lakh.",
            "2. Share of total = 170 / 500 = 34%.",
            "3. Central angle = 34 × 3.6° = 122.4°.",
          ],
          ans: "122.4°",
        },
        {
          title: "Line Chart: Equal Absolute Jumps vs Shrinking % Growth",
          level: "Medium",
          q: "In the Region A line chart above (M1=40, M2=60, M3=80, M4=100, M5=120), compare Month 2's % growth against Month 5's % growth.",
          steps: [
            "1. Month 1 -> 2: +20 on 40 = +50.0%.",
            "2. Month 2 -> 3: +20 on 60 = +33.3%.",
            "3. Month 3 -> 4: +20 on 80 = +25.0%.",
            "4. Month 4 -> 5: +20 on 100 = +20.0%. Every jump is +20, yet Month 2 wins (+50%) because its base (40) is smallest!",
          ],
          ans: "Month 2 (+50%) vs Month 5 (+20%)",
        },
        {
          title: "Percentage Points Trap",
          level: "Medium",
          q: "A product's defect rate dropped from 15% to 12% of total units. Express this change in (a) percentage points and (b) percentage reduction.",
          steps: [
            "1. Percentage points = simple subtraction: 15% - 12% = 3 percentage points lower.",
            "2. Relative percentage reduction = (15 - 12) / 15 × 100% = (3/15) × 100% = 20% reduction.",
          ],
          ans: "3 percentage points; 20% reduction",
        },
        {
          title: "Comparing Slices From Different-Sized Pies",
          level: "Hard",
          q: "Branch 1 has total expenses of Rs. 400 lakh with 30% on Rent. Branch 2 has total expenses of Rs. 500 lakh with 26% on Rent. Which branch spends more on Rent, and by how much?",
          steps: [
            "1. Don't pick Branch 1 just because 30% > 26%!",
            "2. Branch 1 Rent = 30% of 400 = Rs. 120 lakh.",
            "3. Branch 2 Rent = 26% of 500 = Rs. 130 lakh.",
            "4. Branch 2 spends Rs. 130 - Rs. 120 = Rs. 10 lakh more.",
          ],
          ans: "Branch 2 by Rs. 10 lakh",
        },
        {
          title: "Cross-Multiplication Ratio Ranking",
          level: "Hard",
          q: "In the Sample Line Chart above, find in which month the ratio `Region B / Region A` is strictly highest (among Months 1, 2, 3, 4).",
          steps: [
            "1. Write ratios: M1 = 60/40 = 1.50; M2 = 40/60 < 1; M3 = 55/80 < 1; M4 = 75/100 < 1.",
            "2. M1 is the ONLY month where Region B exceeds Region A (ratio > 1)!",
            "3. Even without decimals, comparing numerator vs denominator eliminates M2, M3, and M4 instantly.",
          ],
          ans: "Month 1 (ratio 3/2, i.e., 1.50)",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Trim 30 seconds off every DI question with mental anchor percentages and smart base-shifting.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "7.1 Mental Calculation Shortcuts",
    },
    {
      type: "bullets",
      items: [
        "**10% / 5% / 1% Building Blocks:** Need 35% of 360? `30% (108) + 5% (18) = 126` in two seconds! Never write long multiplication.",
        "**Base-Shift Average Method:** To average `240, 255, 270, 235, 250`, subtract `250`: offsets are `-10, +5, +20, -15, 0` (sum = `0`!). Average = `250 + 0/5 = 250`.",
        "**Scan Options First:** If options are `18%, 24%, 29%, 35%` (far apart), rough rounding works cleanly. If options are `27.8%, 28.1%, 28.4%`, compute precisely!",
        "**Ignore Unused Rows/Columns:** Mark only the asked years/series with a finger or mental note before doing any arithmetic.",
      ],
    },
    {
      type: "callout",
      redBorder: true,
      title: "8.1 Common Mistakes to Avoid",
      items: [
        "**Dividing by the New value instead of the Old value** when computing percentage increase/decrease.",
        "**Reading 'percentage points' as '% change'** (e.g., 20% -> 40% is +20 percentage points, which is a +100% increase!).",
        "**Using Revenue as the denominator for Profit %** unless the question specifically states 'margin on revenue/sales'.",
        "**Comparing raw slice angles across two pie charts** that have different totals.",
        "**Reading the wrong legend bar or rounding too early** in multi-step percentage calculations.",
      ],
    },
  ],
  practiceNoteTitle: "Unified Practice Dataset: NovaCore & PixelSoft (2021-2025) + NovaCore 2025 Cost Breakdown",
  practiceNote:
    "**Table A — Annual Figures (Revenue & Cost in Rs. crore; Export % is % of NovaCore Revenue):**\n" +
    "`2021 | NovaCore Rev: 200 | NovaCore Cost: 160 | NovaCore Export: 20% | PixelSoft Rev: 160 | PixelSoft Cost: 120`\n" +
    "`2022 | NovaCore Rev: 240 | NovaCore Cost: 180 | NovaCore Export: 25% | PixelSoft Rev: 200 | PixelSoft Cost: 160`\n" +
    "`2023 | NovaCore Rev: 300 | NovaCore Cost: 240 | NovaCore Export: 30% | PixelSoft Rev: 250 | PixelSoft Cost: 200`\n" +
    "`2024 | NovaCore Rev: 360 | NovaCore Cost: 270 | NovaCore Export: 35% | PixelSoft Rev: 320 | PixelSoft Cost: 256`\n" +
    "`2025 | NovaCore Rev: 450 | NovaCore Cost: 360 | NovaCore Export: 40% | PixelSoft Rev: 400 | PixelSoft Cost: 300`\n" +
    "**Table B — NovaCore 2025 Total Cost Breakdown (Pie Chart Split, Total Cost = Rs. 360 crore = 100% = 360°):**\n" +
    "`Salaries: 40%  |  Technology: 25%  |  Marketing: 15%  |  Operations: 12.5%  |  Misc: 7.5%`\n" +
    "*Definitions:* `Profit = Revenue - Cost` | `Profit % = (Profit / Cost) × 100%` | `Domestic Revenue = Revenue - Export Revenue`.",
  practiceDiagram: {
    type: "diagram",
    kind: "chart",
    chartType: "bar",
    height: 126,
    title: "Practice Bar Chart: Annual Revenue of NovaCore & PixelSoft (Rs. crore, 2021-2025)",
    note: "Use this chart together with Table A and Table B above for ALL 20 practice questions below. Every value matches Table A exactly.",
    labels: DI_YEARS,
    maxVal: 500,
    series: [
      { name: "NovaCore Revenue", values: DI_NOVA_REV },
      { name: "PixelSoft Revenue", values: DI_PIXEL_REV },
    ],
  },
  practiceQuestions: [
    {
      level: "Easy",
      q: "What is the total revenue of NovaCore across all five years (2021-2025)?",
      options: ["Rs. 1550 crore", "Rs. 1600 crore", "Rs. 1620 crore", "Rs. 1650 crore"],
      ans: "A",
      sol: "Sum NovaCore revenues: 200 + 240 + 300 + 360 + 450 = 440 + 300 + 360 + 450 = 740 + 810 = Rs. 1550 crore.",
    },
    {
      level: "Easy",
      q: "What is the average annual revenue of PixelSoft across the five years (2021-2025)?",
      options: ["Rs. 256 crore", "Rs. 262 crore", "Rs. 266 crore", "Rs. 270 crore"],
      ans: "C",
      sol: "Total PixelSoft revenue = 160 + 200 + 250 + 320 + 400 = 1330 crore. Average = 1330 / 5 = Rs. 266 crore.",
    },
    {
      level: "Easy",
      q: "Find the ratio of NovaCore's revenue to PixelSoft's revenue in 2023.",
      options: ["5 : 4", "6 : 5", "7 : 6", "4 : 3"],
      ans: "B",
      sol: "In 2023, NovaCore revenue = 300 and PixelSoft revenue = 250. Ratio = 300 : 250 = 6 : 5 (divide both by 50).",
    },
    {
      level: "Easy",
      q: "What is the difference between NovaCore's revenue and PixelSoft's revenue in 2024?",
      options: ["Rs. 30 crore", "Rs. 40 crore", "Rs. 50 crore", "Rs. 64 crore"],
      ans: "B",
      sol: "In 2024, NovaCore revenue = 360 and PixelSoft revenue = 320. Difference = 360 - 320 = Rs. 40 crore.",
    },
    {
      level: "Easy",
      q: "How much profit (Revenue - Cost) did NovaCore earn in 2022?",
      options: ["Rs. 30 crore", "Rs. 40 crore", "Rs. 50 crore", "Rs. 60 crore"],
      ans: "D",
      sol: "In 2022, NovaCore Revenue = 240 and Cost = 180. Profit = 240 - 180 = Rs. 60 crore.",
    },
    {
      level: "Easy",
      q: "In Table B (NovaCore 2025 Cost Pie Chart), what is the central angle of the Technology sector (25%)?",
      options: ["45°", "72°", "90°", "108°"],
      ans: "C",
      sol: "Central angle = % × 3.6° = 25 × 3.6° = 90° (a quarter circle).",
    },
    {
      level: "Medium",
      q: "What was the percentage growth in NovaCore's revenue from 2021 to 2022?",
      options: ["16.67%", "20%", "25%", "40%"],
      ans: "B",
      sol: "NovaCore revenue rose from 200 to 240 (+40). % growth = (40 / 200) × 100% = 20%.",
    },
    {
      level: "Medium",
      q: "What was the percentage growth in PixelSoft's revenue from 2023 to 2024?",
      options: ["28%", "30%", "32%", "35%"],
      ans: "A",
      sol: "PixelSoft revenue rose from 250 to 320 (+70). % growth = (70 / 250) × 100% = 28%.",
    },
    {
      level: "Medium",
      q: "By what percentage is NovaCore's 2025 revenue higher than PixelSoft's 2025 revenue?",
      options: ["11.11%", "12.5%", "15%", "20%"],
      ans: "B",
      sol: "Base is PixelSoft's 2025 revenue (400). Difference = 450 - 400 = 50. Percentage higher = (50 / 400) × 100% = 12.5%.",
    },
    {
      level: "Medium",
      q: "By how many percentage points did NovaCore's Export % share increase from 2021 to 2025?",
      options: ["20 percentage points", "50 percentage points", "100 percentage points", "140 percentage points"],
      ans: "A",
      sol: "Percentage points = direct subtraction of percentages: 40% - 20% = 20 percentage points.",
    },
    {
      level: "Medium",
      q: "What was the relative percentage increase in NovaCore's Export % share from 2021 (20%) to 2025 (40%)?",
      options: ["20%", "40%", "50%", "100%"],
      ans: "D",
      sol: "Relative % increase = (New - Old) / Old × 100% = (40 - 20) / 20 × 100% = 100% (it doubled!).",
    },
    {
      level: "Medium",
      q: "Calculate NovaCore's exact Export revenue (in Rs. crore) in 2024.",
      options: ["Rs. 108 crore", "Rs. 120 crore", "Rs. 126 crore", "Rs. 135 crore"],
      ans: "C",
      sol: "In 2024, NovaCore Revenue = 360 and Export % = 35%. 35% of 360 = (30% + 5%) = 108 + 18 = Rs. 126 crore.",
    },
    {
      level: "Medium",
      q: "Using Table B, how much did NovaCore spend on Operations and Misc combined in 2025?",
      options: ["Rs. 72 crore", "Rs. 78 crore", "Rs. 81 crore", "Rs. 90 crore"],
      ans: "A",
      sol: "Operations (12.5%) + Misc (7.5%) = 20%. Total 2025 cost = Rs. 360 crore. Spending = 20% of 360 = Rs. 72 crore.",
    },
    {
      level: "Medium",
      q: "In which year did PixelSoft record its largest absolute revenue jump (in Rs. crore) compared to the immediately previous year?",
      options: ["2022", "2023", "2024", "2025"],
      ans: "D",
      sol: "Absolute jumps for PixelSoft: 2022 = 200-160 = +40; 2023 = 250-200 = +50; 2024 = 320-250 = +70; 2025 = 400-320 = +80. Largest jump is in 2025 (+80 crore).",
    },
    {
      level: "Hard",
      q: "Which company earned higher total 5-year profit (2021-2025), and by how much?",
      options: ["NovaCore by Rs. 46 crore", "PixelSoft by Rs. 46 crore", "NovaCore by Rs. 54 crore", "PixelSoft by Rs. 36 crore"],
      ans: "A",
      sol: "NovaCore total cost = 160+180+240+270+360 = 1210; profit = 1550 - 1210 = 340 crore. PixelSoft total cost = 120+160+200+256+300 = 1036; profit = 1330 - 1036 = 294 crore. NovaCore leads by 340 - 294 = Rs. 46 crore.",
    },
    {
      level: "Hard",
      q: "What was the overall percentage growth in NovaCore's revenue from 2021 to 2025?",
      options: ["112.5%", "125%", "140%", "150%"],
      ans: "B",
      sol: "Revenue grew from 200 (2021) to 450 (2025), an increase of 250. % growth = (250 / 200) × 100% = 125%.",
    },
    {
      level: "Hard",
      q: "By what percentage is NovaCore's 2024 Domestic revenue higher than its 2021 Domestic revenue?",
      options: ["40.00%", "42.50%", "46.25%", "52.00%"],
      ans: "C",
      sol: "2021 Domestic = 80% of 200 = 160 crore. 2024 Domestic = 65% of 360 = 234 crore. Increase = 234 - 160 = 74. % higher = (74 / 160) × 100% = 46.25%.",
    },
    {
      level: "Hard",
      q: "What is NovaCore's combined 5-year profit percentage on total cost (2021-2025), rounded to one decimal place?",
      options: ["21.9%", "25.4%", "28.1%", "31.2%"],
      ans: "C",
      sol: "Total profit = 340 crore; total cost = 1210 crore. Profit % on cost = (340 / 1210) × 100% = 28.099% ~= 28.1%. (21.9% is the trap from dividing by total revenue 1550!)",
    },
    {
      level: "Hard",
      q: "In Table B (NovaCore 2025 Cost Pie Chart), what is the difference between the central angles of Salaries and Marketing?",
      options: ["36°", "54°", "72°", "90°"],
      ans: "D",
      sol: "Salaries = 40%, Marketing = 15%, difference = 25%. Central angle difference = 25 × 3.6° = 90°.",
    },
    {
      level: "Hard",
      q: "If PixelSoft's 2025 total cost (Rs. 300 crore) used the exact same percentage split as NovaCore's 2025 cost chart (Table B), what would be the combined spending on Salaries and Technology for BOTH companies together?",
      options: ["Rs. 360 crore", "Rs. 390 crore", "Rs. 415 crore", "Rs. 429 crore"],
      ans: "D",
      sol: "Salaries (40%) + Technology (25%) = 65%. Combined 2025 cost = 360 + 300 = Rs. 660 crore. Combined spend = 65% of 660 = 0.65 × 660 = Rs. 429 crore. (Note: separately, 234 + 195 = 429 crore.)",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      headers: ["DI Skill", "Formula / Shortcut", "Classic Trap to Catch"],
      rows: [
        ["% Growth / Drop", "(New - Old) / Old × 100%", "Always divide by Old, never New"],
        ["Share Change", "Points = New% - Old%", "Don't confuse points with relative % change"],
        ["Pie Chart", "Angle = % × 3.6° | Value = (% / 100) × Total", "Convert to absolute values before comparing 2 pies"],
        ["Profit %", "(Revenue - Cost) / Cost × 100%", "Cost is the default base, not Revenue"],
        ["Fraction Compare", "Cross-multiply: a/b vs c/d -> ad vs bc", "Saves time over long decimal division"],
      ],
      colWidths: [1.1, 1.9, 1.6],
    },
  ],
};

// ---------------------------------------------------------------------------
// QA_26: Data Sufficiency — 20 MCQs (strictly 5 A, 5 B, 5 C, 5 D; NO each-alone!)
// ---------------------------------------------------------------------------
const QA_26 = {
  filename: "QA_26_Data_Sufficiency.pdf",
  moduleTag: "MODULE 26",
  folderLabel: "26. Data Sufficiency",
  title: "Data Sufficiency",
  subtitle:
    "Decide whether given facts are enough to answer a question without wasting time solving fully, using the AD/BCE method and trap checks.",
  keyOutcomes: [
    "Separate 'can I find ONE unique answer?' from actually computing the final numeric value.",
    "Execute the AD/BCE elimination flowchart cleanly without mixing Statement I into Statement II.",
    "Handle both 'Unique Value' questions and 'Yes/No' questions (knowing a definite 'No' IS sufficient!).",
    "Catch negative, zero, non-integer, dependent-equation, and unstated-geometry traps using ZONEF testing.",
    "Recognize both 4-option placement DS choices and classic 5-option 'each alone' choices accurately.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Data Sufficiency is NOT a calculation race—it is a detective game checking whether you have enough clues.",
      fullWidth: true,
    },
    {
      type: "text",
      text: "Every Data Sufficiency (DS) problem gives you **one question** followed by **two statements (I and II)**. Your job is NOT to compute the final number—it is simply to decide **which statement(s) give enough information to lock down ONE guaranteed answer**.",
    },
    {
      type: "table",
      fullWidth: true,
      headers: ["4-Option Placement Format (Used in Sec. 9)", "Classic 5-Option Format (Exam Note)"],
      rows: [
        ["(A) Statement I alone is sufficient", "(A) I alone is sufficient, II is not"],
        ["(B) Statement II alone is sufficient", "(B) II alone is sufficient, I is not"],
        ["(C) Both I and II together are sufficient", "(C) Both together sufficient, neither alone"],
        ["(D) Neither I nor II (even together) is sufficient", "(D) Each statement alone is sufficient  |  (E) Neither sufficient"],
      ],
      colWidths: [1.5, 1.55],
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 76,
      title: "The AD / BCE Elimination Flowchart (Works on Every DS Question)",
      note: "Classic 'AD/BCE' rule: if Statement I alone works, narrow immediately to I-alone (or Each-alone in 5-option exams). If Statement I fails, forget I completely while testing II, then combine ONLY if II also fails!",
      steps: [
        { tag: "STEP 1", title: "Rephrase Q", sub: "Value or Yes/No?" },
        { tag: "STEP 2", title: "Test I Alone", sub: "Ignore II completely", highlight: true },
        { tag: "STEP 3", title: "Test II Alone", sub: "Erase I from mind", highlight: true },
        { tag: "STEP 4", title: "Combine I + II", sub: "Only if both failed" },
        { tag: "STEP 5", title: "Pick Option", sub: "Check exact A-D code" },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Five golden logic rules replace memorization and prevent almost every DS mistake.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Rule 1: Unique Value Test",
          formula: "1 unique value => SUFFICIENT   |   2 or more possible values => INSUFFICIENT",
          why: "If Statement I gives x^2 = 9, then x can be +3 OR -3. Two values means you cannot guarantee which one x is, so it is INSUFFICIENT unless another clue fixes the sign.",
        },
        {
          name: "Rule 2: Yes/No Consistency Test",
          formula: "Always YES => SUFFICIENT  |  Always NO => SUFFICIENT  |  Both YES & NO => INSUFFICIENT",
          why: "A guaranteed 'No' answers the question unambiguously! For example, 'Is n > 10?' with clue 'n = 4' yields a definite 'No' -> SUFFICIENT.",
        },
        {
          name: "Rule 3: Equation Counting (With Exceptions)",
          formula: "n unknowns usually need n independent linear equations",
          why: "Exceptions happen with: (1) integer/positive bounds (can shrink to 1 solution!), (2) directly scaled expressions (6a+9b gives 2a+3b), or (3) fake/duplicate equations (x+y=10 and 2x+2y=20).",
        },
        {
          name: "Rule 4: Complete Independence Check",
          formula: "When evaluating Statement II, NEVER carry over numbers from Statement I",
          why: "This 'carry-over bleed' is the #1 reason students wrongly pick 'Both together' when Statement II actually works alone!",
        },
        {
          name: "Rule 5: ZONEF Counterexample Checklist",
          formula: "Z = Zero (0) | O = One (1) | N = Negative (-2) | E = Even/Odd | F = Fraction (1/2, -1/2)",
          why: "Testing only 2 and 3 hides traps like x^2 > x (false for 0, 1, and 1/2!) and |x| = x (false for negative x!). Always run ZONEF before saying 'sufficient'.",
        },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      headers: ["Stmt I Alone", "Stmt II Alone", "I + II Together", "4-Option Answer"],
      rows: [
        ["Sufficient", "Not Sufficient", "(Already done)", "(A) I alone"],
        ["Not Sufficient", "Sufficient", "(Already done)", "(B) II alone"],
        ["Not Sufficient", "Not Sufficient", "Sufficient", "(C) Both together"],
        ["Not Sufficient", "Not Sufficient", "Not Sufficient", "(D) Neither sufficient"],
      ],
      colWidths: [1.0, 1.0, 1.05, 1.15],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Learn the five classic DS traps and how to defeat Yes/No questions with counterexamples.",
      fullWidth: true,
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 70,
      title: "Yes / No Sufficiency Decision Flow",
      note: "Your mission in a Yes/No question is to BREAK sufficiency: try once to get YES, then try hard to get NO. Finding one of each instantly proves INSUFFICIENT!",
      steps: [
        { tag: "TEST 1", title: "Pick Valid Case", sub: "Record YES or NO" },
        { tag: "TEST 2", title: "Try Opposite Case", sub: "Use ZONEF values", highlight: true },
        { tag: "MIXED?", title: "YES and NO both", sub: "=> INSUFFICIENT" },
        { tag: "FORCED?", title: "Only YES or Only NO", sub: "=> SUFFICIENT", highlight: true },
      ],
    },
    {
      type: "heading",
      text: "5.1 The Five Classic DS Traps",
    },
    {
      type: "bullets",
      items: [
        "**Trap 1 — Negative / Zero / Fraction Blind Spot:** Given `x^2 > x`, students assume `x > 1`. Test `x = -2`: `(-2)^2 = 4 > -2` is TRUE, yet `-2` is NOT `> 1`!",
        "**Trap 2 — Thinking 'No' Means Insufficient:** On 'Is x even?', the statement `x = 7` answers **NO** with 100% certainty -> **SUFFICIENT**!",
        "**Trap 3 — Combining Too Early:** Don't mash I and II together before checking each one alone—you'll pick (C) when (A) or (B) is right.",
        "**Trap 4 — Fake Second Equation:** `x + y = 8` and `3x + 3y = 24` look like 2 equations for 2 unknowns, yet the second is just `3×` the first (infinite answers!).",
        "**Trap 5 — Assumed Constraints & Visuals:** Never assume `x` is an integer, positive, or distinct unless the question explicitly says so. In geometry, don't assume a triangle is right-angled from a sketch.",
      ],
    },
    {
      type: "heading",
      text: "5.2 Main DS Question Categories",
    },
    {
      type: "table",
      headers: ["Category", "Typical Twist to Check"],
      rows: [
        ["Number Properties", "Even/odd, primes (remember 2 is even!), negative integers, zero"],
        ["Algebra & Inequalities", "Even powers hide +/- sign; odd powers (x^3) preserve sign!"],
        ["Geometry", "Missing angle, side, or perpendicular condition -> infinite shapes"],
        ["Word Problems", "Items/people must be positive integers; ratios alone miss actual values"],
        ["Sets / Venn", "Missing 'neither' or 'at least one' count prevents unique overlap"],
      ],
      colWidths: [1.15, 2.2],
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six worked DS examples showing how to test each statement independently and catch hidden traps.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: true,
      items: [
        {
          title: "Unique Value Linear System",
          level: "Easy",
          q: "What is the value of `x`?  I: `2x + 3y = 12`.  II: `y = 2`.",
          steps: [
            "1. Test I alone: `2x + 3y = 12` has 1 equation, 2 unknowns -> infinite pairs (e.g., `(6,0)`, `(3,2)`). NOT sufficient.",
            "2. Test II alone: `y = 2` says nothing about `x`. NOT sufficient.",
            "3. Combine I + II: `2x + 3(2) = 12` -> `2x = 6` -> `x = 3` (unique!). SUFFICIENT.",
          ],
          ans: "Both I and II together are sufficient",
        },
        {
          title: "Definite 'No' Yes/No Question",
          level: "Easy",
          q: "Is `n > 10`?  I: `n <= 5`.  II: `n > 2`.",
          steps: [
            "1. Test I alone: If `n <= 5`, can `n` be `> 10`? NEVER -> answer is **definitely NO**. Therefore I alone IS sufficient!",
            "2. Test II alone: `n = 3` gives NO, while `n = 15` gives YES. Mixed -> NOT sufficient.",
          ],
          ans: "Statement I alone is sufficient",
        },
        {
          title: "Negative / Zero Sign Trap (Even vs Odd Power)",
          level: "Medium",
          q: "Is `x > 0`?  I: `x^2 > 0`.  II: `x^3 > 0`.",
          steps: [
            "1. Test I alone: `x = 2` gives `x^2 = 4 > 0` (YES), and `x = -2` gives `x^2 = 4 > 0` (NO). NOT sufficient!",
            "2. Test II alone: A cube keeps the sign of `x` (`(-)^3 < 0`, `0^3 = 0`, `(+)^3 > 0`). Thus `x^3 > 0` forces `x > 0` (always YES). SUFFICIENT!",
          ],
          ans: "Statement II alone is sufficient",
        },
        {
          title: "Hidden Positive-Integer Constraint",
          level: "Medium",
          q: "Pens cost Rs. 7 each and notebooks cost Rs. 11 each. Maya buys at least one of each. How many pens did she buy?  I: She bought 3 items in total.  II: She spent exactly Rs. 29.",
          steps: [
            "1. Note: 'at least one of each' forces positive integers `p >= 1`, `n >= 1`.",
            "2. Statement I alone (`p + n = 3`): `(p,n)` can be `(1,2)` or `(2,1)`. NOT sufficient.",
            "3. Statement II alone (`7p + 11n = 29`): try `n = 1 => 7p = 18` (no integer); `n = 2 => 7p = 7 => p = 1` (works!); `n >= 3 => 11n >= 33 > 29`. Only ONE solution `(1 pen, 2 notebooks)`! SUFFICIENT!",
          ],
          ans: "Statement II alone is sufficient",
        },
        {
          title: "Geometry: Don't Assume Right Angle",
          level: "Hard",
          q: "What is the area of triangle ABC?  I: `AB = 6 cm` and `BC = 8 cm`.  II: `AC = 10 cm`.",
          steps: [
            "1. Test I alone: Two sides `6` and `8` without the included angle can hinge open/closed -> many areas. NOT sufficient.",
            "2. Test II alone: Only one side `10` -> NOT sufficient.",
            "3. Combine I + II: Sides are `6, 8, 10`. Check Pythagoras: `6^2 + 8^2 = 36 + 64 = 100 = 10^2`! So angle B is PROVEN `90°`, and Area = `(1/2)(6)(8) = 24 cm^2`. SUFFICIENT!",
          ],
          ans: "Both I and II together are sufficient",
        },
        {
          title: "Classic 5-Option 'Each Alone' Example (Awareness Note)",
          level: "Hard",
          q: "Note: In a 5-option exam with '(D) Each statement alone is sufficient': What is the radius of circle C?  I: Its diameter is `14 cm`.  II: Its circumference is `14 pi cm`.",
          steps: [
            "1. Test I alone: `r = d/2 = 7 cm`. SUFFICIENT.",
            "2. Test II alone: `2 pi r = 14 pi => r = 7 cm`. SUFFICIENT.",
            "3. Because **each statement alone** suffices, in a 5-option exam you choose 'Each alone'! (None of the 20 4-option practice MCQs below has this pattern.)",
          ],
          ans: "Each statement alone is sufficient (5-option format)",
        },
      ],
    },
    {
      type: "banner",
      id: "shortcuts",
      title: "7. Shortcuts & Time-Saving Techniques & 8. Common Mistakes",
      subtitle: "Stop computing full answers once uniqueness is guaranteed, and memorize the ZONEF trap check.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "7.1 Time-Saving DS Strategies",
    },
    {
      type: "bullets",
      items: [
        "**Never Finish Arithmetic:** As soon as you see `2x + 3(2) = 12`, you KNOW `x` is unique—stop solving and move to the next question!",
        "**Kill Sufficiency With One Counterexample:** Finding just two valid values (`x = 3` and `x = -3`) or one YES + one NO ends testing immediately.",
        "**Watch for Proportional Expressions:** Asked `2a + 3b`? Check if Statement I is just a multiple like `6a + 9b = 45`.",
        "**Check 'Statements Never Contradict':** If I says `x = 4` and II seems to say `x = 5`, re-read—you made a reading/math slip!",
      ],
    },
    {
      type: "callout",
      redBorder: true,
      title: "8.1 Common Mistakes to Avoid",
      items: [
        "**Forgetting negative numbers or zero:** Always test `-1, 0, 1, 1/2, -1/2` (ZONEF) on inequalities and powers.",
        "**Forgetting `2` is prime (and even!):** Many DS prime questions hinge specifically on `n = 2`.",
        "**Solving I + II together first:** Wastes time and tricks you into picking (C) over (A) or (B).",
        "**Marking 'definite NO' as insufficient:** Consistency is sufficiency—only *mixed* Yes/No fails.",
        "**Trusting unstated assumptions:** Never assume integer, positive, distinct, or right-angled unless stated explicitly.",
      ],
    },
  ],
  practiceNoteTitle: "4-Option Data Sufficiency Code (Applies to ALL 20 Practice Questions Below)",
  practiceNote:
    "Each question below asks for a unique value or a definite Yes/No answer based on Statements **I** and **II**. Choose the exact best option:\n" +
    "**(A)** Statement I alone is sufficient  |  **(B)** Statement II alone is sufficient\n" +
    "**(C)** Both I and II together are sufficient  |  **(D)** Neither I nor II (even together) is sufficient\n" +
    "*Note:* Every question in this practice set has strictly ONE unambiguous answer among (A)-(D) (none is 'each alone').",
  practiceQuestions: [
    {
      level: "Easy",
      q: "What is the exact value of x?  I: 3x - 7 = 14.  II: x^2 = 49.",
      options: DS_OPTS,
      ans: "A",
      sol: "Statement I: 3x = 21 => x = 7 (unique value -> SUFFICIENT). Statement II: x^2 = 49 => x = 7 or x = -7 (two values -> NOT sufficient). Thus I alone is sufficient.",
    },
    {
      level: "Easy",
      q: "What is the average of three numbers p, q, and r?  I: p = 8 and q = 12.  II: p + q + r = 45.",
      options: DS_OPTS,
      ans: "B",
      sol: "Statement I gives no information about r -> NOT sufficient. Statement II gives the total directly: average = (p + q + r)/3 = 45/3 = 15 (unique -> SUFFICIENT). Thus II alone is sufficient.",
    },
    {
      level: "Easy",
      q: "What is the present age of Maya?  I: Maya is 6 years older than her brother Ravi.  II: Ravi is 14 years old.",
      options: DS_OPTS,
      ans: "C",
      sol: "Statement I alone leaves Ravi's age unknown -> NOT sufficient. Statement II alone leaves Maya's age unknown -> NOT sufficient. Together: Maya = 14 + 6 = 20 years (unique -> SUFFICIENT).",
    },
    {
      level: "Easy",
      q: "What is the exact value of x?  I: x + y = 12.  II: 2x + 2y = 24.",
      options: DS_OPTS,
      ans: "D",
      sol: "Statement II is simply Statement I multiplied by 2—they are dependent (the SAME equation!). Infinite pairs work, e.g., (2, 10) and (5, 7). Neither together is sufficient.",
    },
    {
      level: "Easy",
      q: "Is the positive integer n odd?  I: n is divisible by 2.  II: n is a prime number.",
      options: DS_OPTS,
      ans: "A",
      sol: "Statement I: n divisible by 2 means n is even, so 'Is n odd?' is ALWAYS NO -> SUFFICIENT! Statement II: n = 2 gives NO, while n = 3 gives YES -> mixed -> NOT sufficient.",
    },
    {
      level: "Easy",
      q: "What is the area of a circle?  I: A chord of the circle measures 6 cm.  II: Its circumference is 14 pi cm.",
      options: DS_OPTS,
      ans: "B",
      sol: "Statement I: infinitely many circles of radius >= 3 cm can hold a 6 cm chord -> NOT sufficient. Statement II: 2 pi r = 14 pi => r = 7 cm => Area = 49 pi cm^2 (unique -> SUFFICIENT).",
    },
    {
      level: "Easy",
      q: "At what constant speed (in km/h) did a train travel?  I: The journey took 4 hours.  II: The distance covered was 260 km.",
      options: DS_OPTS,
      ans: "C",
      sol: "Statement I alone misses distance -> NOT sufficient. Statement II alone misses time -> NOT sufficient. Together: Speed = 260 / 4 = 65 km/h (unique -> SUFFICIENT).",
    },
    {
      level: "Easy",
      q: "What is the area of triangle PQR?  I: Side PQ = 8 cm.  II: Side QR = 6 cm.",
      options: DS_OPTS,
      ans: "D",
      sol: "Neither statement (nor both together) specifies the angle between PQ and QR or the third side PR. Without knowing angle Q, area = (1/2)(8)(6)sin Q can take any value in (0, 24]. NOT sufficient.",
    },
    {
      level: "Medium",
      q: "What is the perimeter of a rectangle?  I: Its length is 10 cm and its width is 6 cm.  II: Its area is 60 cm^2.",
      options: DS_OPTS,
      ans: "A",
      sol: "Statement I: Perimeter = 2(10 + 6) = 32 cm (unique -> SUFFICIENT). Statement II: area 60 could be 6 × 10 (P = 32) or 5 × 12 (P = 34) -> multiple answers -> NOT sufficient.",
    },
    {
      level: "Medium",
      q: "Is the integer m a multiple of 6?  I: m is an even integer.  II: m = 18k for some integer k.",
      options: DS_OPTS,
      ans: "B",
      sol: "Statement I: m = 2 gives NO, m = 6 gives YES -> NOT sufficient. Statement II: m = 18k = 6(3k), which is ALWAYS divisible by 6 (definite YES -> SUFFICIENT).",
    },
    {
      level: "Medium",
      q: "What is the value of x + y?  I: x - y = 4.  II: x^2 - y^2 = 36.",
      options: DS_OPTS,
      ans: "C",
      sol: "Statement I alone gives many values of x + y (e.g., (4,0)->4 or (5,1)->6) -> NOT sufficient. Statement II alone allows (x-y, x+y) = (4,9) or (6,6) -> NOT sufficient. Together: (x-y)(x+y) = 36 => 4(x+y) = 36 => x+y = 9 (unique -> SUFFICIENT).",
    },
    {
      level: "Medium",
      q: "What is the exact value of the integer k?  I: k is a prime number less than 15.  II: k is an odd integer greater than 5.",
      options: DS_OPTS,
      ans: "D",
      sol: "Statement I gives {2, 3, 5, 7, 11, 13}. Statement II gives {7, 9, 11, 13, ...}. Together, k can still be 7, 11, or 13 (three values!). NOT sufficient.",
    },
    {
      level: "Medium",
      q: "Is the real number x strictly positive (x > 0)?  I: x^3 > 0.  II: x^2 = 16.",
      options: DS_OPTS,
      ans: "A",
      sol: "Statement I: cubing preserves sign, so x^3 > 0 guarantees x > 0 (always YES -> SUFFICIENT). Statement II: x can be +4 (YES) or -4 (NO) -> NOT sufficient.",
    },
    {
      level: "Hard",
      q: "If x and y are positive integers, what is the value of x?  I: x + y = 5.  II: x = 4y and x < 8.",
      options: DS_OPTS,
      ans: "B",
      sol: "Statement I: (x,y) can be (1,4), (2,3), (3,2), (4,1) -> NOT sufficient. Statement II: since y >= 1 is integer, y = 1 gives x = 4 (< 8, valid), while y >= 2 gives x >= 8 (violates x < 8). Thus x = 4 uniquely -> SUFFICIENT!",
    },
    {
      level: "Medium",
      q: "What is the area of right-angled triangle ABC (right angle at B)?  I: Hypotenuse AC = 13 cm.  II: Side AB = 5 cm.",
      options: DS_OPTS,
      ans: "C",
      sol: "Statement I alone leaves legs AB and BC flexible -> NOT sufficient. Statement II alone leaves BC unknown -> NOT sufficient. Together: BC = sqrt(13^2 - 5^2) = 12 cm, so Area = (1/2)(5)(12) = 30 cm^2 (unique -> SUFFICIENT).",
    },
    {
      level: "Hard",
      q: "For real numbers x and y, is x + y > 10?  I: x > 6.  II: y < 8.",
      options: DS_OPTS,
      ans: "D",
      sol: "Statement I alone leaves y unrestricted -> NOT sufficient. Statement II alone leaves x unrestricted -> NOT sufficient. Together: x = 7, y = 7 gives 14 > 10 (YES), while x = 7, y = 0 gives 7 <= 10 (NO). NOT sufficient.",
    },
    {
      level: "Hard",
      q: "What is the value of 2a + 3b?  I: 6a + 9b = 45.  II: a = 3 and a + b is a positive integer.",
      options: DS_OPTS,
      ans: "A",
      sol: "Statement I: divide both sides by 3 to get 2a + 3b = 15 directly (unique -> SUFFICIENT)! Statement II: a = 3 and b can be -2, -1, 0, 1, ... giving different values of 2a + 3b -> NOT sufficient.",
    },
    {
      level: "Hard",
      q: "For real numbers a and b, is a > b?  I: a^2 > b^2.  II: a^3 - b^3 > 0.",
      options: DS_OPTS,
      ans: "B",
      sol: "Statement I: a = 5, b = 2 gives YES, while a = -5, b = 2 gives (-5)^2 > 2^2 yet -5 < 2 (NO) -> NOT sufficient. Statement II: f(t) = t^3 is strictly increasing over all real numbers, so a^3 > b^3 guarantees a > b (always YES -> SUFFICIENT).",
    },
    {
      level: "Hard",
      q: "Is the integer n strictly positive (n > 0)?  I: n^2 > 4.  II: n > -2.",
      options: DS_OPTS,
      ans: "C",
      sol: "Statement I alone allows n = 3 (YES) and n = -3 (NO) -> NOT sufficient. Statement II alone allows n = 0 (NO) and n = 2 (YES) -> NOT sufficient. Together: n^2 > 4 means n < -2 or n > 2; combined with n > -2, the negative branch is impossible, forcing n > 2 > 0 (always YES -> SUFFICIENT)!",
    },
    {
      level: "Hard",
      q: "In a class of 40 students, how many students play BOTH cricket and football?  I: 28 students play cricket.  II: 22 students play football.",
      options: DS_OPTS,
      ans: "D",
      sol: "We are NOT told how many play neither sport (or at least one). If 0 play neither, both = 28 + 22 - 40 = 10. If 12 play neither, both = 28 + 22 - 28 = 22. Any count from 10 to 22 is valid -> NOT sufficient.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      headers: ["DS Check", "Key Question", "Pass Condition"],
      rows: [
        ["Unique Value", "How many valid values satisfy the clue(s)?", "Exactly ONE value"],
        ["Yes / No", "Can valid cases give BOTH Yes and No?", "Always YES or always NO (both suffice!)"],
        ["Independence", "Did I forget Statement I while checking II?", "Zero carry-over between I and II"],
        ["ZONEF Traps", "Did I test 0, 1, negative, even/odd, fraction?", "Especially on powers & inequalities"],
        ["Option Code", "4-option or 5-option 'each alone' exam?", "Read A-D/E labels before marking"],
      ],
      colWidths: [1.1, 1.9, 1.5],
    },
  ],
};

const MODULES = [QA_23, QA_24, QA_25, QA_26];
export default MODULES;

// ---------------------------------------------------------------------------
// Comprehensive Mathematical & Logical Verification Suite
// ---------------------------------------------------------------------------
export function verify() {
  const idxOf = (ch) => ["A", "B", "C", "D"].indexOf(ch);
  const checkMcq = (mod, qNum, expectedValStr) => {
    const q = mod.practiceQuestions[qNum - 1];
    assert.ok(q, `${mod.filename} Q${qNum} missing`);
    const actual = q.options[idxOf(q.ans)];
    assert.equal(actual, expectedValStr, `${mod.filename} Q${qNum}: expected "${expectedValStr}", got "${actual}"`);
  };

  // --- Sanity checks across all 4 modules ---
  assert.equal(MODULES.length, 4);
  for (const mod of MODULES) {
    assert.ok(mod.practiceQuestions.length >= 20, `${mod.filename} has < 20 MCQs`);
    const counts = { A: 0, B: 0, C: 0, D: 0 };
    for (const q of mod.practiceQuestions) counts[q.ans]++;
    // Verify balanced answer distribution (each letter at least 4 times)
    for (const k of ["A", "B", "C", "D"]) {
      assert.ok(counts[k] >= 4, `${mod.filename} answer ${k} count too low: ${counts[k]}`);
    }
    assert.ok(mod.folderLabel.length <= 23, `${mod.filename} folderLabel length: ${mod.folderLabel.length}`);
  }

  // =========================================================================
  // Verify QA_23: Geometry & Trigonometry (Worked Examples + all 22 MCQs)
  // =========================================================================
  // Worked examples
  assert.equal(4 * 20 - 10, 70);
  assert.equal(2 * 20 + 30, 70);
  assert.equal(3 * (112 / 8) + 5 * (112 / 8), 112);
  assert.equal((32 * 9) / 4, 72);
  assert.equal(360 / (180 - 150), 12);
  assert.equal((12 * 9) / 2, 54);
  assert.equal(Math.sqrt(10 ** 2 - 8 ** 2), 6);
  // Tower: 20*sqrt(3)
  const hEx6 = 20 * Math.sqrt(3);
  const xEx6 = hEx6 / Math.sqrt(3);
  assert.ok(Math.abs(Math.atan(hEx6 / (xEx6 + 40)) - Math.PI / 6) < 1e-12);
  assert.ok(Math.abs(Math.atan(hEx6 / xEx6) - Math.PI / 3) < 1e-12);

  // MCQs 1..22
  checkMcq(QA_23, 1, `${180 - 68}°`);
  checkMcq(QA_23, 2, `${(7 / 9) * 90}°`);
  const xQ3 = (180 - 30) / 5;
  assert.equal((3 * xQ3 + 10) + (2 * xQ3 + 20), 180);
  checkMcq(QA_23, 3, `${xQ3}`);
  checkMcq(QA_23, 4, `${(4 / 9) * 180}°`);
  checkMcq(QA_23, 5, `${Math.hypot(9, 12)} cm`);
  checkMcq(QA_23, 6, `${(8 - 2) * 180}°`);
  assert.ok(Math.abs(Math.sin(Math.PI / 6) + Math.cos(Math.PI / 3) - 1) < 1e-12);
  checkMcq(QA_23, 7, "1");
  checkMcq(QA_23, 8, `${125 - 48}°`);
  checkMcq(QA_23, 9, `${(10 * (10 - 3)) / 2}`);
  checkMcq(QA_23, 10, `${360 / (180 - 144)}`);
  checkMcq(QA_23, 11, `${4 * Math.hypot(16 / 2, 12 / 2)} cm`);
  checkMcq(QA_23, 12, `${(27 * 25) / 9} cm^2`);
  checkMcq(QA_23, 13, `${Math.sqrt(13 ** 2 - 12 ** 2)} cm`);
  checkMcq(QA_23, 14, `${116 / 2}°`);
  assert.ok(Math.abs(12 * Math.cos(Math.PI / 3) - 6) < 1e-12);
  checkMcq(QA_23, 15, "6 m");
  const xQ16 = (180 - 5) / 5;
  assert.equal((2 * xQ16 + 15) + (3 * xQ16 - 10), 180);
  checkMcq(QA_23, 16, `${3 * xQ16 - 10}°`);
  checkMcq(QA_23, 17, `${Math.sqrt(17 ** 2 - 8 ** 2)} cm`);
  checkMcq(QA_23, 18, `${(6 * 8) / 4} cm`);
  const eQ19 = 180 / 5;
  checkMcq(QA_23, 19, `${360 / eQ19}`);
  const trigQ20 = (3 / 5 + 4 / 5) / (4 / 5 - 3 / 5);
  assert.ok(Math.abs(trigQ20 - 7) < 1e-12);
  checkMcq(QA_23, 20, "7");
  const newDistQ21 = 20 + 20 * (Math.sqrt(3) - 1);
  assert.ok(Math.abs((Math.atan(20 / newDistQ21) * 180) / Math.PI - 30) < 1e-12);
  checkMcq(QA_23, 21, "30°");
  const boatDist = 60 / Math.tan(Math.PI / 6) - 60 / Math.tan(Math.PI / 3);
  assert.ok(Math.abs(boatDist - 40 * Math.sqrt(3)) < 1e-12);
  checkMcq(QA_23, 22, "40 sqrt(3) m");

  // =========================================================================
  // Verify QA_24: Progressions and Series (Worked Examples + all 20 MCQs)
  // =========================================================================
  // Worked examples
  assert.equal(4 + 14 * 5, 74);
  assert.equal((15 / 2) * (4 + 74), 585);
  assert.ok(Math.abs(12 / (1 - 1 / 3) - 18) < 1e-12);
  assert.equal(5 + 8 + 11, 24);
  assert.equal(5 * 8 * 11, 440);
  assert.equal(1 + 11 * 3, 34);
  assert.equal(4 * 1.5 + 9 / 1.5, 12);
  let teleEx = 0;
  for (let k = 1; k <= 19; k += 2) teleEx += 1 / (k * (k + 2));
  assert.ok(Math.abs(teleEx - 10 / 21) < 1e-12);

  // MCQs 1..20
  checkMcq(QA_24, 1, `${5 + 11 * 4}`);
  let sQ2 = 0;
  for (let i = 0; i < 20; i++) sQ2 += 3 + i * 4;
  checkMcq(QA_24, 2, `${sQ2}`);
  checkMcq(QA_24, 3, `${(127 - 7) / 6 + 1}`);
  checkMcq(QA_24, 4, `${3 * 2 ** 5}`);
  let sQ5 = 0;
  for (let i = 0; i < 15; i++) sQ5 += 2 * i + 1;
  checkMcq(QA_24, 5, `${sQ5}`);
  assert.ok(Math.abs(18 / (1 - 1 / 3) - 27) < 1e-12);
  checkMcq(QA_24, 6, "27");
  let sQ7 = 0;
  for (let i = 1; i <= 10; i++) sQ7 += i ** 2;
  checkMcq(QA_24, 7, `${sQ7}`);
  let sQ8 = 0;
  for (let i = 1; i <= 6; i++) sQ8 += i ** 3;
  checkMcq(QA_24, 8, `${sQ8}`);
  let sQ9 = 0;
  for (let i = 4; i <= 100; i += 4) sQ9 += i;
  checkMcq(QA_24, 9, `${sQ9}`);
  const dQ10 = (37 - 17) / 5;
  checkMcq(QA_24, 10, `${37 + 6 * dQ10}`);
  checkMcq(QA_24, 11, `${6 + 2 * ((26 - 6) / 4)}`);
  checkMcq(QA_24, 12, `${(2 * (3 ** 5 - 1)) / (3 - 1)}`);
  assert.equal(7 + 10 + 13, 30);
  assert.equal(7 ** 2 + 10 ** 2 + 13 ** 2, 318);
  checkMcq(QA_24, 13, "13");
  const amQ14 = (4 + 16) / 2;
  const hmQ14 = (2 * 4 * 16) / (4 + 16);
  checkMcq(QA_24, 14, `${(amQ14 - hmQ14).toFixed(1)}`);
  const dQ15 = (11 - 5) / 3;
  const aQ15 = 5 - dQ15;
  checkMcq(QA_24, 15, `1/${aQ15 + 9 * dQ15}`);
  const minQ16 = 2 * Math.sqrt(9 * 16);
  assert.equal(9 * (4 / 3) + 16 / (4 / 3), minQ16);
  checkMcq(QA_24, 16, `${minQ16}`);
  const bounceQ17 = 60 + 2 * ((60 * (2 / 3)) / (1 - 2 / 3));
  assert.ok(Math.abs(bounceQ17 - 300) < 1e-12);
  checkMcq(QA_24, 17, "300 m");
  let tele18 = 0;
  for (let k = 1; k <= 99; k++) tele18 += 1 / (k * (k + 1));
  assert.ok(Math.abs(tele18 - 99 / 100) < 1e-12);
  checkMcq(QA_24, 18, "99/100");
  let tele19 = 0;
  for (let k = 2; k <= 14; k += 3) tele19 += 1 / (k * (k + 3));
  assert.ok(Math.abs(tele19 - 5 / 34) < 1e-12);
  checkMcq(QA_24, 19, "5/34");
  const sFn = (n) => 3 * n ** 2 + 5 * n;
  checkMcq(QA_24, 20, `${sFn(10) - sFn(9)}`);

  // =========================================================================
  // Verify QA_25: Data Interpretation (Pie sums + Worked Examples + all 20 MCQs)
  // =========================================================================
  const piePctSum = DI_PIE_2025.reduce((s, x) => s + x.pct, 0);
  assert.equal(piePctSum, 100);
  // Worked examples checks
  assert.equal((90 + 120 + 150 + 110) / 4, 117.5);
  assert.equal(110 + 140, 250);
  assert.ok(Math.abs(((120 + 50) / 500) * 360 - 122.4) < 1e-12);
  assert.equal(0.3 * 400, 120);
  assert.equal(0.26 * 500, 130);

  const sumArr = (arr) => arr.reduce((a, b) => a + b, 0);
  const novaRevTot = sumArr(DI_NOVA_REV);
  const novaCostTot = sumArr(DI_NOVA_COST);
  const pixelRevTot = sumArr(DI_PIXEL_REV);
  const pixelCostTot = sumArr(DI_PIXEL_COST);
  const novaProfitTot = novaRevTot - novaCostTot;
  const pixelProfitTot = pixelRevTot - pixelCostTot;

  checkMcq(QA_25, 1, `Rs. ${novaRevTot} crore`);
  checkMcq(QA_25, 2, `Rs. ${pixelRevTot / 5} crore`);
  assert.equal(DI_NOVA_REV[2] / DI_PIXEL_REV[2], 6 / 5);
  checkMcq(QA_25, 3, "6 : 5");
  checkMcq(QA_25, 4, `Rs. ${DI_NOVA_REV[3] - DI_PIXEL_REV[3]} crore`);
  checkMcq(QA_25, 5, `Rs. ${DI_NOVA_REV[1] - DI_NOVA_COST[1]} crore`);
  checkMcq(QA_25, 6, `${25 * 3.6}°`);
  checkMcq(QA_25, 7, `${((DI_NOVA_REV[1] - DI_NOVA_REV[0]) * 100) / DI_NOVA_REV[0]}%`);
  checkMcq(QA_25, 8, `${((DI_PIXEL_REV[3] - DI_PIXEL_REV[2]) * 100) / DI_PIXEL_REV[2]}%`);
  checkMcq(QA_25, 9, `${((DI_NOVA_REV[4] - DI_PIXEL_REV[4]) * 100) / DI_PIXEL_REV[4]}%`);
  checkMcq(QA_25, 10, `${DI_NOVA_EXP_PCT[4] - DI_NOVA_EXP_PCT[0]} percentage points`);
  checkMcq(QA_25, 11, `${((DI_NOVA_EXP_PCT[4] - DI_NOVA_EXP_PCT[0]) * 100) / DI_NOVA_EXP_PCT[0]}%`);
  checkMcq(QA_25, 12, `Rs. ${(DI_NOVA_REV[3] * DI_NOVA_EXP_PCT[3]) / 100} crore`);
  checkMcq(QA_25, 13, `Rs. ${(DI_NOVA_COST[4] * (12.5 + 7.5)) / 100} crore`);
  // Verify unique maximum jump for PixelSoft
  const pixelJumps = [1, 2, 3, 4].map((i) => ({ yr: DI_YEARS[i], diff: DI_PIXEL_REV[i] - DI_PIXEL_REV[i - 1] }));
  const maxJump = Math.max(...pixelJumps.map((j) => j.diff));
  const winners = pixelJumps.filter((j) => j.diff === maxJump);
  assert.equal(winners.length, 1);
  checkMcq(QA_25, 14, winners[0].yr);
  checkMcq(QA_25, 15, `NovaCore by Rs. ${novaProfitTot - pixelProfitTot} crore`);
  checkMcq(QA_25, 16, `${((DI_NOVA_REV[4] - DI_NOVA_REV[0]) * 100) / DI_NOVA_REV[0]}%`);
  const dom2021 = DI_NOVA_REV[0] * (1 - DI_NOVA_EXP_PCT[0] / 100);
  const dom2024 = DI_NOVA_REV[3] * (1 - DI_NOVA_EXP_PCT[3] / 100);
  checkMcq(QA_25, 17, `${(((dom2024 - dom2021) / dom2021) * 100).toFixed(2)}%`);
  checkMcq(QA_25, 18, `${((novaProfitTot / novaCostTot) * 100).toFixed(1)}%`);
  checkMcq(QA_25, 19, `${(40 - 15) * 3.6}°`);
  checkMcq(QA_25, 20, `Rs. ${(0.65 * (DI_NOVA_COST[4] + DI_PIXEL_COST[4]))} crore`);

  // =========================================================================
  // Verify QA_26: Data Sufficiency (strictly 5 A, 5 B, 5 C, 5 D; NO each-alone!)
  // =========================================================================
  const dsCounts = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of QA_26.practiceQuestions) {
    assert.deepEqual(q.options, DS_OPTS, "QA_26 must use the exact consistent 4-option DS set");
    dsCounts[q.ans]++;
  }
  assert.deepEqual(dsCounts, { A: 5, B: 5, C: 5, D: 5 });

  // Logical witness checks for every DS question (verifying I, II, I+II truth tables)
  const expectDS = (qNum, s1, s2, both, ansLetter) => {
    assert.equal(s1 && s2, false, `QA_26 Q${qNum}: must NOT be 'each alone sufficient'!`);
    const derived = s1 ? "A" : s2 ? "B" : both ? "C" : "D";
    assert.equal(derived, ansLetter, `QA_26 Q${qNum}: logic table gave ${derived}, expected ${ansLetter}`);
    assert.equal(QA_26.practiceQuestions[qNum - 1].ans, ansLetter);
  };

  // Q1: 3x-7=14 (x=7) vs x^2=49 (7, -7)
  expectDS(1, true, false, true, "A");
  // Q2: p=8,q=12 (r free) vs p+q+r=45 (avg=15)
  assert.equal(45 / 3, 15);
  expectDS(2, false, true, true, "B");
  // Q3: M=R+6 & R=14 -> M=20
  assert.equal(14 + 6, 20);
  expectDS(3, false, false, true, "C");
  // Q4: x+y=12 & 2x+2y=24 -> dependent
  assert.ok(2 + 10 === 12 && 2 * 2 + 2 * 10 === 24 && 5 + 7 === 12 && 2 * 5 + 2 * 7 === 24);
  expectDS(4, false, false, false, "D");
  // Q5: div by 2 (always NOT odd -> sufficient!) vs prime (2 even, 3 odd)
  expectDS(5, true, false, true, "A");
  // Q6: chord 6 vs circ 14 pi (r=7)
  expectDS(6, false, true, true, "B");
  // Q7: t=4 & d=260 -> v=65
  assert.equal(260 / 4, 65);
  expectDS(7, false, false, true, "C");
  // Q8: two sides of triangle without angle -> area not unique
  expectDS(8, false, false, false, "D");
  // Q9: l=10,w=6 (P=32) vs area=60 (6x10 -> 32, 5x12 -> 34)
  assert.notEqual(2 * (6 + 10), 2 * (5 + 12));
  expectDS(9, true, false, true, "A");
  // Q10: even (2 no, 6 yes) vs 18k (always mult of 6)
  expectDS(10, false, true, true, "B");
  // Q11: x-y=4 & x^2-y^2=36 -> x+y=9
  assert.equal(36 / 4, 9);
  expectDS(11, false, false, true, "C");
  // Q12: prime < 15 & odd > 5 -> {7, 11, 13}
  const q12Set = [7, 11, 13];
  assert.ok(q12Set.length === 3);
  expectDS(12, false, false, false, "D");
  // Q13: x^3>0 (forces x>0) vs x^2=16 (4, -4)
  expectDS(13, true, false, true, "A");
  // Q14: pos int x,y; x+y=5 (4 pairs) vs x=4y & x<8 (only y=1, x=4)
  const q14Sols = [];
  for (let y = 1; y <= 10; y++) {
    const x = 4 * y;
    if (x < 8) q14Sols.push(x);
  }
  assert.deepEqual(q14Sols, [4]);
  expectDS(14, false, true, true, "B");
  // Q15: right tri B=90, AC=13 & AB=5 -> BC=12, area=30
  assert.equal(0.5 * 5 * Math.sqrt(13 ** 2 - 5 ** 2), 30);
  expectDS(15, false, false, true, "C");
  // Q16: x>6 & y<8 -> (7,7) sum 14 > 10; (7,0) sum 7 <= 10
  assert.ok(7 + 7 > 10 && 7 + 0 <= 10);
  expectDS(16, false, false, false, "D");
  // Q17: 6a+9b=45 -> 2a+3b=15 vs a=3, a+b pos int
  assert.equal(45 / 3, 15);
  expectDS(17, true, false, true, "A");
  // Q18: a^2>b^2 ((-5)^2>2^2 but -5<2) vs a^3-b^3>0 (strictly forces a>b)
  assert.ok((-5) ** 2 > 2 ** 2 && -5 < 2);
  expectDS(18, false, true, true, "B");
  // Q19: int n; n^2>4 & n>-2 -> test n=-10..10
  const q19I = [];
  const q19II = [];
  const q19Both = [];
  for (let n = -10; n <= 10; n++) {
    if (n ** 2 > 4) q19I.push(n > 0);
    if (n > -2) q19II.push(n > 0);
    if (n ** 2 > 4 && n > -2) q19Both.push(n > 0);
  }
  assert.ok(q19I.includes(true) && q19I.includes(false));
  assert.ok(q19II.includes(true) && q19II.includes(false));
  assert.ok(q19Both.length > 0 && q19Both.every((v) => v === true));
  expectDS(19, false, false, true, "C");
  // Q20: 40 total, 28 cricket, 22 football -> both in [10, 22]
  const validBoth = [];
  for (let both = 0; both <= 22; both++) {
    const union = 28 + 22 - both;
    if (union <= 40 && union >= 28) validBoth.push(both);
  }
  assert.ok(validBoth.length > 1 && validBoth[0] === 10 && validBoth[validBoth.length - 1] === 22);
  expectDS(20, false, false, false, "D");
}
