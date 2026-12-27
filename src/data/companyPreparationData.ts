export interface CompanyPreparationItem {
  id: string;
  title: string;
  pdfFile?: string;
  description?: string;
  group?: string;
  isFree?: boolean;
}

export interface CompanySection {
  id: string;
  companyName: string;
  order: number;
  logo?: string;
  description?: string;
  items: CompanyPreparationItem[];
}

export const COMPANY_PREPARATION_SECTIONS: CompanySection[] = [
  {
    id: "infosys",
    companyName: "Infosys",
    order: 1,
    logo: "/images/companies/infosys.svg",
    description: "Infosys campus and off-campus recruitment rounds.",
    items: [
      {
        id: "infosys-sp-dse-assessment-1",
        title: "SP/DSE Assessment 1",
        description: "Specialist Programmer and Digital Specialist Engineer assessment patterns and coding tracks.",
        pdfFile: "Infosys_SP_DSE_Assessment.pdf",
      },
      {
        id: "infosys-sp-dse-assessment-2",
        title: "SP/DSE Assessment 2",
        description: "Coding assessment questions on subarray differences, subset score maximization, and subsequence DP.",
        pdfFile: "Infosys_SP_DSE_Assessment_2.pdf",
      },
      {
        id: "infosys-sp-dse-assessment-3",
        title: "SP/DSE Assessment 3",
        description: "Coding assessment questions on range LCM divisors, tree string matching, sequence profits, and binary path matching.",
        pdfFile: "Infosys_SP_DSE_Assessment_3.pdf",
      },
      {
        id: "infosys-sp-dse-assessment-4",
        title: "SP/DSE Assessment 4",
        description: "Coding assessment questions on chair stacking, advertising slot optimization, songbird duet DP, and lily pad frog games.",
        pdfFile: "Infosys_SP_DSE_Assessment_4.pdf",
      },
      {
        id: "infosys-sp-dse-assessment-5",
        title: "SP/DSE Assessment 5",
        description: "Coding assessment questions on nurse shift rotation, strip cutting budget, maximum free coffees, and monomino grid tiling.",
        pdfFile: "Infosys_SP_DSE_Assessment_5.pdf",
      },
      {
        id: "infosys-sp-dse-assessment-6",
        title: "SP/DSE Assessment 6",
        description: "Coding assessment questions on hanging clothes on a rope, hallway tiling, hedge trimming, and minimum cost snowplow path.",
        pdfFile: "Infosys_SP_DSE_Assessment_6.pdf",
      },
      {
        id: "infosys-sp-dse-assessment-7",
        title: "SP/DSE Assessment 7",
        description: "Coding assessment questions on pastry buying rush, reactor strain stabilization, cake packing, and song partitioning.",
        pdfFile: "Infosys_SP_DSE_Assessment_7.pdf",
        isFree: true,
      },
      {
        id: "infosys-sp-dse-assessment-8",
        title: "SP/DSE Assessment 8",
        description: "Coding assessment questions on serving coffee in a circular queue, student wait time, freelancer rest days, and secure locker codes.",
        pdfFile: "Infosys_SP_DSE_Assessment_8.pdf",
      },
      {
        id: "infosys-sp-dse-assessment-9",
        title: "SP/DSE Assessment 9",
        description:
          "Memory-based reconstructed coding questions (6 Dec 2026) on photo scores, tournament credits, video keyframes, and bead string splitting.",
        pdfFile: "Infosys_SP_DSE_Assessment_9.pdf",
      },
      {
        id: "infosys-sp-dse-assessment-10",
        title: "SP/DSE Assessment 10",
        description:
          "Memory-based reconstructed coding questions (6 Dec 2026, adapted difficulties) on street painting, lamp spacing, train pass savings, and canoe weight balancing.",
        pdfFile: "Infosys_SP_DSE_Assessment_10.pdf",
      },
      {
        id: "infosys-sp-dse-assessment-11",
        title: "SP/DSE Assessment 11",
        description:
          "Memory-based reconstructed coding questions (6 Dec 2026, adapted difficulties) on choir arrangement, resonance crystals, market change, and house colourings.",
        pdfFile: "Infosys_SP_DSE_Assessment_11.pdf",
      },
      {
        id: "infosys-sp-dse-assessment-12",
        title: "SP/DSE Assessment 12",
        description:
          "Memory-based reconstructed practice questions (adapted difficulties) on task rounds, water transfer, variable-width tiling, and grid path with one slip.",
        pdfFile: "Infosys_SP_DSE_Assessment_12.pdf",
      },
      {
        id: "infosys-sp-dse-assessment-13",
        title: "SP/DSE Assessment 13",
        description:
          "Reconstructed L3-inspired practice questions (adapted difficulties) on prime-factor subarrays, gate scheduling, coordinate scoring, and tree path XOR.",
        pdfFile: "Infosys_SP_DSE_Assessment_13.pdf",
      },
      {
        id: "infosys-sp-dse-interview-1",
        title: "SP/DSE Interview Experience 1",
        description: "Live coding, DSA, SQL, Project, OOP, and System Design questions from Infosys SP/DSE interview.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_1.pdf",
      },
      {
        id: "infosys-sp-dse-interview-2",
        title: "SP/DSE Interview Experience 2",
        description: "DSA, DBMS & SQL, Project ML, and AI & Machine Learning questions from Infosys SP/DSE interview.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_2.pdf",
      },
      {
        id: "infosys-sp-dse-interview-3",
        title: "SP/DSE Interview Experience 3",
        description: "Wingspan live coding, DSA, DBMS & SQL, and JavaScript & React questions from Infosys SP/DSE interview.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_3.pdf",
      },
      {
        id: "infosys-sp-dse-interview-4",
        title: "SP/DSE Interview Experience 4",
        description: "Wingspan live coding, DSA, React & REST theory, and SQL salary queries from Infosys SP/DSE interview.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_4.pdf",
      },
      {
        id: "infosys-sp-dse-interview-5",
        title: "SP/DSE Interview Experience 5",
        description: "Wingspan live coding, DSA, SQL analytics, Cloud, AI, and JavaScript concurrency from Infosys SP/DSE interview.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_5.pdf",
      },
      {
        id: "infosys-sp-dse-interview-6",
        title: "SP/DSE Interview Experience 6",
        description: "DSA round, SQL analytics, Core Java, DBMS, Computer Fundamentals, Generative AI, and Project Discussion.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_6.pdf",
        isFree: true,
      },
      {
        id: "infosys-sp-dse-interview-7",
        title: "SP/DSE Interview Experience 7",
        description:
          "3 Dec 2026: Wingspan coding (Maximum Tasks with Mandatory Cooldown), DBMS/SQL, OS, Computer Networks, and Project Discussion.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_7.pdf",
      },
      {
        id: "infosys-sp-dse-interview-8",
        title: "SP/DSE Interview Experience 8",
        description:
          "11 Dec 2026 (Noida): Wingspan coding round and technical questions on OOPs, APIs/REST, SQL GROUP BY, OS, and Browser Networking.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_8.pdf",
      },
      {
        id: "infosys-sp-dse-interview-9",
        title: "SP/DSE Interview Experience 9",
        description:
          "11 Dec 2026 (Delhi): Wingspan coding round (17 mins) and questions on System Design, AI/GenAI, React Hooks, JS closures, and SQL Window Functions.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_9.pdf",
      },
      {
        id: "infosys-sp-dse-interview-10",
        title: "SP/DSE Interview Experience 10",
        description:
          "3 Dec 2026 (Hyderabad): Wingspan coding round and questions on DBMS/BCNF, DELETE vs TRUNCATE, FastAPI/REST, HTTP POST vs PUT, React, and C++ output tracing.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_10.pdf",
      },
      {
        id: "infosys-sp-dse-interview-11",
        title: "SP/DSE Interview Experience 11",
        description:
          "10 Dec 2026: Wingspan coding (Tyres and Ledgers, Task Completion with Cooling Period) and Java, Python, OOPs, DSA, DBMS, SQL, GenAI, and ML questions.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_11.pdf",
      },
      {
        id: "infosys-sp-dse-interview-12",
        title: "SP/DSE Interview Experience 12",
        description:
          "3 Dec 2026: Stock Buy and Sell with Parity Constraints, linked list, internship, OTP rate limiting, JWT, bcrypt, CAP theorem, Docker, and AI questions.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_12.pdf",
      },
      {
        id: "infosys-sp-dse-interview-13",
        title: "SP/DSE Interview Experience 13",
        description:
          "4 Dec 2026 (Hyderabad): Lemonade Change with VIP Customers and linked list, BST, anagram, HashMap, SQL, DBMS, OOPs, and AI questions.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_13.pdf",
      },
      {
        id: "infosys-sp-dse-interview-14",
        title: "SP/DSE Interview Experience 14",
        description:
          "Reported 6 Dec 2026: Wingspan coding round and rapid-fire System Design, project architecture, Graphs, MST, Heaps, Hashing, Trees, SQL, and OS questions.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_14.pdf",
      },
      {
        id: "infosys-sp-dse-interview-15",
        title: "SP/DSE Interview Experience 15",
        description:
          "Reported 9 Dec 2026: Wingspan coding, pen-and-paper LC 1312 (Palindrome Insertions), and SQL, DBMS, OS, DSA, Networks & System Design questions.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_15.pdf",
      },
      {
        id: "infosys-sp-dse-interview-16",
        title: "SP/DSE Interview Experience 16",
        description:
          "2 Dec 2026 (Hyderabad): Wingspan Sorting & Two Pointers, Odd-Even Logic, Graph Shortest Path, AVL Trees, SQL GROUP BY/ORDER BY, CN & Servlets.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_16.pdf",
      },
      {
        id: "infosys-sp-dse-interview-17",
        title: "SP/DSE Interview Experience 17",
        description:
          "2 Dec 2026 (Reported 8 Dec): Live coding round, SQL 9th highest salary with duplicates, BST vs. Balanced Tree, Python == vs. is, React, npm & Git.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_17.pdf",
      },
      {
        id: "infosys-sp-dse-interview-18",
        title: "SP/DSE Interview Experience 18",
        description:
          "Reported 7 Oct 2026: Pair Sum, Zero Sum Pair, Coin Change (Min Coins), DBMS, OS, CN, OOP, REST API, SAP Fiori, AWS vs. Azure, Node-cron & AI/ML.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_18.pdf",
      },
      {
        id: "infosys-sp-dse-interview-19",
        title: "SP/DSE Interview Experience 19",
        description:
          "4 Dec 2026: Off-campus SP shortlist with Wingspan coding (Maximum Processes with Mandatory Cooldown), projects, and core CS fundamentals.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_19.pdf",
      },
      {
        id: "infosys-sp-dse-interview-20",
        title: "SP/DSE Interview Experience 20",
        description:
          "Published 4 Dec 2026 (Secondary Report): Wingspan live coding (In-Place Matrix Transpose), SQL Joins, QuickSort, BST, DP, System Design, AI/RAG & projects.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_20.pdf",
      },
      {
        id: "infosys-sp-dse-interview-21",
        title: "SP/DSE Interview Experience 21",
        description:
          "Nov 2026 (Anonymized Report): 25-min live medium-hard coding round plus AWS resume discussion, Operating Systems, and DevOps questions.",
        pdfFile: "Infosys_SP_DSE_Interview_Experience_21.pdf",
      },
    ],
  },
  {
    id: "tcs-nqt-2027",
    companyName: "TCS NQT - 2027",
    order: 2,
    logo: "/images/companies/tcs.svg",
    description: "Topic-wise coding preparation across 13 topics and 144 Java problems.",
    items: [
      {
        id: "tcs-nqt-01-number-logic-and-prime-numbers",
        title: "Number Logic and Prime Numbers",
        description: "18 Java coding problems covering number logic, GCD/LCM, primes, and binary exponentiation.",
        pdfFile: "TCS_NQT_01_Number_Logic_and_Prime_Numbers.pdf",
        isFree: true,
      },
      {
        id: "tcs-nqt-02-number-representation-and-bit-manipulation",
        title: "Number Representation and Bit Manipulation",
        description: "6 Java coding problems covering binary conversions, bit operations, and subarray bitwise ORs.",
        pdfFile: "TCS_NQT_02_Number_Representation_and_Bit_Manipulation.pdf",
      },
      {
        id: "tcs-nqt-03-arrays-and-rearrangement",
        title: "Arrays and Rearrangement",
        description: "16 Java coding problems covering array rotations, sorting 0s/1s/2s, leaders, and 3 Sum.",
        pdfFile: "TCS_NQT_03_Arrays_and_Rearrangement.pdf",
      },
      {
        id: "tcs-nqt-04-frequency-counting-and-hashing",
        title: "Frequency Counting and Hashing",
        description: "10 Java coding problems covering hashing, symmetric pairs, Two Sum, and consecutive sequences.",
        pdfFile: "TCS_NQT_04_Frequency_Counting_and_Hashing.pdf",
      },
      {
        id: "tcs-nqt-05-strings-and-text-processing",
        title: "Strings and Text processing",
        description: "21 Java coding problems covering anagrams, KMP matching, palindromes, compression, and parsing.",
        pdfFile: "TCS_NQT_05_Strings_and_Text_processing.pdf",
      },
      {
        id: "tcs-nqt-06-sorting-and-binary-search",
        title: "Sorting and Binary search",
        description: "13 Java coding problems covering custom sorting, binary search on answers, and inversions.",
        pdfFile: "TCS_NQT_06_Sorting_and_Binary_search.pdf",
      },
      {
        id: "tcs-nqt-07-prefix-sums-and-sliding-windows",
        title: "Prefix sums and Sliding Windows",
        description: "18 Java coding problems covering Kadane's algorithm, subarray sums/XOR, and sliding windows.",
        pdfFile: "TCS_NQT_07_Prefix_sums_and_Sliding_Windows.pdf",
      },
      {
        id: "tcs-nqt-08-matrices",
        title: "Matrices",
        description: "7 Java coding problems covering spiral traversal, rotation, matrix zeroing, and 2D search.",
        pdfFile: "TCS_NQT_08_Matrices.pdf",
      },
      {
        id: "tcs-nqt-09-scenario-based-implementation",
        title: "Scenario-based Implementation",
        description: "3 Java coding problems covering late fee rules, string shifts, and number word extraction.",
        pdfFile: "TCS_NQT_09_Scenario_based_Implementation.pdf",
      },
      {
        id: "tcs-nqt-10-parentheses-and-monotonic-stacks",
        title: "Parentheses and Monotonic Stacks",
        description: "5 Java coding problems covering valid parentheses, next greater element, and removing K digits.",
        pdfFile: "TCS_NQT_10_Parentheses_and_Monotonic_Stacks.pdf",
      },
      {
        id: "tcs-nqt-11-greedy-selection-intervals-and-heaps",
        title: "Greedy selection, Intervals and Heaps",
        description: "5 Java coding problems covering meetings, overlapping intervals, railway platforms, and heaps.",
        pdfFile: "TCS_NQT_11_Greedy_selection_Intervals_and_Heaps.pdf",
      },
      {
        id: "tcs-nqt-12-dynamic-programming-and-backtracking",
        title: "Dynamic programming and Backtracking",
        description: "17 Java coding problems covering knapsack, coin change, LIS/LCS, combinations, and Rat in a Maze.",
        pdfFile: "TCS_NQT_12_Dynamic_programming_and_Backtracking.pdf",
      },
      {
        id: "tcs-nqt-13-graph-and-grid-traversal",
        title: "Graph and Grid traversal",
        description: "5 Java coding problems covering connected components, islands, BFS shortest path, and DAG.",
        pdfFile: "TCS_NQT_13_Graph_and_Grid_traversal.pdf",
      },
      // Section: Quantitative Aptitude Questions (25 Topics)
      {
        id: "tcs-nqt-quant-01-speed-time-and-distance",
        title: "Speed, Time and Distance",
        pdfFile: "TCS_NQT_Quant_01_Speed_Time_and_Distance.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-02-number-system",
        title: "Number System",
        pdfFile: "TCS_NQT_Quant_02_Number_System.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-03-hcf-and-lcm",
        title: "HCF and LCM",
        pdfFile: "TCS_NQT_Quant_03_HCF_and_LCM.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-04-time-and-work",
        title: "Time and Work",
        pdfFile: "TCS_NQT_Quant_04_Time_and_Work.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-05-pipes-and-cisterns",
        title: "Pipes and Cisterns",
        pdfFile: "TCS_NQT_Quant_05_Pipes_and_Cisterns.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-06-trains-boats-and-streams",
        title: "Trains, Boats and Streams",
        pdfFile: "TCS_NQT_Quant_06_Trains_Boats_and_Streams.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-07-permutations-and-combinations",
        title: "Permutations and Combinations",
        pdfFile: "TCS_NQT_Quant_07_Permutations_and_Combinations.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-08-probability",
        title: "Probability",
        pdfFile: "TCS_NQT_Quant_08_Probability.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-09-geometry",
        title: "Geometry",
        pdfFile: "TCS_NQT_Quant_09_Geometry.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-10-mixtures-and-alligation",
        title: "Mixtures and Alligation",
        pdfFile: "TCS_NQT_Quant_10_Mixtures_and_Alligation.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-11-algebra",
        title: "Algebra",
        pdfFile: "TCS_NQT_Quant_11_Algebra.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-12-trigonometry-heights-and-distances",
        title: "Trigonometry, Heights and Distances",
        pdfFile: "TCS_NQT_Quant_12_Trigonometry_Heights_and_Distances.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-13-progressions",
        title: "Progressions",
        pdfFile: "TCS_NQT_Quant_13_Progressions.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-14-ages",
        title: "Ages",
        pdfFile: "TCS_NQT_Quant_14_Ages.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-15-profit-and-loss",
        title: "Profit and Loss",
        pdfFile: "TCS_NQT_Quant_15_Profit_and_Loss.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-16-simplification",
        title: "Simplification",
        pdfFile: "TCS_NQT_Quant_16_Simplification.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-17-simple-interest",
        title: "Simple Interest",
        pdfFile: "TCS_NQT_Quant_17_Simple_Interest.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-18-compound-interest",
        title: "Compound Interest",
        pdfFile: "TCS_NQT_Quant_18_Compound_Interest.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-19-averages",
        title: "Averages",
        pdfFile: "TCS_NQT_Quant_19_Averages.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-20-ratio-and-proportion",
        title: "Ratio and Proportion",
        pdfFile: "TCS_NQT_Quant_20_Ratio_and_Proportion.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-21-mensuration",
        title: "Mensuration",
        pdfFile: "TCS_NQT_Quant_21_Mensuration.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-22-partnership",
        title: "Partnership",
        pdfFile: "TCS_NQT_Quant_22_Partnership.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-23-logarithms",
        title: "Logarithms",
        pdfFile: "TCS_NQT_Quant_23_Logarithms.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-24-percentages",
        title: "Percentages",
        pdfFile: "TCS_NQT_Quant_24_Percentages.pdf",
        group: "Quantitative Aptitude Questions",
      },
      {
        id: "tcs-nqt-quant-25-statistics",
        title: "Statistics",
        pdfFile: "TCS_NQT_Quant_25_Statistics.pdf",
        group: "Quantitative Aptitude Questions",
      },
      // Section: Logical Reasoning Questions (14 Topics)
      {
        id: "tcs-nqt-logical-01-clocks",
        title: "Clocks",
        pdfFile: "TCS_NQT_Logical_01_Clocks.pdf",
        group: "Logical Reasoning Questions",
      },
      {
        id: "tcs-nqt-logical-02-calendar",
        title: "Calendar",
        pdfFile: "TCS_NQT_Logical_02_Calendar.pdf",
        group: "Logical Reasoning Questions",
      },
      {
        id: "tcs-nqt-logical-03-blood-relations",
        title: "Blood Relations",
        pdfFile: "TCS_NQT_Logical_03_Blood_Relations.pdf",
        group: "Logical Reasoning Questions",
      },
      {
        id: "tcs-nqt-logical-04-analogy",
        title: "Analogy",
        pdfFile: "TCS_NQT_Logical_04_Analogy.pdf",
        group: "Logical Reasoning Questions",
      },
      {
        id: "tcs-nqt-logical-05-coding-and-decoding",
        title: "Coding and Decoding",
        pdfFile: "TCS_NQT_Logical_05_Coding_and_Decoding.pdf",
        group: "Logical Reasoning Questions",
      },
      {
        id: "tcs-nqt-logical-06-puzzles",
        title: "Puzzles",
        pdfFile: "TCS_NQT_Logical_06_Puzzles.pdf",
        group: "Logical Reasoning Questions",
      },
      {
        id: "tcs-nqt-logical-07-dice",
        title: "Dice",
        pdfFile: "TCS_NQT_Logical_07_Dice.pdf",
        group: "Logical Reasoning Questions",
      },
      {
        id: "tcs-nqt-logical-08-alphanumeric-series",
        title: "Alphanumeric Series",
        pdfFile: "TCS_NQT_Logical_08_Alphanumeric_Series.pdf",
        group: "Logical Reasoning Questions",
      },
      {
        id: "tcs-nqt-logical-09-syllogism",
        title: "Syllogism",
        pdfFile: "TCS_NQT_Logical_09_Syllogism.pdf",
        group: "Logical Reasoning Questions",
      },
      {
        id: "tcs-nqt-logical-10-data-sufficiency",
        title: "Data Sufficiency",
        pdfFile: "TCS_NQT_Logical_10_Data_Sufficiency.pdf",
        group: "Logical Reasoning Questions",
      },
      {
        id: "tcs-nqt-logical-11-assumptions-conclusions-and-courses-of-action",
        title: "Assumptions, Conclusions and Courses of Action",
        pdfFile: "TCS_NQT_Logical_11_Assumptions_Conclusions_and_Courses_of_Action.pdf",
        group: "Logical Reasoning Questions",
      },
      {
        id: "tcs-nqt-logical-12-cubes-and-cuboids",
        title: "Cubes and Cuboids",
        pdfFile: "TCS_NQT_Logical_12_Cubes_and_Cuboids.pdf",
        group: "Logical Reasoning Questions",
      },
      {
        id: "tcs-nqt-logical-13-direction-sense",
        title: "Direction Sense",
        pdfFile: "TCS_NQT_Logical_13_Direction_Sense.pdf",
        group: "Logical Reasoning Questions",
      },
      {
        id: "tcs-nqt-logical-14-seating-arrangement",
        title: "Seating Arrangement",
        pdfFile: "TCS_NQT_Logical_14_Seating_Arrangement.pdf",
        group: "Logical Reasoning Questions",
      },
      // Section: Verbal Ability and English Practice (8 Topics)
      {
        id: "tcs-nqt-verbal-01-word-order",
        title: "Word Order",
        pdfFile: "TCS_NQT_Verbal_01_Word_Order.pdf",
        group: "Verbal Ability and English Practice",
      },
      {
        id: "tcs-nqt-verbal-02-sentence-ordering",
        title: "Sentence Ordering",
        pdfFile: "TCS_NQT_Verbal_02_Sentence_Ordering.pdf",
        group: "Verbal Ability and English Practice",
      },
      {
        id: "tcs-nqt-verbal-03-spotting-errors",
        title: "Spotting Errors",
        pdfFile: "TCS_NQT_Verbal_03_Spotting_Errors.pdf",
        group: "Verbal Ability and English Practice",
      },
      {
        id: "tcs-nqt-verbal-04-one-word-substitution",
        title: "One-Word Substitution",
        pdfFile: "TCS_NQT_Verbal_04_One_Word_Substitution.pdf",
        group: "Verbal Ability and English Practice",
      },
      {
        id: "tcs-nqt-verbal-05-sentence-correction",
        title: "Sentence Correction",
        pdfFile: "TCS_NQT_Verbal_05_Sentence_Correction.pdf",
        group: "Verbal Ability and English Practice",
      },
      {
        id: "tcs-nqt-verbal-06-synonyms-and-antonyms",
        title: "Synonyms and Antonyms",
        pdfFile: "TCS_NQT_Verbal_06_Synonyms_and_Antonyms.pdf",
        group: "Verbal Ability and English Practice",
      },
      {
        id: "tcs-nqt-verbal-07-fill-in-the-blanks",
        title: "Fill in the Blanks",
        pdfFile: "TCS_NQT_Verbal_07_Fill_in_the_Blanks.pdf",
        group: "Verbal Ability and English Practice",
      },
      {
        id: "tcs-nqt-verbal-08-idioms-and-phrases",
        title: "Idioms and Phrases",
        pdfFile: "TCS_NQT_Verbal_08_Idioms_and_Phrases.pdf",
        group: "Verbal Ability and English Practice",
      },
      {
        id: "tcs-nqt-interview-1-ninja",
        title: "TCS Ninja Interview Experience",
        pdfFile: "TCS_NQT_Interview_Experience_1_Ninja.pdf",
        group: "Interview Experiences",
      },
      {
        id: "tcs-nqt-interview-2-digital",
        title: "TCS Digital Interview Experience",
        pdfFile: "TCS_NQT_Interview_Experience_2_Digital.pdf",
        group: "Interview Experiences",
      },
      {
        id: "tcs-nqt-interview-3-prime",
        title: "TCS Prime Interview Experience",
        pdfFile: "TCS_NQT_Interview_Experience_3_Prime.pdf",
        group: "Interview Experiences",
      },
    ],
  },
  {
    id: "ibm",
    companyName: "IBM",
    order: 3,
    logo: "/images/companies/ibm.svg",
    description: "IBM campus recruitment assessments and interview experiences.",
    items: [
      {
        id: "ibm-ase-experience-1",
        title: "Associate System Engineer Experience 1",
        description:
          "Online & on-campus coding rounds, AI writing and verbal assessments, and Technical/HR interview for IBM Associate System Engineer (2027 Campus Drive).",
        pdfFile: "IBM_Associate_System_Engineer_Experience_1.pdf",
        group: "Interview Experiences",
        isFree: true,
      },
      {
        id: "ibm-ase-experience-2",
        title: "Associate System Engineer Experience 2",
        description:
          "IBM Consulting 2027 campus drive (Nov 2026) across HackerRank coding/debugging, Knockri behavioural, SHL communication, Technical Interview, and LOI outcome.",
        pdfFile: "IBM_Associate_System_Engineer_Experience_2.pdf",
        group: "Interview Experiences",
      },
    ],
  },
  {
    id: "juspay",
    companyName: "Juspay",
    order: 4,
    logo: "/images/companies/juspay.svg",
    description: "Juspay SRE and SDE/SDE Intern interview experiences, hiring processes, and questions-only prep packs.",
    items: [
      // Section 1: SRE Interview Experiences (4 existing PDFs — untouched)
      {
        id: "juspay-sre-experience-1",
        title: "Juspay SRE Interview Experience 1 – On-Campus Hiring (August 2025)",
        description:
          "Indexed JoinTaro on-campus SRE report (Bengaluru, Aug 2025, No Offer / Positive) with OSI case study and distinct Linux, OS, networking, and coding practice questions.",
        pdfFile: "Juspay_SRE_Interview_Experience_1.pdf",
        group: "SRE Interview Experiences",
      },
      {
        id: "juspay-sre-experience-2",
        title: "Juspay SRE Interview Experience 2 – Experienced Hiring (October 2026)",
        description:
          "Indexed 2 YOE SRE/DevOps hiring context (4 rounds, 15 LPA offer) plus distinct hybrid-cloud Kubernetes, Docker, IDP/SDLC, DBMS, system design, and incident practice questions.",
        pdfFile: "Juspay_SRE_Interview_Experience_2.pdf",
        group: "SRE Interview Experiences",
      },
      {
        id: "juspay-sre-experience-3",
        title: "Juspay SRE Experience 3 – Campus Hiring Process (2025–26)",
        description:
          "Reported campus recruitment timeline and filtering funnel (not a verified firsthand transcript) with observability, SRE/SLOs, storage, cloud, and MCQ practice questions.",
        pdfFile: "Juspay_SRE_Experience_3.pdf",
        group: "SRE Interview Experiences",
      },
      {
        id: "juspay-sre-experience-4",
        title: "Juspay SRE Experience 4 – Hackathon and Interview Process (2026)",
        description:
          "Secondhand account of Juspay's two-part hackathon & interview flow (not a verified firsthand transcript) with concurrency, tree-lock follow-ups, debugging, DR, and security questions.",
        pdfFile: "Juspay_SRE_Experience_4.pdf",
        group: "SRE Interview Experiences",
      },
      // Section 2: SDE / SDE Intern Interview Experiences (8 new PDFs)
      {
        id: "juspay-sde-experience-1",
        title: "Juspay SDE Interview Experience 1 – SDE Intern, On-Campus (March 2026)",
        description:
          "16 MCQs (OS/CN/Math/Physics), 3-question no-backtrack OA (Sliding Window, Fenwick Tree), Tree of Space Part A, Open the Lock BFS, and full-day granular path locking Part B.",
        pdfFile: "Juspay_SDE_Interview_Experience_1.pdf",
        group: "SDE / SDE Intern Interview Experiences",
      },
      {
        id: "juspay-sde-experience-2",
        title: "Juspay SDE Interview Experience 2 – SDE Intern, Off-Campus (February 2026)",
        description:
          "Full verified GFG report: cold-mail screening, 16 MCQs, 1.5h OA, Tree of Space, Basic Calculator (LC 224), OOP scenario, 6–7h primitives thread-safety, Conference Room Booking, and COA/OS.",
        pdfFile: "Juspay_SDE_Interview_Experience_2.pdf",
        group: "SDE / SDE Intern Interview Experiences",
      },
      {
        id: "juspay-sde-experience-3",
        title: "Juspay SDE Interview Experience 3 – SDE Intern, On-Campus (February 2026)",
        description:
          "Full verified GFG report: Hashing/Trees/Graph+DP OA, M-ary Tree Locking System (N=7, M=2), Part B scale & thread-safety follow-ups, Core CS/CN/OS interview, and HR.",
        pdfFile: "Juspay_SDE_Interview_Experience_3.pdf",
        group: "SDE / SDE Intern Interview Experiences",
      },
      {
        id: "juspay-sde-experience-4",
        title: "Juspay SDE Interview Experience 4 – SDE Intern (September 2025)",
        description:
          "5/7-round experience (indexed LeetCode Discuss): Binary Search/Graphs, Physics/Math MCQs, Tree of Space, Rainwater Puddle Formation (DSU), Count Inversion Pairs, CPU Scheduling, and Part B locking.",
        pdfFile: "Juspay_SDE_Interview_Experience_4.pdf",
        group: "SDE / SDE Intern Interview Experiences",
      },
      {
        id: "juspay-sde-experience-5",
        title: "Juspay SDE Interview Experience 5 – Off-Campus Hiring (August 2025)",
        description:
          "Indexed Medium Backend hiring account (MCQs, Tree/Graph OA, Tree of Space, Part B review/thread safety, tech & system design) plus separately labeled Counting Complete Graphs practice spec.",
        pdfFile: "Juspay_SDE_Interview_Experience_5.pdf",
        group: "SDE / SDE Intern Interview Experiences",
      },
      {
        id: "juspay-sde-experience-6",
        title: "Juspay SDE Interview Experience 6 – SDE Intern, On-Campus (May 2025)",
        description:
          "Indexed Talscale SDE Intern + PPO maze OA specs (Maximum Weight Node, Largest Sum Cycle, Nearest Meeting Cell), Hackathon Part A/B context, and Core CS practice questions.",
        pdfFile: "Juspay_SDE_Interview_Experience_6.pdf",
        group: "SDE / SDE Intern Interview Experiences",
      },
      {
        id: "juspay-sde-experience-7",
        title: "Juspay SDE Interview Experience 7 – Successful SDE Intern Candidate (2025)",
        description:
          "Full verified TakeUforward report (Selected, single-day marathon to 1:30 AM): OA, 16 MCQs, JWT/OAuth/DNS/Redis/CDN/rate limiting/Docker, Majority Element, and Dijkstra/geo ETA.",
        pdfFile: "Juspay_SDE_Interview_Experience_7.pdf",
        group: "SDE / SDE Intern Interview Experiences",
      },
      {
        id: "juspay-sde-experience-8",
        title: "Juspay SDE Interview Experience 8 – On-Campus Hiring, Batch 2025 (May 2024)",
        description:
          "Full verified GFG report (27 LPA): 90m Otemyt OA (Maximum Weight Node, Largest Cycle, Meeting Cell), 3h HackerEarth Tree of Space, 8h Part B thread-safety + mentor caveat.",
        pdfFile: "Juspay_SDE_Interview_Experience_8.pdf",
        group: "SDE / SDE Intern Interview Experiences",
      },
    ],
  },
  {
    id: "accenture",
    companyName: "Accenture",
    order: 5,
    logo: "/images/companies/accenture.svg",
    description: "Accenture ASE and AASE / Advanced-track interview experiences, round patterns, and questions-only prep packs.",
    items: [
      // Section 1: ASE – Associate Software Engineer (5 PDFs)
      {
        id: "accenture-ase-experience-1",
        title: "Accenture ASE Interview Experience 1 – Off-Campus Intern (January 2026)",
        description:
          "Verified GFG report (28 Jan 2026): game-based cognitive, ~50 Likert behavioral items, CS + MS Excel/Word MCQs, Arrays/Queues coding, automated communication, and 20-25m interview.",
        pdfFile: "Accenture_ASE_Interview_Experience_1.pdf",
        group: "ASE – Associate Software Engineer",
      },
      {
        id: "accenture-ase-experience-2",
        title: "Accenture ASE Interview Experience 2 – On-Campus, 4.5 LPA (August 2025)",
        description:
          "Verified GFG report (14 Aug 2025, ~70 selected): HR-proctored campus OA, 2 easy coding Qs (2 visible + 10 hidden cases), non-elim communication, and 10-15m project/company interview.",
        pdfFile: "Accenture_ASE_Interview_Experience_2.pdf",
        group: "ASE – Associate Software Engineer",
      },
      {
        id: "accenture-ase-experience-3",
        title: "Accenture ASE Interview Experience 3 – Kolkata, Selected (January 2025)",
        description:
          "Verified GFG report (29 Jan 2025, Narula Institute, Kolkata): 90 MCQs, Rebound Height + Longest Temperature Decrement, communication tasks, and 16 interview Qs (LOI 28 Sep 2024).",
        pdfFile: "Accenture_ASE_Interview_Experience_3.pdf",
        group: "ASE – Associate Software Engineer",
      },
      {
        id: "accenture-ase-experience-4",
        title: "Accenture ASE Interview Experience 4 – 2025 Batch, Selected (Updated July 2025)",
        description:
          "Verified GFG report (updated 23 Jul 2025, 34/405 selected): exact 90-MCQ section counts, 63-item communication breakdown, full timeline, and 7-min interview.",
        pdfFile: "Accenture_ASE_Interview_Experience_4.pdf",
        group: "ASE – Associate Software Engineer",
      },
      {
        id: "accenture-ase-experience-5",
        title: "Accenture ASE Interview Experience 5 – On-Campus, Selected (October 2024)",
        description:
          "Verified GFG report (22 Oct 2024, IET DAVV Indore, 68/210 selected): MSB OA, verbatim binary 1s count & team win count coding Qs, and 7 project/MERN/C++ interview Qs.",
        pdfFile: "Accenture_ASE_Interview_Experience_5.pdf",
        group: "ASE – Associate Software Engineer",
      },
      // Section 2: AASE – Advanced Associate Software Engineer (5 PDFs)
      {
        id: "accenture-aase-experience-1",
        title: "Accenture AASE Interview Experience 1 – 2026 Batch, Selected (December 2025)",
        description:
          "Verified GFG report (29 Dec 2025): 50 behavioral + gamified cognitive, Tech MCQs, HTML/CSS/JS + SQL Joins + Dynamic Sliding Window, TPO escalation, and 10 Nov interview (selected 03 Dec).",
        pdfFile: "Accenture_AASE_Interview_Experience_1.pdf",
        group: "AASE – Advanced Associate Software Engineer",
      },
      {
        id: "accenture-aase-experience-2",
        title: "Accenture AASE Interview Experience 2 – New Delhi, MAIT IPU (January 2025)",
        description:
          "Verified GFG AASE replacement report (29 Jan 2025): 30m screening, 15m communication, proprietary-software glitches during video interview, and two-project/AI interest prompts.",
        pdfFile: "Accenture_AASE_Interview_Experience_2.pdf",
        group: "AASE – Advanced Associate Software Engineer",
      },
      {
        id: "accenture-aase-experience-3",
        title: "Accenture AASE Interview Experience 3 – Dual-Track ASE/AASE (Updated October 2024)",
        description:
          "Verified GFG dual-track replacement report: 90 MCQs, Two Sum + String coding, AASE vs ASE passing-case matrix, communication sensitivity, and 6 web/project interview Qs.",
        pdfFile: "Accenture_AASE_Interview_Experience_3.pdf",
        group: "AASE – Advanced Associate Software Engineer",
      },
      {
        id: "accenture-aase-experience-4",
        title: "Accenture AASE Interview Experience 4 – NIT Kurukshetra, 11.89 LPA Track (July 2026)",
        description:
          "Verified July 2026 GFG report (AAEA 11.89 LPA, not 6.5 LPA AASE): non-elim game, elim MCQs, strict 3/3 SQL + Java/Python + HTML/CSS/JS coding, elim comm, and 1-hr project interview.",
        pdfFile: "Accenture_AASE_Interview_Experience_4.pdf",
        group: "AASE – Advanced Associate Software Engineer",
      },
      {
        id: "accenture-aase-experience-5",
        title: "Accenture AASE Interview Experience 5 – NIT Jamshedpur, 11.89 LPA Track (October 2024)",
        description:
          "Verified GFG report (AAEA 11.89 LPA, 6/220 selected): Python bit-manipulation pseudocode, String + Next Greater Element (10+20m graded), and 12 DSA/OOP/Queue-via-Stack/HR interview Qs.",
        pdfFile: "Accenture_AASE_Interview_Experience_5.pdf",
        group: "AASE – Advanced Associate Software Engineer",
      },
    ],
  },
  {
    id: "cognizant",
    companyName: "Cognizant",
    order: 6,
    logo: "/images/companies/cognizant.svg",
    description: "Cognizant GenC, GenC Pro, and GenC Next hiring tracks.",
    items: [
      // Section 1: GenC Interview Experiences (2 PDFs)
      {
        id: "cognizant-genc-experience-1",
        title: "Cognizant GenC Interview Experience 1",
        description:
          "Python Cluster: iON CoCubes aptitude screening, Python/SQL/Cloud technical OA, and Superset technical interview (questions only).",
        pdfFile: "Cognizant_GenC_Interview_Experience_1.pdf",
        group: "GenC Interview Experiences",
      },
      {
        id: "cognizant-genc-experience-2",
        title: "Cognizant GenC Interview Experience 2",
        description:
          "Java Cluster: communication and aptitude rounds, 90-min offline SQL/Java/Web technical OA, and ~25-min Superset interview (questions only).",
        pdfFile: "Cognizant_GenC_Interview_Experience_2.pdf",
        group: "GenC Interview Experiences",
      },
      // Section 2: GenC Pro Interview Experiences (1 PDF)
      {
        id: "cognizant-genc-pro-experience-1",
        title: "Cognizant GenC Pro Interview Experience 1",
        description:
          "Cybersecurity Cluster: communication, gamified assessments, technical OA across security/Java/Web/SQL, and live interview questions (questions only).",
        pdfFile: "Cognizant_GenC_Pro_Interview_Experience_1.pdf",
        group: "GenC Pro Interview Experiences",
      },
      // Section 3: GenC Next Interview Experiences (5 PDFs)
      {
        id: "cognizant-genc-next-experience-1",
        title: "Cognizant GenC Next Interview Experience 1",
        description:
          "Java Cluster: eligibility criteria, 3-hour MSB skill-based assessment breakdown, and hybrid Technical plus HR interview (questions only).",
        pdfFile: "Cognizant_GenC_Next_Interview_Experience_1.pdf",
        group: "GenC Next Interview Experiences",
      },
      {
        id: "cognizant-genc-next-experience-2",
        title: "Cognizant GenC Next Interview Experience 2",
        description:
          "Python Developer: skill cluster workflow, coding and SQL prompts, OOPs, cloud, and behavioral interview questions (questions only).",
        pdfFile: "Cognizant_GenC_Next_Interview_Experience_2.pdf",
        group: "GenC Next Interview Experiences",
      },
      {
        id: "cognizant-genc-next-experience-3",
        title: "Cognizant GenC Next Interview Experience 3",
        description:
          "C++ and DSA: 24-hour time conversion and token extraction OA prompts plus extensive DSA, OOPs, DBMS, and CS interview questions (questions only).",
        pdfFile: "Cognizant_GenC_Next_Interview_Experience_3.pdf",
        group: "GenC Next Interview Experiences",
      },
      {
        id: "cognizant-genc-next-experience-4",
        title: "Cognizant GenC Next Interview Experience 4",
        description:
          "C# and Web Development: Skill Cluster 3 communication, 4 games, C#/SQL/HTML/CSS/JS assessment, and 33 to 36 min hybrid interview (questions only).",
        pdfFile: "Cognizant_GenC_Next_Interview_Experience_4.pdf",
        group: "GenC Next Interview Experiences",
      },
      {
        id: "cognizant-genc-next-experience-5",
        title: "Cognizant GenC Next Interview Experience 5",
        description:
          "Pool Campus Drive: AMCAT Versant, games, 120-min coding/SQL/Web OA, and hybrid interview across ER modeling, DSA, OOPs, and SQL (questions only).",
        pdfFile: "Cognizant_GenC_Next_Interview_Experience_5.pdf",
        group: "GenC Next Interview Experiences",
      },
    ],
  },
  {
    id: "capgemini",
    companyName: "Capgemini",
    order: 7,
    logo: "/images/companies/capgemini.svg",
    description: "Capgemini Exceller and Software Engineer recruitment tracks.",
    items: [
      // Section 1: Exceller Interview Experiences (5 PDFs)
      {
        id: "capgemini-exceller-experience-1",
        title: "Capgemini Exceller Interview Experience 1",
        description:
          "Exceller campus drive (A4/A4(P)/A5): CoCubes 25Q/25m tech, essay, 4 games, Array+Stack coding, Aspiring Minds comm, and Superset interview (questions only).",
        pdfFile: "Capgemini_Exceller_Interview_Experience_1.pdf",
        group: "Exceller Interview Experiences",
      },
      {
        id: "capgemini-exceller-experience-2",
        title: "Capgemini Exceller Interview Experience 2",
        description:
          "Exceller diversity hiring drive: 15 pseudocodes + 10 MCQs, cognitive games + 75 psychometric Qs, 4-part comm, and SQL/C++/Python/SDLC interview (questions only).",
        pdfFile: "Capgemini_Exceller_Interview_Experience_2.pdf",
        group: "Exceller Interview Experiences",
      },
      {
        id: "capgemini-exceller-experience-3",
        title: "Capgemini Exceller Interview Experience 3",
        description:
          "Exceller Software Engineer campus drive: home comm, offline CoCubes 40Q + compulsory 2Q coding tiering, cognitive games, and offline interview (questions only).",
        pdfFile: "Capgemini_Exceller_Interview_Experience_3.pdf",
        group: "Exceller Interview Experiences",
      },
      {
        id: "capgemini-exceller-experience-4",
        title: "Capgemini Exceller Interview Experience 4",
        description:
          "Exceller Superset drive: 40Q/40m tech MCQ, 30Q/30m English, 4 random games, SVAR comm, and internship/coding/HR interview (questions only).",
        pdfFile: "Capgemini_Exceller_Interview_Experience_4.pdf",
        group: "Exceller Interview Experiences",
      },
      {
        id: "capgemini-exceller-experience-5",
        title: "Capgemini Exceller Interview Experience 5",
        description:
          "Analyst (A4) base Exceller tier: camera-proctored 90Q/90m aptitude, 50Q/75m coding MCQ, and 15-min 3-panel interview with Bubble Sort (questions only).",
        pdfFile: "Capgemini_Exceller_Interview_Experience_5.pdf",
        group: "Exceller Interview Experiences",
      },
      // Section 2: Software Engineer Interview Experiences (5 PDFs)
      {
        id: "capgemini-se-experience-1",
        title: "Capgemini Software Engineer Interview Experience 1",
        description:
          "AON platform drive: 30 English + 45 Python/SQL/Shell MCQs, 4 of 24 weighted games, optional coding, 30m tech, and 10 to 15m HR round (questions only).",
        pdfFile: "Capgemini_Software_Engineer_Interview_Experience_1.pdf",
        group: "Software Engineer Interview Experiences",
      },
      {
        id: "capgemini-se-experience-2",
        title: "Capgemini Software Engineer Interview Experience 2",
        description:
          "Campus Software Engineer drive: aptitude, tech, and gamified OA plus Armstrong challenge, SQL DDL/DML/DQL, and HTML/CSS interview prompts (questions only).",
        pdfFile: "Capgemini_Software_Engineer_Interview_Experience_2.pdf",
        group: "Software Engineer Interview Experiences",
      },
      {
        id: "capgemini-se-experience-3",
        title: "Capgemini Software Engineer Interview Experience 3",
        description:
          "On-campus PPT drive (4.5/5.5/7.5 LPA): 20Q/20m tech, 200+ word essay, gamified coding gate, 2 coding problems, verbal, and resume interview (questions only).",
        pdfFile: "Capgemini_Software_Engineer_Interview_Experience_3.pdf",
        group: "Software Engineer Interview Experiences",
      },
      {
        id: "capgemini-se-experience-4",
        title: "Capgemini Software Engineer Interview Experience 4",
        description:
          "Off-campus portal drive (Bangalore): Quant/Logical/Verbal OA, video tech interview with sorting & DS live coding, and next-day HR round (questions only).",
        pdfFile: "Capgemini_Software_Engineer_Interview_Experience_4.pdf",
        group: "Software Engineer Interview Experiences",
      },
      {
        id: "capgemini-se-experience-5",
        title: "Capgemini Software Engineer Interview Experience 5",
        description:
          "Campus mass-recruitment drive: 30m aptitude/essay, 20m 2-section pseudocode OA, Java trick & rhetorical interview Qs, and HR round (questions only).",
        pdfFile: "Capgemini_Software_Engineer_Interview_Experience_5.pdf",
        group: "Software Engineer Interview Experiences",
      },
    ],
  },
  {
    id: "wipro",
    companyName: "Wipro",
    order: 8,
    logo: "/images/companies/wipro.svg",
    description: "Wipro Elite, Turbo, and WILP recruitment tracks.",
    items: [
      // Section 1: Elite Interview Experiences (5 PDFs)
      {
        id: "wipro-elite-experience-1",
        title: "Wipro Elite Interview Experience 1",
        description:
          "On-campus Project Engineer: AMCAT 5-section OA (matrix transpose + balanced parentheses), communication round, Java/SQL/OS, and HR interview (questions only).",
        pdfFile: "Wipro_Elite_Interview_Experience_1.pdf",
        group: "Elite Interview Experiences",
      },
      {
        id: "wipro-elite-experience-2",
        title: "Wipro Elite Interview Experience 2",
        description:
          "On-campus Project Engineer: AMCAT aptitude/essay/coding, C storage classes & struct/union technical round, and telephonic HR interview (questions only).",
        pdfFile: "Wipro_Elite_Interview_Experience_2.pdf",
        group: "Elite Interview Experiences",
      },
      {
        id: "wipro-elite-experience-3",
        title: "Wipro Elite Interview Experience 3",
        description:
          "Ajith Kumar Reddy: CoCubes 100 to 120m OA, 60m voice test, and 20 to 30m Superset business discussion on Python, SQL, ML, and DS (questions only).",
        pdfFile: "Wipro_Elite_Interview_Experience_3.pdf",
        group: "Elite Interview Experiences",
      },
      {
        id: "wipro-elite-experience-4",
        title: "Wipro Elite Interview Experience 4",
        description:
          "Elite NTH: 128m AMCAT OA (pair-sum, max-min freq diff), C++ stack/heap memory, Python tuples, char count, number-reverse diff, and leadership scenario (questions only).",
        pdfFile: "Wipro_Elite_Interview_Experience_4.pdf",
        group: "Elite Interview Experiences",
      },
      {
        id: "wipro-elite-experience-5",
        title: "Wipro Elite Interview Experience 5",
        description:
          "Elite NTH: 128m OA, 25m business discussion covering primes 1 to N, QuickSort vs Bubble Sort, DS types, and C/DBMS integration (questions only).",
        pdfFile: "Wipro_Elite_Interview_Experience_5.pdf",
        group: "Elite Interview Experiences",
      },
      // Section 2: Turbo Interview Experiences (5 PDFs)
      {
        id: "wipro-turbo-experience-1",
        title: "Wipro Turbo Interview Experience 1",
        description:
          "NIT Durgapur Project Engineer: AMCAT 5-section OA (pattern + string rotation), OOPs, DBMS, AC algorithm, Fibonacci, primes, and HR call (questions only).",
        pdfFile: "Wipro_Turbo_Interview_Experience_1.pdf",
        group: "Turbo Interview Experiences",
      },
      {
        id: "wipro-turbo-experience-2",
        title: "Wipro Turbo Interview Experience 2",
        description:
          "VJTI Mumbai Project Engineer: AMCAT array/string coding, 30m resume/Django technical round, and 30m HR stress interview (questions only).",
        pdfFile: "Wipro_Turbo_Interview_Experience_2.pdf",
        group: "Turbo Interview Experiences",
      },
      {
        id: "wipro-turbo-experience-3",
        title: "Wipro Turbo Interview Experience 3",
        description:
          "CoCubes 70Q/70m MCQ, C/C++ PI with pen-paper sentence/string reversal, prime & pattern coding, and situational HR choices (questions only).",
        pdfFile: "Wipro_Turbo_Interview_Experience_3.pdf",
        group: "Turbo Interview Experiences",
      },
      {
        id: "wipro-turbo-experience-4",
        title: "Wipro Turbo Interview Experience 4",
        description:
          "NIT Srinagar Project Engineer: AMCAT no-backtrack OA, diamond number pattern, string rotation, Firebase/TCP-IP/Java, puzzle, and HR (questions only).",
        pdfFile: "Wipro_Turbo_Interview_Experience_4.pdf",
        group: "Turbo Interview Experiences",
      },
      {
        id: "wipro-turbo-experience-5",
        title: "Wipro Turbo Interview Experience 5",
        description:
          "Wipro Digital Turbo: CoCubes 60Q/70m MCQ + prime factor sum, perfect squares, triangle count, patterns, ML/frontend, and HR (questions only).",
        pdfFile: "Wipro_Turbo_Interview_Experience_5.pdf",
        group: "Turbo Interview Experiences",
      },
      // Section 3: WILP Interview Experiences (5 PDFs)
      {
        id: "wipro-wilp-experience-1",
        title: "Wipro WILP Interview Experience 1",
        description:
          "Campus WILP drive: online assessment and virtual interview covering academics, debate leadership, languages, and missed-deadline scenario (questions only).",
        pdfFile: "Wipro_WILP_Interview_Experience_1.pdf",
        group: "WILP Interview Experiences",
      },
      {
        id: "wipro-wilp-experience-2",
        title: "Wipro WILP Interview Experience 2",
        description:
          "University of Delhi B.Sc. Electronics: 80m OA + WET, 20 to 25m BDR (15 questions on projects, ethics, conflict, higher ed, and Wipro), plus peer topics (questions only).",
        pdfFile: "Wipro_WILP_Interview_Experience_2.pdf",
        group: "WILP Interview Experiences",
      },
      {
        id: "wipro-wilp-experience-3",
        title: "Wipro WILP Interview Experience 3",
        description:
          "B.Sc. CS WILP track: 60Q/60m aptitude, 20m WET essay, and Superset BDR covering OOP pillars, SDLC/Waterfall, conflict, and relocation (questions only).",
        pdfFile: "Wipro_WILP_Interview_Experience_3.pdf",
        group: "WILP Interview Experiences",
      },
      {
        id: "wipro-wilp-experience-4",
        title: "Wipro WILP Interview Experience 4",
        description:
          "Resume-focused 20 to 25m WILP interview: 16 prompts spanning HTML, DB, Java OOP, datatypes, stack vs heap, leadership, and goals (questions only).",
        pdfFile: "Wipro_WILP_Interview_Experience_4.pdf",
        group: "WILP Interview Experiences",
      },
      {
        id: "wipro-wilp-experience-5",
        title: "Wipro WILP Interview Experience 5",
        description:
          "Two-round WILP interview: array vs linked list, physical Ethernet port question, struct vs union, complete binary tree, bond, and relocation (questions only).",
        pdfFile: "Wipro_WILP_Interview_Experience_5.pdf",
        group: "WILP Interview Experiences",
      },
    ],
  },
  {
    id: "hcltech",
    companyName: "HCLTech",
    order: 9,
    logo: "/images/companies/hcltech.svg",
    description:
      "HCLTech Graduate Engineer Trainee, Software Engineer, and Off-Campus interview tracks.",
    items: [
      // Section 1: Graduate Engineer Trainee Interview Experiences (8 PDFs)
      {
        id: "hcltech-get-experience-1",
        title: "HCLTech GET Interview Experience 1",
        description:
          "On-campus full-time GET: 75Q/90m OA, HR screening, MERN stack technical interview (JS, React Virtual DOM, OOPs, DBMS), and HR conflict round (questions only).",
        pdfFile: "HCLTech_GET_Interview_Experience_1.pdf",
        group: "Graduate Engineer Trainee Interview Experiences",
      },
      {
        id: "hcltech-get-experience-2",
        title: "HCLTech GET Interview Experience 2",
        description:
          "On-campus GET: 4-section OA, array and string coding round, ~45m Java technical interview (StringBuilder, JVM/JRE/JDK, OOPs), and ~30m HR round (questions only).",
        pdfFile: "HCLTech_GET_Interview_Experience_2.pdf",
        group: "Graduate Engineer Trainee Interview Experiences",
      },
      {
        id: "hcltech-get-experience-3",
        title: "HCLTech GET Interview Experience 3",
        description:
          "On-campus GET offer: HackerRank 42Q/90m OA (primality/lowest divisor & array equalization in C/C++), ~30m tech with pattern printing, and ~10m HR (questions only).",
        pdfFile: "HCLTech_GET_Interview_Experience_3.pdf",
        group: "Graduate Engineer Trainee Interview Experiences",
      },
      {
        id: "hcltech-get-experience-4",
        title: "HCLTech GET Interview Experience 4",
        description:
          "Campus GET drive: ~2h aptitude, 15m online GD on school cell phones, Python/Cloud technical round, personal-views HR1, and backlog doc check (questions only).",
        pdfFile: "HCLTech_GET_Interview_Experience_4.pdf",
        group: "Graduate Engineer Trainee Interview Experiences",
      },
      {
        id: "hcltech-get-experience-5",
        title: "HCLTech GET Interview Experience 5",
        description:
          "CoCubes GET process: 95Q/95m OA (aptitude, verbal, logical, pseudocode, networking/domain), 15m tech (SQL, C vs C++), and 15m HR leave letter task (questions only).",
        pdfFile: "HCLTech_GET_Interview_Experience_5.pdf",
        group: "Graduate Engineer Trainee Interview Experiences",
      },
      {
        id: "hcltech-get-experience-6",
        title: "HCLTech GET Interview Experience 6",
        description:
          "Off-campus PAN India GET (MS Meet): 30 to 45m tech on PHP exceptions, string reversal, OOP, AES/DES/RSA crypto, TCP/IP ports, and 15 to 30m HR (questions only).",
        pdfFile: "HCLTech_GET_Interview_Experience_6.pdf",
        group: "Graduate Engineer Trainee Interview Experiences",
      },
      {
        id: "hcltech-get-experience-7",
        title: "HCLTech GET Interview Experience 7",
        description:
          "Off-campus Cybersecurity GET: online aptitude, 12-person GD, offline Tech+HR fundamentals, and ~10m final HR with confirmed selection (questions only).",
        pdfFile: "HCLTech_GET_Interview_Experience_7.pdf",
        group: "Graduate Engineer Trainee Interview Experiences",
      },
      {
        id: "hcltech-get-experience-8",
        title: "HCLTech GET Interview Experience 8",
        description:
          "GET track: 75Q/75m online test (no negative marking), Java polymorphism/main/static/super technical round, and goals/shifts HR interview (questions only).",
        pdfFile: "HCLTech_GET_Interview_Experience_8.pdf",
        group: "Graduate Engineer Trainee Interview Experiences",
      },
      // Section 2: Software Engineer Interview Experiences (1 PDF)
      {
        id: "hcltech-se-experience-1",
        title: "HCLTech Software Engineer Interview Experience 1",
        description:
          "On-campus Software Engineer (no separate tech round): aptitude, Excel/shortcuts, Armstrong & divisible-by-K coding, and ~15m HR interview (questions only).",
        pdfFile: "HCLTech_Software_Engineer_Interview_Experience_1.pdf",
        group: "Software Engineer Interview Experiences",
      },
      // Section 3: Off-Campus Interview Experiences (1 PDF)
      {
        id: "hcltech-off-campus-experience-1",
        title: "HCLTech Off-Campus Interview Experience 1",
        description:
          "Off-campus (role undisclosed): 95m HackerRank OA (2D matrix coding + SQL), MS Teams tech across C/C++/Java/DSA/DBMS/CSS, and service terms (questions only).",
        pdfFile: "HCLTech_Off_Campus_Interview_Experience_1.pdf",
        group: "Off-Campus Interview Experiences",
      },
    ],
  },
  {
    id: "ltimindtree",
    companyName: "LTIMindtree",
    order: 10,
    logo: "/images/companies/ltimindtree.svg",
    description:
      "LTIMindtree GET, Software Engineer, Java Developer Trainee, and Fresher interview tracks.",
    items: [
      // Section 1: Graduate Engineer Trainee Interview Experiences (9 PDFs)
      {
        id: "ltimindtree-get-experience-1",
        title: "LTIMindtree GET Interview Experience 1",
        description:
          "On-campus full-stack GET: 130m 5-part OA (competency, 2 coding, SVAR, essay, personality), MERN & Spring Boot migration tech round, and HR (questions only).",
        pdfFile: "LTIMindtree_GET_Interview_Experience_1.pdf",
        group: "Graduate Engineer Trainee Interview Experiences",
      },
      {
        id: "ltimindtree-get-experience-2",
        title: "LTIMindtree GET Interview Experience 2",
        description:
          "GET process: 20 to 25m tech (SQL joins, duplicate table, indexing, DELETE vs TRUNCATE, 2nd-highest salary, OOP, Python coding) and 6 to 7m AI-focused HR (questions only).",
        pdfFile: "LTIMindtree_GET_Interview_Experience_2.pdf",
        group: "Graduate Engineer Trainee Interview Experiences",
      },
      {
        id: "ltimindtree-get-experience-3",
        title: "LTIMindtree GET Interview Experience 3",
        description:
          "On-campus GET: medium OA, 35 to 40m tech (projects, main overloading, sum of primes, Armstrong, SQL UPDATE/ORDER BY), and 15 to 20m STAR HR (questions only).",
        pdfFile: "LTIMindtree_GET_Interview_Experience_3.pdf",
        group: "Graduate Engineer Trainee Interview Experiences",
      },
      {
        id: "ltimindtree-get-experience-4",
        title: "LTIMindtree GET Interview Experience 4",
        description:
          "Full-time GET (60% criteria, INR 4,05,233): 95m 4-part OA, 40 to 45m tech (palindrome, Fibonacci, ML & linear regression), and HR dispute round (questions only).",
        pdfFile: "LTIMindtree_GET_Interview_Experience_4.pdf",
        group: "Graduate Engineer Trainee Interview Experiences",
      },
      {
        id: "ltimindtree-get-experience-5",
        title: "LTIMindtree GET Interview Experience 5",
        description:
          "Five-stage GET drive: L0/L1/L2 aptitude, comm software, 2 coding Qs, ~30m tech (Decision Tree vs Random Forest, 2nd largest, Java/Python) — no HR invite (questions only).",
        pdfFile: "LTIMindtree_GET_Interview_Experience_5.pdf",
        group: "Graduate Engineer Trainee Interview Experiences",
      },
      {
        id: "ltimindtree-get-experience-6",
        title: "LTIMindtree GET Interview Experience 6",
        description:
          "On-campus GET (~50% shortlisted selected): 95m OA, ~30m mixed DevOps tech (C++ output, OOP, SQL keys & normalization), and ~5m HR round (questions only).",
        pdfFile: "LTIMindtree_GET_Interview_Experience_6.pdf",
        group: "Graduate Engineer Trainee Interview Experiences",
      },
      {
        id: "ltimindtree-get-experience-7",
        title: "LTIMindtree GET Interview Experience 7",
        description:
          "GET drive (INR 4,05,223): 20 to 25m core tech (OOP, cloud, CN, relational vs non-relational DB) and 10 to 15m HR; offer later revoked for missed formality (questions only).",
        pdfFile: "LTIMindtree_GET_Interview_Experience_7.pdf",
        group: "Graduate Engineer Trainee Interview Experiences",
      },
      {
        id: "ltimindtree-get-experience-8",
        title: "LTIMindtree GET Interview Experience 8",
        description:
          "Sister Nivedita University virtual 5-round GET drive: ~1h quant OA, blinking-line English speaking, 2 story coding Qs + MCQs, tech & HR scope (questions only).",
        pdfFile: "LTIMindtree_GET_Interview_Experience_8.pdf",
        group: "Graduate Engineer Trainee Interview Experiences",
      },
      {
        id: "ltimindtree-get-experience-9",
        title: "LTIMindtree GET Interview Experience 9",
        description:
          "Graphic Era University GET (INR 4,05,233): 95m OA, 20 to 25m tech with live project demo & UI/UX, and 15 to 25m HR (team vs group, dispute) (questions only).",
        pdfFile: "LTIMindtree_GET_Interview_Experience_9.pdf",
        group: "Graduate Engineer Trainee Interview Experiences",
      },
      // Section 2: Software Engineer Interview Experiences (1 PDF)
      {
        id: "ltimindtree-se-experience-1",
        title: "LTIMindtree Software Engineer Interview Experience 1",
        description:
          "Historical pre-merger LTI drive: L0/L1/L2 level mapping, String + DP coding, 18 rapid-fire tech Qs (20 to 25m), and ~20m HR — Level 1 LOI (questions only).",
        pdfFile: "LTIMindtree_Software_Engineer_Interview_Experience_1.pdf",
        group: "Software Engineer Interview Experiences",
      },
      // Section 3: Java Developer Trainee Interview Experiences (1 PDF)
      {
        id: "ltimindtree-jdt-experience-1",
        title: "LTIMindtree Java Developer Trainee Interview Experience 1",
        description:
          "Off-campus Jaipur drive: 7-section 135m OA (AI camera & Histogram), 40 to 45m MS Teams tech (Spring Bean lifecycle, REST API, Pascal), and 20m HR (questions only).",
        pdfFile: "LTIMindtree_Java_Developer_Trainee_Interview_Experience_1.pdf",
        group: "Java Developer Trainee Interview Experiences",
      },
      // Section 4: Fresher Interview Experiences (1 PDF)
      {
        id: "ltimindtree-fresher-experience-1",
        title: "LTIMindtree Fresher Interview Experience 1",
        description:
          "On-campus fresher: 120m 6-section OA, ~30m in-person office tech (reverse digits, star pyramid, word frequency, SQL diff), and 5 to 7m online HR (questions only).",
        pdfFile: "LTIMindtree_Fresher_Interview_Experience_1.pdf",
        group: "Fresher Interview Experiences",
      },
    ],
  },
  {
    id: "tech-mahindra",
    companyName: "Tech Mahindra",
    order: 11,
    logo: "/images/companies/tech-mahindra.svg",
    description:
      "Tech Mahindra ASE, Supercoder, Software Engineer, and On-Campus interview tracks.",
    items: [
      // Section 1: Associate Software Engineer Interview Experiences (2 PDFs)
      {
        id: "tech-mahindra-ase-experience-1",
        title: "Tech Mahindra Associate Software Engineer Interview Experience 1",
        description:
          "On-campus ASE (5 rounds): aptitude & uniform essay, 2 coding Qs (binary, longest palindrome), 50Q psychometric, 20m AI speech, frontend/OOP tech & HR (questions only).",
        pdfFile: "Tech_Mahindra_Associate_Software_Engineer_Interview_Experience_1.pdf",
        group: "Associate Software Engineer Interview Experiences",
      },
      {
        id: "tech-mahindra-ase-experience-2",
        title: "Tech Mahindra Associate Software Engineer Interview Experience 2",
        description:
          "Full-time ASE (60% criteria): office-collaboration picture essay, 2 coding Qs (2nd smallest, anagram), at-home AI vocab, 30m tech & 15m HR (questions only).",
        pdfFile: "Tech_Mahindra_Associate_Software_Engineer_Interview_Experience_2.pdf",
        group: "Associate Software Engineer Interview Experiences",
      },
      // Section 2: Supercoder Interview Experiences (1 PDF)
      {
        id: "tech-mahindra-supercoder-experience-1",
        title: "Tech Mahindra Supercoder Interview Experience 1",
        description:
          "ASE Supercoder (70% criteria): 40Q/40m aptitude, 1h coding, 45m in-person MERN/SQL/SAP tech, 15m HR, plus Supercoder Test (pyramid & band swaps) (questions only).",
        pdfFile: "Tech_Mahindra_Supercoder_Interview_Experience_1.pdf",
        group: "Supercoder Interview Experiences",
      },
      // Section 3: Software Engineer Interview Experiences (1 PDF)
      {
        id: "tech-mahindra-se-experience-1",
        title: "Tech Mahindra Software Engineer Interview Experience 1",
        description:
          "Pool campus drive (432 to 59 funnel): traffic-signal essay, 45m coding, 72Q personality, SVAR oral test, senior tech & competing-offers HR (questions only).",
        pdfFile: "Tech_Mahindra_Software_Engineer_Interview_Experience_1.pdf",
        group: "Software Engineer Interview Experiences",
      },
      // Section 4: On-Campus Interview Experiences (6 PDFs)
      {
        id: "tech-mahindra-on-campus-experience-1",
        title: "Tech Mahindra On-Campus Interview Experience 1",
        description:
          "On-campus assessment: 60m aptitude, 90m psychometric/tech/Automata (10 disclosed MCQs, reverse int, below-zero count), and SVAR extempore on air pollution (questions only).",
        pdfFile: "Tech_Mahindra_On_Campus_Interview_Experience_1.pdf",
        group: "On-Campus Interview Experiences",
      },
      {
        id: "tech-mahindra-on-campus-experience-2",
        title: "Tech Mahindra On-Campus Interview Experience 2",
        description:
          "5-round, 7-day campus drive: 5 coding specs (Network Protocol binary, Digicomparts filter, Fibonacci, chemical energy, trailing zeros), speech, tech & HR (questions only).",
        pdfFile: "Tech_Mahindra_On_Campus_Interview_Experience_2.pdf",
        group: "On-Campus Interview Experiences",
      },
      {
        id: "tech-mahindra-on-campus-experience-3",
        title: "Tech Mahindra On-Campus Interview Experience 3",
        description:
          "AMCAT/SHL 5-round drive (CoE/Supercoder slabs, 3m probation): 90+90m OA, 30m 7-part speech, two TI prompt sets (25 Qs incl. pattern 1 1 2 4 3 9), and HR (questions only).",
        pdfFile: "Tech_Mahindra_On_Campus_Interview_Experience_3.pdf",
        group: "On-Campus Interview Experiences",
      },
      {
        id: "tech-mahindra-on-campus-experience-4",
        title: "Tech Mahindra On-Campus Interview Experience 4",
        description:
          "AMCAT/SHL 5-round drive: 90m grammar + picture perception, 90m tech/psychometric, 30m 7-part speech, 7m project TI, and 7 to 8m HR (questions only).",
        pdfFile: "Tech_Mahindra_On_Campus_Interview_Experience_4.pdf",
        group: "On-Campus Interview Experiences",
      },
      {
        id: "tech-mahindra-on-campus-experience-5",
        title: "Tech Mahindra On-Campus Interview Experience 5",
        description:
          "On-campus drive: 90m 4-part written OA, web-dev TI (React vs Angular, Node.js, reverse linked list, binary search, map, normal forms), and HR (questions only).",
        pdfFile: "Tech_Mahindra_On_Campus_Interview_Experience_5.pdf",
        group: "On-Campus Interview Experiences",
      },
      {
        id: "tech-mahindra-on-campus-experience-6",
        title: "Tech Mahindra On-Campus Interview Experience 6",
        description:
          "Virtual SHL 5-round drive (70% cut-off, 2-year bond): 45m MCQ + 25m story, 45m coding + 15m psych, 1.5h SHL speech, 30 to 35m TI & 15 to 20m HR (questions only).",
        pdfFile: "Tech_Mahindra_On_Campus_Interview_Experience_6.pdf",
        group: "On-Campus Interview Experiences",
      },
    ],
  },
  {
    id: "deloitte",
    companyName: "Deloitte",
    order: 12,
    logo: "/images/companies/deloitte.svg",
    description:
      "Deloitte Analyst, Business Technology Analyst, Technology Analyst, Technology & Transformation, and NLA tracks.",
    items: [
      // Section 1: Analyst Interview Experiences (6 PDFs)
      {
        id: "deloitte-analyst-experience-1",
        title: "Deloitte Analyst Interview Experience 1",
        description:
          "Deloitte USI FTE: 67Q/90m OA (sectional cutoff, 2 strings), string reverse, SQL LEFT JOIN count (17 vs 6,000 rows), joins/GROUP BY/aggregates, and HR (questions only).",
        pdfFile: "Deloitte_Analyst_Interview_Experience_1.pdf",
        group: "Analyst Interview Experiences",
      },
      {
        id: "deloitte-analyst-experience-2",
        title: "Deloitte Analyst Interview Experience 2",
        description:
          "NIT Jamshedpur (6.5+ CGPA): 5-part OA (2 intermediate DSA), 40 to 45m Tech+HR (MERN, C++ vs Java/Python, SQL joins & pattern matching) — 22 of 38 selected (questions only).",
        pdfFile: "Deloitte_Analyst_Interview_Experience_2.pdf",
        group: "Analyst Interview Experiences",
      },
      {
        id: "deloitte-analyst-experience-3",
        title: "Deloitte Analyst Interview Experience 3",
        description:
          "AMCAT drive (160 to 44 to 7 funnel): Mech-to-IT transition, multiple inheritance pseudocode/Python, cloud, SQL joins, C/C++/Python & Python DB connectivity (questions only).",
        pdfFile: "Deloitte_Analyst_Interview_Experience_3.pdf",
        group: "Analyst Interview Experiences",
      },
      {
        id: "deloitte-analyst-experience-4",
        title: "Deloitte Analyst Interview Experience 4",
        description:
          "E&I candidate (Indore): single 40m video Tech+HR on DELETE vs TRUNCATE, SQL join outputs, recursive Fibonacci, swap without temp, puzzle, Cloud/AI & ChatGPT (questions only).",
        pdfFile: "Deloitte_Analyst_Interview_Experience_4.pdf",
        group: "Analyst Interview Experiences",
      },
      {
        id: "deloitte-analyst-experience-5",
        title: "Deloitte Analyst Interview Experience 5",
        description:
          "SASTRA University (6.0+ CGPA, 700 to 127 shortlist): mini-project critique, 7 behavioral Qs, and staircase minimum-steps (constraints undisclosed) (questions only).",
        pdfFile: "Deloitte_Analyst_Interview_Experience_5.pdf",
        group: "Analyst Interview Experiences",
      },
      {
        id: "deloitte-analyst-experience-6",
        title: "Deloitte Analyst Interview Experience 6",
        description:
          "Deloitte USI FTE (3h OA, 300+ to 20 to 9 selected): resume/SQL/DSA panel scope and formality GD-style meeting (offer letter pending at post time) (questions only).",
        pdfFile: "Deloitte_Analyst_Interview_Experience_6.pdf",
        group: "Analyst Interview Experiences",
      },
      // Section 2: Business Technology Analyst Interview Experiences (2 PDFs)
      {
        id: "deloitte-bta-experience-1",
        title: "Deloitte Business Technology Analyst Interview Experience 1",
        description:
          "Deloitte USI BTA: OA + Versant, 45m Tech (inverted pyramid, Bubble/Merge Sort, marquee/Bootstrap), 45m Managerial (DB migration, Excel Python), and 30m HR (questions only).",
        pdfFile: "Deloitte_Business_Technology_Analyst_Interview_Experience_1.pdf",
        group: "Business Technology Analyst Interview Experiences",
      },
      {
        id: "deloitte-bta-experience-2",
        title: "Deloitte Business Technology Analyst Interview Experience 2",
        description:
          "Campus BTA (6.5+ CGPA): 129m OA, 30m GD/JAM, and 25m video interview covering OOP, SQL, Java & Bursting-Balloons-like problem (questions only).",
        pdfFile: "Deloitte_Business_Technology_Analyst_Interview_Experience_2.pdf",
        group: "Business Technology Analyst Interview Experiences",
      },
      // Section 3: Technology Analyst Interview Experiences (2 PDFs)
      {
        id: "deloitte-ta-experience-1",
        title: "Deloitte Technology Analyst Interview Experience 1",
        description:
          "Cyber & Strategic Risk (206 to 66 to 20 selected): 90m 5-part OA (75% cutoff), 30Q tech/Excel, cybersecurity attacks/tools, and HR scenarios (questions only).",
        pdfFile: "Deloitte_Technology_Analyst_Interview_Experience_1.pdf",
        group: "Technology Analyst Interview Experiences",
      },
      {
        id: "deloitte-ta-experience-2",
        title: "Deloitte Technology Analyst Interview Experience 2",
        description:
          "Deloitte USI virtual AMCAT (186 to 64 funnel; OA timing discrepancy noted) + GMeet interview with project scenarios and Notepad pattern coding (questions only).",
        pdfFile: "Deloitte_Technology_Analyst_Interview_Experience_2.pdf",
        group: "Technology Analyst Interview Experiences",
      },
      // Section 4: Technology & Transformation Interview Experiences (1 PDF)
      {
        id: "deloitte-tt-experience-1",
        title: "Deloitte Technology & Transformation Interview Experience 1",
        description:
          "Deloitte India (9 T&T profiles): 60m NO-coding OA, 15 to 20m automobile-sales group case study, and PI — rejected 2h post-PI (questions only).",
        pdfFile: "Deloitte_Technology_Transformation_Interview_Experience_1.pdf",
        group: "Technology & Transformation Interview Experiences",
      },
      // Section 5: National Level Assessment Interview Experiences (1 PDF)
      {
        id: "deloitte-nla-experience-1",
        title: "Deloitte NLA Interview Experience 1",
        description:
          "HirePro NLA (90m, 65 MCQ + 2 coding, no negative marking): 30 to 40m video interview with missing number 1 to N, complexity, OOP & cancellation scenario (questions only).",
        pdfFile: "Deloitte_NLA_Interview_Experience_1.pdf",
        group: "National Level Assessment Interview Experiences",
      },
    ],
  },
  {
    id: "amazon",
    companyName: "Amazon",
    order: 13,
    logo: "/images/companies/amazon.svg",
    description:
      "Amazon SDE-1, SDE Internship, and AmazeWow candidate-reported interview experiences (questions only).",
    items: [
      // Section 1: SDE-1 Interview Experiences (5 PDFs)
      {
        id: "amazon-sde-1-experience-1",
        title: "Amazon SDE-1 Interview Experience 1",
        description:
          "Off-campus (1 yr exp): 3 rounds (Tech 1, Tech 2, Bar Raiser) covering Sliding Window Max, single element in sorted array, Course Schedule, and LP themes — selected (questions only).",
        pdfFile: "Amazon_SDE_1_Interview_Experience_1.pdf",
        group: "SDE-1 Interview Experiences",
      },
      {
        id: "amazon-sde-1-experience-2",
        title: "Amazon SDE-1 Interview Experience 2",
        description:
          "Pune drive (5 rounds): BST, max-1s row, verbatim O(1) NGE ambiguity, frog puzzle, rotated pair search, largest island, merge k arrays & Factory pattern — selected (questions only).",
        pdfFile: "Amazon_SDE_1_Interview_Experience_2.pdf",
        group: "SDE-1 Interview Experiences",
      },
      {
        id: "amazon-sde-1-experience-3",
        title: "Amazon SDE-1 Interview Experience 3",
        description:
          "On-campus HackerRank (90m, 22 Qs) + 4 F2F (Bar Raiser): reverse words sample, 1-pass rotated search, BST even-rank constraint, no-XOR odd element & matrix reachability (questions only).",
        pdfFile: "Amazon_SDE_1_Interview_Experience_3.pdf",
        group: "SDE-1 Interview Experiences",
      },
      {
        id: "amazon-sde-1-experience-4",
        title: "Amazon SDE-1 Interview Experience 4",
        description:
          "Off-campus FTE pipeline: 5-section OA + 3 rounds covering tree node path & turns, streaming min-k follow-up, min platforms, queue via stacks & rotated search — selected (questions only).",
        pdfFile: "Amazon_SDE_1_Interview_Experience_4.pdf",
        group: "SDE-1 Interview Experiences",
      },
      {
        id: "amazon-sde-1-experience-5",
        title: "Amazon SDE-1 Interview Experience 5",
        description:
          "Vel Tech on-campus (90m OA + 3×60m rounds): random-pointer list copy, Validate BST variant, bends path, Next Greater Frequency & SDEM Bar Raiser — FTE offer (questions only).",
        pdfFile: "Amazon_SDE_1_Interview_Experience_5.pdf",
        group: "SDE-1 Interview Experiences",
      },
      // Section 2: SDE Internship Interview Experiences (6 PDFs)
      {
        id: "amazon-sde-intern-experience-1",
        title: "Amazon SDE Intern Interview Experience 1",
        description:
          "6-month intern (250 to 17 funnel, Chime + LiveCode): Move Zeroes sample in O(n)/O(1), sort linked list, alien language order & min-cost string merges — selected (questions only).",
        pdfFile: "Amazon_SDE_Intern_Interview_Experience_1.pdf",
        group: "SDE Internship Interview Experiences",
      },
      {
        id: "amazon-sde-intern-experience-2",
        title: "Amazon SDE Intern Interview Experience 2",
        description:
          "6-month intern (AMCAT ~2.5h, 38 to 15 selected): clone tree w/ random ptr, BST greater-values sum, Rotten Oranges & boundary traversal — selected (questions only).",
        pdfFile: "Amazon_SDE_Intern_Interview_Experience_2.pdf",
        group: "SDE Internship Interview Experiences",
      },
      {
        id: "amazon-sde-intern-experience-3",
        title: "Amazon SDE Intern Interview Experience 3",
        description:
          "2-month intern: User Repository OA spec (source contradiction flagged), pair sums divisible by k & Left/Top/Bottom binary tree views — selected (questions only).",
        pdfFile: "Amazon_SDE_Intern_Interview_Experience_3.pdf",
        group: "SDE Internship Interview Experiences",
      },
      {
        id: "amazon-sde-intern-experience-4",
        title: "Amazon SDE Intern Interview Experience 4",
        description:
          "6-month intern (AMCAT 200 to 12 funnel): own vs other-set OA problems separated, 60 to 70m graph round & LRU Cache implementation — selected (questions only).",
        pdfFile: "Amazon_SDE_Intern_Interview_Experience_4.pdf",
        group: "SDE Internship Interview Experiences",
      },
      {
        id: "amazon-sde-intern-experience-5",
        title: "Amazon SDE Intern Interview Experience 5",
        description:
          "6-month intern (90m OA + 45 to 60m online round): 3 resume projects deep dive and sorted-array target index search — not selected (questions only).",
        pdfFile: "Amazon_SDE_Intern_Interview_Experience_5.pdf",
        group: "SDE Internship Interview Experiences",
      },
      {
        id: "amazon-sde-intern-experience-6",
        title: "Amazon SDE Intern Interview Experience 6",
        description:
          "6-month intern (OA1: 40 MCQs + 1 code, OA2: 2 code): exact fruit-harvest matrix (missing rules flagged) & root-to-leaf path sum (questions only).",
        pdfFile: "Amazon_SDE_Intern_Interview_Experience_6.pdf",
        group: "SDE Internship Interview Experiences",
      },
      // Section 3: AmazeWow Interview Experiences (1 PDF)
      {
        id: "amazon-amazewow-experience-1",
        title: "Amazon AmazeWow Interview Experience 1",
        description:
          "FTE + 6-month intern: 28 MCQs + 2 coding + 4 Chime rounds (circle-rectangle path, unique Box Stacking, DNS, ACID & LL word reversal) — offer received (questions only).",
        pdfFile: "Amazon_AmazeWow_Interview_Experience_1.pdf",
        group: "AmazeWow Interview Experiences",
      },
    ],
  },
  {
    id: "zoho",
    companyName: "Zoho",
    order: 14,
    logo: "/images/companies/zoho.svg",
    description:
      "Zoho Software Developer, SDE, Member Technical Staff, and general campus/off-campus experiences (questions only).",
    items: [
      // Section 1: Software Developer Interview Experiences (5 PDFs)
      {
        id: "zoho-software-developer-experience-1",
        title: "Zoho Software Developer Interview Experience 1",
        description:
          "Off-campus 5-round drive: aptitude + Java outputs, Coding 1 (6 Qs), Coding 2 (4 Qs), Web Browser LLD (3 features) & techno-managerial — 3m intern offer (questions only).",
        pdfFile: "Zoho_Software_Developer_Interview_Experience_1.pdf",
        group: "Software Developer Interview Experiences",
      },
      {
        id: "zoho-software-developer-experience-2",
        title: "Zoho Software Developer Interview Experience 2",
        description:
          "On-campus drive: written C & aptitude, Goal Parser / Good Pairs / IPO / Pacific Atlantic coding Qs, and console social media app (questions only).",
        pdfFile: "Zoho_Software_Developer_Interview_Experience_2.pdf",
        group: "Software Developer Interview Experiences",
      },
      {
        id: "zoho-software-developer-experience-3",
        title: "Zoho Software Developer Interview Experience 3",
        description:
          "Off-campus 5-round drive: 90m written (no MCQs), 90m coding (Goal Parser & Good Pairs samples), 2 to 3h Super Store 4-service LLD & F2F Tech/HR (questions only).",
        pdfFile: "Zoho_Software_Developer_Interview_Experience_3.pdf",
        group: "Software Developer Interview Experiences",
      },
      {
        id: "zoho-software-developer-experience-4",
        title: "Zoho Software Developer Interview Experience 4",
        description:
          "Chennai off-campus (2 team attempts, 3000+ funnel): 8-op transactional KV store, HackerRank Rank 2nd, LFU Cache LLD & Tech/HR — selected (questions only).",
        pdfFile: "Zoho_Software_Developer_Interview_Experience_4.pdf",
        group: "Software Developer Interview Experiences",
      },
      {
        id: "zoho-software-developer-experience-5",
        title: "Zoho Software Developer Interview Experience 5",
        description:
          "Off-campus C track: 40 fill-blank Qs, full-day linked lists (~14 tasks), Tetris matrix game + BST CRUD & 2 tech interviews — intern offer (questions only).",
        pdfFile: "Zoho_Software_Developer_Interview_Experience_5.pdf",
        group: "Software Developer Interview Experiences",
      },
      // Section 2: Software Development Engineer Interview Experiences (1 PDF)
      {
        id: "zoho-sde-experience-1",
        title: "Zoho Software Development Engineer Interview Experience 1",
        description:
          "In-person pool drive: 30m screen, 5 coding Qs (regex * / +, versions, wave array) & 1.5 to 2h Employee Database LLD with edge cases (questions only).",
        pdfFile: "Zoho_Software_Development_Engineer_Interview_Experience_1.pdf",
        group: "Software Development Engineer Interview Experiences",
      },
      // Section 3: Member Technical Staff Interview Experiences (2 PDFs)
      {
        id: "zoho-mts-experience-1",
        title: "Zoho Member Technical Staff Interview Experience 1",
        description:
          "Off-campus structural MTS report: 5-round rules, fresher-only aptitude gate, coding threshold (4 of 5 to 6) & 3 to 4h terminal app format (questions only).",
        pdfFile: "Zoho_Member_Technical_Staff_Interview_Experience_1.pdf",
        group: "Member Technical Staff Interview Experiences",
      },
      {
        id: "zoho-mts-experience-2",
        title: "Zoho Member Technical Staff Interview Experience 2",
        description:
          "Off-campus Tenkasi MTS (3000+ funnel): Sudoku/DP coding, Taxpayer console app & 2-week Incubation (Tomcat/Cassandra/MySQL) — selected MTS (questions only).",
        pdfFile: "Zoho_Member_Technical_Staff_Interview_Experience_2.pdf",
        group: "Member Technical Staff Interview Experiences",
      },
      // Section 4: General Interview Experiences (4 PDFs)
      {
        id: "zoho-general-experience-1",
        title: "Zoho Interview Experience 1",
        description:
          "Pooled off-campus L1 to L5: 30 fill-blank Qs, 5 verbatim L2 coding samples, E-Commerce LLD, wildcard script, gold-bar & ATM reverse-PIN tasks (questions only).",
        pdfFile: "Zoho_Interview_Experience_1.pdf",
        group: "General Interview Experiences",
      },
      {
        id: "zoho-general-experience-2",
        title: "Zoho Interview Experience 2",
        description:
          "Off-campus (600 to 9 funnel): 6 R2 coding Qs (a1b10, recursive reverse words), 3h Call Taxi Booking App (A to F, 15 km), Tech 2 & 3 & HR — intern offer (questions only).",
        pdfFile: "Zoho_Interview_Experience_2.pdf",
        group: "General Interview Experiences",
      },
      {
        id: "zoho-general-experience-3",
        title: "Zoho Interview Experience 3",
        description:
          "Off-campus 5-round drive: output apti, MSD sort sample, console Train Reservation System (book/cancel/WL) & O(N)/O(1) duplicates prompt (questions only).",
        pdfFile: "Zoho_Interview_Experience_3.pdf",
        group: "General Interview Experiences",
      },
      {
        id: "zoho-general-experience-4",
        title: "Zoho Interview Experience 4",
        description:
          "On-campus: 90m written (10 C + 10 apti), 6 coding Qs (3 to 4h, TC/SC checked) & 4h Spreadsheet Engine with 6 required features (questions only).",
        pdfFile: "Zoho_Interview_Experience_4.pdf",
        group: "General Interview Experiences",
      },
    ],
  },
  {
    id: "google",
    companyName: "Google",
    order: 15,
    logo: "/images/companies/google.svg",
    description:
      "Google L3/SDE-1, L4/SWE-3, SDE-3, SWE Internship, Apprenticeship, and general interview experiences (questions only).",
    items: [
      // Section 1: L3 / SDE-1 Interview Experiences (4 PDFs)
      {
        id: "google-l3-sde-1-experience-1",
        title: "Google L3 / SDE-1 Interview Experience 1",
        description:
          "Google India L3 (4 rounds, offer accepted): modified Maximum Good Subarray Sum, Googlyness, 2-cut string partition, and 1-removal equal-sum split (questions only).",
        pdfFile: "Google_L3_SDE_1_Interview_Experience_1.pdf",
        group: "L3 / SDE-1 Interview Experiences",
        isFree: true,
      },
      {
        id: "google-l3-sde-1-experience-2",
        title: "Google L3 / SDE-1 Interview Experience 2",
        description:
          "Google India L3 (GHA, OA, phone screen, Googlyness): overlapping employee shift interval timeline and 3 behavioral prompts (questions only).",
        pdfFile: "Google_L3_SDE_1_Interview_Experience_2.pdf",
        group: "L3 / SDE-1 Interview Experiences",
      },
      {
        id: "google-l3-sde-1-experience-3",
        title: "Google L3 / SDE-1 Interview Experience 3",
        description:
          "Careers portal SDE-1 (phone screen + 3 virtual onsite rounds): binary tree LCA, directory structure design, dependency graph, and DP — not selected (questions only).",
        pdfFile: "Google_L3_SDE_1_Interview_Experience_3.pdf",
        group: "L3 / SDE-1 Interview Experiences",
      },
      {
        id: "google-l3-sde-1-experience-4",
        title: "Google L3 / SDE-1 Interview Experience 4",
        description:
          "Bangalore L3 (~3 YOE, 4 onsite rounds, offer): DFS/BFS/hash tables, sliding window/strings, BFS/heaps/matrices, and Googlyness (questions only).",
        pdfFile: "Google_L3_SDE_1_Interview_Experience_4.pdf",
        group: "L3 / SDE-1 Interview Experiences",
      },
      // Section 2: L4 / SWE-3 Interview Experiences (5 PDFs)
      {
        id: "google-l4-swe-3-experience-1",
        title: "Google L4 / SWE-3 Interview Experience 1",
        description:
          "DSA Round 1 (45m): valid binary-tree root in an acyclic graph with 3 progressive coloring and connectivity follow-ups (questions only).",
        pdfFile: "Google_L4_SWE_3_Interview_Experience_1.pdf",
        group: "L4 / SWE-3 Interview Experiences",
      },
      {
        id: "google-l4-swe-3-experience-2",
        title: "Google L4 / SWE-3 Interview Experience 2",
        description:
          "Bangalore onsite (4 technical rounds): shortest word transformation, LCA with missing nodes, movie similarity Top-K, and F1 tyre optimization (questions only).",
        pdfFile: "Google_L4_SWE_3_Interview_Experience_2.pdf",
        group: "L4 / SWE-3 Interview Experiences",
      },
      {
        id: "google-l4-swe-3-experience-3",
        title: "Google L4 / SWE-3 Interview Experience 3",
        description:
          "Bangalore SWE-III / L4 (3.5 YOE, 4 rounds, rejected): dynamic LIS with updates, Googlyness, two-array pair inequality, and pair sum in range (questions only).",
        pdfFile: "Google_L4_SWE_3_Interview_Experience_3.pdf",
        group: "L4 / SWE-3 Interview Experiences",
      },
      {
        id: "google-l4-swe-3-experience-4",
        title: "Google L4 / SWE-3 Interview Experience 4",
        description:
          "Google India L4 (2 virtual rounds, rejected): satellite-image island grid, enclosed-lakes follow-up, and ambiguity handling prompt (questions only).",
        pdfFile: "Google_L4_SWE_3_Interview_Experience_4.pdf",
        group: "L4 / SWE-3 Interview Experiences",
      },
      {
        id: "google-l4-swe-3-experience-5",
        title: "Google L4 / SWE-3 Interview Experience 5",
        description:
          "SWE-III phone screen: complete problem spec for minimum moves to reach every node in a power-constrained undirected graph (questions only).",
        pdfFile: "Google_L4_SWE_3_Interview_Experience_5.pdf",
        group: "L4 / SWE-3 Interview Experiences",
      },
      // Section 3: SDE-3 Interview Experiences (1 PDF)
      {
        id: "google-sde-3-experience-1",
        title: "Google SDE-3 Interview Experience 1",
        description:
          "Bengaluru offline coding round: lexicographically smallest cycle path of exact length k in a 2D blocked/free grid (questions only).",
        pdfFile: "Google_SDE_3_Interview_Experience_1.pdf",
        group: "SDE-3 Interview Experiences",
      },
      // Section 4: SWE Internship Interview Experiences (1 PDF)
      {
        id: "google-swe-intern-experience-1",
        title: "Google SWE Internship Interview Experience 1",
        description:
          "Remote SWE Intern (3 rounds, selected): telephonic review, custom string/array filtering, graph traversal, and grid optimization with follow-up (questions only).",
        pdfFile: "Google_SWE_Intern_Interview_Experience_1.pdf",
        group: "SWE Internship Interview Experiences",
      },
      // Section 5: Apprenticeship Interview Experiences (1 PDF)
      {
        id: "google-apprenticeship-experience-1",
        title: "Google Apprenticeship Interview Experience 1",
        description:
          "Software Application & Development Apprentice (selected): 120m OA (3 Qs), HR/product-thinking telephonic round, and 2 live DSA rounds (questions only).",
        pdfFile: "Google_Apprenticeship_Interview_Experience_1.pdf",
        group: "Apprenticeship Interview Experiences",
      },
      // Section 6: Software Engineer (General) Interview Experiences (1 PDF)
      {
        id: "google-swe-general-experience-1",
        title: "Google Software Engineer Interview Experience 1",
        description:
          "Mountain View SWE (not selected): reported interview focus areas and 6 closely related DSA practice problems named by the candidate (questions only).",
        pdfFile: "Google_Software_Engineer_Interview_Experience_1.pdf",
        group: "Software Engineer (General) Interview Experiences",
      },
    ],
  },
  {
    id: "microsoft",
    companyName: "Microsoft",
    order: 16,
    logo: "/images/companies/microsoft.svg",
    description:
      "Microsoft SWE Intern, Software Engineer (L61), and SDE-2 (L62) interview experiences (questions only).",
    items: [
      // Section 1: Software Engineer Intern Interview Experiences (1 PDF — FREE)
      {
        id: "microsoft-swe-intern-experience-1",
        title: "Microsoft SWE Intern Interview Experience 1",
        description:
          "Campus hiring India (OA + 3 rounds, rejected): grid optimization, Longest Subarray with Consecutive Elements, Reverse LL, Open the Lock, trees, and Gas Station (questions only).",
        pdfFile: "Microsoft_SWE_Intern_Interview_Experience_1.pdf",
        group: "Software Engineer Intern Interview Experiences",
        isFree: true,
      },
      // Section 2: Software Engineer Interview Experiences (2 PDFs)
      {
        id: "microsoft-swe-experience-1",
        title: "Microsoft Software Engineer Interview Experience 1",
        description:
          "L61 HackerRank live coding (45m, rejected): Alien Dictionary character ordering and invalid-prefix edge case (questions only).",
        pdfFile: "Microsoft_Software_Engineer_Interview_Experience_1.pdf",
        group: "Software Engineer Interview Experiences",
      },
      {
        id: "microsoft-swe-experience-2",
        title: "Microsoft Software Engineer Interview Experience 2",
        description:
          "4 YOE (OA + DSA + LLD + HLD, cleared waiting HM): Max XOR, Buy Flowers, Chart Intersections, Spotify LLD, and URL Shortener HLD (questions only).",
        pdfFile: "Microsoft_Software_Engineer_Interview_Experience_2.pdf",
        group: "Software Engineer Interview Experiences",
      },
      // Section 3: SDE-2 / Software Engineer 2 Interview Experiences (5 PDFs)
      {
        id: "microsoft-sde-2-experience-1",
        title: "Microsoft SDE-2 Interview Experience 1",
        description:
          "3+ YOE (3 virtual rounds, rejected): Notification System HLD, RBAC LLD & evaluateAccess, K-distinct substring, and binary tree path directions (questions only).",
        pdfFile: "Microsoft_SDE_2_Interview_Experience_1.pdf",
        group: "SDE-2 / Software Engineer 2 Interview Experiences",
      },
      {
        id: "microsoft-sde-2-experience-2",
        title: "Microsoft SDE-2 Interview Experience 2",
        description:
          "3+ YOE (HM + OOD + 3 DSA, rejected): Attack Path System OOD, Max Consecutive Ones III, Burn Binary Tree, and K-second message filter (questions only).",
        pdfFile: "Microsoft_SDE_2_Interview_Experience_2.pdf",
        group: "SDE-2 / Software Engineer 2 Interview Experiences",
      },
      {
        id: "microsoft-sde-2-experience-3",
        title: "Microsoft SDE-2 Interview Experience 3",
        description:
          "L62 (4 rounds, selected): Decode String, project architecture HLD, database backup retention system, and Combination Sum + behavioral (questions only).",
        pdfFile: "Microsoft_SDE_2_Interview_Experience_3.pdf",
        group: "SDE-2 / Software Engineer 2 Interview Experiences",
      },
      {
        id: "microsoft-sde-2-experience-4",
        title: "Microsoft SDE-2 Interview Experience 4",
        description:
          "L62 India (6+ YOE, 4 rounds, positive): LRU Cache LLD, URL Shortener HLD, Data Telemetry System, Car Parking System, DB/SQL, and HM (questions only).",
        pdfFile: "Microsoft_SDE_2_Interview_Experience_4.pdf",
        group: "SDE-2 / Software Engineer 2 Interview Experiences",
      },
      {
        id: "microsoft-sde-2-experience-5",
        title: "Microsoft SDE-2 Interview Experience 5",
        description:
          "Virtual 50m round (rejected): Koko Eating Bananas (live run in JS) and Design Chess from scratch including classes, DB, and architecture (questions only).",
        pdfFile: "Microsoft_SDE_2_Interview_Experience_5.pdf",
        group: "SDE-2 / Software Engineer 2 Interview Experiences",
      },
    ],
  },
  {
    id: "adobe",
    companyName: "Adobe",
    order: 17,
    logo: "/images/companies/adobe.svg",
    description:
      "Adobe Product Intern, CS1, MTS / MTS-2, and SDE-3 interview experiences (questions only).",
    items: [
      // Section 1: Product Intern Interview Experiences (1 PDF — FREE)
      {
        id: "adobe-product-intern-experience-1",
        title: "Adobe Product Intern Interview Experience 1",
        description:
          "OA (3 coding + Prob/Stat & aptitude MCQs) and technical round covering project architecture, API design, cycle detection, and merge sorted lists (questions only).",
        pdfFile: "Adobe_Product_Intern_Interview_Experience_1.pdf",
        group: "Product Intern Interview Experiences",
        isFree: true,
      },
      // Section 2: CS1 Interview Experiences (2 PDFs)
      {
        id: "adobe-cs1-experience-1",
        title: "Adobe CS1 Interview Experience 1",
        description:
          "Bangalore drive (4 rounds, pending): cache design, Count/Asteroid Collisions, idempotency, SQL, behavioral, and Director sales HLD (questions only).",
        pdfFile: "Adobe_CS1_Interview_Experience_1.pdf",
        group: "CS1 Interview Experiences",
      },
      {
        id: "adobe-cs1-experience-2",
        title: "Adobe CS1 Interview Experience 2",
        description:
          "CS1 Java Backend (2 rounds): Task Scheduler, Meeting Rooms II, Kafka/HTTP, Longest Self-Contained Substring, and File Processing LLD (questions only).",
        pdfFile: "Adobe_CS1_Interview_Experience_2.pdf",
        group: "CS1 Interview Experiences",
      },
      // Section 3: MTS Interview Experiences (3 PDFs)
      {
        id: "adobe-mts-experience-1",
        title: "Adobe MTS Interview Experience 1",
        description:
          "MTS C++ (3.4 YOE, 2 rounds, rejected): Symmetrical Tree, C++ OOP/memory debugging, 2 puzzles, Singleton, and Smart Pointers LLD (questions only).",
        pdfFile: "Adobe_MTS_Interview_Experience_1.pdf",
        group: "MTS Interview Experiences",
      },
      {
        id: "adobe-mts-experience-2",
        title: "Adobe MTS Interview Experience 2",
        description:
          "Remote 50m technical round (medium, no update): Subarray Product Less Than K (questions only).",
        pdfFile: "Adobe_MTS_Interview_Experience_2.pdf",
        group: "MTS Interview Experiences",
      },
      {
        id: "adobe-mts-experience-3",
        title: "Adobe MTS Interview Experience 3",
        description:
          "MTS-2 Backend Java (4 rounds, rejected): Merge Intervals, LFU Cache, rate limiter, sparse matrix, Java concurrency, URL Shortener, and BST flip (questions only).",
        pdfFile: "Adobe_MTS_Interview_Experience_3.pdf",
        group: "MTS Interview Experiences",
      },
      // Section 4: SDE-3 Interview Experiences (1 PDF)
      {
        id: "adobe-sde-3-experience-1",
        title: "Adobe SDE-3 Interview Experience 1",
        description:
          "5+ YOE (4 remote rounds, selected): Nested List Weight Sum, Valid Palindrome III, LLD, Better Compression, Compare Version Numbers, and LRU Cache (questions only).",
        pdfFile: "Adobe_SDE_3_Interview_Experience_1.pdf",
        group: "SDE-3 Interview Experiences",
      },
    ],
  },
  {
    id: "flipkart",
    companyName: "Flipkart",
    order: 18,
    logo: "/images/companies/flipkart.svg",
    description:
      "Flipkart SDE Intern, SDE-2, and Senior Software Engineer interview experiences (questions only).",
    items: [
      // Section 1: SDE Intern Interview Experiences (2 PDFs — 1st FREE)
      {
        id: "flipkart-sde-intern-experience-1",
        title: "Flipkart SDE Intern Interview Experience 1",
        description:
          "GRiD 8.0 (OA + Tech + TM, not selected): array queries, consecutive duplicates, BST path, heaps/trees, BookMyShow MVP LLD, ACID, and TTL (questions only).",
        pdfFile: "Flipkart_SDE_Intern_Interview_Experience_1.pdf",
        group: "SDE Intern Interview Experiences",
        isFree: true,
      },
      {
        id: "flipkart-sde-intern-experience-2",
        title: "Flipkart SDE Intern Interview Experience 2",
        description:
          "India campus (OA + 2 Tech + Final): sliding window max/min, O(1) add/delete/getRandom structure, tree problem, projects, and behavioral (questions only).",
        pdfFile: "Flipkart_SDE_Intern_Interview_Experience_2.pdf",
        group: "SDE Intern Interview Experiences",
      },
      // Section 2: SDE-2 Interview Experiences (5 PDFs)
      {
        id: "flipkart-sde-2-experience-1",
        title: "Flipkart SDE-2 Interview Experience 1",
        description:
          "In-person drive (selected): graph/Trie OA, BNPL machine coding & review, House Robber IV, Zigzag Level Order, and microservice HLD/HM (questions only).",
        pdfFile: "Flipkart_SDE_2_Interview_Experience_1.pdf",
        group: "SDE-2 Interview Experiences",
      },
      {
        id: "flipkart-sde-2-experience-2",
        title: "Flipkart SDE-2 Interview Experience 2",
        description:
          "4.3 YOE (5 rounds, selected): full BNPL API spec & concurrency review, Cherry Pickup II, Max Width of BT, Flash Sale HLD, and HM (questions only).",
        pdfFile: "Flipkart_SDE_2_Interview_Experience_2.pdf",
        group: "SDE-2 Interview Experiences",
      },
      {
        id: "flipkart-sde-2-experience-3",
        title: "Flipkart SDE-2 Interview Experience 3",
        description:
          "4 rounds (selected): Online Auction System spec, Trim BST, Trapping Rainwater, Spotify Top Trending LLD+HLD, and HM (questions only).",
        pdfFile: "Flipkart_SDE_2_Interview_Experience_3.pdf",
        group: "SDE-2 Interview Experiences",
      },
      {
        id: "flipkart-sde-2-experience-4",
        title: "Flipkart SDE-2 Interview Experience 4",
        description:
          "4.3 YOE (5 rounds, selected): Zoomcar rental MC & concurrency review, Floyd-Warshall, Binary Subarrays With Sum, Event Ticket Booking HLD, and HM (questions only).",
        pdfFile: "Flipkart_SDE_2_Interview_Experience_4.pdf",
        group: "SDE-2 Interview Experiences",
      },
      {
        id: "flipkart-sde-2-experience-5",
        title: "Flipkart SDE-2 Interview Experience 5",
        description:
          "3-4 YOE (HLD pending): product-specific BNPL machine coding, N Meetings in One Room, and Longest Repeating Character Replacement (questions only).",
        pdfFile: "Flipkart_SDE_2_Interview_Experience_5.pdf",
        group: "SDE-2 Interview Experiences",
      },
      // Section 3: Senior Software Engineer Interview Experiences (1 PDF)
      {
        id: "flipkart-senior-se-experience-1",
        title: "Flipkart Senior Software Engineer Interview Experience 1",
        description:
          "6 YOE (3 rounds, rejected): Food Delivery Service MC (90m), Course Schedule II, Boundary Traversal of BT, and distributed Rate Limiter HLD (questions only).",
        pdfFile: "Flipkart_Senior_SE_Interview_Experience_1.pdf",
        group: "Senior Software Engineer Interview Experiences",
      },
    ],
  },
  {
    id: "goldman-sachs",
    companyName: "Goldman Sachs",
    order: 19,
    logo: "/images/companies/goldman-sachs.svg",
    description:
      "Goldman Sachs Intern / Summer Analyst, Associate, and SWE CoderPad interview experiences (questions only).",
    items: [
      // Section 1: Intern / Summer Analyst Interview Experiences (2 PDFs — 1st FREE)
      {
        id: "goldman-sachs-intern-experience-1",
        title: "Goldman Sachs Intern Interview Experience 1",
        description:
          "India fresher intern (PPO): OA (3 coding + 10 MCQs), Parking Lot LLD (Builder), projects/CS/puzzle, and MST weight on paper (questions only).",
        pdfFile: "Goldman_Sachs_Intern_Interview_Experience_1.pdf",
        group: "Intern / Summer Analyst Interview Experiences",
        isFree: true,
      },
      {
        id: "goldman-sachs-intern-experience-2",
        title: "Goldman Sachs Intern Interview Experience 2",
        description:
          "Summer Analyst on-campus (Bengaluru): HackerRank OA, Parking Garage, 25 Horses Puzzle, DBMS/SQL vs NoSQL, and Autocomplete (questions only).",
        pdfFile: "Goldman_Sachs_Intern_Interview_Experience_2.pdf",
        group: "Intern / Summer Analyst Interview Experiences",
      },
      // Section 2: Associate Interview Experiences (8 PDFs)
      {
        id: "goldman-sachs-associate-experience-1",
        title: "Goldman Sachs Associate Interview Experience 1",
        description:
          "CoderPad + DSA: Trapping Rain Water, Count Inversions, Expiring Key-Value Store (TTL), and expected powered substations in a tree (questions only).",
        pdfFile: "Goldman_Sachs_Associate_Interview_Experience_1.pdf",
        group: "Associate Interview Experiences",
      },
      {
        id: "goldman-sachs-associate-experience-2",
        title: "Goldman Sachs Associate Interview Experience 2",
        description:
          "Bengaluru (3 rounds, no offer): Trapping Rain Water, LRU Cache, First Missing Positive, OS/CN/OOP, SQL window functions, puzzles, and HR (questions only).",
        pdfFile: "Goldman_Sachs_Associate_Interview_Experience_2.pdf",
        group: "Associate Interview Experiences",
      },
      {
        id: "goldman-sachs-associate-experience-3",
        title: "Goldman Sachs Associate Interview Experience 3",
        description:
          "CoderPad + Superday (not selected): Shortest Path in Binary Matrix, Notification Deduplication design (10k/s), and Min Size Subarray Sum (questions only).",
        pdfFile: "Goldman_Sachs_Associate_Interview_Experience_3.pdf",
        group: "Associate Interview Experiences",
      },
      {
        id: "goldman-sachs-associate-experience-4",
        title: "Goldman Sachs Associate Interview Experience 4",
        description:
          "3.3 YOE (OA + DSA + Superday): pow(base, exp), digit-letter combinations, Elasticsearch internals, Deployment Order, 24h max txns, and Notification HLD (questions only).",
        pdfFile: "Goldman_Sachs_Associate_Interview_Experience_4.pdf",
        group: "Associate Interview Experiences",
      },
      {
        id: "goldman-sachs-associate-experience-5",
        title: "Goldman Sachs Associate Interview Experience 5",
        description:
          "OA (2 string Qs) + CoderPad: Permutations of a String, Lexicographically Smallest String After Reverse II, and Highest Repeated Letters Word (questions only).",
        pdfFile: "Goldman_Sachs_Associate_Interview_Experience_5.pdf",
        group: "Associate Interview Experiences",
      },
      {
        id: "goldman-sachs-associate-experience-6",
        title: "Goldman Sachs Associate Interview Experience 6",
        description:
          "5-round process scope: CoderPad live coding, DSA, practical SE Principles, System Design, and Hiring Manager round (questions only).",
        pdfFile: "Goldman_Sachs_Associate_Interview_Experience_6.pdf",
        group: "Associate Interview Experiences",
      },
      {
        id: "goldman-sachs-associate-experience-7",
        title: "Goldman Sachs Associate Interview Experience 7",
        description:
          "Associate SWE Superday (3 rounds, not selected): Search 2D Matrix, Insert/Delete/GetRandom O(1), Min Path Sum, LFU Cache, and URL Shortener HLD (questions only).",
        pdfFile: "Goldman_Sachs_Associate_Interview_Experience_7.pdf",
        group: "Associate Interview Experiences",
      },
      {
        id: "goldman-sachs-associate-experience-8",
        title: "Goldman Sachs Associate Interview Experience 8",
        description:
          "Selected (OA + CoderPad + 4-round Superday): Kadane/Jump/Meetings, Median of 2 Sorted, 25 Horses, LRU, Stock Brokerage HLD, H-Index II, and Portfolio HLD (questions only).",
        pdfFile: "Goldman_Sachs_Associate_Interview_Experience_8.pdf",
        group: "Associate Interview Experiences",
      },
      // Section 3: Software Engineer Interview Experiences (1 PDF)
      {
        id: "goldman-sachs-swe-experience-1",
        title: "Goldman Sachs SWE Interview Experience 1",
        description:
          "CoderPad round: First Non-Repeating Character (with example) and Optimal Path — Rock Collection (questions only).",
        pdfFile: "Goldman_Sachs_SWE_Interview_Experience_1.pdf",
        group: "Software Engineer Interview Experiences",
      },
    ],
  },
  {
    id: "apple",
    companyName: "Apple",
    order: 20,
    logo: "/images/companies/apple.svg",
    description:
      "Apple Internship, SDE-1, Java/Spring Boot, and SDE-3 interview experiences (questions only).",
    items: [
      // Section 1: Internship Interview Experiences (3 PDFs — 1st FREE)
      {
        id: "apple-intern-experience-1",
        title: "Apple Intern Interview Experience 1",
        description:
          "SWE Intern (2 rounds, offer): Rotated Search, Merge Intervals, Longest Consecutive, Min Stack, OS/CN, and Collaboration/Invention/Results (questions only).",
        pdfFile: "Apple_Intern_Interview_Experience_1.pdf",
        group: "Internship Interview Experiences",
        isFree: true,
      },
      {
        id: "apple-intern-experience-2",
        title: "Apple Intern Interview Experience 2",
        description:
          "WTE Cellular Software & ML Intern (on-campus, 45m): Number of 1 Bits, project deep dive, precision/recall, training speed, and Siri product Q (questions only).",
        pdfFile: "Apple_Intern_Interview_Experience_2.pdf",
        group: "Internship Interview Experiences",
      },
      {
        id: "apple-intern-experience-3",
        title: "Apple Intern Interview Experience 3",
        description:
          "Reliability Engineering IS&T Intern (2 rounds, selected): Search X, Merge K Lists, Combination Sum, LRU Cache, DNS/CPU caches, and behavioral (questions only).",
        pdfFile: "Apple_Intern_Interview_Experience_3.pdf",
        group: "Internship Interview Experiences",
      },
      // Section 2: SDE-1 Interview Experiences (1 PDF)
      {
        id: "apple-sde-1-experience-1",
        title: "Apple SDE-1 Interview Experience 1",
        description:
          "Fresher SDE-1 (3 rounds, selected): Number of Enclaves, OOP/CN/OS, DBMS/ACID/PostgreSQL, MVC, 35m project dive, and HR (questions only).",
        pdfFile: "Apple_SDE_1_Interview_Experience_1.pdf",
        group: "SDE-1 Interview Experiences",
      },
      // Section 3: Java / Spring Boot Interview Experiences (1 PDF)
      {
        id: "apple-java-sb-experience-1",
        title: "Apple Java Spring Boot Interview Experience 1",
        description:
          "2 rounds completed (3 pending): Time Based Key-Value Store, Spring Boot backend, code review/LLD pattern, and Ticket Booking HLD (questions only).",
        pdfFile: "Apple_Java_Spring_Boot_Interview_Experience_1.pdf",
        group: "Java / Spring Boot Engineer Interview Experiences",
      },
      // Section 4: SDE-3 Interview Experiences (1 PDF)
      {
        id: "apple-sde-3-experience-1",
        title: "Apple SDE-3 Interview Experience 1",
        description:
          "Java/Spring Boot/Kafka/Redis (R1 & R2 cleared): 8-test-case Java project, Kafka consumer-down backlog scenario, and Sliding Window Rate Limiter (questions only).",
        pdfFile: "Apple_SDE_3_Interview_Experience_1.pdf",
        group: "SDE-3 Interview Experiences",
      },
    ],
  },
  {
    id: "salesforce",
    companyName: "Salesforce",
    order: 21,
    logo: "/images/companies/salesforce.svg",
    description:
      "Salesforce AMTS, MTS, SDE-2, SWE, SMTS / Senior SE, and TSE interview experiences (questions only).",
    items: [
      // Section 1: AMTS Interview Experiences (2 PDFs — 1st FREE)
      {
        id: "salesforce-amts-experience-1",
        title: "Salesforce AMTS Interview Experience 1",
        description:
          "Hyderabad (~1 YOE, offer): Shortest Subarray >= K, repo debugging, Merge Intervals, Kth Largest, graphs, Notification LLD, WAL/SQL, and HM (questions only).",
        pdfFile: "Salesforce_AMTS_Interview_Experience_1.pdf",
        group: "AMTS Interview Experiences",
        isFree: true,
      },
      {
        id: "salesforce-amts-experience-2",
        title: "Salesforce AMTS Interview Experience 2",
        description:
          "Hyderabad off-campus (selected): HackerRank OA, Binary Search, Heap/PQ, Browser Bookmarking LLD, and Senior Director HM (questions only).",
        pdfFile: "Salesforce_AMTS_Interview_Experience_2.pdf",
        group: "AMTS Interview Experiences",
      },
      // Section 2: MTS Interview Experiences (4 PDFs)
      {
        id: "salesforce-mts-experience-1",
        title: "Salesforce MTS Interview Experience 1",
        description:
          "Bangalore (2 YOE, 3 rounds): sliding window Qs, Merge Intervals, BookMyShow LLD, resume/Kafka/DB choices, and AI usage HM (questions only).",
        pdfFile: "Salesforce_MTS_Interview_Experience_1.pdf",
        group: "MTS Interview Experiences",
      },
      {
        id: "salesforce-mts-experience-2",
        title: "Salesforce MTS Interview Experience 2",
        description:
          "5 stages (role closed): Valid Parentheses, 0/1 Knapsack, Max Probability Path, House Robber, LRU Cache, and HM/AI work (questions only).",
        pdfFile: "Salesforce_MTS_Interview_Experience_2.pdf",
        group: "MTS Interview Experiences",
      },
      {
        id: "salesforce-mts-experience-3",
        title: "Salesforce MTS Interview Experience 3",
        description:
          "3 YOE (OA + 4 rounds): At Most K Distinct, Min Platforms, Insert Interval, Min Cost Cut Stick, Course Schedule IV, Ludo LLD, and HM (questions only).",
        pdfFile: "Salesforce_MTS_Interview_Experience_3.pdf",
        group: "MTS Interview Experiences",
      },
      {
        id: "salesforce-mts-experience-4",
        title: "Salesforce MTS Interview Experience 4",
        description:
          "3.5 YOE (HR next): Trapping Rainwater, Palindrome Permutation, AI-assisted debugging OA, N Meetings, 2D Search, Project LLD, and Monitoring HLD (questions only).",
        pdfFile: "Salesforce_MTS_Interview_Experience_4.pdf",
        group: "MTS Interview Experiences",
      },
      // Section 3: SDE-2 Interview Experiences (1 PDF)
      {
        id: "salesforce-sde-2-experience-1",
        title: "Salesforce SDE-2 Interview Experience 1",
        description:
          "Backend Engineer (5 rounds, selected): Sliding Window/Tree DP OA, Min Window, LRU, Java HashMap, Notification LLD, Job Scheduler HLD, and HM (questions only).",
        pdfFile: "Salesforce_SDE_2_Interview_Experience_1.pdf",
        group: "SDE-2 Interview Experiences",
      },
      // Section 4: Software Engineer Interview Experiences (1 PDF)
      {
        id: "salesforce-swe-experience-1",
        title: "Salesforce Software Engineer Interview Experience 1",
        description:
          "OA + AI Assessment + 3 rounds: Single Number II, Palindrome Partitioning II, AI bug-fix, 2D Matrix II, Aggressive Cows, Project LLD, and Monitoring HLD (questions only).",
        pdfFile: "Salesforce_SWE_Interview_Experience_1.pdf",
        group: "Software Engineer Interview Experiences",
      },
      // Section 5: SMTS / Senior Software Engineer Interview Experiences (4 PDFs)
      {
        id: "salesforce-smts-experience-1",
        title: "Salesforce SMTS Interview Experience 1",
        description:
          "Bangalore (4 rounds, selected): Vertical Order Traversal, Meeting Rooms II, News Alert LLD, Uber HLD, and onsite HM (questions only).",
        pdfFile: "Salesforce_SMTS_Interview_Experience_1.pdf",
        group: "SMTS / Senior Software Engineer Interview Experiences",
      },
      {
        id: "salesforce-smts-experience-2",
        title: "Salesforce SMTS Interview Experience 2",
        description:
          "Senior SE (6y 9m, 5 rounds): bitmask OA, shortest-distance paths, Connect Four LLD, Notification/Kafka HLD, string hashing, and Temporal (questions only).",
        pdfFile: "Salesforce_SMTS_Interview_Experience_2.pdf",
        group: "SMTS / Senior Software Engineer Interview Experiences",
      },
      {
        id: "salesforce-smts-experience-3",
        title: "Salesforce SMTS Interview Experience 3",
        description:
          "5+ YOE (4 rounds): Min Window words, Permutations, Asteroid Collision, Furthest Reachable Mountain, Elevator LLD, and HM (questions only).",
        pdfFile: "Salesforce_SMTS_Interview_Experience_3.pdf",
        group: "SMTS / Senior Software Engineer Interview Experiences",
      },
      {
        id: "salesforce-smts-experience-4",
        title: "Salesforce SMTS Interview Experience 4",
        description:
          "5+ YOE (5 rounds, selected): microservices HLD, Max of Mins, Sliding Window Max, Grafana observability HLD, Inbox/Outbox, and onsite HM (questions only).",
        pdfFile: "Salesforce_SMTS_Interview_Experience_4.pdf",
        group: "SMTS / Senior Software Engineer Interview Experiences",
      },
      // Section 6: Technical Support Engineer Interview Experiences (1 PDF)
      {
        id: "salesforce-tse-experience-1",
        title: "Salesforce TSE Interview Experience 1",
        description:
          "Hyderabad in-person drive (2+ YOE, no OA): live Java code review, production failure identification, and missing error-handling implementation (questions only).",
        pdfFile: "Salesforce_TSE_Interview_Experience_1.pdf",
        group: "Technical Support Engineer Interview Experiences",
      },
    ],
  },
  {
    id: "oracle",
    companyName: "Oracle",
    order: 22,
    logo: "/images/companies/oracle.svg",
    description:
      "Oracle SDE / IC2, IC3, and SMTS / Senior SE (incl. OCI) interview experiences (questions only).",
    items: [
      // Section 1: SDE / IC2 Interview Experiences (3 PDFs — 1st FREE)
      {
        id: "oracle-sde-experience-1",
        title: "Oracle SDE Interview Experience 1",
        description:
          "4 rounds: Split Array Largest Sum, Aggressive Cows, transactional KV store, Sort 0/1, Two Ropes, Java HashMap keys, 3-VM sharing, and Bar Raiser (questions only).",
        pdfFile: "Oracle_SDE_Interview_Experience_1.pdf",
        group: "SDE / IC2 Interview Experiences",
        isFree: true,
      },
      {
        id: "oracle-sde-experience-2",
        title: "Oracle SDE Interview Experience 2",
        description:
          "IC2 OCI (3 YOE, 5 rounds, selected): House Robber, Transactional KV Store (LRU/LFU/TTL), Circular Queue, and task scheduling DP (questions only).",
        pdfFile: "Oracle_SDE_Interview_Experience_2.pdf",
        group: "SDE / IC2 Interview Experiences",
      },
      {
        id: "oracle-sde-experience-3",
        title: "Oracle SDE Interview Experience 3",
        description:
          "Software Engineer (5 rounds): CI/CD, Cheapest Flights Within K Stops, Java/SQL, Log Ingestion HLD, JWT/Auth, and microservices (questions only).",
        pdfFile: "Oracle_SDE_Interview_Experience_3.pdf",
        group: "SDE / IC2 Interview Experiences",
      },
      // Section 2: IC3 Interview Experiences (3 PDFs)
      {
        id: "oracle-ic3-experience-1",
        title: "Oracle IC3 Interview Experience 1",
        description:
          "Round 1 coding: build an N-ary tree from a balanced-parentheses string (()()(())) (questions only).",
        pdfFile: "Oracle_IC3_Interview_Experience_1.pdf",
        group: "IC3 Interview Experiences",
      },
      {
        id: "oracle-ic3-experience-2",
        title: "Oracle IC3 Interview Experience 2",
        description:
          "5 rounds (no offer): Course Schedule II, Insert Interval, LFU Cache, Design Hit Counter, Browser History, and URL Shortener HLD (questions only).",
        pdfFile: "Oracle_IC3_Interview_Experience_2.pdf",
        group: "IC3 Interview Experiences",
      },
      {
        id: "oracle-ic3-experience-3",
        title: "Oracle IC3 Interview Experience 3",
        description:
          "Oracle Health Bangalore (5 YOE, HackerRank screen): Remove Adjacent Duplicates II and consecutive full-attendance days (questions only).",
        pdfFile: "Oracle_IC3_Interview_Experience_3.pdf",
        group: "IC3 Interview Experiences",
      },
      // Section 3: SMTS / Senior Software Engineer Interview Experiences (5 PDFs)
      {
        id: "oracle-smts-experience-1",
        title: "Oracle SMTS Interview Experience 1",
        description:
          "Oracle Cloud Senior SE (6y 8m, 4 rounds): Next Greater Element, Message Scheduler HLD, Bar Raiser, and deep ping/ICMP/Linux HM (questions only).",
        pdfFile: "Oracle_SMTS_Interview_Experience_1.pdf",
        group: "SMTS / Senior Software Engineer Interview Experiences",
      },
      {
        id: "oracle-smts-experience-2",
        title: "Oracle SMTS Interview Experience 2",
        description:
          "IC3 / SMTS Bangalore (5+ YOE, 5 rounds): Kth Smallest BST, repo debugging, Ship Jobs K batches, Thread-Safe Queue, data modeling, and XSS/SQLi (questions only).",
        pdfFile: "Oracle_SMTS_Interview_Experience_2.pdf",
        group: "SMTS / Senior Software Engineer Interview Experiences",
      },
      {
        id: "oracle-smts-experience-3",
        title: "Oracle SMTS Interview Experience 3",
        description:
          "Backend & Data SMTS (4 YOE, 5 rounds): Top K URLs stream, Flink vs Spark, Longest Subarray K, Count Inversions, and error-log monitor HLD (questions only).",
        pdfFile: "Oracle_SMTS_Interview_Experience_3.pdf",
        group: "SMTS / Senior Software Engineer Interview Experiences",
      },
      {
        id: "oracle-smts-experience-4",
        title: "Oracle SMTS Interview Experience 4",
        description:
          "4 YOE (5 stages): Min Window Substring, Java LLD, Banking System LLD, Kafka/streaming HM, and multithreading Bar Raiser (questions only).",
        pdfFile: "Oracle_SMTS_Interview_Experience_4.pdf",
        group: "SMTS / Senior Software Engineer Interview Experiences",
      },
      {
        id: "oracle-smts-experience-5",
        title: "Oracle SMTS Interview Experience 5",
        description:
          "OCI (5 stages): two-stack brackets, retail AI chatbot HLD, Unix tail, Course Schedule II, and Disaster Recovery HLD (questions only).",
        pdfFile: "Oracle_SMTS_Interview_Experience_5.pdf",
        group: "SMTS / Senior Software Engineer Interview Experiences",
      },
    ],
  },
  {
    id: "cisco",
    companyName: "Cisco",
    order: 23,
    logo: "/images/companies/cisco.svg",
    description:
      "Cisco SWE Internship, SDE-1 / SDE, and Senior Software Engineer interview experiences (questions only).",
    items: [
      // Section 1: SWE Internship Interview Experiences (4 PDFs — 1st FREE)
      {
        id: "cisco-swe-intern-experience-1",
        title: "Cisco SWE Intern Interview Experience 1",
        description:
          "Bengaluru campus (6M intern -> PPO): Snake & Ladders OA, Binary Tree LCA (LC 236), data-format transform HLD, and HR/leadership (questions only).",
        pdfFile: "Cisco_SWE_Intern_Interview_Experience_1.pdf",
        group: "SWE Internship Interview Experiences",
        isFree: true,
      },
      {
        id: "cisco-swe-intern-experience-2",
        title: "Cisco SWE Intern Interview Experience 2",
        description:
          "New Delhi campus (3 rounds, easy): Detect Linked List Cycle, OS/DBMS/CN/AI basics, managerial, and HR (questions only).",
        pdfFile: "Cisco_SWE_Intern_Interview_Experience_2.pdf",
        group: "SWE Internship Interview Experiences",
      },
      {
        id: "cisco-swe-intern-experience-3",
        title: "Cisco SWE Intern Interview Experience 3",
        description:
          "India pre-final year (OA + 2 rounds): 40+ MCQs, Trie, character frequency, OSI/file systems/NIC, and HR/competitors (questions only).",
        pdfFile: "Cisco_SWE_Intern_Interview_Experience_3.pdf",
        group: "SWE Internship Interview Experiences",
      },
      {
        id: "cisco-swe-intern-experience-4",
        title: "Cisco SWE Intern Interview Experience 4",
        description:
          "Bangalore campus (selected): 40 MCQs + 2 DSA, XSS/B-Trees/DBMS, project architecture, MCP/RAG/agentic AI, and HR (questions only).",
        pdfFile: "Cisco_SWE_Intern_Interview_Experience_4.pdf",
        group: "SWE Internship Interview Experiences",
      },
      // Section 2: SDE / SDE-1 Interview Experiences (2 PDFs)
      {
        id: "cisco-sde-experience-1",
        title: "Cisco SDE Interview Experience 1",
        description:
          "SDE-1 (1-2 YOE, offer accepted): Longest Substring, Merge Intervals, Number of Islands variation, Computer Networks, and behavioral (questions only).",
        pdfFile: "Cisco_SDE_Interview_Experience_1.pdf",
        group: "SDE / SDE-1 Interview Experiences",
      },
      {
        id: "cisco-sde-experience-2",
        title: "Cisco SDE Interview Experience 2",
        description:
          "Go Developer (3+ YOE, 3 rounds, rejected): SSH vs TLS, ACID/JOINs, Max Path Sum, goroutines/channels Fibonacci, and HM (questions only).",
        pdfFile: "Cisco_SDE_Interview_Experience_2.pdf",
        group: "SDE / SDE-1 Interview Experiences",
      },
      // Section 3: Senior Software Engineer Interview Experiences (1 PDF)
      {
        id: "cisco-senior-se-experience-1",
        title: "Cisco Senior Software Engineer Interview Experience 1",
        description:
          "Oranmore (3 rounds, offer declined): Java/OOP/SQL, design patterns, REST/gRPC/GraphQL HLD whiteboard, and IntelliJ code review (questions only).",
        pdfFile: "Cisco_Senior_SE_Interview_Experience_1.pdf",
        group: "Senior Software Engineer Interview Experiences",
      },
    ],
  },
  {
    id: "phonepe",
    companyName: "PhonePe",
    order: 24,
    logo: "/images/companies/phonepe.svg",
    description:
      "PhonePe Backend Engineer and SDE-2 / Software Engineer interview experiences (questions only).",
    items: [
      // Section 1: Backend Engineer Interview Experiences (3 PDFs — 1st FREE)
      {
        id: "phonepe-backend-experience-1",
        title: "PhonePe Backend Engineer Interview Experience 1",
        description:
          "Referral (2 rounds): Customer Issue Resolution machine coding + concurrency review, Most Similar Path in a Graph, and Majority Element II (questions only).",
        pdfFile: "PhonePe_Backend_Interview_Experience_1.pdf",
        group: "Backend Engineer Interview Experiences",
        isFree: true,
      },
      {
        id: "phonepe-backend-experience-2",
        title: "PhonePe Backend Engineer Interview Experience 2",
        description:
          "3-4 YOE (2 rounds, not cleared): 6h Logger Library take-home LLD + live changes, and black-box group testing DSA problem (questions only).",
        pdfFile: "PhonePe_Backend_Interview_Experience_2.pdf",
        group: "Backend Engineer Interview Experiences",
      },
      {
        id: "phonepe-backend-experience-3",
        title: "PhonePe Backend Engineer Interview Experience 3",
        description:
          "5 YOE (4 rounds, rejected): Journey Service MC, Kth Smallest in Sorted Matrix, Evaluate Division, Feature Flag HLD, and HM (questions only).",
        pdfFile: "PhonePe_Backend_Interview_Experience_3.pdf",
        group: "Backend Engineer Interview Experiences",
      },
      // Section 2: SDE-2 / Software Engineer Interview Experiences (4 PDFs)
      {
        id: "phonepe-swe-experience-1",
        title: "PhonePe SWE Interview Experience 1",
        description:
          "SDE-2 Backend (4 rounds, rejected): To-Do List MC (no AI), story-based graph/set DSA, Shazam-like HLD, and HM/on-call/CI-CD (questions only).",
        pdfFile: "PhonePe_SWE_Interview_Experience_1.pdf",
        group: "SDE-2 / Software Engineer Interview Experiences",
      },
      {
        id: "phonepe-swe-experience-2",
        title: "PhonePe SWE Interview Experience 2",
        description:
          "3 YOE Bangalore (4 rounds, selected): PhonePe Wallet MC, Merge Intervals/K-sorted & Gas Station DSA, Stock Exchange HLD+LLD, and HM (questions only).",
        pdfFile: "PhonePe_SWE_Interview_Experience_2.pdf",
        group: "SDE-2 / Software Engineer Interview Experiences",
      },
      {
        id: "phonepe-swe-experience-3",
        title: "PhonePe SWE Interview Experience 3",
        description:
          "6 YOE referral (no AI, waiting): To-Do Task Tracking App MC, Max Sum Non-Adjacent with Gap K, and Min Days for M Bouquets (questions only).",
        pdfFile: "PhonePe_SWE_Interview_Experience_3.pdf",
        group: "SDE-2 / Software Engineer Interview Experiences",
      },
      {
        id: "phonepe-swe-experience-4",
        title: "PhonePe SWE Interview Experience 4",
        description:
          "3y4m Bangalore (4 rounds, selected): PhonePe Wallet MC, Min Window Substring variation & Job Sequencing, Ticket System HLD+LLD, and HM (questions only).",
        pdfFile: "PhonePe_SWE_Interview_Experience_4.pdf",
        group: "SDE-2 / Software Engineer Interview Experiences",
      },
    ],
  },
  {
    id: "linkedin",
    companyName: "LinkedIn",
    order: 25,
    logo: "/images/companies/linkedin.svg",
    description:
      "LinkedIn IC2 / Software Engineer and Senior / Staff Software Engineer interview experiences (questions only).",
    items: [
      // Section 1: IC2 / Software Engineer Interview Experiences (4 PDFs — 1st FREE)
      {
        id: "linkedin-swe-experience-1",
        title: "LinkedIn SWE Interview Experience 1",
        description:
          "IC2 Apps (6 stages, selected): Sqrt(x), Max Subarray/Product, Rotten Oranges, 4-part AI graph coding, Metrics HLD, and Calendaring HLD (questions only).",
        pdfFile: "LinkedIn_SWE_Interview_Experience_1.pdf",
        group: "IC2 / Software Engineer Interview Experiences",
        isFree: true,
      },
      {
        id: "linkedin-swe-experience-2",
        title: "LinkedIn SWE Interview Experience 2",
        description:
          "5 rounds (rejected): feature deep dive, CoderPad AI overlapping intervals, behavioral, Hidden Grid path cost, and 1M QPS NoSQL KV HLD (questions only).",
        pdfFile: "LinkedIn_SWE_Interview_Experience_2.pdf",
        group: "IC2 / Software Engineer Interview Experiences",
      },
      {
        id: "linkedin-swe-experience-3",
        title: "LinkedIn SWE Interview Experience 3",
        description:
          "Phone screen (rejected): isNumber string validation warm-up and Second Minimum in a Tournament Tree (questions only).",
        pdfFile: "LinkedIn_SWE_Interview_Experience_3.pdf",
        group: "IC2 / Software Engineer Interview Experiences",
      },
      {
        id: "linkedin-swe-experience-4",
        title: "LinkedIn SWE Interview Experience 4",
        description:
          "IC2 screening: project discussion, write-back vs write-through cache, process/thread, DB indexing, paging/segmentation, and Unique Paths II (questions only).",
        pdfFile: "LinkedIn_SWE_Interview_Experience_4.pdf",
        group: "IC2 / Software Engineer Interview Experiences",
      },
      // Section 2: Senior / Staff Software Engineer Interview Experiences (2 PDFs)
      {
        id: "linkedin-senior-staff-experience-1",
        title: "LinkedIn Senior / Staff Interview Experience 1",
        description:
          "Staff SE (7 stages): LRU Cache, Max Queue concurrency, 4-part AI data sync, Applied AI / LLM production systems, Rate Limiter HLD, and HM (questions only).",
        pdfFile: "LinkedIn_Senior_Staff_Interview_Experience_1.pdf",
        group: "Senior / Staff Software Engineer Interview Experiences",
      },
      {
        id: "linkedin-senior-staff-experience-2",
        title: "LinkedIn Senior / Staff Interview Experience 2",
        description:
          "Senior SE (6 rounds, not selected): word-distance/parens, Serialize Tree & Distinct Subsequences, 4-part AI LRU+TTL+metrics, and IP-blocking HLD (questions only).",
        pdfFile: "LinkedIn_Senior_Staff_Interview_Experience_2.pdf",
        group: "Senior / Staff Software Engineer Interview Experiences",
      },
    ],
  },
  {
    id: "servicenow",
    companyName: "ServiceNow",
    order: 26,
    logo: "/images/companies/servicenow.svg",
    description:
      "ServiceNow SWE Internship and IC2 / IC3 Software Engineer interview experiences (questions only).",
    items: [
      // Section 1: Software Engineer Intern Interview Experiences (2 PDFs — 1st FREE)
      {
        id: "servicenow-intern-experience-1",
        title: "ServiceNow Intern Interview Experience 1",
        description:
          "Fresher (4 rounds, Medium): OA, Longest Consecutive Sequence, OOP/DBMS/SQL (2nd highest salary, joins, indexing), and HR (questions only).",
        pdfFile: "ServiceNow_Intern_Interview_Experience_1.pdf",
        group: "Software Engineer Intern Interview Experiences",
        isFree: true,
      },
      {
        id: "servicenow-intern-experience-2",
        title: "ServiceNow Intern Interview Experience 2",
        description:
          "4 rounds (withdrew): CAP theorem HLD, Find Peak Element, Sort 0/1/2, Longest Substring, Min Size Subarray Sum, and Docker/Kubernetes (questions only).",
        pdfFile: "ServiceNow_Intern_Interview_Experience_2.pdf",
        group: "Software Engineer Intern Interview Experiences",
      },
      // Section 2: IC2 / IC3 Software Engineer Interview Experiences (3 PDFs)
      {
        id: "servicenow-ic2-experience-1",
        title: "ServiceNow IC2 Interview Experience 1",
        description:
          "Directed graph OA: Strongly Connected Components (mutually reachable groups) plus terminal destination groups follow-up with example (questions only).",
        pdfFile: "ServiceNow_IC2_Interview_Experience_1.pdf",
        group: "IC2 / IC3 Software Engineer Interview Experiences",
      },
      {
        id: "servicenow-ic2-experience-2",
        title: "ServiceNow IC2 Interview Experience 2",
        description:
          "~2 YOE (4-day loop, selected): LRU Cache, sliding window/graph DSA, Food Delivery System LLD (Zomato/Swiggy), and managerial (questions only).",
        pdfFile: "ServiceNow_IC2_Interview_Experience_2.pdf",
        group: "IC2 / IC3 Software Engineer Interview Experiences",
      },
      {
        id: "servicenow-ic3-experience-1",
        title: "ServiceNow IC3 Interview Experience 1",
        description:
          "Senior SE Bengaluru (6 YOE, selected): Max Sum Combination variant, Max Consecutive Ones II, LRU Cache concurrency, and AI/managerial (questions only).",
        pdfFile: "ServiceNow_IC3_Interview_Experience_1.pdf",
        group: "IC2 / IC3 Software Engineer Interview Experiences",
      },
    ],
  },
  {
    id: "uber",
    companyName: "Uber",
    order: 27,
    logo: "/images/companies/uber.svg",
    description:
      "Uber Software Engineer, Uber Freight SWE3, and SDE-2 / SDE-II interview experiences (questions only).",
    items: [
      // Section 1: Software Engineer Interview Experiences (2 PDFs — 1st FREE)
      {
        id: "uber-swe-experience-1",
        title: "Uber SWE Interview Experience 1",
        description:
          "San Francisco (OA + 3 tech + behavioral, accepted): graph-focused DSA loop with related practice problems and behavioral prompt (questions only).",
        pdfFile: "Uber_SWE_Interview_Experience_1.pdf",
        group: "Software Engineer Interview Experiences",
        isFree: true,
      },
      {
        id: "uber-freight-swe3-experience-1",
        title: "Uber Freight SWE3 Interview Experience 1",
        description:
          "4.5+ YOE (3 rounds, waiting): O(N) comfortable riders grouping, basic File System LLD (mkdir/ls/touch/cd/pwd/rm), and URL shortener HLD (questions only).",
        pdfFile: "Uber_Freight_SWE3_Interview_Experience_1.pdf",
        group: "Software Engineer Interview Experiences",
      },
      // Section 2: SDE-2 / SDE-II Interview Experiences (3 PDFs)
      {
        id: "uber-sde-2-experience-1",
        title: "Uber SDE-2 Interview Experience 1",
        description:
          "SDE-2 Backend (6 rounds, not cleared): SJF scheduling, Hit Counter variation, Uber Eats real-time tracking HLD, My Calendar III, and behavioral (questions only).",
        pdfFile: "Uber_SDE_2_Interview_Experience_1.pdf",
        group: "SDE-2 / SDE-II Interview Experiences",
      },
      {
        id: "uber-sde-2-experience-2",
        title: "Uber SDE-2 Interview Experience 2",
        description:
          "SDE-2 referral (6 rounds, rejected): First Unique Number, Hit Counter variation, Gemini-like AI chat HLD, My Calendar I, and behavioral (questions only).",
        pdfFile: "Uber_SDE_2_Interview_Experience_2.pdf",
        group: "SDE-2 / SDE-II Interview Experiences",
      },
      {
        id: "uber-sde-2-experience-3",
        title: "Uber SDE-2 Interview Experience 3",
        description:
          "SDE-II LLD round: Design Uber Black (premium cab hailing) with concurrency, changing allocation rules, lifecycle, surge pricing, and 100K scale (questions only).",
        pdfFile: "Uber_SDE_2_Interview_Experience_3.pdf",
        group: "SDE-2 / SDE-II Interview Experiences",
      },
    ],
  },
  {
    id: "zomato",
    companyName: "Zomato",
    order: 28,
    logo: "/images/companies/zomato.svg",
    description:
      "Zomato SDE Internship and SDE-1 / SDE (including District by Zomato) interview experiences (questions only).",
    items: [
      // Section 1: SDE Intern Interview Experiences (1 PDF — 1st FREE)
      {
        id: "zomato-intern-experience-1",
        title: "Zomato Intern Interview Experience 1",
        description:
          "6M SDE Intern (Gurugram, 4 rounds, offer): Max Frequency Stack, Kafka/MVCC/Redis RDB/Go channels, concurrency-safe agent assignment, and VP round (questions only).",
        pdfFile: "Zomato_Intern_Interview_Experience_1.pdf",
        group: "SDE Intern Interview Experiences",
        isFree: true,
      },
      // Section 2: SDE-1 / SDE Interview Experiences (4 PDFs)
      {
        id: "zomato-sde-1-experience-1",
        title: "Zomato SDE-1 Interview Experience 1",
        description:
          "District by Zomato Backend (Gurugram, 2 rounds, rejected): frequency-capped subarray, PostgreSQL/Kafka/Prometheus, and 3-table paginated API + SQL (questions only).",
        pdfFile: "Zomato_SDE_1_Interview_Experience_1.pdf",
        group: "SDE-1 / SDE Interview Experiences",
      },
      {
        id: "zomato-sde-1-experience-2",
        title: "Zomato SDE-1 Interview Experience 2",
        description:
          "SDE-1 referral (4 rounds, selected): Max Frequency Score of Subarray, Kafka/RabbitMQ, food delivery order HLD, AI backend reliability, and VP round (questions only).",
        pdfFile: "Zomato_SDE_1_Interview_Experience_2.pdf",
        group: "SDE-1 / SDE Interview Experiences",
      },
      {
        id: "zomato-sde-1-experience-3",
        title: "Zomato SDE-1 Interview Experience 3",
        description:
          "1.5 YOE (4 rounds, offer): Friend Circles & redundant edges, online chess schema, Ad Pacing Service HLD, EM, and VP round (questions only).",
        pdfFile: "Zomato_SDE_1_Interview_Experience_3.pdf",
        group: "SDE-1 / SDE Interview Experiences",
      },
      {
        id: "zomato-sde-experience-1",
        title: "Zomato SDE Interview Experience 1",
        description:
          "1-2 YOE (Med-Hard, not selected): deadlock/HTTPS vs WS/OOP/DBMS, Remove K Digits, Food Delivery LLD, and HLD scaling (questions only).",
        pdfFile: "Zomato_SDE_Interview_Experience_1.pdf",
        group: "SDE-1 / SDE Interview Experiences",
      },
    ],
  },
  {
    id: "nvidia",
    companyName: "NVIDIA",
    order: 29,
    logo: "/images/companies/nvidia.svg",
    description:
      "NVIDIA Platform Engineer, Software Solution Engineer, and Senior System Software Engineer interview experiences (questions only).",
    items: [
      // Section 1: Platform / Solutions Engineer Interview Experiences (2 PDFs — 1st FREE)
      {
        id: "nvidia-platform-engineer-experience-1",
        title: "NVIDIA Platform Engineer Interview Experience 1",
        description:
          "10 YOE (5 rounds, selected): Kubernetes architecture/RBAC/OIDC/Vault, multi-cluster Argo CD vs Flux, QoS/eviction troubleshooting, and SRE (questions only).",
        pdfFile: "NVIDIA_Platform_Engineer_Interview_Experience_1.pdf",
        group: "Platform / Solutions Engineer Interview Experiences",
        isFree: true,
      },
      {
        id: "nvidia-solutions-engineer-experience-1",
        title: "NVIDIA Solutions Engineer Interview Experience 1",
        description:
          "Pune (Hard, no offer): Golang Matrix Multiplication coding screen plus two hard role-specific technical problem-solving rounds (questions only).",
        pdfFile: "NVIDIA_Solutions_Engineer_Interview_Experience_1.pdf",
        group: "Platform / Solutions Engineer Interview Experiences",
      },
      // Section 2: Senior System Software Engineer Interview Experiences (2 PDFs)
      {
        id: "nvidia-senior-sse-experience-1",
        title: "NVIDIA Senior SSE Interview Experience 1",
        description:
          "4 rounds (~1.5 mo): C static/volatile/const, BLE digital key, endianness/malloc/printf, ping/OSI/ISR/spinlock, and Linux driver basics (questions only).",
        pdfFile: "NVIDIA_Senior_SSE_Interview_Experience_1.pdf",
        group: "Senior System Software Engineer Interview Experiences",
      },
      {
        id: "nvidia-senior-sse-experience-2",
        title: "NVIDIA Senior SSE Interview Experience 2",
        description:
          "Bangalore (4 rounds, Hard): BLE proximity unlock, memcpy overlap, allocator, Nth from end, ISR vs process sync, and full ping <IP> trace (questions only).",
        pdfFile: "NVIDIA_Senior_SSE_Interview_Experience_2.pdf",
        group: "Senior System Software Engineer Interview Experiences",
      },
    ],
  },
  {
    id: "atlassian",
    companyName: "Atlassian",
    order: 30,
    logo: "/images/companies/atlassian.svg",
    description:
      "Atlassian SDE-2 interview experiences covering Karat, DSA, AI-assisted LLD, HLD, Managerial, and Values rounds (questions only).",
    items: [
      {
        id: "atlassian-sde-2-experience-1",
        title: "Atlassian SDE-2 Interview Experience 1",
        description:
          "India (5 YOE, 6 rounds, offer): Karat 4 SD + word wrap, service latency graph, TDD support ratings, Tagging Service HLD, HM, and Values (questions only).",
        pdfFile: "Atlassian_SDE_2_Interview_Experience_1.pdf",
        group: "SDE-2 Interview Experiences",
        isFree: true,
      },
      {
        id: "atlassian-sde-2-experience-2",
        title: "Atlassian SDE-2 Interview Experience 2",
        description:
          "6 rounds (pending HC): logging DSA+HLD, AI-Agent LLD in large codebase, median/matrix DSA, Top-K HLD & L4/L7 LB, EM, and Values (questions only).",
        pdfFile: "Atlassian_SDE_2_Interview_Experience_2.pdf",
        group: "SDE-2 Interview Experiences",
      },
    ],
  },
  {
    id: "jpmorgan-chase",
    companyName: "JPMorgan Chase",
    order: 31,
    logo: "/images/companies/jpmorgan-chase.svg",
    description:
      "JPMorgan Chase SDE-II and Senior Data Engineer interview experiences (questions only).",
    items: [
      {
        id: "jpmorgan-chase-sde-2-experience-1",
        title: "JPMorgan Chase SDE-II Interview Experience 1",
        description:
          "4 rounds (HM/VPs/SVP): DB sharding/partitioning, Python, Kadane's, RAG pipeline/LangGraph/security, K largest, Merge Sort, CAP, and K8s (questions only).",
        pdfFile: "JPMorgan_Chase_SDE_2_Interview_Experience_1.pdf",
        group: "SDE-II / Data Engineer Interview Experiences",
        isFree: true,
      },
      {
        id: "jpmorgan-chase-senior-de-experience-1",
        title: "JPMorgan Chase Senior DE Interview Experience 1",
        description:
          "Hyderabad (5.5 YOE, offer accepted): Longest Substring, Spark 100GB cluster sizing, AWS/Databricks/Terraform, SQL, and ETL design (questions only).",
        pdfFile: "JPMorgan_Chase_Senior_DE_Interview_Experience_1.pdf",
        group: "SDE-II / Data Engineer Interview Experiences",
      },
    ],
  },
  {
    id: "meta",
    companyName: "Meta",
    order: 32,
    logo: "/images/companies/meta.svg",
    description:
      "Meta Data Engineer interview experience covering SQL, data design, and behavioral rounds (questions only).",
    items: [
      {
        id: "meta-data-engineer-experience-1",
        title: "Meta Data Engineer Interview Experience 1",
        description:
          "London referral (4 rounds, no offer): 8 SQL query topics (retention, consecutive logins, ranking, DAU), 2 data design rounds, and behavioral (questions only).",
        pdfFile: "Meta_Data_Engineer_Interview_Experience_1.pdf",
        group: "Data Engineer Interview Experiences",
        isFree: true,
      },
    ],
  },
  {
    id: "samsung",
    companyName: "Samsung",
    order: 33,
    logo: "/images/companies/samsung.svg",
    description:
      "Samsung SDE-1 on-campus interview experience covering OA, DSA, OS, and DBMS (questions only).",
    items: [
      {
        id: "samsung-sde-1-experience-1",
        title: "Samsung SDE-1 Interview Experience 1",
        description:
          "Bangalore campus (Medium): matrix graph/DP OA, Word Break, Binary Tree LCA II, OS (threads/deadlocks/VM), and DBMS (B+ Tree/ACID/norm) (questions only).",
        pdfFile: "Samsung_SDE_1_Interview_Experience_1.pdf",
        group: "SDE-1 Interview Experiences",
        isFree: true,
      },
    ],
  },
];

/**
 * Returns the item ID of the first PDF in a company section.
 * Applies automatically to all existing and future companies.
 */
export function getCompanyFirstFreeItemId(section: CompanySection): string | null {
  return section.items.find((item) => Boolean(item.pdfFile))?.id ?? null;
}

/**
 * Returns true if a company preparation item is accessible for free
 * (either explicitly marked `isFree` or automatically the first PDF of its company).
 */
export function isCompanyItemFree(
  section: CompanySection,
  item: CompanyPreparationItem
): boolean {
  return Boolean(item.isFree) || item.id === getCompanyFirstFreeItemId(section);
}

/**
 * Base PDF filenames automatically unlocked because they are the first PDF
 * of their respective company in COMPANY_PREPARATION_SECTIONS.
 */
export const COMPANY_FIRST_FREE_PDF_FILES: ReadonlySet<string> = new Set(
  COMPANY_PREPARATION_SECTIONS.map(
    (section) => section.items.find((item) => Boolean(item.pdfFile))?.pdfFile
  ).filter((pdfFile): pdfFile is string => Boolean(pdfFile))
);
