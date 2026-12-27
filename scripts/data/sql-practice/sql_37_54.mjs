export default [
  {
    num: 37,
    title: "Inactive Sellers",
    diff: "Basic",
    topic: "Subqueries & Set Logic",
    question: "An online marketplace tracks buyers, orders, and merchants across three tables: Customer (primary key customer_id), Orders (primary key order_id; customer_id references Customer and seller_id references Seller), and Seller (primary key seller_id). Write a query to find the seller_name of every seller who recorded zero sales during calendar year 2020, including sellers with no orders at all. Sort the result by seller_name in ascending order.",
    schema: "Customer(customer_id int, customer_name varchar), Orders(order_id int, sale_date date, order_cost int, customer_id int, seller_id int), Seller(seller_id int, seller_name varchar)",
    sql: `SELECT s.seller_name
FROM Seller s
WHERE NOT EXISTS (
    SELECT 1
    FROM Orders o
    WHERE o.seller_id = s.seller_id
      AND o.sale_date >= '2020-01-01'
      AND o.sale_date < '2021-01-01'
)
ORDER BY s.seller_name ASC;`,
    explanation: "For each row in Seller, NOT EXISTS checks whether any order for that seller falls within 2020 and keeps the seller only when no such row is found. This naturally preserves sellers who only sold in other years or never sold anything at all, and avoids the NULL pitfall that breaks NOT IN when a subquery contains NULL values. Using a half-open date range (>= '2020-01-01' and < '2021-01-01') works consistently across SQL dialects and stays index-friendly.",
    inputs: [
      {
        name: "Customer",
        sqlName: "Customer",
        columns: ["customer_id", "customer_name"],
        rows: [
          [101, "Alice"],
          [102, "Bob"],
          [103, "Charlie"],
        ],
      },
      {
        name: "Seller",
        sqlName: "Seller",
        columns: ["seller_id", "seller_name"],
        rows: [
          [1, "Daniel"],
          [2, "Elizabeth"],
          [3, "Frank"],
        ],
      },
      {
        name: "Orders",
        sqlName: "Orders",
        columns: ["order_id", "sale_date", "order_cost", "customer_id", "seller_id"],
        rows: [
          [1, "2020-03-01", 1500, 101, 1],
          [2, "2020-05-25", 2400, 102, 2],
          [3, "2019-05-25", 800, 101, 3],
          [4, "2020-09-13", 1000, 103, 2],
          [5, "2019-02-11", 700, 101, 2],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["seller_name"],
      rows: [["Frank"]],
    },
    ordered: true,
    ddl: `CREATE TABLE Customer (customer_id INT PRIMARY KEY, customer_name VARCHAR(100));
CREATE TABLE Seller (seller_id INT PRIMARY KEY, seller_name VARCHAR(100));
CREATE TABLE Orders (order_id INT PRIMARY KEY, sale_date DATE, order_cost INT, customer_id INT, seller_id INT, FOREIGN KEY (customer_id) REFERENCES Customer(customer_id), FOREIGN KEY (seller_id) REFERENCES Seller(seller_id));`,
  },
  {
    num: 38,
    title: "A & B Buyers Without C",
    diff: "Core",
    topic: "Aggregation & Grouping",
    question: "A marketing team wants to promote product 'C' to customers who already bought related items. You are given Customers (primary key customer_id) and Orders (primary key order_id; customer_id references Customers). Write a query returning the customer_id and customer_name of every customer who purchased both 'A' and 'B' at least once, and never purchased 'C'. Customers may buy other products or purchase the same product multiple times. Order the output by customer_id in ascending order.",
    schema: "Customers(customer_id int, customer_name varchar), Orders(order_id int, customer_id int, product_name varchar)",
    sql: `SELECT c.customer_id, c.customer_name
FROM Customers c
JOIN Orders o ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.customer_name
HAVING SUM(CASE WHEN o.product_name = 'A' THEN 1 ELSE 0 END) > 0
   AND SUM(CASE WHEN o.product_name = 'B' THEN 1 ELSE 0 END) > 0
   AND SUM(CASE WHEN o.product_name = 'C' THEN 1 ELSE 0 END) = 0
ORDER BY c.customer_id ASC;`,
    explanation: "Joining Customers to Orders and grouping by customer lets us scan each customer's entire purchase history in a single pass. Each SUM(CASE WHEN ...) expression counts how many times that customer ordered product 'A', 'B', or 'C'. Requiring positive counts for 'A' and 'B' handles repeat purchases safely, while requiring a count of zero for 'C' excludes anyone who already bought it.",
    inputs: [
      {
        name: "Customers",
        sqlName: "Customers",
        columns: ["customer_id", "customer_name"],
        rows: [
          [1, "Daniel"],
          [2, "Diana"],
          [3, "Elizabeth"],
          [4, "John"],
        ],
      },
      {
        name: "Orders",
        sqlName: "Orders",
        columns: ["order_id", "customer_id", "product_name"],
        rows: [
          [10, 1, "A"],
          [20, 1, "B"],
          [30, 1, "D"],
          [40, 1, "C"],
          [50, 2, "A"],
          [60, 3, "A"],
          [70, 3, "B"],
          [80, 3, "D"],
          [90, 4, "C"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["customer_id", "customer_name"],
      rows: [[3, "Elizabeth"]],
    },
    ordered: true,
    ddl: `CREATE TABLE Customers (customer_id INT PRIMARY KEY, customer_name VARCHAR(100));
CREATE TABLE Orders (order_id INT PRIMARY KEY, customer_id INT, product_name VARCHAR(100), FOREIGN KEY (customer_id) REFERENCES Customers(customer_id));`,
  },
  {
    num: 39,
    title: "Inactive Customers",
    diff: "Basic",
    topic: "Subqueries & Set Logic",
    question: "An e-commerce store wants to reach out to registered shoppers who have never placed an order. You are given Customers (primary key id, plus customer name) and Orders (primary key id; customerId references Customers.id). Write a query that returns the names of all customers with no matching row in Orders under the column alias Customers. Sort the result alphabetically by customer name in ascending order.",
    schema: "Customers(id int, name varchar), Orders(id int, customerId int)",
    sql: `SELECT c.name AS Customers
FROM Customers c
WHERE NOT EXISTS (
    SELECT 1
    FROM Orders o
    WHERE o.customerId = c.id
)
ORDER BY c.name ASC;`,
    explanation: "NOT EXISTS tests each customer against Orders and keeps only those with zero matching order rows. Matching on id instead of name ensures two different customers who share the same name are handled accurately. Unlike NOT IN, NOT EXISTS still returns the right rows even if Orders.customerId contains NULL values.",
    inputs: [
      {
        name: "Customers",
        sqlName: "Customers",
        columns: ["id", "name"],
        rows: [
          [1, "Joe"],
          [2, "Henry"],
          [3, "Sam"],
          [4, "Max"],
        ],
      },
      {
        name: "Orders",
        sqlName: "Orders",
        columns: ["id", "customerId"],
        rows: [
          [1, 3],
          [2, 1],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["Customers"],
      rows: [["Henry"], ["Max"]],
    },
    ordered: true,
    ddl: `CREATE TABLE Customers (id INT PRIMARY KEY, name VARCHAR(100));
CREATE TABLE Orders (id INT PRIMARY KEY, customerId INT, FOREIGN KEY (customerId) REFERENCES Customers(id));`,
  },
  {
    num: 40,
    title: "Contest Participation Rate",
    diff: "Basic",
    topic: "Aggregation & Grouping",
    question: "A coding platform tracks registered accounts in Users (primary key user_id) and contest sign-ups in Register (composite primary key (contest_id, user_id)). Write a query to report each contest_id that appears in Register along with the percentage of all users in Users who registered for that contest, rounded to 2 decimal places as percentage. Sort the output by percentage in descending order, breaking ties by contest_id in ascending order.",
    schema: "Users(user_id int, user_name varchar), Register(contest_id int, user_id int)",
    sql: `SELECT r.contest_id,
       ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM Users), 2) AS percentage
FROM Register r
GROUP BY r.contest_id
ORDER BY percentage DESC, r.contest_id ASC;`,
    explanation: "Grouping Register by contest_id counts how many distinct users signed up for each contest, because (contest_id, user_id) is already unique. Multiplying by 100.0 instead of integer 100 forces decimal/floating-point division so fractions like 2/3 become 66.67 rather than truncating to 0. The scalar subquery fetches the total user base once to serve as the denominator for every contest.",
    inputs: [
      {
        name: "Users",
        sqlName: "Users",
        columns: ["user_id", "user_name"],
        rows: [
          [6, "Alice"],
          [2, "Bob"],
          [7, "Alex"],
        ],
      },
      {
        name: "Register",
        sqlName: "Register",
        columns: ["contest_id", "user_id"],
        rows: [
          [215, 6],
          [209, 2],
          [208, 2],
          [210, 6],
          [208, 6],
          [209, 7],
          [209, 6],
          [215, 7],
          [208, 7],
          [210, 2],
          [207, 2],
          [210, 7],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["contest_id", "percentage"],
      rows: [
        [208, 100.0],
        [209, 100.0],
        [210, 100.0],
        [215, 66.67],
        [207, 33.33],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Users (user_id INT PRIMARY KEY, user_name VARCHAR(100));
CREATE TABLE Register (contest_id INT, user_id INT, PRIMARY KEY (contest_id, user_id), FOREIGN KEY (user_id) REFERENCES Users(user_id));`,
  },
  {
    num: 41,
    title: "Most Experienced Employees in Each Project",
    diff: "Core",
    topic: "Window Functions",
    question: "Staffing assignments are stored in Project (composite primary key (project_id, employee_id); employee_id references Employee), and employee profiles live in Employee (primary key employee_id, with non-NULL experience_years). Write a query to return project_id and employee_id for the most experienced employee on each project. Whenever multiple employees tie for the highest experience_years on a project, include all of them. Order results by project_id ascending, then employee_id ascending.",
    schema: "Project(project_id int, employee_id int), Employee(employee_id int, name varchar, experience_years int)",
    sql: `WITH ranked AS (
    SELECT p.project_id,
           p.employee_id,
           RANK() OVER (
               PARTITION BY p.project_id
               ORDER BY e.experience_years DESC
           ) AS rnk
    FROM Project p
    JOIN Employee e ON p.employee_id = e.employee_id
)
SELECT project_id, employee_id
FROM ranked
WHERE rnk = 1
ORDER BY project_id ASC, employee_id ASC;`,
    explanation: "Joining Project with Employee attaches each team member's experience_years to their project row. RANK() partitioned by project_id and sorted descending assigns rank 1 to the highest experience value on each project—and gives rank 1 to every employee tied at that maximum. Filtering WHERE rnk = 1 in the outer query keeps all top-experience employees per project without losing ties.",
    inputs: [
      {
        name: "Employee",
        sqlName: "Employee",
        columns: ["employee_id", "name", "experience_years"],
        rows: [
          [1, "Khaled", 3],
          [2, "Ali", 2],
          [3, "John", 3],
          [4, "Doe", 2],
        ],
      },
      {
        name: "Project",
        sqlName: "Project",
        columns: ["project_id", "employee_id"],
        rows: [
          [1, 1],
          [1, 2],
          [1, 3],
          [2, 1],
          [2, 4],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["project_id", "employee_id"],
      rows: [
        [1, 1],
        [1, 3],
        [2, 1],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Employee (employee_id INT PRIMARY KEY, name VARCHAR(100), experience_years INT NOT NULL);
CREATE TABLE Project (project_id INT, employee_id INT, PRIMARY KEY (project_id, employee_id), FOREIGN KEY (employee_id) REFERENCES Employee(employee_id));`,
  },
  {
    num: 42,
    title: "Available Seat Streaks",
    diff: "Basic",
    topic: "Joins & Relationships",
    question: "A movie theater stores seat availability in the Cinema table (primary key seat_id, auto-incremented consecutively by 1), where free is 1 for an available seat and 0 for an occupied seat. Write a query to return the seat_id of every available seat that sits next to at least one other available seat (forming a streak of two or more consecutive free seats; sample data guarantees at least three consecutive free seats exist). Sort the result by seat_id in ascending order.",
    schema: "Cinema(seat_id int, free bool)",
    sql: `SELECT DISTINCT c1.seat_id
FROM Cinema c1
JOIN Cinema c2
  ON ABS(c1.seat_id - c2.seat_id) = 1
WHERE c1.free = 1
  AND c2.free = 1
ORDER BY c1.seat_id ASC;`,
    explanation: "The self-join pairs every seat c1 with its immediate neighbor c2 on either the left or the right using ABS(c1.seat_id - c2.seat_id) = 1. Filtering both c1.free = 1 and c2.free = 1 keeps only free seats that have at least one adjacent free seat, excluding isolated seats like seat 1. DISTINCT prevents middle seats (such as seat 4, which touches both 3 and 5) from appearing twice.",
    inputs: [
      {
        name: "Cinema",
        sqlName: "Cinema",
        columns: ["seat_id", "free"],
        rows: [
          [1, 1],
          [2, 0],
          [3, 1],
          [4, 1],
          [5, 1],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["seat_id"],
      rows: [[3], [4], [5]],
    },
    ordered: true,
    ddl: `CREATE TABLE Cinema (seat_id INT PRIMARY KEY, free INT NOT NULL);`,
  },
  {
    num: 43,
    title: "Combine Sales Records Without Deduplication",
    diff: "Basic",
    topic: "Set Operations & Merging",
    question: "Finance stores local and overseas transactions in two identically structured tables: DomesticSales (primary key sale_id) and InternationalSales (primary key sale_id). For an audit trail, every row from both tables must appear—even if an identical transaction is logged in both tables. Write a query returning sale_id, sale_date, and amount from both tables without removing duplicates. Order the output by sale_id, then sale_date, then amount, all ascending.",
    schema: "DomesticSales(sale_id int, sale_date date, amount int), InternationalSales(sale_id int, sale_date date, amount int)",
    sql: `SELECT sale_id, sale_date, amount
FROM DomesticSales
UNION ALL
SELECT sale_id, sale_date, amount
FROM InternationalSales
ORDER BY sale_id ASC, sale_date ASC, amount ASC;`,
    explanation: "UNION ALL stacks the result sets of both SELECT queries while preserving every row, including exact duplicates like sale 2. By contrast, plain UNION performs an extra sort or hash step to strip duplicate rows, which would hide cross-system entries needed for the audit. The single ORDER BY at the end sorts the combined output across all three columns.",
    inputs: [
      {
        name: "DomesticSales",
        sqlName: "DomesticSales",
        columns: ["sale_id", "sale_date", "amount"],
        rows: [
          [1, "2023-01-05", 500],
          [2, "2023-01-06", 300],
        ],
      },
      {
        name: "InternationalSales",
        sqlName: "InternationalSales",
        columns: ["sale_id", "sale_date", "amount"],
        rows: [
          [2, "2023-01-06", 300],
          [3, "2023-01-07", 700],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["sale_id", "sale_date", "amount"],
      rows: [
        [1, "2023-01-05", 500],
        [2, "2023-01-06", 300],
        [2, "2023-01-06", 300],
        [3, "2023-01-07", 700],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE DomesticSales (sale_id INT PRIMARY KEY, sale_date DATE, amount INT);
CREATE TABLE InternationalSales (sale_id INT PRIMARY KEY, sale_date DATE, amount INT);`,
  },
  {
    num: 44,
    title: "Track Continuous Periods of Task Failures and Successes",
    diff: "Pro",
    topic: "Window Functions",
    question: "A daily batch scheduler records outcome dates in two disjoint tables: Failed (primary key fail_date) for days when tasks failed, and Succeeded (primary key success_date) for days when tasks succeeded. Each tracked calendar day appears in exactly one table. Write a query covering only 2019-01-01 through 2019-12-31 (inclusive) that collapses consecutive days of the same outcome into intervals showing period_state ('failed' or 'succeeded'), start_date, and end_date. Order the result by start_date in ascending order.",
    schema: "Failed(fail_date date), Succeeded(success_date date)",
    sql: `WITH all_days AS (
    SELECT fail_date AS log_date, 'failed' AS period_state
    FROM Failed
    WHERE fail_date BETWEEN '2019-01-01' AND '2019-12-31'
    UNION ALL
    SELECT success_date AS log_date, 'succeeded' AS period_state
    FROM Succeeded
    WHERE success_date BETWEEN '2019-01-01' AND '2019-12-31'
),
grouped AS (
    SELECT period_state,
           log_date,
           ROW_NUMBER() OVER (ORDER BY log_date)
             - ROW_NUMBER() OVER (PARTITION BY period_state ORDER BY log_date) AS grp
    FROM all_days
)
SELECT period_state,
       MIN(log_date) AS start_date,
       MAX(log_date) AS end_date
FROM grouped
GROUP BY period_state, grp
ORDER BY start_date ASC;`,
    explanation: "First, all_days merges both tables with UNION ALL and filters to 2019 so 2018 records are ignored. Subtracting a row's within-state sequence number from its overall chronological sequence number yields a constant value grp across every uninterrupted run of the same state—effectively counting how many opposite-state days came earlier. Grouping by (period_state, grp) and taking MIN and MAX dates produces each interval cleanly without dialect-specific date math (note: if missing calendar days could split a run, subtract the within-state row number from log_date as days instead).",
    inputs: [
      {
        name: "Failed",
        sqlName: "Failed",
        columns: ["fail_date"],
        rows: [
          ["2018-12-28"],
          ["2018-12-29"],
          ["2019-01-04"],
          ["2019-01-05"],
        ],
      },
      {
        name: "Succeeded",
        sqlName: "Succeeded",
        columns: ["success_date"],
        rows: [
          ["2018-12-30"],
          ["2018-12-31"],
          ["2019-01-01"],
          ["2019-01-02"],
          ["2019-01-03"],
          ["2019-01-06"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["period_state", "start_date", "end_date"],
      rows: [
        ["succeeded", "2019-01-01", "2019-01-03"],
        ["failed", "2019-01-04", "2019-01-05"],
        ["succeeded", "2019-01-06", "2019-01-06"],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Failed (fail_date DATE PRIMARY KEY);
CREATE TABLE Succeeded (success_date DATE PRIMARY KEY);`,
  },
  {
    num: 45,
    title: "Find Salaries Outside the Expected Range",
    diff: "Basic",
    topic: "Filtering & Sorting",
    question: "HR audits employee pay stored in the Employees table (primary key emp_id). The acceptable compensation band runs from 30,000 to 80,000 inclusive. Write a query to return emp_id, name, and salary for every employee whose salary falls strictly outside that range. Rows may be returned in any order.",
    schema: "Employees(emp_id int, name varchar, salary int)",
    sql: `SELECT emp_id, name, salary
FROM Employees
WHERE salary NOT BETWEEN 30000 AND 80000;`,
    explanation: "In SQL, BETWEEN is inclusive on both endpoints, so NOT BETWEEN 30000 AND 80000 keeps only salaries strictly below 30,000 or strictly above 80,000. Boundary salaries like Neha's 30,000 are therefore excluded. This is equivalent to WHERE salary < 30000 OR salary > 80000, and in both forms any row with a NULL salary is filtered out.",
    inputs: [
      {
        name: "Employees",
        sqlName: "Employees",
        columns: ["emp_id", "name", "salary"],
        rows: [
          [1, "Aarav", 25000],
          [2, "Neha", 30000],
          [3, "Rohan", 50000],
          [4, "Meera", 85000],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["emp_id", "name", "salary"],
      rows: [
        [1, "Aarav", 25000],
        [4, "Meera", 85000],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Employees (emp_id INT PRIMARY KEY, name VARCHAR(100), salary INT);`,
  },
  {
    num: 46,
    title: "Highest Non-Repeating Number",
    diff: "Basic",
    topic: "Aggregation & Grouping",
    question: "The MyNumbers table contains a single integer column num that may include duplicate values (no primary key). Write a query to find the largest integer that appears exactly once in MyNumbers, returning it as num. If every number repeats or the table is empty, return a single row containing NULL.",
    schema: "MyNumbers(num int)",
    sql: `SELECT MAX(num) AS num
FROM (
    SELECT num
    FROM MyNumbers
    GROUP BY num
    HAVING COUNT(*) = 1
) AS single_nums;`,
    explanation: "The inner query groups rows by num and uses HAVING COUNT(*) = 1 to keep only values occurring exactly once (here 1, 4, 5, and 6). Wrapping that result in MAX(num) picks the largest unique number. Crucially, unlike ORDER BY num DESC LIMIT 1, an aggregate MAX() over an empty subquery still returns one row containing NULL when no unique number exists.",
    inputs: [
      {
        name: "MyNumbers",
        sqlName: "MyNumbers",
        columns: ["num"],
        rows: [[8], [8], [3], [3], [1], [4], [5], [6]],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["num"],
      rows: [[6]],
    },
    ordered: false,
    ddl: `CREATE TABLE MyNumbers (num INT);`,
  },
  {
    num: 47,
    title: "Profitable Customers in 2021",
    diff: "Basic",
    topic: "Filtering & Sorting",
    question: "Annual account performance is logged in the Customers table (composite primary key (customer_id, year)), where revenue may be positive, zero, or negative. Write a query to return the customer_id of every customer who generated strictly positive revenue in 2021. Rows may be returned in any order.",
    schema: "Customers(customer_id int, year int, revenue int)",
    sql: `SELECT customer_id
FROM Customers
WHERE year = 2021
  AND revenue > 0;`,
    explanation: "The WHERE clause checks two conditions together: the row must belong to year 2021 and its revenue must be strictly greater than 0, excluding negative, zero, and other-year records. Because (customer_id, year) is a composite primary key, each customer appears at most once for 2021, so no DISTINCT or GROUP BY is needed.",
    inputs: [
      {
        name: "Customers",
        sqlName: "Customers",
        columns: ["customer_id", "year", "revenue"],
        rows: [
          [1, 2018, 50],
          [1, 2021, 30],
          [1, 2020, 70],
          [2, 2021, -50],
          [3, 2018, 10],
          [3, 2016, 50],
          [4, 2021, 20],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["customer_id"],
      rows: [[1], [4]],
    },
    ordered: false,
    ddl: `CREATE TABLE Customers (customer_id INT, year INT, revenue INT, PRIMARY KEY (customer_id, year));`,
  },
  {
    num: 48,
    title: "Apples vs Oranges",
    diff: "Core",
    topic: "Aggregation & Grouping",
    question: "A produce retailer records daily unit counts in the Sales table (composite primary key (sale_date, fruit)), where fruit is either 'apples' or 'oranges'. Write a query that calculates the daily difference—apples sold minus oranges sold—aliased as diff, returning sale_date and diff for each date. Sort the result by sale_date in ascending order.",
    schema: "Sales(sale_date date, fruit enum, sold_num int)",
    sql: `SELECT sale_date,
       SUM(CASE WHEN fruit = 'apples' THEN sold_num ELSE 0 END)
         - SUM(CASE WHEN fruit = 'oranges' THEN sold_num ELSE 0 END) AS diff
FROM Sales
GROUP BY sale_date
ORDER BY sale_date ASC;`,
    explanation: "Grouping by sale_date combines the apple and orange entries for each day into one output row. Conditional aggregation with SUM(CASE WHEN ...) totals apples and oranges separately, then subtracts oranges from apples to produce diff (positive when apples lead, negative when oranges lead). Unlike a self-join, this approach still outputs the right total even if one fruit has no row on a given date.",
    inputs: [
      {
        name: "Sales",
        sqlName: "Sales",
        columns: ["sale_date", "fruit", "sold_num"],
        rows: [
          ["2020-05-01", "apples", 10],
          ["2020-05-01", "oranges", 8],
          ["2020-05-02", "apples", 15],
          ["2020-05-02", "oranges", 15],
          ["2020-05-03", "apples", 20],
          ["2020-05-03", "oranges", 0],
          ["2020-05-04", "apples", 15],
          ["2020-05-04", "oranges", 16],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["sale_date", "diff"],
      rows: [
        ["2020-05-01", 2],
        ["2020-05-02", 0],
        ["2020-05-03", 20],
        ["2020-05-04", -1],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Sales (sale_date DATE, fruit VARCHAR(20) CHECK (fruit IN ('apples', 'oranges')), sold_num INT, PRIMARY KEY (sale_date, fruit));`,
  },
  {
    num: 49,
    title: "Most Frequently Ordered Product(s) for Each Customer",
    diff: "Core",
    topic: "Window Functions",
    question: "An e-commerce database includes Clients (primary key client_id), Items (primary key item_id), and Purchases (primary key purchase_id; client_id references Clients and item_id references Items). For every client who has placed at least one purchase, write a query to find the item(s) they ordered most often, returning client_id, item_id, and item_name. Include all tied top items for a client, and sort the output by client_id ascending and then item_id ascending.",
    schema: "Clients(client_id int, name varchar), Purchases(purchase_id int, purchase_date date, client_id int, item_id int), Items(item_id int, item_name varchar, price int)",
    sql: `WITH item_counts AS (
    SELECT client_id,
           item_id,
           RANK() OVER (
               PARTITION BY client_id
               ORDER BY COUNT(*) DESC
           ) AS rnk
    FROM Purchases
    GROUP BY client_id, item_id
)
SELECT ic.client_id,
       ic.item_id,
       i.item_name
FROM item_counts ic
JOIN Items i ON ic.item_id = i.item_id
WHERE ic.rnk = 1
ORDER BY ic.client_id ASC, ic.item_id ASC;`,
    explanation: "Inside the CTE, GROUP BY client_id, item_id computes how many times each client purchased each item, and because window functions run after grouping, RANK() can order directly by COUNT(*) DESC within each client partition. Clients with no purchases (like Eva) never appear in Purchases and are naturally omitted. Filtering WHERE rnk = 1 preserves all tied favorites (like Bella's three items), and joining Items brings in item_name.",
    inputs: [
      {
        name: "Clients",
        sqlName: "Clients",
        columns: ["client_id", "name"],
        rows: [
          [1, "Andrew"],
          [2, "Bella"],
          [3, "Chris"],
          [4, "David"],
          [5, "Eva"],
        ],
      },
      {
        name: "Items",
        sqlName: "Items",
        columns: ["item_id", "item_name", "price"],
        rows: [
          [1, "Laptop", 1200],
          [2, "Phone", 800],
          [3, "Tablet", 600],
          [4, "Headphones", 150],
        ],
      },
      {
        name: "Purchases",
        sqlName: "Purchases",
        columns: ["purchase_id", "purchase_date", "client_id", "item_id"],
        rows: [
          [1, "2021-07-31", 1, 1],
          [2, "2021-07-30", 2, 2],
          [3, "2021-08-29", 3, 3],
          [4, "2021-07-29", 4, 1],
          [5, "2021-06-10", 1, 2],
          [6, "2021-08-01", 2, 1],
          [7, "2021-08-01", 3, 3],
          [8, "2021-08-03", 1, 2],
          [9, "2021-08-07", 2, 3],
          [10, "2021-07-15", 1, 2],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["client_id", "item_id", "item_name"],
      rows: [
        [1, 2, "Phone"],
        [2, 1, "Laptop"],
        [2, 2, "Phone"],
        [2, 3, "Tablet"],
        [3, 3, "Tablet"],
        [4, 1, "Laptop"],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Clients (client_id INT PRIMARY KEY, name VARCHAR(100));
CREATE TABLE Items (item_id INT PRIMARY KEY, item_name VARCHAR(100), price INT);
CREATE TABLE Purchases (purchase_id INT PRIMARY KEY, purchase_date DATE, client_id INT, item_id INT, FOREIGN KEY (client_id) REFERENCES Clients(client_id), FOREIGN KEY (item_id) REFERENCES Items(item_id));`,
  },
  {
    num: 50,
    title: "Kid-Friendly Movies in Last Month",
    diff: "Basic",
    topic: "Date & Time Functions",
    question: "A streaming service logs broadcasts in TVProgram (composite primary key (program_date, content_id), where program_date records the air date and time) and catalog metadata in Content (primary key content_id, Kids_content enum 'Y'/'N', and content_type such as 'Movies' or 'Series'). Write a query to return the distinct titles of kid-friendly movies (Kids_content = 'Y' and content_type = 'Movies') aired at any point in June 2020. Order does not matter.",
    schema: "TVProgram(program_date datetime, content_id int, channel varchar), Content(content_id int, title varchar, Kids_content enum, content_type varchar)",
    sql: `SELECT DISTINCT c.title
FROM TVProgram t
JOIN Content c ON t.content_id = c.content_id
WHERE c.Kids_content = 'Y'
  AND c.content_type = 'Movies'
  AND t.program_date >= '2020-06-01'
  AND t.program_date < '2020-07-01';`,
    explanation: "The inner join links each broadcast to its catalog entry, and WHERE filters for kid-friendly movies aired during June 2020. Using a half-open interval (>= '2020-06-01' and < '2020-07-01') captures late-night airings on June 30 that BETWEEN '2020-06-01' AND '2020-06-30' would silently miss on datetime columns. DISTINCT ensures a movie shown multiple times in June appears only once.",
    inputs: [
      {
        name: "Content",
        sqlName: "Content",
        columns: ["content_id", "title", "Kids_content", "content_type"],
        rows: [
          [1, "Cheatcode Movie", "N", "Movies"],
          [2, "Alg. for Kids", "Y", "Series"],
          [3, "Database Sols", "N", "Series"],
          [4, "Aladdin", "Y", "Movies"],
          [5, "Cinderella", "Y", "Movies"],
        ],
      },
      {
        name: "TVProgram",
        sqlName: "TVProgram",
        columns: ["program_date", "content_id", "channel"],
        rows: [
          ["2020-06-10 08:00", 1, "VC-Channel"],
          ["2020-05-11 12:00", 2, "VC-Channel"],
          ["2020-06-12 12:00", 3, "VC-Channel"],
          ["2020-05-13 14:00", 4, "Disney Ch"],
          ["2020-06-18 14:00", 4, "Disney Ch"],
          ["2020-07-15 16:00", 5, "Disney Ch"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["title"],
      rows: [["Aladdin"]],
    },
    ordered: false,
    ddl: `CREATE TABLE Content (content_id INT PRIMARY KEY, title VARCHAR(100), Kids_content VARCHAR(1) CHECK (Kids_content IN ('Y', 'N')), content_type VARCHAR(50));
CREATE TABLE TVProgram (program_date DATETIME, content_id INT, channel VARCHAR(100), PRIMARY KEY (program_date, content_id), FOREIGN KEY (content_id) REFERENCES Content(content_id));`,
  },
  {
    num: 51,
    title: "Sales Analysis",
    diff: "Basic",
    topic: "Joins & Relationships",
    question: "A retailer stores yearly transactions in Sales (composite primary key (sale_id, year); product_id references Product) and product labels in Product (primary key product_id). Write a query that reports the product_name, year, and unit price for every transaction recorded in Sales. Products with no sales should not appear. Rows may be returned in any order.",
    schema: "Sales(sale_id int, product_id int, year int, quantity int, price int), Product(product_id int, product_name varchar)",
    sql: `SELECT p.product_name, s.year, s.price
FROM Sales s
JOIN Product p ON s.product_id = p.product_id;`,
    explanation: "An INNER JOIN matches each transaction row in Sales to its product metadata in Product using product_id. Selecting product_name, year, and price returns one line per sale—even when the same product sells in multiple years like Sony. Unsold catalog entries such as Dell have no match in Sales and are automatically excluded.",
    inputs: [
      {
        name: "Product",
        sqlName: "Product",
        columns: ["product_id", "product_name"],
        rows: [
          [101, "Sony"],
          [202, "Lenovo"],
          [303, "Dell"],
        ],
      },
      {
        name: "Sales",
        sqlName: "Sales",
        columns: ["sale_id", "product_id", "year", "quantity", "price"],
        rows: [
          [1, 101, 2008, 10, 5000],
          [2, 101, 2009, 12, 5000],
          [3, 202, 2011, 15, 9000],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["product_name", "year", "price"],
      rows: [
        ["Sony", 2008, 5000],
        ["Sony", 2009, 5000],
        ["Lenovo", 2011, 9000],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Product (product_id INT PRIMARY KEY, product_name VARCHAR(100));
CREATE TABLE Sales (sale_id INT, product_id INT, year INT, quantity INT, price INT, PRIMARY KEY (sale_id, year), FOREIGN KEY (product_id) REFERENCES Product(product_id));`,
  },
  {
    num: 52,
    title: "Follow-up Game Activity",
    diff: "Core",
    topic: "Window Functions",
    question: "A gaming platform records one login summary per player per day in the Activity table (composite primary key (player_id, event_date)), where games_played may be 0. Write a query to report player_id, event_date, and games_played_so_far—the running total of games each player has completed up to and including that event_date. Rows may be returned in any order.",
    schema: "Activity(player_id int, device_id int, event_date date, games_played int)",
    sql: `SELECT player_id,
       event_date,
       SUM(games_played) OVER (
           PARTITION BY player_id
           ORDER BY event_date
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS games_played_so_far
FROM Activity;`,
    explanation: "SUM() used as a window function keeps every original login row instead of collapsing rows like GROUP BY would. PARTITION BY player_id resets the running total for each player, and ORDER BY event_date accumulates games chronologically. Adding ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW explicitly documents the cumulative frame from the player's first recorded day through the current row.",
    inputs: [
      {
        name: "Activity",
        sqlName: "Activity",
        columns: ["player_id", "device_id", "event_date", "games_played"],
        rows: [
          [1, 2, "2016-03-01", 5],
          [1, 2, "2016-05-02", 6],
          [1, 3, "2017-06-25", 1],
          [3, 1, "2016-03-02", 0],
          [3, 4, "2018-07-03", 5],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["player_id", "event_date", "games_played_so_far"],
      rows: [
        [1, "2016-03-01", 5],
        [1, "2016-05-02", 11],
        [1, "2017-06-25", 12],
        [3, "2016-03-02", 0],
        [3, "2018-07-03", 5],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Activity (player_id INT, device_id INT, event_date DATE, games_played INT, PRIMARY KEY (player_id, event_date));`,
  },
  {
    num: 53,
    title: "Valid Triangle Check",
    diff: "Basic",
    topic: "Conditional Logic & NULL Handling",
    question: "A geometry tool stores candidate segment lengths in the Triangle table (composite primary key (x, y, z)). Write a query returning x, y, z, and a computed column triangle set to 'Yes' if the three segments can form a valid non-degenerate triangle, or 'No' otherwise. Rows may be returned in any order.",
    schema: "Triangle(x int, y int, z int)",
    sql: `SELECT x,
       y,
       z,
       CASE
           WHEN x + y > z AND x + z > y AND y + z > x THEN 'Yes'
           ELSE 'No'
       END AS triangle
FROM Triangle;`,
    explanation: "By the triangle inequality theorem, three lengths form a valid triangle if and only if the sum of every pair strictly exceeds the third side. Checking all three pairs inside a standard CASE expression works across every major SQL engine, unlike vendor-specific IF(). Even zero or negative inputs are safely rejected because satisfying all three strict inequalities mathematically forces x > 0, y > 0, and z > 0.",
    inputs: [
      {
        name: "Triangle",
        sqlName: "Triangle",
        columns: ["x", "y", "z"],
        rows: [
          [13, 15, 30],
          [10, 20, 15],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["x", "y", "z", "triangle"],
      rows: [
        [13, 15, 30, "No"],
        [10, 20, 15, "Yes"],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Triangle (x INT, y INT, z INT, PRIMARY KEY (x, y, z));`,
  },
  {
    num: 54,
    title: "User Follower Count",
    diff: "Basic",
    topic: "Aggregation & Grouping",
    question: "A social network records follow edges in the Followers table (composite primary key (user_id, follower_id)), where follower_id follows user_id. Write a query returning each user_id that has at least one follower alongside their total count as followers_count. Sort the result by user_id in ascending order.",
    schema: "Followers(user_id int, follower_id int)",
    sql: `SELECT user_id,
       COUNT(follower_id) AS followers_count
FROM Followers
GROUP BY user_id
ORDER BY user_id ASC;`,
    explanation: "GROUP BY user_id puts all follow rows targeting the same user into one group, and COUNT(follower_id) counts how many followers that user has. Because (user_id, follower_id) is unique and non-NULL, COUNT(follower_id) equals COUNT(*) without needing DISTINCT. ORDER BY user_id ASC ensures the summary is returned from lowest user ID to highest.",
    inputs: [
      {
        name: "Followers",
        sqlName: "Followers",
        columns: ["user_id", "follower_id"],
        rows: [
          [0, 1],
          [1, 0],
          [2, 0],
          [2, 1],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["user_id", "followers_count"],
      rows: [
        [0, 1],
        [1, 1],
        [2, 2],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Followers (user_id INT, follower_id INT, PRIMARY KEY (user_id, follower_id));`,
  },
];
