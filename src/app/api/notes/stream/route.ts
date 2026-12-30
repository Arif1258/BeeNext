import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { isUserActivePlus } from "@/lib/membership";
import { getPrivateCloudNote } from "@/lib/cloudStorage";
import { COMPANY_FIRST_FREE_PDF_FILES } from "@/data/companyPreparationData";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

// PDFs explicitly open to all visitors (logged-out, Normal, and Plus users)
const PUBLIC_FREE_NOTE_PDFS = new Set<string>([
  // First PDF of every Notes section (Sections 1-14)
  "Beginner_Problems.pdf",
  "DBMS/DBMS.pdf",
  "C_Programming/C_Programming.pdf",
  "HTML/HTML.pdf",
  "Node_js/Node_js.pdf",
  "MySQL/MySQL.pdf",
  "Docker/Docker.pdf",
  "Git_and_GitHub/Git_and_GitHub.pdf",
  "SQL_Interview_Questions/SQL_Interview_Questions.pdf",
  "system-design-lld/LLD_01_Introduction_to_LLD.pdf",
  "system-design-hld/HLD_01_Introduction_to_HLD.pdf",
  "quantitative-aptitude/QA_01_Number_System.pdf",
  "logical-reasoning/LR_01_Number_Series.pdf",
  "verbal-ability/VA_01_Parts_of_Speech.pdf",
  // Additional pre-existing free Notes PDFs
  "Greedy_Algorithms.pdf",
  "Operating_Systems/Operating_Systems.pdf",
  // Pre-existing free Company-wise Preparation PDFs
  "company/Infosys_SP_DSE_Assessment_7.pdf",
  "company/Infosys_SP_DSE_Interview_Experience_6.pdf",
  "tcs-nqt/TCS_NQT_01_Number_Logic_and_Prime_Numbers.pdf",
  "ibm/IBM_Associate_System_Engineer_Experience_1.pdf",
]);

