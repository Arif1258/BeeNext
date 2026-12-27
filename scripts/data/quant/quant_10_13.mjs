import assert from "node:assert/strict";

const near = (actual, expected, eps = 1e-6, msg = "") => {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `${msg ? msg + ": " : ""}expected ${expected}, got ${actual}`
  );
};

const ansIndex = (letter) => ({ A: 0, B: 1, C: 2, D: 3 })[letter];

const checkOption = (cfg, qNum, expectedOptText) => {
  const q = cfg.practiceQuestions[qNum - 1];
  assert.ok(q, `${cfg.filename} Q${qNum} missing`);
  const actual = q.options[ansIndex(q.ans)];
  assert.equal(
    actual,
    expectedOptText,
    `${cfg.filename} Q${qNum}: ans (${q.ans}) is "${actual}", expected "${expectedOptText}"`
  );
};

const checkBalanced = (cfg, expectedCount) => {
  assert.equal(cfg.practiceQuestions.length, expectedCount, `${cfg.filename}: expected ${expectedCount} MCQs`);
  assert.ok(cfg.folderLabel.length <= 22, `${cfg.filename}: folderLabel too long (${cfg.folderLabel.length})`);
  const dist = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of cfg.practiceQuestions) {
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options.map((o) => o.trim().toLowerCase())).size, 4, `${cfg.filename}: duplicate options in "${q.q}"`);
    dist[q.ans]++;
  }
  for (const k of ["A", "B", "C", "D"]) {
    assert.ok(dist[k] >= 4 && dist[k] <= 7, `${cfg.filename}: unbalanced answer key ${JSON.stringify(dist)}`);
  }
};

// ============================================================================
// MODULE 10: PROFIT, LOSS AND DISCOUNT (22 MCQs)
// ============================================================================

