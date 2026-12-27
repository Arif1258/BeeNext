export default [
  {
    num: 19,
    title: "Customer Orders Overview",
    diff: "Basic",
    topic: "Joins & Relationships",
    question:
      "You are given two tables for an online store: Customers (where customer_id is the primary key) and Orders (where order_id is the primary key and customer_id references Customers.customer_id). Some registered customers have not placed any orders yet. Write a query to return every customer along with their order details: customer_id, name, order_id, and amount. For customers with no orders, display NULL for order_id and amount. Rows may be returned in any order.",
    schema:
      "Customers(customer_id int PK, name varchar) | Orders(order_id int PK, customer_id int FK, amount int)",
    sql: `SELECT c.customer_id, c.name, o.order_id, o.amount
FROM Customers c
LEFT JOIN Orders o
  ON c.customer_id = o.customer_id;`,
    explanation:
      "A LEFT JOIN keeps every row from Customers even when no matching row exists in Orders. When a customer has placed multiple orders, each order produces its own output row with the customer's details repeated. When a customer has zero orders (like Charlie), SQL fills the unmatched order_id and amount columns with NULL.",
    inputs: [
      {
        name: "Customers",
        sqlName: "Customers",
        columns: ["customer_id", "name"],
        rows: [
          [1, "Alice"],
          [2, "Bob"],
          [3, "Charlie"],
        ],
      },
      {
        name: "Orders",
        sqlName: "Orders",
        columns: ["order_id", "customer_id", "amount"],
        rows: [
          [101, 1, 500],
          [102, 1, 300],
          [103, 2, 200],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["customer_id", "name", "order_id", "amount"],
      rows: [
        [1, "Alice", 101, 500],
        [1, "Alice", 102, 300],
        [2, "Bob", 103, 200],
        [3, "Charlie", null, null],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Customers (customer_id INT PRIMARY KEY, name VARCHAR(100));
CREATE TABLE Orders (order_id INT PRIMARY KEY, customer_id INT, amount INT, FOREIGN KEY (customer_id) REFERENCES Customers(customer_id));`,
  },
  {
    num: 20,
    title: "Employees with the Highest Salary in Each Department",
    diff: "Core",
    topic: "Aggregation & Grouping",
    question:
      "Given Employee (id PK, departmentId references Department.id) and Department (id PK, name NOT NULL), find every employee who earns the highest salary within their department. Return columns Department, Employee, and Salary. Include all tied top earners in a department. Order the result by salary descending, and break salary ties by employee name ascending.",
    schema:
      "Employee(id int PK, name varchar, salary int, departmentId int FK) | Department(id int PK, name varchar NOT NULL)",
    sql: `SELECT d.name AS Department, e.name AS Employee, e.salary AS Salary
FROM Employee e
JOIN Department d
  ON e.departmentId = d.id
JOIN (
  SELECT departmentId, MAX(salary) AS max_salary
  FROM Employee
  GROUP BY departmentId
) m
  ON e.departmentId = m.departmentId
 AND e.salary = m.max_salary
ORDER BY e.salary DESC, e.name ASC;`,
    explanation:
      "The subquery groups Employee by departmentId to compute each department's maximum salary. Joining Employee back to both Department and that per-department maximum matches every employee whose salary equals their department's peak, so ties like Jim and Max in IT are both preserved. Joining on both departmentId and salary prevents someone in one department from accidentally matching another department's maximum.",
    inputs: [
      {
        name: "Employee",
        sqlName: "Employee",
        columns: ["id", "name", "salary", "departmentId"],
        rows: [
          [1, "Joe", 70000, 1],
          [2, "Jim", 90000, 1],
          [3, "Henry", 80000, 2],
          [4, "Sam", 60000, 2],
          [5, "Max", 90000, 1],
        ],
      },
      {
        name: "Department",
        sqlName: "Department",
        columns: ["id", "name"],
        rows: [
          [1, "IT"],
          [2, "Sales"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["Department", "Employee", "Salary"],
      rows: [
        ["IT", "Jim", 90000],
        ["IT", "Max", 90000],
        ["Sales", "Henry", 80000],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Department (id INT PRIMARY KEY, name VARCHAR(100) NOT NULL);
CREATE TABLE Employee (id INT PRIMARY KEY, name VARCHAR(100), salary INT, departmentId INT, FOREIGN KEY (departmentId) REFERENCES Department(id));`,
  },
  {
    num: 21,
    title: "Large Classes",
    diff: "Basic",
    topic: "Aggregation & Grouping",
    question:
      "A school records enrollments in the Courses table, where each (student, class) pair is unique. Write a query to find every class that has at least 5 enrolled students. Return the class column sorted in ascending alphabetical order.",
    schema: "Courses(student varchar, class varchar) PK(student, class)",
    sql: `SELECT class
FROM Courses
GROUP BY class
HAVING COUNT(*) >= 5
ORDER BY class ASC;`,
    explanation:
      "GROUP BY class collapses all enrollment rows for each class into one group, and HAVING COUNT(*) >= 5 filters those groups after counting (WHERE cannot filter aggregate results). Because every (student, class) pair is guaranteed unique, COUNT(*) equals the exact number of distinct students enrolled.",
    inputs: [
      {
        name: "Courses",
        sqlName: "Courses",
        columns: ["student", "class"],
        rows: [
          ["A", "Math"],
          ["B", "English"],
          ["C", "Math"],
          ["D", "Biology"],
          ["E", "Math"],
          ["F", "Computer"],
          ["G", "Math"],
          ["H", "Math"],
          ["I", "Math"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["class"],
      rows: [["Math"]],
    },
    ordered: true,
    ddl: `CREATE TABLE Courses (student VARCHAR(100), class VARCHAR(100), PRIMARY KEY (student, class));`,
  },
  {
    num: 22,
    title: "Node Classification",
    diff: "Core",
    topic: "Conditional Logic & NULL Handling",
    question:
      "The Tree table stores a valid rooted tree (connected, acyclic, with exactly one root), where id is the primary key and p_id is the node's parent id (NULL for the root). Classify each node as 'Root' if it has no parent, 'Inner' if it has both a parent and at least one child, or 'Leaf' if it has no children. Note that a single-node tree with p_id IS NULL must be labeled 'Root'. Return id and type in any order.",
    schema: "Tree(id int PK, p_id int)",
    sql: `SELECT
  id,
  CASE
    WHEN p_id IS NULL THEN 'Root'
    WHEN EXISTS (
      SELECT 1
      FROM Tree c
      WHERE c.p_id = Tree.id
    ) THEN 'Inner'
    ELSE 'Leaf'
  END AS type
FROM Tree;`,
    explanation:
      "CASE evaluates branches top to bottom, so checking p_id IS NULL first guarantees even a lone root node with no children is labeled 'Root'. Next, EXISTS checks whether any other row lists this node as its parent (p_id = Tree.id), cleanly avoiding the NULL trap that breaks naive NOT IN subqueries when p_id contains NULL. Any remaining node has a parent and zero children, so it is a 'Leaf'.",
    inputs: [
      {
        name: "Tree",
        sqlName: "Tree",
        columns: ["id", "p_id"],
        rows: [
          [1, null],
          [2, 1],
          [3, 1],
          [4, 2],
          [5, 2],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["id", "type"],
      rows: [
        [1, "Root"],
        [2, "Inner"],
        [3, "Leaf"],
        [4, "Leaf"],
        [5, "Leaf"],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Tree (id INT PRIMARY KEY, p_id INT);`,
  },
  {
    num: 23,
    title: "Average Experience by Project",
    diff: "Basic",
    topic: "Aggregation & Grouping",
    question:
      "You are given Project (composite PK on project_id, employee_id) and Employee (PK employee_id, with experience_years never NULL). Write a query that reports each project_id alongside average_years—the average years of experience of the employees assigned to that project, rounded to 2 decimal places. Order the results by project_id in ascending order.",
    schema:
      "Project(project_id int, employee_id int) PK(project_id, employee_id) | Employee(employee_id int PK, name varchar, experience_years int NOT NULL)",
    sql: `SELECT
  p.project_id,
  ROUND(AVG(e.experience_years), 2) AS average_years
FROM Project p
JOIN Employee e
  ON p.employee_id = e.employee_id
GROUP BY p.project_id
ORDER BY p.project_id ASC;`,
    explanation:
      "Joining Project to Employee attaches each assigned worker's experience_years to their project row. Grouping by project_id and applying AVG computes the mean experience per project, and ROUND(..., 2) formats it to two decimal places. Sorting by project_id ensures the output appears in ascending project order.",
    inputs: [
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
      {
        name: "Employee",
        sqlName: "Employee",
        columns: ["employee_id", "name", "experience_years"],
        rows: [
          [1, "Khaled", 3],
          [2, "Ali", 2],
          [3, "John", 1],
          [4, "Doe", 2],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["project_id", "average_years"],
      rows: [
        [1, "2.00"],
        [2, "2.50"],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Employee (employee_id INT PRIMARY KEY, name VARCHAR(100), experience_years INT NOT NULL);
CREATE TABLE Project (project_id INT, employee_id INT, PRIMARY KEY (project_id, employee_id), FOREIGN KEY (employee_id) REFERENCES Employee(employee_id));`,
  },
  {
    num: 24,
    title: "Salespersons Without RED Orders",
    diff: "Basic",
    topic: "Subqueries & Set Logic",
    question:
      "You have three tables: SalesPerson (PK sales_id), Company (PK com_id), and Orders (PK order_id, with foreign keys com_id and sales_id referencing Company and SalesPerson). Write a query to return the name of every salesperson who has never handled an order for the company named 'RED'. Include salespersons with zero orders overall. Return rows in any order.",
    schema:
      "SalesPerson(sales_id int PK, name varchar, salary int, commission_rate int) | Company(com_id int PK, name varchar) | Orders(order_id int PK, order_date date, com_id int FK, sales_id int FK, amount int)",
    sql: `SELECT s.name
FROM SalesPerson s
WHERE NOT EXISTS (
  SELECT 1
  FROM Orders o
  JOIN Company c
    ON o.com_id = c.com_id
  WHERE o.sales_id = s.sales_id
    AND c.name = 'RED'
);`,
    explanation:
      "For each salesperson, the correlated NOT EXISTS check looks for any order linked to the company named 'RED'. If such an order exists, that salesperson is excluded; anyone who sold only to other companies—or placed no orders at all—is kept. Using NOT EXISTS instead of NOT IN is safer because it never breaks if Orders.sales_id contains NULL values, and it still returns every salesperson if 'RED' is absent from Company.",
    inputs: [
      {
        name: "SalesPerson",
        sqlName: "SalesPerson",
        columns: ["sales_id", "name", "salary", "commission_rate"],
        rows: [
          [1, "John", 20000, 23],
          [2, "Amy", 13000, 21],
          [3, "Mark", 63000, 10],
          [4, "Pam", 20000, 12],
          [5, "Alex", 50000, 20],
        ],
      },
      {
        name: "Company",
        sqlName: "Company",
        columns: ["com_id", "name"],
        rows: [
          [1, "RED"],
          [2, "ORANGE"],
          [3, "YELLOW"],
          [4, "GREEN"],
        ],
      },
      {
        name: "Orders",
        sqlName: "Orders",
        columns: ["order_id", "order_date", "com_id", "sales_id", "amount"],
        rows: [
          [1, "2025-01-01", 3, 4, 80000],
          [2, "2025-01-02", 4, 5, 500],
          [3, "2025-01-03", 1, 1, 4000],
          [4, "2025-01-04", 1, 4, 34000],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["name"],
      rows: [["Amy"], ["Mark"], ["Alex"]],
    },
    ordered: false,
    ddl: `CREATE TABLE SalesPerson (sales_id INT PRIMARY KEY, name VARCHAR(100), salary INT, commission_rate INT);
CREATE TABLE Company (com_id INT PRIMARY KEY, name VARCHAR(100));
CREATE TABLE Orders (order_id INT PRIMARY KEY, order_date DATE, com_id INT, sales_id INT, amount INT, FOREIGN KEY (com_id) REFERENCES Company(com_id), FOREIGN KEY (sales_id) REFERENCES SalesPerson(sales_id));`,
  },
  {
    num: 25,
    title: "Top 3 Salaries per Department",
    diff: "Pro",
    topic: "Window Functions",
    question:
      "Using Employee (id PK, departmentId references Department.id) and Department (id PK, name), find all employees who earn one of the top three unique salaries in their department. If a department has fewer than three distinct salaries, return all of its employees. Output columns Department, Employee, and salary, ordered by Department ascending, salary descending, and Employee ascending.",
    schema:
      "Employee(id int PK, name varchar, salary int, departmentId int FK) | Department(id int PK, name varchar)",
    sql: `WITH ranked AS (
  SELECT
    d.name AS Department,
    e.name AS Employee,
    e.salary,
    DENSE_RANK() OVER (
      PARTITION BY e.departmentId
      ORDER BY e.salary DESC
    ) AS rnk
  FROM Employee e
  JOIN Department d
    ON e.departmentId = d.id
)
SELECT Department, Employee, salary
FROM ranked
WHERE rnk <= 3
ORDER BY Department ASC, salary DESC, Employee ASC;`,
    explanation:
      "DENSE_RANK() ranks distinct salary tiers within each department without leaving gaps after ties. In IT, Max gets rank 1 (90000), both Joe and Randy share rank 2 (85000), and Will gets rank 3 (70000)—whereas RANK() would skip Will to 4 and ROW_NUMBER() would drop a tied earner. Filtering WHERE rnk <= 3 keeps every employee in the top three unique salary levels.",
    inputs: [
      {
        name: "Employee",
        sqlName: "Employee",
        columns: ["id", "name", "salary", "departmentId"],
        rows: [
          [1, "Joe", 85000, 1],
          [2, "Henry", 80000, 2],
          [3, "Sam", 60000, 2],
          [4, "Max", 90000, 1],
          [5, "Janet", 69000, 1],
          [6, "Randy", 85000, 1],
          [7, "Will", 70000, 1],
        ],
      },
      {
        name: "Department",
        sqlName: "Department",
        columns: ["id", "name"],
        rows: [
          [1, "IT"],
          [2, "Sales"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["Department", "Employee", "salary"],
      rows: [
        ["IT", "Max", 90000],
        ["IT", "Joe", 85000],
        ["IT", "Randy", 85000],
        ["IT", "Will", 70000],
        ["Sales", "Henry", 80000],
        ["Sales", "Sam", 60000],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Department (id INT PRIMARY KEY, name VARCHAR(100));
CREATE TABLE Employee (id INT PRIMARY KEY, name VARCHAR(100), salary INT, departmentId INT, FOREIGN KEY (departmentId) REFERENCES Department(id));`,
  },
  {
    num: 26,
    title: "Product Selling Price Report",
    diff: "Basic",
    topic: "Aggregation & Grouping",
    question:
      "The Prices table tracks each product's price across non-overlapping date ranges [start_date, end_date] (inclusive), and UnitsSold records the number of units sold on each purchase_date. Write a query to compute the weighted average selling price (average_price) for each product_id, rounded to 2 decimal places. If a product has no recorded sales, return 0 for its average_price. Rows may be returned in any order.",
    schema:
      "Prices(product_id int, start_date date, end_date date, price int) | UnitsSold(product_id int, purchase_date date, units int)",
    sql: `SELECT
  p.product_id,
  COALESCE(
    ROUND(SUM(p.price * u.units) * 1.0 / NULLIF(SUM(u.units), 0), 2),
    0
  ) AS average_price
FROM Prices p
LEFT JOIN UnitsSold u
  ON p.product_id = u.product_id
 AND u.purchase_date BETWEEN p.start_date AND p.end_date
GROUP BY p.product_id;`,
    explanation:
      "Placing the date-range filter (BETWEEN start_date AND end_date) inside the LEFT JOIN's ON clause keeps products that have zero matching sales (a WHERE filter would accidentally drop them). Multiplying by 1.0 forces decimal division rather than integer truncation, NULLIF guards against dividing by zero if total units are 0, and COALESCE turns NULL into 0 for unsold products.",
    inputs: [
      {
        name: "Prices",
        sqlName: "Prices",
        columns: ["product_id", "start_date", "end_date", "price"],
        rows: [
          [1, "2019-02-17", "2019-02-28", 5],
          [1, "2019-03-01", "2019-03-22", 20],
          [2, "2019-02-01", "2019-02-20", 15],
          [2, "2019-02-21", "2019-03-31", 30],
        ],
      },
      {
        name: "UnitsSold",
        sqlName: "UnitsSold",
        columns: ["product_id", "purchase_date", "units"],
        rows: [
          [1, "2019-02-25", 100],
          [1, "2019-03-01", 15],
          [2, "2019-02-10", 200],
          [2, "2019-03-22", 30],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["product_id", "average_price"],
      rows: [
        [1, "6.96"],
        [2, "16.96"],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Prices (product_id INT, start_date DATE, end_date DATE, price INT);
CREATE TABLE UnitsSold (product_id INT, purchase_date DATE, units INT);`,
  },
  {
    num: 27,
    title: "High-Report Managers",
    diff: "Core",
    topic: "Aggregation & Grouping",
    question:
      "The Employee table stores each employee's id (primary key), name, department, and managerId (the id of their direct manager, or NULL if they have none). Write a query to return the name of every manager who has at least 5 direct reports. Results may be returned in any order.",
    schema:
      "Employee(id int PK, name varchar, department varchar, managerId int)",
    sql: `SELECT m.name
FROM Employee e
JOIN Employee m
  ON e.managerId = m.id
GROUP BY m.id, m.name
HAVING COUNT(*) >= 5;`,
    explanation:
      "This self-join pairs each subordinate row (e) with their manager's row (m) where e.managerId = m.id. Grouping by both m.id and m.name prevents merging two different managers who happen to share the same name and satisfies strict GROUP BY rules. HAVING COUNT(*) >= 5 keeps only managers with five or more direct reports.",
    inputs: [
      {
        name: "Employee",
        sqlName: "Employee",
        columns: ["id", "name", "department", "managerId"],
        rows: [
          [101, "Emily", "A", null],
          [102, "Jak", "A", 101],
          [103, "Olive", "A", 101],
          [104, "Emy", "A", 101],
          [105, "Liam", "A", 101],
          [106, "Lie", "B", 101],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["name"],
      rows: [["Emily"]],
    },
    ordered: false,
    ddl: `CREATE TABLE Employee (id INT PRIMARY KEY, name VARCHAR(100), department VARCHAR(50), managerId INT);`,
  },
  {
    num: 28,
    title: "Restaurant Payment Trends",
    diff: "Core",
    topic: "Window Functions",
    question:
      "A restaurant logs customer spending in the Customer table, where (customer_id, visited_on) is the primary key and at least one customer visits every single day. For each date that has a full 7-day history (the current day plus the 6 preceding days), compute the 7-day rolling total revenue (amount) and the 7-day moving average daily revenue (average_amount), rounded to 2 decimal places. Multiple customers visiting on the same day must be summed into that day's total first. Return visited_on, amount, and average_amount ordered by visited_on ascending.",
    schema:
      "Customer(customer_id int, name varchar, visited_on date, amount int) PK(customer_id, visited_on)",
    sql: `WITH daily AS (
  SELECT visited_on, SUM(amount) AS day_amount
  FROM Customer
  GROUP BY visited_on
),
windowed AS (
  SELECT
    visited_on,
    SUM(day_amount) OVER (
      ORDER BY visited_on
      ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
    ) AS amount,
    AVG(day_amount * 1.0) OVER (
      ORDER BY visited_on
      ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
    ) AS avg_amount,
    COUNT(*) OVER (
      ORDER BY visited_on
      ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
    ) AS day_count
  FROM daily
)
SELECT
  visited_on,
  amount,
  ROUND(avg_amount, 2) AS average_amount
FROM windowed
WHERE day_count = 7
ORDER BY visited_on ASC;`,
    explanation:
      "First, the daily CTE collapses multiple visits on the same date (such as Jhon and Jade on 2019-01-10) into a single daily total. Next, window functions with ROWS BETWEEN 6 PRECEDING AND CURRENT ROW compute the 7-day rolling sum, decimal-safe average, and day count cleanly without dialect-specific date math. Filtering WHERE day_count = 7 omits the first six incomplete days so reporting starts on 2019-01-07.",
    inputs: [
      {
        name: "Customer",
        sqlName: "Customer",
        columns: ["customer_id", "name", "visited_on", "amount"],
        rows: [
          [1, "Jhon", "2019-01-01", 100],
          [2, "Daniel", "2019-01-02", 110],
          [3, "Jade", "2019-01-03", 120],
          [4, "Khaled", "2019-01-04", 130],
          [5, "Winston", "2019-01-05", 110],
          [6, "Elvis", "2019-01-06", 140],
          [7, "Anna", "2019-01-07", 150],
          [8, "Maria", "2019-01-08", 80],
          [9, "Jaze", "2019-01-09", 110],
          [1, "Jhon", "2019-01-10", 130],
          [3, "Jade", "2019-01-10", 150],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["visited_on", "amount", "average_amount"],
      rows: [
        ["2019-01-07", 860, "122.86"],
        ["2019-01-08", 840, "120.00"],
        ["2019-01-09", 840, "120.00"],
        ["2019-01-10", 1000, "142.86"],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Customer (customer_id INT, name VARCHAR(100), visited_on DATE, amount INT, PRIMARY KEY (customer_id, visited_on));`,
  },
  {
    num: 29,
    title: "Instant Food Delivery",
    diff: "Basic",
    topic: "Aggregation & Grouping",
    question:
      "The Delivery table records food orders with delivery_id (primary key), customer_id, order_date, and customer_pref_delivery_date. An order is called immediate if customer_pref_delivery_date equals order_date; otherwise, it is scheduled. Write a query to return immediate_percentage, the percentage of all orders that are immediate, rounded to 2 decimal places.",
    schema:
      "Delivery(delivery_id int PK, customer_id int, order_date date, customer_pref_delivery_date date)",
    sql: `SELECT
  ROUND(
    100.0 * SUM(
      CASE
        WHEN order_date = customer_pref_delivery_date THEN 1
        ELSE 0
      END
    ) / NULLIF(COUNT(*), 0),
    2
  ) AS immediate_percentage
FROM Delivery;`,
    explanation:
      "CASE turns each immediate order into 1 and each scheduled order into 0, making SUM(...) a portable count that works across PostgreSQL, MySQL, and SQLite (unlike boolean-AVG shortcuts). Multiplying by 100.0 converts the ratio to a floating-point percentage before dividing by total rows, and NULLIF prevents a division-by-zero error if the table is empty.",
    inputs: [
      {
        name: "Delivery",
        sqlName: "Delivery",
        columns: [
          "delivery_id",
          "customer_id",
          "order_date",
          "customer_pref_delivery_date",
        ],
        rows: [
          [1, 1, "2019-08-01", "2019-08-02"],
          [2, 5, "2019-08-02", "2019-08-02"],
          [3, 1, "2019-08-11", "2019-08-11"],
          [4, 3, "2019-08-24", "2019-08-26"],
          [5, 4, "2019-08-21", "2019-08-22"],
          [6, 2, "2019-08-11", "2019-08-13"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["immediate_percentage"],
      rows: [["33.33"]],
    },
    ordered: false,
    ddl: `CREATE TABLE Delivery (delivery_id INT PRIMARY KEY, customer_id INT, order_date DATE, customer_pref_delivery_date DATE);`,
  },
  {
    num: 30,
    title: "Suggested Pages",
    diff: "Core",
    topic: "Joins & Relationships",
    question:
      "A social platform stores mutual friendships in Friendship (PK: user1_id, user2_id) and page likes in Likes (PK: user_id, page_id). Notice that user 1 may appear in either user1_id or user2_id. Write a query to suggest distinct pages (aliased as recommended_page) to user_id = 1 based on pages liked by their friends, excluding any page user 1 already likes. Order the result by recommended_page ascending.",
    schema:
      "Friendship(user1_id int, user2_id int) PK(user1_id, user2_id) | Likes(user_id int, page_id int) PK(user_id, page_id)",
    sql: `WITH friends AS (
  SELECT user2_id AS friend_id FROM Friendship WHERE user1_id = 1
  UNION
  SELECT user1_id AS friend_id FROM Friendship WHERE user2_id = 1
)
SELECT DISTINCT l.page_id AS recommended_page
FROM friends f
JOIN Likes l
  ON f.friend_id = l.user_id
WHERE NOT EXISTS (
  SELECT 1
  FROM Likes own
  WHERE own.user_id = 1
    AND own.page_id = l.page_id
)
ORDER BY recommended_page ASC;`,
    explanation:
      "Because friendships are bidirectional, the friends CTE unions both directions so pairs like (1, 2) and (6, 1) are both captured as friends of user 1. Joining friends to Likes gathers every page liked by those friends, and DISTINCT removes duplicates when multiple friends like the same page (such as page 77). NOT EXISTS safely removes pages user 1 already likes (page 88) without risking NULL issues.",
    inputs: [
      {
        name: "Friendship",
        sqlName: "Friendship",
        columns: ["user1_id", "user2_id"],
        rows: [
          [1, 2],
          [1, 3],
          [1, 4],
          [2, 3],
          [2, 4],
          [2, 5],
          [6, 1],
        ],
      },
      {
        name: "Likes",
        sqlName: "Likes",
        columns: ["user_id", "page_id"],
        rows: [
          [1, 88],
          [2, 23],
          [3, 24],
          [4, 56],
          [5, 11],
          [6, 33],
          [2, 77],
          [3, 77],
          [6, 88],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["recommended_page"],
      rows: [[23], [24], [33], [56], [77]],
    },
    ordered: true,
    ddl: `CREATE TABLE Friendship (user1_id INT, user2_id INT, PRIMARY KEY (user1_id, user2_id));
CREATE TABLE Likes (user_id INT, page_id INT, PRIMARY KEY (user_id, page_id));`,
  },
  {
    num: 31,
    title: "Find Missing Subtasks for Each Task",
    diff: "Pro",
    topic: "CTEs & Recursion",
    question:
      "Each row in Tasks (PK task_id) indicates how many numbered subtasks (1 through subtasks_count, where 2 <= subtasks_count <= 20) belong to that task. The Executed table stores unique (task_id, subtask_id) pairs for subtasks that have already run. Write a query to return the task_id and subtask_id of every subtask that has not been executed. Rows may be returned in any order.",
    schema:
      "Tasks(task_id int PK, subtasks_count int) | Executed(task_id int, subtask_id int) PK(task_id, subtask_id)",
    sql: `WITH RECURSIVE all_subtasks AS (
  SELECT task_id, subtasks_count AS subtask_id
  FROM Tasks
  WHERE subtasks_count >= 1
  UNION ALL
  SELECT task_id, subtask_id - 1
  FROM all_subtasks
  WHERE subtask_id > 1
)
SELECT a.task_id, a.subtask_id
FROM all_subtasks a
LEFT JOIN Executed e
  ON a.task_id = e.task_id
 AND a.subtask_id = e.subtask_id
WHERE e.task_id IS NULL
ORDER BY a.task_id ASC, a.subtask_id ASC;`,
    explanation:
      "The recursive CTE generates every valid (task_id, subtask_id) pair by starting at subtasks_count for each task and counting down to 1. A LEFT JOIN against Executed followed by WHERE e.task_id IS NULL performs an anti-join that keeps only unexecuted pairs—even for tasks with zero executed subtasks like task 2. Guarding the anchor with subtasks_count >= 1 keeps the recursion safe against empty tasks.",
    inputs: [
      {
        name: "Tasks",
        sqlName: "Tasks",
        columns: ["task_id", "subtasks_count"],
        rows: [
          [1, 3],
          [2, 2],
          [3, 4],
        ],
      },
      {
        name: "Executed",
        sqlName: "Executed",
        columns: ["task_id", "subtask_id"],
        rows: [
          [1, 2],
          [3, 1],
          [3, 2],
          [3, 3],
          [3, 4],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["task_id", "subtask_id"],
      rows: [
        [1, 1],
        [1, 3],
        [2, 1],
        [2, 2],
      ],
    },
    ordered: false,
    ddl: `CREATE TABLE Tasks (task_id INT PRIMARY KEY, subtasks_count INT);
CREATE TABLE Executed (task_id INT, subtask_id INT, PRIMARY KEY (task_id, subtask_id));`,
  },
  {
    num: 32,
    title: "Football Team Scores",
    diff: "Core",
    topic: "Aggregation & Grouping",
    question:
      "A football tournament stores clubs in Teams (PK team_id) and results in Matches (PK match_id, with host_team and guest_team referencing Teams.team_id). Teams earn 3 points for a win, 1 point for a draw, and 0 points for a loss. Write a query to report team_id, team_name, and total num_points for every team, including clubs that have played no matches (0 points). Order by num_points descending, then team_id ascending.",
    schema:
      "Teams(team_id int PK, team_name varchar) | Matches(match_id int PK, host_team int FK, guest_team int FK, host_goals int, guest_goals int)",
    sql: `WITH match_points AS (
  SELECT
    host_team AS team_id,
    CASE
      WHEN host_goals > guest_goals THEN 3
      WHEN host_goals = guest_goals THEN 1
      ELSE 0
    END AS points
  FROM Matches
  UNION ALL
  SELECT
    guest_team AS team_id,
    CASE
      WHEN guest_goals > host_goals THEN 3
      WHEN guest_goals = host_goals THEN 1
      ELSE 0
    END AS points
  FROM Matches
)
SELECT
  t.team_id,
  t.team_name,
  COALESCE(SUM(mp.points), 0) AS num_points
FROM Teams t
LEFT JOIN match_points mp
  ON t.team_id = mp.team_id
GROUP BY t.team_id, t.team_name
ORDER BY num_points DESC, t.team_id ASC;`,
    explanation:
      "Each match awards points to two clubs, so the match_points CTE emits one row for the host and one row for the guest using UNION ALL (not UNION, which would mistakenly discard duplicate identical point rows for the same team). Left-joining from Teams keeps clubs with zero matches (Chicago FC), and COALESCE turns their NULL sum into 0.",
    inputs: [
      {
        name: "Teams",
        sqlName: "Teams",
        columns: ["team_id", "team_name"],
        rows: [
          [10, "Yocode FC"],
          [20, "NewYork FC"],
          [30, "Atlanta FC"],
          [40, "Chicago FC"],
          [50, "Toronto FC"],
        ],
      },
      {
        name: "Matches",
        sqlName: "Matches",
        columns: [
          "match_id",
          "host_team",
          "guest_team",
          "host_goals",
          "guest_goals",
        ],
        rows: [
          [1, 10, 20, 3, 0],
          [2, 30, 10, 2, 2],
          [3, 10, 50, 5, 1],
          [4, 20, 30, 1, 0],
          [5, 50, 30, 1, 0],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["team_id", "team_name", "num_points"],
      rows: [
        [10, "Yocode FC", 7],
        [20, "NewYork FC", 3],
        [50, "Toronto FC", 3],
        [30, "Atlanta FC", 1],
        [40, "Chicago FC", 0],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Teams (team_id INT PRIMARY KEY, team_name VARCHAR(100));
CREATE TABLE Matches (match_id INT PRIMARY KEY, host_team INT, guest_team INT, host_goals INT, guest_goals INT, FOREIGN KEY (host_team) REFERENCES Teams(team_id), FOREIGN KEY (guest_team) REFERENCES Teams(team_id));`,
  },
  {
    num: 33,
    title: "Find Continuous Ranges in Logs",
    diff: "Core",
    topic: "Window Functions",
    question:
      "The Logs table contains unique integer log_id values (primary key). Write a query to identify every contiguous sequence of consecutive log_id values and output each range's start_id and end_id (a standalone number starts and ends at itself). Order the results by start_id ascending.",
    schema: "Logs(log_id int PK)",
    sql: `WITH grouped AS (
  SELECT
    log_id,
    log_id - ROW_NUMBER() OVER (ORDER BY log_id) AS grp
  FROM Logs
)
SELECT
  MIN(log_id) AS start_id,
  MAX(log_id) AS end_id
FROM grouped
GROUP BY grp
ORDER BY start_id ASC;`,
    explanation:
      "This is the classic gaps-and-islands pattern. As long as log_id increases by 1 at each step, ROW_NUMBER() also increases by 1, so their difference (grp) stays constant across the entire streak (1,2,3 -> grp 0; 7,8 -> grp 3; 10 -> grp 4). Grouping by grp and taking MIN and MAX immediately returns the start and end of each continuous range.",
    inputs: [
      {
        name: "Logs",
        sqlName: "Logs",
        columns: ["log_id"],
        rows: [[1], [2], [3], [7], [8], [10]],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["start_id", "end_id"],
      rows: [
        [1, 3],
        [7, 8],
        [10, 10],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Logs (log_id INT PRIMARY KEY);`,
  },
  {
    num: 34,
    title: "Top Ratings in Feb 2020",
    diff: "Core",
    topic: "Data Reshaping",
    question:
      "Given Movies (PK movie_id), Users (PK user_id), and MovieRating (movie_id, user_id, rating, created_at), return a single column named results containing two rows: (1) the name of the user who has rated the most distinct movies (ties broken alphabetically ascending), and (2) the title of the movie with the highest average rating during February 2020 (ties broken alphabetically ascending).",
    schema:
      "Movies(movie_id int PK, title varchar) | Users(user_id int PK, name varchar) | MovieRating(movie_id int, user_id int, rating int, created_at date)",
    sql: `WITH top_user AS (
  SELECT u.name AS results
  FROM MovieRating mr
  JOIN Users u
    ON mr.user_id = u.user_id
  GROUP BY u.user_id, u.name
  ORDER BY COUNT(DISTINCT mr.movie_id) DESC, u.name ASC
  LIMIT 1
),
top_movie AS (
  SELECT m.title AS results
  FROM MovieRating mr
  JOIN Movies m
    ON mr.movie_id = m.movie_id
  WHERE mr.created_at >= '2020-02-01'
    AND mr.created_at < '2020-03-01'
  GROUP BY m.movie_id, m.title
  ORDER BY AVG(mr.rating * 1.0) DESC, m.title ASC
  LIMIT 1
)
SELECT results FROM top_user
UNION ALL
SELECT results FROM top_movie;`,
    explanation:
      "Two separate CTEs solve each ranking independently: top_user picks the user with the highest distinct movie count (Daniel and Monica tie at 3, so Daniel wins alphabetically), and top_movie uses a half-open, index-friendly date range to cover all of leap-year February 2020 (Frozen 2 and Joker tie at 3.5, so Frozen 2 wins). Combining them via CTEs and UNION ALL avoids dialect errors with parenthesized LIMIT branches and keeps both rows even if a user name matched a movie title.",
    inputs: [
      {
        name: "Movies",
        sqlName: "Movies",
        columns: ["movie_id", "title"],
        rows: [
          [1, "Avengers"],
          [2, "Frozen 2"],
          [3, "Joker"],
        ],
      },
      {
        name: "Users",
        sqlName: "Users",
        columns: ["user_id", "name"],
        rows: [
          [1, "Daniel"],
          [2, "Monica"],
          [3, "Maria"],
          [4, "James"],
        ],
      },
      {
        name: "MovieRating",
        sqlName: "MovieRating",
        columns: ["movie_id", "user_id", "rating", "created_at"],
        rows: [
          [1, 1, 3, "2020-01-12"],
          [1, 2, 4, "2020-02-11"],
          [1, 3, 2, "2020-02-12"],
          [1, 4, 1, "2020-01-01"],
          [2, 1, 5, "2020-02-17"],
          [2, 2, 2, "2020-02-01"],
          [2, 3, 2, "2020-03-01"],
          [3, 1, 3, "2020-02-22"],
          [3, 2, 4, "2020-02-25"],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["results"],
      rows: [["Daniel"], ["Frozen 2"]],
    },
    ordered: false,
    ddl: `CREATE TABLE Movies (movie_id INT PRIMARY KEY, title VARCHAR(100));
CREATE TABLE Users (user_id INT PRIMARY KEY, name VARCHAR(100));
CREATE TABLE MovieRating (movie_id INT, user_id INT, rating INT, created_at DATE);`,
  },
  {
    num: 35,
    title: "Most Frequent Travellers",
    diff: "Basic",
    topic: "Joins & Relationships",
    question:
      "A ride-sharing app stores users in Users (PK id) and trips in Rides (PK id, user_id referencing Users.id). Write a query to calculate the total distance travelled (travelled_distance) for every user, returning 0 for users who have not taken any rides. Sort the output by travelled_distance descending, and break ties by name ascending.",
    schema:
      "Users(id int PK, name varchar) | Rides(id int PK, user_id int FK, distance int)",
    sql: `SELECT
  u.name,
  COALESCE(SUM(r.distance), 0) AS travelled_distance
FROM Users u
LEFT JOIN Rides r
  ON u.id = r.user_id
GROUP BY u.id, u.name
ORDER BY travelled_distance DESC, u.name ASC;`,
    explanation:
      "A LEFT JOIN preserves users without any matching rides (like Donald), while COALESCE turns their NULL distance total into 0. Grouping by u.id alongside u.name ensures two distinct riders who share the same name are never merged into one row. Finally, ORDER BY sorts highest mileage first and breaks ties alphabetically.",
    inputs: [
      {
        name: "Users",
        sqlName: "Users",
        columns: ["id", "name"],
        rows: [
          [1, "Alice"],
          [2, "Bob"],
          [3, "Alex"],
          [4, "Donald"],
          [7, "Lee"],
          [13, "Jonathan"],
          [19, "Elvis"],
        ],
      },
      {
        name: "Rides",
        sqlName: "Rides",
        columns: ["id", "user_id", "distance"],
        rows: [
          [1, 1, 120],
          [2, 2, 317],
          [3, 3, 222],
          [4, 7, 100],
          [5, 13, 312],
          [6, 19, 50],
          [7, 7, 120],
          [8, 19, 400],
          [9, 7, 230],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["name", "travelled_distance"],
      rows: [
        ["Elvis", 450],
        ["Lee", 450],
        ["Bob", 317],
        ["Jonathan", 312],
        ["Alex", 222],
        ["Alice", 120],
        ["Donald", 0],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Users (id INT PRIMARY KEY, name VARCHAR(100));
CREATE TABLE Rides (id INT PRIMARY KEY, user_id INT, distance INT, FOREIGN KEY (user_id) REFERENCES Users(id));`,
  },
  {
    num: 36,
    title: "Most Recent Three Orders for Each Customer",
    diff: "Core",
    topic: "Window Functions",
    question:
      "You are given Customers (PK customer_id) and Orders (PK order_id, customer_id referencing Customers.customer_id), where each customer places at most one order per day. Return the 3 most recent orders for each customer who has placed at least one order (if fewer than 3 exist, return all of them). Output customer_name, customer_id, order_id, and order_date, ordered by customer_name ascending, customer_id ascending, and order_date descending.",
    schema:
      "Customers(customer_id int PK, name varchar) | Orders(order_id int PK, order_date date, customer_id int FK, cost int)",
    sql: `WITH ranked_orders AS (
  SELECT
    c.name AS customer_name,
    c.customer_id,
    o.order_id,
    o.order_date,
    ROW_NUMBER() OVER (
      PARTITION BY c.customer_id
      ORDER BY o.order_date DESC
    ) AS rn
  FROM Customers c
  JOIN Orders o
    ON c.customer_id = o.customer_id
)
SELECT customer_name, customer_id, order_id, order_date
FROM ranked_orders
WHERE rn <= 3
ORDER BY customer_name ASC, customer_id ASC, order_date DESC;`,
    explanation:
      "An inner JOIN excludes customers with zero orders (such as Khaled). Inside the CTE, ROW_NUMBER() partitions rows by customer_id and orders each customer's orders from newest to oldest, assigning 1, 2, 3, and so on (guaranteed unambiguous because each customer has at most one order per day). Filtering WHERE rn <= 3 keeps up to the three latest orders per customer.",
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
        columns: ["order_id", "order_date", "customer_id", "cost"],
        rows: [
          [1, "2020-07-31", 1, 30],
          [2, "2020-07-30", 2, 40],
          [3, "2020-07-31", 3, 70],
          [4, "2020-07-29", 4, 100],
          [5, "2020-06-10", 1, 1010],
          [6, "2020-08-01", 2, 102],
          [7, "2020-08-01", 3, 111],
          [8, "2020-08-03", 1, 99],
          [9, "2020-08-07", 2, 32],
          [10, "2020-07-15", 1, 2],
        ],
      },
    ],
    output: {
      name: "Expected Output",
      columns: ["customer_name", "customer_id", "order_id", "order_date"],
      rows: [
        ["Annabelle", 3, 7, "2020-08-01"],
        ["Annabelle", 3, 3, "2020-07-31"],
        ["Jonathan", 2, 9, "2020-08-07"],
        ["Jonathan", 2, 6, "2020-08-01"],
        ["Jonathan", 2, 2, "2020-07-30"],
        ["Marwan", 4, 4, "2020-07-29"],
        ["Winston", 1, 8, "2020-08-03"],
        ["Winston", 1, 1, "2020-07-31"],
        ["Winston", 1, 10, "2020-07-15"],
      ],
    },
    ordered: true,
    ddl: `CREATE TABLE Customers (customer_id INT PRIMARY KEY, name VARCHAR(100));
CREATE TABLE Orders (order_id INT PRIMARY KEY, order_date DATE, customer_id INT, cost INT, FOREIGN KEY (customer_id) REFERENCES Customers(customer_id));`,
  },
];
