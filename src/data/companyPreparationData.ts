export interface CompanyPreparationItem {
  id: string;
  title: string;
  pdfFile?: string;
  description?: string;
  group?: string;
  isNew?: boolean;
}

export interface CompanySection {
  id: string;
  companyName: string;
  order: number;
  description?: string;
  items: CompanyPreparationItem[];
}

export const COMPANY_PREPARATION_SECTIONS: CompanySection[] = [
  {
    id: "infosys",
    companyName: "Infosys",
    order: 1,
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
      },
      {
        id: "infosys-sp-dse-assessment-8",
        title: "SP/DSE Assessment 8",
        description: "Coding assessment questions on serving coffee in a circular queue, student wait time, freelancer rest days, and secure locker codes.",
        pdfFile: "Infosys_SP_DSE_Assessment_8.pdf",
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
      },
    ],
  },
  {
    id: "tcs-nqt-2027",
    companyName: "TCS NQT - 2027",
    order: 2,
    description: "Topic-wise coding preparation across 13 topics and 144 Java problems.",
    items: [
      {
        id: "tcs-nqt-01-number-logic-and-prime-numbers",
        title: "Number Logic and Prime Numbers",
        description: "18 Java coding problems covering number logic, GCD/LCM, primes, and binary exponentiation.",
        pdfFile: "TCS_NQT_01_Number_Logic_and_Prime_Numbers.pdf",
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
        isNew: true,
      },
      {
        id: "tcs-nqt-interview-2-digital",
        title: "TCS Digital Interview Experience",
        pdfFile: "TCS_NQT_Interview_Experience_2_Digital.pdf",
        group: "Interview Experiences",
        isNew: true,
      },
      {
        id: "tcs-nqt-interview-3-prime",
        title: "TCS Prime Interview Experience",
        pdfFile: "TCS_NQT_Interview_Experience_3_Prime.pdf",
        group: "Interview Experiences",
        isNew: true,
      },
    ],
  },
  {
    id: "ibm",
    companyName: "IBM",
    order: 3,
    description: "IBM campus recruitment assessments and interview experiences.",
    items: [
      {
        id: "ibm-ase-experience-1",
        title: "Associate System Engineer Experience 1",
        description:
          "Online & on-campus coding rounds, AI writing and verbal assessments, and Technical/HR interview for IBM Associate System Engineer (2027 Campus Drive).",
        pdfFile: "IBM_Associate_System_Engineer_Experience_1.pdf",
        group: "Interview Experiences",
        isNew: true,
      },
      {
        id: "ibm-ase-experience-2",
        title: "Associate System Engineer Experience 2",
        description:
          "IBM Consulting 2027 campus drive (Nov 2026) across HackerRank coding/debugging, Knockri behavioural, SHL communication, Technical Interview, and LOI outcome.",
        pdfFile: "IBM_Associate_System_Engineer_Experience_2.pdf",
        group: "Interview Experiences",
        isNew: true,
      },
    ],
  },
];
