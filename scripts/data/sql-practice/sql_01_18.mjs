export default [
  {
    num: 1,
    title: "Email Duplicates",
    diff: "Basic",
    topic: "Aggregation & Grouping",
    question: "An account registry stores user IDs and lowercase email addresses in the Person table (email is guaranteed non-NULL, and id is unique). Write a query to report every email address that appears more than once. Rows may be returned in any order.",
    schema: "Person(id int, email varchar)",
    sql: `SELECT email
FROM Person
GROUP BY email
HAVING COUNT(*) > 1;`,
    explanation: "GROUP BY collapses rows that share the same email address into a single group. HAVING COUNT(*) > 1 then filters those groups after aggregation, keeping only addresses registered more than once. Unlike WHERE, which filters individual rows before grouping, HAVING inspects group totals.",
    inputs: [
      {
        name: "Person",
        sqlName: "Person",
        columns: ["id", "email"],
        rows: [
          [1, "a@b.com"],
          [2, "c@d.com"],
          [3, "a@b.com"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["email"],
      rows: [["a@b.com"]],
    },
    ordered: false,
    ddl: `CREATE TABLE Person (id INT PRIMARY KEY, email VARCHAR(100) NOT NULL);`,
  },
  {
    num: 2,
    title: "Match Employees With Their Salaries",
    diff: "Basic",
    topic: "Joins & Relationships",
    question: "Employee names and compensation records live in two separate tables: Employees (primary key employee_id) and Salaries (primary key employee_id). Using ONLY implicit join syntax (no explicit JOIN keyword), return employee_id, name, and salary for employees who have a matching salary entry. Rows may be returned in any order.",
    schema: "Employees(employee_id int, name varchar), Salaries(employee_id int, salary int)",
    sql: `SELECT e.employee_id, e.name, s.salary
FROM Employees e, Salaries s
WHERE e.employee_id = s.employee_id;`,
    explanation: "Listing both tables separated by a comma in FROM creates an implicit Cartesian product, and the WHERE clause narrows it down to rows sharing the same employee_id. This behaves identically to an INNER JOIN, so employees without a salary entry (like Neha) are excluded. In everyday production SQL, explicit INNER JOIN syntax is preferred for readability, though implicit syntax works the same way here.",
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
          [3, 60000],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["employee_id", "name", "salary"],
      rows: [
        [1, "Aarav", 50000],
        [3, "Rohan", 60000],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Employees (employee_id INT PRIMARY KEY, name VARCHAR(100));
CREATE TABLE Salaries (employee_id INT PRIMARY KEY, salary INT);`,
  },
  {
    num: 3,
    title: "Top Grade per Student",
    diff: "Core",
    topic: "Window Functions",
    question: "The Enrollments table records each student's grade in each course, with composite primary key (student_id, course_id). Write a query returning student_id, course_id, and grade for every student's highest grade. When a student ties for their top grade across multiple courses, pick the row with the smallest course_id. Sort the output by student_id ascending.",
    schema: "Enrollments(student_id int, course_id int, grade int)",
    sql: `WITH RankedGrades AS (
    SELECT student_id, course_id, grade,
           ROW_NUMBER() OVER (
               PARTITION BY student_id
               ORDER BY grade DESC, course_id ASC
           ) AS rn
    FROM Enrollments
)
SELECT student_id, course_id, grade
FROM RankedGrades
WHERE rn = 1
ORDER BY student_id ASC;`,
    explanation: "ROW_NUMBER() numbers each student's enrollments separately because of PARTITION BY student_id. Ordering by grade DESC puts the highest grade first, and adding course_id ASC breaks any tie in favor of the lowest course ID. Filtering WHERE rn = 1 keeps exactly one winning row per student, and the outer ORDER BY ensures ascending student order.",
    inputs: [
      {
        name: "Enrollments",
        sqlName: "Enrollments",
        columns: ["student_id", "course_id", "grade"],
        rows: [
          [2, 2, 95],
          [2, 3, 95],
          [1, 1, 90],
          [1, 2, 99],
          [3, 1, 80],
          [3, 2, 75],
          [3, 3, 82],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["student_id", "course_id", "grade"],
      rows: [
        [1, 2, 99],
        [2, 2, 95],
        [3, 3, 82],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Enrollments (student_id INT, course_id INT, grade INT, PRIMARY KEY (student_id, course_id));`,
  },
  {
    num: 4,
    title: "Warmer Days",
    diff: "Core",
    topic: "Joins & Relationships",
    question: "The Weather table logs one temperature reading per calendar day (id is the primary key, and all recordDate values are unique). Write a query to find the id of every date whose temperature is strictly higher than the previous calendar day's temperature. Rows may be returned in any order.",
    schema: "Weather(id int, recordDate date, temperature int)",
    sql: `SELECT w1.id
FROM Weather w1
INNER JOIN Weather w2
    ON DATEDIFF(w1.recordDate, w2.recordDate) = 1
WHERE w1.temperature > w2.temperature;`,
    explanation: "Joining Weather to itself pairs each day (w1) with the record from exactly one calendar day earlier (w2). Checking a 1-day date difference matters because simply using LAG() would compare across missing dates if a day were skipped. The WHERE filter then returns only IDs where today's temperature exceeds yesterday's. (MySQL uses DATEDIFF; PostgreSQL uses w1.recordDate - w2.recordDate = 1, and SQLite uses date(w1.recordDate, '-1 day') = w2.recordDate.)",
    inputs: [
      {
        name: "Weather",
        sqlName: "Weather",
        columns: ["id", "recordDate", "temperature"],
        rows: [
          [1, "2023-06-01", 18],
          [2, "2023-06-02", 22],
          [3, "2023-06-03", 20],
          [4, "2023-06-04", 28],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["id"],
      rows: [[2], [4]],
    },
    ordered: false,
    ddl: `CREATE TABLE Weather (id INT PRIMARY KEY, recordDate DATE UNIQUE, temperature INT);`,
    sqliteSql: `SELECT w1.id
FROM Weather w1
INNER JOIN Weather w2
    ON date(w1.recordDate, '-1 day') = w2.recordDate
WHERE w1.temperature > w2.temperature;`,
  },
  {
    num: 5,
    title: "Big Countries",
    diff: "Basic",
    topic: "Filtering & Sorting",
    question: "The World table stores country metrics with name as the primary key, area in square kilometers, population count, continent, and gdp. A country qualifies as big if its area is at least 3,000,000 km² OR its population is at least 25,000,000. Write a query to return name, population, and area for all big countries in any order.",
    schema: "World(name varchar, continent varchar, area int, population int, gdp bigint)",
    sql: `SELECT name, population, area
FROM World
WHERE area >= 3000000
   OR population >= 25000000;`,
    explanation: "The WHERE clause uses OR so a country only needs to satisfy one of the two size thresholds. Inclusive operators (>=) make sure countries sitting right on the boundary are still included. Only the three requested columns are projected in the SELECT list.",
    inputs: [
      {
        name: "World",
        sqlName: "World",
        columns: ["name", "continent", "area", "population", "gdp"],
        rows: [
          ["Greenland", "North America", 652230, 25500100, 20343000000],
          ["Iceland", "Europe", 28748, 2831741, 12960000000],
          ["Brazil", "South America", 2381741, 37100000, 188681000000],
          ["Fiji", "Oceania", 468, 78115, 3712000000],
          ["Nepal", "Asia", 1246700, 20609294, 100990000000],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["name", "population", "area"],
      rows: [
        ["Greenland", 25500100, 652230],
        ["Brazil", 37100000, 2381741],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE World (name VARCHAR(100) PRIMARY KEY, continent VARCHAR(50), area INT, population INT, gdp BIGINT);`,
  },
  {
    num: 6,
    title: "Combine Active and Archived Users",
    diff: "Basic",
    topic: "Set Operations & Merging",
    question: "User IDs are split across two tables: ActiveUsers and ArchivedUsers (each has user_id as its primary key, and a user may exist in both tables). Write a query returning every distinct user_id present in either table. Results may appear in any order.",
    schema: "ActiveUsers(user_id int), ArchivedUsers(user_id int)",
    sql: `SELECT user_id
FROM ActiveUsers
UNION
SELECT user_id
FROM ArchivedUsers;`,
    explanation: "UNION stacks the rows from both SELECT statements and automatically removes duplicate values, so user 3 appears only once in the output. Using UNION ALL instead would keep duplicates and fail the uniqueness requirement.",
    inputs: [
      {
        name: "ActiveUsers",
        sqlName: "ActiveUsers",
        columns: ["user_id"],
        rows: [[1], [2], [3]],
      },
      {
        name: "ArchivedUsers",
        sqlName: "ArchivedUsers",
        columns: ["user_id"],
        rows: [[3], [4], [5]],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["user_id"],
      rows: [[1], [2], [3], [4], [5]],
    },
    ordered: false,
    ddl: `CREATE TABLE ActiveUsers (user_id INT PRIMARY KEY);
CREATE TABLE ArchivedUsers (user_id INT PRIMARY KEY);`,
  },
  {
    num: 7,
    title: "Query Quality Analysis",
    diff: "Basic",
    topic: "Aggregation & Grouping",
    question: "The Queries table logs search queries along with result, position (1 to 500), and rating (1 to 5), and may contain duplicate rows. Define quality as the average of (rating / position), and poor_query_percentage as the percentage of rows whose rating is strictly below 3. Write a query returning query_name, quality, and poor_query_percentage, both rounded to 2 decimal places. Rows may be returned in any order.",
    schema: "Queries(query_name varchar, result varchar, position int, rating int)",
    sql: `SELECT query_name,
       ROUND(AVG(rating * 1.0 / position), 2) AS quality,
       ROUND(AVG(CASE WHEN rating < 3 THEN 100.0 ELSE 0.0 END), 2) AS poor_query_percentage
FROM Queries
GROUP BY query_name;`,
    explanation: "Multiplying rating by 1.0 forces decimal division so engines like SQLite and PostgreSQL do not truncate ratios such as 1 / 200 to 0. For poor_query_percentage, mapping each poor row (rating < 3) to 100.0 and others to 0.0 lets AVG() compute the exact percentage directly. ROUND(..., 2) formats both metrics per query_name group while retaining any duplicate rows.",
    inputs: [
      {
        name: "Queries",
        sqlName: "Queries",
        columns: ["query_name", "result", "position", "rating"],
        rows: [
          ["Dog", "Golden Retriever", 1, 5],
          ["Dog", "German Shepherd", 2, 5],
          ["Dog", "Mule", 200, 1],
          ["Cat", "Shirazi", 5, 2],
          ["Cat", "Siamese", 3, 3],
          ["Cat", "Sphynx", 7, 4],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["query_name", "quality", "poor_query_percentage"],
      rows: [
        ["Dog", "2.50", "33.33"],
        ["Cat", "0.66", "33.33"],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Queries (query_name VARCHAR(100), result VARCHAR(100), position INT, rating INT);`,
  },
  {
    num: 8,
    title: "All-Product Buyers",
    diff: "Core",
    topic: "Subqueries & Set Logic",
    question: "Customer stores purchases as (customer_id, product_key) and may include duplicate rows, while Product lists every distinct product_key available in the catalog. Write a query returning the customer_id of every customer who purchased all products in the Product table. Order the results by customer_id ascending.",
    schema: "Customer(customer_id int, product_key int), Product(product_key int)",
    sql: `SELECT customer_id
FROM Customer
WHERE product_key IN (SELECT product_key FROM Product)
GROUP BY customer_id
HAVING COUNT(DISTINCT product_key) = (SELECT COUNT(*) FROM Product)
ORDER BY customer_id ASC;`,
    explanation: "The WHERE subquery ensures only valid catalog items (and non-NULL keys) are counted for each customer. Grouping by customer_id and comparing COUNT(DISTINCT product_key) against the total row count in Product prevents repeat purchases of the same item from inflating a customer's total. This relational-division pattern finds every buyer who covered the entire catalog.",
    inputs: [
      {
        name: "Customer",
        sqlName: "Customer",
        columns: ["customer_id", "product_key"],
        rows: [
          [1, 5],
          [2, 6],
          [3, 5],
          [3, 6],
          [1, 6],
        ],
      },
      {
        name: "Product",
        sqlName: "Product",
        columns: ["product_key"],
        rows: [[5], [6]],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["customer_id"],
      rows: [[1], [3]],
    },
    ordered: true,
    ddl: `CREATE TABLE Customer (customer_id INT, product_key INT);
CREATE TABLE Product (product_key INT PRIMARY KEY);`,
  },
  {
    num: 9,
    title: "Highest Order Placing Customer",
    diff: "Basic",
    topic: "Aggregation & Grouping",
    question: "The Orders table records each placed order with unique primary key order_number and customer_number. Exactly one customer is guaranteed to have placed strictly more orders than everyone else. Write a query to return that customer's customer_number.",
    schema: "Orders(order_number int, customer_number int)",
    sql: `SELECT customer_number
FROM Orders
GROUP BY customer_number
ORDER BY COUNT(*) DESC
LIMIT 1;`,
    explanation: "Grouping by customer_number counts how many orders each customer placed. Sorting those groups by COUNT(*) DESC moves the highest-volume customer to the top, and LIMIT 1 returns just that single ID. (If ties were possible, you would swap LIMIT 1 for RANK() or DENSE_RANK() to keep all tied leaders.)",
    inputs: [
      {
        name: "Orders",
        sqlName: "Orders",
        columns: ["order_number", "customer_number"],
        rows: [
          [1, 1],
          [2, 2],
          [3, 3],
          [4, 3],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["customer_number"],
      rows: [[3]],
    },
    ordered: false,
    ddl: `CREATE TABLE Orders (order_number INT PRIMARY KEY, customer_number INT);`,
  },
  {
    num: 10,
    title: "Employees Earning More Than Their Manager",
    diff: "Basic",
    topic: "Joins & Relationships",
    question: "The Employees table lists each employee's employee_id (primary key), name, salary, and manager_id pointing to another employee in the same table (the top executive has manager_id = NULL). Write a query returning the name of every employee whose salary is strictly greater than their direct manager's salary. Results may be in any order.",
    schema: "Employees(employee_id int, name varchar, salary int, manager_id int)",
    sql: `SELECT e.name
FROM Employees e
INNER JOIN Employees m
    ON e.manager_id = m.employee_id
WHERE e.salary > m.salary;`,
    explanation: "A self-join aliases the same table twice: e represents the employee and m represents that employee's manager. Matching e.manager_id = m.employee_id links each worker to their boss and naturally omits the top executive whose manager_id is NULL. The WHERE filter keeps only rows where the employee earns strictly more than the manager.",
    inputs: [
      {
        name: "Employees",
        sqlName: "Employees",
        columns: ["employee_id", "name", "salary", "manager_id"],
        rows: [
          [1, "Ritesh", 90000, null],
          [2, "Ananya", 95000, 1],
          [3, "Mohit", 85000, 1],
          [4, "Kunal", 97000, 2],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["name"],
      rows: [["Ananya"], ["Kunal"]],
    },
    ordered: false,
    ddl: `CREATE TABLE Employees (employee_id INT PRIMARY KEY, name VARCHAR(100), salary INT, manager_id INT);`,
  },
  {
    num: 11,
    title: "Odd Non-Boring Movies",
    diff: "Basic",
    topic: "Filtering & Sorting",
    question: "The Cinema table contains id (primary key), movie, description, and rating (0 to 10 float with up to 2 decimal places). Write a query returning id, movie, description, and rating for all movies with an odd id and a description not equal to 'boring'. Order the output by rating descending.",
    schema: "Cinema(id int, movie varchar, description varchar, rating float)",
    sql: `SELECT id, movie, description, rating
FROM Cinema
WHERE id % 2 <> 0
  AND description <> 'boring'
ORDER BY rating DESC;`,
    explanation: "The modulo expression id % 2 <> 0 isolates odd IDs (and works for negative odd integers too, unlike = 1). Combining it with description <> 'boring' removes exact matches to 'boring'. Finally, ORDER BY rating DESC ranks the qualifying movies from highest to lowest rating.",
    inputs: [
      {
        name: "Cinema",
        sqlName: "Cinema",
        columns: ["id", "movie", "description", "rating"],
        rows: [
          [1, "Galaxy Raid", "great 3D", 8.9],
          [2, "Future Code", "fiction", 8.5],
          [3, "Old Times", "boring", 6.2],
          [4, "Winter Dream", "Fantasy", 8.6],
          [5, "Silent Echo", "Interesting", 9.1],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["id", "movie", "description", "rating"],
      rows: [
        [5, "Silent Echo", "Interesting", 9.1],
        [1, "Galaxy Raid", "great 3D", 8.9],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Cinema (id INT PRIMARY KEY, movie VARCHAR(100), description VARCHAR(100), rating FLOAT);`,
  },
  {
    num: 12,
    title: "Find the Most Recent Order for Each Product",
    diff: "Core",
    topic: "Window Functions",
    question: "Given three tables—Customers(customer_id, name), Orders(order_id, order_date, customer_id, product_id), and Products(product_id, product_name, price)—each with its respective ID as primary key, find the most recent order(s) for every product that has been ordered at least once. If multiple orders share a product's latest order_date, return all of them. Output product_name, product_id, order_id, and order_date ordered by product_name, product_id, and order_id all ascending.",
    schema: "Customers(customer_id int, name varchar), Orders(order_id int, order_date date, customer_id int, product_id int), Products(product_id int, product_name varchar, price int)",
    sql: `WITH RankedOrders AS (
    SELECT p.product_name, p.product_id, o.order_id, o.order_date,
           RANK() OVER (
               PARTITION BY o.product_id
               ORDER BY o.order_date DESC
           ) AS rnk
    FROM Orders o
    INNER JOIN Products p
        ON o.product_id = p.product_id
)
SELECT product_name, product_id, order_id, order_date
FROM RankedOrders
WHERE rnk = 1
ORDER BY product_name ASC, product_id ASC, order_id ASC;`,
    explanation: "RANK() partitions Orders by product_id and sorts each product's orders from newest to oldest, assigning rnk = 1 to every order tied for the latest date (unlike ROW_NUMBER(), which would drop ties like keyboard orders 6 and 7). Using INNER JOIN with Products naturally excludes unordered items like hard disk. The Customers table is not needed because no customer column is requested.",
    inputs: [
      {
        name: "Customers",
        sqlName: "Customers",
        columns: ["customer_id", "name"],
        rows: [
          [1, "Winston"],
          [2, "Jonathan"],
          [3, "Annabelle"],
          [4, "Marwan"],
          [5, "Khaled"],
        ],
      },
      {
        name: "Orders",
        sqlName: "Orders",
        columns: ["order_id", "order_date", "customer_id", "product_id"],
        rows: [
          [1, "2020-07-31", 1, 1],
          [2, "2020-07-30", 2, 2],
          [3, "2020-08-29", 3, 3],
          [4, "2020-07-29", 4, 1],
          [5, "2020-06-10", 1, 2],
          [6, "2020-08-01", 2, 1],
          [7, "2020-08-01", 3, 1],
          [8, "2020-08-03", 1, 2],
          [9, "2020-08-07", 2, 3],
          [10, "2020-07-15", 1, 2],
        ],
      },
      {
        name: "Products",
        sqlName: "Products",
        columns: ["product_id", "product_name", "price"],
        rows: [
          [1, "keyboard", 120],
          [2, "mouse", 80],
          [3, "screen", 600],
          [4, "hard disk", 450],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["product_name", "product_id", "order_id", "order_date"],
      rows: [
        ["keyboard", 1, 6, "2020-08-01"],
        ["keyboard", 1, 7, "2020-08-01"],
        ["mouse", 2, 8, "2020-08-03"],
        ["screen", 3, 3, "2020-08-29"],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Customers (customer_id INT PRIMARY KEY, name VARCHAR(100));
CREATE TABLE Products (product_id INT PRIMARY KEY, product_name VARCHAR(100), price INT);
CREATE TABLE Orders (order_id INT PRIMARY KEY, order_date DATE, customer_id INT, product_id INT);`,
  },
  {
    num: 13,
    title: "Non-Referred Customers",
    diff: "Basic",
    topic: "Conditional Logic & NULL Handling",
    question: "The Customer table stores id (primary key), name, and referee_id (which is NULL if nobody referred the customer). Write a query returning the name of every customer who was NOT referred by customer id = 2. Rows may be returned in any order.",
    schema: "Customer(id int, name varchar, referee_id int)",
    sql: `SELECT name
FROM Customer
WHERE referee_id IS NULL
   OR referee_id <> 2;`,
    explanation: "In SQL three-valued logic, comparing NULL <> 2 evaluates to UNKNOWN rather than TRUE, so writing only referee_id <> 2 silently drops unreferred customers. Explicitly adding referee_id IS NULL ensures customers with no referrer (Alice, Daniel, and Sarah) are preserved alongside those referred by someone other than customer 2.",
    inputs: [
      {
        name: "Customer",
        sqlName: "Customer",
        columns: ["id", "name", "referee_id"],
        rows: [
          [1, "Alice", null],
          [2, "Daniel", null],
          [3, "James", 2],
          [4, "Sarah", null],
          [5, "Kevin", 1],
          [6, "Robert", 2],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["name"],
      rows: [["Alice"], ["Daniel"], ["Sarah"], ["Kevin"]],
    },
    ordered: false,
    ddl: `CREATE TABLE Customer (id INT PRIMARY KEY, name VARCHAR(100), referee_id INT);`,
  },
  {
    num: 14,
    title: "Low Bonus Employees",
    diff: "Basic",
    topic: "Joins & Relationships",
    question: "Employee stores empId (primary key), name, supervisor, and salary; Bonus stores empId (referencing Employee.empId) and bonus. Not every employee appears in Bonus. Write a query returning name and bonus for employees whose bonus is strictly less than 1000 or who have no bonus (display NULL). Rows may be returned in any order.",
    schema: "Employee(empId int, name varchar, supervisor int, salary int), Bonus(empId int, bonus int)",
    sql: `SELECT e.name, b.bonus
FROM Employee e
LEFT JOIN Bonus b
    ON e.empId = b.empId
WHERE b.bonus < 1000
   OR b.bonus IS NULL;`,
    explanation: "LEFT JOIN preserves every employee row even when no matching Bonus record exists, filling b.bonus with NULL. Because WHERE b.bonus < 1000 alone would discard those NULL rows, adding OR b.bonus IS NULL keeps employees without a bonus (Ethan and Sophia) as well as employees with bonuses under 1000 (Liam).",
    inputs: [
      {
        name: "Employee",
        sqlName: "Employee",
        columns: ["empId", "name", "supervisor", "salary"],
        rows: [
          [3, "Ethan", null, 4000],
          [1, "Sophia", 3, 1000],
          [2, "Liam", 3, 2000],
          [4, "Olivia", 3, 3000],
        ],
      },
      {
        name: "Bonus",
        sqlName: "Bonus",
        columns: ["empId", "bonus"],
        rows: [
          [2, 500],
          [4, 2000],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["name", "bonus"],
      rows: [
        ["Ethan", null],
        ["Sophia", null],
        ["Liam", 500],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Employee (empId INT PRIMARY KEY, name VARCHAR(100), supervisor INT, salary INT);
CREATE TABLE Bonus (empId INT, bonus INT);`,
  },
  {
    num: 15,
    title: "Visitors Without Transactions",
    diff: "Basic",
    topic: "Joins & Relationships",
    question: "A mall tracks visits in Visits(visit_id, customer_id) and purchases in Transactions(transaction_id, visit_id, amount), where visit_id and transaction_id are primary keys. Write a query listing each customer_id who had at least one visit with no transaction, along with count_no_trans showing how many such visits they made. Sort the result by count_no_trans descending.",
    schema: "Visits(visit_id int, customer_id int), Transactions(transaction_id int, visit_id int, amount int)",
    sql: `SELECT v.customer_id,
       COUNT(v.visit_id) AS count_no_trans
FROM Visits v
LEFT JOIN Transactions t
    ON v.visit_id = t.visit_id
WHERE t.transaction_id IS NULL
GROUP BY v.customer_id
ORDER BY count_no_trans DESC, v.customer_id ASC;`,
    explanation: "LEFT JOIN attaches matching transactions to every visit while leaving t.transaction_id as NULL for visits with zero purchases. Filtering WHERE t.transaction_id IS NULL (the anti-join pattern) isolates those non-purchasing visits, and GROUP BY counts them per customer. The secondary key v.customer_id ASC keeps tied counts in a predictable ascending order.",
    inputs: [
      {
        name: "Visits",
        sqlName: "Visits",
        columns: ["visit_id", "customer_id"],
        rows: [
          [1, 23],
          [2, 9],
          [4, 30],
          [5, 54],
          [6, 96],
          [7, 54],
          [8, 54],
        ],
      },
      {
        name: "Transactions",
        sqlName: "Transactions",
        columns: ["transaction_id", "visit_id", "amount"],
        rows: [
          [2, 5, 310],
          [3, 5, 300],
          [9, 5, 200],
          [12, 1, 910],
          [13, 2, 970],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["customer_id", "count_no_trans"],
      rows: [
        [54, 2],
        [30, 1],
        [96, 1],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Visits (visit_id INT PRIMARY KEY, customer_id INT);
CREATE TABLE Transactions (transaction_id INT PRIMARY KEY, visit_id INT, amount INT);`,
  },
  {
    num: 16,
    title: "Unique Subjects per Teacher",
    diff: "Basic",
    topic: "Aggregation & Grouping",
    question: "The Teacher table tracks assignments with columns teacher_id, subject_id, and dept_id, where (subject_id, dept_id) is the primary key. Because the same subject may be taught across multiple departments, write a query returning teacher_id and cnt—the count of distinct subjects taught by each teacher—ordered by teacher_id ascending.",
    schema: "Teacher(teacher_id int, subject_id int, dept_id int)",
    sql: `SELECT teacher_id,
       COUNT(DISTINCT subject_id) AS cnt
FROM Teacher
GROUP BY teacher_id
ORDER BY teacher_id ASC;`,
    explanation: "Grouping by teacher_id collects all department assignments for each instructor. COUNT(DISTINCT subject_id) deduplicates repeated subject IDs inside each group, so teacher 1 teaching subject 2 in departments 3 and 4 only counts subject 2 once.",
    inputs: [
      {
        name: "Teacher",
        sqlName: "Teacher",
        columns: ["teacher_id", "subject_id", "dept_id"],
        rows: [
          [1, 2, 3],
          [1, 2, 4],
          [1, 3, 3],
          [2, 1, 1],
          [2, 2, 1],
          [2, 3, 1],
          [2, 4, 1],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["teacher_id", "cnt"],
      rows: [
        [1, 2],
        [2, 4],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Teacher (teacher_id INT, subject_id INT, dept_id INT, PRIMARY KEY (subject_id, dept_id));`,
  },
  {
    num: 17,
    title: "First Login Analysis",
    diff: "Basic",
    topic: "Aggregation & Grouping",
    question: "The Activity table logs gaming sessions with primary key (player_id, event_date), plus device_id and games_played. Write a query returning each player's player_id and earliest login date aliased as first_login. Sort the output by player_id ascending.",
    schema: "Activity(player_id int, device_id int, event_date date, games_played int)",
    sql: `SELECT player_id,
       MIN(event_date) AS first_login
FROM Activity
GROUP BY player_id
ORDER BY player_id ASC;`,
    explanation: "MIN() works directly on date values (and ISO YYYY-MM-DD date strings) to pick the earliest recorded date in each group. Grouping by player_id collapses multiple sessions into one row per player, and ORDER BY player_id ASC delivers the final sorted output.",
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
      columns: ["player_id", "first_login"],
      rows: [
        [1, "2016-03-01"],
        [2, "2017-06-25"],
        [3, "2016-03-02"],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Activity (player_id INT, device_id INT, event_date DATE, games_played INT, PRIMARY KEY (player_id, event_date));`,
  },
  {
    num: 18,
    title: "Immediate First Orders Percentage",
    diff: "Core",
    topic: "Aggregation & Grouping",
    question: "The Delivery table records food orders with unique delivery_id, customer_id, order_date, and customer_pref_delivery_date. An order is immediate if order_date equals customer_pref_delivery_date, and scheduled otherwise. Each customer has exactly one earliest order (their first order). Write a query returning the percentage of immediate orders among all customers' first orders as immediate_percentage, rounded to 2 decimal places.",
    schema: "Delivery(delivery_id int, customer_id int, order_date date, customer_pref_delivery_date date)",
    sql: `SELECT ROUND(
    AVG(CASE WHEN order_date = customer_pref_delivery_date THEN 100.0 ELSE 0.0 END),
    2
) AS immediate_percentage
FROM Delivery
WHERE (customer_id, order_date) IN (
    SELECT customer_id, MIN(order_date)
    FROM Delivery
    GROUP BY customer_id
);`,
    explanation: "The subquery finds each customer's earliest order_date, and the tuple comparison (customer_id, order_date) IN (...) filters Delivery down to only first orders (one per customer). On that filtered set, CASE maps immediate orders to 100.0 and scheduled ones to 0.0 so AVG() directly computes the percentage without integer truncation. ROUND(..., 2) formats the result to two decimal places.",
    inputs: [
      {
        name: "Delivery",
        sqlName: "Delivery",
        columns: ["delivery_id", "customer_id", "order_date", "customer_pref_delivery_date"],
        rows: [
          [1, 1, "2019-08-01", "2019-08-02"],
          [2, 2, "2019-08-02", "2019-08-02"],
          [3, 1, "2019-08-11", "2019-08-12"],
          [4, 3, "2019-08-24", "2019-08-24"],
          [5, 3, "2019-08-21", "2019-08-22"],
          [6, 2, "2019-08-11", "2019-08-13"],
          [7, 4, "2019-08-09", "2019-08-09"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["immediate_percentage"],
      rows: [["50.00"]],
    },
    ordered: false,
    ddl: `CREATE TABLE Delivery (delivery_id INT PRIMARY KEY, customer_id INT, order_date DATE, customer_pref_delivery_date DATE);`,
  },
];
