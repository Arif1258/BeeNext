export default [
  {
    num: 55,
    title: "Swap Consecutive Seats",
    diff: "Core",
    topic: "Conditional Logic & NULL Handling",
    question: "A classroom seating chart assigns students to consecutive seat numbers starting at 1 in the Seat table (id is the primary key and increases without gaps). Swap the assigned seat numbers of every adjacent pair (1 with 2, 3 with 4, and so on). If the total number of students is odd, keep the final student in the same seat. Return id and student ordered by id ascending.",
    schema: "Seat(id int, student varchar)",
    sql: `SELECT
  CASE
    WHEN id % 2 = 1 AND id = (SELECT MAX(id) FROM Seat) THEN id
    WHEN id % 2 = 1 THEN id + 1
    ELSE id - 1
  END AS id,
  student
FROM Seat
ORDER BY id ASC;`,
    explanation: "The CASE expression reassigns each seat number in order from top to bottom. Checking the final odd seat first keeps an unpaired last student unchanged; every other odd seat shifts up by 1, and every even seat shifts down by 1. Ordering by the reassigned id produces the swapped seating chart (note: Oracle uses MOD(id, 2) instead of %).",
    inputs: [
      {
        name: "Seat",
        sqlName: "Seat",
        columns: ["id", "student"],
        rows: [
          [1, "Abbot"],
          [2, "Doris"],
          [3, "Emerson"],
          [4, "Green"],
          [5, "Jeames"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["id", "student"],
      rows: [
        [1, "Doris"],
        [2, "Abbot"],
        [3, "Green"],
        [4, "Emerson"],
        [5, "Jeames"],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Seat (id INT PRIMARY KEY, student VARCHAR(100));`,
  },
  {
    num: 56,
    title: "Exceeding Tweet Length",
    diff: "Basic",
    topic: "String Functions",
    question: "A microblogging platform limits posts stored in the Tweet table (tweet_id is the primary key). The content column holds only letters, digits, spaces (' '), and exclamation marks ('!'). A post is flagged as invalid if its character count is strictly greater than 15. Return the tweet_id of every invalid post in any order.",
    schema: "Tweet(tweet_id int, content varchar)",
    sql: `SELECT tweet_id
FROM Tweet
WHERE LENGTH(content) > 15;`,
    explanation: "LENGTH(content) measures the size of each post, and filtering with > 15 keeps only tweets strictly longer than the limit (a 15-character tweet stays valid). Because content contains only ASCII characters, byte length and character length are identical. For multi-byte UTF-8 text in MySQL, prefer CHAR_LENGTH(content) so accented letters or emojis count as single characters.",
    inputs: [
      {
        name: "Tweet",
        sqlName: "Tweet",
        columns: ["tweet_id", "content"],
        rows: [
          [1, "Hello World!"],
          [2, "This tweet has more than fifteen characters!"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["tweet_id"],
      rows: [[2]],
    },
    ordered: false,
    ddl: `CREATE TABLE Tweet (tweet_id INT PRIMARY KEY, content VARCHAR(255));`,
  },
  {
    num: 57,
    title: "Find the Largest Window Between User Visits",
    diff: "Core",
    topic: "Window Functions",
    question: "The UserVisits table logs when each user visited a retail site (no primary key; duplicate rows may appear, and all visit dates are on or before '2021-01-01'). Treating '2021-01-01' as today, compute for every user_id the largest gap in days between a visit and the next visit right after it (or '2021-01-01' for the user's latest visit). Return user_id and biggest_window ordered by user_id ascending.",
    schema: "UserVisits(user_id int, visit_date date)",
    sql: `WITH visit_gaps AS (
  SELECT
    user_id,
    visit_date,
    COALESCE(
      LEAD(visit_date) OVER (PARTITION BY user_id ORDER BY visit_date),
      DATE '2021-01-01'
    ) AS next_visit
  FROM UserVisits
)
SELECT
  user_id,
  MAX(DATEDIFF(next_visit, visit_date)) AS biggest_window
FROM visit_gaps
GROUP BY user_id
ORDER BY user_id ASC;`,
    sqliteSql: `WITH visit_gaps AS (
  SELECT
    user_id,
    visit_date,
    COALESCE(
      LEAD(visit_date) OVER (PARTITION BY user_id ORDER BY visit_date),
      '2021-01-01'
    ) AS next_visit
  FROM UserVisits
)
SELECT
  user_id,
  MAX(CAST(julianday(next_visit) - julianday(visit_date) AS INT)) AS biggest_window
FROM visit_gaps
GROUP BY user_id
ORDER BY user_id ASC;`,
    explanation: "LEAD() peeks at each user's next chronological visit date without needing a self-join, and COALESCE() fills in '2021-01-01' after the final visit. Duplicate same-day visits produce a 0-day gap, so they never distort MAX(). DATEDIFF() gives the day difference in MySQL (PostgreSQL uses next_visit - visit_date directly, and SQLite uses julianday subtraction).",
    inputs: [
      {
        name: "UserVisits",
        sqlName: "UserVisits",
        columns: ["user_id", "visit_date"],
        rows: [
          [1, "2020-11-28"],
          [1, "2020-10-20"],
          [1, "2020-12-03"],
          [2, "2020-10-05"],
          [2, "2020-12-09"],
          [3, "2020-11-11"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["user_id", "biggest_window"],
      rows: [
        [1, 39],
        [2, 65],
        [3, 51],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE UserVisits (user_id INT, visit_date DATE);`,
  },
  {
    num: 58,
    title: "Students Enrolled in Courses",
    diff: "Basic",
    topic: "Joins & Relationships",
    question: "An e-learning system stores learner profiles in Students (primary key student_id) and course registrations in Enrollments. The two tables share only one column name: student_id. Using ONLY NATURAL JOIN syntax, list the name and course for every enrolled student. Rows may be returned in any order.",
    schema: "Students(student_id int, name varchar), Enrollments(student_id int, course varchar)",
    sql: `SELECT name, course
FROM Students
NATURAL JOIN Enrollments;`,
    explanation: "NATURAL JOIN automatically performs an inner join on every column that shares the same name in both tables—here, student_id. Students without matching enrollment rows (such as Neha) are excluded. Outside exercises like this, prefer explicit INNER JOIN ... ON so adding a same-named column later cannot silently alter the join condition.",
    inputs: [
      {
        name: "Students",
        sqlName: "Students",
        columns: ["student_id", "name"],
        rows: [
          [1, "Aarav"],
          [2, "Neha"],
          [3, "Rohan"],
        ],
      },
      {
        name: "Enrollments",
        sqlName: "Enrollments",
        columns: ["student_id", "course"],
        rows: [
          [1, "Math"],
          [1, "Physics"],
          [3, "Chemistry"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["name", "course"],
      rows: [
        ["Aarav", "Math"],
        ["Aarav", "Physics"],
        ["Rohan", "Chemistry"],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Students (student_id INT PRIMARY KEY, name VARCHAR(100));
CREATE TABLE Enrollments (student_id INT, course VARCHAR(100));`,
  },
  {
    num: 59,
    title: "Merge Recent Orders from Multiple Sources",
    diff: "Basic",
    topic: "Set Operations & Merging",
    question: "Order records live in two separate tables with identical columns: OnlineOrders and StoreOrders (each has primary key order_id). Combine both sources to return every unique order placed on or after '2023-01-01'. Select columns in the order order_id, order_date, amount, and sort the final result by amount descending.",
    schema: "OnlineOrders(order_id int, order_date date, amount int), StoreOrders(order_id int, order_date date, amount int)",
    sql: `SELECT order_id, order_date, amount
FROM OnlineOrders
WHERE order_date >= '2023-01-01'
UNION
SELECT order_id, order_date, amount
FROM StoreOrders
WHERE order_date >= '2023-01-01'
ORDER BY amount DESC;`,
    explanation: "Each SELECT filters out orders earlier than '2023-01-01' before combining, keeping the merge step smaller. UNION (unlike UNION ALL) automatically removes exact duplicate rows that appear in both systems, such as order 3. A single ORDER BY at the very end sorts the combined output from highest amount to lowest.",
    inputs: [
      {
        name: "OnlineOrders",
        sqlName: "OnlineOrders",
        columns: ["order_id", "order_date", "amount"],
        rows: [
          [1, "2023-01-05", 500],
          [2, "2022-12-20", 300],
          [3, "2023-02-01", 700],
        ],
      },
      {
        name: "StoreOrders",
        sqlName: "StoreOrders",
        columns: ["order_id", "order_date", "amount"],
        rows: [
          [3, "2023-02-01", 700],
          [4, "2023-03-10", 400],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["order_id", "order_date", "amount"],
      rows: [
        [3, "2023-02-01", 700],
        [1, "2023-01-05", 500],
        [4, "2023-03-10", 400],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE OnlineOrders (order_id INT PRIMARY KEY, order_date DATE, amount INT);
CREATE TABLE StoreOrders (order_id INT PRIMARY KEY, order_date DATE, amount INT);`,
  },
  {
    num: 60,
    title: "Special Bonus Calculation",
    diff: "Basic",
    topic: "Conditional Logic & NULL Handling",
    question: "Given the Employees table (primary key employee_id), calculate each worker's bonus amount. An employee receives a bonus equal to 100% of their salary when employee_id is odd AND their name does not begin with 'M'; everyone else receives 0. Return employee_id and bonus ordered by employee_id ascending.",
    schema: "Employees(employee_id int, name varchar, salary int)",
    sql: `SELECT
  employee_id,
  CASE
    WHEN employee_id % 2 = 1 AND name NOT LIKE 'M%' THEN salary
    ELSE 0
  END AS bonus
FROM Employees
ORDER BY employee_id ASC;`,
    explanation: "The CASE expression evaluates both eligibility rules for each row: employee_id % 2 = 1 checks for an odd ID, and name NOT LIKE 'M%' excludes names starting with M. Qualified employees receive their full salary, while all others fall into ELSE 0. Note that LIKE is case-sensitive in PostgreSQL by default, whereas MySQL and SQLite default to case-insensitive ASCII matching.",
    inputs: [
      {
        name: "Employees",
        sqlName: "Employees",
        columns: ["employee_id", "name", "salary"],
        rows: [
          [2, "Meir", 3000],
          [3, "Michael", 3800],
          [7, "Addilyn", 7400],
          [8, "Juan", 6100],
          [9, "Kannon", 7700],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["employee_id", "bonus"],
      rows: [
        [2, 0],
        [3, 0],
        [7, 7400],
        [8, 0],
        [9, 7700],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Employees (employee_id INT PRIMARY KEY, name VARCHAR(100), salary INT);`,
  },
  {
    num: 61,
    title: "Order Count per Customer",
    diff: "Basic",
    topic: "Aggregation & Grouping",
    question: "An e-commerce database tracks Customers (PK customer_id), Product (PK product_id), and Orders (PK order_id, referencing customer_id and product_id). Each order's spend is quantity * price. Find the customer_id and name of every customer who spent at least $100 in June 2020 AND at least $100 in July 2020. Rows may be returned in any order.",
    schema: "Customers(customer_id int, name varchar, country varchar), Product(product_id int, description varchar, price int), Orders(order_id int, customer_id int, product_id int, order_date date, quantity int)",
    sql: `SELECT c.customer_id, c.name
FROM Customers c
JOIN Orders o ON c.customer_id = o.customer_id
JOIN Product p ON o.product_id = p.product_id
WHERE o.order_date >= '2020-06-01' AND o.order_date < '2020-08-01'
GROUP BY c.customer_id, c.name
HAVING
  SUM(CASE WHEN o.order_date < '2020-07-01' THEN o.quantity * p.price ELSE 0 END) >= 100
  AND SUM(CASE WHEN o.order_date >= '2020-07-01' THEN o.quantity * p.price ELSE 0 END) >= 100;`,
    explanation: "The WHERE clause first restricts rows to June and July 2020 using a half-open date range so indexes on order_date remain usable. Grouping by both customer_id and name lets HAVING compute separate monthly totals via conditional SUM(CASE ...). Both monthly conditions must hold, so customers spending $100+ in only one month are filtered out.",
    inputs: [
      {
        name: "Customers",
        sqlName: "Customers",
        columns: ["customer_id", "name", "country"],
        rows: [
          [1, "Winston", "USA"],
          [2, "Jonathan", "Peru"],
          [3, "Moustafa", "Egypt"],
        ],
      },
      {
        name: "Product",
        sqlName: "Product",
        columns: ["product_id", "description", "price"],
        rows: [
          [10, "Phone", 300],
          [20, "T-Shirt", 10],
          [30, "Book", 45],
          [40, "Keychain", 2],
        ],
      },
      {
        name: "Orders",
        sqlName: "Orders",
        columns: ["order_id", "customer_id", "product_id", "order_date", "quantity"],
        rows: [
          [1, 1, 10, "2020-06-10", 1],
          [2, 1, 20, "2020-07-01", 1],
          [3, 1, 30, "2020-07-08", 2],
          [4, 2, 10, "2020-06-15", 2],
          [5, 2, 40, "2020-07-01", 10],
          [6, 3, 20, "2020-06-24", 2],
          [7, 3, 30, "2020-06-25", 2],
          [9, 3, 30, "2020-05-08", 3],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["customer_id", "name"],
      rows: [[1, "Winston"]],
    },
    ordered: false,
    ddl: `CREATE TABLE Customers (customer_id INT PRIMARY KEY, name VARCHAR(100), country VARCHAR(100));
CREATE TABLE Product (product_id INT PRIMARY KEY, description VARCHAR(100), price INT);
CREATE TABLE Orders (order_id INT PRIMARY KEY, customer_id INT, product_id INT, order_date DATE, quantity INT);`,
  },
  {
    num: 62,
    title: "Find Quiet Students in All Exams",
    diff: "Core",
    topic: "Subqueries & Set Logic",
    question: "A school records learners in Student (PK student_id) and test scores in Exam (composite PK exam_id, student_id). A student is called \"quiet\" if they sat for at least one exam and never achieved the highest score or the lowest score in any exam they took (including ties or single-student exams). Return student_id and student_name for all quiet students, ordered by student_id ascending.",
    schema: "Student(student_id int, student_name varchar), Exam(exam_id int, student_id int, score int)",
    sql: `WITH exam_bounds AS (
  SELECT
    exam_id,
    student_id,
    score,
    MIN(score) OVER (PARTITION BY exam_id) AS min_score,
    MAX(score) OVER (PARTITION BY exam_id) AS max_score
  FROM Exam
)
SELECT s.student_id, s.student_name
FROM Student s
JOIN exam_bounds e ON s.student_id = e.student_id
GROUP BY s.student_id, s.student_name
HAVING SUM(CASE WHEN e.score = e.min_score OR e.score = e.max_score THEN 1 ELSE 0 END) = 0
ORDER BY s.student_id ASC;`,
    explanation: "The CTE attaches each exam's lowest and highest score to every row using windowed MIN() and MAX() in a single pass. An INNER JOIN with Student automatically excludes anyone who took zero exams (like Will). Grouping per student and requiring zero extreme-score flags handles ties and one-person exams accurately.",
    inputs: [
      {
        name: "Student",
        sqlName: "Student",
        columns: ["student_id", "student_name"],
        rows: [
          [1, "Daniel"],
          [2, "Jade"],
          [3, "Stella"],
          [4, "Jonathan"],
          [5, "Will"],
        ],
      },
      {
        name: "Exam",
        sqlName: "Exam",
        columns: ["exam_id", "student_id", "score"],
        rows: [
          [10, 1, 70],
          [10, 2, 80],
          [10, 3, 90],
          [20, 1, 80],
          [30, 1, 70],
          [30, 3, 80],
          [30, 4, 90],
          [40, 1, 60],
          [40, 2, 70],
          [40, 4, 80],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["student_id", "student_name"],
      rows: [[2, "Jade"]],
    },
    ordered: true,
    ddl: `CREATE TABLE Student (student_id INT PRIMARY KEY, student_name VARCHAR(100));
CREATE TABLE Exam (exam_id INT, student_id INT, score INT, PRIMARY KEY (exam_id, student_id));`,
  },
  {
    num: 63,
    title: "Latest 2020 Login",
    diff: "Basic",
    topic: "Date & Time Functions",
    question: "The Logins table logs user sign-in events with composite primary key (user_id, time_stamp). Find each user's most recent login timestamp during the calendar year 2020, returning user_id and last_stamp. Exclude users who never logged in during 2020. Rows may be returned in any order.",
    schema: "Logins(user_id int, time_stamp datetime)",
    sql: `SELECT user_id, MAX(time_stamp) AS last_stamp
FROM Logins
WHERE time_stamp >= '2020-01-01 00:00:00'
  AND time_stamp < '2021-01-01 00:00:00'
GROUP BY user_id;`,
    explanation: "The half-open interval captures every timestamp in 2020—including fractional seconds on December 31—without wrapping time_stamp in a function like YEAR(), so indexes stay usable across PostgreSQL, MySQL, and SQLite. Because WHERE filters before grouping, users with no 2020 logins (like user 14) drop out automatically, and MAX() returns the latest remaining timestamp per user.",
    inputs: [
      {
        name: "Logins",
        sqlName: "Logins",
        columns: ["user_id", "time_stamp"],
        rows: [
          [6, "2020-06-30 15:06:07"],
          [6, "2021-04-21 14:06:06"],
          [6, "2019-03-07 00:18:15"],
          [8, "2020-02-01 05:10:53"],
          [8, "2020-12-30 00:46:50"],
          [2, "2020-01-16 02:49:50"],
          [2, "2019-08-25 07:59:08"],
          [14, "2019-07-14 09:00:00"],
          [14, "2021-01-06 11:59:59"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["user_id", "last_stamp"],
      rows: [
        [2, "2020-01-16 02:49:50"],
        [6, "2020-06-30 15:06:07"],
        [8, "2020-12-30 00:46:50"],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Logins (user_id INT, time_stamp DATETIME, PRIMARY KEY (user_id, time_stamp));`,
  },
  {
    num: 64,
    title: "Updated Bank Balances",
    diff: "Basic",
    topic: "Aggregation & Grouping",
    question: "A banking schema contains Users (PK account; unique name) and Transactions (PK trans_id; account links to Users.account; positive amounts represent deposits and negative amounts represent withdrawals). Compute each account's net balance by summing its transactions, and return name and balance for accounts strictly greater than 10,000. Rows may be returned in any order.",
    schema: "Users(account int, name varchar), Transactions(trans_id int, account int, amount int, transacted_on date)",
    sql: `SELECT u.name, SUM(t.amount) AS balance
FROM Users u
JOIN Transactions t ON u.account = t.account
GROUP BY u.account, u.name
HAVING SUM(t.amount) > 10000;`,
    explanation: "Joining Users and Transactions attaches each account owner's name to their signed transaction amounts. Grouping by both u.account and u.name follows strict ANSI SQL rules and prevents collisions even if names were not unique. HAVING SUM(t.amount) > 10000 filters out accounts after totaling, keeping only balances strictly above 10,000.",
    inputs: [
      {
        name: "Users",
        sqlName: "Users",
        columns: ["account", "name"],
        rows: [
          [900001, "Alice"],
          [900002, "Bob"],
          [900003, "Charlie"],
        ],
      },
      {
        name: "Transactions",
        sqlName: "Transactions",
        columns: ["trans_id", "account", "amount", "transacted_on"],
        rows: [
          [1, 900001, 7000, "2020-08-01"],
          [2, 900001, 7000, "2020-09-01"],
          [3, 900001, -3000, "2020-09-02"],
          [4, 900002, 1000, "2020-09-12"],
          [5, 900003, 6000, "2020-08-07"],
          [6, 900003, 6000, "2020-09-07"],
          [7, 900003, -4000, "2020-09-11"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["name", "balance"],
      rows: [["Alice", 11000]],
    },
    ordered: false,
    ddl: `CREATE TABLE Users (account INT PRIMARY KEY, name VARCHAR(100) UNIQUE);
CREATE TABLE Transactions (trans_id INT PRIMARY KEY, account INT, amount INT, transacted_on DATE);`,
  },
  {
    num: 65,
    title: "Find the First Device Logged In by Each Player",
    diff: "Basic",
    topic: "Window Functions",
    question: "The Activity table tracks gaming sessions with composite primary key (player_id, event_date). Each row records the device_id used and how many games_played occurred that day. Identify the device_id each player used on their earliest login date. Return player_id and device_id ordered by player_id ascending, then device_id ascending.",
    schema: "Activity(player_id int, device_id int, event_date date, games_played int)",
    sql: `WITH ranked_activity AS (
  SELECT
    player_id,
    device_id,
    ROW_NUMBER() OVER (PARTITION BY player_id ORDER BY event_date ASC) AS rn
  FROM Activity
)
SELECT player_id, device_id
FROM ranked_activity
WHERE rn = 1
ORDER BY player_id ASC, device_id ASC;`,
    explanation: "ROW_NUMBER() numbers each player's login records starting from 1 in chronological order. Because (player_id, event_date) is unique, each player has exactly one earliest date with rn = 1. Filtering WHERE rn = 1 cleanly returns both player_id and the associated device_id without an extra join back to Activity.",
    inputs: [
      {
        name: "Activity",
        sqlName: "Activity",
        columns: ["player_id", "device_id", "event_date", "games_played"],
        rows: [
          [1, 2, "2016-03-01", 5],
          [1, 2, "2016-05-02", 6],
          [2, 3, "2017-06-25", 1],
          [3, 1, "2016-03-02", 0],
          [3, 4, "2018-07-03", 5],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["player_id", "device_id"],
      rows: [
        [1, 2],
        [2, 3],
        [3, 1],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Activity (player_id INT, device_id INT, event_date DATE, games_played INT, PRIMARY KEY (player_id, event_date));`,
  },
  {
    num: 66,
    title: "Students Enrolled in Non-Existent Departments",
    diff: "Basic",
    topic: "Subqueries & Set Logic",
    question: "A university tracks active units in Departments (PK id) and learners in Students (PK id, referencing a department_id). Some student rows still point to department IDs that have been removed from Departments. Return the id and name of all such students in any order.",
    schema: "Departments(id int, name varchar), Students(id int, name varchar, department_id int)",
    sql: `SELECT s.id, s.name
FROM Students s
WHERE NOT EXISTS (
  SELECT 1
  FROM Departments d
  WHERE d.id = s.department_id
);`,
    explanation: "NOT EXISTS performs an anti-join check: it keeps a student row only when no row in Departments matches s.department_id. Unlike NOT IN, NOT EXISTS stays completely safe even if Departments.id were ever to contain a NULL value (which causes NOT IN to return zero rows). It also stops scanning Departments as soon as the first match is found.",
    inputs: [
      {
        name: "Departments",
        sqlName: "Departments",
        columns: ["id", "name"],
        rows: [
          [1, "Electrical Engineering"],
          [7, "Computer Engineering"],
          [13, "Business Administration"],
        ],
      },
      {
        name: "Students",
        sqlName: "Students",
        columns: ["id", "name", "department_id"],
        rows: [
          [23, "Alice", 1],
          [1, "Bob", 7],
          [5, "Jennifer", 13],
          [2, "John", 14],
          [4, "Jasmine", 77],
          [3, "Steve", 74],
          [6, "Luis", 1],
          [8, "Jonathan", 7],
          [7, "Daiana", 33],
          [11, "Madelynn", 1],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["id", "name"],
      rows: [
        [2, "John"],
        [7, "Daiana"],
        [4, "Jasmine"],
        [3, "Steve"],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Departments (id INT PRIMARY KEY, name VARCHAR(100));
CREATE TABLE Students (id INT PRIMARY KEY, name VARCHAR(100), department_id INT);`,
  },
  {
    num: 67,
    title: "CRM Automotive Sales Analysis",
    diff: "Basic",
    topic: "Aggregation & Grouping",
    question: "An automotive CRM stores daily interactions in DailySales with columns date_id, make_name (lowercase brand name), lead_id, and partner_id. For every (date_id, make_name) pair, count how many distinct leads and distinct partners were recorded. Return date_id, make_name, unique_leads, and unique_partners ordered by date_id ascending, then make_name ascending.",
    schema: "DailySales(date_id date, make_name varchar, lead_id int, partner_id int)",
    sql: `SELECT
  date_id,
  make_name,
  COUNT(DISTINCT lead_id) AS unique_leads,
  COUNT(DISTINCT partner_id) AS unique_partners
FROM DailySales
GROUP BY date_id, make_name
ORDER BY date_id ASC, make_name ASC;`,
    explanation: "GROUP BY collects all rows sharing the same date_id and car brand into one bucket. Inside each group, COUNT(DISTINCT ...) ignores repeated IDs (and any NULLs), counting each lead and partner only once. Sorting by date_id and make_name ensures a consistent chronological report across brands.",
    inputs: [
      {
        name: "DailySales",
        sqlName: "DailySales",
        columns: ["date_id", "make_name", "lead_id", "partner_id"],
        rows: [
          ["2020-12-08", "toyota", 0, 1],
          ["2020-12-08", "toyota", 1, 0],
          ["2020-12-08", "toyota", 1, 2],
          ["2020-12-07", "toyota", 0, 2],
          ["2020-12-07", "toyota", 0, 1],
          ["2020-12-08", "honda", 1, 2],
          ["2020-12-08", "honda", 2, 1],
          ["2020-12-07", "honda", 0, 1],
          ["2020-12-07", "honda", 1, 2],
          ["2020-12-07", "honda", 2, 1],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["date_id", "make_name", "unique_leads", "unique_partners"],
      rows: [
        ["2020-12-07", "honda", 3, 2],
        ["2020-12-07", "toyota", 1, 2],
        ["2020-12-08", "honda", 2, 2],
        ["2020-12-08", "toyota", 2, 3],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE DailySales (date_id DATE, make_name VARCHAR(100), lead_id INT, partner_id INT);`,
  },
  {
    num: 68,
    title: "Employees With or Without Salary Records",
    diff: "Basic",
    topic: "Joins & Relationships",
    question: "Because of an HR sync issue, Employees (PK employee_id) and Salaries (PK employee_id) do not contain the exact same set of IDs: some staff lack salary rows, and some salary rows lack matching employee profiles. Return employee_id, name, and salary for every ID appearing in either table (using NULL for missing values), ordered by employee_id ascending.",
    schema: "Employees(employee_id int, name varchar), Salaries(employee_id int, salary int)",
    sql: `SELECT
  COALESCE(e.employee_id, s.employee_id) AS employee_id,
  e.name,
  s.salary
FROM Employees e
FULL OUTER JOIN Salaries s
  ON e.employee_id = s.employee_id
ORDER BY employee_id ASC;`,
    explanation: "FULL OUTER JOIN keeps matched rows as well as unmatched rows from both Employees and Salaries, filling absent columns with NULL. COALESCE(e.employee_id, s.employee_id) ensures salary-only rows (like ID 4) still display their ID instead of NULL. MySQL does not support FULL OUTER JOIN natively, so there you combine a LEFT JOIN with a RIGHT JOIN using UNION.",
    inputs: [
      {
        name: "Employees",
        sqlName: "Employees",
        columns: ["employee_id", "name"],
        rows: [
          [1, "Aarav"],
          [2, "Neha"],
          [3, "Rohan"],
        ],
      },
      {
        name: "Salaries",
        sqlName: "Salaries",
        columns: ["employee_id", "salary"],
        rows: [
          [1, 50000],
          [4, 65000],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["employee_id", "name", "salary"],
      rows: [
        [1, "Aarav", 50000],
        [2, "Neha", null],
        [3, "Rohan", null],
        [4, null, 65000],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Employees (employee_id INT PRIMARY KEY, name VARCHAR(100));
CREATE TABLE Salaries (employee_id INT PRIMARY KEY, salary INT);`,
  },
  {
    num: 69,
    title: "Employee Work Time Summary",
    diff: "Basic",
    topic: "Aggregation & Grouping",
    question: "An attendance log in Employees (composite PK emp_id, event_day, in_time) records every office entry and exit in minutes since midnight, with in_time < out_time. Employees may enter and leave multiple times on the same date. Calculate each employee's total minutes spent in the office per day, returning day, emp_id, and total_time ordered by day ascending, then emp_id ascending.",
    schema: "Employees(emp_id int, event_day date, in_time int, out_time int)",
    sql: `SELECT
  event_day AS day,
  emp_id,
  SUM(out_time - in_time) AS total_time
FROM Employees
GROUP BY event_day, emp_id
ORDER BY event_day ASC, emp_id ASC;`,
    explanation: "Each row represents one continuous stay lasting out_time - in_time minutes. Grouping by event_day and emp_id lets SUM() add up multiple visits on the same day into a single daily total. Aliasing event_day AS day and the sum AS total_time matches the requested output headers, while ORDER BY sorts chronologically and then by employee ID.",
    inputs: [
      {
        name: "Employees",
        sqlName: "Employees",
        columns: ["emp_id", "event_day", "in_time", "out_time"],
        rows: [
          [1, "2020-11-28", 4, 32],
          [1, "2020-11-28", 55, 200],
          [1, "2020-12-03", 1, 42],
          [2, "2020-11-28", 3, 33],
          [2, "2020-12-09", 47, 74],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["day", "emp_id", "total_time"],
      rows: [
        ["2020-11-28", 1, 173],
        ["2020-11-28", 2, 30],
        ["2020-12-03", 1, 41],
        ["2020-12-09", 2, 27],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Employees (emp_id INT, event_day DATE, in_time INT, out_time INT, PRIMARY KEY (emp_id, event_day, in_time));`,
  },
  {
    num: 70,
    title: "Find Transactions with Maximum Amount Per Day",
    diff: "Core",
    topic: "Window Functions",
    question: "The Transactions table stores transaction_id (primary key), day (timestamp of the transaction), and amount. Return the transaction_id of every transaction that reached the highest amount on its calendar date. If multiple transactions tie for the daily maximum, include all of them. Order the result by transaction_id ascending.",
    schema: "Transactions(transaction_id int, day datetime, amount int)",
    sql: `WITH daily_ranked AS (
  SELECT
    transaction_id,
    RANK() OVER (
      PARTITION BY CAST(day AS DATE)
      ORDER BY amount DESC
    ) AS rnk
  FROM Transactions
)
SELECT transaction_id
FROM daily_ranked
WHERE rnk = 1
ORDER BY transaction_id ASC;`,
    sqliteSql: `WITH daily_ranked AS (
  SELECT
    transaction_id,
    RANK() OVER (
      PARTITION BY DATE(day)
      ORDER BY amount DESC
    ) AS rnk
  FROM Transactions
)
SELECT transaction_id
FROM daily_ranked
WHERE rnk = 1
ORDER BY transaction_id ASC;`,
    explanation: "CAST(day AS DATE) strips the time portion so transactions occurring on the same calendar day fall into the same window partition (SQLite uses DATE(day) instead). RANK() assigns rank 1 to every transaction sharing the largest amount that day, preserving ties such as IDs 1 and 6 on 2021-04-29. The outer query filters to rnk = 1 and orders by transaction_id.",
    inputs: [
      {
        name: "Transactions",
        sqlName: "Transactions",
        columns: ["transaction_id", "day", "amount"],
        rows: [
          [8, "2021-04-03 15:57:28", 57],
          [9, "2021-04-28 08:47:25", 21],
          [1, "2021-04-29 13:28:30", 58],
          [5, "2021-04-28 16:39:59", 40],
          [6, "2021-04-29 23:39:28", 58],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["transaction_id"],
      rows: [[1], [5], [6], [8]],
    },
    ordered: true,
    ddl: `CREATE TABLE Transactions (transaction_id INT PRIMARY KEY, day DATETIME, amount INT);`,
  },
  {
    num: 71,
    title: "Incomplete Employee Records",
    diff: "Basic",
    topic: "Set Operations & Merging",
    question: "Employee metadata lives in Employees (PK employee_id) and pay records live in Salaries (PK employee_id), but the two tables are out of sync. Return the employee_id of every employee whose entry exists in only one of the two tables—either missing from Employees or missing from Salaries. Order the result by employee_id ascending.",
    schema: "Employees(employee_id int, name varchar), Salaries(employee_id int, salary int)",
    sql: `SELECT employee_id
FROM (
  SELECT employee_id FROM Employees
  UNION ALL
  SELECT employee_id FROM Salaries
) combined
GROUP BY employee_id
HAVING COUNT(*) = 1
ORDER BY employee_id ASC;`,
    explanation: "Because employee_id is a primary key in both tables, any complete employee appears twice after UNION ALL, while an incomplete record appears exactly once. Grouping by employee_id and checking HAVING COUNT(*) = 1 finds the symmetric difference cleanly across PostgreSQL, MySQL, and SQLite without needing FULL OUTER JOIN. (If either table allowed duplicates, you would use NOT EXISTS checks or deduplicate each side first.)",
    inputs: [
      {
        name: "Employees",
        sqlName: "Employees",
        columns: ["employee_id", "name"],
        rows: [
          [2, "Crew"],
          [4, "Haven"],
          [5, "Kristian"],
        ],
      },
      {
        name: "Salaries",
        sqlName: "Salaries",
        columns: ["employee_id", "salary"],
        rows: [
          [5, 76071],
          [1, 22517],
          [4, 63539],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["employee_id"],
      rows: [[1], [2]],
    },
    ordered: true,
    ddl: `CREATE TABLE Employees (employee_id INT PRIMARY KEY, name VARCHAR(100));
CREATE TABLE Salaries (employee_id INT PRIMARY KEY, salary INT);`,
  },
  {
    num: 72,
    title: "Frequent Actor-Director Duos",
    diff: "Basic",
    topic: "Aggregation & Grouping",
    question: "The ActorDirector table records film collaborations with columns actor_id, director_id, and timestamp (primary key, uniquely identifying each collaboration). Find every (actor_id, director_id) pair that has collaborated at least three times. Rows may be returned in any order.",
    schema: "ActorDirector(actor_id int, director_id int, timestamp int)",
    sql: `SELECT actor_id, director_id
FROM ActorDirector
GROUP BY actor_id, director_id
HAVING COUNT(*) >= 3;`,
    explanation: "GROUP BY pairs up all rows sharing the same actor_id and director_id. Because timestamp is the primary key, each row represents a distinct collaboration, so COUNT(*) gives the exact project count per duo. HAVING COUNT(*) >= 3 filters those aggregated pairs to keep only collaborations occurring three or more times.",
    inputs: [
      {
        name: "ActorDirector",
        sqlName: "ActorDirector",
        columns: ["actor_id", "director_id", "timestamp"],
        rows: [
          [1, 1, 0],
          [1, 1, 1],
          [1, 1, 2],
          [1, 2, 3],
          [1, 2, 4],
          [2, 1, 5],
          [2, 1, 6],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["actor_id", "director_id"],
      rows: [[1, 1]],
    },
    ordered: false,
    ddl: `CREATE TABLE ActorDirector (actor_id INT, director_id INT, timestamp INT PRIMARY KEY);`,
  },
];
