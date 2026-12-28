/**
 * Server-Only SQL Practice Test Cases & Verified Solutions
 * NEVER import this file from any "use client" component or public page prop.
 */
import type { SqlCell } from "./sqlPracticeProblems";

export interface SqlTestCase {
  label: string;
  isSample: boolean;
  seedSql: string;
  expectedColumns: string[];
  expectedRows: SqlCell[][];
}

export interface SqlProblemServerSpec {
  slug: string;
  ordered: boolean;
  ddl: string;
  verifiedSolution: string;
  solutionExplanation: string;
  testCases: SqlTestCase[];
}

const SQL_PRACTICE_SERVER_FIRST_5: Record<string, SqlProblemServerSpec> = {
  "duplicate-email-finder": {
    slug: "duplicate-email-finder",
    ordered: false,
    ddl: `CREATE TABLE users (id INT PRIMARY KEY, email TEXT NOT NULL);`,
    verifiedSolution: `SELECT email
FROM users
GROUP BY email
HAVING COUNT(*) > 1;`,
    solutionExplanation:
      "GROUP BY puts rows with the same email into one group. HAVING COUNT(*) > 1 keeps only emails that appear two or more times. WHERE filters rows before grouping, so we use HAVING here.",
    testCases: [
      {
        label: "Sample Case",
        isSample: true,
        seedSql: `INSERT INTO users (id, email) VALUES (1,'maya@example.com'),(2,'liam@example.com'),(3,'maya@example.com'),(4,'noah@example.com');`,
        expectedColumns: ["email"],
        expectedRows: [["maya@example.com"]],
      },
      {
        label: "Hidden Test 1 (No Duplicates — Empty Result)",
        isSample: false,
        seedSql: `INSERT INTO users (id, email) VALUES (1,'one@x.com'),(2,'two@x.com'),(3,'three@x.com');`,
        expectedColumns: ["email"],
        expectedRows: [],
      },
      {
        label: "Hidden Test 2 (Multiple Duplicates, Triplicates)",
        isSample: false,
        seedSql: `INSERT INTO users (id, email) VALUES (1,'a@x.com'),(2,'b@x.com'),(3,'a@x.com'),(4,'a@x.com'),(5,'b@x.com'),(6,'c@x.com');`,
        expectedColumns: ["email"],
        expectedRows: [["a@x.com"], ["b@x.com"]],
      },
      {
        label: "Hidden Test 3 (All Same Email)",
        isSample: false,
        seedSql: `INSERT INTO users (id, email) VALUES (1,'same@x.com'),(2,'same@x.com'),(3,'same@x.com');`,
        expectedColumns: ["email"],
        expectedRows: [["same@x.com"]],
      },
    ],
  },

  "employees-with-salaries": {
    slug: "employees-with-salaries",
    ordered: false,
    ddl: `CREATE TABLE staff (staff_id INT PRIMARY KEY, full_name TEXT);
CREATE TABLE pay_records (staff_id INT PRIMARY KEY, monthly_pay INT);`,
    verifiedSolution: `SELECT s.staff_id, s.full_name, p.monthly_pay
FROM staff s, pay_records p
WHERE s.staff_id = p.staff_id;`,
    solutionExplanation:
      "Listing both tables with a comma and filtering WHERE s.staff_id = p.staff_id matches rows that exist in both tables. It works just like an INNER JOIN, so unmatched employees or orphan pay records are excluded.",
    testCases: [
      {
        label: "Sample Case",
        isSample: true,
        seedSql: `INSERT INTO staff VALUES (1,'Ananya'),(2,'Kabir'),(3,'Meera');
INSERT INTO pay_records VALUES (1,52000),(3,64000);`,
        expectedColumns: ["staff_id", "full_name", "monthly_pay"],
        expectedRows: [
          [1, "Ananya", 52000],
          [3, "Meera", 64000],
        ],
      },
      {
        label: "Hidden Test 1 (No Matches — Empty Result)",
        isSample: false,
        seedSql: `INSERT INTO staff VALUES (1,'Ravi'),(2,'Tara');
INSERT INTO pay_records VALUES (9,45000),(10,55000);`,
        expectedColumns: ["staff_id", "full_name", "monthly_pay"],
        expectedRows: [],
      },
      {
        label: "Hidden Test 2 (NULL Salary Value Preserved)",
        isSample: false,
        seedSql: `INSERT INTO staff VALUES (1,'Dev'),(2,'Isha'),(3,'Om');
INSERT INTO pay_records VALUES (1,NULL),(2,70000),(99,80000);`,
        expectedColumns: ["staff_id", "full_name", "monthly_pay"],
        expectedRows: [
          [1, "Dev", null],
          [2, "Isha", 70000],
        ],
      },
      {
        label: "Hidden Test 3 (All Matched + Extra Orphan Pay Record)",
        isSample: false,
        seedSql: `INSERT INTO staff VALUES (10,'Zoya'),(20,'Arjun');
INSERT INTO pay_records VALUES (10,40000),(20,40000),(30,90000);`,
        expectedColumns: ["staff_id", "full_name", "monthly_pay"],
        expectedRows: [
          [10, "Zoya", 40000],
          [20, "Arjun", 40000],
        ],
      },
    ],
  },

  "highest-grade-per-student": {
    slug: "highest-grade-per-student",
    ordered: true,
    ddl: `CREATE TABLE course_scores (student_id INT, course_id INT, score INT, PRIMARY KEY (student_id, course_id));`,
    verifiedSolution: `WITH ranked AS (
  SELECT
    student_id,
    course_id,
    score,
    ROW_NUMBER() OVER (
      PARTITION BY student_id
      ORDER BY score DESC, course_id ASC
    ) AS rn
  FROM course_scores
)
SELECT student_id, course_id, score
FROM ranked
WHERE rn = 1
ORDER BY student_id ASC;`,
    solutionExplanation:
      "ROW_NUMBER() numbers each student's rows separately using PARTITION BY student_id. Sorting by score DESC puts the top score first, and course_id ASC breaks ties by picking the smallest course ID. Keeping rn = 1 gives one winner per student.",
    testCases: [
      {
        label: "Sample Case",
        isSample: true,
        seedSql: `INSERT INTO course_scores VALUES (2,102,94),(2,101,94),(1,101,88),(1,103,97),(3,101,78),(3,102,83);`,
        expectedColumns: ["student_id", "course_id", "score"],
        expectedRows: [
          [1, 103, 97],
          [2, 101, 94],
          [3, 102, 83],
        ],
      },
      {
        label: "Hidden Test 1 (Empty Table)",
        isSample: false,
        seedSql: ``,
        expectedColumns: ["student_id", "course_id", "score"],
        expectedRows: [],
      },
      {
        label: "Hidden Test 2 (Three-Way Tie & Reverse Input Order)",
        isSample: false,
        seedSql: `INSERT INTO course_scores VALUES (5,30,100),(5,10,100),(5,20,100),(2,5,50),(2,1,50);`,
        expectedColumns: ["student_id", "course_id", "score"],
        expectedRows: [
          [2, 1, 50],
          [5, 10, 100],
        ],
      },
      {
        label: "Hidden Test 3 (Zero Scores & Single Row)",
        isSample: false,
        seedSql: `INSERT INTO course_scores VALUES (7,9,0),(4,2,0),(4,1,0);`,
        expectedColumns: ["student_id", "course_id", "score"],
        expectedRows: [
          [4, 1, 0],
          [7, 9, 0],
        ],
      },
    ],
  },

  "days-warmer-than-yesterday": {
    slug: "days-warmer-than-yesterday",
    ordered: false,
    ddl: `CREATE TABLE daily_temp (id INT PRIMARY KEY, record_date TEXT UNIQUE, temp_c INT);`,
    verifiedSolution: `SELECT w1.id
FROM daily_temp w1
INNER JOIN daily_temp w2
  ON date(w1.record_date, '-1 day') = w2.record_date
WHERE w1.temp_c > w2.temp_c;`,
    solutionExplanation:
      "We join daily_temp to itself so w1 (today) pairs with w2 (exact previous calendar day using date(w1.record_date, '-1 day')). Missing days are skipped safely, and NULL temperatures never match '>' in SQL.",
    testCases: [
      {
        label: "Sample Case",
        isSample: true,
        seedSql: `INSERT INTO daily_temp VALUES (1,'2024-05-01',21),(2,'2024-05-02',25),(3,'2024-05-03',23),(4,'2024-05-04',29);`,
        expectedColumns: ["id"],
        expectedRows: [[2], [4]],
      },
      {
        label: "Hidden Test 1 (Missing Calendar Day Gap)",
        isSample: false,
        seedSql: `INSERT INTO daily_temp VALUES (1,'2024-05-01',10),(2,'2024-05-03',30),(3,'2024-05-04',28),(4,'2024-05-05',35);`,
        expectedColumns: ["id"],
        expectedRows: [[4]],
      },
      {
        label: "Hidden Test 2 (NULL Temperatures & Decreasing Days)",
        isSample: false,
        seedSql: `INSERT INTO daily_temp VALUES (1,'2024-06-01',20),(2,'2024-06-02',NULL),(3,'2024-06-03',30),(4,'2024-06-04',25);`,
        expectedColumns: ["id"],
        expectedRows: [],
      },
      {
        label: "Hidden Test 3 (Month Boundary & Equal Temps)",
        isSample: false,
        seedSql: `INSERT INTO daily_temp VALUES (1,'2024-01-31',-5),(2,'2024-02-01',-2),(3,'2024-02-02',-2),(4,'2024-02-03',0);`,
        expectedColumns: ["id"],
        expectedRows: [[2], [4]],
      },
    ],
  },

  "large-countries": {
    slug: "large-countries",
    ordered: false,
    ddl: `CREATE TABLE nations (name TEXT PRIMARY KEY, region TEXT, area_km2 INT, population INT, gdp INT);`,
    verifiedSolution: `SELECT name, population, area_km2
FROM nations
WHERE area_km2 >= 3000000
   OR population >= 25000000;`,
    solutionExplanation:
      "OR matches a row if at least one rule holds. Using >= includes countries that sit right on either limit (3,000,000 km2 or 25,000,000 people).",
    testCases: [
      {
        label: "Sample Case",
        isSample: true,
        seedSql: `INSERT INTO nations VALUES ('Veridia','North',650000,26000000,420000000),('Solara','Europe',310000,5200000,180000000),('Aurelia','South',3400000,12000000,510000000),('Kestrel','Island',4200,95000,4500000),('Orbis','Asia',1100000,24999999,310000000);`,
        expectedColumns: ["name", "population", "area_km2"],
        expectedRows: [
          ["Veridia", 26000000, 650000],
          ["Aurelia", 12000000, 3400000],
        ],
      },
      {
        label: "Hidden Test 1 (Exact Boundaries Included)",
        isSample: false,
        seedSql: `INSERT INTO nations VALUES ('ExactArea','East',3000000,100,1),('ExactPop','West',100,25000000,1),('JustUnder','Central',2999999,24999999,1);`,
        expectedColumns: ["name", "population", "area_km2"],
        expectedRows: [
          ["ExactArea", 100, 3000000],
          ["ExactPop", 25000000, 100],
        ],
      },
      {
        label: "Hidden Test 2 (NULL Values With One Passing Column)",
        isSample: false,
        seedSql: `INSERT INTO nations VALUES ('NullArea','North',NULL,30000000,1),('NullPop','South',4000000,NULL,1),('BothNull','Island',NULL,NULL,1);`,
        expectedColumns: ["name", "population", "area_km2"],
        expectedRows: [
          ["NullArea", 30000000, null],
          ["NullPop", null, 4000000],
        ],
      },
      {
        label: "Hidden Test 3 (None Qualify — Empty Result)",
        isSample: false,
        seedSql: `INSERT INTO nations VALUES ('TinyA','Europe',1000,50000,10),('TinyB','Asia',50000,100000,20);`,
        expectedColumns: ["name", "population", "area_km2"],
        expectedRows: [],
      },
    ],
  },
};

import { SQL_PRACTICE_EXTRA_SERVER } from "./sqlPracticeExtraServer";

export const SQL_PRACTICE_SERVER_SPECS: Record<string, SqlProblemServerSpec> = {
  ...SQL_PRACTICE_SERVER_FIRST_5,
  ...SQL_PRACTICE_EXTRA_SERVER,
};

export function getSqlServerSpec(slug: string): SqlProblemServerSpec | null {
  return SQL_PRACTICE_SERVER_SPECS[slug] ?? null;
}