// Strict allowlist mapping of all authorized BeeNext PDF notes to relative vault paths
const ALLOWED_NOTE_PDFS: Record<string, string> = {
  // Section 1: DSA Topic Notes (20 dedicated topic PDFs + legacy alias fallbacks)
  "Beginner_Problems.pdf": "Beginner_Problems.pdf",
  "Sorting_Algorithms.pdf": "Sorting_Algorithms.pdf",
  "sorting-mastery.pdf": "Sorting_Algorithms.pdf",
  "Arrays.pdf": "Arrays.pdf",
  "strivers-a2z-dsa-notes.pdf": "Arrays.pdf",
  "Hashing.pdf": "Hashing.pdf",
  "Binary_Search.pdf": "Binary_Search.pdf",
  "Strings_Basic_and_Medium.pdf": "Strings_Basic_and_Medium.pdf",
  "Recursion.pdf": "Recursion.pdf",
  "Linked_List.pdf": "Linked_List.pdf",
  "Bit_Manipulation.pdf": "Bit_Manipulation.pdf",
  "Greedy_Algorithms.pdf": "Greedy_Algorithms.pdf",
  "Sliding_Window_Two_Pointer.pdf": "Sliding_Window_Two_Pointer.pdf",
  "Stack_and_Queues.pdf": "Stack_and_Queues.pdf",
  "Binary_Trees.pdf": "Binary_Trees.pdf",
  "Binary_Search_Trees.pdf": "Binary_Search_Trees.pdf",
  "Heaps.pdf": "Heaps.pdf",
  "Graphs.pdf": "Graphs.pdf",
  "Dynamic_Programming.pdf": "Dynamic_Programming.pdf",
  "dp-mastery.pdf": "Dynamic_Programming.pdf",
  "Tries.pdf": "Tries.pdf",
  "Strings_Advanced_Algorithms.pdf": "Strings_Advanced_Algorithms.pdf",
  "Maths.pdf": "Maths.pdf",

  // Section 2: CS Fundamentals
  "DBMS.pdf": "DBMS/DBMS.pdf",
  "Operating_Systems.pdf": "Operating_Systems/Operating_Systems.pdf",
  "Computer_Networks.pdf": "Computer_Networks/Computer_Networks.pdf",
  "OOPS.pdf": "OOPS/OOPS.pdf",

  // Section 3: Programming Languages
  "C_Programming.pdf": "C_Programming/C_Programming.pdf",
  "C++_Programming.pdf": "C++_Programming/C++_Programming.pdf",
  "C  _Programming.pdf": "C++_Programming/C++_Programming.pdf",
  "Java_Programming.pdf": "Java_Programming/Java_Programming.pdf",
  "Python_Programming.pdf": "Python_Programming/Python_Programming.pdf",

  // Section 4: Frontend Development
  "HTML.pdf": "HTML/HTML.pdf",
  "CSS.pdf": "CSS/CSS.pdf",
  "JavaScript.pdf": "JavaScript/JavaScript.pdf",
  "React.pdf": "React/React.pdf",

  // Section 5: Backend Development
  "Node_js.pdf": "Node_js/Node_js.pdf",
  "Express_js.pdf": "Express_js/Express_js.pdf",
  "Spring_Boot.pdf": "Spring_Boot/Spring_Boot.pdf",

  // Section 6: Database
  "MySQL.pdf": "MySQL/MySQL.pdf",
  "MongoDB.pdf": "MongoDB/MongoDB.pdf",

  // Section 7: DevOps
  "Docker.pdf": "Docker/Docker.pdf",
  "Kubernetes.pdf": "Kubernetes/Kubernetes.pdf",

  // Section 8: Version Control
  "Git_and_GitHub.pdf": "Git_and_GitHub/Git_and_GitHub.pdf",
  // Section 9: SQL Interview & Practice
  "SQL_Interview_Questions.pdf": "SQL_Interview_Questions/SQL_Interview_Questions.pdf",
  "SQL_Practice_Questions_with_Answers.pdf": "sql-practice/SQL_Practice_Questions_with_Answers.pdf",

  // System Design
  "System_Design.pdf": "System_Design/System_Design.pdf",

  // Section 10: System Design - LLD (12 comprehensive topic PDFs)
  "LLD_01_Introduction_to_LLD.pdf": "system-design-lld/LLD_01_Introduction_to_LLD.pdf",
  "LLD_02_SOLID_Principles.pdf": "system-design-lld/LLD_02_SOLID_Principles.pdf",
  "LLD_03_UML_Diagrams.pdf": "system-design-lld/LLD_03_UML_Diagrams.pdf",
  "LLD_04_Creational_Design_Patterns.pdf": "system-design-lld/LLD_04_Creational_Design_Patterns.pdf",
  "LLD_05_Structural_Design_Patterns.pdf": "system-design-lld/LLD_05_Structural_Design_Patterns.pdf",
  "LLD_06_Behavioural_Design_Patterns.pdf": "system-design-lld/LLD_06_Behavioural_Design_Patterns.pdf",
  "LLD_07_Multithreading_and_Concurrency.pdf": "system-design-lld/LLD_07_Multithreading_and_Concurrency.pdf",
  "LLD_08_Dependency_Injection.pdf": "system-design-lld/LLD_08_Dependency_Injection.pdf",
  "LLD_09_Exceptions_and_Error_Handling.pdf": "system-design-lld/LLD_09_Exceptions_and_Error_Handling.pdf",
  "LLD_10_Best_Practices_in_LLD.pdf": "system-design-lld/LLD_10_Best_Practices_in_LLD.pdf",
  "LLD_11_Interview_Case_Studies_Part_1.pdf": "system-design-lld/LLD_11_Interview_Case_Studies_Part_1.pdf",
  "LLD_12_Interview_Case_Studies_Part_2.pdf": "system-design-lld/LLD_12_Interview_Case_Studies_Part_2.pdf",

  // Section 11: System Design - HLD (21 comprehensive topic PDFs)
  "HLD_01_Introduction_to_HLD.pdf": "system-design-hld/HLD_01_Introduction_to_HLD.pdf",
  "HLD_02_Scalability_and_Performance.pdf": "system-design-hld/HLD_02_Scalability_and_Performance.pdf",
  "HLD_03_Networking_Fundamentals.pdf": "system-design-hld/HLD_03_Networking_Fundamentals.pdf",
  "HLD_04_Load_Balancing.pdf": "system-design-hld/HLD_04_Load_Balancing.pdf",
  "HLD_05_Caching.pdf": "system-design-hld/HLD_05_Caching.pdf",
  "HLD_06_Database_Design.pdf": "system-design-hld/HLD_06_Database_Design.pdf",
  "HLD_07_Database_Scaling.pdf": "system-design-hld/HLD_07_Database_Scaling.pdf",
  "HLD_08_Distributed_Systems.pdf": "system-design-hld/HLD_08_Distributed_Systems.pdf",
  "HLD_09_Message_Queues.pdf": "system-design-hld/HLD_09_Message_Queues.pdf",
  "HLD_10_Content_Delivery_Networks.pdf": "system-design-hld/HLD_10_Content_Delivery_Networks.pdf",
  "HLD_11_API_Design.pdf": "system-design-hld/HLD_11_API_Design.pdf",
  "HLD_12_Microservices_Architecture.pdf": "system-design-hld/HLD_12_Microservices_Architecture.pdf",
  "HLD_13_Rate_Limiting.pdf": "system-design-hld/HLD_13_Rate_Limiting.pdf",
  "HLD_14_Distributed_Storage.pdf": "system-design-hld/HLD_14_Distributed_Storage.pdf",
  "HLD_15_Reliability_and_Fault_Tolerance.pdf": "system-design-hld/HLD_15_Reliability_and_Fault_Tolerance.pdf",
  "HLD_16_Security_in_System_Design.pdf": "system-design-hld/HLD_16_Security_in_System_Design.pdf",
  "HLD_17_Monitoring_and_Observability.pdf": "system-design-hld/HLD_17_Monitoring_and_Observability.pdf",
  "HLD_18_System_Design_Estimation.pdf": "system-design-hld/HLD_18_System_Design_Estimation.pdf",
  "HLD_19_Case_Studies_Part_1.pdf": "system-design-hld/HLD_19_Case_Studies_Part_1.pdf",
  "HLD_20_Case_Studies_Part_2.pdf": "system-design-hld/HLD_20_Case_Studies_Part_2.pdf",
  "HLD_21_Case_Studies_Part_3.pdf": "system-design-hld/HLD_21_Case_Studies_Part_3.pdf",

  // Section 12: Quantitative Aptitude (26 PDFs)
  "QA_01_Number_System.pdf": "quantitative-aptitude/QA_01_Number_System.pdf",
  "QA_02_HCF_and_LCM.pdf": "quantitative-aptitude/QA_02_HCF_and_LCM.pdf",
  "QA_03_Simplification_and_Approximation.pdf": "quantitative-aptitude/QA_03_Simplification_and_Approximation.pdf",
  "QA_04_Fractions_and_Decimals.pdf": "quantitative-aptitude/QA_04_Fractions_and_Decimals.pdf",
  "QA_05_Surds_and_Indices.pdf": "quantitative-aptitude/QA_05_Surds_and_Indices.pdf",
  "QA_06_Percentages.pdf": "quantitative-aptitude/QA_06_Percentages.pdf",
  "QA_07_Ratio_and_Proportion.pdf": "quantitative-aptitude/QA_07_Ratio_and_Proportion.pdf",
  "QA_08_Averages.pdf": "quantitative-aptitude/QA_08_Averages.pdf",
  "QA_09_Problems_on_Ages.pdf": "quantitative-aptitude/QA_09_Problems_on_Ages.pdf",
  "QA_10_Profit_Loss_and_Discount.pdf": "quantitative-aptitude/QA_10_Profit_Loss_and_Discount.pdf",
  "QA_11_Simple_and_Compound_Interest.pdf": "quantitative-aptitude/QA_11_Simple_and_Compound_Interest.pdf",
  "QA_12_Mixtures_and_Alligation.pdf": "quantitative-aptitude/QA_12_Mixtures_and_Alligation.pdf",
  "QA_13_Partnership.pdf": "quantitative-aptitude/QA_13_Partnership.pdf",
  "QA_14_Time_and_Work.pdf": "quantitative-aptitude/QA_14_Time_and_Work.pdf",
  "QA_15_Pipes_and_Cisterns.pdf": "quantitative-aptitude/QA_15_Pipes_and_Cisterns.pdf",
  "QA_16_Time_Speed_and_Distance.pdf": "quantitative-aptitude/QA_16_Time_Speed_and_Distance.pdf",
  "QA_17_Problems_on_Trains.pdf": "quantitative-aptitude/QA_17_Problems_on_Trains.pdf",
  "QA_18_Boats_and_Streams.pdf": "quantitative-aptitude/QA_18_Boats_and_Streams.pdf",
  "QA_19_Permutations_and_Combinations.pdf": "quantitative-aptitude/QA_19_Permutations_and_Combinations.pdf",
  "QA_20_Probability.pdf": "quantitative-aptitude/QA_20_Probability.pdf",
  "QA_21_Mensuration.pdf": "quantitative-aptitude/QA_21_Mensuration.pdf",
  "QA_22_Algebra.pdf": "quantitative-aptitude/QA_22_Algebra.pdf",
  "QA_23_Geometry.pdf": "quantitative-aptitude/QA_23_Geometry.pdf",
  "QA_24_Progressions_and_Series.pdf": "quantitative-aptitude/QA_24_Progressions_and_Series.pdf",
  "QA_25_Data_Interpretation.pdf": "quantitative-aptitude/QA_25_Data_Interpretation.pdf",
  "QA_26_Data_Sufficiency.pdf": "quantitative-aptitude/QA_26_Data_Sufficiency.pdf",

  // Section 13: Logical Reasoning (25 PDFs)
  "LR_01_Number_Series.pdf": "logical-reasoning/LR_01_Number_Series.pdf",
  "LR_02_Alphabet_Series.pdf": "logical-reasoning/LR_02_Alphabet_Series.pdf",
  "LR_03_Coding_and_Decoding.pdf": "logical-reasoning/LR_03_Coding_and_Decoding.pdf",
  "LR_04_Blood_Relations.pdf": "logical-reasoning/LR_04_Blood_Relations.pdf",
  "LR_05_Direction_Sense.pdf": "logical-reasoning/LR_05_Direction_Sense.pdf",
  "LR_06_Order_and_Ranking.pdf": "logical-reasoning/LR_06_Order_and_Ranking.pdf",
  "LR_07_Analogy_and_Classification.pdf": "logical-reasoning/LR_07_Analogy_and_Classification.pdf",
  "LR_08_Syllogisms.pdf": "logical-reasoning/LR_08_Syllogisms.pdf",
  "LR_09_Linear_Seating_Arrangements.pdf": "logical-reasoning/LR_09_Linear_Seating_Arrangements.pdf",
  "LR_10_Circular_Seating_Arrangements.pdf": "logical-reasoning/LR_10_Circular_Seating_Arrangements.pdf",
  "LR_11_Logical_Puzzles.pdf": "logical-reasoning/LR_11_Logical_Puzzles.pdf",
  "LR_12_Clocks.pdf": "logical-reasoning/LR_12_Clocks.pdf",
  "LR_13_Calendars.pdf": "logical-reasoning/LR_13_Calendars.pdf",
  "LR_14_Statement_and_Assumptions.pdf": "logical-reasoning/LR_14_Statement_and_Assumptions.pdf",
  "LR_15_Statement_and_Conclusions.pdf": "logical-reasoning/LR_15_Statement_and_Conclusions.pdf",
  "LR_16_Statement_and_Arguments.pdf": "logical-reasoning/LR_16_Statement_and_Arguments.pdf",
  "LR_17_Cause_and_Effect.pdf": "logical-reasoning/LR_17_Cause_and_Effect.pdf",
  "LR_18_Course_of_Action.pdf": "logical-reasoning/LR_18_Course_of_Action.pdf",
  "LR_19_Decision_Making.pdf": "logical-reasoning/LR_19_Decision_Making.pdf",
  "LR_20_Logical_Venn_Diagrams.pdf": "logical-reasoning/LR_20_Logical_Venn_Diagrams.pdf",
  "LR_21_Input_Output_Reasoning.pdf": "logical-reasoning/LR_21_Input_Output_Reasoning.pdf",
  "LR_22_Inequalities.pdf": "logical-reasoning/LR_22_Inequalities.pdf",
  "LR_23_Non_Verbal_Reasoning.pdf": "logical-reasoning/LR_23_Non_Verbal_Reasoning.pdf",
  "LR_24_Cubes_and_Dice.pdf": "logical-reasoning/LR_24_Cubes_and_Dice.pdf",
  "LR_25_Critical_Reasoning.pdf": "logical-reasoning/LR_25_Critical_Reasoning.pdf",

  // Section 14: Verbal Ability (22 PDFs)
  "VA_01_Parts_of_Speech.pdf": "verbal-ability/VA_01_Parts_of_Speech.pdf",
  "VA_02_Tenses.pdf": "verbal-ability/VA_02_Tenses.pdf",
  "VA_03_Articles.pdf": "verbal-ability/VA_03_Articles.pdf",
  "VA_04_Prepositions.pdf": "verbal-ability/VA_04_Prepositions.pdf",
  "VA_05_Subject_Verb_Agreement.pdf": "verbal-ability/VA_05_Subject_Verb_Agreement.pdf",
  "VA_06_Active_and_Passive_Voice.pdf": "verbal-ability/VA_06_Active_and_Passive_Voice.pdf",
  "VA_07_Direct_and_Indirect_Speech.pdf": "verbal-ability/VA_07_Direct_and_Indirect_Speech.pdf",
  "VA_08_Sentence_Correction.pdf": "verbal-ability/VA_08_Sentence_Correction.pdf",
  "VA_09_Error_Spotting.pdf": "verbal-ability/VA_09_Error_Spotting.pdf",
  "VA_10_Sentence_Improvement.pdf": "verbal-ability/VA_10_Sentence_Improvement.pdf",
  "VA_11_Fill_in_the_Blanks.pdf": "verbal-ability/VA_11_Fill_in_the_Blanks.pdf",
  "VA_12_Synonyms_and_Antonyms.pdf": "verbal-ability/VA_12_Synonyms_and_Antonyms.pdf",
  "VA_13_One_Word_Substitution.pdf": "verbal-ability/VA_13_One_Word_Substitution.pdf",
  "VA_14_Idioms_and_Phrases.pdf": "verbal-ability/VA_14_Idioms_and_Phrases.pdf",
  "VA_15_Vocabulary_and_Word_Roots.pdf": "verbal-ability/VA_15_Vocabulary_and_Word_Roots.pdf",
  "VA_16_Spelling_Correction.pdf": "verbal-ability/VA_16_Spelling_Correction.pdf",
  "VA_17_Para_Jumbles.pdf": "verbal-ability/VA_17_Para_Jumbles.pdf",
  "VA_18_Sentence_Completion.pdf": "verbal-ability/VA_18_Sentence_Completion.pdf",
  "VA_19_Cloze_Test.pdf": "verbal-ability/VA_19_Cloze_Test.pdf",
  "VA_20_Reading_Comprehension.pdf": "verbal-ability/VA_20_Reading_Comprehension.pdf",
  "VA_21_Verbal_Analogies.pdf": "verbal-ability/VA_21_Verbal_Analogies.pdf",
  "VA_22_Paragraph_Completion.pdf": "verbal-ability/VA_22_Paragraph_Completion.pdf",

  // Company-wise Preparation
  "Infosys_SP_DSE_Assessment.pdf": "company/Infosys_SP_DSE_Assessment.pdf",
  "Infosys_SP_DSE_Assessment_2.pdf": "company/Infosys_SP_DSE_Assessment_2.pdf",
  "Infosys_SP_DSE_Assessment_3.pdf": "company/Infosys_SP_DSE_Assessment_3.pdf",
  "Infosys_SP_DSE_Assessment_4.pdf": "company/Infosys_SP_DSE_Assessment_4.pdf",
  "Infosys_SP_DSE_Assessment_5.pdf": "company/Infosys_SP_DSE_Assessment_5.pdf",
  "Infosys_SP_DSE_Assessment_6.pdf": "company/Infosys_SP_DSE_Assessment_6.pdf",
  "Infosys_SP_DSE_Assessment_7.pdf": "company/Infosys_SP_DSE_Assessment_7.pdf",
  "Infosys_SP_DSE_Assessment_8.pdf": "company/Infosys_SP_DSE_Assessment_8.pdf",
  "Infosys_SP_DSE_Assessment_9.pdf": "company/Infosys_SP_DSE_Assessment_9.pdf",
  "Infosys_SP_DSE_Assessment_10.pdf": "company/Infosys_SP_DSE_Assessment_10.pdf",
  "Infosys_SP_DSE_Assessment_11.pdf": "company/Infosys_SP_DSE_Assessment_11.pdf",
  "Infosys_SP_DSE_Assessment_12.pdf": "company/Infosys_SP_DSE_Assessment_12.pdf",
  "Infosys_SP_DSE_Assessment_13.pdf": "company/Infosys_SP_DSE_Assessment_13.pdf",
  "Infosys_SP_DSE_Interview_Experience_1.pdf": "company/Infosys_SP_DSE_Interview_Experience_1.pdf",
  "Infosys_SP_DSE_Interview_Experience_2.pdf": "company/Infosys_SP_DSE_Interview_Experience_2.pdf",
  "Infosys_SP_DSE_Interview_Experience_3.pdf": "company/Infosys_SP_DSE_Interview_Experience_3.pdf",
  "Infosys_SP_DSE_Interview_Experience_4.pdf": "company/Infosys_SP_DSE_Interview_Experience_4.pdf",
  "Infosys_SP_DSE_Interview_Experience_5.pdf": "company/Infosys_SP_DSE_Interview_Experience_5.pdf",
  "Infosys_SP_DSE_Interview_Experience_6.pdf": "company/Infosys_SP_DSE_Interview_Experience_6.pdf",
  "Infosys_SP_DSE_Interview_Experience_7.pdf": "company/Infosys_SP_DSE_Interview_Experience_7.pdf",
  "Infosys_SP_DSE_Interview_Experience_8.pdf": "company/Infosys_SP_DSE_Interview_Experience_8.pdf",
  "Infosys_SP_DSE_Interview_Experience_9.pdf": "company/Infosys_SP_DSE_Interview_Experience_9.pdf",
  "Infosys_SP_DSE_Interview_Experience_10.pdf": "company/Infosys_SP_DSE_Interview_Experience_10.pdf",
  "Infosys_SP_DSE_Interview_Experience_11.pdf": "company/Infosys_SP_DSE_Interview_Experience_11.pdf",
  "Infosys_SP_DSE_Interview_Experience_12.pdf": "company/Infosys_SP_DSE_Interview_Experience_12.pdf",
  "Infosys_SP_DSE_Interview_Experience_13.pdf": "company/Infosys_SP_DSE_Interview_Experience_13.pdf",
  "Infosys_SP_DSE_Interview_Experience_14.pdf": "company/Infosys_SP_DSE_Interview_Experience_14.pdf",
  "Infosys_SP_DSE_Interview_Experience_15.pdf": "company/Infosys_SP_DSE_Interview_Experience_15.pdf",
  "Infosys_SP_DSE_Interview_Experience_16.pdf": "company/Infosys_SP_DSE_Interview_Experience_16.pdf",
  "Infosys_SP_DSE_Interview_Experience_17.pdf": "company/Infosys_SP_DSE_Interview_Experience_17.pdf",
  "Infosys_SP_DSE_Interview_Experience_18.pdf": "company/Infosys_SP_DSE_Interview_Experience_18.pdf",
  "Infosys_SP_DSE_Interview_Experience_19.pdf": "company/Infosys_SP_DSE_Interview_Experience_19.pdf",
  "Infosys_SP_DSE_Interview_Experience_20.pdf": "company/Infosys_SP_DSE_Interview_Experience_20.pdf",
  "Infosys_SP_DSE_Interview_Experience_21.pdf": "company/Infosys_SP_DSE_Interview_Experience_21.pdf",

  // Company-wise Preparation: TCS NQT - 2027 (13 Topic PDFs)
  "TCS_NQT_01_Number_Logic_and_Prime_Numbers.pdf": "tcs-nqt/TCS_NQT_01_Number_Logic_and_Prime_Numbers.pdf",
  "TCS_NQT_02_Number_Representation_and_Bit_Manipulation.pdf": "tcs-nqt/TCS_NQT_02_Number_Representation_and_Bit_Manipulation.pdf",
  "TCS_NQT_03_Arrays_and_Rearrangement.pdf": "tcs-nqt/TCS_NQT_03_Arrays_and_Rearrangement.pdf",
  "TCS_NQT_04_Frequency_Counting_and_Hashing.pdf": "tcs-nqt/TCS_NQT_04_Frequency_Counting_and_Hashing.pdf",
  "TCS_NQT_05_Strings_and_Text_processing.pdf": "tcs-nqt/TCS_NQT_05_Strings_and_Text_processing.pdf",
  "TCS_NQT_06_Sorting_and_Binary_search.pdf": "tcs-nqt/TCS_NQT_06_Sorting_and_Binary_search.pdf",
  "TCS_NQT_07_Prefix_sums_and_Sliding_Windows.pdf": "tcs-nqt/TCS_NQT_07_Prefix_sums_and_Sliding_Windows.pdf",
  "TCS_NQT_08_Matrices.pdf": "tcs-nqt/TCS_NQT_08_Matrices.pdf",
  "TCS_NQT_09_Scenario_based_Implementation.pdf": "tcs-nqt/TCS_NQT_09_Scenario_based_Implementation.pdf",
  "TCS_NQT_10_Parentheses_and_Monotonic_Stacks.pdf": "tcs-nqt/TCS_NQT_10_Parentheses_and_Monotonic_Stacks.pdf",
  "TCS_NQT_11_Greedy_selection_Intervals_and_Heaps.pdf": "tcs-nqt/TCS_NQT_11_Greedy_selection_Intervals_and_Heaps.pdf",
  "TCS_NQT_12_Dynamic_programming_and_Backtracking.pdf": "tcs-nqt/TCS_NQT_12_Dynamic_programming_and_Backtracking.pdf",
  "TCS_NQT_13_Graph_and_Grid_traversal.pdf": "tcs-nqt/TCS_NQT_13_Graph_and_Grid_traversal.pdf",

  // Company-wise Preparation: TCS NQT - 2027 (Quantitative Aptitude - 25 PDFs)
  "TCS_NQT_Quant_01_Speed_Time_and_Distance.pdf": "tcs-nqt/TCS_NQT_Quant_01_Speed_Time_and_Distance.pdf",
  "TCS_NQT_Quant_02_Number_System.pdf": "tcs-nqt/TCS_NQT_Quant_02_Number_System.pdf",
  "TCS_NQT_Quant_03_HCF_and_LCM.pdf": "tcs-nqt/TCS_NQT_Quant_03_HCF_and_LCM.pdf",
  "TCS_NQT_Quant_04_Time_and_Work.pdf": "tcs-nqt/TCS_NQT_Quant_04_Time_and_Work.pdf",
  "TCS_NQT_Quant_05_Pipes_and_Cisterns.pdf": "tcs-nqt/TCS_NQT_Quant_05_Pipes_and_Cisterns.pdf",
  "TCS_NQT_Quant_06_Trains_Boats_and_Streams.pdf": "tcs-nqt/TCS_NQT_Quant_06_Trains_Boats_and_Streams.pdf",
  "TCS_NQT_Quant_07_Permutations_and_Combinations.pdf": "tcs-nqt/TCS_NQT_Quant_07_Permutations_and_Combinations.pdf",
  "TCS_NQT_Quant_08_Probability.pdf": "tcs-nqt/TCS_NQT_Quant_08_Probability.pdf",
  "TCS_NQT_Quant_09_Geometry.pdf": "tcs-nqt/TCS_NQT_Quant_09_Geometry.pdf",
  "TCS_NQT_Quant_10_Mixtures_and_Alligation.pdf": "tcs-nqt/TCS_NQT_Quant_10_Mixtures_and_Alligation.pdf",
  "TCS_NQT_Quant_11_Algebra.pdf": "tcs-nqt/TCS_NQT_Quant_11_Algebra.pdf",
  "TCS_NQT_Quant_12_Trigonometry_Heights_and_Distances.pdf": "tcs-nqt/TCS_NQT_Quant_12_Trigonometry_Heights_and_Distances.pdf",
  "TCS_NQT_Quant_13_Progressions.pdf": "tcs-nqt/TCS_NQT_Quant_13_Progressions.pdf",
  "TCS_NQT_Quant_14_Ages.pdf": "tcs-nqt/TCS_NQT_Quant_14_Ages.pdf",
  "TCS_NQT_Quant_15_Profit_and_Loss.pdf": "tcs-nqt/TCS_NQT_Quant_15_Profit_and_Loss.pdf",
  "TCS_NQT_Quant_16_Simplification.pdf": "tcs-nqt/TCS_NQT_Quant_16_Simplification.pdf",
  "TCS_NQT_Quant_17_Simple_Interest.pdf": "tcs-nqt/TCS_NQT_Quant_17_Simple_Interest.pdf",
  "TCS_NQT_Quant_18_Compound_Interest.pdf": "tcs-nqt/TCS_NQT_Quant_18_Compound_Interest.pdf",
  "TCS_NQT_Quant_19_Averages.pdf": "tcs-nqt/TCS_NQT_Quant_19_Averages.pdf",
  "TCS_NQT_Quant_20_Ratio_and_Proportion.pdf": "tcs-nqt/TCS_NQT_Quant_20_Ratio_and_Proportion.pdf",
  "TCS_NQT_Quant_21_Mensuration.pdf": "tcs-nqt/TCS_NQT_Quant_21_Mensuration.pdf",
  "TCS_NQT_Quant_22_Partnership.pdf": "tcs-nqt/TCS_NQT_Quant_22_Partnership.pdf",
  "TCS_NQT_Quant_23_Logarithms.pdf": "tcs-nqt/TCS_NQT_Quant_23_Logarithms.pdf",
  "TCS_NQT_Quant_24_Percentages.pdf": "tcs-nqt/TCS_NQT_Quant_24_Percentages.pdf",
  "TCS_NQT_Quant_25_Statistics.pdf": "tcs-nqt/TCS_NQT_Quant_25_Statistics.pdf",

  // Company-wise Preparation: TCS NQT - 2027 (Logical Reasoning - 14 PDFs)
  "TCS_NQT_Logical_01_Clocks.pdf": "tcs-nqt/TCS_NQT_Logical_01_Clocks.pdf",
  "TCS_NQT_Logical_02_Calendar.pdf": "tcs-nqt/TCS_NQT_Logical_02_Calendar.pdf",
  "TCS_NQT_Logical_03_Blood_Relations.pdf": "tcs-nqt/TCS_NQT_Logical_03_Blood_Relations.pdf",
  "TCS_NQT_Logical_04_Analogy.pdf": "tcs-nqt/TCS_NQT_Logical_04_Analogy.pdf",
  "TCS_NQT_Logical_05_Coding_and_Decoding.pdf": "tcs-nqt/TCS_NQT_Logical_05_Coding_and_Decoding.pdf",
  "TCS_NQT_Logical_06_Puzzles.pdf": "tcs-nqt/TCS_NQT_Logical_06_Puzzles.pdf",
  "TCS_NQT_Logical_07_Dice.pdf": "tcs-nqt/TCS_NQT_Logical_07_Dice.pdf",
  "TCS_NQT_Logical_08_Alphanumeric_Series.pdf": "tcs-nqt/TCS_NQT_Logical_08_Alphanumeric_Series.pdf",
  "TCS_NQT_Logical_09_Syllogism.pdf": "tcs-nqt/TCS_NQT_Logical_09_Syllogism.pdf",
  "TCS_NQT_Logical_10_Data_Sufficiency.pdf": "tcs-nqt/TCS_NQT_Logical_10_Data_Sufficiency.pdf",
  "TCS_NQT_Logical_11_Assumptions_Conclusions_and_Courses_of_Action.pdf": "tcs-nqt/TCS_NQT_Logical_11_Assumptions_Conclusions_and_Courses_of_Action.pdf",
  "TCS_NQT_Logical_12_Cubes_and_Cuboids.pdf": "tcs-nqt/TCS_NQT_Logical_12_Cubes_and_Cuboids.pdf",
  "TCS_NQT_Logical_13_Direction_Sense.pdf": "tcs-nqt/TCS_NQT_Logical_13_Direction_Sense.pdf",
  "TCS_NQT_Logical_14_Seating_Arrangement.pdf": "tcs-nqt/TCS_NQT_Logical_14_Seating_Arrangement.pdf",

  // Company-wise Preparation: TCS NQT - 2027 (Verbal Ability - 8 PDFs)
  "TCS_NQT_Verbal_01_Word_Order.pdf": "tcs-nqt/TCS_NQT_Verbal_01_Word_Order.pdf",
  "TCS_NQT_Verbal_02_Sentence_Ordering.pdf": "tcs-nqt/TCS_NQT_Verbal_02_Sentence_Ordering.pdf",
  "TCS_NQT_Verbal_03_Spotting_Errors.pdf": "tcs-nqt/TCS_NQT_Verbal_03_Spotting_Errors.pdf",
  "TCS_NQT_Verbal_04_One_Word_Substitution.pdf": "tcs-nqt/TCS_NQT_Verbal_04_One_Word_Substitution.pdf",
  "TCS_NQT_Verbal_05_Sentence_Correction.pdf": "tcs-nqt/TCS_NQT_Verbal_05_Sentence_Correction.pdf",
  "TCS_NQT_Verbal_06_Synonyms_and_Antonyms.pdf": "tcs-nqt/TCS_NQT_Verbal_06_Synonyms_and_Antonyms.pdf",
  "TCS_NQT_Verbal_07_Fill_in_the_Blanks.pdf": "tcs-nqt/TCS_NQT_Verbal_07_Fill_in_the_Blanks.pdf",
  "TCS_NQT_Verbal_08_Idioms_and_Phrases.pdf": "tcs-nqt/TCS_NQT_Verbal_08_Idioms_and_Phrases.pdf",

  // Company-wise Preparation: TCS NQT - 2027 (Interview Experiences - 3 PDFs)
  "TCS_NQT_Interview_Experience_1_Ninja.pdf": "tcs-nqt/TCS_NQT_Interview_Experience_1_Ninja.pdf",
  "TCS_NQT_Interview_Experience_2_Digital.pdf": "tcs-nqt/TCS_NQT_Interview_Experience_2_Digital.pdf",
  "TCS_NQT_Interview_Experience_3_Prime.pdf": "tcs-nqt/TCS_NQT_Interview_Experience_3_Prime.pdf",

  // Company-wise Preparation: IBM
  "IBM_Associate_System_Engineer_Experience_1.pdf": "ibm/IBM_Associate_System_Engineer_Experience_1.pdf",
  "IBM_Associate_System_Engineer_Experience_2.pdf": "ibm/IBM_Associate_System_Engineer_Experience_2.pdf",

  // Company-wise Preparation: Juspay (SRE + SDE / SDE Intern)
  "Juspay_SRE_Interview_Experience_1.pdf": "juspay/Juspay_SRE_Interview_Experience_1.pdf",
  "Juspay_SRE_Interview_Experience_2.pdf": "juspay/Juspay_SRE_Interview_Experience_2.pdf",
  "Juspay_SRE_Experience_3.pdf": "juspay/Juspay_SRE_Experience_3.pdf",
  "Juspay_SRE_Experience_4.pdf": "juspay/Juspay_SRE_Experience_4.pdf",
  "Juspay_SDE_Interview_Experience_1.pdf": "juspay/Juspay_SDE_Interview_Experience_1.pdf",
  "Juspay_SDE_Interview_Experience_2.pdf": "juspay/Juspay_SDE_Interview_Experience_2.pdf",
  "Juspay_SDE_Interview_Experience_3.pdf": "juspay/Juspay_SDE_Interview_Experience_3.pdf",
  "Juspay_SDE_Interview_Experience_4.pdf": "juspay/Juspay_SDE_Interview_Experience_4.pdf",
  "Juspay_SDE_Interview_Experience_5.pdf": "juspay/Juspay_SDE_Interview_Experience_5.pdf",
  "Juspay_SDE_Interview_Experience_6.pdf": "juspay/Juspay_SDE_Interview_Experience_6.pdf",
  "Juspay_SDE_Interview_Experience_7.pdf": "juspay/Juspay_SDE_Interview_Experience_7.pdf",
  "Juspay_SDE_Interview_Experience_8.pdf": "juspay/Juspay_SDE_Interview_Experience_8.pdf",

  // Company-wise Preparation: Accenture (5 ASE + 5 AASE)
  "Accenture_ASE_Interview_Experience_1.pdf": "accenture/Accenture_ASE_Interview_Experience_1.pdf",
  "Accenture_ASE_Interview_Experience_2.pdf": "accenture/Accenture_ASE_Interview_Experience_2.pdf",
  "Accenture_ASE_Interview_Experience_3.pdf": "accenture/Accenture_ASE_Interview_Experience_3.pdf",
  "Accenture_ASE_Interview_Experience_4.pdf": "accenture/Accenture_ASE_Interview_Experience_4.pdf",
  "Accenture_ASE_Interview_Experience_5.pdf": "accenture/Accenture_ASE_Interview_Experience_5.pdf",
  "Accenture_AASE_Interview_Experience_1.pdf": "accenture/Accenture_AASE_Interview_Experience_1.pdf",
  "Accenture_AASE_Interview_Experience_2.pdf": "accenture/Accenture_AASE_Interview_Experience_2.pdf",
  "Accenture_AASE_Interview_Experience_3.pdf": "accenture/Accenture_AASE_Interview_Experience_3.pdf",
  "Accenture_AASE_Interview_Experience_4.pdf": "accenture/Accenture_AASE_Interview_Experience_4.pdf",
  "Accenture_AASE_Interview_Experience_5.pdf": "accenture/Accenture_AASE_Interview_Experience_5.pdf",

  // Company-wise Preparation: Cognizant (2 GenC + 1 GenC Pro + 5 GenC Next)
  "Cognizant_GenC_Interview_Experience_1.pdf": "cognizant/Cognizant_GenC_Interview_Experience_1.pdf",
  "Cognizant_GenC_Interview_Experience_2.pdf": "cognizant/Cognizant_GenC_Interview_Experience_2.pdf",
  "Cognizant_GenC_Pro_Interview_Experience_1.pdf": "cognizant/Cognizant_GenC_Pro_Interview_Experience_1.pdf",
  "Cognizant_GenC_Next_Interview_Experience_1.pdf": "cognizant/Cognizant_GenC_Next_Interview_Experience_1.pdf",
  "Cognizant_GenC_Next_Interview_Experience_2.pdf": "cognizant/Cognizant_GenC_Next_Interview_Experience_2.pdf",
  "Cognizant_GenC_Next_Interview_Experience_3.pdf": "cognizant/Cognizant_GenC_Next_Interview_Experience_3.pdf",
  "Cognizant_GenC_Next_Interview_Experience_4.pdf": "cognizant/Cognizant_GenC_Next_Interview_Experience_4.pdf",
  "Cognizant_GenC_Next_Interview_Experience_5.pdf": "cognizant/Cognizant_GenC_Next_Interview_Experience_5.pdf",

  // Company-wise Preparation: Capgemini (5 Exceller + 5 Software Engineer)
  "Capgemini_Exceller_Interview_Experience_1.pdf": "capgemini/Capgemini_Exceller_Interview_Experience_1.pdf",
  "Capgemini_Exceller_Interview_Experience_2.pdf": "capgemini/Capgemini_Exceller_Interview_Experience_2.pdf",
  "Capgemini_Exceller_Interview_Experience_3.pdf": "capgemini/Capgemini_Exceller_Interview_Experience_3.pdf",
  "Capgemini_Exceller_Interview_Experience_4.pdf": "capgemini/Capgemini_Exceller_Interview_Experience_4.pdf",
  "Capgemini_Exceller_Interview_Experience_5.pdf": "capgemini/Capgemini_Exceller_Interview_Experience_5.pdf",
  "Capgemini_Software_Engineer_Interview_Experience_1.pdf": "capgemini/Capgemini_Software_Engineer_Interview_Experience_1.pdf",
  "Capgemini_Software_Engineer_Interview_Experience_2.pdf": "capgemini/Capgemini_Software_Engineer_Interview_Experience_2.pdf",
  "Capgemini_Software_Engineer_Interview_Experience_3.pdf": "capgemini/Capgemini_Software_Engineer_Interview_Experience_3.pdf",
  "Capgemini_Software_Engineer_Interview_Experience_4.pdf": "capgemini/Capgemini_Software_Engineer_Interview_Experience_4.pdf",
  "Capgemini_Software_Engineer_Interview_Experience_5.pdf": "capgemini/Capgemini_Software_Engineer_Interview_Experience_5.pdf",

  // Company-wise Preparation: Wipro (5 Elite + 5 Turbo + 5 WILP)
  "Wipro_Elite_Interview_Experience_1.pdf": "wipro/Wipro_Elite_Interview_Experience_1.pdf",
  "Wipro_Elite_Interview_Experience_2.pdf": "wipro/Wipro_Elite_Interview_Experience_2.pdf",
  "Wipro_Elite_Interview_Experience_3.pdf": "wipro/Wipro_Elite_Interview_Experience_3.pdf",
  "Wipro_Elite_Interview_Experience_4.pdf": "wipro/Wipro_Elite_Interview_Experience_4.pdf",
  "Wipro_Elite_Interview_Experience_5.pdf": "wipro/Wipro_Elite_Interview_Experience_5.pdf",
  "Wipro_Turbo_Interview_Experience_1.pdf": "wipro/Wipro_Turbo_Interview_Experience_1.pdf",
  "Wipro_Turbo_Interview_Experience_2.pdf": "wipro/Wipro_Turbo_Interview_Experience_2.pdf",
  "Wipro_Turbo_Interview_Experience_3.pdf": "wipro/Wipro_Turbo_Interview_Experience_3.pdf",
  "Wipro_Turbo_Interview_Experience_4.pdf": "wipro/Wipro_Turbo_Interview_Experience_4.pdf",
  "Wipro_Turbo_Interview_Experience_5.pdf": "wipro/Wipro_Turbo_Interview_Experience_5.pdf",
  "Wipro_WILP_Interview_Experience_1.pdf": "wipro/Wipro_WILP_Interview_Experience_1.pdf",
  "Wipro_WILP_Interview_Experience_2.pdf": "wipro/Wipro_WILP_Interview_Experience_2.pdf",
  "Wipro_WILP_Interview_Experience_3.pdf": "wipro/Wipro_WILP_Interview_Experience_3.pdf",
  "Wipro_WILP_Interview_Experience_4.pdf": "wipro/Wipro_WILP_Interview_Experience_4.pdf",
  "Wipro_WILP_Interview_Experience_5.pdf": "wipro/Wipro_WILP_Interview_Experience_5.pdf",

  // Company-wise Preparation: HCLTech (8 GET + 1 Software Engineer + 1 Off-Campus)
  "HCLTech_GET_Interview_Experience_1.pdf": "hcltech/HCLTech_GET_Interview_Experience_1.pdf",
  "HCLTech_GET_Interview_Experience_2.pdf": "hcltech/HCLTech_GET_Interview_Experience_2.pdf",
  "HCLTech_GET_Interview_Experience_3.pdf": "hcltech/HCLTech_GET_Interview_Experience_3.pdf",
  "HCLTech_GET_Interview_Experience_4.pdf": "hcltech/HCLTech_GET_Interview_Experience_4.pdf",
  "HCLTech_GET_Interview_Experience_5.pdf": "hcltech/HCLTech_GET_Interview_Experience_5.pdf",
  "HCLTech_GET_Interview_Experience_6.pdf": "hcltech/HCLTech_GET_Interview_Experience_6.pdf",
  "HCLTech_GET_Interview_Experience_7.pdf": "hcltech/HCLTech_GET_Interview_Experience_7.pdf",
  "HCLTech_GET_Interview_Experience_8.pdf": "hcltech/HCLTech_GET_Interview_Experience_8.pdf",
  "HCLTech_Software_Engineer_Interview_Experience_1.pdf": "hcltech/HCLTech_Software_Engineer_Interview_Experience_1.pdf",
  "HCLTech_Off_Campus_Interview_Experience_1.pdf": "hcltech/HCLTech_Off_Campus_Interview_Experience_1.pdf",

  // Company-wise Preparation: LTIMindtree (9 GET + 1 SE + 1 JDT + 1 Fresher)
  "LTIMindtree_GET_Interview_Experience_1.pdf": "ltimindtree/LTIMindtree_GET_Interview_Experience_1.pdf",
  "LTIMindtree_GET_Interview_Experience_2.pdf": "ltimindtree/LTIMindtree_GET_Interview_Experience_2.pdf",
  "LTIMindtree_GET_Interview_Experience_3.pdf": "ltimindtree/LTIMindtree_GET_Interview_Experience_3.pdf",
  "LTIMindtree_GET_Interview_Experience_4.pdf": "ltimindtree/LTIMindtree_GET_Interview_Experience_4.pdf",
  "LTIMindtree_GET_Interview_Experience_5.pdf": "ltimindtree/LTIMindtree_GET_Interview_Experience_5.pdf",
  "LTIMindtree_GET_Interview_Experience_6.pdf": "ltimindtree/LTIMindtree_GET_Interview_Experience_6.pdf",
  "LTIMindtree_GET_Interview_Experience_7.pdf": "ltimindtree/LTIMindtree_GET_Interview_Experience_7.pdf",
  "LTIMindtree_GET_Interview_Experience_8.pdf": "ltimindtree/LTIMindtree_GET_Interview_Experience_8.pdf",
  "LTIMindtree_GET_Interview_Experience_9.pdf": "ltimindtree/LTIMindtree_GET_Interview_Experience_9.pdf",
  "LTIMindtree_Software_Engineer_Interview_Experience_1.pdf": "ltimindtree/LTIMindtree_Software_Engineer_Interview_Experience_1.pdf",
  "LTIMindtree_Java_Developer_Trainee_Interview_Experience_1.pdf": "ltimindtree/LTIMindtree_Java_Developer_Trainee_Interview_Experience_1.pdf",
  "LTIMindtree_Fresher_Interview_Experience_1.pdf": "ltimindtree/LTIMindtree_Fresher_Interview_Experience_1.pdf",

  // Company-wise Preparation: Tech Mahindra (2 ASE + 1 Supercoder + 1 SE + 6 On-Campus)
  "Tech_Mahindra_Associate_Software_Engineer_Interview_Experience_1.pdf": "tech-mahindra/Tech_Mahindra_Associate_Software_Engineer_Interview_Experience_1.pdf",
  "Tech_Mahindra_Associate_Software_Engineer_Interview_Experience_2.pdf": "tech-mahindra/Tech_Mahindra_Associate_Software_Engineer_Interview_Experience_2.pdf",
  "Tech_Mahindra_Supercoder_Interview_Experience_1.pdf": "tech-mahindra/Tech_Mahindra_Supercoder_Interview_Experience_1.pdf",
  "Tech_Mahindra_Software_Engineer_Interview_Experience_1.pdf": "tech-mahindra/Tech_Mahindra_Software_Engineer_Interview_Experience_1.pdf",
  "Tech_Mahindra_On_Campus_Interview_Experience_1.pdf": "tech-mahindra/Tech_Mahindra_On_Campus_Interview_Experience_1.pdf",
  "Tech_Mahindra_On_Campus_Interview_Experience_2.pdf": "tech-mahindra/Tech_Mahindra_On_Campus_Interview_Experience_2.pdf",
  "Tech_Mahindra_On_Campus_Interview_Experience_3.pdf": "tech-mahindra/Tech_Mahindra_On_Campus_Interview_Experience_3.pdf",
  "Tech_Mahindra_On_Campus_Interview_Experience_4.pdf": "tech-mahindra/Tech_Mahindra_On_Campus_Interview_Experience_4.pdf",
  "Tech_Mahindra_On_Campus_Interview_Experience_5.pdf": "tech-mahindra/Tech_Mahindra_On_Campus_Interview_Experience_5.pdf",
  "Tech_Mahindra_On_Campus_Interview_Experience_6.pdf": "tech-mahindra/Tech_Mahindra_On_Campus_Interview_Experience_6.pdf",

  // Company-wise Preparation: Deloitte (6 Analyst + 2 BTA + 2 TA + 1 T&T + 1 NLA)
  "Deloitte_Analyst_Interview_Experience_1.pdf": "deloitte/Deloitte_Analyst_Interview_Experience_1.pdf",
  "Deloitte_Analyst_Interview_Experience_2.pdf": "deloitte/Deloitte_Analyst_Interview_Experience_2.pdf",
  "Deloitte_Analyst_Interview_Experience_3.pdf": "deloitte/Deloitte_Analyst_Interview_Experience_3.pdf",
  "Deloitte_Analyst_Interview_Experience_4.pdf": "deloitte/Deloitte_Analyst_Interview_Experience_4.pdf",
  "Deloitte_Analyst_Interview_Experience_5.pdf": "deloitte/Deloitte_Analyst_Interview_Experience_5.pdf",
  "Deloitte_Analyst_Interview_Experience_6.pdf": "deloitte/Deloitte_Analyst_Interview_Experience_6.pdf",
  "Deloitte_Business_Technology_Analyst_Interview_Experience_1.pdf": "deloitte/Deloitte_Business_Technology_Analyst_Interview_Experience_1.pdf",
  "Deloitte_Business_Technology_Analyst_Interview_Experience_2.pdf": "deloitte/Deloitte_Business_Technology_Analyst_Interview_Experience_2.pdf",
  "Deloitte_Technology_Analyst_Interview_Experience_1.pdf": "deloitte/Deloitte_Technology_Analyst_Interview_Experience_1.pdf",
  "Deloitte_Technology_Analyst_Interview_Experience_2.pdf": "deloitte/Deloitte_Technology_Analyst_Interview_Experience_2.pdf",
  "Deloitte_Technology_Transformation_Interview_Experience_1.pdf": "deloitte/Deloitte_Technology_Transformation_Interview_Experience_1.pdf",
  "Deloitte_NLA_Interview_Experience_1.pdf": "deloitte/Deloitte_NLA_Interview_Experience_1.pdf",

  // Company-wise Preparation: Amazon (5 SDE-1 + 6 SDE Intern + 1 AmazeWow)
  "Amazon_SDE_1_Interview_Experience_1.pdf": "amazon/Amazon_SDE_1_Interview_Experience_1.pdf",
  "Amazon_SDE_1_Interview_Experience_2.pdf": "amazon/Amazon_SDE_1_Interview_Experience_2.pdf",
  "Amazon_SDE_1_Interview_Experience_3.pdf": "amazon/Amazon_SDE_1_Interview_Experience_3.pdf",
  "Amazon_SDE_1_Interview_Experience_4.pdf": "amazon/Amazon_SDE_1_Interview_Experience_4.pdf",
  "Amazon_SDE_1_Interview_Experience_5.pdf": "amazon/Amazon_SDE_1_Interview_Experience_5.pdf",
  "Amazon_SDE_Intern_Interview_Experience_1.pdf": "amazon/Amazon_SDE_Intern_Interview_Experience_1.pdf",
  "Amazon_SDE_Intern_Interview_Experience_2.pdf": "amazon/Amazon_SDE_Intern_Interview_Experience_2.pdf",
  "Amazon_SDE_Intern_Interview_Experience_3.pdf": "amazon/Amazon_SDE_Intern_Interview_Experience_3.pdf",
  "Amazon_SDE_Intern_Interview_Experience_4.pdf": "amazon/Amazon_SDE_Intern_Interview_Experience_4.pdf",
  "Amazon_SDE_Intern_Interview_Experience_5.pdf": "amazon/Amazon_SDE_Intern_Interview_Experience_5.pdf",
  "Amazon_SDE_Intern_Interview_Experience_6.pdf": "amazon/Amazon_SDE_Intern_Interview_Experience_6.pdf",
  "Amazon_AmazeWow_Interview_Experience_1.pdf": "amazon/Amazon_AmazeWow_Interview_Experience_1.pdf",

  // Company-wise Preparation: Zoho (5 SD + 1 SDE + 2 MTS + 4 General)
  "Zoho_Software_Developer_Interview_Experience_1.pdf": "zoho/Zoho_Software_Developer_Interview_Experience_1.pdf",
  "Zoho_Software_Developer_Interview_Experience_2.pdf": "zoho/Zoho_Software_Developer_Interview_Experience_2.pdf",
  "Zoho_Software_Developer_Interview_Experience_3.pdf": "zoho/Zoho_Software_Developer_Interview_Experience_3.pdf",
  "Zoho_Software_Developer_Interview_Experience_4.pdf": "zoho/Zoho_Software_Developer_Interview_Experience_4.pdf",
  "Zoho_Software_Developer_Interview_Experience_5.pdf": "zoho/Zoho_Software_Developer_Interview_Experience_5.pdf",
  "Zoho_Software_Development_Engineer_Interview_Experience_1.pdf": "zoho/Zoho_Software_Development_Engineer_Interview_Experience_1.pdf",
  "Zoho_Member_Technical_Staff_Interview_Experience_1.pdf": "zoho/Zoho_Member_Technical_Staff_Interview_Experience_1.pdf",
  "Zoho_Member_Technical_Staff_Interview_Experience_2.pdf": "zoho/Zoho_Member_Technical_Staff_Interview_Experience_2.pdf",
  "Zoho_Interview_Experience_1.pdf": "zoho/Zoho_Interview_Experience_1.pdf",
  "Zoho_Interview_Experience_2.pdf": "zoho/Zoho_Interview_Experience_2.pdf",
  "Zoho_Interview_Experience_3.pdf": "zoho/Zoho_Interview_Experience_3.pdf",
  "Zoho_Interview_Experience_4.pdf": "zoho/Zoho_Interview_Experience_4.pdf",

  // Company-wise Preparation: Google (13 PDFs — 1st PDF FREE via COMPANY_FIRST_FREE_PDF_FILES)
  "Google_L3_SDE_1_Interview_Experience_1.pdf": "google/Google_L3_SDE_1_Interview_Experience_1.pdf",
  "Google_L3_SDE_1_Interview_Experience_2.pdf": "google/Google_L3_SDE_1_Interview_Experience_2.pdf",
  "Google_L3_SDE_1_Interview_Experience_3.pdf": "google/Google_L3_SDE_1_Interview_Experience_3.pdf",
  "Google_L3_SDE_1_Interview_Experience_4.pdf": "google/Google_L3_SDE_1_Interview_Experience_4.pdf",
  "Google_L4_SWE_3_Interview_Experience_1.pdf": "google/Google_L4_SWE_3_Interview_Experience_1.pdf",
  "Google_L4_SWE_3_Interview_Experience_2.pdf": "google/Google_L4_SWE_3_Interview_Experience_2.pdf",
  "Google_L4_SWE_3_Interview_Experience_3.pdf": "google/Google_L4_SWE_3_Interview_Experience_3.pdf",
  "Google_L4_SWE_3_Interview_Experience_4.pdf": "google/Google_L4_SWE_3_Interview_Experience_4.pdf",
  "Google_L4_SWE_3_Interview_Experience_5.pdf": "google/Google_L4_SWE_3_Interview_Experience_5.pdf",
  "Google_SDE_3_Interview_Experience_1.pdf": "google/Google_SDE_3_Interview_Experience_1.pdf",
  "Google_SWE_Intern_Interview_Experience_1.pdf": "google/Google_SWE_Intern_Interview_Experience_1.pdf",
  "Google_Apprenticeship_Interview_Experience_1.pdf": "google/Google_Apprenticeship_Interview_Experience_1.pdf",
  "Google_Software_Engineer_Interview_Experience_1.pdf": "google/Google_Software_Engineer_Interview_Experience_1.pdf",

  // Company-wise Preparation: Microsoft (8 PDFs — 1st PDF FREE via COMPANY_FIRST_FREE_PDF_FILES)
  "Microsoft_SWE_Intern_Interview_Experience_1.pdf": "microsoft/Microsoft_SWE_Intern_Interview_Experience_1.pdf",
  "Microsoft_Software_Engineer_Interview_Experience_1.pdf": "microsoft/Microsoft_Software_Engineer_Interview_Experience_1.pdf",
  "Microsoft_Software_Engineer_Interview_Experience_2.pdf": "microsoft/Microsoft_Software_Engineer_Interview_Experience_2.pdf",
  "Microsoft_SDE_2_Interview_Experience_1.pdf": "microsoft/Microsoft_SDE_2_Interview_Experience_1.pdf",
  "Microsoft_SDE_2_Interview_Experience_2.pdf": "microsoft/Microsoft_SDE_2_Interview_Experience_2.pdf",
  "Microsoft_SDE_2_Interview_Experience_3.pdf": "microsoft/Microsoft_SDE_2_Interview_Experience_3.pdf",
  "Microsoft_SDE_2_Interview_Experience_4.pdf": "microsoft/Microsoft_SDE_2_Interview_Experience_4.pdf",
  "Microsoft_SDE_2_Interview_Experience_5.pdf": "microsoft/Microsoft_SDE_2_Interview_Experience_5.pdf",

  // Company-wise Preparation: Adobe (7 PDFs — 1st PDF FREE via COMPANY_FIRST_FREE_PDF_FILES)
  "Adobe_Product_Intern_Interview_Experience_1.pdf": "adobe/Adobe_Product_Intern_Interview_Experience_1.pdf",
  "Adobe_CS1_Interview_Experience_1.pdf": "adobe/Adobe_CS1_Interview_Experience_1.pdf",
  "Adobe_CS1_Interview_Experience_2.pdf": "adobe/Adobe_CS1_Interview_Experience_2.pdf",
  "Adobe_MTS_Interview_Experience_1.pdf": "adobe/Adobe_MTS_Interview_Experience_1.pdf",
  "Adobe_MTS_Interview_Experience_2.pdf": "adobe/Adobe_MTS_Interview_Experience_2.pdf",
  "Adobe_MTS_Interview_Experience_3.pdf": "adobe/Adobe_MTS_Interview_Experience_3.pdf",
  "Adobe_SDE_3_Interview_Experience_1.pdf": "adobe/Adobe_SDE_3_Interview_Experience_1.pdf",

  // Company-wise Preparation: Flipkart (8 PDFs — 1st PDF FREE via COMPANY_FIRST_FREE_PDF_FILES)
  "Flipkart_SDE_Intern_Interview_Experience_1.pdf": "flipkart/Flipkart_SDE_Intern_Interview_Experience_1.pdf",
  "Flipkart_SDE_Intern_Interview_Experience_2.pdf": "flipkart/Flipkart_SDE_Intern_Interview_Experience_2.pdf",
  "Flipkart_SDE_2_Interview_Experience_1.pdf": "flipkart/Flipkart_SDE_2_Interview_Experience_1.pdf",
  "Flipkart_SDE_2_Interview_Experience_2.pdf": "flipkart/Flipkart_SDE_2_Interview_Experience_2.pdf",
  "Flipkart_SDE_2_Interview_Experience_3.pdf": "flipkart/Flipkart_SDE_2_Interview_Experience_3.pdf",
  "Flipkart_SDE_2_Interview_Experience_4.pdf": "flipkart/Flipkart_SDE_2_Interview_Experience_4.pdf",
  "Flipkart_SDE_2_Interview_Experience_5.pdf": "flipkart/Flipkart_SDE_2_Interview_Experience_5.pdf",
  "Flipkart_Senior_SE_Interview_Experience_1.pdf": "flipkart/Flipkart_Senior_SE_Interview_Experience_1.pdf",

  // Company-wise Preparation: Goldman Sachs (11 PDFs — 1st PDF FREE via COMPANY_FIRST_FREE_PDF_FILES)
  "Goldman_Sachs_Intern_Interview_Experience_1.pdf": "goldman-sachs/Goldman_Sachs_Intern_Interview_Experience_1.pdf",
  "Goldman_Sachs_Intern_Interview_Experience_2.pdf": "goldman-sachs/Goldman_Sachs_Intern_Interview_Experience_2.pdf",
  "Goldman_Sachs_Associate_Interview_Experience_1.pdf": "goldman-sachs/Goldman_Sachs_Associate_Interview_Experience_1.pdf",
  "Goldman_Sachs_Associate_Interview_Experience_2.pdf": "goldman-sachs/Goldman_Sachs_Associate_Interview_Experience_2.pdf",
  "Goldman_Sachs_Associate_Interview_Experience_3.pdf": "goldman-sachs/Goldman_Sachs_Associate_Interview_Experience_3.pdf",
  "Goldman_Sachs_Associate_Interview_Experience_4.pdf": "goldman-sachs/Goldman_Sachs_Associate_Interview_Experience_4.pdf",
  "Goldman_Sachs_Associate_Interview_Experience_5.pdf": "goldman-sachs/Goldman_Sachs_Associate_Interview_Experience_5.pdf",
  "Goldman_Sachs_Associate_Interview_Experience_6.pdf": "goldman-sachs/Goldman_Sachs_Associate_Interview_Experience_6.pdf",
  "Goldman_Sachs_Associate_Interview_Experience_7.pdf": "goldman-sachs/Goldman_Sachs_Associate_Interview_Experience_7.pdf",
  "Goldman_Sachs_Associate_Interview_Experience_8.pdf": "goldman-sachs/Goldman_Sachs_Associate_Interview_Experience_8.pdf",
  "Goldman_Sachs_SWE_Interview_Experience_1.pdf": "goldman-sachs/Goldman_Sachs_SWE_Interview_Experience_1.pdf",

  // Company-wise Preparation: Apple (6 PDFs — 1st PDF FREE via COMPANY_FIRST_FREE_PDF_FILES)
  "Apple_Intern_Interview_Experience_1.pdf": "apple/Apple_Intern_Interview_Experience_1.pdf",
  "Apple_Intern_Interview_Experience_2.pdf": "apple/Apple_Intern_Interview_Experience_2.pdf",
  "Apple_Intern_Interview_Experience_3.pdf": "apple/Apple_Intern_Interview_Experience_3.pdf",
  "Apple_SDE_1_Interview_Experience_1.pdf": "apple/Apple_SDE_1_Interview_Experience_1.pdf",
  "Apple_Java_Spring_Boot_Interview_Experience_1.pdf": "apple/Apple_Java_Spring_Boot_Interview_Experience_1.pdf",
  "Apple_SDE_3_Interview_Experience_1.pdf": "apple/Apple_SDE_3_Interview_Experience_1.pdf",

  // Company-wise Preparation: Salesforce (13 PDFs — 1st PDF FREE via COMPANY_FIRST_FREE_PDF_FILES)
  "Salesforce_AMTS_Interview_Experience_1.pdf": "salesforce/Salesforce_AMTS_Interview_Experience_1.pdf",
  "Salesforce_AMTS_Interview_Experience_2.pdf": "salesforce/Salesforce_AMTS_Interview_Experience_2.pdf",
  "Salesforce_MTS_Interview_Experience_1.pdf": "salesforce/Salesforce_MTS_Interview_Experience_1.pdf",
  "Salesforce_MTS_Interview_Experience_2.pdf": "salesforce/Salesforce_MTS_Interview_Experience_2.pdf",
  "Salesforce_MTS_Interview_Experience_3.pdf": "salesforce/Salesforce_MTS_Interview_Experience_3.pdf",
  "Salesforce_MTS_Interview_Experience_4.pdf": "salesforce/Salesforce_MTS_Interview_Experience_4.pdf",
  "Salesforce_SDE_2_Interview_Experience_1.pdf": "salesforce/Salesforce_SDE_2_Interview_Experience_1.pdf",
  "Salesforce_SWE_Interview_Experience_1.pdf": "salesforce/Salesforce_SWE_Interview_Experience_1.pdf",
  "Salesforce_SMTS_Interview_Experience_1.pdf": "salesforce/Salesforce_SMTS_Interview_Experience_1.pdf",
  "Salesforce_SMTS_Interview_Experience_2.pdf": "salesforce/Salesforce_SMTS_Interview_Experience_2.pdf",
  "Salesforce_SMTS_Interview_Experience_3.pdf": "salesforce/Salesforce_SMTS_Interview_Experience_3.pdf",
  "Salesforce_SMTS_Interview_Experience_4.pdf": "salesforce/Salesforce_SMTS_Interview_Experience_4.pdf",
  "Salesforce_TSE_Interview_Experience_1.pdf": "salesforce/Salesforce_TSE_Interview_Experience_1.pdf",

  // Company-wise Preparation: Oracle (11 PDFs — 1st PDF FREE via COMPANY_FIRST_FREE_PDF_FILES)
  "Oracle_SDE_Interview_Experience_1.pdf": "oracle/Oracle_SDE_Interview_Experience_1.pdf",
  "Oracle_SDE_Interview_Experience_2.pdf": "oracle/Oracle_SDE_Interview_Experience_2.pdf",
  "Oracle_SDE_Interview_Experience_3.pdf": "oracle/Oracle_SDE_Interview_Experience_3.pdf",
  "Oracle_IC3_Interview_Experience_1.pdf": "oracle/Oracle_IC3_Interview_Experience_1.pdf",
  "Oracle_IC3_Interview_Experience_2.pdf": "oracle/Oracle_IC3_Interview_Experience_2.pdf",
  "Oracle_IC3_Interview_Experience_3.pdf": "oracle/Oracle_IC3_Interview_Experience_3.pdf",
  "Oracle_SMTS_Interview_Experience_1.pdf": "oracle/Oracle_SMTS_Interview_Experience_1.pdf",
  "Oracle_SMTS_Interview_Experience_2.pdf": "oracle/Oracle_SMTS_Interview_Experience_2.pdf",
  "Oracle_SMTS_Interview_Experience_3.pdf": "oracle/Oracle_SMTS_Interview_Experience_3.pdf",
  "Oracle_SMTS_Interview_Experience_4.pdf": "oracle/Oracle_SMTS_Interview_Experience_4.pdf",
  "Oracle_SMTS_Interview_Experience_5.pdf": "oracle/Oracle_SMTS_Interview_Experience_5.pdf",

  // Company-wise Preparation: Cisco (7 PDFs — 1st PDF FREE via COMPANY_FIRST_FREE_PDF_FILES)
  "Cisco_SWE_Intern_Interview_Experience_1.pdf": "cisco/Cisco_SWE_Intern_Interview_Experience_1.pdf",
  "Cisco_SWE_Intern_Interview_Experience_2.pdf": "cisco/Cisco_SWE_Intern_Interview_Experience_2.pdf",
  "Cisco_SWE_Intern_Interview_Experience_3.pdf": "cisco/Cisco_SWE_Intern_Interview_Experience_3.pdf",
  "Cisco_SWE_Intern_Interview_Experience_4.pdf": "cisco/Cisco_SWE_Intern_Interview_Experience_4.pdf",
  "Cisco_SDE_Interview_Experience_1.pdf": "cisco/Cisco_SDE_Interview_Experience_1.pdf",
  "Cisco_SDE_Interview_Experience_2.pdf": "cisco/Cisco_SDE_Interview_Experience_2.pdf",
  "Cisco_Senior_SE_Interview_Experience_1.pdf": "cisco/Cisco_Senior_SE_Interview_Experience_1.pdf",

  // Company-wise Preparation: PhonePe (7 PDFs — 1st PDF FREE via COMPANY_FIRST_FREE_PDF_FILES)
  "PhonePe_Backend_Interview_Experience_1.pdf": "phonepe/PhonePe_Backend_Interview_Experience_1.pdf",
  "PhonePe_Backend_Interview_Experience_2.pdf": "phonepe/PhonePe_Backend_Interview_Experience_2.pdf",
  "PhonePe_Backend_Interview_Experience_3.pdf": "phonepe/PhonePe_Backend_Interview_Experience_3.pdf",
  "PhonePe_SWE_Interview_Experience_1.pdf": "phonepe/PhonePe_SWE_Interview_Experience_1.pdf",
  "PhonePe_SWE_Interview_Experience_2.pdf": "phonepe/PhonePe_SWE_Interview_Experience_2.pdf",
  "PhonePe_SWE_Interview_Experience_3.pdf": "phonepe/PhonePe_SWE_Interview_Experience_3.pdf",
  "PhonePe_SWE_Interview_Experience_4.pdf": "phonepe/PhonePe_SWE_Interview_Experience_4.pdf",

  // Company-wise Preparation: LinkedIn (6 PDFs — 1st PDF FREE via COMPANY_FIRST_FREE_PDF_FILES)
  "LinkedIn_SWE_Interview_Experience_1.pdf": "linkedin/LinkedIn_SWE_Interview_Experience_1.pdf",
  "LinkedIn_SWE_Interview_Experience_2.pdf": "linkedin/LinkedIn_SWE_Interview_Experience_2.pdf",
  "LinkedIn_SWE_Interview_Experience_3.pdf": "linkedin/LinkedIn_SWE_Interview_Experience_3.pdf",
  "LinkedIn_SWE_Interview_Experience_4.pdf": "linkedin/LinkedIn_SWE_Interview_Experience_4.pdf",
  "LinkedIn_Senior_Staff_Interview_Experience_1.pdf": "linkedin/LinkedIn_Senior_Staff_Interview_Experience_1.pdf",
  "LinkedIn_Senior_Staff_Interview_Experience_2.pdf": "linkedin/LinkedIn_Senior_Staff_Interview_Experience_2.pdf",

  // Company-wise Preparation: ServiceNow (5 PDFs — 1st PDF FREE via COMPANY_FIRST_FREE_PDF_FILES)
  "ServiceNow_Intern_Interview_Experience_1.pdf": "servicenow/ServiceNow_Intern_Interview_Experience_1.pdf",
  "ServiceNow_Intern_Interview_Experience_2.pdf": "servicenow/ServiceNow_Intern_Interview_Experience_2.pdf",
  "ServiceNow_IC2_Interview_Experience_1.pdf": "servicenow/ServiceNow_IC2_Interview_Experience_1.pdf",
  "ServiceNow_IC2_Interview_Experience_2.pdf": "servicenow/ServiceNow_IC2_Interview_Experience_2.pdf",
  "ServiceNow_IC3_Interview_Experience_1.pdf": "servicenow/ServiceNow_IC3_Interview_Experience_1.pdf",

  // Company-wise Preparation: Uber (5 PDFs — 1st PDF FREE via COMPANY_FIRST_FREE_PDF_FILES)
  "Uber_SWE_Interview_Experience_1.pdf": "uber/Uber_SWE_Interview_Experience_1.pdf",
  "Uber_Freight_SWE3_Interview_Experience_1.pdf": "uber/Uber_Freight_SWE3_Interview_Experience_1.pdf",
  "Uber_SDE_2_Interview_Experience_1.pdf": "uber/Uber_SDE_2_Interview_Experience_1.pdf",
  "Uber_SDE_2_Interview_Experience_2.pdf": "uber/Uber_SDE_2_Interview_Experience_2.pdf",
  "Uber_SDE_2_Interview_Experience_3.pdf": "uber/Uber_SDE_2_Interview_Experience_3.pdf",

  // Company-wise Preparation: Zomato (5 PDFs — 1st PDF FREE via COMPANY_FIRST_FREE_PDF_FILES)
  "Zomato_Intern_Interview_Experience_1.pdf": "zomato/Zomato_Intern_Interview_Experience_1.pdf",
  "Zomato_SDE_1_Interview_Experience_1.pdf": "zomato/Zomato_SDE_1_Interview_Experience_1.pdf",
  "Zomato_SDE_1_Interview_Experience_2.pdf": "zomato/Zomato_SDE_1_Interview_Experience_2.pdf",
  "Zomato_SDE_1_Interview_Experience_3.pdf": "zomato/Zomato_SDE_1_Interview_Experience_3.pdf",
  "Zomato_SDE_Interview_Experience_1.pdf": "zomato/Zomato_SDE_Interview_Experience_1.pdf",

  // Company-wise Preparation: NVIDIA (4 PDFs — 1st PDF FREE via COMPANY_FIRST_FREE_PDF_FILES)
  "NVIDIA_Platform_Engineer_Interview_Experience_1.pdf": "nvidia/NVIDIA_Platform_Engineer_Interview_Experience_1.pdf",
  "NVIDIA_Solutions_Engineer_Interview_Experience_1.pdf": "nvidia/NVIDIA_Solutions_Engineer_Interview_Experience_1.pdf",
  "NVIDIA_Senior_SSE_Interview_Experience_1.pdf": "nvidia/NVIDIA_Senior_SSE_Interview_Experience_1.pdf",
  "NVIDIA_Senior_SSE_Interview_Experience_2.pdf": "nvidia/NVIDIA_Senior_SSE_Interview_Experience_2.pdf",

  // Company-wise Preparation: Atlassian (2 PDFs — 1st PDF FREE via COMPANY_FIRST_FREE_PDF_FILES)
  "Atlassian_SDE_2_Interview_Experience_1.pdf": "atlassian/Atlassian_SDE_2_Interview_Experience_1.pdf",
  "Atlassian_SDE_2_Interview_Experience_2.pdf": "atlassian/Atlassian_SDE_2_Interview_Experience_2.pdf",

  // Company-wise Preparation: JPMorgan Chase (2 PDFs — 1st PDF FREE via COMPANY_FIRST_FREE_PDF_FILES)
  "JPMorgan_Chase_SDE_2_Interview_Experience_1.pdf": "jpmorgan-chase/JPMorgan_Chase_SDE_2_Interview_Experience_1.pdf",
  "JPMorgan_Chase_Senior_DE_Interview_Experience_1.pdf": "jpmorgan-chase/JPMorgan_Chase_Senior_DE_Interview_Experience_1.pdf",

  // Company-wise Preparation: Meta (1 PDF — FREE via COMPANY_FIRST_FREE_PDF_FILES)
  "Meta_Data_Engineer_Interview_Experience_1.pdf": "meta/Meta_Data_Engineer_Interview_Experience_1.pdf",

  // Company-wise Preparation: Samsung (1 PDF — FREE via COMPANY_FIRST_FREE_PDF_FILES)
  "Samsung_SDE_1_Interview_Experience_1.pdf": "samsung/Samsung_SDE_1_Interview_Experience_1.pdf",
};