const qa10 = {
  filename: "QA_10_Profit_Loss_and_Discount.pdf",
  moduleTag: "MODULE 10",
  folderLabel: "10. Profit & Loss",
  title: "Profit, Loss and Discount",
  subtitle: "From CP, SP, and MP basics to successive discounts, false weights, and same-SP traps.",
  keyOutcomes: [
    "Distinguish Cost Price (CP), Selling Price (SP), Marked Price (MP), and overhead expenses.",
    "Compute profit%, loss%, markup%, and discount% using the right base every single time.",
    "Link CP, MP, discount, and profit instantly with CP / MP = (100 - D) / (100 + P).",
    "Solve successive discounts, 'Buy m Get n Free', and article-count break-even questions.",
    "Handle dishonest shopkeeper false-weight tricks and the same-SP x% gain/loss trap.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Think like a shopkeeper: what you pay, what you tag, what you cut, and what you actually pocket.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "The 5 Core Terms (Every Question Uses These)",
    },
    {
      type: "bullets",
      items: [
        "**Cost Price (CP):** The actual amount spent to buy or make an item. **Always add overheads** (repair, transport, packing, GST on purchase) to get **Effective CP**.",
        "**Selling Price (SP):** The final price the customer actually pays after all discounts.",
        "**Marked Price (MP) / List Price:** The price printed on the price tag before any discount is offered.",
        "**Profit (P) & Loss (L):** If SP > CP, **Profit = SP - CP**. If CP > SP, **Loss = CP - SP**.",
        "**Markup vs Discount:** **Markup** lifts CP up to MP (base = **CP**). **Discount** pulls MP down to SP (base = **MP**).",
      ],
    },
    {
      type: "callout",
      title: "Golden Rule: Always Watch the Base",
      text: "Profit% and Loss% are calculated on ==CP== (unless a question explicitly says 'on SP'). Discount% is calculated on ==MP==, never on CP! Mixing up the base is the number one reason beginners lose easy marks.",
      redBorder: true,
    },
    {
      type: "heading",
      text: "How the Price Tag Moves (Visual Flow)",
    },
    {
      type: "text",
      text: "Imagine buying a blank jacket wholesale for Rs. 1,000, printing a tag of Rs. 1,500 (+50% markup), and then giving a festival buyer 20% off the tag (Rs. 300 off). The buyer pays Rs. 1,200. Your real profit is Rs. 200 on your Rs. 1,000 cost = **20%**, NOT 50% - 20% = 30%!",
    },
    {
      type: "text",
      text: "Why? Because the 50% markup was taken on the **smaller** number (CP = Rs. 1,000), while the 20% discount was taken on the **larger** number (MP = Rs. 1,500).",
    },
    {
      type: "diagram",
      kind: "flow",
      fullWidth: true,
      height: 76,
      title: "Pricing Chain: CP -> Markup -> MP -> Discount -> SP",
      note: "Profit/Loss compares final SP back against Effective CP. Markup uses CP as base; Discount uses MP as base.",
      steps: [
        { tag: "STEP 1", title: "Effective CP", sub: "Buy + Overheads" },
        { tag: "STEP 2", title: "+ Markup (% of CP)", sub: "Set price tag" },
        { tag: "STEP 3", title: "Marked Price (MP)", sub: "Printed list price", highlight: true },
        { tag: "STEP 4", title: "- Discount (% of MP)", sub: "Festival / cash cut" },
        { tag: "STEP 5", title: "Selling Price (SP)", sub: "Compare vs CP -> P/L", highlight: true },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Every formula below is derived from percentage multipliers so you never have to memorize blindly.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Profit% and Loss%",
          formula: "P% = ((SP - CP) / CP) × 100  |  L% = ((CP - SP) / CP) × 100",
          why: "Compares how much you gained or lost relative to what came out of your pocket (CP).",
        },
        {
          name: "Direct Multiplier Forms for SP",
          formula: "SP = CP × (100 + P) / 100   OR   SP = CP × (100 - L) / 100",
          why: "Adding P% of CP to 100% of CP gives (100 + P)% of CP in one single multiplication.",
        },
        {
          name: "Discount & Marked Price",
          formula: "SP = MP × (100 - D) / 100  |  D% = ((MP - SP) / MP) × 100",
          why: "Discount is always sliced off the printed tag (MP), leaving (100 - D)% of MP to pay.",
        },
        {
          name: "CP to MP Shortcut Bridge",
          formula: "CP / MP = (100 - D) / (100 + P)   (use 100 - L for a loss)",
          why: "Because both equal SP: CP×(100+P)/100 = MP×(100-D)/100. Cancel 100 and cross-divide!",
        },
      ],
    },
    {
      type: "formulas",
      items: [
        {
          name: "Successive Discounts (2 Cuts)",
          formula: "D_eff = d1 + d2 - (d1 × d2) / 100   (%)",
          why: "After d1%, the second cut d2% applies only to the remaining (100 - d1)%, not the original 100%.",
        },
        {
          name: "3 or More Successive Discounts",
          formula: "D_eff = [1 - (1 - d1/100)(1 - d2/100)(1 - d3/100)] × 100",
          why: "Multiply the 'pay fractions' together to get final pay%; subtract from 100% for total discount.",
        },
        {
          name: "Dishonest Shopkeeper (False Weight)",
          formula: "Gain% = ((True Wt - False Wt) / False Wt) × 100",
          why: "You collect money for 'True Wt' while only giving away 'False Wt' of stock (your actual cost).",
        },
        {
          name: "Same SP Trap (One +x%, One -x%)",
          formula: "Net Loss% = x^2 / 100 %   (ALWAYS a loss!)",
          why: "Equal SP forces a smaller CP on the gained item and a larger CP on the lost item, so the loss dominates.",
        },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      headers: ["Quick Scenario", "Exact Relationship", "Beginner Intuition"],
      colWidths: [1.3, 1.4, 2.3],
      rows: [
        ["CP of x items = SP of y items", "P/L % = ((x - y) / y) × 100", "Positive = Profit, Negative = Loss. You recover cost after selling y items; (x - y) left over are pure profit."],
        ["Buy m, Get n Free", "Discount% = (n / (m + n)) × 100", "Customer leaves with (m + n) items but pays only for m, so n out of (m + n) items are free."],
        ["Markup m%, then Discount d%", "Net P/L % = m - d - (m × d) / 100", "Markup and discount act just like successive +m% and -d% percentage changes on CP."],
        ["Same CP, one +x% & one -x%", "Net Result = 0% (No Profit, No Loss)", "Both items share the same base CP, so +x% of CP and -x% of CP cancel out exactly."],
        ["Markup + False Weight combined", "Final Multiplier = ((100+p)/100) × ((100-d)/100) × (True/False)", "Chain every factor multiplying SP/CP; subtract 1 and multiply by 100 to read overall Profit%."],
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Deep intuition for the 4 tricky patterns that trip up most test-takers.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Why Successive Discounts Never Simply Add Up",
    },
    {
      type: "text",
      text: "A store advertises **'50% off + Extra 50% off!'**. Does that mean free? Definitely not! Take a Rs. 1,000 shirt: the first 50% drops it to Rs. 500. The second 50% applies to **Rs. 500**, dropping it to Rs. 250. Total discount = Rs. 750 out of Rs. 1,000 = **75%**, matching `50 + 50 - (50×50)/100 = 75%`.",
    },
    {
      type: "heading",
      text: "Type B: Dishonest Shopkeeper — Think in Cost vs Cash",
    },
    {
      type: "text",
      text: "Suppose rice costs Rs. 1 per gram. A grocer claims to sell 1 kg (1,000 g) at cost price (taking **Rs. 1,000** cash from the customer), yet sneaks in only **800 g** of rice (costing him **Rs. 800**). His profit is Rs. 200 on **Rs. 800** (NOT Rs. 1,000!). So Gain% = `200 / 800 × 100 = 25%`.",
    },
    {
      type: "text",
      text: "What if he ALSO marks up by 10%? He charges Rs. 1,100 cash while parting with Rs. 800 of rice. Multiplier = `(110/100) × (1000/800) = 1.375` -> **37.5% profit**! Chaining factors works for any combo of markup, discount, and false weight.",
    },
    {
      type: "heading",
      text: "Type C: Same SP (+x%, -x%) vs Same CP (+x%, -x%)",
    },
    {
      type: "text",
      text: "Compare these two classics carefully:\n1. **Same CP:** Buy 2 bikes at Rs. 10,000 each. Sell one at +10% (+Rs. 1,000) and one at -10% (-Rs. 1,000). Net = **Rs. 0 (0%)**.\n2. **Same SP:** Sell 2 bikes at Rs. 9,900 each. One gave +10% (so its CP was `9900 / 1.1 = Rs. 9,000`, profit = Rs. 900). The other gave -10% (so its CP was `9900 / 0.9 = Rs. 11,000`, loss = Rs. 1,100). Net = `900 - 1,100 = -Rs. 200` on Total CP Rs. 20,000 = ==1% loss==! Matches `10^2 / 100 = 1%`.",
    },
    {
      type: "heading",
      text: "Type D: Mistaken Profit% on SP & Freebie Offers",
    },
    {
      type: "text",
      text: "If someone wrongly computes Profit% on **SP** and says '20% profit on SP', pretend **SP = Rs. 100**. Then Profit = Rs. 20, which forces **CP = 100 - 20 = Rs. 80**. Real Profit% on CP = `20 / 80 × 100 = 25%`. Always convert percentages back to Rs. 100 when confused — it makes hidden bases jump out!",
    },
    {
      type: "callout",
      title: "Mental Anchor: Fraction-to-Percent Pairs Save Huge Time",
      items: [
        "`1/4 = 25%`, `1/5 = 20%`, `1/6 = 16 2/3%`, `1/8 = 12.5%`, `1/3 = 33 1/3%`",
        "Profit of `1/5` on CP means SP = `6/5` of CP, so profit is `1/6` (`16 2/3%`) on SP.",
        "Loss of `1/4` on CP means SP = `3/4` of CP, so loss is `1/3` (`33 1/3%`) on SP.",
      ],
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six graded walkthroughs covering Easy, Medium, and Hard exam patterns.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Overhead Expenses & True Profit%",
          level: "Easy",
          q: "Rina buys a used bicycle for Rs. 1,800, spends Rs. 200 on repairs, and sells it for Rs. 2,300. Find her profit percentage.",
          steps: [
            "Step 1: Effective CP = Purchase Price + Repairs = 1,800 + 200 = Rs. 2,000.",
            "Step 2: Profit = SP - Effective CP = 2,300 - 2,000 = Rs. 300.",
            "Step 3: Profit% = (300 / 2,000) × 100 = 15%.",
          ],
          ans: "15% profit",
        },
        {
          title: "Discount on Marked Price",
          level: "Easy",
          q: "A jacket has a Marked Price of Rs. 1,500 and is sold at a 20% discount. What is its Selling Price? If CP was Rs. 1,000, find the profit%.",
          steps: [
            "Step 1: Discount = 20% of 1,500 = Rs. 300.",
            "Step 2: SP = MP - Discount = 1,500 - 300 = Rs. 1,200.",
            "Step 3: Profit% on CP = ((1,200 - 1,000) / 1,000) × 100 = 20%.",
          ],
          ans: "SP: Rs. 1,200 | Profit: 20%",
        },
        {
          title: "Two Successive Discounts",
          level: "Medium",
          q: "A bag marked at Rs. 2,000 receives two successive discounts of 20% and 15%. Find the final Selling Price and effective single discount%.",
          steps: [
            "Step 1: After 20% off -> 2,000 × 0.80 = Rs. 1,600.",
            "Step 2: After 15% off -> 1,600 × 0.85 = Rs. 1,360.",
            "Step 3: Check formula: D_eff = 20 + 15 - (20 × 15)/100 = 35 - 3 = 32%.",
            "Step 4: Total cut = 32% of 2,000 = Rs. 640 -> SP = 2,000 - 640 = Rs. 1,360.",
          ],
          ans: "SP: Rs. 1,360 (32% effective discount)",
        },
        {
          title: "Using the CP / MP Bridge Formula",
          level: "Medium",
          q: "A shopkeeper gives a 20% discount on MP and still earns a 25% profit. If the CP of an item is Rs. 640, find its MP and markup%.",
          steps: [
            "Step 1: Apply CP / MP = (100 - D) / (100 + P) = 80 / 125 = 16 / 25.",
            "Step 2: Since 16 parts = Rs. 640, 1 part = Rs. 40.",
            "Step 3: MP = 25 parts = 25 × 40 = Rs. 1,000.",
            "Step 4: Markup% = ((1,000 - 640) / 640) × 100 = (360 / 640) × 100 = 56.25%.",
          ],
          ans: "MP: Rs. 1,000 | Markup: 56.25%",
        },
        {
          title: "Markup + False Weight Combined",
          level: "Hard",
          q: "A dishonest grocer sells rice at a 10% profit on stated weight, yet uses an 880 g weight instead of 1 kg (1,000 g). Find his overall profit%.",
          steps: [
            "Step 1: Price multiplier from 10% markup = 1.10.",
            "Step 2: Weight multiplier = True Wt / False Wt = 1,000 / 880 = 25 / 22.",
            "Step 3: Overall multiplier = 1.10 × (25 / 22) = (11/10) × (25/22) = 25 / 20 = 1.25.",
            "Step 4: Profit% = (1.25 - 1) × 100 = 25%.",
          ],
          ans: "25% overall profit",
        },
        {
          title: "Same SP Trap (Total Loss in Rupees)",
          level: "Hard",
          q: "Two laptops are sold for Rs. 29,700 each. One yields a 10% profit and the other incurs a 10% loss. Find the net percentage and rupee loss.",
          steps: [
            "Step 1: Net Loss% = x^2 / 100 = 10^2 / 100 = 1% loss.",
            "Step 2: Total SP = 2 × 29,700 = Rs. 59,400, which equals 99% of Total CP.",
            "Step 3: Total CP = 59,400 / 0.99 = Rs. 60,000.",
            "Step 4: Rupee Loss = 60,000 - 59,400 = Rs. 600. (Verify: CP1=27,000, CP2=33,000.)",
          ],
          ans: "1% loss (Rs. 600)",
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
      subtitle: "Speed tricks that stay 100% accurate under clock pressure, plus traps to eliminate forever.",
      fullWidth: true,
    },
    {
      type: "callout",
      title: "7. High-Speed Shortcuts",
      items: [
        "**Assume CP = 100 (or MP = 100):** Whenever a question gives only percentages and asks for a percentage, pick 100 and walk through the story — zero algebra needed.",
        "**Multiply Pay-Fractions:** For successive discounts of 20%, 25%, 10%, multiply 0.8 × 0.75 × 0.9 = 0.54, so discount = 100 - 54 = 46%.",
        "**Order Doesn't Matter:** Successive discounts of 10% then 30% give the exact same price as 30% then 10% (0.9 × 0.7 = 0.7 × 0.9 = 0.63). Pick whichever order gives cleaner numbers!",
        "**Rupee Loss on Same SP:** Since Total SP is (100 - x^2/100)% of Total CP, Rupee Loss = Total SP × (x^2 / (10000 - x^2)) — skips finding CP1 and CP2 separately.",
        "**Quick Profit Difference:** If switching from 12% profit to 17% profit adds Rs. 75, then 5% of CP = Rs. 75, so CP = 75 × 20 = Rs. 1,500 mentally.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      title: "8. Common Mistakes to Avoid",
      redBorder: true,
      items: [
        "**Forgetting overhead costs:** Repairs, freight, and installation belong in **CP**, not subtracted from profit later without updating the denominator of Profit%.",
        "**Adding successive discounts:** 20% + 10% is **28%**, NOT 30%.",
        "**Dividing false-weight gain by True Weight:** (1000 - 800)/1000 = 20% is WRONG; always divide by **False Weight** (200/800 = 25%).",
        "**Applying x^2/100 to Same CP:** If two items are **bought** at the same price, +10% and -10% give **0%**, NOT 1% loss!",
        "**Confusing 'Buy 3 Get 1 Free' as 33.33%:** You walk out with **4** items, not 3, so discount is 1/4 = 25%.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      headers: ["Question Clue", "Instant Method to Trigger", "1-Second Sanity Check"],
      colWidths: [1.5, 2.0, 1.5],
      rows: [
        ["Gives D% and P%, asks CP:MP or markup%", "CP / MP = (100 - D) / (100 + P)", "MP must be strictly larger than CP."],
        ["'CP of x articles = SP of y articles'", "P/L% = ((x - y) / y) × 100", "Profit only when x > y."],
        ["'Sold at Rs. A each, +x% and -x%'", "Net loss% = x^2 / 100 %", "Always a loss — never break-even."],
        ["'Bought at Rs. A each, +x% and -x%'", "Net result = 0% (no P, no L)", "Same CP cancels +x% and -x%."],
        ["False weight + markup + discount", "Chain multipliers into SP / CP", "Check weight ratio is True / False (> 1)."],
        ["Mistaken profit% computed on SP", "Assume SP = 100 -> CP = 100 - P", "True P% on CP is always larger than on SP."],
      ],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "A trader buys a table for Rs. 800, spends Rs. 100 on polishing it, and sells it for Rs. 1,080. What is his profit percentage?",
      options: ["18%", "20%", "22.5%", "25%"],
      ans: "B",
      sol: "Effective CP = 800 + 100 = Rs. 900. Profit = 1,080 - 900 = Rs. 180. Profit% = (180 / 900) × 100 = 20%.",
    },
    {
      level: "Easy",
      q: "An article is sold for Rs. 680 at a loss of 15%. What was its cost price?",
      options: ["Rs. 760", "Rs. 782", "Rs. 800", "Rs. 820"],
      ans: "C",
      sol: "At a 15% loss, SP = 85% of CP. So 0.85 × CP = 680 -> CP = 680 / 0.85 = 68,000 / 85 = Rs. 800.",
    },
    {
      level: "Easy",
      q: "A hoodie has a marked price of Rs. 1,250 and is sold for Rs. 1,000. What is the discount percentage?",
      options: ["20%", "22%", "25%", "18%"],
      ans: "A",
      sol: "Discount = MP - SP = 1,250 - 1,000 = Rs. 250. Discount% = (250 / 1,250) × 100 = 20%.",
    },
    {
      level: "Easy",
      q: "If the cost price of 20 pens equals the selling price of 16 pens, find the profit percentage.",
      options: ["20%", "16%", "30%", "25%"],
      ans: "D",
      sol: "Let CP of 1 pen = Rs. 1. CP of 16 pens = Rs. 16, while SP of 16 pens = CP of 20 pens = Rs. 20. Profit% = ((20 - 16) / 16) × 100 = (4 / 16) × 100 = 25%.",
    },
    {
      level: "Easy",
      q: "If the cost price of 12 notebooks equals the selling price of 15 notebooks, what is the loss percentage?",
      options: ["25%", "20%", "15%", "18%"],
      ans: "B",
      sol: "Using (x - y) / y × 100 = (12 - 15) / 15 × 100 = (-3 / 15) × 100 = -20%. The negative sign indicates a 20% loss.",
    },
    {
      level: "Easy",
      q: "A lamp costs Rs. 500. It is marked 40% above cost price and then sold at a 10% discount. Find the profit percentage.",
      options: ["30%", "24%", "26%", "28%"],
      ans: "C",
      sol: "MP = 500 × 1.40 = Rs. 700. Discount = 10% of 700 = Rs. 70. SP = 700 - 70 = Rs. 630. Profit = 630 - 500 = Rs. 130. Profit% = (130 / 500) × 100 = 26%.",
    },
    {
      level: "Easy",
      q: "A store advertises 'Buy 3, Get 1 Free' on identical T-shirts. What is the equivalent single discount percentage?",
      options: ["25%", "33 1/3%", "20%", "30%"],
      ans: "A",
      sol: "The customer receives 3 + 1 = 4 T-shirts but pays only for 3, so 1 out of 4 is free. Equivalent discount% = (1 / 4) × 100 = 25%.",
    },
    {
      level: "Medium",
      q: "What single discount is equivalent to three successive discounts of 10%, 20%, and 25%?",
      options: ["55%", "42%", "48%", "46%"],
      ans: "D",
      sol: "Multiply remaining pay fractions: 0.90 × 0.80 × 0.75 = 0.54 (i.e., customer pays 54% of MP). Effective discount = 100% - 54% = 46%.",
    },
    {
      level: "Medium",
      q: "A shopkeeper sells an iron at a 12% gain. Had he sold it for Rs. 75 more, he would have gained 17%. Find the cost price.",
      options: ["Rs. 1,500", "Rs. 1,250", "Rs. 1,400", "Rs. 1,600"],
      ans: "A",
      sol: "Gain rises from 12% to 17%, a jump of 5% of CP. Therefore 5% of CP = Rs. 75 -> CP = (75 × 100) / 5 = Rs. 1,500.",
    },
    {
      level: "Medium",
      q: "After allowing a 25% discount on the marked price, a merchant makes a 20% profit. What is the ratio of CP to MP?",
      options: ["3 : 5", "5 : 8", "4 : 7", "2 : 3"],
      ans: "B",
      sol: "By the bridge formula: CP / MP = (100 - D) / (100 + P) = (100 - 25) / (100 + 20) = 75 / 120. Divide both by 15 to get 5 : 8.",
    },
    {
      level: "Medium",
      q: "A dealer wants to earn a 20% profit even after giving a 20% discount on the marked price. By what percentage above CP must he mark the goods?",
      options: ["40%", "44%", "45%", "50%"],
      ans: "D",
      sol: "CP / MP = (100 - 20) / (100 + 20) = 80 / 120 = 2 / 3. So MP = 1.5 × CP, which is ((1.5 - 1) × 100) = 50% above CP.",
    },
    {
      level: "Medium",
      q: "A dishonest grocer claims to sell sugar at cost price, but uses a 750 g weight instead of 1 kg (1,000 g). What is his profit percentage?",
      options: ["25%", "30%", "33 1/3%", "28%"],
      ans: "C",
      sol: "False weight Gain% = ((True - False) / False) × 100 = ((1,000 - 750) / 750) × 100 = (250 / 750) × 100 = 100 / 3 = 33 1/3%.",
    },
    {
      level: "Medium",
      q: "Two watches are sold at Rs. 1,980 each. On one the seller gains 10% and on the other he loses 10%. What is the overall loss in rupees?",
      options: ["Rs. 0", "Rs. 40", "Rs. 36", "Rs. 45"],
      ans: "B",
      sol: "Net loss% = 10^2 / 100 = 1%. Total SP = 2 × 1,980 = Rs. 3,960 = 99% of Total CP. Thus Total CP = 3,960 / 0.99 = Rs. 4,000. Overall loss = 4,000 - 3,960 = Rs. 40.",
    },
    {
      level: "Medium",
      q: "Two jackets are bought for Rs. 1,500 each. One is sold at a 20% profit and the other at a 20% loss. What is the overall profit or loss percentage?",
      options: ["0% (no profit, no loss)", "4% loss", "2% loss", "4% profit"],
      ans: "A",
      sol: "Here the COST prices are equal, not selling prices. Profit on jacket 1 = +Rs. 300. Loss on jacket 2 = -Rs. 300. Total net change = 0 -> 0% (no profit, no loss).",
    },
    {
      level: "Medium",
      q: "The profit earned by selling a chair for Rs. 720 is twice the loss incurred when selling it for Rs. 540. Find the cost price of the chair.",
      options: ["Rs. 620", "Rs. 630", "Rs. 600", "Rs. 580"],
      ans: "C",
      sol: "Let CP = x. Profit = 720 - x, Loss = x - 540. Given 720 - x = 2(x - 540) -> 720 - x = 2x - 1,080 -> 3x = 1,800 -> x = Rs. 600. Check: profit 120 = 2 × loss 60.",
    },
    {
      level: "Medium",
      q: "A shopkeeper sells 3/4 of his stock at a 20% profit and the remaining 1/4 at cost price. Find his overall profit percentage.",
      options: ["12%", "18%", "16%", "15%"],
      ans: "D",
      sol: "Assume total CP = Rs. 400 (four equal Rs. 100 lots). Three lots yield 20% profit each = 3 × 20 = Rs. 60. Last lot yields Rs. 0. Overall profit% = (60 / 400) × 100 = 15%.",
    },
    {
      level: "Hard",
      q: "A dishonest merchant marks his goods 20% above CP, offers a 10% discount, and uses a 900 g weight instead of 1 kg. Find his net profit percentage.",
      options: ["18%", "16%", "20%", "22%"],
      ans: "C",
      sol: "Chain the three multipliers: 1.20 (markup) × 0.90 (discount) × (1,000 / 900) (false weight) = 1.08 × (10 / 9) = 10.8 / 9 = 1.20. Therefore net profit = (1.20 - 1) × 100 = 20%.",
    },
    {
      level: "Hard",
      q: "A novice retailer wrongly calculates his profit percentage on SP instead of CP and reports it as 25%. What is his actual profit percentage on CP?",
      options: ["30%", "33 1/3%", "20%", "28 4/7%"],
      ans: "B",
      sol: "Assume SP = Rs. 100. Reported profit = 25% of SP = Rs. 25. So actual CP = 100 - 25 = Rs. 75. Actual profit% on CP = (25 / 75) × 100 = 33 1/3%.",
    },
    {
      level: "Hard",
      q: "A store offers 'Buy 5, Get 2 Free' plus an additional 12.5% cash discount on the payable amount. Find the total effective discount percentage.",
      options: ["35%", "41.1%", "38.5%", "37.5%"],
      ans: "D",
      sol: "Fraction paid after freebies = 5 / (5 + 2) = 5 / 7. Cash discount of 12.5% = 1/8 off, so pay 7/8. Final fraction paid = (5/7) × (7/8) = 5/8 = 62.5%. Effective discount = 100% - 62.5% = 37.5%.",
    },
    {
      level: "Hard",
      q: "Two chairs are sold at Rs. 960 each. On the first chair there is a 20% gain and on the second there is a 20% loss. Find the cost price of the chair sold at a loss.",
      options: ["Rs. 1,200", "Rs. 1,152", "Rs. 1,100", "Rs. 800"],
      ans: "A",
      sol: "For the chair sold at a 20% loss, SP = 80% of CP2. Thus 0.80 × CP2 = 960 -> CP2 = 960 / 0.80 = Rs. 1,200. (Note: CP1 = 960 / 1.20 = Rs. 800; total CP = 2,000 vs total SP = 1,920.)",
    },
    {
      level: "Hard",
      q: "The cost price of an item is 64% of its marked price. If a 20% discount is allowed on the marked price, what is the profit percentage?",
      options: ["16%", "20%", "25%", "22.5%"],
      ans: "C",
      sol: "Let MP = Rs. 100. Then CP = Rs. 64. After 20% discount, SP = Rs. 80. Profit = 80 - 64 = Rs. 16. Profit% = (16 / 64) × 100 = 25%.",
    },
    {
      level: "Hard",
      q: "A fruit seller buys 100 mangoes at Rs. 10 each. Twenty mangoes spoil and cannot be sold. At what price per remaining mango must he sell them to gain 20% overall?",
      options: ["Rs. 12", "Rs. 13.50", "Rs. 14", "Rs. 15"],
      ans: "D",
      sol: "Total CP = 100 × 10 = Rs. 1,000. Desired overall SP = 1,000 × 1.20 = Rs. 1,200. Remaining sellable mangoes = 100 - 20 = 80. Required SP per mango = 1,200 / 80 = Rs. 15.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      headers: ["Formula / Rule", "Expression", "Critical Trap Check"],
      colWidths: [1.3, 1.5, 2.2],
      rows: [
        ["Profit / Loss %", "(Profit or Loss) / Effective CP × 100", "Always include repairs/freight in CP."],
        ["Discount %", "(MP - SP) / MP × 100", "Discount base is MP, never CP."],
        ["CP / MP Bridge", "CP / MP = (100 - D) / (100 + P)", "Swap (100 + P) to (100 - L) if sold at a loss."],
        ["Successive Discounts", "d1 + d2 - (d1 × d2) / 100", "Never just add d1 + d2."],
        ["False Weight Gain%", "(True - False) / False × 100", "Divide by False Wt, not True Wt."],
        ["Same SP (+x%, -x%)", "Always x^2 / 100 % LOSS", "Same CP gives 0%, NOT x^2/100 loss."],
      ],
    },
    {
      type: "callout",
      fullWidth: true,
      redBorder: true,
      title: "60-Second Pre-Test Checklist (Profit, Loss & Discount)",
      items: [
        "Did you include **overheads** (repairs, freight, packing) inside **Effective CP** before computing Profit% or Loss%?",
        "Is every **Discount%** applied on **MP** (printed tag), and every **Profit%/Loss%** applied on **CP** (unless explicitly told 'on SP')?",
        "For **successive discounts**, did you multiply remaining pay fractions `(1 - d/100)` instead of adding percentages?",
        "For **'Same SP, +x% and -x%'**, did you apply `x^2 / 100 % loss` — and confirm the question didn't say 'Same CP' instead?",
      ],
    },
  ],
};

// ============================================================================
// MODULE 11: SIMPLE AND COMPOUND INTEREST (22 MCQs)
// ============================================================================

const qa11 = {
  filename: "QA_11_Simple_and_Compound_Interest.pdf",
  moduleTag: "MODULE 11",
  folderLabel: "11. SI & CI",
  title: "Simple and Compound Interest",
  subtitle: "Master linear SI, exponential CI, compounding frequencies, CI-SI gaps, and equal installments.",
  keyOutcomes: [
    "Understand why SI grows in straight steps while CI accelerates ('interest on interest').",
    "Convert annual rates cleanly for half-yearly, quarterly, and fractional-year periods.",
    "Use the 2-year and 3-year CI - SI difference formulas without full exponentiation.",
    "Solve doubling/tripling problems (additive for SI vs multiplicative for CI) and compute EAR.",
    "Set up basic equal annual installment equations under both CI and SI.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Interest is simply the rent paid for borrowing money — the only question is whether past rent also earns rent.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "The 5 Core Terms",
    },
    {
      type: "bullets",
      items: [
        "**Principal (P):** The starting sum borrowed or invested.",
        "**Rate (R% p.a.):** Interest percentage charged per year (p.a. = per annum).",
        "**Time (T or n):** Duration in years (or number of compounding periods `n`).",
        "**Interest (I):** Extra money earned or paid over time (SI = Simple, CI = Compound).",
        "**Amount (A):** Total repayment at the end, **A = P + I**.",
      ],
    },
    {
      type: "heading",
      text: "Simple Interest vs Compound Interest Analogy",
    },
    {
      type: "text",
      text: "Imagine planting Rs. 10,000 at 20% p.a.:\n- **Simple Interest (SI):** Only the original Rs. 10,000 bears fruit. Every single year gives a flat **Rs. 2,000** (straight-line growth).\n- **Compound Interest (CI):** Last year's fruit is replanted too! Year 1 earns Rs. 2,000 (total Rs. 12,000). Year 2 earns 20% of **Rs. 12,000** = Rs. 2,400 (total interest Rs. 4,400). Year 3 earns 20% of **Rs. 14,400** = Rs. 2,880 (total interest Rs. 7,280).",
    },
    {
      type: "diagram",
      kind: "chart",
      chartType: "bar",
      fullWidth: true,
      height: 140,
      maxVal: 12000,
      title: "Cumulative Interest Growth: SI vs CI (P = Rs. 10,000, R = 20% p.a., Annual)",
      note: "Year 1 is identical (Rs. 2,000 each). The gap grows fast: Rs. 400 (Yr 2) -> Rs. 1,280 (Yr 3) -> Rs. 2,736 (Yr 4). By Year 5, SI is Rs. 10,000 while CI reaches Rs. 14,883.20.",
      labels: ["Year 1", "Year 2", "Year 3", "Year 4"],
      series: [
        { name: "Simple Interest (Rs.)", values: [2000, 4000, 6000, 8000] },
        { name: "Compound Interest (Rs.)", values: [2000, 4400, 7280, 10736] },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Keep compounding frequency (m) consistent: always divide R by m and multiply T by m.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Simple Interest & Amount",
          formula: "SI = (P × R × T) / 100  |  A = P × (1 + (R × T) / 100)",
          why: "One year yields P×R/100; since principal never changes, T years give exactly T times as much.",
        },
        {
          name: "Compound Interest (Annual)",
          formula: "A = P × (1 + R / 100)^n  |  CI = A - P",
          why: "Each year multiplies the balance by the growth factor (1 + R/100); n years multiply it n times.",
        },
        {
          name: "Half-Yearly & Quarterly Compounding",
          formula: "Half-yearly: r = R/2, n = 2T  |  Quarterly: r = R/4, n = 4T",
          why: "Rate is split into m equal slices per year while total compounding cycles multiply by m.",
        },
        {
          name: "Fractional Time (Annual Compounding)",
          formula: "For 2 1/2 yrs: A = P × (1 + R/100)^2 × (1 + (R/2)/100)",
          why: "Full years compound normally; the leftover fraction earns simple interest on the updated balance.",
        },
      ],
    },
    {
      type: "formulas",
      items: [
        {
          name: "CI - SI Difference (2 Years)",
          formula: "CI - SI (2 yrs) = P × (R / 100)^2",
          why: "The only extra money in Year 2 is R% interest earned on Year 1's simple interest (P×R/100).",
        },
        {
          name: "CI - SI Difference (3 Years)",
          formula: "CI - SI (3 yrs) = P × (R / 100)^2 × (3 + R / 100)",
          why: "Equivalent to P×R^2×(300 + R) / 100^3: three 'interest-on-interest' terms plus one third-level term.",
        },
        {
          name: "Doubling / k-Times Rules",
          formula: "SI: T = 100(k - 1) / R  |  CI: k times in t yrs => k^m in m×t yrs",
          why: "SI adds equal rupees every t years; CI multiplies the balance by equal factors every t years.",
        },
        {
          name: "Effective Annual Rate (EAR)",
          formula: "EAR = [(1 + R / (100m))^m - 1] × 100 %",
          why: "Shows the true single annual rate equivalent to compounding m times inside one year.",
        },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      headers: ["Compounding Setup", "Rate per Cycle", "Cycles in 1 Year", "10% Nominal EAR Example"],
      colWidths: [1.3, 1.0, 1.0, 1.7],
      rows: [
        ["Annually (m = 1)", "R%", "1", "10.00% exactly"],
        ["Half-Yearly (m = 2)", "R / 2 %", "2", "(1.05)^2 - 1 = 10.25%"],
        ["Quarterly (m = 4)", "R / 4 %", "4", "(1.025)^4 - 1 = 10.38% (approx.)"],
        ["2 Equal CI Installments", "r = R/100", "2 yearly payments", "P = x/(1+r) + x/(1+r)^2"],
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "See why tree-method CI, ratio doubling, and present-value installments feel effortless once visualized.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "The Ratio / Growth-Factor Shortcut for CI",
    },
    {
      type: "text",
      text: "For **10% p.a.**, `1 + R/100 = 11/10`, so over 3 years `P : A = 10^3 : 11^3 = 1,000 : 1,331` and `CI = 331` parts! For **5% p.a.**, `20 : 21`, so 2 years gives `400 : 441` (`CI = 41` parts) and 3 years gives `8,000 : 9,261`. Knowing `11^2 = 121`, `11^3 = 1331`, `21^2 = 441`, and `21^3 = 9261` turns hard CI questions into one-line mental arithmetic.",
    },
    {
      type: "heading",
      text: "Why the 2-Year & 3-Year CI - SI Formulas Work (Tree View)",
    },
    {
      type: "text",
      text: "Let `a = P × R/100` (1 year's SI), `b = a × R/100` (interest on `a`), and `c = b × R/100` (interest on `b`).\n- **Year 1:** `a` (so CI - SI = **0**)\n- **Year 2:** `a + b` -> Cumulative CI = `2a + b`, SI = `2a` -> Gap = ==b== = `P(R/100)^2`.\n- **Year 3:** `a + 2b + c` -> Cumulative CI = `3a + 3b + c`, SI = `3a` -> Gap = ==3b + c== = `P(R/100)^2(3 + R/100)`!",
    },
    {
      type: "heading",
      text: "Doubling & Tripling: Additive vs Multiplicative",
    },
    {
      type: "text",
      text: "Never mix these two!\n- Under **SI**, if Rs. 100 doubles (becomes Rs. 200, adding **+Rs. 100**) in 5 years, it adds another +Rs. 100 every 5 years: Rs. 300 (3×) in 10 yrs, Rs. 400 (4×) in **15 yrs**.\n- Under **CI**, if Rs. 100 doubles (**×2**) in 5 years, it multiplies by 2 every 5 years: Rs. 400 (4×) in 10 yrs, Rs. 800 (8×) in **15 yrs**!\n- **Rule of 72 (approx. only):** At CI rate `R%`, money roughly doubles in `72 / R` years (use only for fast sanity checks, never when exact integers are asked).",
    },
    {
      type: "heading",
      text: "Basic Equal-Installment Setup (CI & SI)",
    },
    {
      type: "text",
      text: "For **CI loans**: each future payment `x` is shrunk back to today's **Present Value**: `x / (1 + r)` for Year 1, `x / (1 + r)^2` for Year 2, etc. Their sum equals the borrowed Principal `P`.\nFor **SI dues**: if installments `x` are paid at the end of years `1, 2, ..., n` to clear a total amount due `D` at year `n`, earlier installments earn SI for `(n-1), (n-2), ..., 0` years respectively: `D = n×x + (x×R/100)×[0 + 1 + ... + (n-1)]`.",
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "From basic SI and CI to half-yearly compounding, 3-year gaps, and equal installments.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Simple Interest & Final Amount",
          level: "Easy",
          q: "Find the simple interest and total amount on Rs. 6,000 at 8% p.a. for 3 years.",
          steps: [
            "Step 1: SI = (P × R × T) / 100 = (6,000 × 8 × 3) / 100.",
            "Step 2: SI = 60 × 24 = Rs. 1,440.",
            "Step 3: Amount A = P + SI = 6,000 + 1,440 = Rs. 7,440.",
          ],
          ans: "SI: Rs. 1,440 | A: Rs. 7,440",
        },
        {
          title: "Annual Compound Interest",
          level: "Easy",
          q: "Find the compound interest on Rs. 10,000 at 10% p.a. compounded annually for 2 years.",
          steps: [
            "Step 1: Amount A = 10,000 × (1 + 10/100)^2 = 10,000 × (1.1)^2.",
            "Step 2: A = 10,000 × 1.21 = Rs. 12,100.",
            "Step 3: CI = A - P = 12,100 - 10,000 = Rs. 2,100.",
          ],
          ans: "Rs. 2,100",
        },
        {
          title: "Half-Yearly Compounding",
          level: "Medium",
          q: "Find the amount and CI on Rs. 8,000 at 10% p.a. compounded half-yearly for 1 year.",
          steps: [
            "Step 1: Convert rate and cycles -> r = 10% / 2 = 5% per half-year; n = 1 × 2 = 2 cycles.",
            "Step 2: A = 8,000 × (1.05)^2 = 8,000 × 1.1025 = Rs. 8,820.",
            "Step 3: CI = 8,820 - 8,000 = Rs. 820 (note: effective rate is 820/8000 = 10.25%!).",
          ],
          ans: "A: Rs. 8,820 | CI: Rs. 820",
        },
        {
          title: "Finding Principal from 2-Year CI - SI Gap",
          level: "Medium",
          q: "The difference between CI (annual) and SI on a sum for 2 years at 12% p.a. is Rs. 144. Find the principal.",
          steps: [
            "Step 1: 2-year gap formula -> CI - SI = P × (R / 100)^2.",
            "Step 2: 144 = P × (12 / 100)^2 = P × (144 / 10,000).",
            "Step 3: Cancel 144 on both sides -> P = Rs. 10,000.",
          ],
          ans: "Rs. 10,000",
        },
        {
          title: "3-Year CI - SI Difference",
          level: "Hard",
          q: "Find the difference between CI (annual) and SI on Rs. 25,000 at 10% p.a. for 3 years.",
          steps: [
            "Step 1: Formula -> P × (R/100)^2 × (3 + R/100).",
            "Step 2: Plug in -> 25,000 × (0.1)^2 × (3 + 0.1) = 25,000 × 0.01 × 3.1.",
            "Step 3: Compute -> 250 × 3.1 = Rs. 775.",
            "Step 4: Verify directly: SI = 7,500; CI = 25,000 × 0.331 = 8,275; 8,275 - 7,500 = Rs. 775.",
          ],
          ans: "Rs. 775",
        },
        {
          title: "Two Equal Annual CI Installments",
          level: "Hard",
          q: "Rs. 12,600 is borrowed at 10% p.a. compounded annually and repaid in 2 equal annual installments. Find each installment.",
          steps: [
            "Step 1: Let each annual payment be x. Present values sum to P:",
            "Step 2: x / 1.1 + x / (1.1)^2 = 12,600 -> x × (1.1 + 1) / 1.21 = 12,600.",
            "Step 3: x × (2.1 / 1.21) = 12,600 -> x = (12,600 × 1.21) / 2.1 = 6,000 × 1.21 = Rs. 7,260.",
            "Step 4: Verify: Yr 1 balance = 13,860 - 7,260 = 6,600; Yr 2 balance = 6,600 × 1.1 - 7,260 = 0.",
          ],
          ans: "Rs. 7,260",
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
      subtitle: "Instant tricks for consecutive-year ratios, day counts, and frequency conversions.",
      fullWidth: true,
    },
    {
      type: "callout",
      title: "7. High-Speed Shortcuts",
      items: [
        "**Consecutive CI Amounts Give R Immediately:** If Year 2 amount = A2 and Year 3 amount = A3, then R% = ((A3 - A2) / A2) × 100 — because A2 acts as the principal for Year 3!",
        "**From 2-Yr CI & SI to Rate:** SI for 1 yr = SI_2yr / 2. Then R% = ((CI_2yr - SI_2yr) / SI_1yr) × 100.",
        "**Memorize Day Fractions (365-day year):** 73 days = 1/5 yr, 146 days = 2/5 yr, 219 days = 3/5 yr, 292 days = 4/5 yr!",
        "**Effective Rate for 2 Cycles:** For 2 equal compounding periods at r% each, EAR = 2r + r^2 / 100 (e.g., 10% p.a. half-yearly -> r=5 -> 10 + 0.25 = 10.25%).",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      title: "8. Common Mistakes to Avoid",
      redBorder: true,
      items: [
        "**Forgetting to halve/quarter R:** In half-yearly compounding, doubling n WITHOUT halving R doubles the annual interest illegally!",
        "**Expecting CI > SI in Year 1 (annual):** With annual compounding, Year 1 CI and SI are **always equal** (gap = 0).",
        "**Using SI doubling logic on CI:** Doubling in 5 years means **8× in 15 years** under CI, NOT 4× (which is SI).",
        "**Treating 'difference between two years' amount' as CI on P:** For Year 3 minus Year 2 under CI, interest is on **Year 2's Amount**, not on original P.",
        "**Confusing Amount (A) with Interest (CI):** Always re-read whether the question asks for total Amount or just Compound Interest!",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      headers: ["Rate (per cycle)", "Ratio (P : A) for 2 Cycles", "Ratio (P : A) for 3 Cycles", "Effective 2-Cycle Interest%"],
      colWidths: [1.1, 1.3, 1.3, 1.3],
      rows: [
        ["5%", "400 : 441  (CI = 41)", "8,000 : 9,261  (CI = 1,261)", "10.25%"],
        ["10%", "100 : 121  (CI = 21)", "1,000 : 1,331  (CI = 331)", "21.00%"],
        ["20%", "25 : 36  (CI = 11)", "125 : 216  (CI = 91)", "44.00%"],
        ["25%", "16 : 25  (CI = 9)", "64 : 125  (CI = 61)", "56.25%"],
      ],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "Find the simple interest on Rs. 4,500 at 6% p.a. for 4 years.",
      options: ["Rs. 960", "Rs. 1,020", "Rs. 1,080", "Rs. 1,140"],
      ans: "C",
      sol: "SI = (P × R × T) / 100 = (4,500 × 6 × 4) / 100 = 45 × 24 = Rs. 1,080.",
    },
    {
      level: "Easy",
      q: "In how many years will Rs. 2,000 yield Rs. 600 as simple interest at 5% p.a.?",
      options: ["6 years", "5 years", "4 years", "8 years"],
      ans: "A",
      sol: "T = (SI × 100) / (P × R) = (600 × 100) / (2,000 × 5) = 60,000 / 10,000 = 6 years.",
    },
    {
      level: "Easy",
      q: "Find the compound interest on Rs. 5,000 at 20% p.a. compounded annually for 2 years.",
      options: ["Rs. 2,000", "Rs. 2,100", "Rs. 2,400", "Rs. 2,200"],
      ans: "D",
      sol: "A = 5,000 × (1.2)^2 = 5,000 × 1.44 = Rs. 7,200. Therefore CI = 7,200 - 5,000 = Rs. 2,200.",
    },
    {
      level: "Easy",
      q: "At what rate of simple interest per annum will a sum of money double itself in 8 years?",
      options: ["12%", "12.5%", "10%", "15%"],
      ans: "B",
      sol: "To double, SI must equal P (so k = 2). R = 100 × (k - 1) / T = 100 / 8 = 12.5% p.a.",
    },
    {
      level: "Easy",
      q: "Calculate the simple interest on Rs. 7,300 at 10% p.a. for 146 days (take 1 year = 365 days).",
      options: ["Rs. 280", "Rs. 365", "Rs. 292", "Rs. 304"],
      ans: "C",
      sol: "146 / 365 = 2 / 5 year (since 73 × 2 = 146 and 73 × 5 = 365). SI = 7,300 × (10 / 100) × (2 / 5) = 730 × 0.4 = Rs. 292.",
    },
    {
      level: "Easy",
      q: "What will Rs. 1,000 amount to in 3 years at 10% p.a. compounded annually?",
      options: ["Rs. 1,331", "Rs. 1,300", "Rs. 1,310", "Rs. 1,341"],
      ans: "A",
      sol: "A = 1,000 × (1.1)^3 = 1,000 × 1.331 = Rs. 1,331.",
    },
    {
      level: "Easy",
      q: "What is the difference between CI (compounded annually) and SI on Rs. 4,000 at 5% p.a. for 1 year?",
      options: ["Rs. 10", "Rs. 20", "Rs. 200", "Rs. 0"],
      ans: "D",
      sol: "For 1 year under annual compounding, both SI and CI equal 5% of Rs. 4,000 = Rs. 200. Their difference is Rs. 0.",
    },
    {
      level: "Medium",
      q: "Find the compound interest on Rs. 16,000 at 10% p.a. compounded half-yearly for 1.5 years.",
      options: ["Rs. 2,400", "Rs. 2,522", "Rs. 2,480", "Rs. 2,612"],
      ans: "B",
      sol: "Half-yearly rate r = 10% / 2 = 5%. Cycles n = 1.5 × 2 = 3. A = 16,000 × (21/20)^3 = 16,000 × 9,261 / 8,000 = 2 × 9,261 = Rs. 18,522. CI = 18,522 - 16,000 = Rs. 2,522.",
    },
    {
      level: "Medium",
      q: "What is the compound interest on Rs. 16,000 at 20% p.a. compounded quarterly for 6 months?",
      options: ["Rs. 1,600", "Rs. 1,620", "Rs. 1,640", "Rs. 1,680"],
      ans: "C",
      sol: "Quarterly rate r = 20% / 4 = 5%. In 6 months there are n = 2 quarters. A = 16,000 × (1.05)^2 = 16,000 × 1.1025 = Rs. 17,640. CI = Rs. 1,640.",
    },
    {
      level: "Medium",
      q: "The difference between annual CI and SI on a sum for 2 years at 8% p.a. is Rs. 128. Find the principal.",
      options: ["Rs. 16,000", "Rs. 18,000", "Rs. 24,000", "Rs. 20,000"],
      ans: "D",
      sol: "CI - SI = P × (R / 100)^2 -> 128 = P × (64 / 10,000) -> P = (128 × 10,000) / 64 = 2 × 10,000 = Rs. 20,000.",
    },
    {
      level: "Medium",
      q: "A sum of money invested at compound interest doubles itself in 5 years. In how many years will it become 8 times itself at the same rate?",
      options: ["15 years", "20 years", "25 years", "35 years"],
      ans: "A",
      sol: "CI multiplies by 2 every 5 years. Since 8 = 2^3, we need 3 doubling periods: 3 × 5 = 15 years.",
    },
    {
      level: "Medium",
      q: "A sum of money at simple interest triples itself in 16 years. In how many years will it become 5 times itself at the same rate?",
      options: ["24 years", "32 years", "30 years", "40 years"],
      ans: "B",
      sol: "Tripling means adding +2P of SI in 16 years (so +1P every 8 years). To become 5 times, it must add +4P of SI, taking 4 × 8 = 32 years. (Check: R = 12.5%.)",
    },
    {
      level: "Medium",
      q: "What is the effective annual rate equivalent to a nominal rate of 12% p.a. compounded half-yearly?",
      options: ["12.00%", "12.18%", "12.24%", "12.36%"],
      ans: "D",
      sol: "Half-yearly rate = 6%, m = 2. EAR = [(1.06)^2 - 1] × 100 = (1.1236 - 1) × 100 = 12.36%.",
    },
    {
      level: "Medium",
      q: "On a certain sum, the CI (annual) for 2 years is Rs. 420 and the SI for 2 years is Rs. 400. Find the rate percentage per annum.",
      options: ["10%", "8%", "12%", "5%"],
      ans: "A",
      sol: "SI for 1 year = 400 / 2 = Rs. 200. Extra CI - SI = 420 - 400 = Rs. 20, which is 1 year's interest on Rs. 200. Therefore R = (20 / 200) × 100 = 10% p.a.",
    },
    {
      level: "Medium",
      q: "A sum invested at annual compound interest amounts to Rs. 4,840 in 2 years and Rs. 5,324 in 3 years. Find the rate% p.a.",
      options: ["8%", "9%", "10%", "11%"],
      ans: "C",
      sol: "In Year 3, Rs. 4,840 earns interest = 5,324 - 4,840 = Rs. 484. Hence R = (484 / 4,840) × 100 = 10% p.a.",
    },
    {
      level: "Medium",
      q: "Find the compound interest on Rs. 10,000 at 10% p.a. for 2.5 years compounded annually.",
      options: ["Rs. 2,650", "Rs. 2,705", "Rs. 2,750", "Rs. 2,500"],
      ans: "B",
      sol: "Two full years: 10,000 × (1.1)^2 = Rs. 12,100. Half-year rate = 5%: final A = 12,100 × 1.05 = Rs. 12,705. CI = 12,705 - 10,000 = Rs. 2,705.",
    },
    {
      level: "Hard",
      q: "The difference between annual CI and SI on a sum for 3 years at 10% p.a. is Rs. 465. Find the sum.",
      options: ["Rs. 12,000", "Rs. 14,500", "Rs. 15,000", "Rs. 16,500"],
      ans: "C",
      sol: "3-year gap = P × (R/100)^2 × (3 + R/100) = P × (0.01) × (3.1) = 0.031 × P. Thus P = 465 / 0.031 = 465,000 / 31 = Rs. 15,000.",
    },
    {
      level: "Hard",
      q: "Find the difference between CI compounded half-yearly and CI compounded annually on Rs. 10,000 at 20% p.a. for 1 year.",
      options: ["Rs. 100", "Rs. 120", "Rs. 80", "Rs. 200"],
      ans: "A",
      sol: "Annual CI (1 yr at 20%) = Rs. 2,000 (A = 12,000). Half-yearly CI (2 cycles at 10%) = 10,000 × (1.1)^2 - 10,000 = Rs. 2,100 (A = 12,100). Difference = 2,100 - 2,000 = Rs. 100.",
    },
    {
      level: "Hard",
      q: "A loan of Rs. 2,520 at 10% p.a. compounded annually is to be repaid in 2 equal annual installments. Find the value of each installment.",
      options: ["Rs. 1,386", "Rs. 1,400", "Rs. 1,420", "Rs. 1,452"],
      ans: "D",
      sol: "x / 1.1 + x / 1.21 = 2,520 -> x × (2.1 / 1.21) = 2,520 -> x = (2,520 × 1.21) / 2.1 = 1,200 × 1.21 = Rs. 1,452. Check: Yr 1 debt = 2,772 - 1,452 = 1,320; Yr 2 debt = 1,320 × 1.1 = 1,452.",
    },
    {
      level: "Hard",
      q: "What equal annual installment (paid at the end of years 1, 2, 3, and 4) will discharge a total amount due of Rs. 2,300 at the end of 4 years at 10% p.a. simple interest?",
      options: ["Rs. 450", "Rs. 500", "Rs. 525", "Rs. 550"],
      ans: "B",
      sol: "Earlier installments earn SI for 3, 2, 1, and 0 years. Total = x(1 + 0.3) + x(1 + 0.2) + x(1 + 0.1) + x(1) = 4.6x. Setting 4.6x = 2,300 gives x = 2,300 / 4.6 = Rs. 500.",
    },
    {
      level: "Hard",
      q: "A sum invested at simple interest amounts to Rs. 5,720 in 3 years and Rs. 6,240 in 5 years. Find the principal.",
      options: ["Rs. 4,680", "Rs. 4,800", "Rs. 5,020", "Rs. 4,940"],
      ans: "D",
      sol: "SI for (5 - 3) = 2 years = 6,240 - 5,720 = Rs. 520. So 1 year's SI = Rs. 260. SI for 3 years = 3 × 260 = Rs. 780. Principal = 5,720 - 780 = Rs. 4,940.",
    },
    {
      level: "Hard",
      q: "Find the exact effective annual rate corresponding to a nominal rate of 40% p.a. compounded quarterly.",
      options: ["44.00%", "45.20%", "46.41%", "48.12%"],
      ans: "C",
      sol: "Quarterly rate r = 40% / 4 = 10% per quarter for m = 4 quarters. EAR = [(1.1)^4 - 1] × 100 = (1.4641 - 1) × 100 = 46.41%.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      headers: ["Concept", "Fast Formula", "Key Reminder"],
      colWidths: [1.3, 1.8, 1.9],
      rows: [
        ["SI / CI Amount", "P(1 + RT/100)  vs  P(1 + R/100)^n", "SI is linear; CI is exponential."],
        ["Half-Yearly / Quarterly", "r = R/m,  n = m × T", "Never adjust n without adjusting r!"],
        ["CI - SI (2 yrs / 3 yrs)", "P(R/100)^2  |  P(R/100)^2(3 + R/100)", "Year 1 annual gap is always 0."],
        ["k-Times Rule", "SI: 100(k-1)/R  |  CI: k^m in m×t yrs", "SI adds equally; CI multiplies equally."],
        ["CI Installments (2 yr)", "P = x/(1+r) + x/(1+r)^2", "Each future payment is discounted back."],
      ],
    },
    {
      type: "callout",
      fullWidth: true,
      redBorder: true,
      title: "60-Second Pre-Test Checklist (SI & CI)",
      items: [
        "Did you check whether the question asks for **Interest (I)** or total **Amount (A = P + I)**?",
        "For half-yearly/quarterly compounding, did you **both** divide R by m **and** multiply T by m?",
        "In **doubling/tripling** questions, did you confirm SI (**additive**) vs CI (**multiplicative**)?",
        "In **day-count** SI questions, did you convert days using **365** (non-leap) — 73, 146, 219, 292 are exact fifths?",
      ],
    },
  ],
};

// ============================================================================
// MODULE 12: MIXTURES AND ALLIGATION (20 MCQs)
// ============================================================================

const qa12 = {
  filename: "QA_12_Mixtures_and_Alligation.pdf",
  moduleTag: "MODULE 12",
  folderLabel: "12. Mixtures",
  title: "Mixtures and Alligation",
  subtitle: "Master weighted averages, the geometric alligation seesaw, solution blending, and repeated replacement.",
  keyOutcomes: [
    "Connect weighted averages directly to the cross/alligation ratio formula.",
    "Visualize WHY alligation works as a balance point (seesaw) on a number line.",
    "Mix two or three solutions accurately by tracking a single pure component fraction.",
    "Use the 'constant component' trick for adding pure milk or pure water.",
    "Apply the repeated removal & replacement formula V × (1 - x/V)^n for equal and unequal draws.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Alligation is simply a fast geometric picture of weighted averages — zero magic required.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "What Is a Mixture? What Is Alligation?",
    },
    {
      type: "bullets",
      items: [
        "**Mixture:** Combining two or more ingredients of different prices, speeds, scores, or concentrations (e.g., milk & water, two teas, boys & girls averages).",
        "**Weighted Average (Mean, M):** When quantities `n1` and `n2` differ, the mean sits closer to the **heavier** ingredient — not blindly halfway.",
        "**Alligation:** A quick reverse rule that tells you **what ratio** `n1 : n2` of a Cheaper value `C` and a Dearer value `D` must be blended to hit a target Mean `M`.",
      ],
    },
    {
      type: "heading",
      text: "WHY Alligation Works Geometrically (The Seesaw Picture)",
    },
    {
      type: "text",
      text: "Start with the weighted average: `M = (n1 × C + n2 × D) / (n1 + n2)`. Multiply both sides out and rearrange: `n1 × (M - C) = n2 × (D - M)`! That is the exact **seesaw balance law**: `Weight × Distance = Weight × Distance`. So `n1 / n2 = (D - M) / (M - C)`!",
    },
    {
      type: "text",
      text: "Below, Rs. 40/kg rice and Rs. 60/kg rice balance at **Rs. 48/kg**. Because 48 is **closer** to 40 (gap = 8) than to 60 (gap = 12), we MUST use **more** of the Rs. 40/kg rice! The exact ratio swaps the two gaps: `n_cheaper : n_dearer = 12 : 8 = 3 : 2`.",
    },
    {
      type: "diagram",
      kind: "numberLine",
      fullWidth: true,
      height: 112,
      title: "Geometric Proof of Alligation: Balance Point Between C = Rs. 40, M = Rs. 48, D = Rs. 60",
      note: "Check torque: 3 kg × (48 - 40) = 24 equals 2 kg × (60 - 48) = 24. Closer ingredient ALWAYS gets the larger quantity!",
      ticks: [
        { label: "Rs. 40 (C)", topLabel: "Weight: 3 parts", highlight: false },
        { label: "Rs. 48 (M)", topLabel: "Balance Mean", highlight: true },
        { label: "Rs. 60 (D)", topLabel: "Weight: 2 parts", highlight: false },
      ],
      jumps: [
        { from: 0, to: 1, label: "M - C = 8", highlight: false },
        { from: 1, to: 2, label: "D - M = 12", highlight: true },
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Track one consistent unit on C, M, and D — all CP, or all %milk, or all speed.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Weighted Average (Forward Problem)",
          formula: "M = (n1 × C + n2 × D) / (n1 + n2)",
          why: "Adds the total value (or pure component) and divides by the total quantity blended.",
        },
        {
          name: "Alligation Rule (Reverse Ratio Problem)",
          formula: "n_Cheaper / n_Dearer = (D - M) / (M - C)   where C <= M <= D",
          why: "Directly rearranges the weighted average so heavier ingredients pull M closer to themselves.",
        },
        {
          name: "Repeated Removal & Replacement (Equal Draws)",
          formula: "Final Pure Qty = V × (1 - x / V)^n",
          why: "Removing x from total volume V always removes fraction x/V of the pure liquid, leaving (1 - x/V) behind every cycle.",
        },
        {
          name: "Unequal Removal & Replacement",
          formula: "Final Pure Qty = V × (1 - x1/V) × (1 - x2/V) × ...",
          why: "Works identically when draw sizes change: multiply by each cycle's survival fraction.",
        },
      ],
    },
    {
      type: "table",
      fullWidth: true,
      headers: ["Situation", "Best Unit to Put in Alligation", "Special Rule / Formula"],
      colWidths: [1.3, 1.4, 2.3],
      rows: [
        ["Two prices blended", "CP per kg or per L (never SP!)", "Convert given SP to mean CP via CP = SP / (1 + P/100) first."],
        ["Milk & water vessels", "Pure milk fraction (e.g., 3/5)", "Water alone has milk fraction = 0; pure milk has fraction = 1."],
        ["Free water added to milk", "Milk cost = CP, Water cost = 0", "If sold at CP for P% profit: Water : Milk = P : 100."],
        ["Average speed (split time)", "Speed in km/h", "Alligation gives the ratio of **TIMES** (t1 : t2), NOT distances!"],
        ["3+ items mixed in ratio", "Weighted average directly", "M = (n1×p1 + n2×p2 + n3×p3) / (n1 + n2 + n3)."],
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Learn the exact quantity-invariance mindset that solves addition, removal, and vessel-blending problems.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Adding Pure Water or Pure Milk (The Constant Trick)",
    },
    {
      type: "text",
      text: "When you pour **pure water** into a milk-water mixture, the **milk never changes**! Suppose 40 L has 80% milk (= **32 L milk** + 8 L water). You want it to drop to 50% milk. Those same **32 L of milk** must now be **50%** of the new total -> new total = `32 / 0.50 = 64 L` -> add `64 - 40 = 24 L` of water. One line, zero messy ratios!",
    },
    {
      type: "heading",
      text: "Type B: Removing Mixture, Then Adding Pure Liquid",
    },
    {
      type: "text",
      text: "Always execute in **two distinct steps**:\n1. **Removal step:** Mixture leaves in the **current ratio**, so both milk and water drop proportionally (concentration stays the same!).\n2. **Replacement step:** Add the new pure liquid to ONLY that component (while total volume returns to `V`).\nNever subtract the replacement from milk alone unless the vessel started as pure milk!",
    },
    {
      type: "heading",
      text: "Type C: Why Ratios Stay Valid Only for Matching Denominators",
    },
    {
      type: "text",
      text: "What is the ratio you get from alligation? It is the ratio of the **denominator of the quantity being averaged**!\n- Averaging **Rs./kg** -> ratio of **kg**.\n- Averaging **km/hr** (= km / hr) -> ratio of **hours (time)**.\n- Averaging **% pure** (= pure / total L) -> ratio of **total litres**.\n- Averaging **class marks** (= marks / student) -> ratio of **students**.",
    },
    {
      type: "heading",
      text: "Type D: Repeated Replacement Shortcut for Initial Volume",
    },
    {
      type: "text",
      text: "Notice `Final Pure / Total V = (1 - x/V)^n`. If a question states 'after 2 replacements the ratio of milk to water is **16 : 9**', then `Milk / Total = 16 / (16 + 9) = 16 / 25`. Take the square root immediately: `1 - x/V = 4/5`, so `x/V = 1/5` (20% was replaced each cycle!).",
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six graded walkthroughs spanning alligation, SP-to-CP traps, blending, and repeated draws.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Basic Alligation Ratio",
          level: "Easy",
          q: "In what ratio must rice at Rs. 40/kg be mixed with rice at Rs. 60/kg to produce a mixture worth Rs. 48/kg?",
          steps: [
            "Step 1: Identify C = 40, D = 60, M = 48 (check C < M < D).",
            "Step 2: n_Cheaper : n_Dearer = (D - M) : (M - C) = (60 - 48) : (48 - 40).",
            "Step 3: 12 : 8 simplifies (÷ 4) to 3 : 2.",
          ],
          ans: "3 : 2",
        },
        {
          title: "Adding Water (Constant Milk Trick)",
          level: "Easy",
          q: "How many litres of water must be added to 40 L of an 80% milk solution to reduce its concentration to 50% milk?",
          steps: [
            "Step 1: Milk stays constant = 80% of 40 L = 32 L.",
            "Step 2: In the new mixture, 32 L must equal 50% of New Total.",
            "Step 3: New Total = 32 / 0.50 = 64 L.",
            "Step 4: Water added = 64 - 40 = 24 L.",
          ],
          ans: "24 litres",
        },
        {
          title: "Equal Blending of Two Vessels",
          level: "Medium",
          q: "Vessel A has milk:water = 3:2 and Vessel B has milk:water = 7:3. Equal quantities from both are poured into a third jar. Find the new milk:water ratio.",
          steps: [
            "Step 1: Milk fraction in A = 3 / (3+2) = 3/5 = 6/10.",
            "Step 2: Milk fraction in B = 7 / (7+3) = 7/10.",
            "Step 3: Equal blend averages them: (6/10 + 7/10) / 2 = 13/20 milk.",
            "Step 4: Water fraction = 1 - 13/20 = 7/20 -> Ratio = 13 : 7.",
          ],
          ans: "13 : 7",
        },
        {
          title: "SP Trap Before Alligation",
          level: "Medium",
          q: "A trader blends Rs. 50/kg tea with Rs. 80/kg tea and sells the mixture at Rs. 75/kg, earning a 25% profit. Find the mixing ratio.",
          steps: [
            "Step 1: Convert SP to Mean CP FIRST! Mean CP = 75 / 1.25 = Rs. 60/kg.",
            "Step 2: Now all three values are CPs: C = 50, M = 60, D = 80.",
            "Step 3: Ratio = (80 - 60) : (60 - 50) = 20 : 10 = 2 : 1.",
          ],
          ans: "2 : 1",
        },
        {
          title: "Equal Repeated Replacement",
          level: "Hard",
          q: "From a drum containing 50 L of pure milk, 5 L is drawn and replaced with water. This entire process is done 3 times in total. How much milk remains?",
          steps: [
            "Step 1: V = 50 L, x = 5 L, n = 3 cycles.",
            "Step 2: Survival fraction per cycle = 1 - 5/50 = 9/10 = 0.9.",
            "Step 3: Remaining milk = 50 × (0.9)^3 = 50 × 0.729 = 36.45 L.",
          ],
          ans: "36.45 litres",
        },
        {
          title: "Unequal Repeated Replacement",
          level: "Hard",
          q: "From 40 L of pure milk, 4 L is replaced with water. Next, 8 L of the mixture is replaced with water. Find the final milk:water ratio.",
          steps: [
            "Step 1: Remaining milk = 40 × (1 - 4/40) × (1 - 8/40) = 40 × (36/40) × (32/40).",
            "Step 2: Compute: 40 × 0.9 × 0.8 = 28.8 L milk.",
            "Step 3: Remaining water = 40 - 28.8 = 11.2 L.",
            "Step 4: Ratio = 28.8 : 11.2 = 288 : 112 = 18 : 7 (divide by 16).",
          ],
          ans: "18 : 7",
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
      subtitle: "Fast ratio checks and the classic traps that invalidate an alligation cross.",
      fullWidth: true,
    },
    {
      type: "callout",
      title: "7. High-Speed Shortcuts",
      items: [
        "**LCM Scaling for Vessels:** For vessels with ratios 5:3 (sum 8) and 2:3 (sum 5), scale both totals to LCM = 40 parts -> (25:15) and (16:24) — zero fractions!",
        "**Watch 'Once More' vs 'In Total':** 'Done once and repeated twice more' means **n = 3**, not n = 2!",
        "**Milk-to-Water = Profit% : 100:** Adding free water and selling at CP makes Profit% literally equal to 100 × (Water / Milk).",
        "**Sanity Check Balance:** After computing n1 : n2, verify that M sits closer to whichever value has the **larger** weight.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      title: "8. Common Mistakes to Avoid",
      redBorder: true,
      items: [
        "**Mixing SP directly with CPs:** Alligation with Rs. 50 CP, Rs. 80 CP, and Rs. 75 SP is **invalid** — always remove profit/loss from SP first!",
        "**Using distance ratio instead of time ratio:** Alligating speeds always yields the ratio of **time**, NOT distance.",
        "**Applying V(1-x/V)^n directly to total milk when starting with a mixture:** Multiply by the **starting pure milk** M0 × (1 - x/V)^n, NOT total vessel volume V!",
        "**Swapping the two gaps backwards:** Writing (M - C) : (D - M) puts more weight on the farther ingredient — always cross-subtract diagonally!",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      headers: ["Quantity Averaged", "Ratio Returned by Alligation", "Example Unit Pair"],
      colWidths: [1.5, 1.8, 1.7],
      rows: [
        ["Cost Price (Rs. / kg)", "Ratio of weights (kg : kg)", "Rs. 40/kg & Rs. 60/kg -> kg ratio"],
        ["Speed (km / hr)", "Ratio of durations (hr : hr)", "40 km/h & 60 km/h -> time ratio"],
        ["Concentration (pure / total L)", "Ratio of mixture volumes (L : L)", "5/8 & 2/5 milk -> jar volume ratio"],
        ["Average Marks (marks / student)", "Ratio of student counts", "Boys 72 & Girls 82 -> boys : girls"],
        ["Simple Interest Rate (%/yr)", "Ratio of principals invested", "8% & 12% parts -> P1 : P2"],
      ],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "In what ratio must wheat at Rs. 24/kg be mixed with wheat at Rs. 36/kg so the mixture costs Rs. 30/kg?",
      options: ["2 : 3", "1 : 1", "3 : 2", "1 : 2"],
      ans: "B",
      sol: "C = 24, D = 36, M = 30. Ratio = (36 - 30) : (30 - 24) = 6 : 6 = 1 : 1.",
    },
    {
      level: "Easy",
      q: "In what ratio must sugar at Rs. 35/kg be mixed with sugar at Rs. 50/kg to get a mixture costing Rs. 41/kg?",
      options: ["2 : 3", "5 : 3", "4 : 3", "3 : 2"],
      ans: "D",
      sol: "Ratio (cheaper : dearer) = (D - M) : (M - C) = (50 - 41) : (41 - 35) = 9 : 6 = 3 : 2.",
    },
    {
      level: "Easy",
      q: "30 L of a 20% salt solution is mixed with 20 L of a 45% salt solution. What is the salt concentration of the resulting mixture?",
      options: ["30%", "32.5%", "28%", "35%"],
      ans: "A",
      sol: "Salt from first = 20% of 30 = 6 L. Salt from second = 45% of 20 = 9 L. Total salt = 15 L in 50 L total -> (15 / 50) × 100 = 30%.",
    },
    {
      level: "Easy",
      q: "How many litres of free water (Rs. 0/L) must be added to 20 L of pure milk costing Rs. 60/L so the mixture is worth Rs. 48/L?",
      options: ["4 L", "6 L", "5 L", "8 L"],
      ans: "C",
      sol: "Alligation: Milk (60) and Water (0) with Mean (48). Water : Milk = (60 - 48) : (48 - 0) = 12 : 48 = 1 : 4. Since milk = 20 L, water = 20 / 4 = 5 L.",
    },
    {
      level: "Easy",
      q: "A 40 L mixture contains milk and water in the ratio 3 : 1. How many litres of milk are in the mixture?",
      options: ["30 L", "25 L", "32 L", "28 L"],
      ans: "A",
      sol: "Total parts = 3 + 1 = 4. Milk = (3 / 4) × 40 = 30 L (and water = 10 L).",
    },
    {
      level: "Easy",
      q: "A milkman adds free water to pure milk and sells the mixture at cost price, gaining 25%. What is the ratio of water to milk?",
      options: ["1 : 5", "1 : 3", "1 : 4", "2 : 5"],
      ans: "C",
      sol: "Profit comes entirely from free water replacing paid milk. Water : Milk = Profit% : 100 = 25 : 100 = 1 : 4.",
    },
    {
      level: "Medium",
      q: "A grocer blends coffee at Rs. 200/kg and Rs. 300/kg and sells the mixture at Rs. 264/kg to earn a 10% profit. Find the ratio of cheaper to dearer coffee.",
      options: ["2 : 3", "3 : 2", "4 : 3", "3 : 4"],
      ans: "B",
      sol: "First find Mean CP = 264 / 1.10 = Rs. 240/kg. Now alligate: (300 - 240) : (240 - 200) = 60 : 40 = 3 : 2.",
    },
    {
      level: "Medium",
      q: "Jar A contains milk and water in the ratio 5 : 3, and Jar B in the ratio 2 : 3. In what ratio must contents from A and B be mixed to get a 1 : 1 mixture?",
      options: ["5 : 4", "3 : 4", "2 : 3", "4 : 5"],
      ans: "D",
      sol: "Milk fractions: A = 5/8, B = 2/5, Target M = 1/2. Using alligation: A : B = (1/2 - 2/5) : (5/8 - 1/2) = (1/10) : (1/8) = 8 : 10 = 4 : 5.",
    },
    {
      level: "Medium",
      q: "A 60 L solution has acid and water in the ratio 2 : 1. How many litres of water must be added to change the ratio to 1 : 2?",
      options: ["30 L", "45 L", "60 L", "40 L"],
      ans: "C",
      sol: "Initially acid = (2/3)×60 = 40 L and water = 20 L. Acid stays constant at 40 L. For new ratio 1:2, water must become 2 × 40 = 80 L. Water to add = 80 - 20 = 60 L.",
    },
    {
      level: "Medium",
      q: "The average test score of boys is 72 and that of girls is 82. If the combined class average is 76, what is the ratio of boys to girls?",
      options: ["3 : 2", "2 : 3", "4 : 3", "5 : 3"],
      ans: "A",
      sol: "Alligate: Boys : Girls = (82 - 76) : (76 - 72) = 6 : 4 = 3 : 2.",
    },
    {
      level: "Medium",
      q: "A car covers a 400 km trip in 8 hours, travelling partly at 40 km/h and partly at 60 km/h. What distance did it travel at 60 km/h?",
      options: ["160 km", "200 km", "220 km", "240 km"],
      ans: "D",
      sol: "Average speed = 400 / 8 = 50 km/h. Alligation gives TIME ratio: (60 - 50) : (50 - 40) = 10 : 10 = 1 : 1. So 4 hours at 40 km/h and 4 hours at 60 km/h -> 4 × 60 = 240 km.",
    },
    {
      level: "Medium",
      q: "From a cask of 80 L pure milk, 8 L is drawn and replaced with water. This operation is done once more (2 times total). How much milk remains?",
      options: ["64.0 L", "64.8 L", "65.6 L", "62.4 L"],
      ans: "B",
      sol: "Remaining milk = V × (1 - x/V)^n = 80 × (1 - 8/80)^2 = 80 × (0.9)^2 = 80 × 0.81 = 64.8 L.",
    },
    {
      level: "Medium",
      q: "If 20 kg of rice at Rs. 30/kg is mixed with 30 kg of rice at Rs. 40/kg, what is the cost price per kg of the mixture?",
      options: ["Rs. 34/kg", "Rs. 35/kg", "Rs. 36/kg", "Rs. 37/kg"],
      ans: "C",
      sol: "Total cost = (20 × 30) + (30 × 40) = 600 + 1,200 = Rs. 1,800. Total weight = 50 kg. Cost/kg = 1,800 / 50 = Rs. 36/kg.",
    },
    {
      level: "Medium",
      q: "In 50 L of a milk-water mixture containing 60% milk, how many litres of pure milk must be added to raise the milk concentration to 80%?",
      options: ["50 L", "40 L", "30 L", "25 L"],
      ans: "A",
      sol: "Water stays constant = 40% of 50 L = 20 L. In the final 80% milk mixture, water is 20%. So 20% of New Total = 20 L -> New Total = 100 L. Pure milk added = 100 - 50 = 50 L.",
    },
    {
      level: "Hard",
      q: "A container holds 64 L of pure milk. 16 L is removed and replaced with water; this procedure is repeated 2 more times (3 operations total). How much milk remains?",
      options: ["32 L", "24 L", "28 L", "27 L"],
      ans: "D",
      sol: "Fraction left per cycle = 1 - 16/64 = 3/4. Remaining milk = 64 × (3/4)^3 = 64 × (27/64) = 27 L.",
    },
    {
      level: "Hard",
      q: "From a 40 L vessel of pure milk, x litres are removed and replaced with water. This is done 2 times in total, leaving 25.6 L of milk. Find x.",
      options: ["6 L", "8 L", "10 L", "12 L"],
      ans: "B",
      sol: "40 × (1 - x/40)^2 = 25.6 -> (1 - x/40)^2 = 25.6 / 40 = 0.64. Taking square root: 1 - x/40 = 0.8 -> x/40 = 0.2 -> x = 8 L.",
    },
    {
      level: "Hard",
      q: "Two alloys contain copper and zinc in ratios 4 : 1 and 1 : 3 respectively. In what ratio must they be melted together to form an alloy with equal copper and zinc (1 : 1)?",
      options: ["3 : 4", "4 : 5", "5 : 6", "6 : 5"],
      ans: "C",
      sol: "Copper fractions: Alloy 1 = 4/5, Alloy 2 = 1/4, Target = 1/2. Alligate: (1/2 - 1/4) : (4/5 - 1/2) = (1/4) : (3/10) = 10 : 12 = 5 : 6.",
    },
    {
      level: "Hard",
      q: "A vessel holds 50 L of milk and water in the ratio 3 : 2. If 10 L of the mixture is drawn out and replaced with 10 L of pure water, what is the new milk : water ratio?",
      options: ["12 : 13", "11 : 14", "3 : 4", "6 : 7"],
      ans: "A",
      sol: "Initial milk = 30 L, water = 20 L. Removing 10 L mixture removes 6 L milk and 4 L water, leaving 24 L milk and 16 L water. Adding 10 L water gives 24 L milk and 26 L water -> 24 : 26 = 12 : 13.",
    },
    {
      level: "Hard",
      q: "Three varieties of oil costing Rs. 20/L, Rs. 30/L, and Rs. 50/L are mixed in the ratio 2 : 3 : 5. Find the cost per litre of the mixture.",
      options: ["Rs. 35/L", "Rs. 36/L", "Rs. 40/L", "Rs. 38/L"],
      ans: "D",
      sol: "Weighted average = (2×20 + 3×30 + 5×50) / (2 + 3 + 5) = (40 + 90 + 250) / 10 = 380 / 10 = Rs. 38/L.",
    },
    {
      level: "Hard",
      q: "From a 60 L cask of pure wine, 6 L is removed and replaced with water. Next, 12 L of mixture is replaced with water. Finally, 15 L of mixture is replaced with water. How much wine remains?",
      options: ["30.6 L", "32.4 L", "34.2 L", "36.0 L"],
      ans: "B",
      sol: "Use unequal replacement product: 60 × (54/60) × (48/60) × (45/60) = 60 × 0.9 × 0.8 × 0.75 = 60 × 0.54 = 32.4 L.",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      headers: ["Formula / Method", "Expression", "Quick Verification Check"],
      colWidths: [1.3, 1.8, 1.9],
      rows: [
        ["Weighted Average", "(n1×C + n2×D) / (n1 + n2)", "Answer MUST lie between C and D."],
        ["Alligation Cross", "n1 / n2 = (D - M) / (M - C)", "All three values must share the same unit."],
        ["Pure Liquid Added", "Keep opposite component constant", "Adding water never changes milk quantity."],
        ["Repeated Replacement", "V × (1 - x / V)^n", "Count TOTAL cycles (1 + 'more' times)."],
      ],
    },
    {
      type: "callout",
      fullWidth: true,
      redBorder: true,
      title: "60-Second Pre-Test Checklist (Mixtures & Alligation)",
      items: [
        "Did you convert any **Selling Price (SP)** into **Mean CP** before applying alligation with ingredient CPs?",
        "Does the mean **M** lie strictly between **C** and **D** — and is the larger weight next to the closer value?",
        "When adding pure water or milk, did you lock the **unchanged** component instead of adjusting both?",
        "For **repeated replacements**, did you read 'done once and repeated k more times' as **n = k + 1** total cycles?",
      ],
    },
  ],
};

// ============================================================================
// MODULE 13: PARTNERSHIP (20 MCQs)
// ============================================================================

const qa13 = {
  filename: "QA_13_Partnership.pdf",
  moduleTag: "MODULE 13",
  folderLabel: "13. Partnership",
  title: "Partnership",
  subtitle: "Split business profits and losses fairly across unequal capitals, durations, salaries, and mid-year changes.",
  keyOutcomes: [
    "Distinguish Simple Partnership (equal time) from Compound Partnership (unequal time).",
    "Apply Profit Ratio = (Capital × Time) using the intuitive 'rupee-month' analogy.",
    "Deduct working partner salaries or charity percentages BEFORE splitting remaining profit.",
    "Compute piecewise rupee-months whenever partners add or withdraw capital mid-year.",
    "Normalize 3-partner ratio chains (A:B, B:C) and fractional capital ratios using LCM.",
  ],
  blocks: [
    {
      type: "banner",
      id: "intro",
      title: "1. Topic Introduction & 2. Basic Concepts",
      subtitle: "Fair profit sharing rewards both HOW MUCH money you put in and HOW LONG it stayed invested.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "The Rupee-Month Analogy",
    },
    {
      type: "text",
      text: "Suppose Asha puts **Rs. 1,000** into a bakery for **6 months**, and Bala puts **Rs. 6,000** into the same bakery for **1 month**. Who helped the bakery more? Neither — both provided exactly **6,000 rupee-months** of capital! That is why fair profit sharing always multiplies **Capital × Time**.",
    },
    {
      type: "heading",
      text: "Types of Partners",
    },
    {
      type: "bullets",
      items: [
        "**Working (Active) Partner:** Invests money AND runs daily operations. Usually gets a fixed salary or a percentage of total profit as management fee **before** the remaining profit is divided.",
        "**Sleeping (Silent/Passive) Partner:** Only invests money and does not manage the business. Earns strictly from the capital-time profit pool.",
        "**Time Unit Rule:** Every partner's duration must be in the **same unit** (all months, or all years) before multiplying `C × T`.",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      headers: ["Partnership Type", "When It Happens", "Profit / Loss Ratio Rule", "Key Caution"],
      colWidths: [1.2, 1.3, 1.4, 1.4],
      rows: [
        ["Simple Partnership", "All partners invest for equal time", "C1 : C2 : C3", "Equal time cancels out from C × T."],
        ["Compound Partnership", "Partners join/leave at different times", "(C1 × T1) : (C2 × T2) : (C3 × T3)", "'After 4 months' in a 1-yr business means T = 8!"],
        ["Working + Sleeping", "Active partner gets salary/commission", "Deduct salary first, then split remainder", "Add salary back to get active partner's TOTAL pay."],
        ["Changing Capital", "Mid-year addition or withdrawal", "Sum each segment: C_a×t_a + C_b×t_b", "Ensure t_a + t_b equals total duration (e.g., 12)."],
        ["Loss Sharing", "Business loses money in a period", "Same (C × T) ratio as profits", "Losses are shared identically unless stated otherwise."],
      ],
    },
    {
      type: "banner",
      id: "formulas",
      title: "3. Important Formulas and Rules",
      subtitle: "Every partnership formula is a direct rearrangement of P_i proportional to C_i × T_i.",
      fullWidth: true,
    },
    {
      type: "formulas",
      items: [
        {
          name: "Core Partnership Law (Compound)",
          formula: "P1 : P2 : P3 = (C1 × T1) : (C2 × T2) : (C3 × T3)",
          why: "Each partner's claim equals total rupee-months contributed to the business.",
        },
        {
          name: "Finding Individual Share",
          formula: "Partner i Share = [ (C_i × T_i) / Sum(C_k × T_k) ] × Distributable Profit",
          why: "Turns the rupee-month ratio into a fraction of the total profit pool.",
        },
        {
          name: "Recovering Capital or Time from Profit Ratio",
          formula: "C1 : C2 : C3 = (P1 / T1) : (P2 / T2) : (P3 / T3)",
          why: "Since P = k × C × T, dividing each profit part by its duration isolates capital (or vice versa).",
        },
        {
          name: "Working Partner / Charity Waterfall",
          formula: "Distributable = Total Profit - Salary - Charity  ->  then split in C×T ratio",
          why: "Fixed claims come off the top; only the remaining net profit belongs to the investor pool.",
        },
      ],
    },
    {
      type: "banner",
      id: "types",
      title: "4. Different Question Types & 5. Detailed Concept Explanations",
      subtitle: "Master piecewise rupee-months, 3-partner normalization, and back-solving for joining months.",
      fullWidth: true,
    },
    {
      type: "heading",
      text: "Type A: Joining Late vs Staying For 'x' Months",
    },
    {
      type: "text",
      text: "Read time wording like a hawk! In a **12-month** year:\n- **'B joined after 3 months'** -> B was active for **12 - 3 = 9 months**.\n- **'B invested for 3 months'** -> B was active for **3 months**.\n- **'After another 3 months, C joined'** -> Add the waits first (`3 + 3 = 6 months` elapsed), so C was active for **12 - 6 = 6 months**.",
    },
    {
      type: "heading",
      text: "Type B: Piecewise Addition & Withdrawal",
    },
    {
      type: "text",
      text: "If A puts in Rs. 20,000, adds Rs. 10,000 after 4 months, and the business runs 12 months: **split A's timeline** into two clean blocks.\n- Months 1-4: Rs. 20,000 × 4 = 80,000 rupee-months\n- Months 5-12: **Rs. 30,000** × 8 = 240,000 rupee-months (NEW balance, not just the 10k!)\n- Total for A = **320,000 rupee-months**. Check: `4 + 8 = 12` months accounted for!",
    },
    {
      type: "heading",
      text: "Type C: 3-Partner Ratio Normalization",
    },
    {
      type: "text",
      text: "Two common ratio puzzles appear before you even multiply by time:\n1. **Chain ratios:** Given `A:B = 2:3` and `B:C = 4:5`. Match the common partner **B** to `LCM(3, 4) = 12`: `A:B = 8:12` and `B:C = 12:15` -> **`A:B:C = 8 : 12 : 15`**.\n2. **Equality/Inverse ratios:** Given `2A = 3B = 4C`. Divide by `LCM(2, 3, 4) = 12` (i.e., `1/2 : 1/3 : 1/4 × 12`) -> **`A:B:C = 6 : 4 : 3`**.",
    },
    {
      type: "heading",
      text: "Type D: Working Partner Equal-Total Problems",
    },
    {
      type: "text",
      text: "When a working partner receives `p%` of total profit upfront and the rest is split in ratio `a : b`, set `Total Profit = 100`. Working partner gets `p + (a/(a+b)) × (100 - p)`. Sleeping partner gets `(b/(a+b)) × (100 - p)`. Setting these equal gives a single linear equation for `p` — zero messy fractions!",
    },
    {
      type: "callout",
      title: "Fast Cancellation Habit",
      text: "Always drop common trailing zeros (divide all capitals by 1,000 or 10,000) and cancel common month factors **before** multiplying `C × T`! `Rs. 45,000 × 12 : Rs. 60,000 × 9` becomes `45 × 12 : 60 × 9` -> `3 × 4 : 4 × 3` -> **`1 : 1`** in two seconds!",
    },
    {
      type: "pageBreak",
    },
    {
      type: "banner",
      id: "examples",
      title: "6. Step-by-Step Solved Examples",
      subtitle: "Six graded walkthroughs from simple splits to mid-year changes and 3-partner chains.",
      fullWidth: true,
    },
    {
      type: "examples",
      fullWidth: false,
      items: [
        {
          title: "Simple Partnership (Equal Time)",
          level: "Easy",
          q: "A invests Rs. 20,000 and B invests Rs. 30,000 for 1 year. Divide a total profit of Rs. 15,000 between them.",
          steps: [
            "Step 1: Equal durations cancel out -> Ratio = 20,000 : 30,000 = 2 : 3.",
            "Step 2: Sum of parts = 2 + 3 = 5. One part = 15,000 / 5 = Rs. 3,000.",
            "Step 3: A = 2 × 3,000 = Rs. 6,000; B = 3 × 3,000 = Rs. 9,000.",
          ],
          ans: "A: Rs. 6,000 | B: Rs. 9,000",
        },
        {
          title: "Compound Partnership (Unequal Time)",
          level: "Easy",
          q: "A invests Rs. 12,000 for 8 months and B invests Rs. 16,000 for 9 months. Out of a profit of Rs. 25,000, find B's share.",
          steps: [
            "Step 1: Drop 3 zeros -> A : B = (12 × 8) : (16 × 9) = 96 : 144.",
            "Step 2: Divide both by 48 -> A : B = 2 : 3 (sum = 5 parts).",
            "Step 3: B's share = (3 / 5) × 25,000 = Rs. 15,000.",
          ],
          ans: "Rs. 15,000",
        },
        {
          title: "Partner Joining Mid-Year",
          level: "Medium",
          q: "A starts a business with Rs. 40,000. After 4 months, B joins with Rs. 60,000. Find each share out of a year-end profit of Rs. 28,000.",
          steps: [
            "Step 1: A's duration = 12 months; B's duration = 12 - 4 = 8 months.",
            "Step 2: Ratio A : B = (40 × 12) : (60 × 8) = 480 : 480 = 1 : 1.",
            "Step 3: Both receive equal shares = 28,000 / 2 = Rs. 14,000 each.",
          ],
          ans: "Rs. 14,000 each",
        },
        {
          title: "Working vs Sleeping Partner",
          level: "Medium",
          q: "A (working) invests Rs. 30,000 and B (sleeping) invests Rs. 50,000 for 1 year. A receives 20% of total profit as salary; the rest is split by capital. If total profit is Rs. 40,000, find A's total earning.",
          steps: [
            "Step 1: A's salary = 20% of 40,000 = Rs. 8,000.",
            "Step 2: Remaining profit = 40,000 - 8,000 = Rs. 32,000.",
            "Step 3: Capital ratio = 3 : 5 (sum = 8) -> A's pool share = (3 / 8) × 32,000 = Rs. 12,000.",
            "Step 4: A's TOTAL earning = Salary + Pool share = 8,000 + 12,000 = Rs. 20,000.",
          ],
          ans: "Rs. 20,000",
        },
        {
          title: "Mid-Year Capital Addition & Withdrawal",
          level: "Hard",
          q: "A starts with Rs. 20,000 and adds Rs. 10,000 after 4 months. B starts with Rs. 30,000 and withdraws Rs. 10,000 after 6 months. Split a year-end profit of Rs. 62,000.",
          steps: [
            "Step 1: A (in thousands) = (20 × 4) + (30 × 8) = 80 + 240 = 320.",
            "Step 2: B (in thousands) = (30 × 6) + (20 × 6) = 180 + 120 = 300.",
            "Step 3: Ratio A : B = 320 : 300 = 16 : 15 (sum = 31 parts).",
            "Step 4: 1 part = 62,000 / 31 = Rs. 2,000 -> A = Rs. 32,000; B = Rs. 30,000.",
          ],
          ans: "A: Rs. 32,000 | B: Rs. 30,000",
        },
        {
          title: "3-Partner Ratio Normalization",
          level: "Hard",
          q: "Three partners have capitals such that A : B = 2 : 3 and B : C = 4 : 5, invested for 6, 4, and 3 months respectively. Find C's share in a profit of Rs. 94,000.",
          steps: [
            "Step 1: Normalize B to LCM(3, 4) = 12 -> A : B : C capital = 8 : 12 : 15.",
            "Step 2: Multiply by time -> (8 × 6) : (12 × 4) : (15 × 3) = 48 : 48 : 45.",
            "Step 3: Divide by 3 -> 16 : 16 : 15 (sum = 47 parts).",
            "Step 4: C's share = (15 / 47) × 94,000 = 15 × 2,000 = Rs. 30,000.",
          ],
          ans: "Rs. 30,000",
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
      subtitle: "Keep timelines aligned and catch salary-addition oversights every single time.",
      fullWidth: true,
    },
    {
      type: "callout",
      title: "7. High-Speed Shortcuts",
      items: [
        "**Strip Zeros First:** If every capital ends in 000, drop 000 immediately — ratios never change when every term is divided by the same number.",
        "**Unit Conversion Shortcut:** Convert '1.5 years' to 18 months and '1/4 year' to 3 months — whole-number months avoid fraction errors.",
        "**Reverse Ratio in One Step:** Given P1:P2:P3 = 2:3:5 and T1:T2:T3 = 4:6:10, compute 2/4 : 3/6 : 5/10 = 1 : 1 : 1 directly!",
        "**Verify Total Sum:** Always add your computed shares (A + B + C + salary + charity) to confirm they reproduce Total Profit exactly.",
      ],
    },
    {
      type: "colBreak",
    },
    {
      type: "callout",
      title: "8. Common Mistakes to Avoid",
      redBorder: true,
      items: [
        "**Using 'months elapsed' instead of 'months active':** If B joins after 4 months in a 12-month year, B's T is **8**, NOT 4!",
        "**Forgetting to add salary back:** A working partner's **total earning** = salary + pool share, NOT just the pool share.",
        "**Misreading 'adds Rs. 10,000':** The new balance becomes old + 10,000, NOT 10,000 for the remaining months.",
        "**Mixing charity % base:** Usually charity is deducted from **Total Profit** first; back-solve with × (100 / (100 - charity%)) when given one partner's final share!",
      ],
    },
    {
      type: "table",
      fullWidth: true,
      headers: ["Ratio Pattern Given", "Quick Normalization Step", "Example Output"],
      colWidths: [1.5, 2.0, 1.5],
      rows: [
        ["Chain: A:B = 2:3, B:C = 4:5", "Scale B to LCM(3, 4) = 12", "A : B : C = 8 : 12 : 15"],
        ["Equality: 2A = 3B = 4C", "Divide LCM(2, 3, 4) = 12 by each coeff", "A : B : C = 6 : 4 : 3"],
        ["Fractions: 1/2 : 1/3 : 1/4", "Multiply every term by LCM = 12", "6 : 4 : 3"],
        ["Given Profit & Time, need Capital", "Compute (P1/T1) : (P2/T2) : (P3/T3)", "2/4 : 3/6 : 5/10 = 1 : 1 : 1"],
        ["'A invests 1/4, B invests 1/3, C rest'", "Find C = 1 - 1/4 - 1/3 = 5/12", "Multiply C×T by LCM of denoms"],
      ],
    },
  ],
  practiceQuestions: [
    {
      level: "Easy",
      q: "A invests Rs. 15,000 and B invests Rs. 25,000 in a business for 1 year. Out of a profit of Rs. 8,000, what is A's share?",
      options: ["Rs. 2,500", "Rs. 3,000", "Rs. 3,200", "Rs. 5,000"],
      ans: "B",
      sol: "Equal time -> profit ratio = 15 : 25 = 3 : 5 (sum = 8). A's share = (3 / 8) × 8,000 = Rs. 3,000.",
    },
    {
      level: "Easy",
      q: "P, Q, and R invest Rs. 20,000, Rs. 30,000, and Rs. 50,000 respectively for the same period. If total profit is Rs. 30,000, find R's share.",
      options: ["Rs. 6,000", "Rs. 9,000", "Rs. 12,000", "Rs. 15,000"],
      ans: "D",
      sol: "Capital ratio = 2 : 3 : 5 (sum = 10 parts). R's share = (5 / 10) × 30,000 = Rs. 15,000.",
    },
    {
      level: "Easy",
      q: "A invests Rs. 10,000 for 6 months and B invests Rs. 15,000 for 8 months. Find the ratio of A's profit to B's profit.",
      options: ["1 : 2", "2 : 3", "3 : 4", "1 : 3"],
      ans: "A",
      sol: "Strip 3 zeros: A : B = (10 × 6) : (15 × 8) = 60 : 120 = 1 : 2.",
    },
    {
      level: "Easy",
      q: "A starts a business with Rs. 24,000. After 6 months, B joins with Rs. 36,000. Out of a year-end profit of Rs. 14,000, what is B's share?",
      options: ["Rs. 8,000", "Rs. 7,000", "Rs. 6,000", "Rs. 5,600"],
      ans: "C",
      sol: "A runs 12 months, B runs 6 months. A : B = (24 × 12) : (36 × 6) = 288 : 216 = 4 : 3 (sum = 7). B's share = (3 / 7) × 14,000 = Rs. 6,000.",
    },
    {
      level: "Easy",
      q: "A and B share profits and losses in the ratio 3 : 4. If their business incurs a loss of Rs. 21,000, how much loss does A bear?",
      options: ["Rs. 9,000", "Rs. 12,000", "Rs. 8,400", "Rs. 10,500"],
      ans: "A",
      sol: "Sum of parts = 3 + 4 = 7. A's share of loss = (3 / 7) × 21,000 = Rs. 9,000.",
    },
    {
      level: "Easy",
      q: "A invests Rs. 40,000 for 9 months and receives Rs. 18,000 as profit. If B invests Rs. 30,000 for the same duration, what is B's profit?",
      options: ["Rs. 12,000", "Rs. 14,000", "Rs. 15,000", "Rs. 13,500"],
      ans: "D",
      sol: "Same duration -> profit ratio = 40 : 30 = 4 : 3. Since 4 parts = Rs. 18,000, 1 part = Rs. 4,500. B = 3 × 4,500 = Rs. 13,500.",
    },
    {
      level: "Medium",
      q: "A starts a business with Rs. 36,000. After x months, B joins with Rs. 48,000. At the end of 12 months, both earn equal profits. Find x.",
      options: ["2 months", "3 months", "4 months", "6 months"],
      ans: "B",
      sol: "Equal profits mean equal rupee-months: 36 × 12 = 48 × (12 - x) -> 432 = 48(12 - x) -> 12 - x = 9 -> x = 3 months.",
    },
    {
      level: "Medium",
      q: "A and B invest in the ratio 5 : 6 for 8 months and T months respectively. If their profits are in the ratio 5 : 9, find T.",
      options: ["9 months", "10 months", "12 months", "15 months"],
      ans: "C",
      sol: "(5 × 8) / (6 × T) = 5 / 9 -> 40 / (6T) = 5 / 9 -> 30T = 360 -> T = 12 months.",
    },
    {
      level: "Medium",
      q: "A (working) and B (sleeping) invest Rs. 20,000 and Rs. 30,000 for 1 year. A receives 10% of total profit as salary, and the rest is split by capital. Out of Rs. 50,000 total profit, find A's total earning.",
      options: ["Rs. 23,000", "Rs. 18,000", "Rs. 20,000", "Rs. 25,000"],
      ans: "A",
      sol: "A's salary = 10% of 50,000 = Rs. 5,000. Remaining = 45,000. Capital ratio = 2 : 3 -> A's pool share = (2 / 5) × 45,000 = Rs. 18,000. A's total earning = 5,000 + 18,000 = Rs. 23,000.",
    },
    {
      level: "Medium",
      q: "A, B, and C invest for the same duration such that 2 × A's capital = 3 × B's capital = 4 × C's capital. Out of a profit of Rs. 26,000, find B's share.",
      options: ["Rs. 6,000", "Rs. 12,000", "Rs. 10,000", "Rs. 8,000"],
      ans: "D",
      sol: "LCM(2, 3, 4) = 12 -> A : B : C = (12/2) : (12/3) : (12/4) = 6 : 4 : 3 (sum = 13). B's share = (4 / 13) × 26,000 = Rs. 8,000.",
    },
    {
      level: "Medium",
      q: "A invests Rs. 10,000 at the start and withdraws Rs. 2,000 after 4 months. B invests Rs. 12,000 for the full year. Find the year-end profit ratio A : B.",
      options: ["5 : 6", "13 : 18", "11 : 15", "7 : 9"],
      ans: "B",
      sol: "A (in thousands) = (10 × 4) + (8 × 8) = 40 + 64 = 104. B = 12 × 12 = 144. Ratio = 104 : 144; divide by 8 to get 13 : 18.",
    },
    {
      level: "Medium",
      q: "A and B invest in the ratio 3 : 2 for 1 year. After 5% of the total profit goes to charity, A's share is Rs. 17,100. Find the total profit.",
      options: ["Rs. 28,500", "Rs. 29,000", "Rs. 30,000", "Rs. 32,000"],
      ans: "C",
      sol: "Distributable profit = 95% of P. A gets 3/5 of it: 0.95 × (3/5) × P = 0.57 × P = 17,100. Thus P = 17,100 / 0.57 = Rs. 30,000.",
    },
    {
      level: "Medium",
      q: "Three partners share profit in the ratio 2 : 3 : 5, having invested their capitals for 4, 6, and 10 months respectively. Find the ratio of their capitals.",
      options: ["1 : 1 : 1", "2 : 3 : 5", "1 : 2 : 3", "5 : 3 : 2"],
      ans: "A",
      sol: "C1 : C2 : C3 = (P1 / T1) : (P2 / T2) : (P3 / T3) = (2/4) : (3/6) : (5/10) = 0.5 : 0.5 : 0.5 = 1 : 1 : 1.",
    },
    {
      level: "Medium",
      q: "A invests 1/4 of total capital for 1/4 of the year, B invests 1/3 for 1/2 of the year, and C invests the rest for the full year. Out of Rs. 31,000 profit, find C's share.",
      options: ["Rs. 16,000", "Rs. 18,000", "Rs. 22,000", "Rs. 20,000"],
      ans: "D",
      sol: "C's capital fraction = 1 - 1/4 - 1/3 = 5/12. Capital × Time: A = 1/16, B = 1/6, C = 5/12. Multiply by LCM(16, 6, 12) = 48 -> 3 : 8 : 20 (sum = 31). C = (20 / 31) × 31,000 = Rs. 20,000.",
    },
    {
      level: "Hard",
      q: "A starts a business with Rs. 45,000. After 3 months B joins with Rs. 60,000. After another 3 months C joins with Rs. 75,000. Find C's share out of a year-end profit of Rs. 68,000.",
      options: ["Rs. 24,000", "Rs. 18,000", "Rs. 20,000", "Rs. 22,500"],
      ans: "C",
      sol: "Durations: A = 12 mo, B = 9 mo, C = 6 mo. (In thousands): A = 45×12 = 540, B = 60×9 = 540, C = 75×6 = 450. Divide by 90 -> 6 : 6 : 5 (sum = 17). C = (5 / 17) × 68,000 = Rs. 20,000.",
    },
    {
      level: "Hard",
      q: "A (working) and B (sleeping) invest Rs. 40,000 and Rs. 60,000 for 1 year. A takes a monthly salary of Rs. 1,500 from annual profit; the rest is split by capital. Out of Rs. 68,000 total profit, find B's share.",
      options: ["Rs. 32,000", "Rs. 30,000", "Rs. 28,500", "Rs. 33,000"],
      ans: "B",
      sol: "A's annual salary = 1,500 × 12 = Rs. 18,000. Remaining profit = 68,000 - 18,000 = Rs. 50,000. Ratio = 40 : 60 = 2 : 3 (sum = 5). B's share = (3 / 5) × 50,000 = Rs. 30,000.",
    },
    {
      level: "Hard",
      q: "A starts with Rs. 50,000 and B with Rs. 40,000. After 6 months, A withdraws 2/5 of his capital and B adds 1/4 of his capital. Out of Rs. 51,000 year-end profit, find A's share.",
      options: ["Rs. 27,000", "Rs. 25,500", "Rs. 22,500", "Rs. 24,000"],
      ans: "D",
      sol: "After 6 mo: A has 50 - 20 = 30k; B has 40 + 10 = 50k. Rupee-months (in k): A = 50×6 + 30×6 = 480; B = 40×6 + 50×6 = 540. Ratio = 480 : 540 = 8 : 9 (sum = 17). A = (8 / 17) × 51,000 = Rs. 24,000.",
    },
    {
      level: "Hard",
      q: "Three partners have capitals such that A : B = 2 : 3 and B : C = 4 : 5, invested for 9, 4, and 4 months respectively. Out of Rs. 60,000 profit, what is A's share?",
      options: ["Rs. 24,000", "Rs. 16,000", "Rs. 20,000", "Rs. 18,000"],
      ans: "A",
      sol: "Normalize B to 12 -> capitals A : B : C = 8 : 12 : 15. Multiply by time: (8×9) : (12×4) : (15×4) = 72 : 48 : 60. Divide by 12 -> 6 : 4 : 5 (sum = 15). A = (6 / 15) × 60,000 = Rs. 24,000.",
    },
    {
      level: "Hard",
      q: "A invests Rs. 20,000 and B invests Rs. 30,000. A works actively and takes p% of total profit upfront; the rest is split in capital ratio 2 : 3. If both end up with equal total earnings, find p.",
      options: ["15%", "20%", "16 2/3%", "12.5%"],
      ans: "C",
      sol: "Set Total Profit = 100. A gets p + (2/5)(100 - p); B gets (3/5)(100 - p). Equating them: p = (1/5)(100 - p) -> 5p = 100 - p -> 6p = 100 -> p = 100/6 = 16 2/3%. (Check: 50 vs 50!)",
    },
    {
      level: "Hard",
      q: "In a 1-year business, A puts Rs. 25,000 for the whole year. B puts Rs. 30,000 and raises it to Rs. 40,000 after 4 months. C puts Rs. 40,000 and withdraws Rs. 15,000 after 6 months. Find the profit ratio A : B : C.",
      options: ["3 : 4 : 4", "30 : 44 : 39", "15 : 22 : 20", "6 : 9 : 8"],
      ans: "B",
      sol: "In thousands: A = 25 × 12 = 300. B = (30 × 4) + (40 × 8) = 120 + 320 = 440. C = (40 × 6) + (25 × 6) = 240 + 150 = 390. Divide by 10 -> 30 : 44 : 39 (gcd = 1).",
    },
  ],
  revisionSummary: [
    {
      type: "table",
      fullWidth: true,
      headers: ["Rule", "Formula", "Watch Out For"],
      colWidths: [1.3, 1.8, 1.9],
      rows: [
        ["Profit / Loss Ratio", "(C1 × T1) : (C2 × T2) : (C3 × T3)", "'After m months' in a 1-yr run means T = 12 - m."],
        ["Capital from Profit", "(P1 / T1) : (P2 / T2) : (P3 / T3)", "Keep all durations in the exact same unit."],
        ["Working Partner Pay", "Salary + Pool Share (on remainder)", "Deduct salary/charity BEFORE splitting pool."],
        ["Ratio Normalization", "Match common term / multiply by LCM", "Convert 2A=3B=4C -> 6:4:3 before × T."],
      ],
    },
    {
      type: "callout",
      fullWidth: true,
      redBorder: true,
      title: "60-Second Pre-Test Checklist (Partnership)",
      items: [
        "Did you convert every partner's duration to the **same unit** (all months) and subtract join-delays from total duration?",
        "For **'adds/withdraws X after t months'**, did you use `(old ± X)` for the remaining months and confirm segment durations sum to total?",
        "In **working + sleeping** problems, did you deduct salary/charity **first** — and add salary back when asked for total earning?",
        "Did you sum your final shares (+ salary + charity) to verify they reproduce **Total Profit** exactly?",
      ],
    },
  ],
};

// ============================================================================
// EXPORTS & STRICT MATHEMATICAL VERIFICATION
// ============================================================================

export default [qa10, qa11, qa12, qa13];

export function verify() {
  // Check structural invariants & answer balance
  checkBalanced(qa10, 22);
  checkBalanced(qa11, 22);
  checkBalanced(qa12, 20);
  checkBalanced(qa13, 20);

  // ---- Verify QA_10 Worked Examples ----
  near(((2300 - (1800 + 200)) / 2000) * 100, 15);
  near(1500 * 0.8, 1200);
  near(((1200 - 1000) / 1000) * 100, 20);
  near(2000 * 0.8 * 0.85, 1360);
  near(20 + 15 - (20 * 15) / 100, 32);
  near((640 * 125) / 80, 1000);
  near(((1000 - 640) / 640) * 100, 56.25);
  near((1.1 * (1000 / 880) - 1) * 100, 25);
  near((10 * 10) / 100, 1);
  near((2 * 29700) / 0.99 - 2 * 29700, 600);

  // ---- Verify QA_10 MCQs ----
  near(((1080 - 900) / 900) * 100, 20); checkOption(qa10, 1, "20%");
  near(680 / 0.85, 800); checkOption(qa10, 2, "Rs. 800");
  near(((1250 - 1000) / 1250) * 100, 20); checkOption(qa10, 3, "20%");
  near(((20 - 16) / 16) * 100, 25); checkOption(qa10, 4, "25%");
  near(((15 - 12) / 15) * 100, 20); checkOption(qa10, 5, "20%");
  near(((500 * 1.4 * 0.9 - 500) / 500) * 100, 26); checkOption(qa10, 6, "26%");
  near((1 / 4) * 100, 25); checkOption(qa10, 7, "25%");
  near((1 - 0.9 * 0.8 * 0.75) * 100, 46); checkOption(qa10, 8, "46%");
  near(75 / 0.05, 1500); checkOption(qa10, 9, "Rs. 1,500");
  near(75 / 120, 5 / 8); checkOption(qa10, 10, "5 : 8");
  near((120 / 80 - 1) * 100, 50); checkOption(qa10, 11, "50%");
  near(((1000 - 750) / 750) * 100, 100 / 3); checkOption(qa10, 12, "33 1/3%");
  near((2 * 1980) / 0.99 - 2 * 1980, 40); checkOption(qa10, 13, "Rs. 40");
  near(1500 * 1.2 + 1500 * 0.8 - 3000, 0); checkOption(qa10, 14, "0% (no profit, no loss)");
  const cp15 = (720 + 2 * 540) / 3;
  near(cp15, 600); near(720 - cp15, 2 * (cp15 - 540)); checkOption(qa10, 15, "Rs. 600");
  near(0.75 * 20 + 0.25 * 0, 15); checkOption(qa10, 16, "15%");
  near((1.2 * 0.9 * (1000 / 900) - 1) * 100, 20); checkOption(qa10, 17, "20%");
  near((25 / 75) * 100, 100 / 3); checkOption(qa10, 18, "33 1/3%");
  near((1 - (5 / 7) * (7 / 8)) * 100, 37.5); checkOption(qa10, 19, "37.5%");
  near(960 / 0.8, 1200); checkOption(qa10, 20, "Rs. 1,200");
  near(((80 - 64) / 64) * 100, 25); checkOption(qa10, 21, "25%");
  near((100 * 10 * 1.2) / 80, 15); checkOption(qa10, 22, "Rs. 15");

  // ---- Verify QA_11 Chart & Worked Examples ----
  assert.deepEqual(
    [1, 2, 3, 4].map((y) => Math.round((10000 * 20 * y) / 100)),
    [2000, 4000, 6000, 8000]
  );
  assert.deepEqual(
    [1, 2, 3, 4].map((y) => Math.round(10000 * Math.pow(1.2, y) - 10000)),
    [2000, 4400, 7280, 10736]
  );
  near(10000 * Math.pow(1.2, 5) - 10000, 14883.2);
  near((6000 * 8 * 3) / 100, 1440);
  near(10000 * Math.pow(1.1, 2) - 10000, 2100);
  near(8000 * Math.pow(1.05, 2) - 8000, 820);
  near(144 / Math.pow(0.12, 2), 10000);
  near(25000 * Math.pow(0.1, 2) * 3.1, 775);
  near(7260 / 1.1 + 7260 / Math.pow(1.1, 2), 12600);

  // ---- Verify QA_11 MCQs ----
  near((4500 * 6 * 4) / 100, 1080); checkOption(qa11, 1, "Rs. 1,080");
  near((600 * 100) / (2000 * 5), 6); checkOption(qa11, 2, "6 years");
  near(5000 * Math.pow(1.2, 2) - 5000, 2200); checkOption(qa11, 3, "Rs. 2,200");
  near(100 / 8, 12.5); checkOption(qa11, 4, "12.5%");
  near(7300 * 0.1 * (146 / 365), 292); checkOption(qa11, 5, "Rs. 292");
  near(1000 * Math.pow(1.1, 3), 1331); checkOption(qa11, 6, "Rs. 1,331");
  near(4000 * 1.05 - 4000 - (4000 * 5 * 1) / 100, 0); checkOption(qa11, 7, "Rs. 0");
  near(16000 * Math.pow(1.05, 3) - 16000, 2522); checkOption(qa11, 8, "Rs. 2,522");
  near(16000 * Math.pow(1.05, 2) - 16000, 1640); checkOption(qa11, 9, "Rs. 1,640");
  near(128 / Math.pow(0.08, 2), 20000); checkOption(qa11, 10, "Rs. 20,000");
  near(Math.log2(8) * 5, 15); checkOption(qa11, 11, "15 years");
  near(4 * (16 / 2), 32); checkOption(qa11, 12, "32 years");
  near((Math.pow(1.06, 2) - 1) * 100, 12.36); checkOption(qa11, 13, "12.36%");
  near((20 / 200) * 100, 10); checkOption(qa11, 14, "10%");
  near(((5324 - 4840) / 4840) * 100, 10); checkOption(qa11, 15, "10%");
  near(10000 * Math.pow(1.1, 2) * 1.05 - 10000, 2705); checkOption(qa11, 16, "Rs. 2,705");
  near(465 / (Math.pow(0.1, 2) * 3.1), 15000); checkOption(qa11, 17, "Rs. 15,000");
  near(10000 * Math.pow(1.1, 2) - 10000 * 1.2, 100); checkOption(qa11, 18, "Rs. 100");
  near(1452 / 1.1 + 1452 / Math.pow(1.1, 2), 2520); checkOption(qa11, 19, "Rs. 1,452");
  near(500 * (1.3 + 1.2 + 1.1 + 1.0), 2300); checkOption(qa11, 20, "Rs. 500");
  near(5720 - 3 * ((6240 - 5720) / 2), 4940); checkOption(qa11, 21, "Rs. 4,940");
  near((Math.pow(1.1, 4) - 1) * 100, 46.41); checkOption(qa11, 22, "46.41%");

  // ---- Verify QA_12 Worked Examples ----
  near((60 - 48) / (48 - 40), 3 / 2);
  near(32 / 0.5 - 40, 24);
  near((3 / 5 + 7 / 10) / 2, 13 / 20);
  near(75 / 1.25, 60); near((80 - 60) / (60 - 50), 2);
  near(50 * Math.pow(0.9, 3), 36.45);
  near(40 * 0.9 * 0.8, 28.8); near(28.8 / (40 - 28.8), 18 / 7);

  // ---- Verify QA_12 MCQs ----
  near((36 - 30) / (30 - 24), 1); checkOption(qa12, 1, "1 : 1");
  near((50 - 41) / (41 - 35), 3 / 2); checkOption(qa12, 2, "3 : 2");
  near(((30 * 0.2 + 20 * 0.45) / 50) * 100, 30); checkOption(qa12, 3, "30%");
  near(20 * ((60 - 48) / 48), 5); checkOption(qa12, 4, "5 L");
  near((3 / 4) * 40, 30); checkOption(qa12, 5, "30 L");
  near(25 / 100, 1 / 4); checkOption(qa12, 6, "1 : 4");
  const m7 = 264 / 1.1; near((300 - m7) / (m7 - 200), 3 / 2); checkOption(qa12, 7, "3 : 2");
  near((0.5 - 0.4) / (0.625 - 0.5), 4 / 5); checkOption(qa12, 8, "4 : 5");
  near(40 * 2 - 20, 60); checkOption(qa12, 9, "60 L");
  near((82 - 76) / (76 - 72), 3 / 2); checkOption(qa12, 10, "3 : 2");
  near(4 * 60, 240); near(4 * 40 + 4 * 60, 400); checkOption(qa12, 11, "240 km");
  near(80 * Math.pow(0.9, 2), 64.8); checkOption(qa12, 12, "64.8 L");
  near((20 * 30 + 30 * 40) / 50, 36); checkOption(qa12, 13, "Rs. 36/kg");
  near(20 / 0.2 - 50, 50); checkOption(qa12, 14, "50 L");
  near(64 * Math.pow(3 / 4, 3), 27); checkOption(qa12, 15, "27 L");
  near(40 * Math.pow(1 - 8 / 40, 2), 25.6); checkOption(qa12, 16, "8 L");
  near((0.5 - 0.25) / (0.8 - 0.5), 5 / 6); checkOption(qa12, 17, "5 : 6");
  near((30 - 6) / (20 - 4 + 10), 12 / 13); checkOption(qa12, 18, "12 : 13");
  near((2 * 20 + 3 * 30 + 5 * 50) / 10, 38); checkOption(qa12, 19, "Rs. 38/L");
  near(60 * (54 / 60) * (48 / 60) * (45 / 60), 32.4); checkOption(qa12, 20, "32.4 L");

  // ---- Verify QA_13 Worked Examples ----
  near((2 / 5) * 15000, 6000);
  near(((16 * 9) / (12 * 8 + 16 * 9)) * 25000, 15000);
  near(40 * 12, 60 * 8);
  near(8000 + (3 / 8) * 32000, 20000);
  near(((20 * 4 + 30 * 8) / (20 * 4 + 30 * 8 + 30 * 6 + 20 * 6)) * 62000, 32000);
  near((45 / (48 + 48 + 45)) * 94000, 30000);

  // ---- Verify QA_13 MCQs ----
  near((15 / 40) * 8000, 3000); checkOption(qa13, 1, "Rs. 3,000");
  near((50 / 100) * 30000, 15000); checkOption(qa13, 2, "Rs. 15,000");
  near((10 * 6) / (15 * 8), 1 / 2); checkOption(qa13, 3, "1 : 2");
  near(((36 * 6) / (24 * 12 + 36 * 6)) * 14000, 6000); checkOption(qa13, 4, "Rs. 6,000");
  near((3 / 7) * 21000, 9000); checkOption(qa13, 5, "Rs. 9,000");
  near((30 / 40) * 18000, 13500); checkOption(qa13, 6, "Rs. 13,500");
  near(36 * 12, 48 * (12 - 3)); checkOption(qa13, 7, "3 months");
  near((5 * 8) / (6 * 12), 5 / 9); checkOption(qa13, 8, "12 months");
  near(5000 + (2 / 5) * 45000, 23000); checkOption(qa13, 9, "Rs. 23,000");
  near((4 / 13) * 26000, 8000); checkOption(qa13, 10, "Rs. 8,000");
  near((10 * 4 + 8 * 8) / (12 * 12), 13 / 18); checkOption(qa13, 11, "13 : 18");
  near(0.95 * (3 / 5) * 30000, 17100); checkOption(qa13, 12, "Rs. 30,000");
  assert.deepEqual([2 / 4, 3 / 6, 5 / 10], [0.5, 0.5, 0.5]); checkOption(qa13, 13, "1 : 1 : 1");
  const wA = (1 / 4) * (1 / 4), wB = (1 / 3) * (1 / 2), wC = (5 / 12) * 1;
  near((wC / (wA + wB + wC)) * 31000, 20000); checkOption(qa13, 14, "Rs. 20,000");
  near(((75 * 6) / (45 * 12 + 60 * 9 + 75 * 6)) * 68000, 20000); checkOption(qa13, 15, "Rs. 20,000");
  near((3 / 5) * (68000 - 1500 * 12), 30000); checkOption(qa13, 16, "Rs. 30,000");
  near(((50 * 6 + 30 * 6) / (50 * 6 + 30 * 6 + 40 * 6 + 50 * 6)) * 51000, 24000); checkOption(qa13, 17, "Rs. 24,000");
  near(((8 * 9) / (8 * 9 + 12 * 4 + 15 * 4)) * 60000, 24000); checkOption(qa13, 18, "Rs. 24,000");
  const p19 = 100 / 6;
  near(p19 + 0.4 * (100 - p19), 0.6 * (100 - p19)); checkOption(qa13, 19, "16 2/3%");
  assert.deepEqual(
    [25 * 12, 30 * 4 + 40 * 8, 40 * 6 + 25 * 6].map((v) => v / 10),
    [30, 44, 39]
  );
  checkOption(qa13, 20, "30 : 44 : 39");
}
