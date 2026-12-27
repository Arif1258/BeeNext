export default [
  {
    num: 73,
    title: "Orphan Employees",
    diff: "Basic",
    topic: "Subqueries & Set Logic",
    question: "An HR table named Employees tracks staff and their supervisors (employee_id is unique, and manager_id may be NULL when someone has no manager). When a manager departs, their row is removed even though former reports still store their old manager_id. Return the employee_id of every employee earning strictly less than 30000 whose manager_id is non-NULL yet no longer exists in Employees. Sort the result by employee_id in ascending order.",
    schema: "Employees(employee_id int, name varchar, manager_id int, salary int)",
    sql: `SELECT e.employee_id
FROM Employees e
WHERE e.salary < 30000
  AND e.manager_id IS NOT NULL
  AND NOT EXISTS (
    SELECT 1
    FROM Employees m
    WHERE m.employee_id = e.manager_id
  )
ORDER BY e.employee_id ASC;`,
    explanation: "The WHERE clause first narrows rows to employees earning under 30000 who actually have a manager assigned (manager_id IS NOT NULL). NOT EXISTS then checks whether any current employee row matches that manager_id, keeping only records whose manager is gone. Using NOT EXISTS instead of NOT IN avoids unexpected empty results if the subquery ever encounters a NULL.",
    inputs: [
      {
        name: "Employees",
        sqlName: "Employees",
        columns: ["employee_id", "name", "manager_id", "salary"],
        rows: [
          [3, "Mila", 9, 60301],
          [12, "Antonella", null, 31000],
          [13, "Emery", null, 67084],
          [1, "Kalel", 11, 21241],
          [9, "Mikaela", null, 50937],
          [11, "Joziah", 6, 28485],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["employee_id"],
      rows: [[11]],
    },
    ordered: true,
    ddl: `CREATE TABLE Employees (employee_id INT PRIMARY KEY, name VARCHAR(100), manager_id INT, salary INT);`,
  },
  {
    num: 74,
    title: "Filter Records Excluding a Specific Pattern",
    diff: "Basic",
    topic: "String Functions",
    question: "A customer directory stores account details in the Users table (user_id is the primary key, and each row holds one user's non-NULL email address). To measure how many customers use external mail providers, return user_id, name, and email for every user whose email does not end with '@gmail.com' (case-insensitive). Rows may appear in any order.",
    schema: "Users(user_id int, name varchar, email varchar)",
    sql: `SELECT user_id, name, email
FROM Users
WHERE LOWER(email) NOT LIKE '%@gmail.com';`,
    explanation: "LOWER(email) standardizes casing so mixed-case domains like '@Gmail.com' are excluded consistently across databases. The pattern '%@gmail.com' matches any address ending with '@gmail.com', and NOT LIKE keeps only rows that fail that match. If NULL emails were possible and meant to be retained, you would also add OR email IS NULL.",
    inputs: [
      {
        name: "Users",
        sqlName: "Users",
        columns: ["user_id", "name", "email"],
        rows: [
          [1, "Aarav", "aarav@gmail.com"],
          [2, "Neha", "neha@yahoo.com"],
          [3, "Rohan", "rohan@gmail.com"],
          [4, "Meera", "meera@outlook.com"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["user_id", "name", "email"],
      rows: [
        [2, "Neha", "neha@yahoo.com"],
        [4, "Meera", "meera@outlook.com"],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Users (user_id INT PRIMARY KEY, name VARCHAR(100), email VARCHAR(150) NOT NULL);`,
  },
  {
    num: 75,
    title: "Find Team Size for Each Employee",
    diff: "Basic",
    topic: "Window Functions",
    question: "The Employee table assigns each staff member (unique primary key employee_id) to a team_id. Write a query returning each employee_id alongside team_size, the total number of employees sharing that employee's team_id. Sort the output by employee_id in ascending order.",
    schema: "Employee(employee_id int, team_id int)",
    sql: `SELECT
  employee_id,
  COUNT(*) OVER (PARTITION BY team_id) AS team_size
FROM Employee
ORDER BY employee_id ASC;`,
    explanation: "Using COUNT(*) as a window function with PARTITION BY team_id counts members within each team while keeping every individual employee row intact. Unlike GROUP BY, you do not need a separate subquery or self-join to attach the team total back to each employee. Finally, ORDER BY sorts the result from smallest employee_id to largest.",
    inputs: [
      {
        name: "Employee",
        sqlName: "Employee",
        columns: ["employee_id", "team_id"],
        rows: [
          [1, 8],
          [2, 8],
          [3, 8],
          [4, 7],
          [5, 9],
          [6, 9],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["employee_id", "team_size"],
      rows: [
        [1, 3],
        [2, 3],
        [3, 3],
        [4, 1],
        [5, 2],
        [6, 2],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Employee (employee_id INT PRIMARY KEY, team_id INT NOT NULL);`,
  },
  {
    num: 76,
    title: "Employees and Their Departments",
    diff: "Basic",
    topic: "Joins & Relationships",
    question: "A company maintains two tables: Employee (primary key employee_id) and Department (primary key dept_id). Some departments currently have zero assigned staff. Return employee_id, name, and dept_name for every department, outputting NULL for employee_id and name when a department has no employees. Any row order is acceptable.",
    schema: "Employee(employee_id int, name varchar, dept_id int), Department(dept_id int, dept_name varchar)",
    sql: `SELECT e.employee_id, e.name, d.dept_name
FROM Department d
LEFT JOIN Employee e
  ON d.dept_id = e.dept_id;`,
    explanation: "Starting from Department and applying a LEFT JOIN to Employee guarantees every department row survives in the output. Departments that match employees pair up with each employee's ID and name, while empty departments like Finance stay in the result with NULL employee fields. Writing this as a LEFT JOIN is easier to read and more widely portable than a RIGHT JOIN.",
    inputs: [
      {
        name: "Employee",
        sqlName: "Employee",
        columns: ["employee_id", "name", "dept_id"],
        rows: [
          [1, "Alice", 10],
          [2, "Bob", 20],
        ],
      },
      {
        name: "Department",
        sqlName: "Department",
        columns: ["dept_id", "dept_name"],
        rows: [
          [10, "HR"],
          [20, "IT"],
          [30, "Finance"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["employee_id", "name", "dept_name"],
      rows: [
        [1, "Alice", "HR"],
        [2, "Bob", "IT"],
        [null, null, "Finance"],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Employee (employee_id INT PRIMARY KEY, name VARCHAR(100), dept_id INT);
CREATE TABLE Department (dept_id INT PRIMARY KEY, dept_name VARCHAR(100));`,
  },
  {
    num: 77,
    title: "Find Records Excluding a Given Set of Values",
    diff: "Basic",
    topic: "Filtering & Sorting",
    question: "An e-commerce database logs orders in the Orders table (order_id is the primary key, and status stores a non-NULL lifecycle value such as 'Completed', 'Pending', 'Shipped', 'Processing', 'Cancelled', or 'Returned'). Return order_id, customer_id, and status for all valid orders—that is, excluding orders marked 'Cancelled' or 'Returned'. Rows may be returned in any order.",
    schema: "Orders(order_id int, customer_id int, status varchar)",
    sql: `SELECT order_id, customer_id, status
FROM Orders
WHERE status NOT IN ('Cancelled', 'Returned');`,
    explanation: "NOT IN checks each row against a list of excluded values and keeps only rows that match none of them, making it cleaner than chaining multiple != conditions with AND. In SQL, if status could ever be NULL, NOT IN evaluates to unknown and filters that row out unless you also add OR status IS NULL.",
    inputs: [
      {
        name: "Orders",
        sqlName: "Orders",
        columns: ["order_id", "customer_id", "status"],
        rows: [
          [1, 101, "Completed"],
          [2, 102, "Cancelled"],
          [3, 103, "Returned"],
          [4, 104, "Pending"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["order_id", "customer_id", "status"],
      rows: [
        [1, 101, "Completed"],
        [4, 104, "Pending"],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Orders (order_id INT PRIMARY KEY, customer_id INT, status VARCHAR(30) NOT NULL);`,
  },
  {
    num: 78,
    title: "Employees With Confirmed Salary Records",
    diff: "Basic",
    topic: "Joins & Relationships",
    question: "Payroll relies on two tables: Employees (primary key employee_id) and Salaries (primary key employee_id). Only staff members who appear in both tables are ready for payroll processing. Return employee_id, name, and salary for those employees. The output order does not matter.",
    schema: "Employees(employee_id int, name varchar), Salaries(employee_id int, salary int)",
    sql: `SELECT e.employee_id, e.name, s.salary
FROM Employees e
INNER JOIN Salaries s
  ON e.employee_id = s.employee_id;`,
    explanation: "INNER JOIN keeps only rows where employee_id exists in both Employees and Salaries. Because Neha has no matching row in Salaries, she is automatically omitted while Aarav and Rohan are paired with their pay figures. Table aliases e and s make column references short and unambiguous.",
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
    num: 79,
    title: "Table Join Operation",
    diff: "Basic",
    topic: "Joins & Relationships",
    question: "A user profile system keeps basic names in Person (primary key personId) and optional location records in Address (primary key addressId, linked via personId). Return firstName, lastName, city, and state for every person in Person, showing NULL for city and state when no address exists. Sort the result by firstName ascending, breaking ties by lastName ascending.",
    schema: "Person(personId int, firstName varchar, lastName varchar), Address(addressId int, personId int, city varchar, state varchar)",
    sql: `SELECT p.firstName, p.lastName, a.city, a.state
FROM Person p
LEFT JOIN Address a
  ON p.personId = a.personId
ORDER BY p.firstName ASC, p.lastName ASC;`,
    explanation: "A LEFT JOIN keeps every person from Person whether or not a matching address exists in Address. Unmatched people such as Allen Wang still appear with NULL city and state values, while unmatched rows in Address (like personId 3) are ignored. ORDER BY then sorts alphabetically by firstName and uses lastName as the tie-breaker.",
    inputs: [
      {
        name: "Person",
        sqlName: "Person",
        columns: ["personId", "firstName", "lastName"],
        rows: [
          [1, "Allen", "Wang"],
          [2, "Bob", "Alice"],
        ],
      },
      {
        name: "Address",
        sqlName: "Address",
        columns: ["addressId", "personId", "city", "state"],
        rows: [
          [1, 2, "New York City", "New York"],
          [2, 3, "San Jose", "California"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["firstName", "lastName", "city", "state"],
      rows: [
        ["Allen", "Wang", null, null],
        ["Bob", "Alice", "New York City", "New York"],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Person (personId INT PRIMARY KEY, firstName VARCHAR(100), lastName VARCHAR(100));
CREATE TABLE Address (addressId INT PRIMARY KEY, personId INT, city VARCHAR(100), state VARCHAR(100));`,
  },
  {
    num: 80,
    title: "Tennis Grand Slam Winners",
    diff: "Core",
    topic: "Data Reshaping",
    question: "Professional tennis results live across two tables: Players (primary key player_id) and Championships (primary key year), where Wimbledon, Fr_open, US_open, and Au_open each store the winning player_id for that event and year. Return player_id, player_name, and grand_slams_count for every player who has won at least one title (exclude zero-win players). Order by grand_slams_count descending, then player_id ascending.",
    schema: "Players(player_id int, player_name varchar), Championships(year int, Wimbledon int, Fr_open int, US_open int, Au_open int)",
    sql: `WITH AllWins AS (
  SELECT Wimbledon AS player_id FROM Championships
  UNION ALL
  SELECT Fr_open AS player_id FROM Championships
  UNION ALL
  SELECT US_open AS player_id FROM Championships
  UNION ALL
  SELECT Au_open AS player_id FROM Championships
)
SELECT
  p.player_id,
  p.player_name,
  COUNT(*) AS grand_slams_count
FROM AllWins w
INNER JOIN Players p
  ON w.player_id = p.player_id
GROUP BY p.player_id, p.player_name
ORDER BY grand_slams_count DESC, p.player_id ASC;`,
    explanation: "The AllWins CTE unpivots the four tournament columns into one vertical stream of winning player_ids using UNION ALL—crucially keeping duplicates because each occurrence represents a separate title. An INNER JOIN to Players attaches names while automatically dropping winless players (and ignoring any NULL winner entries). Grouping by player_id and player_name counts total titles cleanly in standard SQL.",
    inputs: [
      {
        name: "Players",
        sqlName: "Players",
        columns: ["player_id", "player_name"],
        rows: [
          [1, "Neel"],
          [2, "Feder"],
          [3, "Nova"],
        ],
      },
      {
        name: "Championships",
        sqlName: "Championships",
        columns: ["year", "Wimbledon", "Fr_open", "US_open", "Au_open"],
        rows: [
          [2018, 1, 1, 1, 1],
          [2019, 1, 1, 2, 2],
          [2020, 2, 1, 2, 2],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["player_id", "player_name", "grand_slams_count"],
      rows: [
        [1, "Neel", 7],
        [2, "Feder", 5],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Players (player_id INT PRIMARY KEY, player_name VARCHAR(100));
CREATE TABLE Championships (year INT PRIMARY KEY, Wimbledon INT, Fr_open INT, US_open INT, Au_open INT);`,
  },
  {
    num: 81,
    title: "Minimum Distance Between Points",
    diff: "Basic",
    topic: "Joins & Relationships",
    question: "A sensor logs unique integer coordinates along a 1D line in the Point table (x is the primary key, with at least two points present). Write a query to find the smallest distance between any two distinct points and return it as a single column named shortest.",
    schema: "Point(x int)",
    sql: `SELECT MIN(p2.x - p1.x) AS shortest
FROM Point p1
INNER JOIN Point p2
  ON p2.x > p1.x;`,
    explanation: "Self-joining Point on p2.x > p1.x pairs every point only with strictly larger points. That prevents pairing a point with itself (which would yield distance 0), avoids counting every pair twice, and guarantees p2.x - p1.x is already positive without calling ABS(). MIN then picks the closest gap across all pairs.",
    inputs: [
      {
        name: "Point",
        sqlName: "Point",
        columns: ["x"],
        rows: [[-1], [0], [2]],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["shortest"],
      rows: [[1]],
    },
    ordered: false,
    ddl: `CREATE TABLE Point (x INT PRIMARY KEY);`,
  },
  {
    num: 82,
    title: "Call Count Between Pairs",
    diff: "Core",
    topic: "Aggregation & Grouping",
    question: "The Calls table records phone calls with no primary key (duplicate rows are allowed, and from_id is always different from to_id; duration is in seconds). Treating calls in either direction as belonging to the same pair of customers, report person1, person2, call_count, and total_duration for each unique pair where person1 < person2. Sort the output by person1 ascending, then person2 ascending.",
    schema: "Calls(from_id int, to_id int, duration int)",
    sql: `SELECT
  CASE WHEN from_id < to_id THEN from_id ELSE to_id END AS person1,
  CASE WHEN from_id < to_id THEN to_id ELSE from_id END AS person2,
  COUNT(*) AS call_count,
  SUM(duration) AS total_duration
FROM Calls
GROUP BY
  CASE WHEN from_id < to_id THEN from_id ELSE to_id END,
  CASE WHEN from_id < to_id THEN to_id ELSE from_id END
ORDER BY person1 ASC, person2 ASC;`,
    explanation: "The two CASE expressions normalize every call so the smaller ID is always person1 and the larger ID is always person2, merging calls like (3, 4) and (4, 3) into the same group. Grouping by those exact expressions counts calls with COUNT(*) and sums durations with SUM(duration). Using CASE instead of LEAST/GREATEST makes the query portable across PostgreSQL, MySQL, SQL Server, and SQLite.",
    inputs: [
      {
        name: "Calls",
        sqlName: "Calls",
        columns: ["from_id", "to_id", "duration"],
        rows: [
          [1, 2, 59],
          [2, 1, 11],
          [1, 3, 20],
          [3, 4, 100],
          [3, 4, 200],
          [3, 4, 200],
          [4, 3, 499],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["person1", "person2", "call_count", "total_duration"],
      rows: [
        [1, 2, 2, 70],
        [1, 3, 1, 20],
        [3, 4, 4, 999],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Calls (from_id INT, to_id INT, duration INT);`,
  },
  {
    num: 83,
    title: "Find All Employees Reporting to the Head of the Company",
    diff: "Core",
    topic: "CTEs & Recursion",
    question: "An organization chart is stored in Employees (primary key employee_id), where each employee has a manager_id. The head of the company has employee_id = 1 (note that top-level employees such as 1 and 3 may reference themselves as their own manager_id). Find the employee_id of every employee who reports directly or indirectly to employee 1, excluding employee 1 itself. Order the output by employee_id ascending.",
    schema: "Employees(employee_id int, employee_name varchar, manager_id int)",
    sql: `WITH RECURSIVE ReportingChain AS (
  SELECT employee_id
  FROM Employees
  WHERE manager_id = 1
    AND employee_id <> 1
  UNION
  SELECT e.employee_id
  FROM Employees e
  INNER JOIN ReportingChain rc
    ON e.manager_id = rc.employee_id
  WHERE e.employee_id <> 1
)
SELECT employee_id
FROM ReportingChain
ORDER BY employee_id ASC;`,
    explanation: "The anchor query seeds the recursive CTE with direct reports of employee 1 while skipping the self-reference (1 -> 1). Each recursive step finds employees whose manager is already inside ReportingChain, walking downward level by level (for instance, 2 -> 4 -> 7). Using UNION and excluding employee_id = 1 prevents duplicate rows and avoids infinite loops even if cycles exist in the hierarchy.",
    inputs: [
      {
        name: "Employees",
        sqlName: "Employees",
        columns: ["employee_id", "employee_name", "manager_id"],
        rows: [
          [1, "Boss", 1],
          [3, "Alice", 3],
          [2, "Bob", 1],
          [4, "Daniel", 2],
          [7, "Luis", 4],
          [8, "Jhon", 3],
          [9, "Angela", 8],
          [77, "Robert", 1],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["employee_id"],
      rows: [[2], [4], [7], [77]],
    },
    ordered: true,
    ddl: `CREATE TABLE Employees (employee_id INT PRIMARY KEY, employee_name VARCHAR(100), manager_id INT);`,
  },
  {
    num: 84,
    title: "Reshape Products Data",
    diff: "Basic",
    topic: "Data Reshaping",
    question: "A retail catalog keeps per-store pricing in wide format in the Products table (primary key product_id), with nullable integer columns store1, store2, and store3. A NULL price indicates the item is not stocked at that store. Reshape the table into tall format with columns product_id, store, and price, omitting any store where the price is NULL. Sort by product_id, store, and price in ascending order.",
    schema: "Products(product_id int, store1 int, store2 int, store3 int)",
    sql: `SELECT product_id, 'store1' AS store, store1 AS price
FROM Products
WHERE store1 IS NOT NULL
UNION ALL
SELECT product_id, 'store2' AS store, store2 AS price
FROM Products
WHERE store2 IS NOT NULL
UNION ALL
SELECT product_id, 'store3' AS store, store3 AS price
FROM Products
WHERE store3 IS NOT NULL
ORDER BY product_id ASC, store ASC, price ASC;`,
    explanation: "Each SELECT extracts one store column, pairs it with its store name literal, and filters out NULL prices before combining the three sets with UNION ALL. Using UNION ALL avoids the unnecessary deduplication sort cost of UNION because each branch represents a distinct store. A single ORDER BY at the end sorts the reshaped output by product_id, store, and price.",
    inputs: [
      {
        name: "Products",
        sqlName: "Products",
        columns: ["product_id", "store1", "store2", "store3"],
        rows: [
          [0, 95, 100, 105],
          [1, 70, null, 80],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["product_id", "store", "price"],
      rows: [
        [0, "store1", 95],
        [0, "store2", 100],
        [0, "store3", 105],
        [1, "store1", 70],
        [1, "store3", 80],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Products (product_id INT PRIMARY KEY, store1 INT, store2 INT, store3 INT);`,
  },
  {
    num: 85,
    title: "Employee Salary",
    diff: "Basic",
    topic: "Data Modification & Schema",
    question: "Following a review cycle, HR needs to raise salaries in the Employees table (primary key employee_id). Write an UPDATE statement that increases salary by 10000 for every employee in the 'Engineering' department while leaving all other departments unchanged. (The expected output shows the table contents after the update, sorted by employee_id.)",
    schema: "Employees(employee_id int, name varchar, department varchar, salary int)",
    sql: `UPDATE Employees
SET salary = salary + 10000
WHERE department = 'Engineering';`,
    explanation: "UPDATE modifies existing rows in place, and SET salary = salary + 10000 calculates each new salary relative to the employee's current pay. The WHERE clause restricts the change strictly to rows where department equals 'Engineering', leaving HR and Finance untouched. Always double-check your WHERE filter before running an UPDATE in production.",
    inputs: [
      {
        name: "Employees",
        sqlName: "Employees",
        columns: ["employee_id", "name", "department", "salary"],
        rows: [
          [1, "Aarav", "Engineering", 70000],
          [2, "Neha", "HR", 50000],
          [3, "Rohan", "Engineering", 80000],
          [4, "Meera", "Finance", 65000],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["employee_id", "name", "department", "salary"],
      rows: [
        [1, "Aarav", "Engineering", 80000],
        [2, "Neha", "HR", 50000],
        [3, "Rohan", "Engineering", 90000],
        [4, "Meera", "Finance", 65000],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Employees (employee_id INT PRIMARY KEY, name VARCHAR(100), department VARCHAR(50), salary INT);`,
    verifyQuery: `SELECT employee_id, name, department, salary FROM Employees ORDER BY employee_id ASC;`,
  },
  {
    num: 86,
    title: "Safe Investment Countries",
    diff: "Core",
    topic: "Set Operations & Merging",
    question: "A telecom carrier wants to invest in countries where users hold longer calls. You have three tables: Person (primary key id; phone_number formatted as 'xxx-yyyyyyy'), Country (primary key country_code matching the 3-digit prefix xxx), and Calls (caller_id, callee_id, duration in minutes; duplicates allowed, caller_id != callee_id). Every call counts toward both the caller's country and the callee's country. Return the column country listing every country whose average call duration is strictly greater than the global average call duration. Order does not matter.",
    schema: "Person(id int, name varchar, phone_number varchar), Country(name varchar, country_code varchar), Calls(caller_id int, callee_id int, duration int)",
    sql: `WITH AllCallParticipants AS (
  SELECT caller_id AS person_id, duration FROM Calls
  UNION ALL
  SELECT callee_id AS person_id, duration FROM Calls
)
SELECT c.name AS country
FROM AllCallParticipants ac
INNER JOIN Person p
  ON ac.person_id = p.id
INNER JOIN Country c
  ON SUBSTRING(p.phone_number, 1, 3) = c.country_code
GROUP BY c.country_code, c.name
HAVING AVG(ac.duration) > (SELECT AVG(duration) FROM Calls);`,
    explanation: "UNION ALL stacks every call once for the caller and once for the callee so each country's average includes both incoming and outgoing conversations, including duplicates. Joining Person to Country via SUBSTRING(p.phone_number, 1, 3) links each participant to their 3-digit country code. Finally, HAVING compares each country's mean duration against the overall mean across Calls (which equals the global participant mean since every call appears twice).",
    inputs: [
      {
        name: "Person",
        sqlName: "Person",
        columns: ["id", "name", "phone_number"],
        rows: [
          [3, "Jonathan", "051-1234567"],
          [12, "Elvis", "051-7654321"],
          [1, "Moncef", "212-1234567"],
          [2, "Maroua", "212-6523651"],
          [7, "Meir", "972-1234567"],
          [9, "Rachel", "972-0011100"],
        ],
      },
      {
        name: "Country",
        sqlName: "Country",
        columns: ["name", "country_code"],
        rows: [
          ["Peru", "051"],
          ["Israel", "972"],
          ["Morocco", "212"],
          ["Germany", "049"],
          ["Ethiopia", "251"],
        ],
      },
      {
        name: "Calls",
        sqlName: "Calls",
        columns: ["caller_id", "callee_id", "duration"],
        rows: [
          [1, 9, 33],
          [2, 9, 4],
          [1, 2, 59],
          [3, 12, 102],
          [3, 12, 330],
          [12, 3, 5],
          [7, 9, 13],
          [7, 1, 3],
          [9, 7, 1],
          [1, 7, 7],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["country"],
      rows: [["Peru"]],
    },
    ordered: false,
    ddl: `CREATE TABLE Person (id INT PRIMARY KEY, name VARCHAR(100), phone_number VARCHAR(20));
CREATE TABLE Country (name VARCHAR(100), country_code VARCHAR(3) PRIMARY KEY);
CREATE TABLE Calls (caller_id INT, callee_id INT, duration INT);`,
  },
  {
    num: 87,
    title: "System Settings",
    diff: "Basic",
    topic: "Data Modification & Schema",
    question: "Application feature flags live in SystemSettings (primary key setting_id), where is_active is 1 for enabled and 0 for disabled. Following a policy change, write an UPDATE statement that turns off every setting regardless of its current flag. (The expected output shows the updated table ordered by setting_id.)",
    schema: "SystemSettings(setting_id int, setting_name varchar, is_active tinyint)",
    sql: `UPDATE SystemSettings
SET is_active = 0;`,
    explanation: "Because there is no WHERE clause, this UPDATE applies SET is_active = 0 to every row in SystemSettings. Rows that were already 0 remain 0, while active rows switch to 0. Unfiltered UPDATE statements are rare outside global resets, so verify the target table name carefully before executing.",
    inputs: [
      {
        name: "SystemSettings",
        sqlName: "SystemSettings",
        columns: ["setting_id", "setting_name", "is_active"],
        rows: [
          [1, "EmailNotifications", 1],
          [2, "AutoBackup", 1],
          [3, "DarkMode", 0],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["setting_id", "setting_name", "is_active"],
      rows: [
        [1, "EmailNotifications", 0],
        [2, "AutoBackup", 0],
        [3, "DarkMode", 0],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE SystemSettings (setting_id INT PRIMARY KEY, setting_name VARCHAR(100), is_active TINYINT);`,
    verifyQuery: `SELECT setting_id, setting_name, is_active FROM SystemSettings ORDER BY setting_id ASC;`,
  },
  {
    num: 88,
    title: "Warehouse Stock Manager",
    diff: "Basic",
    topic: "Aggregation & Grouping",
    question: "Logistics tracks inventory quantities in Warehouse (composite primary key (name, product_id)) and item dimensions in feet in Products (primary key product_id, with columns Width, Length, and Height). Compute the total cubic-foot volume occupied in each warehouse and return warehouse_name and volume. Rows may be returned in any order.",
    schema: "Warehouse(name varchar, product_id int, units int), Products(product_id int, product_name varchar, Width int, Length int, Height int)",
    sql: `SELECT
  w.name AS warehouse_name,
  SUM(w.units * p.Width * p.Length * p.Height) AS volume
FROM Warehouse w
INNER JOIN Products p
  ON w.product_id = p.product_id
GROUP BY w.name;`,
    explanation: "Joining Warehouse to Products on product_id attaches each item's Width, Length, and Height to the number of units stored. Multiplying units by Width * Length * Height computes the cubic feet occupied by that stock line, and SUM totals those line volumes per warehouse via GROUP BY w.name.",
    inputs: [
      {
        name: "Warehouse",
        sqlName: "Warehouse",
        columns: ["name", "product_id", "units"],
        rows: [
          ["VCHouse1", 1, 1],
          ["VCHouse1", 2, 10],
          ["VCHouse1", 3, 5],
          ["VCHouse2", 1, 2],
          ["VCHouse2", 2, 2],
          ["VCHouse3", 4, 1],
        ],
      },
      {
        name: "Products",
        sqlName: "Products",
        columns: ["product_id", "product_name", "Width", "Length", "Height"],
        rows: [
          [1, "VC-TV", 5, 50, 40],
          [2, "VC-KeyChain", 5, 5, 5],
          [3, "VC-Phone", 2, 10, 10],
          [4, "VC-T-Shirt", 4, 10, 20],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["warehouse_name", "volume"],
      rows: [
        ["VCHouse1", 12250],
        ["VCHouse2", 20250],
        ["VCHouse3", 800],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Warehouse (name VARCHAR(100), product_id INT, units INT, PRIMARY KEY (name, product_id));
CREATE TABLE Products (product_id INT PRIMARY KEY, product_name VARCHAR(100), Width INT, Length INT, Height INT);`,
  },
  {
    num: 89,
    title: "Boolean Expression Evaluator",
    diff: "Core",
    topic: "Joins & Relationships",
    question: "A formula engine stores non-NULL integer values in Variables (primary key name) and comparisons to test in Expressions (left_operand, operator in {'<', '>', '='}, right_operand; both operands exist in Variables). Evaluate each comparison and return left_operand, operator, right_operand, and value as lowercase text ('true' or 'false'). Output order does not matter.",
    schema: "Variables(name varchar, value int), Expressions(left_operand varchar, operator varchar, right_operand varchar)",
    sql: `SELECT
  e.left_operand,
  e.operator,
  e.right_operand,
  CASE
    WHEN e.operator = '<' AND lv.value < rv.value THEN 'true'
    WHEN e.operator = '>' AND lv.value > rv.value THEN 'true'
    WHEN e.operator = '=' AND lv.value = rv.value THEN 'true'
    ELSE 'false'
  END AS value
FROM Expressions e
INNER JOIN Variables lv
  ON e.left_operand = lv.name
INNER JOIN Variables rv
  ON e.right_operand = rv.name;`,
    explanation: "Joining Variables twice under separate aliases (lv for left_operand and rv for right_operand) fetches both numeric values onto the same row, even when an expression compares a variable to itself like x = x. A CASE expression checks the operator symbol and evaluates the matching integer comparison. Returning literal strings 'true' and 'false' ensures identical output across PostgreSQL, MySQL, and SQLite.",
    inputs: [
      {
        name: "Variables",
        sqlName: "Variables",
        columns: ["name", "value"],
        rows: [
          ["x", 66],
          ["y", 77],
        ],
      },
      {
        name: "Expressions",
        sqlName: "Expressions",
        columns: ["left_operand", "operator", "right_operand"],
        rows: [
          ["x", ">", "y"],
          ["x", "<", "y"],
          ["x", "=", "y"],
          ["y", ">", "x"],
          ["y", "<", "x"],
          ["x", "=", "x"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["left_operand", "operator", "right_operand", "value"],
      rows: [
        ["x", ">", "y", "false"],
        ["x", "<", "y", "true"],
        ["x", "=", "y", "false"],
        ["y", ">", "x", "true"],
        ["y", "<", "x", "false"],
        ["x", "=", "x", "true"],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Variables (name VARCHAR(50) PRIMARY KEY, value INT NOT NULL);
CREATE TABLE Expressions (left_operand VARCHAR(50), operator VARCHAR(1) CHECK (operator IN ('<', '>', '=')), right_operand VARCHAR(50));`,
  },
  {
    num: 90,
    title: "Suspended Accounts",
    diff: "Core",
    topic: "Joins & Relationships",
    question: "A security system tracks user sessions in LogInfo (account_id, ip_address, login datetime, logout datetime; duplicate rows are allowed, and logout is always after login). Flag any account_id that was logged in from two different IP addresses at the same moment—inclusive of exact boundary timestamps where one session ends at the exact second another begins. Return each flagged account_id once, in any order.",
    schema: "LogInfo(account_id int, ip_address int, login datetime, logout datetime)",
    sql: `SELECT DISTINCT a.account_id
FROM LogInfo a
INNER JOIN LogInfo b
  ON a.account_id = b.account_id
 AND a.ip_address <> b.ip_address
 AND a.login <= b.logout
 AND a.logout >= b.login;`,
    explanation: "The self-join compares pairs of sessions belonging to the same account from different IP addresses. Two closed time ranges [a.login, a.logout] and [b.login, b.logout] overlap—including touching at a single second like 17:00:00—precisely when a.login <= b.logout AND a.logout >= b.login. DISTINCT deduplicates accounts that trigger multiple overlapping pairs or appear in duplicate log rows.",
    inputs: [
      {
        name: "LogInfo",
        sqlName: "LogInfo",
        columns: ["account_id", "ip_address", "login", "logout"],
        rows: [
          [1, 1, "2021-02-01 09:00:00", "2021-02-01 09:30:00"],
          [1, 2, "2021-02-01 08:00:00", "2021-02-01 11:30:00"],
          [2, 6, "2021-02-01 20:30:00", "2021-02-01 22:00:00"],
          [2, 7, "2021-02-02 20:30:00", "2021-02-02 22:00:00"],
          [3, 9, "2021-02-01 16:00:00", "2021-02-01 16:59:59"],
          [3, 13, "2021-02-01 17:00:00", "2021-02-01 17:59:59"],
          [4, 10, "2021-02-01 16:00:00", "2021-02-01 17:00:00"],
          [4, 11, "2021-02-01 17:00:00", "2021-02-01 17:59:59"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["account_id"],
      rows: [[1], [4]],
    },
    ordered: false,
    ddl: `CREATE TABLE LogInfo (account_id INT, ip_address INT, login DATETIME, logout DATETIME);`,
  },
  {
    num: 91,
    title: "Generate All Possible User-Category Pairs",
    diff: "Basic",
    topic: "Joins & Relationships",
    question: "A recommendation engine wants to seed every possible user-to-category combination from Users (primary key user_id) and Categories (primary key category_id). Write a query returning user_id, name, category_id, and category for every pair. Results may be returned in any order.",
    schema: "Users(user_id int, name varchar), Categories(category_id int, category varchar)",
    sql: `SELECT u.user_id, u.name, c.category_id, c.category
FROM Users u
CROSS JOIN Categories c;`,
    explanation: "CROSS JOIN builds the Cartesian product of Users and Categories, pairing every row in Users with every row in Categories without needing an ON condition. With 2 users and 2 categories, the output contains 2 × 2 = 4 rows. Be cautious when applying CROSS JOIN to large tables because the result size grows multiplicatively.",
    inputs: [
      {
        name: "Users",
        sqlName: "Users",
        columns: ["user_id", "name"],
        rows: [
          [1, "Aarav"],
          [2, "Neha"],
        ],
      },
      {
        name: "Categories",
        sqlName: "Categories",
        columns: ["category_id", "category"],
        rows: [
          [10, "Sports"],
          [20, "Music"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["user_id", "name", "category_id", "category"],
      rows: [
        [1, "Aarav", 10, "Sports"],
        [1, "Aarav", 20, "Music"],
        [2, "Neha", 10, "Sports"],
        [2, "Neha", 20, "Music"],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Users (user_id INT PRIMARY KEY, name VARCHAR(100));
CREATE TABLE Categories (category_id INT PRIMARY KEY, category VARCHAR(100));`,
  },
];