/**
 * Resolves local file fallback when running locally or during transition
 */
function streamLocalPdfResponse(
  localFilePath: string,
  rangeHeader: string | null,
  commonHeaders: Record<string, string>
) {
  const stat = fs.statSync(localFilePath);
  const totalSize = stat.size;

  if (rangeHeader && rangeHeader.startsWith("bytes=")) {
    const parts = rangeHeader.replace(/bytes=/, "").split("-");
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : totalSize - 1;

    if (!isNaN(start) && start < totalSize) {
      const finalEnd = Math.min(end, totalSize - 1);
      const chunkSize = finalEnd - start + 1;
      const chunkBuffer = Buffer.alloc(chunkSize);
      const fd = fs.openSync(localFilePath, "r");
      try {
        fs.readSync(fd, chunkBuffer, 0, chunkSize, start);
      } finally {
        fs.closeSync(fd);
      }

      return new Response(chunkBuffer, {
        status: 206,
        headers: {
          ...commonHeaders,
          "Content-Range": `bytes ${start}-${finalEnd}/${totalSize}`,
          "Content-Length": String(chunkSize),
        },
      });
    }
  }

  const fileBuffer = fs.readFileSync(localFilePath);
  return new Response(fileBuffer, {
    status: 200,
    headers: {
      ...commonHeaders,
      "Content-Length": String(totalSize),
    },
  });
}

