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
];
