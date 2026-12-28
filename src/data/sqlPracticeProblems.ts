/**
 * Public SQL Practice Problem Definitions (First 5 Problems — Safe for Client Bundle)
 * NEVER put hidden test cases or verified solutions in this file.
 * Hidden tests & solutions live exclusively in src/data/sqlPracticeServer.ts.
 */

export type SqlCell = string | number | null;

export interface SqlTableData {
  name: string;
  columns: string[];
  rows: SqlCell[][];
}

export interface SqlTableSchema {
  name: string;
  columns: Array<{ name: string; type: string; note?: string }>;
}

export interface SqlPracticeProblemPublic {
  order: number;
  slug: string;
  title: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  topic: string;
  description: string;
  schemas: SqlTableSchema[];
  sampleTables: SqlTableData[];
  expectedOutput: {
    columns: string[];
    rows: SqlCell[][];
  };
  sampleExplanation: string;
  dialectNote?: string;
  ordered: boolean;
  starterCode: string;
}

export const SQL_PRACTICE_PROBLEMS_FIRST_5: SqlPracticeProblemPublic[] = [
  {
    order: 1,
    slug: "duplicate-email-finder",
    title: "Duplicate Email Finder",
    difficulty: "EASY",
    topic: "Aggregation & Grouping",
    description:
      "You have a users table with an id and a lowercase email address. Every id is unique and email is never NULL. Find every email address that appears more than once. Return the result in any order.",
    schemas: [
      {
        name: "users",
        columns: [
          { name: "id", type: "INT", note: "Primary key" },
          { name: "email", type: "TEXT", note: "Not NULL, lowercase" },
        ],
      },
    ],
    sampleTables: [
      {
        name: "users",
        columns: ["id", "email"],
        rows: [
          [1, "maya@example.com"],
          [2, "liam@example.com"],
          [3, "maya@example.com"],
          [4, "noah@example.com"],
        ],
      },
    ],
    expectedOutput: {
      columns: ["email"],
      rows: [["maya@example.com"]],
    },
    sampleExplanation:
      "maya@example.com appears twice (rows 1 and 3). The other emails appear only once.",
    ordered: false,
    starterCode: `-- Write your SQLite query below\nSELECT email\nFROM users\n-- Complete the query\n;`,
  },
  {
    order: 2,
    slug: "employees-with-salaries",
    title: "Employees With Salaries",
    difficulty: "EASY",
    topic: "Joins & Relationships",
    description:
      "Employee names and salary records are stored in two tables: staff and pay_records. Write a query to show staff_id, full_name, and monthly_pay only for employees who have a matching salary record. Return rows in any order.",
    schemas: [
      {
        name: "staff",
        columns: [
          { name: "staff_id", type: "INT", note: "Primary key" },
          { name: "full_name", type: "TEXT" },
        ],
      },
      {
        name: "pay_records",
        columns: [
          { name: "staff_id", type: "INT", note: "Primary key" },
          { name: "monthly_pay", type: "INT", note: "May be NULL" },
        ],
      },
    ],
    sampleTables: [
      {
        name: "staff",
        columns: ["staff_id", "full_name"],
        rows: [
          [1, "Ananya"],
          [2, "Kabir"],
          [3, "Meera"],
        ],
      },
      {
        name: "pay_records",
        columns: ["staff_id", "monthly_pay"],
        rows: [
          [1, 52000],
          [3, 64000],
        ],
      },
    ],
    expectedOutput: {
      columns: ["staff_id", "full_name", "monthly_pay"],
      rows: [
        [1, "Ananya", 52000],
        [3, "Meera", 64000],
      ],
    },
    sampleExplanation:
      "Ananya (1) and Meera (3) have matching rows in pay_records. Kabir (2) has no record in pay_records, so he is skipped. Tip: both implicit comma-join and INNER JOIN return the same matching rows.",
    ordered: false,
    starterCode: `-- Return staff_id, full_name, monthly_pay for matched employees\nSELECT s.staff_id, s.full_name, p.monthly_pay\nFROM staff s, pay_records p\n-- Add matching condition\n;`,
  },
  {
    order: 3,
    slug: "highest-grade-per-student",
    title: "Highest Grade Per Student",
    difficulty: "MEDIUM",
    topic: "Window Functions",
    description:
      "The course_scores table stores each student's score per course. Return student_id, course_id, and score for each student's highest score. If a student has a tie for their top score, pick the row with the smallest course_id. Sort the final output by student_id ascending.",
    schemas: [
      {
        name: "course_scores",
        columns: [
          { name: "student_id", type: "INT", note: "Part of composite PK" },
          { name: "course_id", type: "INT", note: "Part of composite PK" },
          { name: "score", type: "INT" },
        ],
      },
    ],
    sampleTables: [
      {
        name: "course_scores",
        columns: ["student_id", "course_id", "score"],
        rows: [
          [2, 102, 94],
          [2, 101, 94],
          [1, 101, 88],
          [1, 103, 97],
          [3, 101, 78],
          [3, 102, 83],
        ],
      },
    ],
    expectedOutput: {
      columns: ["student_id", "course_id", "score"],
      rows: [
        [1, 103, 97],
        [2, 101, 94],
        [3, 102, 83],
      ],
    },
    sampleExplanation:
      "Student 1's best score is 97 (course 103). Student 2 ties at 94 across courses 101 and 102, so we pick course 101 (smaller ID). Student 3's best score is 83 (course 102).",
    ordered: true,
    starterCode: `-- Write your SQLite query below\nWITH ranked AS (\n  SELECT student_id, course_id, score\n  FROM course_scores\n)\nSELECT student_id, course_id, score\nFROM ranked\nORDER BY student_id ASC;`,
  },
  {
    order: 4,
    slug: "days-warmer-than-yesterday",
    title: "Days Warmer Than Yesterday",
    difficulty: "MEDIUM",
    topic: "Joins & Relationships",
    description:
      "The daily_temp table stores one temperature reading per date (each record_date is unique). Find the id of every date whose temperature is strictly higher than the previous calendar day's temperature. Ignore days where the previous calendar day is missing or either temperature is NULL. Return ids in any order.",
    schemas: [
      {
        name: "daily_temp",
        columns: [
          { name: "id", type: "INT", note: "Primary key" },
          { name: "record_date", type: "TEXT", note: "Unique YYYY-MM-DD date" },
          { name: "temp_c", type: "INT", note: "May be NULL" },
        ],
      },
    ],
    sampleTables: [
      {
        name: "daily_temp",
        columns: ["id", "record_date", "temp_c"],
        rows: [
          [1, "2024-05-01", 21],
          [2, "2024-05-02", 25],
          [3, "2024-05-03", 23],
          [4, "2024-05-04", 29],
        ],
      },
    ],
    expectedOutput: {
      columns: ["id"],
      rows: [[2], [4]],
    },
    sampleExplanation:
      "On 2024-05-02 (25 > 21) and 2024-05-04 (29 > 23), it was warmer than the day before.",
    dialectNote:
      "SQLite date helper: date(d1.record_date, '-1 day') gives the exact previous calendar day in YYYY-MM-DD format.",
    ordered: false,
    starterCode: `-- SQLite tip: use date(w1.record_date, '-1 day') = w2.record_date\nSELECT w1.id\nFROM daily_temp w1\n-- Self-join with previous calendar day\n;`,
  },
  {
    order: 5,
    slug: "large-countries",
    title: "Large Countries",
    difficulty: "EASY",
    topic: "Filtering & Sorting",
    description:
      "The nations table stores details about countries. A country is large if its area_km2 is at least 3,000,000 OR its population is at least 25,000,000. Return name, population, and area_km2 for all large countries in any order.",
    schemas: [
      {
        name: "nations",
        columns: [
          { name: "name", type: "TEXT", note: "Primary key" },
          { name: "region", type: "TEXT" },
          { name: "area_km2", type: "INT", note: "May be NULL" },
          { name: "population", type: "INT", note: "May be NULL" },
          { name: "gdp", type: "INT" },
        ],
      },
    ],
    sampleTables: [
      {
        name: "nations",
        columns: ["name", "region", "area_km2", "population", "gdp"],
        rows: [
          ["Veridia", "North", 650000, 26000000, 420000000],
          ["Solara", "Europe", 310000, 5200000, 180000000],
          ["Aurelia", "South", 3400000, 12000000, 510000000],
          ["Kestrel", "Island", 4200, 95000, 4500000],
          ["Orbis", "Asia", 1100000, 24999999, 310000000],
        ],
      },
    ],
    expectedOutput: {
      columns: ["name", "population", "area_km2"],
      rows: [
        ["Veridia", 26000000, 650000],
        ["Aurelia", 12000000, 3400000],
      ],
    },
    sampleExplanation:
      "Veridia has population >= 25,000,000 and Aurelia has area_km2 >= 3,000,000. Orbis is just 1 person below the limit, so it is excluded.",
    ordered: false,
    starterCode: `-- Write your SQLite query below\nSELECT name, population, area_km2\nFROM nations\n-- Add filter conditions\n;`,
  },
];

import { SQL_PRACTICE_EXTRA_PUBLIC } from "./sqlPracticeExtraPublic";

export const SQL_PRACTICE_PROBLEMS: SqlPracticeProblemPublic[] = [
  ...SQL_PRACTICE_PROBLEMS_FIRST_5,
  ...SQL_PRACTICE_EXTRA_PUBLIC,
];

export function getSqlProblemBySlug(slug: string): SqlPracticeProblemPublic | null {
  return SQL_PRACTICE_PROBLEMS.find((p) => p.slug === slug) ?? null;
}
