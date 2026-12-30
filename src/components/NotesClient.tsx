"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useAuth } from "@/context/AuthContext";
import {
  Lock,
  Sparkles,
  BookOpen,
  X,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const ProtectedPdfViewer = dynamic(() => import("@/components/ProtectedPdfViewer"), {
  ssr: false,
  loading: () => (
    <div className="flex h-96 w-full items-center justify-center bg-neutral-900 text-xs font-mono text-neutral-400">
      Loading secure PDF viewer...
    </div>
  ),
});

interface NoteItem {
  id: string;
  title: string;
  pdfFile?: string;
  isFree?: boolean;
}

const DSA_TOPICS_NOTES: NoteItem[] = [
  { id: "beginner", title: "1. Beginner Problems", pdfFile: "Beginner_Problems.pdf", isFree: true },
  { id: "sorting", title: "2. Sorting Techniques", pdfFile: "Sorting_Algorithms.pdf" },
  { id: "arrays", title: "3. Arrays", pdfFile: "Arrays.pdf" },
  { id: "hashing", title: "4. Hashing", pdfFile: "Hashing.pdf" },
  { id: "binary-search", title: "5. Binary Search", pdfFile: "Binary_Search.pdf" },
  { id: "strings-basic", title: "6. Strings (Basic)", pdfFile: "Strings_Basic_and_Medium.pdf" },
  { id: "recursion", title: "7. Recursion", pdfFile: "Recursion.pdf" },
  { id: "linked-list", title: "8. Linked-List", pdfFile: "Linked_List.pdf" },
  { id: "bit-manipulation", title: "9. Bit Manipulation", pdfFile: "Bit_Manipulation.pdf" },
  { id: "greedy", title: "10. Greedy Algorithms", pdfFile: "Greedy_Algorithms.pdf", isFree: true },
  { id: "sliding-window", title: "11. Sliding Window", pdfFile: "Sliding_Window_Two_Pointer.pdf" },
  { id: "stack-queues", title: "12. Stack / Queues", pdfFile: "Stack_and_Queues.pdf" },
  { id: "binary-trees", title: "13. Binary Trees", pdfFile: "Binary_Trees.pdf" },
  { id: "bst", title: "14. Binary Search Trees", pdfFile: "Binary_Search_Trees.pdf" },
  { id: "heaps", title: "15. Heaps", pdfFile: "Heaps.pdf" },
  { id: "graphs", title: "16. Graphs", pdfFile: "Graphs.pdf" },
  { id: "dp", title: "17. Dynamic Programming", pdfFile: "Dynamic_Programming.pdf" },
  { id: "tries", title: "18. Tries", pdfFile: "Tries.pdf" },
  { id: "strings-advanced", title: "19. Strings (Advanced)", pdfFile: "Strings_Advanced_Algorithms.pdf" },
  { id: "maths", title: "20. Maths", pdfFile: "Maths.pdf" },
];

const CS_FUNDAMENTALS_NOTES: NoteItem[] = [
  { id: "dbms", title: "DBMS", pdfFile: "DBMS.pdf", isFree: true },
  { id: "os", title: "Operating System", pdfFile: "Operating_Systems.pdf", isFree: true },
  { id: "cn", title: "Computer Networks", pdfFile: "Computer_Networks.pdf" },
  { id: "oops", title: "OOPS", pdfFile: "OOPS.pdf" },
];

const PROGRAMMING_LANG_NOTES: NoteItem[] = [
  { id: "c-lang", title: "C", pdfFile: "C_Programming.pdf", isFree: true },
  { id: "cpp-lang", title: "C++", pdfFile: "C++_Programming.pdf" },
  { id: "java-lang", title: "Java", pdfFile: "Java_Programming.pdf" },
  { id: "python-lang", title: "Python", pdfFile: "Python_Programming.pdf" },
];

const FRONTEND_DEV_NOTES: NoteItem[] = [
  { id: "html", title: "HTML", pdfFile: "HTML.pdf", isFree: true },
  { id: "css", title: "CSS", pdfFile: "CSS.pdf" },
  { id: "javascript", title: "JavaScript", pdfFile: "JavaScript.pdf" },
  { id: "react", title: "React", pdfFile: "React.pdf" },
];

const BACKEND_DEV_NOTES: NoteItem[] = [
  { id: "nodejs", title: "Node.js", pdfFile: "Node_js.pdf", isFree: true },
  { id: "expressjs", title: "Express.js", pdfFile: "Express_js.pdf" },
  { id: "springboot", title: "Spring Boot", pdfFile: "Spring_Boot.pdf" },
];

const DATABASE_NOTES: NoteItem[] = [
  { id: "mysql", title: "MySQL", pdfFile: "MySQL.pdf", isFree: true },
  { id: "mongodb", title: "MongoDB", pdfFile: "MongoDB.pdf" },
];

const DEVOPS_NOTES: NoteItem[] = [
  { id: "docker", title: "Docker", pdfFile: "Docker.pdf", isFree: true },
  { id: "kubernetes", title: "Kubernetes", pdfFile: "Kubernetes.pdf" },
];

const VERSION_CONTROL_NOTES: NoteItem[] = [
  { id: "git-github", title: "Git & GitHub", pdfFile: "Git_and_GitHub.pdf", isFree: true },
];

const SQL_INTERVIEW_NOTES: NoteItem[] = [
  {
    id: "sql-interview-questions",
    title: "SQL Interview Questions",
    pdfFile: "SQL_Interview_Questions.pdf",
    isFree: true,
  },
  {
    id: "sql-practice-questions-with-answers",
    title: "SQL Practice Questions with Answers",
    pdfFile: "SQL_Practice_Questions_with_Answers.pdf",
  },
];

const SYSTEM_DESIGN_LLD_NOTES: NoteItem[] = [
  { id: "lld-01-intro", title: "1. Introduction to LLD", pdfFile: "LLD_01_Introduction_to_LLD.pdf", isFree: true },
  { id: "lld-02-solid", title: "2. SOLID Principles", pdfFile: "LLD_02_SOLID_Principles.pdf" },
  { id: "lld-03-uml", title: "3. UML Diagrams", pdfFile: "LLD_03_UML_Diagrams.pdf" },
  { id: "lld-04-creational", title: "4. Creational Patterns", pdfFile: "LLD_04_Creational_Design_Patterns.pdf" },
  { id: "lld-05-structural", title: "5. Structural Patterns", pdfFile: "LLD_05_Structural_Design_Patterns.pdf" },
  { id: "lld-06-behavioural", title: "6. Behavioural Patterns", pdfFile: "LLD_06_Behavioural_Design_Patterns.pdf" },
  { id: "lld-07-concurrency", title: "7. Concurrency & Threads", pdfFile: "LLD_07_Multithreading_and_Concurrency.pdf" },
  { id: "lld-08-di", title: "8. Dependency Injection", pdfFile: "LLD_08_Dependency_Injection.pdf" },
  { id: "lld-09-exceptions", title: "9. Error Handling", pdfFile: "LLD_09_Exceptions_and_Error_Handling.pdf" },
  { id: "lld-10-best-practices", title: "10. LLD Best Practices", pdfFile: "LLD_10_Best_Practices_in_LLD.pdf" },
  { id: "lld-11-case-studies-1", title: "11. Case Studies (1)", pdfFile: "LLD_11_Interview_Case_Studies_Part_1.pdf" },
  { id: "lld-12-case-studies-2", title: "12. Case Studies (2)", pdfFile: "LLD_12_Interview_Case_Studies_Part_2.pdf" },
];

const SYSTEM_DESIGN_HLD_NOTES: NoteItem[] = [
  { id: "hld-01-intro", title: "1. Introduction to HLD", pdfFile: "HLD_01_Introduction_to_HLD.pdf", isFree: true },
  { id: "hld-02-scalability", title: "2. Scalability & Performance", pdfFile: "HLD_02_Scalability_and_Performance.pdf" },
  { id: "hld-03-networking", title: "3. Networking Fundamentals", pdfFile: "HLD_03_Networking_Fundamentals.pdf" },
  { id: "hld-04-load-balancing", title: "4. Load Balancing", pdfFile: "HLD_04_Load_Balancing.pdf" },
  { id: "hld-05-caching", title: "5. Caching", pdfFile: "HLD_05_Caching.pdf" },
  { id: "hld-06-db-design", title: "6. Database Design", pdfFile: "HLD_06_Database_Design.pdf" },
  { id: "hld-07-db-scaling", title: "7. Database Scaling", pdfFile: "HLD_07_Database_Scaling.pdf" },
  { id: "hld-08-distributed", title: "8. Distributed Systems", pdfFile: "HLD_08_Distributed_Systems.pdf" },
  { id: "hld-09-queues", title: "9. Message Queues", pdfFile: "HLD_09_Message_Queues.pdf" },
  { id: "hld-10-cdn", title: "10. CDN", pdfFile: "HLD_10_Content_Delivery_Networks.pdf" },
  { id: "hld-11-api-design", title: "11. API Design", pdfFile: "HLD_11_API_Design.pdf" },
  { id: "hld-12-microservices", title: "12. Microservices", pdfFile: "HLD_12_Microservices_Architecture.pdf" },
  { id: "hld-13-rate-limiting", title: "13. Rate Limiting", pdfFile: "HLD_13_Rate_Limiting.pdf" },
  { id: "hld-14-storage", title: "14. Distributed Storage", pdfFile: "HLD_14_Distributed_Storage.pdf" },
  { id: "hld-15-reliability", title: "15. Reliability & Fault Tolerance", pdfFile: "HLD_15_Reliability_and_Fault_Tolerance.pdf" },
  { id: "hld-16-security", title: "16. Security in System Design", pdfFile: "HLD_16_Security_in_System_Design.pdf" },
  { id: "hld-17-monitoring", title: "17. Monitoring & Observability", pdfFile: "HLD_17_Monitoring_and_Observability.pdf" },
  { id: "hld-18-estimation", title: "18. System Estimation", pdfFile: "HLD_18_System_Design_Estimation.pdf" },
  { id: "hld-19-cases-1", title: "19. Case Studies - Part 1", pdfFile: "HLD_19_Case_Studies_Part_1.pdf" },
  { id: "hld-20-cases-2", title: "20. Case Studies - Part 2", pdfFile: "HLD_20_Case_Studies_Part_2.pdf" },
  { id: "hld-21-cases-3", title: "21. Case Studies - Part 3", pdfFile: "HLD_21_Case_Studies_Part_3.pdf" },
];

const QUANTITATIVE_APTITUDE_NOTES: NoteItem[] = [
  { id: "qa-01-number-system", title: "1. Number System", pdfFile: "QA_01_Number_System.pdf", isFree: true },
  { id: "qa-02-hcf-and-lcm", title: "2. HCF & LCM", pdfFile: "QA_02_HCF_and_LCM.pdf" },
  { id: "qa-03-simplification-and-approximation", title: "3. Simplification", pdfFile: "QA_03_Simplification_and_Approximation.pdf" },
  { id: "qa-04-fractions-and-decimals", title: "4. Fractions & Decimals", pdfFile: "QA_04_Fractions_and_Decimals.pdf" },
  { id: "qa-05-surds-and-indices", title: "5. Surds & Indices", pdfFile: "QA_05_Surds_and_Indices.pdf" },
  { id: "qa-06-percentages", title: "6. Percentages", pdfFile: "QA_06_Percentages.pdf" },
  { id: "qa-07-ratio-and-proportion", title: "7. Ratio & Proportion", pdfFile: "QA_07_Ratio_and_Proportion.pdf" },
  { id: "qa-08-averages", title: "8. Averages", pdfFile: "QA_08_Averages.pdf" },
  { id: "qa-09-problems-on-ages", title: "9. Problems on Ages", pdfFile: "QA_09_Problems_on_Ages.pdf" },
  { id: "qa-10-profit-loss-and-discount", title: "10. Profit & Loss", pdfFile: "QA_10_Profit_Loss_and_Discount.pdf" },
  { id: "qa-11-simple-and-compound-interest", title: "11. SI & CI", pdfFile: "QA_11_Simple_and_Compound_Interest.pdf" },
  { id: "qa-12-mixtures-and-alligation", title: "12. Mixtures", pdfFile: "QA_12_Mixtures_and_Alligation.pdf" },
  { id: "qa-13-partnership", title: "13. Partnership", pdfFile: "QA_13_Partnership.pdf" },
  { id: "qa-14-time-and-work", title: "14. Time & Work", pdfFile: "QA_14_Time_and_Work.pdf" },
  { id: "qa-15-pipes-and-cisterns", title: "15. Pipes & Cisterns", pdfFile: "QA_15_Pipes_and_Cisterns.pdf" },
  { id: "qa-16-time-speed-and-distance", title: "16. Speed & Distance", pdfFile: "QA_16_Time_Speed_and_Distance.pdf" },
  { id: "qa-17-problems-on-trains", title: "17. Problems on Trains", pdfFile: "QA_17_Problems_on_Trains.pdf" },
  { id: "qa-18-boats-and-streams", title: "18. Boats & Streams", pdfFile: "QA_18_Boats_and_Streams.pdf" },
  { id: "qa-19-permutations-and-combinations", title: "19. Perm & Comb", pdfFile: "QA_19_Permutations_and_Combinations.pdf" },
  { id: "qa-20-probability", title: "20. Probability", pdfFile: "QA_20_Probability.pdf" },
  { id: "qa-21-mensuration", title: "21. Mensuration", pdfFile: "QA_21_Mensuration.pdf" },
  { id: "qa-22-algebra", title: "22. Algebra", pdfFile: "QA_22_Algebra.pdf" },
  { id: "qa-23-geometry", title: "23. Geometry", pdfFile: "QA_23_Geometry.pdf" },
  { id: "qa-24-progressions-and-series", title: "24. Progressions", pdfFile: "QA_24_Progressions_and_Series.pdf" },
  { id: "qa-25-data-interpretation", title: "25. Data Interpretation", pdfFile: "QA_25_Data_Interpretation.pdf" },
  { id: "qa-26-data-sufficiency", title: "26. Data Sufficiency", pdfFile: "QA_26_Data_Sufficiency.pdf" },
];

const LOGICAL_REASONING_NOTES: NoteItem[] = [
  { id: "lr-01-number-series", title: "1. Number Series", pdfFile: "LR_01_Number_Series.pdf", isFree: true },
  { id: "lr-02-alphabet-series", title: "2. Alphabet Series", pdfFile: "LR_02_Alphabet_Series.pdf" },
  { id: "lr-03-coding-and-decoding", title: "3. Coding & Decoding", pdfFile: "LR_03_Coding_and_Decoding.pdf" },
  { id: "lr-04-blood-relations", title: "4. Blood Relations", pdfFile: "LR_04_Blood_Relations.pdf" },
  { id: "lr-05-direction-sense", title: "5. Direction Sense", pdfFile: "LR_05_Direction_Sense.pdf" },
  { id: "lr-06-order-and-ranking", title: "6. Order & Ranking", pdfFile: "LR_06_Order_and_Ranking.pdf" },
  { id: "lr-07-analogy-and-classification", title: "7. Analogy & Classif.", pdfFile: "LR_07_Analogy_and_Classification.pdf" },
  { id: "lr-08-syllogisms", title: "8. Syllogisms", pdfFile: "LR_08_Syllogisms.pdf" },
  { id: "lr-09-linear-seating-arrangements", title: "9. Linear Seating", pdfFile: "LR_09_Linear_Seating_Arrangements.pdf" },
  { id: "lr-10-circular-seating-arrangements", title: "10. Circular Seating", pdfFile: "LR_10_Circular_Seating_Arrangements.pdf" },
  { id: "lr-11-logical-puzzles", title: "11. Logical Puzzles", pdfFile: "LR_11_Logical_Puzzles.pdf" },
  { id: "lr-12-clocks", title: "12. Clocks", pdfFile: "LR_12_Clocks.pdf" },
  { id: "lr-13-calendars", title: "13. Calendars", pdfFile: "LR_13_Calendars.pdf" },
  { id: "lr-14-statement-and-assumptions", title: "14. Assumptions", pdfFile: "LR_14_Statement_and_Assumptions.pdf" },
  { id: "lr-15-statement-and-conclusions", title: "15. Conclusions", pdfFile: "LR_15_Statement_and_Conclusions.pdf" },
  { id: "lr-16-statement-and-arguments", title: "16. Arguments", pdfFile: "LR_16_Statement_and_Arguments.pdf" },
  { id: "lr-17-cause-and-effect", title: "17. Cause & Effect", pdfFile: "LR_17_Cause_and_Effect.pdf" },
  { id: "lr-18-course-of-action", title: "18. Course of Action", pdfFile: "LR_18_Course_of_Action.pdf" },
  { id: "lr-19-decision-making", title: "19. Decision Making", pdfFile: "LR_19_Decision_Making.pdf" },
  { id: "lr-20-logical-venn-diagrams", title: "20. Venn Diagrams", pdfFile: "LR_20_Logical_Venn_Diagrams.pdf" },
  { id: "lr-21-input-output-reasoning", title: "21. Input-Output", pdfFile: "LR_21_Input_Output_Reasoning.pdf" },
  { id: "lr-22-inequalities", title: "22. Inequalities", pdfFile: "LR_22_Inequalities.pdf" },
  { id: "lr-23-non-verbal-reasoning", title: "23. Non-Verbal", pdfFile: "LR_23_Non_Verbal_Reasoning.pdf" },
  { id: "lr-24-cubes-and-dice", title: "24. Cubes & Dice", pdfFile: "LR_24_Cubes_and_Dice.pdf" },
  { id: "lr-25-critical-reasoning", title: "25. Critical Reasoning", pdfFile: "LR_25_Critical_Reasoning.pdf" },
];

const VERBAL_ABILITY_NOTES: NoteItem[] = [
  { id: "va-01-parts-of-speech", title: "1. Parts of Speech", pdfFile: "VA_01_Parts_of_Speech.pdf", isFree: true },
  { id: "va-02-tenses", title: "2. Tenses", pdfFile: "VA_02_Tenses.pdf" },
  { id: "va-03-articles", title: "3. Articles", pdfFile: "VA_03_Articles.pdf" },
  { id: "va-04-prepositions", title: "4. Prepositions", pdfFile: "VA_04_Prepositions.pdf" },
  { id: "va-05-subject-verb-agreement", title: "5. Subj-Verb Agr.", pdfFile: "VA_05_Subject_Verb_Agreement.pdf" },
  { id: "va-06-active-and-passive-voice", title: "6. Active & Passive", pdfFile: "VA_06_Active_and_Passive_Voice.pdf" },
  { id: "va-07-direct-and-indirect-speech", title: "7. Direct & Indirect", pdfFile: "VA_07_Direct_and_Indirect_Speech.pdf" },
  { id: "va-08-sentence-correction", title: "8. Sentence Correct.", pdfFile: "VA_08_Sentence_Correction.pdf" },
  { id: "va-09-error-spotting", title: "9. Error Spotting", pdfFile: "VA_09_Error_Spotting.pdf" },
  { id: "va-10-sentence-improvement", title: "10. Sent. Improvement", pdfFile: "VA_10_Sentence_Improvement.pdf" },
  { id: "va-11-fill-in-the-blanks", title: "11. Fill in Blanks", pdfFile: "VA_11_Fill_in_the_Blanks.pdf" },
  { id: "va-12-synonyms-and-antonyms", title: "12. Synonyms & Ant.", pdfFile: "VA_12_Synonyms_and_Antonyms.pdf" },
  { id: "va-13-one-word-substitution", title: "13. One-Word Subst.", pdfFile: "VA_13_One_Word_Substitution.pdf" },
  { id: "va-14-idioms-and-phrases", title: "14. Idioms & Phrases", pdfFile: "VA_14_Idioms_and_Phrases.pdf" },
  { id: "va-15-vocabulary-and-word-roots", title: "15. Vocab & Roots", pdfFile: "VA_15_Vocabulary_and_Word_Roots.pdf" },
  { id: "va-16-spelling-correction", title: "16. Spelling Correct.", pdfFile: "VA_16_Spelling_Correction.pdf" },
  { id: "va-17-para-jumbles", title: "17. Para Jumbles", pdfFile: "VA_17_Para_Jumbles.pdf" },
  { id: "va-18-sentence-completion", title: "18. Sent. Completion", pdfFile: "VA_18_Sentence_Completion.pdf" },
  { id: "va-19-cloze-test", title: "19. Cloze Test", pdfFile: "VA_19_Cloze_Test.pdf" },
  { id: "va-20-reading-comprehension", title: "20. Reading Comp.", pdfFile: "VA_20_Reading_Comprehension.pdf" },
  { id: "va-21-verbal-analogies", title: "21. Verbal Analogies", pdfFile: "VA_21_Verbal_Analogies.pdf" },
  { id: "va-22-paragraph-completion", title: "22. Para Completion", pdfFile: "VA_22_Paragraph_Completion.pdf" },
];

interface NoteSectionConfig {
  num: number;
  title: string;
  rows: NoteItem[][];
}

const NOTE_SECTIONS: NoteSectionConfig[] = [
  { num: 1, title: "Section 1: DSA Topic Notes", rows: [DSA_TOPICS_NOTES] },
  { num: 2, title: "Section 2: CS Fundamentals", rows: [CS_FUNDAMENTALS_NOTES] },
  { num: 3, title: "Section 3: Programming Languages", rows: [PROGRAMMING_LANG_NOTES] },
  { num: 4, title: "Section 4: Frontend Development", rows: [FRONTEND_DEV_NOTES] },
  { num: 5, title: "Section 5: Backend Development", rows: [BACKEND_DEV_NOTES] },
  { num: 6, title: "Section 6: Database", rows: [DATABASE_NOTES] },
  { num: 7, title: "Section 7: DevOps", rows: [DEVOPS_NOTES] },
  { num: 8, title: "Section 8: Version Control", rows: [VERSION_CONTROL_NOTES] },
  { num: 9, title: "Section 9: SQL Interview Questions", rows: [SQL_INTERVIEW_NOTES] },
  { num: 10, title: "Section 10: System Design - LLD", rows: [SYSTEM_DESIGN_LLD_NOTES] },
  { num: 11, title: "Section 11: System Design - HLD", rows: [SYSTEM_DESIGN_HLD_NOTES] },
  { num: 12, title: "Section 12: Quantitative Aptitude", rows: [QUANTITATIVE_APTITUDE_NOTES] },
  { num: 13, title: "Section 13: Logical Reasoning", rows: [LOGICAL_REASONING_NOTES] },
  { num: 14, title: "Section 14: Verbal Ability", rows: [VERBAL_ABILITY_NOTES] },
];

// Authentic macOS Finder Style Subtle Dull Red Folder SVG
const MacFolderIcon = ({
  isLocked = false,
  isFree = false,
}: {
  isLocked?: boolean;
  isFree?: boolean;
}) => (
  <div className="relative inline-block select-none transition-transform duration-150 group-hover:scale-105">
    <svg
      viewBox="0 0 100 82"
      className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow-md"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Back tab */}
      <path
        d="M6 14C6 9.58172 9.58172 6 14 6H38C41.5 6 44.5 8 47 12L51 18H86C90.4183 18 94 21.5817 94 26V68C94 72.4183 90.4183 76 86 76H14C9.58172 76 6 72.4183 6 68V14Z"
        fill="#662626"
      />
      {/* Front body */}
      <path
        d="M6 23C6 19.6863 8.68629 17 12 17H88C91.3137 17 94 19.6863 94 23V68C94 72.4183 90.4183 76 86 76H14C9.58172 76 6 72.4183 6 68V23Z"
        fill="url(#macFolderGradDullRed)"
      />
      {/* Subtle top edge highlight */}
      <path
        d="M7 23C7 20.2386 9.23858 18 12 18H88C90.7614 18 93 20.2386 93 23V24H7V23Z"
        fill="white"
        fillOpacity="0.2"
      />
      <defs>
        <linearGradient
          id="macFolderGradDullRed"
          x1="50"
          y1="17"
          x2="50"
          y2="76"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#964040" />
          <stop offset="1" stopColor="#6E2626" />
        </linearGradient>
      </defs>
    </svg>
    {isFree && (
      <span
        data-testid="folder-free-badge"
        className="absolute -top-1 -right-1.5 px-1.5 py-[1px] rounded bg-[#FEF08A] border border-[#FACC15]/80 text-neutral-950 text-[8px] sm:text-[8.5px] font-mono font-extrabold uppercase tracking-wider leading-tight shadow-sm"
      >
        FREE
      </span>
    )}
    {isLocked && (
      <span className="absolute bottom-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-900/90 border border-neutral-700 text-neutral-400">
        <Lock className="h-2.5 w-2.5 text-neutral-300" />
      </span>
    )}
  </div>
);

export default function NotesClient() {
  const { user, isPlusMember } = useAuth();
  const [selectedNote, setSelectedNote] = useState<NoteItem | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const viewerContainerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("webkitfullscreenchange", handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = () => {
    if (!isFullscreen && !document.fullscreenElement) {
      if (viewerContainerRef.current?.requestFullscreen) {
        viewerContainerRef.current.requestFullscreen().catch(() => {
          setIsFullscreen(true);
        });
      } else {
        setIsFullscreen(true);
      }
    } else {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => { });
      }
      setIsFullscreen(false);
    }
  };

  const handleCloseViewer = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => { });
    }
    setIsFullscreen(false);
    setSelectedNote(null);
  };

  const canOpenNote = (note: NoteItem | null) => Boolean(note && (note.isFree || isPlusMember));

  const handleOpenNote = (note: NoteItem) => {
    if (!canOpenNote(note)) {
      setSelectedNote(note);
      setShowUpgradeModal(true);
      return;
    }
    setSelectedNote(note);
  };

  const renderMacFolder = (note: NoteItem) => {
    return (
      <button
        type="button"
        key={note.id}
        onClick={() => handleOpenNote(note)}
        className="group flex flex-col items-center justify-start p-2.5 rounded-xl border border-transparent hover:border-white/[0.08] hover:bg-white/[0.04] cursor-pointer transition-all duration-150 select-none text-center focus:outline-none focus-visible:border-brand-red/60"
        title={note.title}
      >
        <MacFolderIcon isLocked={!isPlusMember && !note.isFree} isFree={note.isFree} />
        <span className="mt-2 text-[11px] sm:text-xs font-medium text-neutral-300 group-hover:text-white leading-tight line-clamp-2 max-w-[108px] text-center transition-colors">
          {note.title}
        </span>
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-brand-black text-white py-6 sm:py-8 px-4 sm:px-6 lg:px-8 selection:bg-brand-red selection:text-white">
      <div className="mx-auto w-full max-w-[1440px] space-y-6 sm:space-y-7">
        {/* Top Security & Copyright Warning Banner */}


        {/* Header Hero */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              BEENEXT<span className="text-brand-red">&gt;</span> NOTES
            </h1>
            <p className="text-neutral-400 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Curated technical study guides across DSA, core CS fundamentals, programming, databases, DevOps, and SQL interviews. Plus members can view all documents.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
            {!isPlusMember && (
              <Link
                href="/membership"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-xs sm:text-sm font-mono font-bold shadow-brand transition-all"
              >
                <Sparkles className="h-4 w-4" />
                <span>Upgrade to Plus</span>
              </Link>
            )}
          </div>
        </div>

        {/* Organized Notes Sections */}
        <div className="space-y-5">
          {NOTE_SECTIONS.map((section) => (
            <section
              key={section.num}
              className="rounded-2xl border border-white/[0.07] bg-brand-card/65 p-4 sm:p-5 lg:p-6 space-y-4"
            >
              <div className="flex items-center gap-2.5 border-b border-white/[0.06] pb-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-red text-white font-mono font-bold text-xs shrink-0">
                  {section.num}
                </span>
                <h2 className="text-sm sm:text-base lg:text-lg font-bold text-white tracking-tight truncate">
                  {section.title}
                </h2>
              </div>

              <div className="space-y-5">
                {section.rows.map((row, rowIdx) => (
                  <div
                    key={rowIdx}
                    className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-x-2 sm:gap-x-3 gap-y-4"
                  >
                    {row.map(renderMacFolder)}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Protected Embedded PDF Viewer Modal for Authorized or Free Notes */}
      {selectedNote && canOpenNote(selectedNote) && (
        <div
          ref={viewerContainerRef}
          className={
            selectedNote.pdfFile || isFullscreen
              ? "fixed inset-0 z-50 bg-neutral-950 flex flex-col w-screen h-[100dvh] max-w-none overflow-hidden"
              : "fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-4"
          }
        >
          {selectedNote.pdfFile ? (
            <ProtectedPdfViewer
              file={selectedNote.pdfFile}
              title={selectedNote.title}
              userEmail={user?.email || (selectedNote.isFree ? "Free Access" : "Licensed Member")}
              isFullscreen={isFullscreen}
              onToggleFullscreen={toggleFullscreen}
              onClose={handleCloseViewer}
            />
          ) : (
            <div className="bg-neutral-950 border border-brand-border rounded-2xl w-full max-w-2xl flex flex-col shadow-2xl overflow-hidden relative">
              <div className="flex items-center justify-between border-b border-brand-border px-4 py-2.5 bg-neutral-900/95 shrink-0">
                <div className="flex items-center gap-2 truncate">
                  <BookOpen className="h-4 w-4 text-brand-red shrink-0" />
                  <h3 className="text-sm font-bold text-white truncate">
                    {selectedNote.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleCloseViewer}
                  className="p-1 rounded-lg border border-neutral-700 bg-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-500 transition-colors"
                  title="Close Viewer"
                  aria-label="Close Viewer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex flex-col items-center justify-center text-center px-4 py-12 select-none">
                <div className="h-16 w-16 rounded-2xl bg-neutral-800/60 border border-neutral-700/60 flex items-center justify-center text-neutral-400 mb-4 shadow-inner">
                  <BookOpen className="h-8 w-8 text-brand-red" />
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-white mb-2">
                  {selectedNote.title} Notes
                </h4>
                <p className="text-xs sm:text-sm text-neutral-400 max-w-md leading-relaxed mb-4">
                  This study guide is currently being prepared and will be available for Plus members soon.
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-300 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-full">
                  <Sparkles className="h-3.5 w-3.5 text-brand-red" />
                  <span>Included in your Plus Membership</span>
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Upgrade Prompt Modal in Center of Screen for Normal Users */}
      {showUpgradeModal && selectedNote && !canOpenNote(selectedNote) && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => {
            setShowUpgradeModal(false);
            setSelectedNote(null);
          }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-brand-card border border-brand-border rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl relative text-left"
          >
            <button
              type="button"
              onClick={() => {
                setShowUpgradeModal(false);
                setSelectedNote(null);
              }}
              className="absolute top-4 right-4 rounded-lg p-1.5 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3 pr-8">
              <div className="h-10 w-10 rounded-xl bg-brand-red/15 border border-brand-red/30 flex items-center justify-center text-brand-red shrink-0">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-tight">
                  Plus Membership Required
                </h3>
                <p className="text-xs text-brand-red font-mono font-medium">
                  {selectedNote.title}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              Access to curated engineering notes, PDF guides, and topic breakdowns is available exclusively to <strong className="text-white">BEENEXT<span className="text-brand-red">&gt;</span> Plus</strong> members.
            </p>

            <div className="space-y-2 rounded-xl bg-neutral-900 border border-neutral-800 p-3.5 text-xs text-neutral-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-brand-red shrink-0" />
                <span>All 20 DSA Topic Guides</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-brand-red shrink-0" />
                <span>CS Fundamentals &amp; Programming Languages</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-brand-red shrink-0" />
                <span>Frontend, Backend, Database, DevOps &amp; Version Control</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setShowUpgradeModal(false);
                  setSelectedNote(null);
                }}
                className="flex-1 py-2.5 px-4 rounded-xl border border-neutral-800 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 text-xs font-mono font-medium transition-colors text-center"
              >
                Close
              </button>
              <Link
                href="/membership"
                onClick={() => {
                  setShowUpgradeModal(false);
                  setSelectedNote(null);
                }}
                className="flex-1 py-2.5 px-4 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-xs font-mono font-bold transition-all shadow-brand flex items-center justify-center gap-1.5 text-center"
              >
                <span>Upgrade to Plus</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