function resolveLocalPdfFile(safeBaseName: string, registeredRelPath: string): string | null {
  const privateVaultRoots = [
    path.resolve(process.cwd(), "protected_notes"),
    path.resolve(process.cwd(), "BEENEXT_DSA_NOTES"),
  ];

  for (const vaultRoot of privateVaultRoots) {
    if (!fs.existsSync(vaultRoot)) continue;

    // A. Check mapped relative subpath (e.g., DBMS/DBMS.pdf)
    const fullCandidatePath = path.resolve(vaultRoot, registeredRelPath);
    if (fullCandidatePath.startsWith(vaultRoot) && fs.existsSync(fullCandidatePath)) {
      try {
        if (fs.statSync(fullCandidatePath).isFile()) {
          return fullCandidatePath;
        }
      } catch {
        // continue
      }
    }

    // B. Check flat file inside vaultRoot
    const flatCandidatePath = path.resolve(vaultRoot, safeBaseName);
    if (flatCandidatePath.startsWith(vaultRoot) && fs.existsSync(flatCandidatePath)) {
      try {
        if (fs.statSync(flatCandidatePath).isFile()) {
          return flatCandidatePath;
        }
      } catch {
        // continue
      }
    }
  }

  return null;
}

export async function GET(req: Request) {
  try {
    // Parse and resolve requested note file first to identify publicly accessible free notes
    const { searchParams } = new URL(req.url);
    const requestedFile = searchParams.get("file") || searchParams.get("noteId");

    let safeBaseName = requestedFile ? path.basename(requestedFile).trim() : "";
    // Normalize C++ if URL query string converted '+' to spaces
    if (
      safeBaseName &&
      !ALLOWED_NOTE_PDFS[safeBaseName] &&
      safeBaseName.replace(/\s+/g, "++") in ALLOWED_NOTE_PDFS
    ) {
      safeBaseName = safeBaseName.replace(/\s+/g, "++");
    }

    const registeredRelPath = safeBaseName ? ALLOWED_NOTE_PDFS[safeBaseName] : undefined;
    const isPublicFreeNote = Boolean(
      registeredRelPath &&
        (PUBLIC_FREE_NOTE_PDFS.has(registeredRelPath) ||
          COMPANY_FIRST_FREE_PDF_FILES.has(safeBaseName))
    );

    if (!isPublicFreeNote) {
      // 1. Authentication Check: Unauthenticated requests receive 401
      const session = await getCurrentUser();
      if (!session || !session.id) {
        return NextResponse.json(
          { error: "Authentication required to access premium notes." },
          { status: 401 }
        );
      }

      // 2. Fresh User & Membership Verification from PostgreSQL Database
      const user = await prisma.user.findUnique({
        where: { id: session.id },
        select: {
          id: true,
          email: true,
          role: true,
          membershipType: true,
          membershipExpiresAt: true,
        },
      });

      if (!user) {
        return NextResponse.json(
          { error: "User account not found." },
          { status: 401 }
        );
      }

      // 3. Authorization Check: Active Plus membership or Administrator required
      const isPlus = user.role === "ADMIN" || isUserActivePlus(user);
      if (!isPlus) {
        return NextResponse.json(
          {
            error: "Active BEENEXT> Plus membership is required to access premium notes.",
            code: "PLUS_REQUIRED",
          },
          { status: 403 }
        );
      }
    }

    // 4. File Parameter Validation
    if (!requestedFile) {
      return NextResponse.json(
        { error: "No note file specified." },
        { status: 400 }
      );
    }

    // 5. Strict Allowlist Verification: File must be registered in ALLOWED_NOTE_PDFS
    if (!registeredRelPath) {
      return NextResponse.json(
        { error: "Requested note is not authorized or available." },
        { status: 404 }
      );
    }

    // Check for HTTP Range header
    const rangeHeader = req.headers.get("range");

    // Common security response headers
    const commonHeaders: Record<string, string> = {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${safeBaseName}"`,
      "Cache-Control": "private, no-cache, no-store, must-revalidate",
      Pragma: "no-cache",
      Expires: "0",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "SAMEORIGIN",
      "Content-Security-Policy": "default-src 'self'",
      "Accept-Ranges": "bytes",
    };



    // 6. Primary Storage: Secure Private Cloud Storage (Cloudflare R2 / AWS S3)
    const cloudNote = await getPrivateCloudNote(registeredRelPath, rangeHeader);
    if (cloudNote) {
      const responseHeaders = { ...commonHeaders };
      if (cloudNote.contentLength !== undefined) {
        responseHeaders["Content-Length"] = String(cloudNote.contentLength);
      }
      if (cloudNote.contentRange) {
        responseHeaders["Content-Range"] = cloudNote.contentRange;
      }

      return new Response(cloudNote.stream as any, {
        status: cloudNote.statusCode,
        headers: responseHeaders,
      });
    }

    // 7. Secondary / Development Fallback: Local Private Filesystem
    const localFilePath = resolveLocalPdfFile(safeBaseName, registeredRelPath);
    if (localFilePath && fs.existsSync(localFilePath)) {
      return streamLocalPdfResponse(localFilePath, rangeHeader, commonHeaders);
    }

    // 8. File Not Found in either Cloud or Local Storage
    return NextResponse.json(
      { error: "Note document is currently being prepared." },
      { status: 404 }
    );
  } catch (error) {
    console.error("Notes stream error:", error);
    return NextResponse.json(
      { error: "Failed to stream note document." },
      { status: 500 }
    );
  }
}
