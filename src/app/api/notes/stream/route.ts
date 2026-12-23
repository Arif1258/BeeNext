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
  "Greedy_Algorithms.pdf",
  "Operating_Systems/Operating_Systems.pdf",
  "C_Programming/C_Programming.pdf",
  "SQL_Interview_Questions/SQL_Interview_Questions.pdf",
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
  "SQL_Interview_Questions.pdf": "SQL_Interview_Questions/SQL_Interview_Questions.pdf",

  // System Design
  "System_Design.pdf": "System_Design/System_Design.pdf",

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
            error: "Active BeeNext Plus membership is required to access premium notes.",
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
