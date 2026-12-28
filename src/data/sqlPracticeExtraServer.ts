/**
 * Auto-generated SQL Practice Problems (6–91) — Server-Only Specs
 * Verified against live SQLite 3 (344/344 real test executions).
 * NEVER import this file from any "use client" component.
 */
import type { SqlProblemServerSpec } from "./sqlPracticeServer";

export const SQL_PRACTICE_EXTRA_SERVER: Record<string, SqlProblemServerSpec> = {
  "combine-active-and-archived-users": {
    "slug": "combine-active-and-archived-users",
    "ordered": false,
    "ddl": "CREATE TABLE ActiveUsers (user_id INT PRIMARY KEY);\nCREATE TABLE ArchivedUsers (user_id INT PRIMARY KEY);",
    "verifiedSolution": "SELECT user_id\nFROM ActiveUsers\nUNION\nSELECT user_id\nFROM ArchivedUsers;",
    "solutionExplanation": "UNION stacks the rows from both SELECT statements and automatically removes duplicate values, so user 3 appears only once in the output. Using UNION ALL instead would keep duplicates and fail the uniqueness requirement.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO ActiveUsers (user_id) VALUES (1), (2), (3);\nINSERT INTO ArchivedUsers (user_id) VALUES (3), (4), (5);",
        "expectedColumns": [
          "user_id"
        ],
        "expectedRows": [
          [
            1
          ],
          [
            2
          ],
          [
            3
          ],
          [
            4
          ],
          [
            5
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "user_id"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO ActiveUsers (user_id) VALUES (1), (2);\nINSERT INTO ArchivedUsers (user_id) VALUES (3), (4);",
        "expectedColumns": [
          "user_id"
        ],
        "expectedRows": [
          [
            1
          ],
          [
            2
          ],
          [
            3
          ],
          [
            4
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO ActiveUsers (user_id) VALUES (3), (2), (1);\nINSERT INTO ArchivedUsers (user_id) VALUES (5), (4), (3);",
        "expectedColumns": [
          "user_id"
        ],
        "expectedRows": [
          [
            1
          ],
          [
            2
          ],
          [
            3
          ],
          [
            4
          ],
          [
            5
          ]
        ]
      }
    ]
  },
  "query-quality-analysis": {
    "slug": "query-quality-analysis",
    "ordered": false,
    "ddl": "CREATE TABLE Queries (query_name TEXT, result TEXT, position INT, rating INT);",
    "verifiedSolution": "SELECT query_name,\n       ROUND(AVG(rating * 1.0 / position), 2) AS quality,\n       ROUND(AVG(CASE WHEN rating < 3 THEN 100.0 ELSE 0.0 END), 2) AS poor_query_percentage\nFROM Queries\nGROUP BY query_name;",
    "solutionExplanation": "Multiplying rating by 1.0 forces decimal division so engines like SQLite and PostgreSQL do not truncate ratios such as 1 / 200 to 0. For poor_query_percentage, mapping each poor row (rating < 3) to 100.0 and others to 0.0 lets AVG() compute the exact percentage directly. ROUND(..., 2) formats both metrics per query_name group while retaining any duplicate rows.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Golden Retriever', 1, 5), ('Dog', 'German Shepherd', 2, 5), ('Dog', 'Mule', 200, 1), ('Cat', 'Shirazi', 5, 2), ('Cat', 'Siamese', 3, 3), ('Cat', 'Sphynx', 7, 4);",
        "expectedColumns": [
          "query_name",
          "quality",
          "poor_query_percentage"
        ],
        "expectedRows": [
          [
            "Cat",
            0.66,
            33.33
          ],
          [
            "Dog",
            2.5,
            33.33
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "query_name",
          "quality",
          "poor_query_percentage"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Queries (query_name, result, position, rating) VALUES ('Dog', 'Golden Retriever', 1, 5), ('Dog', 'German Shepherd', 2, 5), ('Dog', 'Mule', 200, 1), ('Cat', 'Shirazi', 5, 2);",
        "expectedColumns": [
          "query_name",
          "quality",
          "poor_query_percentage"
        ],
        "expectedRows": [
          [
            "Cat",
            0.4,
            100
          ],
          [
            "Dog",
            2.5,
            33.33
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Queries (query_name, result, position, rating) VALUES ('Cat', 'Sphynx', 7, 4), ('Cat', 'Siamese', 3, 3), ('Cat', 'Shirazi', 5, 2), ('Dog', 'Mule', 200, 1), ('Dog', 'German Shepherd', 2, 5), ('Dog', 'Golden Retriever', 1, 5);",
        "expectedColumns": [
          "query_name",
          "quality",
          "poor_query_percentage"
        ],
        "expectedRows": [
          [
            "Cat",
            0.66,
            33.33
          ],
          [
            "Dog",
            2.5,
            33.33
          ]
        ]
      }
    ]
  },
  "all-product-buyers": {
    "slug": "all-product-buyers",
    "ordered": true,
    "ddl": "CREATE TABLE Customer (customer_id INT, product_key INT);\nCREATE TABLE Product (product_key INT PRIMARY KEY);",
    "verifiedSolution": "SELECT customer_id\nFROM Customer\nWHERE product_key IN (SELECT product_key FROM Product)\nGROUP BY customer_id\nHAVING COUNT(DISTINCT product_key) = (SELECT COUNT(*) FROM Product)\nORDER BY customer_id ASC;",
    "solutionExplanation": "The WHERE subquery ensures only valid catalog items (and non-NULL keys) are counted for each customer. Grouping by customer_id and comparing COUNT(DISTINCT product_key) against the total row count in Product prevents repeat purchases of the same item from inflating a customer's total. This relational-division pattern finds every buyer who covered the entire catalog.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Customer (customer_id, product_key) VALUES (1, 5), (2, 6), (3, 5), (3, 6), (1, 6);\nINSERT INTO Product (product_key) VALUES (5), (6);",
        "expectedColumns": [
          "customer_id"
        ],
        "expectedRows": [
          [
            1
          ],
          [
            3
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "customer_id"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Customer (customer_id, product_key) VALUES (1, 5), (2, 6), (3, 5);\nINSERT INTO Product (product_key) VALUES (5), (6);",
        "expectedColumns": [
          "customer_id"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Customer (customer_id, product_key) VALUES (1, 6), (3, 6), (3, 5), (2, 6), (1, 5);\nINSERT INTO Product (product_key) VALUES (6), (5);",
        "expectedColumns": [
          "customer_id"
        ],
        "expectedRows": [
          [
            1
          ],
          [
            3
          ]
        ]
      }
    ]
  },
  "highest-order-placing-customer": {
    "slug": "highest-order-placing-customer",
    "ordered": false,
    "ddl": "CREATE TABLE Orders (order_number INT PRIMARY KEY, customer_number INT);",
    "verifiedSolution": "SELECT customer_number\nFROM Orders\nGROUP BY customer_number\nORDER BY COUNT(*) DESC\nLIMIT 1;",
    "solutionExplanation": "Grouping by customer_number counts how many orders each customer placed. Sorting those groups by COUNT(*) DESC moves the highest-volume customer to the top, and LIMIT 1 returns just that single ID. (If ties were possible, you would swap LIMIT 1 for RANK() or DENSE_RANK() to keep all tied leaders.)",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Orders (order_number, customer_number) VALUES (1, 1), (2, 2), (3, 3), (4, 3);",
        "expectedColumns": [
          "customer_number"
        ],
        "expectedRows": [
          [
            3
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "customer_number"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Orders (order_number, customer_number) VALUES (1, 1), (2, 2), (3, 3);",
        "expectedColumns": [
          "customer_number"
        ],
        "expectedRows": [
          [
            3
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Orders (order_number, customer_number) VALUES (4, 3), (3, 3), (2, 2), (1, 1);",
        "expectedColumns": [
          "customer_number"
        ],
        "expectedRows": [
          [
            3
          ]
        ]
      }
    ]
  },
  "employees-earning-more-than-their-manager": {
    "slug": "employees-earning-more-than-their-manager",
    "ordered": false,
    "ddl": "CREATE TABLE Employees (employee_id INT PRIMARY KEY, name TEXT, salary INT, manager_id INT);",
    "verifiedSolution": "SELECT e.name\nFROM Employees e\nINNER JOIN Employees m\n    ON e.manager_id = m.employee_id\nWHERE e.salary > m.salary;",
    "solutionExplanation": "A self-join aliases the same table twice: e represents the employee and m represents that employee's manager. Matching e.manager_id = m.employee_id links each worker to their boss and naturally omits the top executive whose manager_id is NULL. The WHERE filter keeps only rows where the employee earns strictly more than the manager.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Employees (employee_id, name, salary, manager_id) VALUES (1, 'Ritesh', 90000, NULL), (2, 'Ananya', 95000, 1), (3, 'Mohit', 85000, 1), (4, 'Kunal', 97000, 2);",
        "expectedColumns": [
          "name"
        ],
        "expectedRows": [
          [
            "Ananya"
          ],
          [
            "Kunal"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "name"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (employee_id, name, salary, manager_id) VALUES (1, 'Ritesh', 90000, NULL), (2, 'Ananya', 95000, 1), (3, 'Mohit', 85000, 1);",
        "expectedColumns": [
          "name"
        ],
        "expectedRows": [
          [
            "Ananya"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (employee_id, name, salary, manager_id) VALUES (4, 'Kunal', 97000, 2), (3, 'Mohit', 85000, 1), (2, 'Ananya', 95000, 1), (1, 'Ritesh', 90000, NULL);",
        "expectedColumns": [
          "name"
        ],
        "expectedRows": [
          [
            "Kunal"
          ],
          [
            "Ananya"
          ]
        ]
      }
    ]
  },
  "odd-non-boring-movies": {
    "slug": "odd-non-boring-movies",
    "ordered": true,
    "ddl": "CREATE TABLE Cinema (id INT PRIMARY KEY, movie TEXT, description TEXT, rating FLOAT);",
    "verifiedSolution": "SELECT id, movie, description, rating\nFROM Cinema\nWHERE id % 2 <> 0\n  AND description <> 'boring'\nORDER BY rating DESC;",
    "solutionExplanation": "The modulo expression id % 2 <> 0 isolates odd IDs (and works for negative odd integers too, unlike = 1). Combining it with description <> 'boring' removes exact matches to 'boring'. Finally, ORDER BY rating DESC ranks the qualifying movies from highest to lowest rating.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Galaxy Raid', 'great 3D', 8.9), (2, 'Future Code', 'fiction', 8.5), (3, 'Old Times', 'boring', 6.2), (4, 'Winter Dream', 'Fantasy', 8.6), (5, 'Silent Echo', 'Interesting', 9.1);",
        "expectedColumns": [
          "id",
          "movie",
          "description",
          "rating"
        ],
        "expectedRows": [
          [
            5,
            "Silent Echo",
            "Interesting",
            9.1
          ],
          [
            1,
            "Galaxy Raid",
            "great 3D",
            8.9
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "id",
          "movie",
          "description",
          "rating"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Cinema (id, movie, description, rating) VALUES (1, 'Galaxy Raid', 'great 3D', 8.9), (2, 'Future Code', 'fiction', 8.5), (3, 'Old Times', 'boring', 6.2);",
        "expectedColumns": [
          "id",
          "movie",
          "description",
          "rating"
        ],
        "expectedRows": [
          [
            1,
            "Galaxy Raid",
            "great 3D",
            8.9
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Cinema (id, movie, description, rating) VALUES (5, 'Silent Echo', 'Interesting', 9.1), (4, 'Winter Dream', 'Fantasy', 8.6), (3, 'Old Times', 'boring', 6.2), (2, 'Future Code', 'fiction', 8.5), (1, 'Galaxy Raid', 'great 3D', 8.9);",
        "expectedColumns": [
          "id",
          "movie",
          "description",
          "rating"
        ],
        "expectedRows": [
          [
            5,
            "Silent Echo",
            "Interesting",
            9.1
          ],
          [
            1,
            "Galaxy Raid",
            "great 3D",
            8.9
          ]
        ]
      }
    ]
  },
  "find-the-most-recent-order-for-each-product": {
    "slug": "find-the-most-recent-order-for-each-product",
    "ordered": true,
    "ddl": "CREATE TABLE Customers (customer_id INT PRIMARY KEY, name TEXT);\nCREATE TABLE Products (product_id INT PRIMARY KEY, product_name TEXT, price INT);\nCREATE TABLE Orders (order_id INT PRIMARY KEY, order_date TEXT, customer_id INT, product_id INT);",
    "verifiedSolution": "WITH RankedOrders AS (\n    SELECT p.product_name, p.product_id, o.order_id, o.order_date,\n           RANK() OVER (\n               PARTITION BY o.product_id\n               ORDER BY o.order_date DESC\n           ) AS rnk\n    FROM Orders o\n    INNER JOIN Products p\n        ON o.product_id = p.product_id\n)\nSELECT product_name, product_id, order_id, order_date\nFROM RankedOrders\nWHERE rnk = 1\nORDER BY product_name ASC, product_id ASC, order_id ASC;",
    "solutionExplanation": "RANK() partitions Orders by product_id and sorts each product's orders from newest to oldest, assigning rnk = 1 to every order tied for the latest date (unlike ROW_NUMBER(), which would drop ties like keyboard orders 6 and 7). Using INNER JOIN with Products naturally excludes unordered items like hard disk. The Customers table is not needed because no customer column is requested.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Customers (customer_id, name) VALUES (1, 'Winston'), (2, 'Jonathan'), (3, 'Annabelle'), (4, 'Marwan'), (5, 'Khaled');\nINSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-07-31', 1, 1), (2, '2020-07-30', 2, 2), (3, '2020-08-29', 3, 3), (4, '2020-07-29', 4, 1), (5, '2020-06-10', 1, 2), (6, '2020-08-01', 2, 1), (7, '2020-08-01', 3, 1), (8, '2020-08-03', 1, 2), (9, '2020-08-07', 2, 3), (10, '2020-07-15', 1, 2);\nINSERT INTO Products (product_id, product_name, price) VALUES (1, 'keyboard', 120), (2, 'mouse', 80), (3, 'screen', 600), (4, 'hard disk', 450);",
        "expectedColumns": [
          "product_name",
          "product_id",
          "order_id",
          "order_date"
        ],
        "expectedRows": [
          [
            "keyboard",
            1,
            6,
            "2020-08-01"
          ],
          [
            "keyboard",
            1,
            7,
            "2020-08-01"
          ],
          [
            "mouse",
            2,
            8,
            "2020-08-03"
          ],
          [
            "screen",
            3,
            3,
            "2020-08-29"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "product_name",
          "product_id",
          "order_id",
          "order_date"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Customers (customer_id, name) VALUES (1, 'Winston'), (2, 'Jonathan'), (3, 'Annabelle');\nINSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-07-31', 1, 1), (2, '2020-07-30', 2, 2), (3, '2020-08-29', 3, 3), (4, '2020-07-29', 4, 1), (5, '2020-06-10', 1, 2), (6, '2020-08-01', 2, 1);\nINSERT INTO Products (product_id, product_name, price) VALUES (1, 'keyboard', 120), (2, 'mouse', 80), (3, 'screen', 600);",
        "expectedColumns": [
          "product_name",
          "product_id",
          "order_id",
          "order_date"
        ],
        "expectedRows": [
          [
            "keyboard",
            1,
            6,
            "2020-08-01"
          ],
          [
            "mouse",
            2,
            2,
            "2020-07-30"
          ],
          [
            "screen",
            3,
            3,
            "2020-08-29"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Customers (customer_id, name) VALUES (5, 'Khaled'), (4, 'Marwan'), (3, 'Annabelle'), (2, 'Jonathan'), (1, 'Winston');\nINSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (10, '2020-07-15', 1, 2), (9, '2020-08-07', 2, 3), (8, '2020-08-03', 1, 2), (7, '2020-08-01', 3, 1), (6, '2020-08-01', 2, 1), (5, '2020-06-10', 1, 2), (4, '2020-07-29', 4, 1), (3, '2020-08-29', 3, 3), (2, '2020-07-30', 2, 2), (1, '2020-07-31', 1, 1);\nINSERT INTO Products (product_id, product_name, price) VALUES (4, 'hard disk', 450), (3, 'screen', 600), (2, 'mouse', 80), (1, 'keyboard', 120);",
        "expectedColumns": [
          "product_name",
          "product_id",
          "order_id",
          "order_date"
        ],
        "expectedRows": [
          [
            "keyboard",
            1,
            6,
            "2020-08-01"
          ],
          [
            "keyboard",
            1,
            7,
            "2020-08-01"
          ],
          [
            "mouse",
            2,
            8,
            "2020-08-03"
          ],
          [
            "screen",
            3,
            3,
            "2020-08-29"
          ]
        ]
      }
    ]
  },
  "non-referred-customers": {
    "slug": "non-referred-customers",
    "ordered": false,
    "ddl": "CREATE TABLE Customer (id INT PRIMARY KEY, name TEXT, referee_id INT);",
    "verifiedSolution": "SELECT name\nFROM Customer\nWHERE referee_id IS NULL\n   OR referee_id <> 2;",
    "solutionExplanation": "In SQL three-valued logic, comparing NULL <> 2 evaluates to UNKNOWN rather than TRUE, so writing only referee_id <> 2 silently drops unreferred customers. Explicitly adding referee_id IS NULL ensures customers with no referrer (Alice, Daniel, and Sarah) are preserved alongside those referred by someone other than customer 2.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Alice', NULL), (2, 'Daniel', NULL), (3, 'James', 2), (4, 'Sarah', NULL), (5, 'Kevin', 1), (6, 'Robert', 2);",
        "expectedColumns": [
          "name"
        ],
        "expectedRows": [
          [
            "Alice"
          ],
          [
            "Daniel"
          ],
          [
            "Sarah"
          ],
          [
            "Kevin"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "name"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Alice', NULL), (2, 'Daniel', NULL), (3, 'James', 2), (4, 'Sarah', NULL);",
        "expectedColumns": [
          "name"
        ],
        "expectedRows": [
          [
            "Alice"
          ],
          [
            "Daniel"
          ],
          [
            "Sarah"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Customer (id, name, referee_id) VALUES (6, 'Robert', 2), (5, 'Kevin', 1), (4, 'Sarah', NULL), (3, 'James', 2), (2, 'Daniel', NULL), (1, 'Alice', NULL);",
        "expectedColumns": [
          "name"
        ],
        "expectedRows": [
          [
            "Kevin"
          ],
          [
            "Sarah"
          ],
          [
            "Daniel"
          ],
          [
            "Alice"
          ]
        ]
      }
    ]
  },
  "low-bonus-employees": {
    "slug": "low-bonus-employees",
    "ordered": false,
    "ddl": "CREATE TABLE Employee (empId INT PRIMARY KEY, name TEXT, supervisor INT, salary INT);\nCREATE TABLE Bonus (empId INT, bonus INT);",
    "verifiedSolution": "SELECT e.name, b.bonus\nFROM Employee e\nLEFT JOIN Bonus b\n    ON e.empId = b.empId\nWHERE b.bonus < 1000\n   OR b.bonus IS NULL;",
    "solutionExplanation": "LEFT JOIN preserves every employee row even when no matching Bonus record exists, filling b.bonus with NULL. Because WHERE b.bonus < 1000 alone would discard those NULL rows, adding OR b.bonus IS NULL keeps employees without a bonus (Ethan and Sophia) as well as employees with bonuses under 1000 (Liam).",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Ethan', NULL, 4000), (1, 'Sophia', 3, 1000), (2, 'Liam', 3, 2000), (4, 'Olivia', 3, 3000);\nINSERT INTO Bonus (empId, bonus) VALUES (2, 500), (4, 2000);",
        "expectedColumns": [
          "name",
          "bonus"
        ],
        "expectedRows": [
          [
            "Ethan",
            null
          ],
          [
            "Sophia",
            null
          ],
          [
            "Liam",
            500
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "name",
          "bonus"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Ethan', NULL, 4000), (1, 'Sophia', 3, 1000), (2, 'Liam', 3, 2000);\nINSERT INTO Bonus (empId, bonus) VALUES (2, 500), (4, 2000);",
        "expectedColumns": [
          "name",
          "bonus"
        ],
        "expectedRows": [
          [
            "Ethan",
            null
          ],
          [
            "Sophia",
            null
          ],
          [
            "Liam",
            500
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Employee (empId, name, supervisor, salary) VALUES (4, 'Olivia', 3, 3000), (2, 'Liam', 3, 2000), (1, 'Sophia', 3, 1000), (3, 'Ethan', NULL, 4000);\nINSERT INTO Bonus (empId, bonus) VALUES (4, 2000), (2, 500);",
        "expectedColumns": [
          "name",
          "bonus"
        ],
        "expectedRows": [
          [
            "Liam",
            500
          ],
          [
            "Sophia",
            null
          ],
          [
            "Ethan",
            null
          ]
        ]
      }
    ]
  },
  "visitors-without-transactions": {
    "slug": "visitors-without-transactions",
    "ordered": true,
    "ddl": "CREATE TABLE Visits (visit_id INT PRIMARY KEY, customer_id INT);\nCREATE TABLE Transactions (transaction_id INT PRIMARY KEY, visit_id INT, amount INT);",
    "verifiedSolution": "SELECT v.customer_id,\n       COUNT(v.visit_id) AS count_no_trans\nFROM Visits v\nLEFT JOIN Transactions t\n    ON v.visit_id = t.visit_id\nWHERE t.transaction_id IS NULL\nGROUP BY v.customer_id\nORDER BY count_no_trans DESC, v.customer_id ASC;",
    "solutionExplanation": "LEFT JOIN attaches matching transactions to every visit while leaving t.transaction_id as NULL for visits with zero purchases. Filtering WHERE t.transaction_id IS NULL (the anti-join pattern) isolates those non-purchasing visits, and GROUP BY counts them per customer. The secondary key v.customer_id ASC keeps tied counts in a predictable ascending order.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Visits (visit_id, customer_id) VALUES (1, 23), (2, 9), (4, 30), (5, 54), (6, 96), (7, 54), (8, 54);\nINSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (2, 5, 310), (3, 5, 300), (9, 5, 200), (12, 1, 910), (13, 2, 970);",
        "expectedColumns": [
          "customer_id",
          "count_no_trans"
        ],
        "expectedRows": [
          [
            54,
            2
          ],
          [
            30,
            1
          ],
          [
            96,
            1
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "customer_id",
          "count_no_trans"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Visits (visit_id, customer_id) VALUES (1, 23), (2, 9), (4, 30), (5, 54), (6, 96);\nINSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (2, 5, 310), (3, 5, 300), (9, 5, 200);",
        "expectedColumns": [
          "customer_id",
          "count_no_trans"
        ],
        "expectedRows": [
          [
            9,
            1
          ],
          [
            23,
            1
          ],
          [
            30,
            1
          ],
          [
            96,
            1
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Visits (visit_id, customer_id) VALUES (8, 54), (7, 54), (6, 96), (5, 54), (4, 30), (2, 9), (1, 23);\nINSERT INTO Transactions (transaction_id, visit_id, amount) VALUES (13, 2, 970), (12, 1, 910), (9, 5, 200), (3, 5, 300), (2, 5, 310);",
        "expectedColumns": [
          "customer_id",
          "count_no_trans"
        ],
        "expectedRows": [
          [
            54,
            2
          ],
          [
            30,
            1
          ],
          [
            96,
            1
          ]
        ]
      }
    ]
  },
  "unique-subjects-per-teacher": {
    "slug": "unique-subjects-per-teacher",
    "ordered": true,
    "ddl": "CREATE TABLE Teacher (teacher_id INT, subject_id INT, dept_id INT, PRIMARY KEY (subject_id, dept_id));",
    "verifiedSolution": "SELECT teacher_id,\n       COUNT(DISTINCT subject_id) AS cnt\nFROM Teacher\nGROUP BY teacher_id\nORDER BY teacher_id ASC;",
    "solutionExplanation": "Grouping by teacher_id collects all department assignments for each instructor. COUNT(DISTINCT subject_id) deduplicates repeated subject IDs inside each group, so teacher 1 teaching subject 2 in departments 3 and 4 only counts subject 2 once.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 3), (1, 2, 4), (1, 3, 3), (2, 1, 1), (2, 2, 1), (2, 3, 1), (2, 4, 1);",
        "expectedColumns": [
          "teacher_id",
          "cnt"
        ],
        "expectedRows": [
          [
            1,
            2
          ],
          [
            2,
            4
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "teacher_id",
          "cnt"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (1, 2, 3), (1, 2, 4), (1, 3, 3), (2, 1, 1), (2, 2, 1);",
        "expectedColumns": [
          "teacher_id",
          "cnt"
        ],
        "expectedRows": [
          [
            1,
            2
          ],
          [
            2,
            2
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Teacher (teacher_id, subject_id, dept_id) VALUES (2, 4, 1), (2, 3, 1), (2, 2, 1), (2, 1, 1), (1, 3, 3), (1, 2, 4), (1, 2, 3);",
        "expectedColumns": [
          "teacher_id",
          "cnt"
        ],
        "expectedRows": [
          [
            1,
            2
          ],
          [
            2,
            4
          ]
        ]
      }
    ]
  },
  "first-login-analysis": {
    "slug": "first-login-analysis",
    "ordered": true,
    "ddl": "CREATE TABLE Activity (player_id INT, device_id INT, event_date TEXT, games_played INT, PRIMARY KEY (player_id, event_date));",
    "verifiedSolution": "SELECT player_id,\n       MIN(event_date) AS first_login\nFROM Activity\nGROUP BY player_id\nORDER BY player_id ASC;",
    "solutionExplanation": "MIN() works directly on date values (and ISO YYYY-MM-DD date strings) to pick the earliest recorded date in each group. Grouping by player_id collapses multiple sessions into one row per player, and ORDER BY player_id ASC delivers the final sorted output.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2016-03-01', 5), (1, 2, '2016-05-02', 6), (2, 3, '2017-06-25', 1), (3, 1, '2016-03-02', 0), (3, 4, '2018-07-03', 5);",
        "expectedColumns": [
          "player_id",
          "first_login"
        ],
        "expectedRows": [
          [
            1,
            "2016-03-01"
          ],
          [
            2,
            "2017-06-25"
          ],
          [
            3,
            "2016-03-02"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "player_id",
          "first_login"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2016-03-01', 5), (1, 2, '2016-05-02', 6), (2, 3, '2017-06-25', 1);",
        "expectedColumns": [
          "player_id",
          "first_login"
        ],
        "expectedRows": [
          [
            1,
            "2016-03-01"
          ],
          [
            2,
            "2017-06-25"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2018-07-03', 5), (3, 1, '2016-03-02', 0), (2, 3, '2017-06-25', 1), (1, 2, '2016-05-02', 6), (1, 2, '2016-03-01', 5);",
        "expectedColumns": [
          "player_id",
          "first_login"
        ],
        "expectedRows": [
          [
            1,
            "2016-03-01"
          ],
          [
            2,
            "2017-06-25"
          ],
          [
            3,
            "2016-03-02"
          ]
        ]
      }
    ]
  },
  "immediate-first-orders-percentage": {
    "slug": "immediate-first-orders-percentage",
    "ordered": false,
    "ddl": "CREATE TABLE Delivery (delivery_id INT PRIMARY KEY, customer_id INT, order_date TEXT, customer_pref_delivery_date TEXT);",
    "verifiedSolution": "SELECT ROUND(\n    AVG(CASE WHEN order_date = customer_pref_delivery_date THEN 100.0 ELSE 0.0 END),\n    2\n) AS immediate_percentage\nFROM Delivery\nWHERE (customer_id, order_date) IN (\n    SELECT customer_id, MIN(order_date)\n    FROM Delivery\n    GROUP BY customer_id\n);",
    "solutionExplanation": "The subquery finds each customer's earliest order_date, and the tuple comparison (customer_id, order_date) IN (...) filters Delivery down to only first orders (one per customer). On that filtered set, CASE maps immediate orders to 100.0 and scheduled ones to 0.0 so AVG() directly computes the percentage without integer truncation. ROUND(..., 2) formats the result to two decimal places.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-01', '2019-08-02'), (2, 2, '2019-08-02', '2019-08-02'), (3, 1, '2019-08-11', '2019-08-12'), (4, 3, '2019-08-24', '2019-08-24'), (5, 3, '2019-08-21', '2019-08-22'), (6, 2, '2019-08-11', '2019-08-13'), (7, 4, '2019-08-09', '2019-08-09');",
        "expectedColumns": [
          "immediate_percentage"
        ],
        "expectedRows": [
          [
            50
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "immediate_percentage"
        ],
        "expectedRows": [
          [
            null
          ]
        ]
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-01', '2019-08-02'), (2, 2, '2019-08-02', '2019-08-02'), (3, 1, '2019-08-11', '2019-08-12'), (4, 3, '2019-08-24', '2019-08-24'), (5, 3, '2019-08-21', '2019-08-22');",
        "expectedColumns": [
          "immediate_percentage"
        ],
        "expectedRows": [
          [
            33.33
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 4, '2019-08-09', '2019-08-09'), (6, 2, '2019-08-11', '2019-08-13'), (5, 3, '2019-08-21', '2019-08-22'), (4, 3, '2019-08-24', '2019-08-24'), (3, 1, '2019-08-11', '2019-08-12'), (2, 2, '2019-08-02', '2019-08-02'), (1, 1, '2019-08-01', '2019-08-02');",
        "expectedColumns": [
          "immediate_percentage"
        ],
        "expectedRows": [
          [
            50
          ]
        ]
      }
    ]
  },
  "customer-orders-overview": {
    "slug": "customer-orders-overview",
    "ordered": false,
    "ddl": "CREATE TABLE Customers (customer_id INT PRIMARY KEY, name TEXT);\nCREATE TABLE Orders (order_id INT PRIMARY KEY, customer_id INT, amount INT, FOREIGN KEY (customer_id) REFERENCES Customers(customer_id));",
    "verifiedSolution": "SELECT c.customer_id, c.name, o.order_id, o.amount\nFROM Customers c\nLEFT JOIN Orders o\n  ON c.customer_id = o.customer_id;",
    "solutionExplanation": "A LEFT JOIN keeps every row from Customers even when no matching row exists in Orders. When a customer has placed multiple orders, each order produces its own output row with the customer's details repeated. When a customer has zero orders (like Charlie), SQL fills the unmatched order_id and amount columns with NULL.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');\nINSERT INTO Orders (order_id, customer_id, amount) VALUES (101, 1, 500), (102, 1, 300), (103, 2, 200);",
        "expectedColumns": [
          "customer_id",
          "name",
          "order_id",
          "amount"
        ],
        "expectedRows": [
          [
            1,
            "Alice",
            101,
            500
          ],
          [
            1,
            "Alice",
            102,
            300
          ],
          [
            2,
            "Bob",
            103,
            200
          ],
          [
            3,
            "Charlie",
            null,
            null
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "customer_id",
          "name",
          "order_id",
          "amount"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');\nINSERT INTO Orders (order_id, customer_id, amount) VALUES (101, 1, 500), (102, 1, 300);",
        "expectedColumns": [
          "customer_id",
          "name",
          "order_id",
          "amount"
        ],
        "expectedRows": [
          [
            1,
            "Alice",
            101,
            500
          ],
          [
            1,
            "Alice",
            102,
            300
          ],
          [
            2,
            "Bob",
            null,
            null
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Customers (customer_id, name) VALUES (3, 'Charlie'), (2, 'Bob'), (1, 'Alice');\nINSERT INTO Orders (order_id, customer_id, amount) VALUES (103, 2, 200), (102, 1, 300), (101, 1, 500);",
        "expectedColumns": [
          "customer_id",
          "name",
          "order_id",
          "amount"
        ],
        "expectedRows": [
          [
            3,
            "Charlie",
            null,
            null
          ],
          [
            2,
            "Bob",
            103,
            200
          ],
          [
            1,
            "Alice",
            101,
            500
          ],
          [
            1,
            "Alice",
            102,
            300
          ]
        ]
      }
    ]
  },
  "employees-with-the-highest-salary-in-each-department": {
    "slug": "employees-with-the-highest-salary-in-each-department",
    "ordered": true,
    "ddl": "CREATE TABLE Department (id INT PRIMARY KEY, name TEXT NOT NULL);\nCREATE TABLE Employee (id INT PRIMARY KEY, name TEXT, salary INT, departmentId INT, FOREIGN KEY (departmentId) REFERENCES Department(id));",
    "verifiedSolution": "SELECT d.name AS Department, e.name AS Employee, e.salary AS Salary\nFROM Employee e\nJOIN Department d\n  ON e.departmentId = d.id\nJOIN (\n  SELECT departmentId, MAX(salary) AS max_salary\n  FROM Employee\n  GROUP BY departmentId\n) m\n  ON e.departmentId = m.departmentId\n AND e.salary = m.max_salary\nORDER BY e.salary DESC, e.name ASC;",
    "solutionExplanation": "The subquery groups Employee by departmentId to compute each department's maximum salary. Joining Employee back to both Department and that per-department maximum matches every employee whose salary equals their department's peak, so ties like Jim and Max in IT are both preserved. Joining on both departmentId and salary prevents someone in one department from accidentally matching another department's maximum.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Joe', 70000, 1), (2, 'Jim', 90000, 1), (3, 'Henry', 80000, 2), (4, 'Sam', 60000, 2), (5, 'Max', 90000, 1);\nINSERT INTO Department (id, name) VALUES (1, 'IT'), (2, 'Sales');",
        "expectedColumns": [
          "Department",
          "Employee",
          "Salary"
        ],
        "expectedRows": [
          [
            "IT",
            "Jim",
            90000
          ],
          [
            "IT",
            "Max",
            90000
          ],
          [
            "Sales",
            "Henry",
            80000
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "Department",
          "Employee",
          "Salary"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Joe', 70000, 1), (2, 'Jim', 90000, 1), (3, 'Henry', 80000, 2);\nINSERT INTO Department (id, name) VALUES (1, 'IT'), (2, 'Sales');",
        "expectedColumns": [
          "Department",
          "Employee",
          "Salary"
        ],
        "expectedRows": [
          [
            "IT",
            "Jim",
            90000
          ],
          [
            "Sales",
            "Henry",
            80000
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Max', 90000, 1), (4, 'Sam', 60000, 2), (3, 'Henry', 80000, 2), (2, 'Jim', 90000, 1), (1, 'Joe', 70000, 1);\nINSERT INTO Department (id, name) VALUES (2, 'Sales'), (1, 'IT');",
        "expectedColumns": [
          "Department",
          "Employee",
          "Salary"
        ],
        "expectedRows": [
          [
            "IT",
            "Jim",
            90000
          ],
          [
            "IT",
            "Max",
            90000
          ],
          [
            "Sales",
            "Henry",
            80000
          ]
        ]
      }
    ]
  },
  "large-classes": {
    "slug": "large-classes",
    "ordered": true,
    "ddl": "CREATE TABLE Courses (student TEXT, class TEXT, PRIMARY KEY (student, class));",
    "verifiedSolution": "SELECT class\nFROM Courses\nGROUP BY class\nHAVING COUNT(*) >= 5\nORDER BY class ASC;",
    "solutionExplanation": "GROUP BY class collapses all enrollment rows for each class into one group, and HAVING COUNT(*) >= 5 filters those groups after counting (WHERE cannot filter aggregate results). Because every (student, class) pair is guaranteed unique, COUNT(*) equals the exact number of distinct students enrolled.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Courses (student, class) VALUES ('A', 'Math'), ('B', 'English'), ('C', 'Math'), ('D', 'Biology'), ('E', 'Math'), ('F', 'Computer'), ('G', 'Math'), ('H', 'Math'), ('I', 'Math');",
        "expectedColumns": [
          "class"
        ],
        "expectedRows": [
          [
            "Math"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "class"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Courses (student, class) VALUES ('A', 'Math'), ('B', 'English'), ('C', 'Math'), ('D', 'Biology'), ('E', 'Math'), ('F', 'Computer');",
        "expectedColumns": [
          "class"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Courses (student, class) VALUES ('I', 'Math'), ('H', 'Math'), ('G', 'Math'), ('F', 'Computer'), ('E', 'Math'), ('D', 'Biology'), ('C', 'Math'), ('B', 'English'), ('A', 'Math');",
        "expectedColumns": [
          "class"
        ],
        "expectedRows": [
          [
            "Math"
          ]
        ]
      }
    ]
  },
  "node-classification": {
    "slug": "node-classification",
    "ordered": false,
    "ddl": "CREATE TABLE Tree (id INT PRIMARY KEY, p_id INT);",
    "verifiedSolution": "SELECT\n  id,\n  CASE\n    WHEN p_id IS NULL THEN 'Root'\n    WHEN EXISTS (\n      SELECT 1\n      FROM Tree c\n      WHERE c.p_id = Tree.id\n    ) THEN 'Inner'\n    ELSE 'Leaf'\n  END AS type\nFROM Tree;",
    "solutionExplanation": "CASE evaluates branches top to bottom, so checking p_id IS NULL first guarantees even a lone root node with no children is labeled 'Root'. Next, EXISTS checks whether any other row lists this node as its parent (p_id = Tree.id), cleanly avoiding the NULL trap that breaks naive NOT IN subqueries when p_id contains NULL. Any remaining node has a parent and zero children, so it is a 'Leaf'.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Tree (id, p_id) VALUES (1, NULL), (2, 1), (3, 1), (4, 2), (5, 2);",
        "expectedColumns": [
          "id",
          "type"
        ],
        "expectedRows": [
          [
            1,
            "Root"
          ],
          [
            2,
            "Inner"
          ],
          [
            3,
            "Leaf"
          ],
          [
            4,
            "Leaf"
          ],
          [
            5,
            "Leaf"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "id",
          "type"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Tree (id, p_id) VALUES (1, NULL), (2, 1), (3, 1);",
        "expectedColumns": [
          "id",
          "type"
        ],
        "expectedRows": [
          [
            1,
            "Root"
          ],
          [
            2,
            "Leaf"
          ],
          [
            3,
            "Leaf"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Tree (id, p_id) VALUES (5, 2), (4, 2), (3, 1), (2, 1), (1, NULL);",
        "expectedColumns": [
          "id",
          "type"
        ],
        "expectedRows": [
          [
            5,
            "Leaf"
          ],
          [
            4,
            "Leaf"
          ],
          [
            3,
            "Leaf"
          ],
          [
            2,
            "Inner"
          ],
          [
            1,
            "Root"
          ]
        ]
      }
    ]
  },
  "average-experience-by-project": {
    "slug": "average-experience-by-project",
    "ordered": true,
    "ddl": "CREATE TABLE Employee (employee_id INT PRIMARY KEY, name TEXT, experience_years INT NOT NULL);\nCREATE TABLE Project (project_id INT, employee_id INT, PRIMARY KEY (project_id, employee_id), FOREIGN KEY (employee_id) REFERENCES Employee(employee_id));",
    "verifiedSolution": "SELECT\n  p.project_id,\n  ROUND(AVG(e.experience_years), 2) AS average_years\nFROM Project p\nJOIN Employee e\n  ON p.employee_id = e.employee_id\nGROUP BY p.project_id\nORDER BY p.project_id ASC;",
    "solutionExplanation": "Joining Project to Employee attaches each assigned worker's experience_years to their project row. Grouping by project_id and applying AVG computes the mean experience per project, and ROUND(..., 2) formats it to two decimal places. Sorting by project_id ensures the output appears in ascending project order.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Project (project_id, employee_id) VALUES (1, 1), (1, 2), (1, 3), (2, 1), (2, 4);\nINSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Khaled', 3), (2, 'Ali', 2), (3, 'John', 1), (4, 'Doe', 2);",
        "expectedColumns": [
          "project_id",
          "average_years"
        ],
        "expectedRows": [
          [
            1,
            2
          ],
          [
            2,
            2.5
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "project_id",
          "average_years"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Project (project_id, employee_id) VALUES (1, 1), (1, 2), (1, 3);\nINSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Khaled', 3), (2, 'Ali', 2), (3, 'John', 1);",
        "expectedColumns": [
          "project_id",
          "average_years"
        ],
        "expectedRows": [
          [
            1,
            2
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Project (project_id, employee_id) VALUES (2, 4), (2, 1), (1, 3), (1, 2), (1, 1);\nINSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Doe', 2), (3, 'John', 1), (2, 'Ali', 2), (1, 'Khaled', 3);",
        "expectedColumns": [
          "project_id",
          "average_years"
        ],
        "expectedRows": [
          [
            1,
            2
          ],
          [
            2,
            2.5
          ]
        ]
      }
    ]
  },
  "salespersons-without-red-orders": {
    "slug": "salespersons-without-red-orders",
    "ordered": false,
    "ddl": "CREATE TABLE SalesPerson (sales_id INT PRIMARY KEY, name TEXT, salary INT, commission_rate INT);\nCREATE TABLE Company (com_id INT PRIMARY KEY, name TEXT);\nCREATE TABLE Orders (order_id INT PRIMARY KEY, order_date TEXT, com_id INT, sales_id INT, amount INT, FOREIGN KEY (com_id) REFERENCES Company(com_id), FOREIGN KEY (sales_id) REFERENCES SalesPerson(sales_id));",
    "verifiedSolution": "SELECT s.name\nFROM SalesPerson s\nWHERE NOT EXISTS (\n  SELECT 1\n  FROM Orders o\n  JOIN Company c\n    ON o.com_id = c.com_id\n  WHERE o.sales_id = s.sales_id\n    AND c.name = 'RED'\n);",
    "solutionExplanation": "For each salesperson, the correlated NOT EXISTS check looks for any order linked to the company named 'RED'. If such an order exists, that salesperson is excluded; anyone who sold only to other companies—or placed no orders at all—is kept. Using NOT EXISTS instead of NOT IN is safer because it never breaks if Orders.sales_id contains NULL values, and it still returns every salesperson if 'RED' is absent from Company.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO SalesPerson (sales_id, name, salary, commission_rate) VALUES (1, 'John', 20000, 23), (2, 'Amy', 13000, 21), (3, 'Mark', 63000, 10), (4, 'Pam', 20000, 12), (5, 'Alex', 50000, 20);\nINSERT INTO Company (com_id, name) VALUES (1, 'RED'), (2, 'ORANGE'), (3, 'YELLOW'), (4, 'GREEN');\nINSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2025-01-01', 3, 4, 80000), (2, '2025-01-02', 4, 5, 500), (3, '2025-01-03', 1, 1, 4000), (4, '2025-01-04', 1, 4, 34000);",
        "expectedColumns": [
          "name"
        ],
        "expectedRows": [
          [
            "Amy"
          ],
          [
            "Mark"
          ],
          [
            "Alex"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "name"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO SalesPerson (sales_id, name, salary, commission_rate) VALUES (1, 'John', 20000, 23), (2, 'Amy', 13000, 21), (3, 'Mark', 63000, 10);\nINSERT INTO Company (com_id, name) VALUES (1, 'RED'), (2, 'ORANGE'), (3, 'YELLOW');\nINSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2025-01-01', 3, 4, 80000), (2, '2025-01-02', 4, 5, 500), (3, '2025-01-03', 1, 1, 4000);",
        "expectedColumns": [
          "name"
        ],
        "expectedRows": [
          [
            "Amy"
          ],
          [
            "Mark"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO SalesPerson (sales_id, name, salary, commission_rate) VALUES (5, 'Alex', 50000, 20), (4, 'Pam', 20000, 12), (3, 'Mark', 63000, 10), (2, 'Amy', 13000, 21), (1, 'John', 20000, 23);\nINSERT INTO Company (com_id, name) VALUES (4, 'GREEN'), (3, 'YELLOW'), (2, 'ORANGE'), (1, 'RED');\nINSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (4, '2025-01-04', 1, 4, 34000), (3, '2025-01-03', 1, 1, 4000), (2, '2025-01-02', 4, 5, 500), (1, '2025-01-01', 3, 4, 80000);",
        "expectedColumns": [
          "name"
        ],
        "expectedRows": [
          [
            "Alex"
          ],
          [
            "Mark"
          ],
          [
            "Amy"
          ]
        ]
      }
    ]
  },
  "top-3-salaries-per-department": {
    "slug": "top-3-salaries-per-department",
    "ordered": true,
    "ddl": "CREATE TABLE Department (id INT PRIMARY KEY, name TEXT);\nCREATE TABLE Employee (id INT PRIMARY KEY, name TEXT, salary INT, departmentId INT, FOREIGN KEY (departmentId) REFERENCES Department(id));",
    "verifiedSolution": "WITH ranked AS (\n  SELECT\n    d.name AS Department,\n    e.name AS Employee,\n    e.salary,\n    DENSE_RANK() OVER (\n      PARTITION BY e.departmentId\n      ORDER BY e.salary DESC\n    ) AS rnk\n  FROM Employee e\n  JOIN Department d\n    ON e.departmentId = d.id\n)\nSELECT Department, Employee, salary\nFROM ranked\nWHERE rnk <= 3\nORDER BY Department ASC, salary DESC, Employee ASC;",
    "solutionExplanation": "DENSE_RANK() ranks distinct salary tiers within each department without leaving gaps after ties. In IT, Max gets rank 1 (90000), both Joe and Randy share rank 2 (85000), and Will gets rank 3 (70000)—whereas RANK() would skip Will to 4 and ROW_NUMBER() would drop a tied earner. Filtering WHERE rnk <= 3 keeps every employee in the top three unique salary levels.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Joe', 85000, 1), (2, 'Henry', 80000, 2), (3, 'Sam', 60000, 2), (4, 'Max', 90000, 1), (5, 'Janet', 69000, 1), (6, 'Randy', 85000, 1), (7, 'Will', 70000, 1);\nINSERT INTO Department (id, name) VALUES (1, 'IT'), (2, 'Sales');",
        "expectedColumns": [
          "Department",
          "Employee",
          "salary"
        ],
        "expectedRows": [
          [
            "IT",
            "Max",
            90000
          ],
          [
            "IT",
            "Joe",
            85000
          ],
          [
            "IT",
            "Randy",
            85000
          ],
          [
            "IT",
            "Will",
            70000
          ],
          [
            "Sales",
            "Henry",
            80000
          ],
          [
            "Sales",
            "Sam",
            60000
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "Department",
          "Employee",
          "salary"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Joe', 85000, 1), (2, 'Henry', 80000, 2), (3, 'Sam', 60000, 2), (4, 'Max', 90000, 1), (5, 'Janet', 69000, 1);\nINSERT INTO Department (id, name) VALUES (1, 'IT'), (2, 'Sales');",
        "expectedColumns": [
          "Department",
          "Employee",
          "salary"
        ],
        "expectedRows": [
          [
            "IT",
            "Max",
            90000
          ],
          [
            "IT",
            "Joe",
            85000
          ],
          [
            "IT",
            "Janet",
            69000
          ],
          [
            "Sales",
            "Henry",
            80000
          ],
          [
            "Sales",
            "Sam",
            60000
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Will', 70000, 1), (6, 'Randy', 85000, 1), (5, 'Janet', 69000, 1), (4, 'Max', 90000, 1), (3, 'Sam', 60000, 2), (2, 'Henry', 80000, 2), (1, 'Joe', 85000, 1);\nINSERT INTO Department (id, name) VALUES (2, 'Sales'), (1, 'IT');",
        "expectedColumns": [
          "Department",
          "Employee",
          "salary"
        ],
        "expectedRows": [
          [
            "IT",
            "Max",
            90000
          ],
          [
            "IT",
            "Joe",
            85000
          ],
          [
            "IT",
            "Randy",
            85000
          ],
          [
            "IT",
            "Will",
            70000
          ],
          [
            "Sales",
            "Henry",
            80000
          ],
          [
            "Sales",
            "Sam",
            60000
          ]
        ]
      }
    ]
  },
  "product-selling-price-report": {
    "slug": "product-selling-price-report",
    "ordered": false,
    "ddl": "CREATE TABLE Prices (product_id INT, start_date TEXT, end_date TEXT, price INT);\nCREATE TABLE UnitsSold (product_id INT, purchase_date TEXT, units INT);",
    "verifiedSolution": "SELECT\n  p.product_id,\n  COALESCE(\n    ROUND(SUM(p.price * u.units) * 1.0 / NULLIF(SUM(u.units), 0), 2),\n    0\n  ) AS average_price\nFROM Prices p\nLEFT JOIN UnitsSold u\n  ON p.product_id = u.product_id\n AND u.purchase_date BETWEEN p.start_date AND p.end_date\nGROUP BY p.product_id;",
    "solutionExplanation": "Placing the date-range filter (BETWEEN start_date AND end_date) inside the LEFT JOIN's ON clause keeps products that have zero matching sales (a WHERE filter would accidentally drop them). Multiplying by 1.0 forces decimal division rather than integer truncation, NULLIF guards against dividing by zero if total units are 0, and COALESCE turns NULL into 0 for unsold products.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Prices (product_id, start_date, end_date, price) VALUES (1, '2019-02-17', '2019-02-28', 5), (1, '2019-03-01', '2019-03-22', 20), (2, '2019-02-01', '2019-02-20', 15), (2, '2019-02-21', '2019-03-31', 30);\nINSERT INTO UnitsSold (product_id, purchase_date, units) VALUES (1, '2019-02-25', 100), (1, '2019-03-01', 15), (2, '2019-02-10', 200), (2, '2019-03-22', 30);",
        "expectedColumns": [
          "product_id",
          "average_price"
        ],
        "expectedRows": [
          [
            1,
            6.96
          ],
          [
            2,
            16.96
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "product_id",
          "average_price"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Prices (product_id, start_date, end_date, price) VALUES (1, '2019-02-17', '2019-02-28', 5), (1, '2019-03-01', '2019-03-22', 20), (2, '2019-02-01', '2019-02-20', 15);\nINSERT INTO UnitsSold (product_id, purchase_date, units) VALUES (1, '2019-02-25', 100), (1, '2019-03-01', 15), (2, '2019-02-10', 200);",
        "expectedColumns": [
          "product_id",
          "average_price"
        ],
        "expectedRows": [
          [
            1,
            6.96
          ],
          [
            2,
            15
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Prices (product_id, start_date, end_date, price) VALUES (2, '2019-02-21', '2019-03-31', 30), (2, '2019-02-01', '2019-02-20', 15), (1, '2019-03-01', '2019-03-22', 20), (1, '2019-02-17', '2019-02-28', 5);\nINSERT INTO UnitsSold (product_id, purchase_date, units) VALUES (2, '2019-03-22', 30), (2, '2019-02-10', 200), (1, '2019-03-01', 15), (1, '2019-02-25', 100);",
        "expectedColumns": [
          "product_id",
          "average_price"
        ],
        "expectedRows": [
          [
            1,
            6.96
          ],
          [
            2,
            16.96
          ]
        ]
      }
    ]
  },
  "high-report-managers": {
    "slug": "high-report-managers",
    "ordered": false,
    "ddl": "CREATE TABLE Employee (id INT PRIMARY KEY, name TEXT, department TEXT, managerId INT);",
    "verifiedSolution": "SELECT m.name\nFROM Employee e\nJOIN Employee m\n  ON e.managerId = m.id\nGROUP BY m.id, m.name\nHAVING COUNT(*) >= 5;",
    "solutionExplanation": "This self-join pairs each subordinate row (e) with their manager's row (m) where e.managerId = m.id. Grouping by both m.id and m.name prevents merging two different managers who happen to share the same name and satisfies strict GROUP BY rules. HAVING COUNT(*) >= 5 keeps only managers with five or more direct reports.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Employee (id, name, department, managerId) VALUES (101, 'Emily', 'A', NULL), (102, 'Jak', 'A', 101), (103, 'Olive', 'A', 101), (104, 'Emy', 'A', 101), (105, 'Liam', 'A', 101), (106, 'Lie', 'B', 101);",
        "expectedColumns": [
          "name"
        ],
        "expectedRows": [
          [
            "Emily"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "name"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Employee (id, name, department, managerId) VALUES (101, 'Emily', 'A', NULL), (102, 'Jak', 'A', 101), (103, 'Olive', 'A', 101), (104, 'Emy', 'A', 101);",
        "expectedColumns": [
          "name"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Employee (id, name, department, managerId) VALUES (106, 'Lie', 'B', 101), (105, 'Liam', 'A', 101), (104, 'Emy', 'A', 101), (103, 'Olive', 'A', 101), (102, 'Jak', 'A', 101), (101, 'Emily', 'A', NULL);",
        "expectedColumns": [
          "name"
        ],
        "expectedRows": [
          [
            "Emily"
          ]
        ]
      }
    ]
  },
  "restaurant-payment-trends": {
    "slug": "restaurant-payment-trends",
    "ordered": true,
    "ddl": "CREATE TABLE Customer (customer_id INT, name TEXT, visited_on TEXT, amount INT, PRIMARY KEY (customer_id, visited_on));",
    "verifiedSolution": "WITH daily AS (\n  SELECT visited_on, SUM(amount) AS day_amount\n  FROM Customer\n  GROUP BY visited_on\n),\nwindowed AS (\n  SELECT\n    visited_on,\n    SUM(day_amount) OVER (\n      ORDER BY visited_on\n      ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\n    ) AS amount,\n    AVG(day_amount * 1.0) OVER (\n      ORDER BY visited_on\n      ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\n    ) AS avg_amount,\n    COUNT(*) OVER (\n      ORDER BY visited_on\n      ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\n    ) AS day_count\n  FROM daily\n)\nSELECT\n  visited_on,\n  amount,\n  ROUND(avg_amount, 2) AS average_amount\nFROM windowed\nWHERE day_count = 7\nORDER BY visited_on ASC;",
    "solutionExplanation": "First, the daily CTE collapses multiple visits on the same date (such as Jhon and Jade on 2019-01-10) into a single daily total. Next, window functions with ROWS BETWEEN 6 PRECEDING AND CURRENT ROW compute the 7-day rolling sum, decimal-safe average, and day count cleanly without dialect-specific date math. Filtering WHERE day_count = 7 omits the first six incomplete days so reporting starts on 2019-01-07.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES (1, 'Jhon', '2019-01-01', 100), (2, 'Daniel', '2019-01-02', 110), (3, 'Jade', '2019-01-03', 120), (4, 'Khaled', '2019-01-04', 130), (5, 'Winston', '2019-01-05', 110), (6, 'Elvis', '2019-01-06', 140), (7, 'Anna', '2019-01-07', 150), (8, 'Maria', '2019-01-08', 80), (9, 'Jaze', '2019-01-09', 110), (1, 'Jhon', '2019-01-10', 130), (3, 'Jade', '2019-01-10', 150);",
        "expectedColumns": [
          "visited_on",
          "amount",
          "average_amount"
        ],
        "expectedRows": [
          [
            "2019-01-07",
            860,
            122.86
          ],
          [
            "2019-01-08",
            840,
            120
          ],
          [
            "2019-01-09",
            840,
            120
          ],
          [
            "2019-01-10",
            1000,
            142.86
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "visited_on",
          "amount",
          "average_amount"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES (1, 'Jhon', '2019-01-01', 100), (2, 'Daniel', '2019-01-02', 110), (3, 'Jade', '2019-01-03', 120), (4, 'Khaled', '2019-01-04', 130), (5, 'Winston', '2019-01-05', 110), (6, 'Elvis', '2019-01-06', 140), (7, 'Anna', '2019-01-07', 150);",
        "expectedColumns": [
          "visited_on",
          "amount",
          "average_amount"
        ],
        "expectedRows": [
          [
            "2019-01-07",
            860,
            122.86
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Customer (customer_id, name, visited_on, amount) VALUES (3, 'Jade', '2019-01-10', 150), (1, 'Jhon', '2019-01-10', 130), (9, 'Jaze', '2019-01-09', 110), (8, 'Maria', '2019-01-08', 80), (7, 'Anna', '2019-01-07', 150), (6, 'Elvis', '2019-01-06', 140), (5, 'Winston', '2019-01-05', 110), (4, 'Khaled', '2019-01-04', 130), (3, 'Jade', '2019-01-03', 120), (2, 'Daniel', '2019-01-02', 110), (1, 'Jhon', '2019-01-01', 100);",
        "expectedColumns": [
          "visited_on",
          "amount",
          "average_amount"
        ],
        "expectedRows": [
          [
            "2019-01-07",
            860,
            122.86
          ],
          [
            "2019-01-08",
            840,
            120
          ],
          [
            "2019-01-09",
            840,
            120
          ],
          [
            "2019-01-10",
            1000,
            142.86
          ]
        ]
      }
    ]
  },
  "instant-food-delivery": {
    "slug": "instant-food-delivery",
    "ordered": false,
    "ddl": "CREATE TABLE Delivery (delivery_id INT PRIMARY KEY, customer_id INT, order_date TEXT, customer_pref_delivery_date TEXT);",
    "verifiedSolution": "SELECT\n  ROUND(\n    100.0 * SUM(\n      CASE\n        WHEN order_date = customer_pref_delivery_date THEN 1\n        ELSE 0\n      END\n    ) / NULLIF(COUNT(*), 0),\n    2\n  ) AS immediate_percentage\nFROM Delivery;",
    "solutionExplanation": "CASE turns each immediate order into 1 and each scheduled order into 0, making SUM(...) a portable count that works across PostgreSQL, MySQL, and SQLite (unlike boolean-AVG shortcuts). Multiplying by 100.0 converts the ratio to a floating-point percentage before dividing by total rows, and NULLIF prevents a division-by-zero error if the table is empty.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-01', '2019-08-02'), (2, 5, '2019-08-02', '2019-08-02'), (3, 1, '2019-08-11', '2019-08-11'), (4, 3, '2019-08-24', '2019-08-26'), (5, 4, '2019-08-21', '2019-08-22'), (6, 2, '2019-08-11', '2019-08-13');",
        "expectedColumns": [
          "immediate_percentage"
        ],
        "expectedRows": [
          [
            33.33
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "immediate_percentage"
        ],
        "expectedRows": [
          [
            null
          ]
        ]
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-01', '2019-08-02'), (2, 5, '2019-08-02', '2019-08-02'), (3, 1, '2019-08-11', '2019-08-11'), (4, 3, '2019-08-24', '2019-08-26');",
        "expectedColumns": [
          "immediate_percentage"
        ],
        "expectedRows": [
          [
            50
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 2, '2019-08-11', '2019-08-13'), (5, 4, '2019-08-21', '2019-08-22'), (4, 3, '2019-08-24', '2019-08-26'), (3, 1, '2019-08-11', '2019-08-11'), (2, 5, '2019-08-02', '2019-08-02'), (1, 1, '2019-08-01', '2019-08-02');",
        "expectedColumns": [
          "immediate_percentage"
        ],
        "expectedRows": [
          [
            33.33
          ]
        ]
      }
    ]
  },
  "suggested-pages": {
    "slug": "suggested-pages",
    "ordered": true,
    "ddl": "CREATE TABLE Friendship (user1_id INT, user2_id INT, PRIMARY KEY (user1_id, user2_id));\nCREATE TABLE Likes (user_id INT, page_id INT, PRIMARY KEY (user_id, page_id));",
    "verifiedSolution": "WITH friends AS (\n  SELECT user2_id AS friend_id FROM Friendship WHERE user1_id = 1\n  UNION\n  SELECT user1_id AS friend_id FROM Friendship WHERE user2_id = 1\n)\nSELECT DISTINCT l.page_id AS recommended_page\nFROM friends f\nJOIN Likes l\n  ON f.friend_id = l.user_id\nWHERE NOT EXISTS (\n  SELECT 1\n  FROM Likes own\n  WHERE own.user_id = 1\n    AND own.page_id = l.page_id\n)\nORDER BY recommended_page ASC;",
    "solutionExplanation": "Because friendships are bidirectional, the friends CTE unions both directions so pairs like (1, 2) and (6, 1) are both captured as friends of user 1. Joining friends to Likes gathers every page liked by those friends, and DISTINCT removes duplicates when multiple friends like the same page (such as page 77). NOT EXISTS safely removes pages user 1 already likes (page 88) without risking NULL issues.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Friendship (user1_id, user2_id) VALUES (1, 2), (1, 3), (1, 4), (2, 3), (2, 4), (2, 5), (6, 1);\nINSERT INTO Likes (user_id, page_id) VALUES (1, 88), (2, 23), (3, 24), (4, 56), (5, 11), (6, 33), (2, 77), (3, 77), (6, 88);",
        "expectedColumns": [
          "recommended_page"
        ],
        "expectedRows": [
          [
            23
          ],
          [
            24
          ],
          [
            33
          ],
          [
            56
          ],
          [
            77
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "recommended_page"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Friendship (user1_id, user2_id) VALUES (1, 2), (1, 3), (1, 4), (2, 3), (2, 4);\nINSERT INTO Likes (user_id, page_id) VALUES (1, 88), (2, 23), (3, 24), (4, 56), (5, 11), (6, 33);",
        "expectedColumns": [
          "recommended_page"
        ],
        "expectedRows": [
          [
            23
          ],
          [
            24
          ],
          [
            56
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Friendship (user1_id, user2_id) VALUES (6, 1), (2, 5), (2, 4), (2, 3), (1, 4), (1, 3), (1, 2);\nINSERT INTO Likes (user_id, page_id) VALUES (6, 88), (3, 77), (2, 77), (6, 33), (5, 11), (4, 56), (3, 24), (2, 23), (1, 88);",
        "expectedColumns": [
          "recommended_page"
        ],
        "expectedRows": [
          [
            23
          ],
          [
            24
          ],
          [
            33
          ],
          [
            56
          ],
          [
            77
          ]
        ]
      }
    ]
  },
  "find-missing-subtasks-for-each-task": {
    "slug": "find-missing-subtasks-for-each-task",
    "ordered": false,
    "ddl": "CREATE TABLE Tasks (task_id INT PRIMARY KEY, subtasks_count INT);\nCREATE TABLE Executed (task_id INT, subtask_id INT, PRIMARY KEY (task_id, subtask_id));",
    "verifiedSolution": "WITH RECURSIVE all_subtasks AS (\n  SELECT task_id, subtasks_count AS subtask_id\n  FROM Tasks\n  WHERE subtasks_count >= 1\n  UNION ALL\n  SELECT task_id, subtask_id - 1\n  FROM all_subtasks\n  WHERE subtask_id > 1\n)\nSELECT a.task_id, a.subtask_id\nFROM all_subtasks a\nLEFT JOIN Executed e\n  ON a.task_id = e.task_id\n AND a.subtask_id = e.subtask_id\nWHERE e.task_id IS NULL\nORDER BY a.task_id ASC, a.subtask_id ASC;",
    "solutionExplanation": "The recursive CTE generates every valid (task_id, subtask_id) pair by starting at subtasks_count for each task and counting down to 1. A LEFT JOIN against Executed followed by WHERE e.task_id IS NULL performs an anti-join that keeps only unexecuted pairs—even for tasks with zero executed subtasks like task 2. Guarding the anchor with subtasks_count >= 1 keeps the recursion safe against empty tasks.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 3), (2, 2), (3, 4);\nINSERT INTO Executed (task_id, subtask_id) VALUES (1, 2), (3, 1), (3, 2), (3, 3), (3, 4);",
        "expectedColumns": [
          "task_id",
          "subtask_id"
        ],
        "expectedRows": [
          [
            1,
            1
          ],
          [
            1,
            3
          ],
          [
            2,
            1
          ],
          [
            2,
            2
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "task_id",
          "subtask_id"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Tasks (task_id, subtasks_count) VALUES (1, 3), (2, 2);\nINSERT INTO Executed (task_id, subtask_id) VALUES (1, 2), (3, 1), (3, 2);",
        "expectedColumns": [
          "task_id",
          "subtask_id"
        ],
        "expectedRows": [
          [
            1,
            1
          ],
          [
            1,
            3
          ],
          [
            2,
            1
          ],
          [
            2,
            2
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Tasks (task_id, subtasks_count) VALUES (3, 4), (2, 2), (1, 3);\nINSERT INTO Executed (task_id, subtask_id) VALUES (3, 4), (3, 3), (3, 2), (3, 1), (1, 2);",
        "expectedColumns": [
          "task_id",
          "subtask_id"
        ],
        "expectedRows": [
          [
            1,
            1
          ],
          [
            1,
            3
          ],
          [
            2,
            1
          ],
          [
            2,
            2
          ]
        ]
      }
    ]
  },
  "football-team-scores": {
    "slug": "football-team-scores",
    "ordered": true,
    "ddl": "CREATE TABLE Teams (team_id INT PRIMARY KEY, team_name TEXT);\nCREATE TABLE Matches (match_id INT PRIMARY KEY, host_team INT, guest_team INT, host_goals INT, guest_goals INT, FOREIGN KEY (host_team) REFERENCES Teams(team_id), FOREIGN KEY (guest_team) REFERENCES Teams(team_id));",
    "verifiedSolution": "WITH match_points AS (\n  SELECT\n    host_team AS team_id,\n    CASE\n      WHEN host_goals > guest_goals THEN 3\n      WHEN host_goals = guest_goals THEN 1\n      ELSE 0\n    END AS points\n  FROM Matches\n  UNION ALL\n  SELECT\n    guest_team AS team_id,\n    CASE\n      WHEN guest_goals > host_goals THEN 3\n      WHEN guest_goals = host_goals THEN 1\n      ELSE 0\n    END AS points\n  FROM Matches\n)\nSELECT\n  t.team_id,\n  t.team_name,\n  COALESCE(SUM(mp.points), 0) AS num_points\nFROM Teams t\nLEFT JOIN match_points mp\n  ON t.team_id = mp.team_id\nGROUP BY t.team_id, t.team_name\nORDER BY num_points DESC, t.team_id ASC;",
    "solutionExplanation": "Each match awards points to two clubs, so the match_points CTE emits one row for the host and one row for the guest using UNION ALL (not UNION, which would mistakenly discard duplicate identical point rows for the same team). Left-joining from Teams keeps clubs with zero matches (Chicago FC), and COALESCE turns their NULL sum into 0.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Teams (team_id, team_name) VALUES (10, 'Yocode FC'), (20, 'NewYork FC'), (30, 'Atlanta FC'), (40, 'Chicago FC'), (50, 'Toronto FC');\nINSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES (1, 10, 20, 3, 0), (2, 30, 10, 2, 2), (3, 10, 50, 5, 1), (4, 20, 30, 1, 0), (5, 50, 30, 1, 0);",
        "expectedColumns": [
          "team_id",
          "team_name",
          "num_points"
        ],
        "expectedRows": [
          [
            10,
            "Yocode FC",
            7
          ],
          [
            20,
            "NewYork FC",
            3
          ],
          [
            50,
            "Toronto FC",
            3
          ],
          [
            30,
            "Atlanta FC",
            1
          ],
          [
            40,
            "Chicago FC",
            0
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "team_id",
          "team_name",
          "num_points"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Teams (team_id, team_name) VALUES (10, 'Yocode FC'), (20, 'NewYork FC'), (30, 'Atlanta FC');\nINSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES (1, 10, 20, 3, 0), (2, 30, 10, 2, 2), (3, 10, 50, 5, 1);",
        "expectedColumns": [
          "team_id",
          "team_name",
          "num_points"
        ],
        "expectedRows": [
          [
            10,
            "Yocode FC",
            7
          ],
          [
            30,
            "Atlanta FC",
            1
          ],
          [
            20,
            "NewYork FC",
            0
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Teams (team_id, team_name) VALUES (50, 'Toronto FC'), (40, 'Chicago FC'), (30, 'Atlanta FC'), (20, 'NewYork FC'), (10, 'Yocode FC');\nINSERT INTO Matches (match_id, host_team, guest_team, host_goals, guest_goals) VALUES (5, 50, 30, 1, 0), (4, 20, 30, 1, 0), (3, 10, 50, 5, 1), (2, 30, 10, 2, 2), (1, 10, 20, 3, 0);",
        "expectedColumns": [
          "team_id",
          "team_name",
          "num_points"
        ],
        "expectedRows": [
          [
            10,
            "Yocode FC",
            7
          ],
          [
            20,
            "NewYork FC",
            3
          ],
          [
            50,
            "Toronto FC",
            3
          ],
          [
            30,
            "Atlanta FC",
            1
          ],
          [
            40,
            "Chicago FC",
            0
          ]
        ]
      }
    ]
  },
  "find-continuous-ranges-in-logs": {
    "slug": "find-continuous-ranges-in-logs",
    "ordered": true,
    "ddl": "CREATE TABLE Logs (log_id INT PRIMARY KEY);",
    "verifiedSolution": "WITH grouped AS (\n  SELECT\n    log_id,\n    log_id - ROW_NUMBER() OVER (ORDER BY log_id) AS grp\n  FROM Logs\n)\nSELECT\n  MIN(log_id) AS start_id,\n  MAX(log_id) AS end_id\nFROM grouped\nGROUP BY grp\nORDER BY start_id ASC;",
    "solutionExplanation": "This is the classic gaps-and-islands pattern. As long as log_id increases by 1 at each step, ROW_NUMBER() also increases by 1, so their difference (grp) stays constant across the entire streak (1,2,3 -> grp 0; 7,8 -> grp 3; 10 -> grp 4). Grouping by grp and taking MIN and MAX immediately returns the start and end of each continuous range.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Logs (log_id) VALUES (1), (2), (3), (7), (8), (10);",
        "expectedColumns": [
          "start_id",
          "end_id"
        ],
        "expectedRows": [
          [
            1,
            3
          ],
          [
            7,
            8
          ],
          [
            10,
            10
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "start_id",
          "end_id"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Logs (log_id) VALUES (1), (2), (3), (7);",
        "expectedColumns": [
          "start_id",
          "end_id"
        ],
        "expectedRows": [
          [
            1,
            3
          ],
          [
            7,
            7
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Logs (log_id) VALUES (10), (8), (7), (3), (2), (1);",
        "expectedColumns": [
          "start_id",
          "end_id"
        ],
        "expectedRows": [
          [
            1,
            3
          ],
          [
            7,
            8
          ],
          [
            10,
            10
          ]
        ]
      }
    ]
  },
  "top-ratings-in-feb-2020": {
    "slug": "top-ratings-in-feb-2020",
    "ordered": false,
    "ddl": "CREATE TABLE Movies (movie_id INT PRIMARY KEY, title TEXT);\nCREATE TABLE Users (user_id INT PRIMARY KEY, name TEXT);\nCREATE TABLE MovieRating (movie_id INT, user_id INT, rating INT, created_at TEXT);",
    "verifiedSolution": "WITH top_user AS (\n  SELECT u.name AS results\n  FROM MovieRating mr\n  JOIN Users u\n    ON mr.user_id = u.user_id\n  GROUP BY u.user_id, u.name\n  ORDER BY COUNT(DISTINCT mr.movie_id) DESC, u.name ASC\n  LIMIT 1\n),\ntop_movie AS (\n  SELECT m.title AS results\n  FROM MovieRating mr\n  JOIN Movies m\n    ON mr.movie_id = m.movie_id\n  WHERE mr.created_at >= '2020-02-01'\n    AND mr.created_at < '2020-03-01'\n  GROUP BY m.movie_id, m.title\n  ORDER BY AVG(mr.rating * 1.0) DESC, m.title ASC\n  LIMIT 1\n)\nSELECT results FROM top_user\nUNION ALL\nSELECT results FROM top_movie;",
    "solutionExplanation": "Two separate CTEs solve each ranking independently: top_user picks the user with the highest distinct movie count (Daniel and Monica tie at 3, so Daniel wins alphabetically), and top_movie uses a half-open, index-friendly date range to cover all of leap-year February 2020 (Frozen 2 and Joker tie at 3.5, so Frozen 2 wins). Combining them via CTEs and UNION ALL avoids dialect errors with parenthesized LIMIT branches and keeps both rows even if a user name matched a movie title.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Movies (movie_id, title) VALUES (1, 'Avengers'), (2, 'Frozen 2'), (3, 'Joker');\nINSERT INTO Users (user_id, name) VALUES (1, 'Daniel'), (2, 'Monica'), (3, 'Maria'), (4, 'James');\nINSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES (1, 1, 3, '2020-01-12'), (1, 2, 4, '2020-02-11'), (1, 3, 2, '2020-02-12'), (1, 4, 1, '2020-01-01'), (2, 1, 5, '2020-02-17'), (2, 2, 2, '2020-02-01'), (2, 3, 2, '2020-03-01'), (3, 1, 3, '2020-02-22'), (3, 2, 4, '2020-02-25');",
        "expectedColumns": [
          "results"
        ],
        "expectedRows": [
          [
            "Daniel"
          ],
          [
            "Frozen 2"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "results"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Movies (movie_id, title) VALUES (1, 'Avengers'), (2, 'Frozen 2');\nINSERT INTO Users (user_id, name) VALUES (1, 'Daniel'), (2, 'Monica'), (3, 'Maria');\nINSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES (1, 1, 3, '2020-01-12'), (1, 2, 4, '2020-02-11'), (1, 3, 2, '2020-02-12'), (1, 4, 1, '2020-01-01'), (2, 1, 5, '2020-02-17'), (2, 2, 2, '2020-02-01');",
        "expectedColumns": [
          "results"
        ],
        "expectedRows": [
          [
            "Daniel"
          ],
          [
            "Frozen 2"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Movies (movie_id, title) VALUES (3, 'Joker'), (2, 'Frozen 2'), (1, 'Avengers');\nINSERT INTO Users (user_id, name) VALUES (4, 'James'), (3, 'Maria'), (2, 'Monica'), (1, 'Daniel');\nINSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES (3, 2, 4, '2020-02-25'), (3, 1, 3, '2020-02-22'), (2, 3, 2, '2020-03-01'), (2, 2, 2, '2020-02-01'), (2, 1, 5, '2020-02-17'), (1, 4, 1, '2020-01-01'), (1, 3, 2, '2020-02-12'), (1, 2, 4, '2020-02-11'), (1, 1, 3, '2020-01-12');",
        "expectedColumns": [
          "results"
        ],
        "expectedRows": [
          [
            "Daniel"
          ],
          [
            "Frozen 2"
          ]
        ]
      }
    ]
  },
  "most-frequent-travellers": {
    "slug": "most-frequent-travellers",
    "ordered": true,
    "ddl": "CREATE TABLE Users (id INT PRIMARY KEY, name TEXT);\nCREATE TABLE Rides (id INT PRIMARY KEY, user_id INT, distance INT, FOREIGN KEY (user_id) REFERENCES Users(id));",
    "verifiedSolution": "SELECT\n  u.name,\n  COALESCE(SUM(r.distance), 0) AS travelled_distance\nFROM Users u\nLEFT JOIN Rides r\n  ON u.id = r.user_id\nGROUP BY u.id, u.name\nORDER BY travelled_distance DESC, u.name ASC;",
    "solutionExplanation": "A LEFT JOIN preserves users without any matching rides (like Donald), while COALESCE turns their NULL distance total into 0. Grouping by u.id alongside u.name ensures two distinct riders who share the same name are never merged into one row. Finally, ORDER BY sorts highest mileage first and breaks ties alphabetically.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Users (id, name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Alex'), (4, 'Donald'), (7, 'Lee'), (13, 'Jonathan'), (19, 'Elvis');\nINSERT INTO Rides (id, user_id, distance) VALUES (1, 1, 120), (2, 2, 317), (3, 3, 222), (4, 7, 100), (5, 13, 312), (6, 19, 50), (7, 7, 120), (8, 19, 400), (9, 7, 230);",
        "expectedColumns": [
          "name",
          "travelled_distance"
        ],
        "expectedRows": [
          [
            "Elvis",
            450
          ],
          [
            "Lee",
            450
          ],
          [
            "Bob",
            317
          ],
          [
            "Jonathan",
            312
          ],
          [
            "Alex",
            222
          ],
          [
            "Alice",
            120
          ],
          [
            "Donald",
            0
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "name",
          "travelled_distance"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Users (id, name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Alex'), (4, 'Donald'), (7, 'Lee');\nINSERT INTO Rides (id, user_id, distance) VALUES (1, 1, 120), (2, 2, 317), (3, 3, 222), (4, 7, 100), (5, 13, 312), (6, 19, 50);",
        "expectedColumns": [
          "name",
          "travelled_distance"
        ],
        "expectedRows": [
          [
            "Bob",
            317
          ],
          [
            "Alex",
            222
          ],
          [
            "Alice",
            120
          ],
          [
            "Lee",
            100
          ],
          [
            "Donald",
            0
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Users (id, name) VALUES (19, 'Elvis'), (13, 'Jonathan'), (7, 'Lee'), (4, 'Donald'), (3, 'Alex'), (2, 'Bob'), (1, 'Alice');\nINSERT INTO Rides (id, user_id, distance) VALUES (9, 7, 230), (8, 19, 400), (7, 7, 120), (6, 19, 50), (5, 13, 312), (4, 7, 100), (3, 3, 222), (2, 2, 317), (1, 1, 120);",
        "expectedColumns": [
          "name",
          "travelled_distance"
        ],
        "expectedRows": [
          [
            "Elvis",
            450
          ],
          [
            "Lee",
            450
          ],
          [
            "Bob",
            317
          ],
          [
            "Jonathan",
            312
          ],
          [
            "Alex",
            222
          ],
          [
            "Alice",
            120
          ],
          [
            "Donald",
            0
          ]
        ]
      }
    ]
  },
  "most-recent-three-orders-for-each-customer": {
    "slug": "most-recent-three-orders-for-each-customer",
    "ordered": true,
    "ddl": "CREATE TABLE Customers (customer_id INT PRIMARY KEY, name TEXT);\nCREATE TABLE Orders (order_id INT PRIMARY KEY, order_date TEXT, customer_id INT, cost INT, FOREIGN KEY (customer_id) REFERENCES Customers(customer_id));",
    "verifiedSolution": "WITH ranked_orders AS (\n  SELECT\n    c.name AS customer_name,\n    c.customer_id,\n    o.order_id,\n    o.order_date,\n    ROW_NUMBER() OVER (\n      PARTITION BY c.customer_id\n      ORDER BY o.order_date DESC\n    ) AS rn\n  FROM Customers c\n  JOIN Orders o\n    ON c.customer_id = o.customer_id\n)\nSELECT customer_name, customer_id, order_id, order_date\nFROM ranked_orders\nWHERE rn <= 3\nORDER BY customer_name ASC, customer_id ASC, order_date DESC;",
    "solutionExplanation": "An inner JOIN excludes customers with zero orders (such as Khaled). Inside the CTE, ROW_NUMBER() partitions rows by customer_id and orders each customer's orders from newest to oldest, assigning 1, 2, 3, and so on (guaranteed unambiguous because each customer has at most one order per day). Filtering WHERE rn <= 3 keeps up to the three latest orders per customer.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Customers (customer_id, name) VALUES (1, 'Winston'), (2, 'Jonathan'), (3, 'Annabelle'), (4, 'Marwan'), (5, 'Khaled');\nINSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-07-31', 1, 30), (2, '2020-07-30', 2, 40), (3, '2020-07-31', 3, 70), (4, '2020-07-29', 4, 100), (5, '2020-06-10', 1, 1010), (6, '2020-08-01', 2, 102), (7, '2020-08-01', 3, 111), (8, '2020-08-03', 1, 99), (9, '2020-08-07', 2, 32), (10, '2020-07-15', 1, 2);",
        "expectedColumns": [
          "customer_name",
          "customer_id",
          "order_id",
          "order_date"
        ],
        "expectedRows": [
          [
            "Annabelle",
            3,
            7,
            "2020-08-01"
          ],
          [
            "Annabelle",
            3,
            3,
            "2020-07-31"
          ],
          [
            "Jonathan",
            2,
            9,
            "2020-08-07"
          ],
          [
            "Jonathan",
            2,
            6,
            "2020-08-01"
          ],
          [
            "Jonathan",
            2,
            2,
            "2020-07-30"
          ],
          [
            "Marwan",
            4,
            4,
            "2020-07-29"
          ],
          [
            "Winston",
            1,
            8,
            "2020-08-03"
          ],
          [
            "Winston",
            1,
            1,
            "2020-07-31"
          ],
          [
            "Winston",
            1,
            10,
            "2020-07-15"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "customer_name",
          "customer_id",
          "order_id",
          "order_date"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Customers (customer_id, name) VALUES (1, 'Winston'), (2, 'Jonathan'), (3, 'Annabelle');\nINSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-07-31', 1, 30), (2, '2020-07-30', 2, 40), (3, '2020-07-31', 3, 70), (4, '2020-07-29', 4, 100), (5, '2020-06-10', 1, 1010), (6, '2020-08-01', 2, 102);",
        "expectedColumns": [
          "customer_name",
          "customer_id",
          "order_id",
          "order_date"
        ],
        "expectedRows": [
          [
            "Annabelle",
            3,
            3,
            "2020-07-31"
          ],
          [
            "Jonathan",
            2,
            6,
            "2020-08-01"
          ],
          [
            "Jonathan",
            2,
            2,
            "2020-07-30"
          ],
          [
            "Winston",
            1,
            1,
            "2020-07-31"
          ],
          [
            "Winston",
            1,
            5,
            "2020-06-10"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Customers (customer_id, name) VALUES (5, 'Khaled'), (4, 'Marwan'), (3, 'Annabelle'), (2, 'Jonathan'), (1, 'Winston');\nINSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (10, '2020-07-15', 1, 2), (9, '2020-08-07', 2, 32), (8, '2020-08-03', 1, 99), (7, '2020-08-01', 3, 111), (6, '2020-08-01', 2, 102), (5, '2020-06-10', 1, 1010), (4, '2020-07-29', 4, 100), (3, '2020-07-31', 3, 70), (2, '2020-07-30', 2, 40), (1, '2020-07-31', 1, 30);",
        "expectedColumns": [
          "customer_name",
          "customer_id",
          "order_id",
          "order_date"
        ],
        "expectedRows": [
          [
            "Annabelle",
            3,
            7,
            "2020-08-01"
          ],
          [
            "Annabelle",
            3,
            3,
            "2020-07-31"
          ],
          [
            "Jonathan",
            2,
            9,
            "2020-08-07"
          ],
          [
            "Jonathan",
            2,
            6,
            "2020-08-01"
          ],
          [
            "Jonathan",
            2,
            2,
            "2020-07-30"
          ],
          [
            "Marwan",
            4,
            4,
            "2020-07-29"
          ],
          [
            "Winston",
            1,
            8,
            "2020-08-03"
          ],
          [
            "Winston",
            1,
            1,
            "2020-07-31"
          ],
          [
            "Winston",
            1,
            10,
            "2020-07-15"
          ]
        ]
      }
    ]
  },
  "inactive-sellers": {
    "slug": "inactive-sellers",
    "ordered": true,
    "ddl": "CREATE TABLE Customer (customer_id INT PRIMARY KEY, customer_name TEXT);\nCREATE TABLE Seller (seller_id INT PRIMARY KEY, seller_name TEXT);\nCREATE TABLE Orders (order_id INT PRIMARY KEY, sale_date TEXT, order_cost INT, customer_id INT, seller_id INT, FOREIGN KEY (customer_id) REFERENCES Customer(customer_id), FOREIGN KEY (seller_id) REFERENCES Seller(seller_id));",
    "verifiedSolution": "SELECT s.seller_name\nFROM Seller s\nWHERE NOT EXISTS (\n    SELECT 1\n    FROM Orders o\n    WHERE o.seller_id = s.seller_id\n      AND o.sale_date >= '2020-01-01'\n      AND o.sale_date < '2021-01-01'\n)\nORDER BY s.seller_name ASC;",
    "solutionExplanation": "For each row in Seller, NOT EXISTS checks whether any order for that seller falls within 2020 and keeps the seller only when no such row is found. This naturally preserves sellers who only sold in other years or never sold anything at all, and avoids the NULL pitfall that breaks NOT IN when a subquery contains NULL values. Using a half-open date range (>= '2020-01-01' and < '2021-01-01') works consistently across SQL dialects and stays index-friendly.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Customer (customer_id, customer_name) VALUES (101, 'Alice'), (102, 'Bob'), (103, 'Charlie');\nINSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Daniel'), (2, 'Elizabeth'), (3, 'Frank');\nINSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-03-01', 1500, 101, 1), (2, '2020-05-25', 2400, 102, 2), (3, '2019-05-25', 800, 101, 3), (4, '2020-09-13', 1000, 103, 2), (5, '2019-02-11', 700, 101, 2);",
        "expectedColumns": [
          "seller_name"
        ],
        "expectedRows": [
          [
            "Frank"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "seller_name"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Customer (customer_id, customer_name) VALUES (101, 'Alice'), (102, 'Bob');\nINSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Daniel'), (2, 'Elizabeth');\nINSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-03-01', 1500, 101, 1), (2, '2020-05-25', 2400, 102, 2), (3, '2019-05-25', 800, 101, 3);",
        "expectedColumns": [
          "seller_name"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Customer (customer_id, customer_name) VALUES (103, 'Charlie'), (102, 'Bob'), (101, 'Alice');\nINSERT INTO Seller (seller_id, seller_name) VALUES (3, 'Frank'), (2, 'Elizabeth'), (1, 'Daniel');\nINSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (5, '2019-02-11', 700, 101, 2), (4, '2020-09-13', 1000, 103, 2), (3, '2019-05-25', 800, 101, 3), (2, '2020-05-25', 2400, 102, 2), (1, '2020-03-01', 1500, 101, 1);",
        "expectedColumns": [
          "seller_name"
        ],
        "expectedRows": [
          [
            "Frank"
          ]
        ]
      }
    ]
  },
  "a-and-b-buyers-without-c": {
    "slug": "a-and-b-buyers-without-c",
    "ordered": true,
    "ddl": "CREATE TABLE Customers (customer_id INT PRIMARY KEY, customer_name TEXT);\nCREATE TABLE Orders (order_id INT PRIMARY KEY, customer_id INT, product_name TEXT, FOREIGN KEY (customer_id) REFERENCES Customers(customer_id));",
    "verifiedSolution": "SELECT c.customer_id, c.customer_name\nFROM Customers c\nJOIN Orders o ON c.customer_id = o.customer_id\nGROUP BY c.customer_id, c.customer_name\nHAVING SUM(CASE WHEN o.product_name = 'A' THEN 1 ELSE 0 END) > 0\n   AND SUM(CASE WHEN o.product_name = 'B' THEN 1 ELSE 0 END) > 0\n   AND SUM(CASE WHEN o.product_name = 'C' THEN 1 ELSE 0 END) = 0\nORDER BY c.customer_id ASC;",
    "solutionExplanation": "Joining Customers to Orders and grouping by customer lets us scan each customer's entire purchase history in a single pass. Each SUM(CASE WHEN ...) expression counts how many times that customer ordered product 'A', 'B', or 'C'. Requiring positive counts for 'A' and 'B' handles repeat purchases safely, while requiring a count of zero for 'C' excludes anyone who already bought it.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Customers (customer_id, customer_name) VALUES (1, 'Daniel'), (2, 'Diana'), (3, 'Elizabeth'), (4, 'John');\nINSERT INTO Orders (order_id, customer_id, product_name) VALUES (10, 1, 'A'), (20, 1, 'B'), (30, 1, 'D'), (40, 1, 'C'), (50, 2, 'A'), (60, 3, 'A'), (70, 3, 'B'), (80, 3, 'D'), (90, 4, 'C');",
        "expectedColumns": [
          "customer_id",
          "customer_name"
        ],
        "expectedRows": [
          [
            3,
            "Elizabeth"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "customer_id",
          "customer_name"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Customers (customer_id, customer_name) VALUES (1, 'Daniel'), (2, 'Diana'), (3, 'Elizabeth');\nINSERT INTO Orders (order_id, customer_id, product_name) VALUES (10, 1, 'A'), (20, 1, 'B'), (30, 1, 'D'), (40, 1, 'C'), (50, 2, 'A'), (60, 3, 'A');",
        "expectedColumns": [
          "customer_id",
          "customer_name"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Customers (customer_id, customer_name) VALUES (4, 'John'), (3, 'Elizabeth'), (2, 'Diana'), (1, 'Daniel');\nINSERT INTO Orders (order_id, customer_id, product_name) VALUES (90, 4, 'C'), (80, 3, 'D'), (70, 3, 'B'), (60, 3, 'A'), (50, 2, 'A'), (40, 1, 'C'), (30, 1, 'D'), (20, 1, 'B'), (10, 1, 'A');",
        "expectedColumns": [
          "customer_id",
          "customer_name"
        ],
        "expectedRows": [
          [
            3,
            "Elizabeth"
          ]
        ]
      }
    ]
  },
  "inactive-customers": {
    "slug": "inactive-customers",
    "ordered": true,
    "ddl": "CREATE TABLE Customers (id INT PRIMARY KEY, name TEXT);\nCREATE TABLE Orders (id INT PRIMARY KEY, customerId INT, FOREIGN KEY (customerId) REFERENCES Customers(id));",
    "verifiedSolution": "SELECT c.name AS Customers\nFROM Customers c\nWHERE NOT EXISTS (\n    SELECT 1\n    FROM Orders o\n    WHERE o.customerId = c.id\n)\nORDER BY c.name ASC;",
    "solutionExplanation": "NOT EXISTS tests each customer against Orders and keeps only those with zero matching order rows. Matching on id instead of name ensures two different customers who share the same name are handled accurately. Unlike NOT IN, NOT EXISTS still returns the right rows even if Orders.customerId contains NULL values.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Customers (id, name) VALUES (1, 'Joe'), (2, 'Henry'), (3, 'Sam'), (4, 'Max');\nINSERT INTO Orders (id, customerId) VALUES (1, 3), (2, 1);",
        "expectedColumns": [
          "Customers"
        ],
        "expectedRows": [
          [
            "Henry"
          ],
          [
            "Max"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "Customers"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Customers (id, name) VALUES (1, 'Joe'), (2, 'Henry'), (3, 'Sam');\nINSERT INTO Orders (id, customerId) VALUES (1, 3), (2, 1);",
        "expectedColumns": [
          "Customers"
        ],
        "expectedRows": [
          [
            "Henry"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Customers (id, name) VALUES (4, 'Max'), (3, 'Sam'), (2, 'Henry'), (1, 'Joe');\nINSERT INTO Orders (id, customerId) VALUES (2, 1), (1, 3);",
        "expectedColumns": [
          "Customers"
        ],
        "expectedRows": [
          [
            "Henry"
          ],
          [
            "Max"
          ]
        ]
      }
    ]
  },
  "contest-participation-rate": {
    "slug": "contest-participation-rate",
    "ordered": true,
    "ddl": "CREATE TABLE Users (user_id INT PRIMARY KEY, user_name TEXT);\nCREATE TABLE Register (contest_id INT, user_id INT, PRIMARY KEY (contest_id, user_id), FOREIGN KEY (user_id) REFERENCES Users(user_id));",
    "verifiedSolution": "SELECT r.contest_id,\n       ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM Users), 2) AS percentage\nFROM Register r\nGROUP BY r.contest_id\nORDER BY percentage DESC, r.contest_id ASC;",
    "solutionExplanation": "Grouping Register by contest_id counts how many distinct users signed up for each contest, because (contest_id, user_id) is already unique. Multiplying by 100.0 instead of integer 100 forces decimal/floating-point division so fractions like 2/3 become 66.67 rather than truncating to 0. The scalar subquery fetches the total user base once to serve as the denominator for every contest.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Users (user_id, user_name) VALUES (6, 'Alice'), (2, 'Bob'), (7, 'Alex');\nINSERT INTO Register (contest_id, user_id) VALUES (215, 6), (209, 2), (208, 2), (210, 6), (208, 6), (209, 7), (209, 6), (215, 7), (208, 7), (210, 2), (207, 2), (210, 7);",
        "expectedColumns": [
          "contest_id",
          "percentage"
        ],
        "expectedRows": [
          [
            208,
            100
          ],
          [
            209,
            100
          ],
          [
            210,
            100
          ],
          [
            215,
            66.67
          ],
          [
            207,
            33.33
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "contest_id",
          "percentage"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Users (user_id, user_name) VALUES (6, 'Alice'), (2, 'Bob');\nINSERT INTO Register (contest_id, user_id) VALUES (215, 6), (209, 2), (208, 2), (210, 6), (208, 6), (209, 7), (209, 6), (215, 7);",
        "expectedColumns": [
          "contest_id",
          "percentage"
        ],
        "expectedRows": [
          [
            209,
            150
          ],
          [
            208,
            100
          ],
          [
            215,
            100
          ],
          [
            210,
            50
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Users (user_id, user_name) VALUES (7, 'Alex'), (2, 'Bob'), (6, 'Alice');\nINSERT INTO Register (contest_id, user_id) VALUES (210, 7), (207, 2), (210, 2), (208, 7), (215, 7), (209, 6), (209, 7), (208, 6), (210, 6), (208, 2), (209, 2), (215, 6);",
        "expectedColumns": [
          "contest_id",
          "percentage"
        ],
        "expectedRows": [
          [
            208,
            100
          ],
          [
            209,
            100
          ],
          [
            210,
            100
          ],
          [
            215,
            66.67
          ],
          [
            207,
            33.33
          ]
        ]
      }
    ]
  },
  "most-experienced-employees-in-each-project": {
    "slug": "most-experienced-employees-in-each-project",
    "ordered": true,
    "ddl": "CREATE TABLE Employee (employee_id INT PRIMARY KEY, name TEXT, experience_years INT NOT NULL);\nCREATE TABLE Project (project_id INT, employee_id INT, PRIMARY KEY (project_id, employee_id), FOREIGN KEY (employee_id) REFERENCES Employee(employee_id));",
    "verifiedSolution": "WITH ranked AS (\n    SELECT p.project_id,\n           p.employee_id,\n           RANK() OVER (\n               PARTITION BY p.project_id\n               ORDER BY e.experience_years DESC\n           ) AS rnk\n    FROM Project p\n    JOIN Employee e ON p.employee_id = e.employee_id\n)\nSELECT project_id, employee_id\nFROM ranked\nWHERE rnk = 1\nORDER BY project_id ASC, employee_id ASC;",
    "solutionExplanation": "Joining Project with Employee attaches each team member's experience_years to their project row. RANK() partitioned by project_id and sorted descending assigns rank 1 to the highest experience value on each project—and gives rank 1 to every employee tied at that maximum. Filtering WHERE rnk = 1 in the outer query keeps all top-experience employees per project without losing ties.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Khaled', 3), (2, 'Ali', 2), (3, 'John', 3), (4, 'Doe', 2);\nINSERT INTO Project (project_id, employee_id) VALUES (1, 1), (1, 2), (1, 3), (2, 1), (2, 4);",
        "expectedColumns": [
          "project_id",
          "employee_id"
        ],
        "expectedRows": [
          [
            1,
            1
          ],
          [
            1,
            3
          ],
          [
            2,
            1
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "project_id",
          "employee_id"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Khaled', 3), (2, 'Ali', 2), (3, 'John', 3);\nINSERT INTO Project (project_id, employee_id) VALUES (1, 1), (1, 2), (1, 3);",
        "expectedColumns": [
          "project_id",
          "employee_id"
        ],
        "expectedRows": [
          [
            1,
            1
          ],
          [
            1,
            3
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Doe', 2), (3, 'John', 3), (2, 'Ali', 2), (1, 'Khaled', 3);\nINSERT INTO Project (project_id, employee_id) VALUES (2, 4), (2, 1), (1, 3), (1, 2), (1, 1);",
        "expectedColumns": [
          "project_id",
          "employee_id"
        ],
        "expectedRows": [
          [
            1,
            1
          ],
          [
            1,
            3
          ],
          [
            2,
            1
          ]
        ]
      }
    ]
  },
  "available-seat-streaks": {
    "slug": "available-seat-streaks",
    "ordered": true,
    "ddl": "CREATE TABLE Cinema (seat_id INT PRIMARY KEY, free INT NOT NULL);",
    "verifiedSolution": "SELECT DISTINCT c1.seat_id\nFROM Cinema c1\nJOIN Cinema c2\n  ON ABS(c1.seat_id - c2.seat_id) = 1\nWHERE c1.free = 1\n  AND c2.free = 1\nORDER BY c1.seat_id ASC;",
    "solutionExplanation": "The self-join pairs every seat c1 with its immediate neighbor c2 on either the left or the right using ABS(c1.seat_id - c2.seat_id) = 1. Filtering both c1.free = 1 and c2.free = 1 keeps only free seats that have at least one adjacent free seat, excluding isolated seats like seat 1. DISTINCT prevents middle seats (such as seat 4, which touches both 3 and 5) from appearing twice.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Cinema (seat_id, free) VALUES (1, 1), (2, 0), (3, 1), (4, 1), (5, 1);",
        "expectedColumns": [
          "seat_id"
        ],
        "expectedRows": [
          [
            3
          ],
          [
            4
          ],
          [
            5
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "seat_id"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Cinema (seat_id, free) VALUES (1, 1), (2, 0), (3, 1);",
        "expectedColumns": [
          "seat_id"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Cinema (seat_id, free) VALUES (5, 1), (4, 1), (3, 1), (2, 0), (1, 1);",
        "expectedColumns": [
          "seat_id"
        ],
        "expectedRows": [
          [
            3
          ],
          [
            4
          ],
          [
            5
          ]
        ]
      }
    ]
  },
  "combine-sales-records-without-deduplication": {
    "slug": "combine-sales-records-without-deduplication",
    "ordered": true,
    "ddl": "CREATE TABLE DomesticSales (sale_id INT PRIMARY KEY, sale_date TEXT, amount INT);\nCREATE TABLE InternationalSales (sale_id INT PRIMARY KEY, sale_date TEXT, amount INT);",
    "verifiedSolution": "SELECT sale_id, sale_date, amount\nFROM DomesticSales\nUNION ALL\nSELECT sale_id, sale_date, amount\nFROM InternationalSales\nORDER BY sale_id ASC, sale_date ASC, amount ASC;",
    "solutionExplanation": "UNION ALL stacks the result sets of both SELECT queries while preserving every row, including exact duplicates like sale 2. By contrast, plain UNION performs an extra sort or hash step to strip duplicate rows, which would hide cross-system entries needed for the audit. The single ORDER BY at the end sorts the combined output across all three columns.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO DomesticSales (sale_id, sale_date, amount) VALUES (1, '2023-01-05', 500), (2, '2023-01-06', 300);\nINSERT INTO InternationalSales (sale_id, sale_date, amount) VALUES (2, '2023-01-06', 300), (3, '2023-01-07', 700);",
        "expectedColumns": [
          "sale_id",
          "sale_date",
          "amount"
        ],
        "expectedRows": [
          [
            1,
            "2023-01-05",
            500
          ],
          [
            2,
            "2023-01-06",
            300
          ],
          [
            2,
            "2023-01-06",
            300
          ],
          [
            3,
            "2023-01-07",
            700
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "sale_id",
          "sale_date",
          "amount"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO DomesticSales (sale_id, sale_date, amount) VALUES (1, '2023-01-05', 500), (2, '2023-01-06', 300);\nINSERT INTO InternationalSales (sale_id, sale_date, amount) VALUES (2, '2023-01-06', 300), (3, '2023-01-07', 700);",
        "expectedColumns": [
          "sale_id",
          "sale_date",
          "amount"
        ],
        "expectedRows": [
          [
            1,
            "2023-01-05",
            500
          ],
          [
            2,
            "2023-01-06",
            300
          ],
          [
            2,
            "2023-01-06",
            300
          ],
          [
            3,
            "2023-01-07",
            700
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO DomesticSales (sale_id, sale_date, amount) VALUES (2, '2023-01-06', 300), (1, '2023-01-05', 500);\nINSERT INTO InternationalSales (sale_id, sale_date, amount) VALUES (3, '2023-01-07', 700), (2, '2023-01-06', 300);",
        "expectedColumns": [
          "sale_id",
          "sale_date",
          "amount"
        ],
        "expectedRows": [
          [
            1,
            "2023-01-05",
            500
          ],
          [
            2,
            "2023-01-06",
            300
          ],
          [
            2,
            "2023-01-06",
            300
          ],
          [
            3,
            "2023-01-07",
            700
          ]
        ]
      }
    ]
  },
  "track-continuous-periods-of-task-failures-and-successes": {
    "slug": "track-continuous-periods-of-task-failures-and-successes",
    "ordered": true,
    "ddl": "CREATE TABLE Failed (fail_date TEXT PRIMARY KEY);\nCREATE TABLE Succeeded (success_date TEXT PRIMARY KEY);",
    "verifiedSolution": "WITH all_days AS (\n    SELECT fail_date AS log_date, 'failed' AS period_state\n    FROM Failed\n    WHERE fail_date BETWEEN '2019-01-01' AND '2019-12-31'\n    UNION ALL\n    SELECT success_date AS log_date, 'succeeded' AS period_state\n    FROM Succeeded\n    WHERE success_date BETWEEN '2019-01-01' AND '2019-12-31'\n),\ngrouped AS (\n    SELECT period_state,\n           log_date,\n           ROW_NUMBER() OVER (ORDER BY log_date)\n             - ROW_NUMBER() OVER (PARTITION BY period_state ORDER BY log_date) AS grp\n    FROM all_days\n)\nSELECT period_state,\n       MIN(log_date) AS start_date,\n       MAX(log_date) AS end_date\nFROM grouped\nGROUP BY period_state, grp\nORDER BY start_date ASC;",
    "solutionExplanation": "First, all_days merges both tables with UNION ALL and filters to 2019 so 2018 records are ignored. Subtracting a row's within-state sequence number from its overall chronological sequence number yields a constant value grp across every uninterrupted run of the same state—effectively counting how many opposite-state days came earlier. Grouping by (period_state, grp) and taking MIN and MAX dates produces each interval cleanly without dialect-specific date math (note: if missing calendar days could split a run, subtract the within-state row number from log_date as days instead).",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Failed (fail_date) VALUES ('2018-12-28'), ('2018-12-29'), ('2019-01-04'), ('2019-01-05');\nINSERT INTO Succeeded (success_date) VALUES ('2018-12-30'), ('2018-12-31'), ('2019-01-01'), ('2019-01-02'), ('2019-01-03'), ('2019-01-06');",
        "expectedColumns": [
          "period_state",
          "start_date",
          "end_date"
        ],
        "expectedRows": [
          [
            "succeeded",
            "2019-01-01",
            "2019-01-03"
          ],
          [
            "failed",
            "2019-01-04",
            "2019-01-05"
          ],
          [
            "succeeded",
            "2019-01-06",
            "2019-01-06"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "period_state",
          "start_date",
          "end_date"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Failed (fail_date) VALUES ('2018-12-28'), ('2018-12-29'), ('2019-01-04');\nINSERT INTO Succeeded (success_date) VALUES ('2018-12-30'), ('2018-12-31'), ('2019-01-01'), ('2019-01-02');",
        "expectedColumns": [
          "period_state",
          "start_date",
          "end_date"
        ],
        "expectedRows": [
          [
            "succeeded",
            "2019-01-01",
            "2019-01-02"
          ],
          [
            "failed",
            "2019-01-04",
            "2019-01-04"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Failed (fail_date) VALUES ('2019-01-05'), ('2019-01-04'), ('2018-12-29'), ('2018-12-28');\nINSERT INTO Succeeded (success_date) VALUES ('2019-01-06'), ('2019-01-03'), ('2019-01-02'), ('2019-01-01'), ('2018-12-31'), ('2018-12-30');",
        "expectedColumns": [
          "period_state",
          "start_date",
          "end_date"
        ],
        "expectedRows": [
          [
            "succeeded",
            "2019-01-01",
            "2019-01-03"
          ],
          [
            "failed",
            "2019-01-04",
            "2019-01-05"
          ],
          [
            "succeeded",
            "2019-01-06",
            "2019-01-06"
          ]
        ]
      }
    ]
  },
  "find-salaries-outside-the-expected-range": {
    "slug": "find-salaries-outside-the-expected-range",
    "ordered": false,
    "ddl": "CREATE TABLE Employees (emp_id INT PRIMARY KEY, name TEXT, salary INT);",
    "verifiedSolution": "SELECT emp_id, name, salary\nFROM Employees\nWHERE salary NOT BETWEEN 30000 AND 80000;",
    "solutionExplanation": "In SQL, BETWEEN is inclusive on both endpoints, so NOT BETWEEN 30000 AND 80000 keeps only salaries strictly below 30,000 or strictly above 80,000. Boundary salaries like Neha's 30,000 are therefore excluded. This is equivalent to WHERE salary < 30000 OR salary > 80000, and in both forms any row with a NULL salary is filtered out.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Employees (emp_id, name, salary) VALUES (1, 'Aarav', 25000), (2, 'Neha', 30000), (3, 'Rohan', 50000), (4, 'Meera', 85000);",
        "expectedColumns": [
          "emp_id",
          "name",
          "salary"
        ],
        "expectedRows": [
          [
            1,
            "Aarav",
            25000
          ],
          [
            4,
            "Meera",
            85000
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "emp_id",
          "name",
          "salary"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (emp_id, name, salary) VALUES (1, 'Aarav', 25000), (2, 'Neha', 30000), (3, 'Rohan', 50000);",
        "expectedColumns": [
          "emp_id",
          "name",
          "salary"
        ],
        "expectedRows": [
          [
            1,
            "Aarav",
            25000
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (emp_id, name, salary) VALUES (4, 'Meera', 85000), (3, 'Rohan', 50000), (2, 'Neha', 30000), (1, 'Aarav', 25000);",
        "expectedColumns": [
          "emp_id",
          "name",
          "salary"
        ],
        "expectedRows": [
          [
            4,
            "Meera",
            85000
          ],
          [
            1,
            "Aarav",
            25000
          ]
        ]
      }
    ]
  },
  "highest-non-repeating-number": {
    "slug": "highest-non-repeating-number",
    "ordered": false,
    "ddl": "CREATE TABLE MyNumbers (num INT);",
    "verifiedSolution": "SELECT MAX(num) AS num\nFROM (\n    SELECT num\n    FROM MyNumbers\n    GROUP BY num\n    HAVING COUNT(*) = 1\n) AS single_nums;",
    "solutionExplanation": "The inner query groups rows by num and uses HAVING COUNT(*) = 1 to keep only values occurring exactly once (here 1, 4, 5, and 6). Wrapping that result in MAX(num) picks the largest unique number. Crucially, unlike ORDER BY num DESC LIMIT 1, an aggregate MAX() over an empty subquery still returns one row containing NULL when no unique number exists.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO MyNumbers (num) VALUES (8), (8), (3), (3), (1), (4), (5), (6);",
        "expectedColumns": [
          "num"
        ],
        "expectedRows": [
          [
            6
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "num"
        ],
        "expectedRows": [
          [
            null
          ]
        ]
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO MyNumbers (num) VALUES (8), (8), (3), (3), (1);",
        "expectedColumns": [
          "num"
        ],
        "expectedRows": [
          [
            1
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO MyNumbers (num) VALUES (6), (5), (4), (1), (3), (3), (8), (8);",
        "expectedColumns": [
          "num"
        ],
        "expectedRows": [
          [
            6
          ]
        ]
      }
    ]
  },
  "profitable-customers-in-2021": {
    "slug": "profitable-customers-in-2021",
    "ordered": false,
    "ddl": "CREATE TABLE Customers (customer_id INT, year INT, revenue INT, PRIMARY KEY (customer_id, year));",
    "verifiedSolution": "SELECT customer_id\nFROM Customers\nWHERE year = 2021\n  AND revenue > 0;",
    "solutionExplanation": "The WHERE clause checks two conditions together: the row must belong to year 2021 and its revenue must be strictly greater than 0, excluding negative, zero, and other-year records. Because (customer_id, year) is a composite primary key, each customer appears at most once for 2021, so no DISTINCT or GROUP BY is needed.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2018, 50), (1, 2021, 30), (1, 2020, 70), (2, 2021, -50), (3, 2018, 10), (3, 2016, 50), (4, 2021, 20);",
        "expectedColumns": [
          "customer_id"
        ],
        "expectedRows": [
          [
            1
          ],
          [
            4
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "customer_id"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Customers (customer_id, year, revenue) VALUES (1, 2018, 50), (1, 2021, 30), (1, 2020, 70), (2, 2021, -50), (3, 2018, 10);",
        "expectedColumns": [
          "customer_id"
        ],
        "expectedRows": [
          [
            1
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Customers (customer_id, year, revenue) VALUES (4, 2021, 20), (3, 2016, 50), (3, 2018, 10), (2, 2021, -50), (1, 2020, 70), (1, 2021, 30), (1, 2018, 50);",
        "expectedColumns": [
          "customer_id"
        ],
        "expectedRows": [
          [
            4
          ],
          [
            1
          ]
        ]
      }
    ]
  },
  "apples-vs-oranges": {
    "slug": "apples-vs-oranges",
    "ordered": true,
    "ddl": "CREATE TABLE Sales (sale_date TEXT, fruit TEXT CHECK (fruit IN ('apples', 'oranges')), sold_num INT, PRIMARY KEY (sale_date, fruit));",
    "verifiedSolution": "SELECT sale_date,\n       SUM(CASE WHEN fruit = 'apples' THEN sold_num ELSE 0 END)\n         - SUM(CASE WHEN fruit = 'oranges' THEN sold_num ELSE 0 END) AS diff\nFROM Sales\nGROUP BY sale_date\nORDER BY sale_date ASC;",
    "solutionExplanation": "Grouping by sale_date combines the apple and orange entries for each day into one output row. Conditional aggregation with SUM(CASE WHEN ...) totals apples and oranges separately, then subtracts oranges from apples to produce diff (positive when apples lead, negative when oranges lead). Unlike a self-join, this approach still outputs the right total even if one fruit has no row on a given date.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-01', 'apples', 10), ('2020-05-01', 'oranges', 8), ('2020-05-02', 'apples', 15), ('2020-05-02', 'oranges', 15), ('2020-05-03', 'apples', 20), ('2020-05-03', 'oranges', 0), ('2020-05-04', 'apples', 15), ('2020-05-04', 'oranges', 16);",
        "expectedColumns": [
          "sale_date",
          "diff"
        ],
        "expectedRows": [
          [
            "2020-05-01",
            2
          ],
          [
            "2020-05-02",
            0
          ],
          [
            "2020-05-03",
            20
          ],
          [
            "2020-05-04",
            -1
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "sale_date",
          "diff"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-01', 'apples', 10), ('2020-05-01', 'oranges', 8), ('2020-05-02', 'apples', 15), ('2020-05-02', 'oranges', 15), ('2020-05-03', 'apples', 20);",
        "expectedColumns": [
          "sale_date",
          "diff"
        ],
        "expectedRows": [
          [
            "2020-05-01",
            2
          ],
          [
            "2020-05-02",
            0
          ],
          [
            "2020-05-03",
            20
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Sales (sale_date, fruit, sold_num) VALUES ('2020-05-04', 'oranges', 16), ('2020-05-04', 'apples', 15), ('2020-05-03', 'oranges', 0), ('2020-05-03', 'apples', 20), ('2020-05-02', 'oranges', 15), ('2020-05-02', 'apples', 15), ('2020-05-01', 'oranges', 8), ('2020-05-01', 'apples', 10);",
        "expectedColumns": [
          "sale_date",
          "diff"
        ],
        "expectedRows": [
          [
            "2020-05-01",
            2
          ],
          [
            "2020-05-02",
            0
          ],
          [
            "2020-05-03",
            20
          ],
          [
            "2020-05-04",
            -1
          ]
        ]
      }
    ]
  },
  "most-frequently-ordered-product-s-for-each-customer": {
    "slug": "most-frequently-ordered-product-s-for-each-customer",
    "ordered": true,
    "ddl": "CREATE TABLE Clients (client_id INT PRIMARY KEY, name TEXT);\nCREATE TABLE Items (item_id INT PRIMARY KEY, item_name TEXT, price INT);\nCREATE TABLE Purchases (purchase_id INT PRIMARY KEY, purchase_date TEXT, client_id INT, item_id INT, FOREIGN KEY (client_id) REFERENCES Clients(client_id), FOREIGN KEY (item_id) REFERENCES Items(item_id));",
    "verifiedSolution": "WITH item_counts AS (\n    SELECT client_id,\n           item_id,\n           RANK() OVER (\n               PARTITION BY client_id\n               ORDER BY COUNT(*) DESC\n           ) AS rnk\n    FROM Purchases\n    GROUP BY client_id, item_id\n)\nSELECT ic.client_id,\n       ic.item_id,\n       i.item_name\nFROM item_counts ic\nJOIN Items i ON ic.item_id = i.item_id\nWHERE ic.rnk = 1\nORDER BY ic.client_id ASC, ic.item_id ASC;",
    "solutionExplanation": "Inside the CTE, GROUP BY client_id, item_id computes how many times each client purchased each item, and because window functions run after grouping, RANK() can order directly by COUNT(*) DESC within each client partition. Clients with no purchases (like Eva) never appear in Purchases and are naturally omitted. Filtering WHERE rnk = 1 preserves all tied favorites (like Bella's three items), and joining Items brings in item_name.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Clients (client_id, name) VALUES (1, 'Andrew'), (2, 'Bella'), (3, 'Chris'), (4, 'David'), (5, 'Eva');\nINSERT INTO Items (item_id, item_name, price) VALUES (1, 'Laptop', 1200), (2, 'Phone', 800), (3, 'Tablet', 600), (4, 'Headphones', 150);\nINSERT INTO Purchases (purchase_id, purchase_date, client_id, item_id) VALUES (1, '2021-07-31', 1, 1), (2, '2021-07-30', 2, 2), (3, '2021-08-29', 3, 3), (4, '2021-07-29', 4, 1), (5, '2021-06-10', 1, 2), (6, '2021-08-01', 2, 1), (7, '2021-08-01', 3, 3), (8, '2021-08-03', 1, 2), (9, '2021-08-07', 2, 3), (10, '2021-07-15', 1, 2);",
        "expectedColumns": [
          "client_id",
          "item_id",
          "item_name"
        ],
        "expectedRows": [
          [
            1,
            2,
            "Phone"
          ],
          [
            2,
            1,
            "Laptop"
          ],
          [
            2,
            2,
            "Phone"
          ],
          [
            2,
            3,
            "Tablet"
          ],
          [
            3,
            3,
            "Tablet"
          ],
          [
            4,
            1,
            "Laptop"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "client_id",
          "item_id",
          "item_name"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Clients (client_id, name) VALUES (1, 'Andrew'), (2, 'Bella'), (3, 'Chris');\nINSERT INTO Items (item_id, item_name, price) VALUES (1, 'Laptop', 1200), (2, 'Phone', 800), (3, 'Tablet', 600);\nINSERT INTO Purchases (purchase_id, purchase_date, client_id, item_id) VALUES (1, '2021-07-31', 1, 1), (2, '2021-07-30', 2, 2), (3, '2021-08-29', 3, 3), (4, '2021-07-29', 4, 1), (5, '2021-06-10', 1, 2), (6, '2021-08-01', 2, 1);",
        "expectedColumns": [
          "client_id",
          "item_id",
          "item_name"
        ],
        "expectedRows": [
          [
            1,
            1,
            "Laptop"
          ],
          [
            1,
            2,
            "Phone"
          ],
          [
            2,
            1,
            "Laptop"
          ],
          [
            2,
            2,
            "Phone"
          ],
          [
            3,
            3,
            "Tablet"
          ],
          [
            4,
            1,
            "Laptop"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Clients (client_id, name) VALUES (5, 'Eva'), (4, 'David'), (3, 'Chris'), (2, 'Bella'), (1, 'Andrew');\nINSERT INTO Items (item_id, item_name, price) VALUES (4, 'Headphones', 150), (3, 'Tablet', 600), (2, 'Phone', 800), (1, 'Laptop', 1200);\nINSERT INTO Purchases (purchase_id, purchase_date, client_id, item_id) VALUES (10, '2021-07-15', 1, 2), (9, '2021-08-07', 2, 3), (8, '2021-08-03', 1, 2), (7, '2021-08-01', 3, 3), (6, '2021-08-01', 2, 1), (5, '2021-06-10', 1, 2), (4, '2021-07-29', 4, 1), (3, '2021-08-29', 3, 3), (2, '2021-07-30', 2, 2), (1, '2021-07-31', 1, 1);",
        "expectedColumns": [
          "client_id",
          "item_id",
          "item_name"
        ],
        "expectedRows": [
          [
            1,
            2,
            "Phone"
          ],
          [
            2,
            1,
            "Laptop"
          ],
          [
            2,
            2,
            "Phone"
          ],
          [
            2,
            3,
            "Tablet"
          ],
          [
            3,
            3,
            "Tablet"
          ],
          [
            4,
            1,
            "Laptop"
          ]
        ]
      }
    ]
  },
  "kid-friendly-movies-in-last-month": {
    "slug": "kid-friendly-movies-in-last-month",
    "ordered": false,
    "ddl": "CREATE TABLE Content (content_id INT PRIMARY KEY, title TEXT, Kids_content TEXT CHECK (Kids_content IN ('Y', 'N')), content_type TEXT);\nCREATE TABLE TVProgram (program_date TEXT, content_id INT, channel TEXT, PRIMARY KEY (program_date, content_id), FOREIGN KEY (content_id) REFERENCES Content(content_id));",
    "verifiedSolution": "SELECT DISTINCT c.title\nFROM TVProgram t\nJOIN Content c ON t.content_id = c.content_id\nWHERE c.Kids_content = 'Y'\n  AND c.content_type = 'Movies'\n  AND t.program_date >= '2020-06-01'\n  AND t.program_date < '2020-07-01';",
    "solutionExplanation": "The inner join links each broadcast to its catalog entry, and WHERE filters for kid-friendly movies aired during June 2020. Using a half-open interval (>= '2020-06-01' and < '2020-07-01') captures late-night airings on June 30 that BETWEEN '2020-06-01' AND '2020-06-30' would silently miss on datetime columns. DISTINCT ensures a movie shown multiple times in June appears only once.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES (1, 'Cheatcode Movie', 'N', 'Movies'), (2, 'Alg. for Kids', 'Y', 'Series'), (3, 'Database Sols', 'N', 'Series'), (4, 'Aladdin', 'Y', 'Movies'), (5, 'Cinderella', 'Y', 'Movies');\nINSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-10 08:00', 1, 'VC-Channel'), ('2020-05-11 12:00', 2, 'VC-Channel'), ('2020-06-12 12:00', 3, 'VC-Channel'), ('2020-05-13 14:00', 4, 'Disney Ch'), ('2020-06-18 14:00', 4, 'Disney Ch'), ('2020-07-15 16:00', 5, 'Disney Ch');",
        "expectedColumns": [
          "title"
        ],
        "expectedRows": [
          [
            "Aladdin"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "title"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES (1, 'Cheatcode Movie', 'N', 'Movies'), (2, 'Alg. for Kids', 'Y', 'Series'), (3, 'Database Sols', 'N', 'Series');\nINSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-06-10 08:00', 1, 'VC-Channel'), ('2020-05-11 12:00', 2, 'VC-Channel'), ('2020-06-12 12:00', 3, 'VC-Channel'), ('2020-05-13 14:00', 4, 'Disney Ch');",
        "expectedColumns": [
          "title"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Content (content_id, title, Kids_content, content_type) VALUES (5, 'Cinderella', 'Y', 'Movies'), (4, 'Aladdin', 'Y', 'Movies'), (3, 'Database Sols', 'N', 'Series'), (2, 'Alg. for Kids', 'Y', 'Series'), (1, 'Cheatcode Movie', 'N', 'Movies');\nINSERT INTO TVProgram (program_date, content_id, channel) VALUES ('2020-07-15 16:00', 5, 'Disney Ch'), ('2020-06-18 14:00', 4, 'Disney Ch'), ('2020-05-13 14:00', 4, 'Disney Ch'), ('2020-06-12 12:00', 3, 'VC-Channel'), ('2020-05-11 12:00', 2, 'VC-Channel'), ('2020-06-10 08:00', 1, 'VC-Channel');",
        "expectedColumns": [
          "title"
        ],
        "expectedRows": [
          [
            "Aladdin"
          ]
        ]
      }
    ]
  },
  "sales-analysis": {
    "slug": "sales-analysis",
    "ordered": false,
    "ddl": "CREATE TABLE Product (product_id INT PRIMARY KEY, product_name TEXT);\nCREATE TABLE Sales (sale_id INT, product_id INT, year INT, quantity INT, price INT, PRIMARY KEY (sale_id, year), FOREIGN KEY (product_id) REFERENCES Product(product_id));",
    "verifiedSolution": "SELECT p.product_name, s.year, s.price\nFROM Sales s\nJOIN Product p ON s.product_id = p.product_id;",
    "solutionExplanation": "An INNER JOIN matches each transaction row in Sales to its product metadata in Product using product_id. Selecting product_name, year, and price returns one line per sale—even when the same product sells in multiple years like Sony. Unsold catalog entries such as Dell have no match in Sales and are automatically excluded.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Product (product_id, product_name) VALUES (101, 'Sony'), (202, 'Lenovo'), (303, 'Dell');\nINSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 101, 2008, 10, 5000), (2, 101, 2009, 12, 5000), (3, 202, 2011, 15, 9000);",
        "expectedColumns": [
          "product_name",
          "year",
          "price"
        ],
        "expectedRows": [
          [
            "Sony",
            2008,
            5000
          ],
          [
            "Sony",
            2009,
            5000
          ],
          [
            "Lenovo",
            2011,
            9000
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "product_name",
          "year",
          "price"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Product (product_id, product_name) VALUES (101, 'Sony'), (202, 'Lenovo');\nINSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 101, 2008, 10, 5000), (2, 101, 2009, 12, 5000);",
        "expectedColumns": [
          "product_name",
          "year",
          "price"
        ],
        "expectedRows": [
          [
            "Sony",
            2008,
            5000
          ],
          [
            "Sony",
            2009,
            5000
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Product (product_id, product_name) VALUES (303, 'Dell'), (202, 'Lenovo'), (101, 'Sony');\nINSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 202, 2011, 15, 9000), (2, 101, 2009, 12, 5000), (1, 101, 2008, 10, 5000);",
        "expectedColumns": [
          "product_name",
          "year",
          "price"
        ],
        "expectedRows": [
          [
            "Lenovo",
            2011,
            9000
          ],
          [
            "Sony",
            2009,
            5000
          ],
          [
            "Sony",
            2008,
            5000
          ]
        ]
      }
    ]
  },
  "follow-up-game-activity": {
    "slug": "follow-up-game-activity",
    "ordered": false,
    "ddl": "CREATE TABLE Activity (player_id INT, device_id INT, event_date TEXT, games_played INT, PRIMARY KEY (player_id, event_date));",
    "verifiedSolution": "SELECT player_id,\n       event_date,\n       SUM(games_played) OVER (\n           PARTITION BY player_id\n           ORDER BY event_date\n           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\n       ) AS games_played_so_far\nFROM Activity;",
    "solutionExplanation": "SUM() used as a window function keeps every original login row instead of collapsing rows like GROUP BY would. PARTITION BY player_id resets the running total for each player, and ORDER BY event_date accumulates games chronologically. Adding ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW explicitly documents the cumulative frame from the player's first recorded day through the current row.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2016-03-01', 5), (1, 2, '2016-05-02', 6), (1, 3, '2017-06-25', 1), (3, 1, '2016-03-02', 0), (3, 4, '2018-07-03', 5);",
        "expectedColumns": [
          "player_id",
          "event_date",
          "games_played_so_far"
        ],
        "expectedRows": [
          [
            1,
            "2016-03-01",
            5
          ],
          [
            1,
            "2016-05-02",
            11
          ],
          [
            1,
            "2017-06-25",
            12
          ],
          [
            3,
            "2016-03-02",
            0
          ],
          [
            3,
            "2018-07-03",
            5
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "player_id",
          "event_date",
          "games_played_so_far"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2016-03-01', 5), (1, 2, '2016-05-02', 6), (1, 3, '2017-06-25', 1);",
        "expectedColumns": [
          "player_id",
          "event_date",
          "games_played_so_far"
        ],
        "expectedRows": [
          [
            1,
            "2016-03-01",
            5
          ],
          [
            1,
            "2016-05-02",
            11
          ],
          [
            1,
            "2017-06-25",
            12
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2018-07-03', 5), (3, 1, '2016-03-02', 0), (1, 3, '2017-06-25', 1), (1, 2, '2016-05-02', 6), (1, 2, '2016-03-01', 5);",
        "expectedColumns": [
          "player_id",
          "event_date",
          "games_played_so_far"
        ],
        "expectedRows": [
          [
            1,
            "2016-03-01",
            5
          ],
          [
            1,
            "2016-05-02",
            11
          ],
          [
            1,
            "2017-06-25",
            12
          ],
          [
            3,
            "2016-03-02",
            0
          ],
          [
            3,
            "2018-07-03",
            5
          ]
        ]
      }
    ]
  },
  "valid-triangle-check": {
    "slug": "valid-triangle-check",
    "ordered": false,
    "ddl": "CREATE TABLE Triangle (x INT, y INT, z INT, PRIMARY KEY (x, y, z));",
    "verifiedSolution": "SELECT x,\n       y,\n       z,\n       CASE\n           WHEN x + y > z AND x + z > y AND y + z > x THEN 'Yes'\n           ELSE 'No'\n       END AS triangle\nFROM Triangle;",
    "solutionExplanation": "By the triangle inequality theorem, three lengths form a valid triangle if and only if the sum of every pair strictly exceeds the third side. Checking all three pairs inside a standard CASE expression works across every major SQL engine, unlike vendor-specific IF(). Even zero or negative inputs are safely rejected because satisfying all three strict inequalities mathematically forces x > 0, y > 0, and z > 0.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Triangle (x, y, z) VALUES (13, 15, 30), (10, 20, 15);",
        "expectedColumns": [
          "x",
          "y",
          "z",
          "triangle"
        ],
        "expectedRows": [
          [
            13,
            15,
            30,
            "No"
          ],
          [
            10,
            20,
            15,
            "Yes"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "x",
          "y",
          "z",
          "triangle"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Triangle (x, y, z) VALUES (13, 15, 30), (10, 20, 15);",
        "expectedColumns": [
          "x",
          "y",
          "z",
          "triangle"
        ],
        "expectedRows": [
          [
            13,
            15,
            30,
            "No"
          ],
          [
            10,
            20,
            15,
            "Yes"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Triangle (x, y, z) VALUES (10, 20, 15), (13, 15, 30);",
        "expectedColumns": [
          "x",
          "y",
          "z",
          "triangle"
        ],
        "expectedRows": [
          [
            10,
            20,
            15,
            "Yes"
          ],
          [
            13,
            15,
            30,
            "No"
          ]
        ]
      }
    ]
  },
  "user-follower-count": {
    "slug": "user-follower-count",
    "ordered": true,
    "ddl": "CREATE TABLE Followers (user_id INT, follower_id INT, PRIMARY KEY (user_id, follower_id));",
    "verifiedSolution": "SELECT user_id,\n       COUNT(follower_id) AS followers_count\nFROM Followers\nGROUP BY user_id\nORDER BY user_id ASC;",
    "solutionExplanation": "GROUP BY user_id puts all follow rows targeting the same user into one group, and COUNT(follower_id) counts how many followers that user has. Because (user_id, follower_id) is unique and non-NULL, COUNT(follower_id) equals COUNT(*) without needing DISTINCT. ORDER BY user_id ASC ensures the summary is returned from lowest user ID to highest.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Followers (user_id, follower_id) VALUES (0, 1), (1, 0), (2, 0), (2, 1);",
        "expectedColumns": [
          "user_id",
          "followers_count"
        ],
        "expectedRows": [
          [
            0,
            1
          ],
          [
            1,
            1
          ],
          [
            2,
            2
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "user_id",
          "followers_count"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Followers (user_id, follower_id) VALUES (0, 1), (1, 0), (2, 0);",
        "expectedColumns": [
          "user_id",
          "followers_count"
        ],
        "expectedRows": [
          [
            0,
            1
          ],
          [
            1,
            1
          ],
          [
            2,
            1
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Followers (user_id, follower_id) VALUES (2, 1), (2, 0), (1, 0), (0, 1);",
        "expectedColumns": [
          "user_id",
          "followers_count"
        ],
        "expectedRows": [
          [
            0,
            1
          ],
          [
            1,
            1
          ],
          [
            2,
            2
          ]
        ]
      }
    ]
  },
  "swap-consecutive-seats": {
    "slug": "swap-consecutive-seats",
    "ordered": true,
    "ddl": "CREATE TABLE Seat (id INT PRIMARY KEY, student TEXT);",
    "verifiedSolution": "SELECT\n  CASE\n    WHEN id % 2 = 1 AND id = (SELECT MAX(id) FROM Seat) THEN id\n    WHEN id % 2 = 1 THEN id + 1\n    ELSE id - 1\n  END AS id,\n  student\nFROM Seat\nORDER BY id ASC;",
    "solutionExplanation": "The CASE expression reassigns each seat number in order from top to bottom. Checking the final odd seat first keeps an unpaired last student unchanged; every other odd seat shifts up by 1, and every even seat shifts down by 1. Ordering by the reassigned id produces the swapped seating chart (note: Oracle uses MOD(id, 2) instead of %).",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Seat (id, student) VALUES (1, 'Abbot'), (2, 'Doris'), (3, 'Emerson'), (4, 'Green'), (5, 'Jeames');",
        "expectedColumns": [
          "id",
          "student"
        ],
        "expectedRows": [
          [
            1,
            "Doris"
          ],
          [
            2,
            "Abbot"
          ],
          [
            3,
            "Green"
          ],
          [
            4,
            "Emerson"
          ],
          [
            5,
            "Jeames"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "id",
          "student"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Seat (id, student) VALUES (1, 'Abbot'), (2, 'Doris'), (3, 'Emerson');",
        "expectedColumns": [
          "id",
          "student"
        ],
        "expectedRows": [
          [
            1,
            "Doris"
          ],
          [
            2,
            "Abbot"
          ],
          [
            3,
            "Emerson"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Seat (id, student) VALUES (5, 'Jeames'), (4, 'Green'), (3, 'Emerson'), (2, 'Doris'), (1, 'Abbot');",
        "expectedColumns": [
          "id",
          "student"
        ],
        "expectedRows": [
          [
            1,
            "Doris"
          ],
          [
            2,
            "Abbot"
          ],
          [
            3,
            "Green"
          ],
          [
            4,
            "Emerson"
          ],
          [
            5,
            "Jeames"
          ]
        ]
      }
    ]
  },
  "exceeding-tweet-length": {
    "slug": "exceeding-tweet-length",
    "ordered": false,
    "ddl": "CREATE TABLE Tweet (tweet_id INT PRIMARY KEY, content TEXT);",
    "verifiedSolution": "SELECT tweet_id\nFROM Tweet\nWHERE LENGTH(content) > 15;",
    "solutionExplanation": "LENGTH(content) measures the size of each post, and filtering with > 15 keeps only tweets strictly longer than the limit (a 15-character tweet stays valid). Because content contains only ASCII characters, byte length and character length are identical. For multi-byte UTF-8 text in MySQL, prefer CHAR_LENGTH(content) so accented letters or emojis count as single characters.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Tweet (tweet_id, content) VALUES (1, 'Hello World!'), (2, 'This tweet has more than fifteen characters!');",
        "expectedColumns": [
          "tweet_id"
        ],
        "expectedRows": [
          [
            2
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "tweet_id"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Tweet (tweet_id, content) VALUES (1, 'Hello World!'), (2, 'This tweet has more than fifteen characters!');",
        "expectedColumns": [
          "tweet_id"
        ],
        "expectedRows": [
          [
            2
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Tweet (tweet_id, content) VALUES (2, 'This tweet has more than fifteen characters!'), (1, 'Hello World!');",
        "expectedColumns": [
          "tweet_id"
        ],
        "expectedRows": [
          [
            2
          ]
        ]
      }
    ]
  },
  "find-the-largest-window-between-user-visits": {
    "slug": "find-the-largest-window-between-user-visits",
    "ordered": true,
    "ddl": "CREATE TABLE UserVisits (user_id INT, visit_date TEXT);",
    "verifiedSolution": "WITH visit_gaps AS (\n  SELECT\n    user_id,\n    visit_date,\n    COALESCE(\n      LEAD(visit_date) OVER (PARTITION BY user_id ORDER BY visit_date),\n      '2021-01-01'\n    ) AS next_visit\n  FROM UserVisits\n)\nSELECT\n  user_id,\n  MAX(CAST(julianday(next_visit) - julianday(visit_date) AS INT)) AS biggest_window\nFROM visit_gaps\nGROUP BY user_id\nORDER BY user_id ASC;",
    "solutionExplanation": "LEAD() peeks at each user's next chronological visit date without needing a self-join, and COALESCE() fills in '2021-01-01' after the final visit. Duplicate same-day visits produce a 0-day gap, so they never distort MAX(). DATEDIFF() gives the day difference in MySQL (PostgreSQL uses next_visit - visit_date directly, and SQLite uses julianday subtraction).",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-11-28'), (1, '2020-10-20'), (1, '2020-12-03'), (2, '2020-10-05'), (2, '2020-12-09'), (3, '2020-11-11');",
        "expectedColumns": [
          "user_id",
          "biggest_window"
        ],
        "expectedRows": [
          [
            1,
            39
          ],
          [
            2,
            65
          ],
          [
            3,
            51
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "user_id",
          "biggest_window"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-11-28'), (1, '2020-10-20'), (1, '2020-12-03'), (2, '2020-10-05');",
        "expectedColumns": [
          "user_id",
          "biggest_window"
        ],
        "expectedRows": [
          [
            1,
            39
          ],
          [
            2,
            88
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-11-11'), (2, '2020-12-09'), (2, '2020-10-05'), (1, '2020-12-03'), (1, '2020-10-20'), (1, '2020-11-28');",
        "expectedColumns": [
          "user_id",
          "biggest_window"
        ],
        "expectedRows": [
          [
            1,
            39
          ],
          [
            2,
            65
          ],
          [
            3,
            51
          ]
        ]
      }
    ]
  },
  "students-enrolled-in-courses": {
    "slug": "students-enrolled-in-courses",
    "ordered": false,
    "ddl": "CREATE TABLE Students (student_id INT PRIMARY KEY, name TEXT);\nCREATE TABLE Enrollments (student_id INT, course TEXT);",
    "verifiedSolution": "SELECT name, course\nFROM Students\nNATURAL JOIN Enrollments;",
    "solutionExplanation": "NATURAL JOIN automatically performs an inner join on every column that shares the same name in both tables—here, student_id. Students without matching enrollment rows (such as Neha) are excluded. Outside exercises like this, prefer explicit INNER JOIN ... ON so adding a same-named column later cannot silently alter the join condition.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Students (student_id, name) VALUES (1, 'Aarav'), (2, 'Neha'), (3, 'Rohan');\nINSERT INTO Enrollments (student_id, course) VALUES (1, 'Math'), (1, 'Physics'), (3, 'Chemistry');",
        "expectedColumns": [
          "name",
          "course"
        ],
        "expectedRows": [
          [
            "Aarav",
            "Math"
          ],
          [
            "Aarav",
            "Physics"
          ],
          [
            "Rohan",
            "Chemistry"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "name",
          "course"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Students (student_id, name) VALUES (1, 'Aarav'), (2, 'Neha');\nINSERT INTO Enrollments (student_id, course) VALUES (1, 'Math'), (1, 'Physics');",
        "expectedColumns": [
          "name",
          "course"
        ],
        "expectedRows": [
          [
            "Aarav",
            "Math"
          ],
          [
            "Aarav",
            "Physics"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Students (student_id, name) VALUES (3, 'Rohan'), (2, 'Neha'), (1, 'Aarav');\nINSERT INTO Enrollments (student_id, course) VALUES (3, 'Chemistry'), (1, 'Physics'), (1, 'Math');",
        "expectedColumns": [
          "name",
          "course"
        ],
        "expectedRows": [
          [
            "Rohan",
            "Chemistry"
          ],
          [
            "Aarav",
            "Physics"
          ],
          [
            "Aarav",
            "Math"
          ]
        ]
      }
    ]
  },
  "merge-recent-orders-from-multiple-sources": {
    "slug": "merge-recent-orders-from-multiple-sources",
    "ordered": true,
    "ddl": "CREATE TABLE OnlineOrders (order_id INT PRIMARY KEY, order_date TEXT, amount INT);\nCREATE TABLE StoreOrders (order_id INT PRIMARY KEY, order_date TEXT, amount INT);",
    "verifiedSolution": "SELECT order_id, order_date, amount\nFROM OnlineOrders\nWHERE order_date >= '2023-01-01'\nUNION\nSELECT order_id, order_date, amount\nFROM StoreOrders\nWHERE order_date >= '2023-01-01'\nORDER BY amount DESC;",
    "solutionExplanation": "Each SELECT filters out orders earlier than '2023-01-01' before combining, keeping the merge step smaller. UNION (unlike UNION ALL) automatically removes exact duplicate rows that appear in both systems, such as order 3. A single ORDER BY at the very end sorts the combined output from highest amount to lowest.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO OnlineOrders (order_id, order_date, amount) VALUES (1, '2023-01-05', 500), (2, '2022-12-20', 300), (3, '2023-02-01', 700);\nINSERT INTO StoreOrders (order_id, order_date, amount) VALUES (3, '2023-02-01', 700), (4, '2023-03-10', 400);",
        "expectedColumns": [
          "order_id",
          "order_date",
          "amount"
        ],
        "expectedRows": [
          [
            3,
            "2023-02-01",
            700
          ],
          [
            1,
            "2023-01-05",
            500
          ],
          [
            4,
            "2023-03-10",
            400
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "order_id",
          "order_date",
          "amount"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO OnlineOrders (order_id, order_date, amount) VALUES (1, '2023-01-05', 500), (2, '2022-12-20', 300);\nINSERT INTO StoreOrders (order_id, order_date, amount) VALUES (3, '2023-02-01', 700), (4, '2023-03-10', 400);",
        "expectedColumns": [
          "order_id",
          "order_date",
          "amount"
        ],
        "expectedRows": [
          [
            3,
            "2023-02-01",
            700
          ],
          [
            1,
            "2023-01-05",
            500
          ],
          [
            4,
            "2023-03-10",
            400
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO OnlineOrders (order_id, order_date, amount) VALUES (3, '2023-02-01', 700), (2, '2022-12-20', 300), (1, '2023-01-05', 500);\nINSERT INTO StoreOrders (order_id, order_date, amount) VALUES (4, '2023-03-10', 400), (3, '2023-02-01', 700);",
        "expectedColumns": [
          "order_id",
          "order_date",
          "amount"
        ],
        "expectedRows": [
          [
            3,
            "2023-02-01",
            700
          ],
          [
            1,
            "2023-01-05",
            500
          ],
          [
            4,
            "2023-03-10",
            400
          ]
        ]
      }
    ]
  },
  "special-bonus-calculation": {
    "slug": "special-bonus-calculation",
    "ordered": true,
    "ddl": "CREATE TABLE Employees (employee_id INT PRIMARY KEY, name TEXT, salary INT);",
    "verifiedSolution": "SELECT\n  employee_id,\n  CASE\n    WHEN employee_id % 2 = 1 AND name NOT LIKE 'M%' THEN salary\n    ELSE 0\n  END AS bonus\nFROM Employees\nORDER BY employee_id ASC;",
    "solutionExplanation": "The CASE expression evaluates both eligibility rules for each row: employee_id % 2 = 1 checks for an odd ID, and name NOT LIKE 'M%' excludes names starting with M. Qualified employees receive their full salary, while all others fall into ELSE 0. Note that LIKE is case-sensitive in PostgreSQL by default, whereas MySQL and SQLite default to case-insensitive ASCII matching.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Employees (employee_id, name, salary) VALUES (2, 'Meir', 3000), (3, 'Michael', 3800), (7, 'Addilyn', 7400), (8, 'Juan', 6100), (9, 'Kannon', 7700);",
        "expectedColumns": [
          "employee_id",
          "bonus"
        ],
        "expectedRows": [
          [
            2,
            0
          ],
          [
            3,
            0
          ],
          [
            7,
            7400
          ],
          [
            8,
            0
          ],
          [
            9,
            7700
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "employee_id",
          "bonus"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (employee_id, name, salary) VALUES (2, 'Meir', 3000), (3, 'Michael', 3800), (7, 'Addilyn', 7400);",
        "expectedColumns": [
          "employee_id",
          "bonus"
        ],
        "expectedRows": [
          [
            2,
            0
          ],
          [
            3,
            0
          ],
          [
            7,
            7400
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (employee_id, name, salary) VALUES (9, 'Kannon', 7700), (8, 'Juan', 6100), (7, 'Addilyn', 7400), (3, 'Michael', 3800), (2, 'Meir', 3000);",
        "expectedColumns": [
          "employee_id",
          "bonus"
        ],
        "expectedRows": [
          [
            2,
            0
          ],
          [
            3,
            0
          ],
          [
            7,
            7400
          ],
          [
            8,
            0
          ],
          [
            9,
            7700
          ]
        ]
      }
    ]
  },
  "order-count-per-customer": {
    "slug": "order-count-per-customer",
    "ordered": false,
    "ddl": "CREATE TABLE Customers (customer_id INT PRIMARY KEY, name TEXT, country TEXT);\nCREATE TABLE Product (product_id INT PRIMARY KEY, description TEXT, price INT);\nCREATE TABLE Orders (order_id INT PRIMARY KEY, customer_id INT, product_id INT, order_date TEXT, quantity INT);",
    "verifiedSolution": "SELECT c.customer_id, c.name\nFROM Customers c\nJOIN Orders o ON c.customer_id = o.customer_id\nJOIN Product p ON o.product_id = p.product_id\nWHERE o.order_date >= '2020-06-01' AND o.order_date < '2020-08-01'\nGROUP BY c.customer_id, c.name\nHAVING\n  SUM(CASE WHEN o.order_date < '2020-07-01' THEN o.quantity * p.price ELSE 0 END) >= 100\n  AND SUM(CASE WHEN o.order_date >= '2020-07-01' THEN o.quantity * p.price ELSE 0 END) >= 100;",
    "solutionExplanation": "The WHERE clause first restricts rows to June and July 2020 using a half-open date range so indexes on order_date remain usable. Grouping by both customer_id and name lets HAVING compute separate monthly totals via conditional SUM(CASE ...). Both monthly conditions must hold, so customers spending $100+ in only one month are filtered out.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Customers (customer_id, name, country) VALUES (1, 'Winston', 'USA'), (2, 'Jonathan', 'Peru'), (3, 'Moustafa', 'Egypt');\nINSERT INTO Product (product_id, description, price) VALUES (10, 'Phone', 300), (20, 'T-Shirt', 10), (30, 'Book', 45), (40, 'Keychain', 2);\nINSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES (1, 1, 10, '2020-06-10', 1), (2, 1, 20, '2020-07-01', 1), (3, 1, 30, '2020-07-08', 2), (4, 2, 10, '2020-06-15', 2), (5, 2, 40, '2020-07-01', 10), (6, 3, 20, '2020-06-24', 2), (7, 3, 30, '2020-06-25', 2), (9, 3, 30, '2020-05-08', 3);",
        "expectedColumns": [
          "customer_id",
          "name"
        ],
        "expectedRows": [
          [
            1,
            "Winston"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "customer_id",
          "name"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Customers (customer_id, name, country) VALUES (1, 'Winston', 'USA'), (2, 'Jonathan', 'Peru');\nINSERT INTO Product (product_id, description, price) VALUES (10, 'Phone', 300), (20, 'T-Shirt', 10), (30, 'Book', 45);\nINSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES (1, 1, 10, '2020-06-10', 1), (2, 1, 20, '2020-07-01', 1), (3, 1, 30, '2020-07-08', 2), (4, 2, 10, '2020-06-15', 2), (5, 2, 40, '2020-07-01', 10);",
        "expectedColumns": [
          "customer_id",
          "name"
        ],
        "expectedRows": [
          [
            1,
            "Winston"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Customers (customer_id, name, country) VALUES (3, 'Moustafa', 'Egypt'), (2, 'Jonathan', 'Peru'), (1, 'Winston', 'USA');\nINSERT INTO Product (product_id, description, price) VALUES (40, 'Keychain', 2), (30, 'Book', 45), (20, 'T-Shirt', 10), (10, 'Phone', 300);\nINSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES (9, 3, 30, '2020-05-08', 3), (7, 3, 30, '2020-06-25', 2), (6, 3, 20, '2020-06-24', 2), (5, 2, 40, '2020-07-01', 10), (4, 2, 10, '2020-06-15', 2), (3, 1, 30, '2020-07-08', 2), (2, 1, 20, '2020-07-01', 1), (1, 1, 10, '2020-06-10', 1);",
        "expectedColumns": [
          "customer_id",
          "name"
        ],
        "expectedRows": [
          [
            1,
            "Winston"
          ]
        ]
      }
    ]
  },
  "find-quiet-students-in-all-exams": {
    "slug": "find-quiet-students-in-all-exams",
    "ordered": true,
    "ddl": "CREATE TABLE Student (student_id INT PRIMARY KEY, student_name TEXT);\nCREATE TABLE Exam (exam_id INT, student_id INT, score INT, PRIMARY KEY (exam_id, student_id));",
    "verifiedSolution": "WITH exam_bounds AS (\n  SELECT\n    exam_id,\n    student_id,\n    score,\n    MIN(score) OVER (PARTITION BY exam_id) AS min_score,\n    MAX(score) OVER (PARTITION BY exam_id) AS max_score\n  FROM Exam\n)\nSELECT s.student_id, s.student_name\nFROM Student s\nJOIN exam_bounds e ON s.student_id = e.student_id\nGROUP BY s.student_id, s.student_name\nHAVING SUM(CASE WHEN e.score = e.min_score OR e.score = e.max_score THEN 1 ELSE 0 END) = 0\nORDER BY s.student_id ASC;",
    "solutionExplanation": "The CTE attaches each exam's lowest and highest score to every row using windowed MIN() and MAX() in a single pass. An INNER JOIN with Student automatically excludes anyone who took zero exams (like Will). Grouping per student and requiring zero extreme-score flags handles ties and one-person exams accurately.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Student (student_id, student_name) VALUES (1, 'Daniel'), (2, 'Jade'), (3, 'Stella'), (4, 'Jonathan'), (5, 'Will');\nINSERT INTO Exam (exam_id, student_id, score) VALUES (10, 1, 70), (10, 2, 80), (10, 3, 90), (20, 1, 80), (30, 1, 70), (30, 3, 80), (30, 4, 90), (40, 1, 60), (40, 2, 70), (40, 4, 80);",
        "expectedColumns": [
          "student_id",
          "student_name"
        ],
        "expectedRows": [
          [
            2,
            "Jade"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "student_id",
          "student_name"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Student (student_id, student_name) VALUES (1, 'Daniel'), (2, 'Jade'), (3, 'Stella');\nINSERT INTO Exam (exam_id, student_id, score) VALUES (10, 1, 70), (10, 2, 80), (10, 3, 90), (20, 1, 80), (30, 1, 70), (30, 3, 80);",
        "expectedColumns": [
          "student_id",
          "student_name"
        ],
        "expectedRows": [
          [
            2,
            "Jade"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Student (student_id, student_name) VALUES (5, 'Will'), (4, 'Jonathan'), (3, 'Stella'), (2, 'Jade'), (1, 'Daniel');\nINSERT INTO Exam (exam_id, student_id, score) VALUES (40, 4, 80), (40, 2, 70), (40, 1, 60), (30, 4, 90), (30, 3, 80), (30, 1, 70), (20, 1, 80), (10, 3, 90), (10, 2, 80), (10, 1, 70);",
        "expectedColumns": [
          "student_id",
          "student_name"
        ],
        "expectedRows": [
          [
            2,
            "Jade"
          ]
        ]
      }
    ]
  },
  "latest-2020-login": {
    "slug": "latest-2020-login",
    "ordered": false,
    "ddl": "CREATE TABLE Logins (user_id INT, time_stamp TEXT, PRIMARY KEY (user_id, time_stamp));",
    "verifiedSolution": "SELECT user_id, MAX(time_stamp) AS last_stamp\nFROM Logins\nWHERE time_stamp >= '2020-01-01 00:00:00'\n  AND time_stamp < '2021-01-01 00:00:00'\nGROUP BY user_id;",
    "solutionExplanation": "The half-open interval captures every timestamp in 2020—including fractional seconds on December 31—without wrapping time_stamp in a function like YEAR(), so indexes stay usable across PostgreSQL, MySQL, and SQLite. Because WHERE filters before grouping, users with no 2020 logins (like user 14) drop out automatically, and MAX() returns the latest remaining timestamp per user.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Logins (user_id, time_stamp) VALUES (6, '2020-06-30 15:06:07'), (6, '2021-04-21 14:06:06'), (6, '2019-03-07 00:18:15'), (8, '2020-02-01 05:10:53'), (8, '2020-12-30 00:46:50'), (2, '2020-01-16 02:49:50'), (2, '2019-08-25 07:59:08'), (14, '2019-07-14 09:00:00'), (14, '2021-01-06 11:59:59');",
        "expectedColumns": [
          "user_id",
          "last_stamp"
        ],
        "expectedRows": [
          [
            2,
            "2020-01-16 02:49:50"
          ],
          [
            6,
            "2020-06-30 15:06:07"
          ],
          [
            8,
            "2020-12-30 00:46:50"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "user_id",
          "last_stamp"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Logins (user_id, time_stamp) VALUES (6, '2020-06-30 15:06:07'), (6, '2021-04-21 14:06:06'), (6, '2019-03-07 00:18:15'), (8, '2020-02-01 05:10:53'), (8, '2020-12-30 00:46:50'), (2, '2020-01-16 02:49:50');",
        "expectedColumns": [
          "user_id",
          "last_stamp"
        ],
        "expectedRows": [
          [
            2,
            "2020-01-16 02:49:50"
          ],
          [
            6,
            "2020-06-30 15:06:07"
          ],
          [
            8,
            "2020-12-30 00:46:50"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Logins (user_id, time_stamp) VALUES (14, '2021-01-06 11:59:59'), (14, '2019-07-14 09:00:00'), (2, '2019-08-25 07:59:08'), (2, '2020-01-16 02:49:50'), (8, '2020-12-30 00:46:50'), (8, '2020-02-01 05:10:53'), (6, '2019-03-07 00:18:15'), (6, '2021-04-21 14:06:06'), (6, '2020-06-30 15:06:07');",
        "expectedColumns": [
          "user_id",
          "last_stamp"
        ],
        "expectedRows": [
          [
            2,
            "2020-01-16 02:49:50"
          ],
          [
            6,
            "2020-06-30 15:06:07"
          ],
          [
            8,
            "2020-12-30 00:46:50"
          ]
        ]
      }
    ]
  },
  "updated-bank-balances": {
    "slug": "updated-bank-balances",
    "ordered": false,
    "ddl": "CREATE TABLE Users (account INT PRIMARY KEY, name TEXT UNIQUE);\nCREATE TABLE Transactions (trans_id INT PRIMARY KEY, account INT, amount INT, transacted_on TEXT);",
    "verifiedSolution": "SELECT u.name, SUM(t.amount) AS balance\nFROM Users u\nJOIN Transactions t ON u.account = t.account\nGROUP BY u.account, u.name\nHAVING SUM(t.amount) > 10000;",
    "solutionExplanation": "Joining Users and Transactions attaches each account owner's name to their signed transaction amounts. Grouping by both u.account and u.name follows strict ANSI SQL rules and prevents collisions even if names were not unique. HAVING SUM(t.amount) > 10000 filters out accounts after totaling, keeping only balances strictly above 10,000.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Users (account, name) VALUES (900001, 'Alice'), (900002, 'Bob'), (900003, 'Charlie');\nINSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 900001, 7000, '2020-08-01'), (2, 900001, 7000, '2020-09-01'), (3, 900001, -3000, '2020-09-02'), (4, 900002, 1000, '2020-09-12'), (5, 900003, 6000, '2020-08-07'), (6, 900003, 6000, '2020-09-07'), (7, 900003, -4000, '2020-09-11');",
        "expectedColumns": [
          "name",
          "balance"
        ],
        "expectedRows": [
          [
            "Alice",
            11000
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "name",
          "balance"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Users (account, name) VALUES (900001, 'Alice'), (900002, 'Bob');\nINSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 900001, 7000, '2020-08-01'), (2, 900001, 7000, '2020-09-01'), (3, 900001, -3000, '2020-09-02'), (4, 900002, 1000, '2020-09-12'), (5, 900003, 6000, '2020-08-07');",
        "expectedColumns": [
          "name",
          "balance"
        ],
        "expectedRows": [
          [
            "Alice",
            11000
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Users (account, name) VALUES (900003, 'Charlie'), (900002, 'Bob'), (900001, 'Alice');\nINSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (7, 900003, -4000, '2020-09-11'), (6, 900003, 6000, '2020-09-07'), (5, 900003, 6000, '2020-08-07'), (4, 900002, 1000, '2020-09-12'), (3, 900001, -3000, '2020-09-02'), (2, 900001, 7000, '2020-09-01'), (1, 900001, 7000, '2020-08-01');",
        "expectedColumns": [
          "name",
          "balance"
        ],
        "expectedRows": [
          [
            "Alice",
            11000
          ]
        ]
      }
    ]
  },
  "find-the-first-device-logged-in-by-each-player": {
    "slug": "find-the-first-device-logged-in-by-each-player",
    "ordered": true,
    "ddl": "CREATE TABLE Activity (player_id INT, device_id INT, event_date TEXT, games_played INT, PRIMARY KEY (player_id, event_date));",
    "verifiedSolution": "WITH ranked_activity AS (\n  SELECT\n    player_id,\n    device_id,\n    ROW_NUMBER() OVER (PARTITION BY player_id ORDER BY event_date ASC) AS rn\n  FROM Activity\n)\nSELECT player_id, device_id\nFROM ranked_activity\nWHERE rn = 1\nORDER BY player_id ASC, device_id ASC;",
    "solutionExplanation": "ROW_NUMBER() numbers each player's login records starting from 1 in chronological order. Because (player_id, event_date) is unique, each player has exactly one earliest date with rn = 1. Filtering WHERE rn = 1 cleanly returns both player_id and the associated device_id without an extra join back to Activity.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2016-03-01', 5), (1, 2, '2016-05-02', 6), (2, 3, '2017-06-25', 1), (3, 1, '2016-03-02', 0), (3, 4, '2018-07-03', 5);",
        "expectedColumns": [
          "player_id",
          "device_id"
        ],
        "expectedRows": [
          [
            1,
            2
          ],
          [
            2,
            3
          ],
          [
            3,
            1
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "player_id",
          "device_id"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2016-03-01', 5), (1, 2, '2016-05-02', 6), (2, 3, '2017-06-25', 1);",
        "expectedColumns": [
          "player_id",
          "device_id"
        ],
        "expectedRows": [
          [
            1,
            2
          ],
          [
            2,
            3
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2018-07-03', 5), (3, 1, '2016-03-02', 0), (2, 3, '2017-06-25', 1), (1, 2, '2016-05-02', 6), (1, 2, '2016-03-01', 5);",
        "expectedColumns": [
          "player_id",
          "device_id"
        ],
        "expectedRows": [
          [
            1,
            2
          ],
          [
            2,
            3
          ],
          [
            3,
            1
          ]
        ]
      }
    ]
  },
  "students-enrolled-in-non-existent-departments": {
    "slug": "students-enrolled-in-non-existent-departments",
    "ordered": false,
    "ddl": "CREATE TABLE Departments (id INT PRIMARY KEY, name TEXT);\nCREATE TABLE Students (id INT PRIMARY KEY, name TEXT, department_id INT);",
    "verifiedSolution": "SELECT s.id, s.name\nFROM Students s\nWHERE NOT EXISTS (\n  SELECT 1\n  FROM Departments d\n  WHERE d.id = s.department_id\n);",
    "solutionExplanation": "NOT EXISTS performs an anti-join check: it keeps a student row only when no row in Departments matches s.department_id. Unlike NOT IN, NOT EXISTS stays completely safe even if Departments.id were ever to contain a NULL value (which causes NOT IN to return zero rows). It also stops scanning Departments as soon as the first match is found.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Departments (id, name) VALUES (1, 'Electrical Engineering'), (7, 'Computer Engineering'), (13, 'Business Administration');\nINSERT INTO Students (id, name, department_id) VALUES (23, 'Alice', 1), (1, 'Bob', 7), (5, 'Jennifer', 13), (2, 'John', 14), (4, 'Jasmine', 77), (3, 'Steve', 74), (6, 'Luis', 1), (8, 'Jonathan', 7), (7, 'Daiana', 33), (11, 'Madelynn', 1);",
        "expectedColumns": [
          "id",
          "name"
        ],
        "expectedRows": [
          [
            2,
            "John"
          ],
          [
            4,
            "Jasmine"
          ],
          [
            3,
            "Steve"
          ],
          [
            7,
            "Daiana"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "id",
          "name"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Departments (id, name) VALUES (1, 'Electrical Engineering'), (7, 'Computer Engineering');\nINSERT INTO Students (id, name, department_id) VALUES (23, 'Alice', 1), (1, 'Bob', 7), (5, 'Jennifer', 13), (2, 'John', 14), (4, 'Jasmine', 77), (3, 'Steve', 74);",
        "expectedColumns": [
          "id",
          "name"
        ],
        "expectedRows": [
          [
            5,
            "Jennifer"
          ],
          [
            2,
            "John"
          ],
          [
            4,
            "Jasmine"
          ],
          [
            3,
            "Steve"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Departments (id, name) VALUES (13, 'Business Administration'), (7, 'Computer Engineering'), (1, 'Electrical Engineering');\nINSERT INTO Students (id, name, department_id) VALUES (11, 'Madelynn', 1), (7, 'Daiana', 33), (8, 'Jonathan', 7), (6, 'Luis', 1), (3, 'Steve', 74), (4, 'Jasmine', 77), (2, 'John', 14), (5, 'Jennifer', 13), (1, 'Bob', 7), (23, 'Alice', 1);",
        "expectedColumns": [
          "id",
          "name"
        ],
        "expectedRows": [
          [
            7,
            "Daiana"
          ],
          [
            3,
            "Steve"
          ],
          [
            4,
            "Jasmine"
          ],
          [
            2,
            "John"
          ]
        ]
      }
    ]
  },
  "crm-automotive-sales-analysis": {
    "slug": "crm-automotive-sales-analysis",
    "ordered": true,
    "ddl": "CREATE TABLE DailySales (date_id TEXT, make_name TEXT, lead_id INT, partner_id INT);",
    "verifiedSolution": "SELECT\n  date_id,\n  make_name,\n  COUNT(DISTINCT lead_id) AS unique_leads,\n  COUNT(DISTINCT partner_id) AS unique_partners\nFROM DailySales\nGROUP BY date_id, make_name\nORDER BY date_id ASC, make_name ASC;",
    "solutionExplanation": "GROUP BY collects all rows sharing the same date_id and car brand into one bucket. Inside each group, COUNT(DISTINCT ...) ignores repeated IDs (and any NULLs), counting each lead and partner only once. Sorting by date_id and make_name ensures a consistent chronological report across brands.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-08', 'toyota', 0, 1), ('2020-12-08', 'toyota', 1, 0), ('2020-12-08', 'toyota', 1, 2), ('2020-12-07', 'toyota', 0, 2), ('2020-12-07', 'toyota', 0, 1), ('2020-12-08', 'honda', 1, 2), ('2020-12-08', 'honda', 2, 1), ('2020-12-07', 'honda', 0, 1), ('2020-12-07', 'honda', 1, 2), ('2020-12-07', 'honda', 2, 1);",
        "expectedColumns": [
          "date_id",
          "make_name",
          "unique_leads",
          "unique_partners"
        ],
        "expectedRows": [
          [
            "2020-12-07",
            "honda",
            3,
            2
          ],
          [
            "2020-12-07",
            "toyota",
            1,
            2
          ],
          [
            "2020-12-08",
            "honda",
            2,
            2
          ],
          [
            "2020-12-08",
            "toyota",
            2,
            3
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "date_id",
          "make_name",
          "unique_leads",
          "unique_partners"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-08', 'toyota', 0, 1), ('2020-12-08', 'toyota', 1, 0), ('2020-12-08', 'toyota', 1, 2), ('2020-12-07', 'toyota', 0, 2), ('2020-12-07', 'toyota', 0, 1), ('2020-12-08', 'honda', 1, 2);",
        "expectedColumns": [
          "date_id",
          "make_name",
          "unique_leads",
          "unique_partners"
        ],
        "expectedRows": [
          [
            "2020-12-07",
            "toyota",
            1,
            2
          ],
          [
            "2020-12-08",
            "honda",
            1,
            1
          ],
          [
            "2020-12-08",
            "toyota",
            2,
            3
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO DailySales (date_id, make_name, lead_id, partner_id) VALUES ('2020-12-07', 'honda', 2, 1), ('2020-12-07', 'honda', 1, 2), ('2020-12-07', 'honda', 0, 1), ('2020-12-08', 'honda', 2, 1), ('2020-12-08', 'honda', 1, 2), ('2020-12-07', 'toyota', 0, 1), ('2020-12-07', 'toyota', 0, 2), ('2020-12-08', 'toyota', 1, 2), ('2020-12-08', 'toyota', 1, 0), ('2020-12-08', 'toyota', 0, 1);",
        "expectedColumns": [
          "date_id",
          "make_name",
          "unique_leads",
          "unique_partners"
        ],
        "expectedRows": [
          [
            "2020-12-07",
            "honda",
            3,
            2
          ],
          [
            "2020-12-07",
            "toyota",
            1,
            2
          ],
          [
            "2020-12-08",
            "honda",
            2,
            2
          ],
          [
            "2020-12-08",
            "toyota",
            2,
            3
          ]
        ]
      }
    ]
  },
  "employees-with-or-without-salary-records": {
    "slug": "employees-with-or-without-salary-records",
    "ordered": true,
    "ddl": "CREATE TABLE Employees (employee_id INT PRIMARY KEY, name TEXT);\nCREATE TABLE Salaries (employee_id INT PRIMARY KEY, salary INT);",
    "verifiedSolution": "SELECT\n  COALESCE(e.employee_id, s.employee_id) AS employee_id,\n  e.name,\n  s.salary\nFROM Employees e\nFULL OUTER JOIN Salaries s\n  ON e.employee_id = s.employee_id\nORDER BY employee_id ASC;",
    "solutionExplanation": "FULL OUTER JOIN keeps matched rows as well as unmatched rows from both Employees and Salaries, filling absent columns with NULL. COALESCE(e.employee_id, s.employee_id) ensures salary-only rows (like ID 4) still display their ID instead of NULL. MySQL does not support FULL OUTER JOIN natively, so there you combine a LEFT JOIN with a RIGHT JOIN using UNION.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Employees (employee_id, name) VALUES (1, 'Aarav'), (2, 'Neha'), (3, 'Rohan');\nINSERT INTO Salaries (employee_id, salary) VALUES (1, 50000), (4, 65000);",
        "expectedColumns": [
          "employee_id",
          "name",
          "salary"
        ],
        "expectedRows": [
          [
            1,
            "Aarav",
            50000
          ],
          [
            2,
            "Neha",
            null
          ],
          [
            3,
            "Rohan",
            null
          ],
          [
            4,
            null,
            65000
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "employee_id",
          "name",
          "salary"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (employee_id, name) VALUES (1, 'Aarav'), (2, 'Neha');\nINSERT INTO Salaries (employee_id, salary) VALUES (1, 50000), (4, 65000);",
        "expectedColumns": [
          "employee_id",
          "name",
          "salary"
        ],
        "expectedRows": [
          [
            1,
            "Aarav",
            50000
          ],
          [
            2,
            "Neha",
            null
          ],
          [
            4,
            null,
            65000
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (employee_id, name) VALUES (3, 'Rohan'), (2, 'Neha'), (1, 'Aarav');\nINSERT INTO Salaries (employee_id, salary) VALUES (4, 65000), (1, 50000);",
        "expectedColumns": [
          "employee_id",
          "name",
          "salary"
        ],
        "expectedRows": [
          [
            1,
            "Aarav",
            50000
          ],
          [
            2,
            "Neha",
            null
          ],
          [
            3,
            "Rohan",
            null
          ],
          [
            4,
            null,
            65000
          ]
        ]
      }
    ]
  },
  "employee-work-time-summary": {
    "slug": "employee-work-time-summary",
    "ordered": true,
    "ddl": "CREATE TABLE Employees (emp_id INT, event_day TEXT, in_time INT, out_time INT, PRIMARY KEY (emp_id, event_day, in_time));",
    "verifiedSolution": "SELECT\n  event_day AS day,\n  emp_id,\n  SUM(out_time - in_time) AS total_time\nFROM Employees\nGROUP BY event_day, emp_id\nORDER BY event_day ASC, emp_id ASC;",
    "solutionExplanation": "Each row represents one continuous stay lasting out_time - in_time minutes. Grouping by event_day and emp_id lets SUM() add up multiple visits on the same day into a single daily total. Aliasing event_day AS day and the sum AS total_time matches the requested output headers, while ORDER BY sorts chronologically and then by employee ID.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-11-28', 4, 32), (1, '2020-11-28', 55, 200), (1, '2020-12-03', 1, 42), (2, '2020-11-28', 3, 33), (2, '2020-12-09', 47, 74);",
        "expectedColumns": [
          "day",
          "emp_id",
          "total_time"
        ],
        "expectedRows": [
          [
            "2020-11-28",
            1,
            173
          ],
          [
            "2020-11-28",
            2,
            30
          ],
          [
            "2020-12-03",
            1,
            41
          ],
          [
            "2020-12-09",
            2,
            27
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "day",
          "emp_id",
          "total_time"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (1, '2020-11-28', 4, 32), (1, '2020-11-28', 55, 200), (1, '2020-12-03', 1, 42);",
        "expectedColumns": [
          "day",
          "emp_id",
          "total_time"
        ],
        "expectedRows": [
          [
            "2020-11-28",
            1,
            173
          ],
          [
            "2020-12-03",
            1,
            41
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (emp_id, event_day, in_time, out_time) VALUES (2, '2020-12-09', 47, 74), (2, '2020-11-28', 3, 33), (1, '2020-12-03', 1, 42), (1, '2020-11-28', 55, 200), (1, '2020-11-28', 4, 32);",
        "expectedColumns": [
          "day",
          "emp_id",
          "total_time"
        ],
        "expectedRows": [
          [
            "2020-11-28",
            1,
            173
          ],
          [
            "2020-11-28",
            2,
            30
          ],
          [
            "2020-12-03",
            1,
            41
          ],
          [
            "2020-12-09",
            2,
            27
          ]
        ]
      }
    ]
  },
  "find-transactions-with-maximum-amount-per-day": {
    "slug": "find-transactions-with-maximum-amount-per-day",
    "ordered": true,
    "ddl": "CREATE TABLE Transactions (transaction_id INT PRIMARY KEY, day TEXT, amount INT);",
    "verifiedSolution": "WITH daily_ranked AS (\n  SELECT\n    transaction_id,\n    RANK() OVER (\n      PARTITION BY DATE(day)\n      ORDER BY amount DESC\n    ) AS rnk\n  FROM Transactions\n)\nSELECT transaction_id\nFROM daily_ranked\nWHERE rnk = 1\nORDER BY transaction_id ASC;",
    "solutionExplanation": "CAST(day AS DATE) strips the time portion so transactions occurring on the same calendar day fall into the same window partition (SQLite uses DATE(day) instead). RANK() assigns rank 1 to every transaction sharing the largest amount that day, preserving ties such as IDs 1 and 6 on 2021-04-29. The outer query filters to rnk = 1 and orders by transaction_id.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Transactions (transaction_id, day, amount) VALUES (8, '2021-04-03 15:57:28', 57), (9, '2021-04-28 08:47:25', 21), (1, '2021-04-29 13:28:30', 58), (5, '2021-04-28 16:39:59', 40), (6, '2021-04-29 23:39:28', 58);",
        "expectedColumns": [
          "transaction_id"
        ],
        "expectedRows": [
          [
            1
          ],
          [
            5
          ],
          [
            6
          ],
          [
            8
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "transaction_id"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Transactions (transaction_id, day, amount) VALUES (8, '2021-04-03 15:57:28', 57), (9, '2021-04-28 08:47:25', 21), (1, '2021-04-29 13:28:30', 58);",
        "expectedColumns": [
          "transaction_id"
        ],
        "expectedRows": [
          [
            1
          ],
          [
            8
          ],
          [
            9
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Transactions (transaction_id, day, amount) VALUES (6, '2021-04-29 23:39:28', 58), (5, '2021-04-28 16:39:59', 40), (1, '2021-04-29 13:28:30', 58), (9, '2021-04-28 08:47:25', 21), (8, '2021-04-03 15:57:28', 57);",
        "expectedColumns": [
          "transaction_id"
        ],
        "expectedRows": [
          [
            1
          ],
          [
            5
          ],
          [
            6
          ],
          [
            8
          ]
        ]
      }
    ]
  },
  "incomplete-employee-records": {
    "slug": "incomplete-employee-records",
    "ordered": true,
    "ddl": "CREATE TABLE Employees (employee_id INT PRIMARY KEY, name TEXT);\nCREATE TABLE Salaries (employee_id INT PRIMARY KEY, salary INT);",
    "verifiedSolution": "SELECT employee_id\nFROM (\n  SELECT employee_id FROM Employees\n  UNION ALL\n  SELECT employee_id FROM Salaries\n) combined\nGROUP BY employee_id\nHAVING COUNT(*) = 1\nORDER BY employee_id ASC;",
    "solutionExplanation": "Because employee_id is a primary key in both tables, any complete employee appears twice after UNION ALL, while an incomplete record appears exactly once. Grouping by employee_id and checking HAVING COUNT(*) = 1 finds the symmetric difference cleanly across PostgreSQL, MySQL, and SQLite without needing FULL OUTER JOIN. (If either table allowed duplicates, you would use NOT EXISTS checks or deduplicate each side first.)",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Employees (employee_id, name) VALUES (2, 'Crew'), (4, 'Haven'), (5, 'Kristian');\nINSERT INTO Salaries (employee_id, salary) VALUES (5, 76071), (1, 22517), (4, 63539);",
        "expectedColumns": [
          "employee_id"
        ],
        "expectedRows": [
          [
            1
          ],
          [
            2
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "employee_id"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (employee_id, name) VALUES (2, 'Crew'), (4, 'Haven');\nINSERT INTO Salaries (employee_id, salary) VALUES (5, 76071), (1, 22517);",
        "expectedColumns": [
          "employee_id"
        ],
        "expectedRows": [
          [
            1
          ],
          [
            2
          ],
          [
            4
          ],
          [
            5
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (employee_id, name) VALUES (5, 'Kristian'), (4, 'Haven'), (2, 'Crew');\nINSERT INTO Salaries (employee_id, salary) VALUES (4, 63539), (1, 22517), (5, 76071);",
        "expectedColumns": [
          "employee_id"
        ],
        "expectedRows": [
          [
            1
          ],
          [
            2
          ]
        ]
      }
    ]
  },
  "frequent-actor-director-duos": {
    "slug": "frequent-actor-director-duos",
    "ordered": false,
    "ddl": "CREATE TABLE ActorDirector (actor_id INT, director_id INT, timestamp INT PRIMARY KEY);",
    "verifiedSolution": "SELECT actor_id, director_id\nFROM ActorDirector\nGROUP BY actor_id, director_id\nHAVING COUNT(*) >= 3;",
    "solutionExplanation": "GROUP BY pairs up all rows sharing the same actor_id and director_id. Because timestamp is the primary key, each row represents a distinct collaboration, so COUNT(*) gives the exact project count per duo. HAVING COUNT(*) >= 3 filters those aggregated pairs to keep only collaborations occurring three or more times.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 0), (1, 1, 1), (1, 1, 2), (1, 2, 3), (1, 2, 4), (2, 1, 5), (2, 1, 6);",
        "expectedColumns": [
          "actor_id",
          "director_id"
        ],
        "expectedRows": [
          [
            1,
            1
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "actor_id",
          "director_id"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (1, 1, 0), (1, 1, 1), (1, 1, 2), (1, 2, 3), (1, 2, 4);",
        "expectedColumns": [
          "actor_id",
          "director_id"
        ],
        "expectedRows": [
          [
            1,
            1
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO ActorDirector (actor_id, director_id, timestamp) VALUES (2, 1, 6), (2, 1, 5), (1, 2, 4), (1, 2, 3), (1, 1, 2), (1, 1, 1), (1, 1, 0);",
        "expectedColumns": [
          "actor_id",
          "director_id"
        ],
        "expectedRows": [
          [
            1,
            1
          ]
        ]
      }
    ]
  },
  "orphan-employees": {
    "slug": "orphan-employees",
    "ordered": true,
    "ddl": "CREATE TABLE Employees (employee_id INT PRIMARY KEY, name TEXT, manager_id INT, salary INT);",
    "verifiedSolution": "SELECT e.employee_id\nFROM Employees e\nWHERE e.salary < 30000\n  AND e.manager_id IS NOT NULL\n  AND NOT EXISTS (\n    SELECT 1\n    FROM Employees m\n    WHERE m.employee_id = e.manager_id\n  )\nORDER BY e.employee_id ASC;",
    "solutionExplanation": "The WHERE clause first narrows rows to employees earning under 30000 who actually have a manager assigned (manager_id IS NOT NULL). NOT EXISTS then checks whether any current employee row matches that manager_id, keeping only records whose manager is gone. Using NOT EXISTS instead of NOT IN avoids unexpected empty results if the subquery ever encounters a NULL.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES (3, 'Mila', 9, 60301), (12, 'Antonella', NULL, 31000), (13, 'Emery', NULL, 67084), (1, 'Kalel', 11, 21241), (9, 'Mikaela', NULL, 50937), (11, 'Joziah', 6, 28485);",
        "expectedColumns": [
          "employee_id"
        ],
        "expectedRows": [
          [
            11
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "employee_id"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES (3, 'Mila', 9, 60301), (12, 'Antonella', NULL, 31000), (13, 'Emery', NULL, 67084), (1, 'Kalel', 11, 21241);",
        "expectedColumns": [
          "employee_id"
        ],
        "expectedRows": [
          [
            1
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES (11, 'Joziah', 6, 28485), (9, 'Mikaela', NULL, 50937), (1, 'Kalel', 11, 21241), (13, 'Emery', NULL, 67084), (12, 'Antonella', NULL, 31000), (3, 'Mila', 9, 60301);",
        "expectedColumns": [
          "employee_id"
        ],
        "expectedRows": [
          [
            11
          ]
        ]
      }
    ]
  },
  "filter-records-excluding-a-specific-pattern": {
    "slug": "filter-records-excluding-a-specific-pattern",
    "ordered": false,
    "ddl": "CREATE TABLE Users (user_id INT PRIMARY KEY, name TEXT, email TEXT NOT NULL);",
    "verifiedSolution": "SELECT user_id, name, email\nFROM Users\nWHERE LOWER(email) NOT LIKE '%@gmail.com';",
    "solutionExplanation": "LOWER(email) standardizes casing so mixed-case domains like '@Gmail.com' are excluded consistently across databases. The pattern '%@gmail.com' matches any address ending with '@gmail.com', and NOT LIKE keeps only rows that fail that match. If NULL emails were possible and meant to be retained, you would also add OR email IS NULL.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Users (user_id, name, email) VALUES (1, 'Aarav', 'aarav@gmail.com'), (2, 'Neha', 'neha@yahoo.com'), (3, 'Rohan', 'rohan@gmail.com'), (4, 'Meera', 'meera@outlook.com');",
        "expectedColumns": [
          "user_id",
          "name",
          "email"
        ],
        "expectedRows": [
          [
            2,
            "Neha",
            "neha@yahoo.com"
          ],
          [
            4,
            "Meera",
            "meera@outlook.com"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "user_id",
          "name",
          "email"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Users (user_id, name, email) VALUES (1, 'Aarav', 'aarav@gmail.com'), (2, 'Neha', 'neha@yahoo.com'), (3, 'Rohan', 'rohan@gmail.com');",
        "expectedColumns": [
          "user_id",
          "name",
          "email"
        ],
        "expectedRows": [
          [
            2,
            "Neha",
            "neha@yahoo.com"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Users (user_id, name, email) VALUES (4, 'Meera', 'meera@outlook.com'), (3, 'Rohan', 'rohan@gmail.com'), (2, 'Neha', 'neha@yahoo.com'), (1, 'Aarav', 'aarav@gmail.com');",
        "expectedColumns": [
          "user_id",
          "name",
          "email"
        ],
        "expectedRows": [
          [
            4,
            "Meera",
            "meera@outlook.com"
          ],
          [
            2,
            "Neha",
            "neha@yahoo.com"
          ]
        ]
      }
    ]
  },
  "find-team-size-for-each-employee": {
    "slug": "find-team-size-for-each-employee",
    "ordered": true,
    "ddl": "CREATE TABLE Employee (employee_id INT PRIMARY KEY, team_id INT NOT NULL);",
    "verifiedSolution": "SELECT\n  employee_id,\n  COUNT(*) OVER (PARTITION BY team_id) AS team_size\nFROM Employee\nORDER BY employee_id ASC;",
    "solutionExplanation": "Using COUNT(*) as a window function with PARTITION BY team_id counts members within each team while keeping every individual employee row intact. Unlike GROUP BY, you do not need a separate subquery or self-join to attach the team total back to each employee. Finally, ORDER BY sorts the result from smallest employee_id to largest.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Employee (employee_id, team_id) VALUES (1, 8), (2, 8), (3, 8), (4, 7), (5, 9), (6, 9);",
        "expectedColumns": [
          "employee_id",
          "team_size"
        ],
        "expectedRows": [
          [
            1,
            3
          ],
          [
            2,
            3
          ],
          [
            3,
            3
          ],
          [
            4,
            1
          ],
          [
            5,
            2
          ],
          [
            6,
            2
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "employee_id",
          "team_size"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Employee (employee_id, team_id) VALUES (1, 8), (2, 8), (3, 8), (4, 7);",
        "expectedColumns": [
          "employee_id",
          "team_size"
        ],
        "expectedRows": [
          [
            1,
            3
          ],
          [
            2,
            3
          ],
          [
            3,
            3
          ],
          [
            4,
            1
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Employee (employee_id, team_id) VALUES (6, 9), (5, 9), (4, 7), (3, 8), (2, 8), (1, 8);",
        "expectedColumns": [
          "employee_id",
          "team_size"
        ],
        "expectedRows": [
          [
            1,
            3
          ],
          [
            2,
            3
          ],
          [
            3,
            3
          ],
          [
            4,
            1
          ],
          [
            5,
            2
          ],
          [
            6,
            2
          ]
        ]
      }
    ]
  },
  "employees-and-their-departments": {
    "slug": "employees-and-their-departments",
    "ordered": false,
    "ddl": "CREATE TABLE Employee (employee_id INT PRIMARY KEY, name TEXT, dept_id INT);\nCREATE TABLE Department (dept_id INT PRIMARY KEY, dept_name TEXT);",
    "verifiedSolution": "SELECT e.employee_id, e.name, d.dept_name\nFROM Department d\nLEFT JOIN Employee e\n  ON d.dept_id = e.dept_id;",
    "solutionExplanation": "Starting from Department and applying a LEFT JOIN to Employee guarantees every department row survives in the output. Departments that match employees pair up with each employee's ID and name, while empty departments like Finance stay in the result with NULL employee fields. Writing this as a LEFT JOIN is easier to read and more widely portable than a RIGHT JOIN.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Employee (employee_id, name, dept_id) VALUES (1, 'Alice', 10), (2, 'Bob', 20);\nINSERT INTO Department (dept_id, dept_name) VALUES (10, 'HR'), (20, 'IT'), (30, 'Finance');",
        "expectedColumns": [
          "employee_id",
          "name",
          "dept_name"
        ],
        "expectedRows": [
          [
            1,
            "Alice",
            "HR"
          ],
          [
            2,
            "Bob",
            "IT"
          ],
          [
            null,
            null,
            "Finance"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "employee_id",
          "name",
          "dept_name"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Employee (employee_id, name, dept_id) VALUES (1, 'Alice', 10), (2, 'Bob', 20);\nINSERT INTO Department (dept_id, dept_name) VALUES (10, 'HR'), (20, 'IT');",
        "expectedColumns": [
          "employee_id",
          "name",
          "dept_name"
        ],
        "expectedRows": [
          [
            1,
            "Alice",
            "HR"
          ],
          [
            2,
            "Bob",
            "IT"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Employee (employee_id, name, dept_id) VALUES (2, 'Bob', 20), (1, 'Alice', 10);\nINSERT INTO Department (dept_id, dept_name) VALUES (30, 'Finance'), (20, 'IT'), (10, 'HR');",
        "expectedColumns": [
          "employee_id",
          "name",
          "dept_name"
        ],
        "expectedRows": [
          [
            null,
            null,
            "Finance"
          ],
          [
            2,
            "Bob",
            "IT"
          ],
          [
            1,
            "Alice",
            "HR"
          ]
        ]
      }
    ]
  },
  "find-records-excluding-a-given-set-of-values": {
    "slug": "find-records-excluding-a-given-set-of-values",
    "ordered": false,
    "ddl": "CREATE TABLE Orders (order_id INT PRIMARY KEY, customer_id INT, status TEXT NOT NULL);",
    "verifiedSolution": "SELECT order_id, customer_id, status\nFROM Orders\nWHERE status NOT IN ('Cancelled', 'Returned');",
    "solutionExplanation": "NOT IN checks each row against a list of excluded values and keeps only rows that match none of them, making it cleaner than chaining multiple != conditions with AND. In SQL, if status could ever be NULL, NOT IN evaluates to unknown and filters that row out unless you also add OR status IS NULL.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Orders (order_id, customer_id, status) VALUES (1, 101, 'Completed'), (2, 102, 'Cancelled'), (3, 103, 'Returned'), (4, 104, 'Pending');",
        "expectedColumns": [
          "order_id",
          "customer_id",
          "status"
        ],
        "expectedRows": [
          [
            1,
            101,
            "Completed"
          ],
          [
            4,
            104,
            "Pending"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "order_id",
          "customer_id",
          "status"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Orders (order_id, customer_id, status) VALUES (1, 101, 'Completed'), (2, 102, 'Cancelled'), (3, 103, 'Returned');",
        "expectedColumns": [
          "order_id",
          "customer_id",
          "status"
        ],
        "expectedRows": [
          [
            1,
            101,
            "Completed"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Orders (order_id, customer_id, status) VALUES (4, 104, 'Pending'), (3, 103, 'Returned'), (2, 102, 'Cancelled'), (1, 101, 'Completed');",
        "expectedColumns": [
          "order_id",
          "customer_id",
          "status"
        ],
        "expectedRows": [
          [
            4,
            104,
            "Pending"
          ],
          [
            1,
            101,
            "Completed"
          ]
        ]
      }
    ]
  },
  "employees-with-confirmed-salary-records": {
    "slug": "employees-with-confirmed-salary-records",
    "ordered": false,
    "ddl": "CREATE TABLE Employees (employee_id INT PRIMARY KEY, name TEXT);\nCREATE TABLE Salaries (employee_id INT PRIMARY KEY, salary INT);",
    "verifiedSolution": "SELECT e.employee_id, e.name, s.salary\nFROM Employees e\nINNER JOIN Salaries s\n  ON e.employee_id = s.employee_id;",
    "solutionExplanation": "INNER JOIN keeps only rows where employee_id exists in both Employees and Salaries. Because Neha has no matching row in Salaries, she is automatically omitted while Aarav and Rohan are paired with their pay figures. Table aliases e and s make column references short and unambiguous.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Employees (employee_id, name) VALUES (1, 'Aarav'), (2, 'Neha'), (3, 'Rohan');\nINSERT INTO Salaries (employee_id, salary) VALUES (1, 50000), (3, 60000);",
        "expectedColumns": [
          "employee_id",
          "name",
          "salary"
        ],
        "expectedRows": [
          [
            1,
            "Aarav",
            50000
          ],
          [
            3,
            "Rohan",
            60000
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "employee_id",
          "name",
          "salary"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (employee_id, name) VALUES (1, 'Aarav'), (2, 'Neha');\nINSERT INTO Salaries (employee_id, salary) VALUES (1, 50000), (3, 60000);",
        "expectedColumns": [
          "employee_id",
          "name",
          "salary"
        ],
        "expectedRows": [
          [
            1,
            "Aarav",
            50000
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (employee_id, name) VALUES (3, 'Rohan'), (2, 'Neha'), (1, 'Aarav');\nINSERT INTO Salaries (employee_id, salary) VALUES (3, 60000), (1, 50000);",
        "expectedColumns": [
          "employee_id",
          "name",
          "salary"
        ],
        "expectedRows": [
          [
            3,
            "Rohan",
            60000
          ],
          [
            1,
            "Aarav",
            50000
          ]
        ]
      }
    ]
  },
  "table-join-operation": {
    "slug": "table-join-operation",
    "ordered": true,
    "ddl": "CREATE TABLE Person (personId INT PRIMARY KEY, firstName TEXT, lastName TEXT);\nCREATE TABLE Address (addressId INT PRIMARY KEY, personId INT, city TEXT, state TEXT);",
    "verifiedSolution": "SELECT p.firstName, p.lastName, a.city, a.state\nFROM Person p\nLEFT JOIN Address a\n  ON p.personId = a.personId\nORDER BY p.firstName ASC, p.lastName ASC;",
    "solutionExplanation": "A LEFT JOIN keeps every person from Person whether or not a matching address exists in Address. Unmatched people such as Allen Wang still appear with NULL city and state values, while unmatched rows in Address (like personId 3) are ignored. ORDER BY then sorts alphabetically by firstName and uses lastName as the tie-breaker.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Person (personId, firstName, lastName) VALUES (1, 'Allen', 'Wang'), (2, 'Bob', 'Alice');\nINSERT INTO Address (addressId, personId, city, state) VALUES (1, 2, 'New York City', 'New York'), (2, 3, 'San Jose', 'California');",
        "expectedColumns": [
          "firstName",
          "lastName",
          "city",
          "state"
        ],
        "expectedRows": [
          [
            "Allen",
            "Wang",
            null,
            null
          ],
          [
            "Bob",
            "Alice",
            "New York City",
            "New York"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "firstName",
          "lastName",
          "city",
          "state"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Person (personId, firstName, lastName) VALUES (1, 'Allen', 'Wang'), (2, 'Bob', 'Alice');\nINSERT INTO Address (addressId, personId, city, state) VALUES (1, 2, 'New York City', 'New York'), (2, 3, 'San Jose', 'California');",
        "expectedColumns": [
          "firstName",
          "lastName",
          "city",
          "state"
        ],
        "expectedRows": [
          [
            "Allen",
            "Wang",
            null,
            null
          ],
          [
            "Bob",
            "Alice",
            "New York City",
            "New York"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Person (personId, firstName, lastName) VALUES (2, 'Bob', 'Alice'), (1, 'Allen', 'Wang');\nINSERT INTO Address (addressId, personId, city, state) VALUES (2, 3, 'San Jose', 'California'), (1, 2, 'New York City', 'New York');",
        "expectedColumns": [
          "firstName",
          "lastName",
          "city",
          "state"
        ],
        "expectedRows": [
          [
            "Allen",
            "Wang",
            null,
            null
          ],
          [
            "Bob",
            "Alice",
            "New York City",
            "New York"
          ]
        ]
      }
    ]
  },
  "tennis-grand-slam-winners": {
    "slug": "tennis-grand-slam-winners",
    "ordered": true,
    "ddl": "CREATE TABLE Players (player_id INT PRIMARY KEY, player_name TEXT);\nCREATE TABLE Championships (year INT PRIMARY KEY, Wimbledon INT, Fr_open INT, US_open INT, Au_open INT);",
    "verifiedSolution": "WITH AllWins AS (\n  SELECT Wimbledon AS player_id FROM Championships\n  UNION ALL\n  SELECT Fr_open AS player_id FROM Championships\n  UNION ALL\n  SELECT US_open AS player_id FROM Championships\n  UNION ALL\n  SELECT Au_open AS player_id FROM Championships\n)\nSELECT\n  p.player_id,\n  p.player_name,\n  COUNT(*) AS grand_slams_count\nFROM AllWins w\nINNER JOIN Players p\n  ON w.player_id = p.player_id\nGROUP BY p.player_id, p.player_name\nORDER BY grand_slams_count DESC, p.player_id ASC;",
    "solutionExplanation": "The AllWins CTE unpivots the four tournament columns into one vertical stream of winning player_ids using UNION ALL—crucially keeping duplicates because each occurrence represents a separate title. An INNER JOIN to Players attaches names while automatically dropping winless players (and ignoring any NULL winner entries). Grouping by player_id and player_name counts total titles cleanly in standard SQL.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Players (player_id, player_name) VALUES (1, 'Neel'), (2, 'Feder'), (3, 'Nova');\nINSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2018, 1, 1, 1, 1), (2019, 1, 1, 2, 2), (2020, 2, 1, 2, 2);",
        "expectedColumns": [
          "player_id",
          "player_name",
          "grand_slams_count"
        ],
        "expectedRows": [
          [
            1,
            "Neel",
            7
          ],
          [
            2,
            "Feder",
            5
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "player_id",
          "player_name",
          "grand_slams_count"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Players (player_id, player_name) VALUES (1, 'Neel'), (2, 'Feder');\nINSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2018, 1, 1, 1, 1), (2019, 1, 1, 2, 2);",
        "expectedColumns": [
          "player_id",
          "player_name",
          "grand_slams_count"
        ],
        "expectedRows": [
          [
            1,
            "Neel",
            6
          ],
          [
            2,
            "Feder",
            2
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Players (player_id, player_name) VALUES (3, 'Nova'), (2, 'Feder'), (1, 'Neel');\nINSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2020, 2, 1, 2, 2), (2019, 1, 1, 2, 2), (2018, 1, 1, 1, 1);",
        "expectedColumns": [
          "player_id",
          "player_name",
          "grand_slams_count"
        ],
        "expectedRows": [
          [
            1,
            "Neel",
            7
          ],
          [
            2,
            "Feder",
            5
          ]
        ]
      }
    ]
  },
  "minimum-distance-between-points": {
    "slug": "minimum-distance-between-points",
    "ordered": false,
    "ddl": "CREATE TABLE Point (x INT PRIMARY KEY);",
    "verifiedSolution": "SELECT MIN(p2.x - p1.x) AS shortest\nFROM Point p1\nINNER JOIN Point p2\n  ON p2.x > p1.x;",
    "solutionExplanation": "Self-joining Point on p2.x > p1.x pairs every point only with strictly larger points. That prevents pairing a point with itself (which would yield distance 0), avoids counting every pair twice, and guarantees p2.x - p1.x is already positive without calling ABS(). MIN then picks the closest gap across all pairs.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Point (x) VALUES (-1), (0), (2);",
        "expectedColumns": [
          "shortest"
        ],
        "expectedRows": [
          [
            1
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "shortest"
        ],
        "expectedRows": [
          [
            null
          ]
        ]
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Point (x) VALUES (-1), (0);",
        "expectedColumns": [
          "shortest"
        ],
        "expectedRows": [
          [
            1
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Point (x) VALUES (2), (0), (-1);",
        "expectedColumns": [
          "shortest"
        ],
        "expectedRows": [
          [
            1
          ]
        ]
      }
    ]
  },
  "call-count-between-pairs": {
    "slug": "call-count-between-pairs",
    "ordered": true,
    "ddl": "CREATE TABLE Calls (from_id INT, to_id INT, duration INT);",
    "verifiedSolution": "SELECT\n  CASE WHEN from_id < to_id THEN from_id ELSE to_id END AS person1,\n  CASE WHEN from_id < to_id THEN to_id ELSE from_id END AS person2,\n  COUNT(*) AS call_count,\n  SUM(duration) AS total_duration\nFROM Calls\nGROUP BY\n  CASE WHEN from_id < to_id THEN from_id ELSE to_id END,\n  CASE WHEN from_id < to_id THEN to_id ELSE from_id END\nORDER BY person1 ASC, person2 ASC;",
    "solutionExplanation": "The two CASE expressions normalize every call so the smaller ID is always person1 and the larger ID is always person2, merging calls like (3, 4) and (4, 3) into the same group. Grouping by those exact expressions counts calls with COUNT(*) and sums durations with SUM(duration). Using CASE instead of LEAST/GREATEST makes the query portable across PostgreSQL, MySQL, SQL Server, and SQLite.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 2, 59), (2, 1, 11), (1, 3, 20), (3, 4, 100), (3, 4, 200), (3, 4, 200), (4, 3, 499);",
        "expectedColumns": [
          "person1",
          "person2",
          "call_count",
          "total_duration"
        ],
        "expectedRows": [
          [
            1,
            2,
            2,
            70
          ],
          [
            1,
            3,
            1,
            20
          ],
          [
            3,
            4,
            4,
            999
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "person1",
          "person2",
          "call_count",
          "total_duration"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Calls (from_id, to_id, duration) VALUES (1, 2, 59), (2, 1, 11), (1, 3, 20), (3, 4, 100), (3, 4, 200);",
        "expectedColumns": [
          "person1",
          "person2",
          "call_count",
          "total_duration"
        ],
        "expectedRows": [
          [
            1,
            2,
            2,
            70
          ],
          [
            1,
            3,
            1,
            20
          ],
          [
            3,
            4,
            2,
            300
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Calls (from_id, to_id, duration) VALUES (4, 3, 499), (3, 4, 200), (3, 4, 200), (3, 4, 100), (1, 3, 20), (2, 1, 11), (1, 2, 59);",
        "expectedColumns": [
          "person1",
          "person2",
          "call_count",
          "total_duration"
        ],
        "expectedRows": [
          [
            1,
            2,
            2,
            70
          ],
          [
            1,
            3,
            1,
            20
          ],
          [
            3,
            4,
            4,
            999
          ]
        ]
      }
    ]
  },
  "find-all-employees-reporting-to-the-head-of-the-company": {
    "slug": "find-all-employees-reporting-to-the-head-of-the-company",
    "ordered": true,
    "ddl": "CREATE TABLE Employees (employee_id INT PRIMARY KEY, employee_name TEXT, manager_id INT);",
    "verifiedSolution": "WITH RECURSIVE ReportingChain AS (\n  SELECT employee_id\n  FROM Employees\n  WHERE manager_id = 1\n    AND employee_id <> 1\n  UNION\n  SELECT e.employee_id\n  FROM Employees e\n  INNER JOIN ReportingChain rc\n    ON e.manager_id = rc.employee_id\n  WHERE e.employee_id <> 1\n)\nSELECT employee_id\nFROM ReportingChain\nORDER BY employee_id ASC;",
    "solutionExplanation": "The anchor query seeds the recursive CTE with direct reports of employee 1 while skipping the self-reference (1 -> 1). Each recursive step finds employees whose manager is already inside ReportingChain, walking downward level by level (for instance, 2 -> 4 -> 7). Using UNION and excluding employee_id = 1 prevents duplicate rows and avoids infinite loops even if cycles exist in the hierarchy.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES (1, 'Boss', 1), (3, 'Alice', 3), (2, 'Bob', 1), (4, 'Daniel', 2), (7, 'Luis', 4), (8, 'Jhon', 3), (9, 'Angela', 8), (77, 'Robert', 1);",
        "expectedColumns": [
          "employee_id"
        ],
        "expectedRows": [
          [
            2
          ],
          [
            4
          ],
          [
            7
          ],
          [
            77
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "employee_id"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES (1, 'Boss', 1), (3, 'Alice', 3), (2, 'Bob', 1), (4, 'Daniel', 2), (7, 'Luis', 4);",
        "expectedColumns": [
          "employee_id"
        ],
        "expectedRows": [
          [
            2
          ],
          [
            4
          ],
          [
            7
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES (77, 'Robert', 1), (9, 'Angela', 8), (8, 'Jhon', 3), (7, 'Luis', 4), (4, 'Daniel', 2), (2, 'Bob', 1), (3, 'Alice', 3), (1, 'Boss', 1);",
        "expectedColumns": [
          "employee_id"
        ],
        "expectedRows": [
          [
            2
          ],
          [
            4
          ],
          [
            7
          ],
          [
            77
          ]
        ]
      }
    ]
  },
  "reshape-products-data": {
    "slug": "reshape-products-data",
    "ordered": true,
    "ddl": "CREATE TABLE Products (product_id INT PRIMARY KEY, store1 INT, store2 INT, store3 INT);",
    "verifiedSolution": "SELECT product_id, 'store1' AS store, store1 AS price\nFROM Products\nWHERE store1 IS NOT NULL\nUNION ALL\nSELECT product_id, 'store2' AS store, store2 AS price\nFROM Products\nWHERE store2 IS NOT NULL\nUNION ALL\nSELECT product_id, 'store3' AS store, store3 AS price\nFROM Products\nWHERE store3 IS NOT NULL\nORDER BY product_id ASC, store ASC, price ASC;",
    "solutionExplanation": "Each SELECT extracts one store column, pairs it with its store name literal, and filters out NULL prices before combining the three sets with UNION ALL. Using UNION ALL avoids the unnecessary deduplication sort cost of UNION because each branch represents a distinct store. A single ORDER BY at the end sorts the reshaped output by product_id, store, and price.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Products (product_id, store1, store2, store3) VALUES (0, 95, 100, 105), (1, 70, NULL, 80);",
        "expectedColumns": [
          "product_id",
          "store",
          "price"
        ],
        "expectedRows": [
          [
            0,
            "store1",
            95
          ],
          [
            0,
            "store2",
            100
          ],
          [
            0,
            "store3",
            105
          ],
          [
            1,
            "store1",
            70
          ],
          [
            1,
            "store3",
            80
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "product_id",
          "store",
          "price"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Products (product_id, store1, store2, store3) VALUES (0, 95, 100, 105), (1, 70, NULL, 80);",
        "expectedColumns": [
          "product_id",
          "store",
          "price"
        ],
        "expectedRows": [
          [
            0,
            "store1",
            95
          ],
          [
            0,
            "store2",
            100
          ],
          [
            0,
            "store3",
            105
          ],
          [
            1,
            "store1",
            70
          ],
          [
            1,
            "store3",
            80
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, 70, NULL, 80), (0, 95, 100, 105);",
        "expectedColumns": [
          "product_id",
          "store",
          "price"
        ],
        "expectedRows": [
          [
            0,
            "store1",
            95
          ],
          [
            0,
            "store2",
            100
          ],
          [
            0,
            "store3",
            105
          ],
          [
            1,
            "store1",
            70
          ],
          [
            1,
            "store3",
            80
          ]
        ]
      }
    ]
  },
  "employee-salary": {
    "slug": "employee-salary",
    "ordered": true,
    "ddl": "CREATE TABLE Employees (employee_id INT PRIMARY KEY, name TEXT, department TEXT, salary INT);",
    "verifiedSolution": "SELECT employee_id, name, department,\n  CASE WHEN department = 'Engineering' THEN salary + 10000 ELSE salary END AS salary\nFROM Employees\nORDER BY employee_id ASC;",
    "solutionExplanation": "Because this sandbox executes read-only SELECT queries, a CASE expression computes the new salary (+10000 for Engineering, unchanged otherwise) without modifying the table.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Employees (employee_id, name, department, salary) VALUES (1, 'Aarav', 'Engineering', 70000), (2, 'Neha', 'HR', 50000), (3, 'Rohan', 'Engineering', 80000), (4, 'Meera', 'Finance', 65000);",
        "expectedColumns": [
          "employee_id",
          "name",
          "department",
          "salary"
        ],
        "expectedRows": [
          [
            1,
            "Aarav",
            "Engineering",
            80000
          ],
          [
            2,
            "Neha",
            "HR",
            50000
          ],
          [
            3,
            "Rohan",
            "Engineering",
            90000
          ],
          [
            4,
            "Meera",
            "Finance",
            65000
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "employee_id",
          "name",
          "department",
          "salary"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (employee_id, name, department, salary) VALUES (1, 'Aarav', 'Engineering', 70000), (2, 'Neha', 'HR', 50000), (3, 'Rohan', 'Engineering', 80000);",
        "expectedColumns": [
          "employee_id",
          "name",
          "department",
          "salary"
        ],
        "expectedRows": [
          [
            1,
            "Aarav",
            "Engineering",
            80000
          ],
          [
            2,
            "Neha",
            "HR",
            50000
          ],
          [
            3,
            "Rohan",
            "Engineering",
            90000
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Employees (employee_id, name, department, salary) VALUES (4, 'Meera', 'Finance', 65000), (3, 'Rohan', 'Engineering', 80000), (2, 'Neha', 'HR', 50000), (1, 'Aarav', 'Engineering', 70000);",
        "expectedColumns": [
          "employee_id",
          "name",
          "department",
          "salary"
        ],
        "expectedRows": [
          [
            1,
            "Aarav",
            "Engineering",
            80000
          ],
          [
            2,
            "Neha",
            "HR",
            50000
          ],
          [
            3,
            "Rohan",
            "Engineering",
            90000
          ],
          [
            4,
            "Meera",
            "Finance",
            65000
          ]
        ]
      }
    ]
  },
  "safe-investment-countries": {
    "slug": "safe-investment-countries",
    "ordered": false,
    "ddl": "CREATE TABLE Person (id INT PRIMARY KEY, name TEXT, phone_number TEXT);\nCREATE TABLE Country (name TEXT, country_code TEXT PRIMARY KEY);\nCREATE TABLE Calls (caller_id INT, callee_id INT, duration INT);",
    "verifiedSolution": "WITH AllCallParticipants AS (\n  SELECT caller_id AS person_id, duration FROM Calls\n  UNION ALL\n  SELECT callee_id AS person_id, duration FROM Calls\n)\nSELECT c.name AS country\nFROM AllCallParticipants ac\nINNER JOIN Person p\n  ON ac.person_id = p.id\nINNER JOIN Country c\n  ON SUBSTRING(p.phone_number, 1, 3) = c.country_code\nGROUP BY c.country_code, c.name\nHAVING AVG(ac.duration) > (SELECT AVG(duration) FROM Calls);",
    "solutionExplanation": "UNION ALL stacks every call once for the caller and once for the callee so each country's average includes both incoming and outgoing conversations, including duplicates. Joining Person to Country via SUBSTRING(p.phone_number, 1, 3) links each participant to their 3-digit country code. Finally, HAVING compares each country's mean duration against the overall mean across Calls (which equals the global participant mean since every call appears twice).",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Person (id, name, phone_number) VALUES (3, 'Jonathan', '051-1234567'), (12, 'Elvis', '051-7654321'), (1, 'Moncef', '212-1234567'), (2, 'Maroua', '212-6523651'), (7, 'Meir', '972-1234567'), (9, 'Rachel', '972-0011100');\nINSERT INTO Country (name, country_code) VALUES ('Peru', '051'), ('Israel', '972'), ('Morocco', '212'), ('Germany', '049'), ('Ethiopia', '251');\nINSERT INTO Calls (caller_id, callee_id, duration) VALUES (1, 9, 33), (2, 9, 4), (1, 2, 59), (3, 12, 102), (3, 12, 330), (12, 3, 5), (7, 9, 13), (7, 1, 3), (9, 7, 1), (1, 7, 7);",
        "expectedColumns": [
          "country"
        ],
        "expectedRows": [
          [
            "Peru"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "country"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Person (id, name, phone_number) VALUES (3, 'Jonathan', '051-1234567'), (12, 'Elvis', '051-7654321'), (1, 'Moncef', '212-1234567'), (2, 'Maroua', '212-6523651');\nINSERT INTO Country (name, country_code) VALUES ('Peru', '051'), ('Israel', '972'), ('Morocco', '212');\nINSERT INTO Calls (caller_id, callee_id, duration) VALUES (1, 9, 33), (2, 9, 4), (1, 2, 59), (3, 12, 102), (3, 12, 330), (12, 3, 5);",
        "expectedColumns": [
          "country"
        ],
        "expectedRows": [
          [
            "Peru"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Person (id, name, phone_number) VALUES (9, 'Rachel', '972-0011100'), (7, 'Meir', '972-1234567'), (2, 'Maroua', '212-6523651'), (1, 'Moncef', '212-1234567'), (12, 'Elvis', '051-7654321'), (3, 'Jonathan', '051-1234567');\nINSERT INTO Country (name, country_code) VALUES ('Ethiopia', '251'), ('Germany', '049'), ('Morocco', '212'), ('Israel', '972'), ('Peru', '051');\nINSERT INTO Calls (caller_id, callee_id, duration) VALUES (1, 7, 7), (9, 7, 1), (7, 1, 3), (7, 9, 13), (12, 3, 5), (3, 12, 330), (3, 12, 102), (1, 2, 59), (2, 9, 4), (1, 9, 33);",
        "expectedColumns": [
          "country"
        ],
        "expectedRows": [
          [
            "Peru"
          ]
        ]
      }
    ]
  },
  "system-settings": {
    "slug": "system-settings",
    "ordered": true,
    "ddl": "CREATE TABLE SystemSettings (setting_id INT PRIMARY KEY, setting_name TEXT, is_active TINYINT);",
    "verifiedSolution": "SELECT setting_id, setting_name, 0 AS is_active\nFROM SystemSettings\nORDER BY setting_id ASC;",
    "solutionExplanation": "Because this sandbox runs read-only SELECT queries, projecting 0 AS is_active shows every setting turned off without modifying table rows.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO SystemSettings (setting_id, setting_name, is_active) VALUES (1, 'EmailNotifications', 1), (2, 'AutoBackup', 1), (3, 'DarkMode', 0);",
        "expectedColumns": [
          "setting_id",
          "setting_name",
          "is_active"
        ],
        "expectedRows": [
          [
            1,
            "EmailNotifications",
            0
          ],
          [
            2,
            "AutoBackup",
            0
          ],
          [
            3,
            "DarkMode",
            0
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "setting_id",
          "setting_name",
          "is_active"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO SystemSettings (setting_id, setting_name, is_active) VALUES (1, 'EmailNotifications', 1), (2, 'AutoBackup', 1);",
        "expectedColumns": [
          "setting_id",
          "setting_name",
          "is_active"
        ],
        "expectedRows": [
          [
            1,
            "EmailNotifications",
            0
          ],
          [
            2,
            "AutoBackup",
            0
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO SystemSettings (setting_id, setting_name, is_active) VALUES (3, 'DarkMode', 0), (2, 'AutoBackup', 1), (1, 'EmailNotifications', 1);",
        "expectedColumns": [
          "setting_id",
          "setting_name",
          "is_active"
        ],
        "expectedRows": [
          [
            1,
            "EmailNotifications",
            0
          ],
          [
            2,
            "AutoBackup",
            0
          ],
          [
            3,
            "DarkMode",
            0
          ]
        ]
      }
    ]
  },
  "warehouse-stock-manager": {
    "slug": "warehouse-stock-manager",
    "ordered": false,
    "ddl": "CREATE TABLE Warehouse (name TEXT, product_id INT, units INT, PRIMARY KEY (name, product_id));\nCREATE TABLE Products (product_id INT PRIMARY KEY, product_name TEXT, Width INT, Length INT, Height INT);",
    "verifiedSolution": "SELECT\n  w.name AS warehouse_name,\n  SUM(w.units * p.Width * p.Length * p.Height) AS volume\nFROM Warehouse w\nINNER JOIN Products p\n  ON w.product_id = p.product_id\nGROUP BY w.name;",
    "solutionExplanation": "Joining Warehouse to Products on product_id attaches each item's Width, Length, and Height to the number of units stored. Multiplying units by Width * Length * Height computes the cubic feet occupied by that stock line, and SUM totals those line volumes per warehouse via GROUP BY w.name.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Warehouse (name, product_id, units) VALUES ('VCHouse1', 1, 1), ('VCHouse1', 2, 10), ('VCHouse1', 3, 5), ('VCHouse2', 1, 2), ('VCHouse2', 2, 2), ('VCHouse3', 4, 1);\nINSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'VC-TV', 5, 50, 40), (2, 'VC-KeyChain', 5, 5, 5), (3, 'VC-Phone', 2, 10, 10), (4, 'VC-T-Shirt', 4, 10, 20);",
        "expectedColumns": [
          "warehouse_name",
          "volume"
        ],
        "expectedRows": [
          [
            "VCHouse1",
            12250
          ],
          [
            "VCHouse2",
            20250
          ],
          [
            "VCHouse3",
            800
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "warehouse_name",
          "volume"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Warehouse (name, product_id, units) VALUES ('VCHouse1', 1, 1), ('VCHouse1', 2, 10), ('VCHouse1', 3, 5), ('VCHouse2', 1, 2);\nINSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (1, 'VC-TV', 5, 50, 40), (2, 'VC-KeyChain', 5, 5, 5), (3, 'VC-Phone', 2, 10, 10);",
        "expectedColumns": [
          "warehouse_name",
          "volume"
        ],
        "expectedRows": [
          [
            "VCHouse1",
            12250
          ],
          [
            "VCHouse2",
            20000
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Warehouse (name, product_id, units) VALUES ('VCHouse3', 4, 1), ('VCHouse2', 2, 2), ('VCHouse2', 1, 2), ('VCHouse1', 3, 5), ('VCHouse1', 2, 10), ('VCHouse1', 1, 1);\nINSERT INTO Products (product_id, product_name, Width, Length, Height) VALUES (4, 'VC-T-Shirt', 4, 10, 20), (3, 'VC-Phone', 2, 10, 10), (2, 'VC-KeyChain', 5, 5, 5), (1, 'VC-TV', 5, 50, 40);",
        "expectedColumns": [
          "warehouse_name",
          "volume"
        ],
        "expectedRows": [
          [
            "VCHouse1",
            12250
          ],
          [
            "VCHouse2",
            20250
          ],
          [
            "VCHouse3",
            800
          ]
        ]
      }
    ]
  },
  "boolean-expression-evaluator": {
    "slug": "boolean-expression-evaluator",
    "ordered": false,
    "ddl": "CREATE TABLE Variables (name TEXT PRIMARY KEY, value INT NOT NULL);\nCREATE TABLE Expressions (left_operand TEXT, operator TEXT CHECK (operator IN ('<', '>', '=')), right_operand TEXT);",
    "verifiedSolution": "SELECT\n  e.left_operand,\n  e.operator,\n  e.right_operand,\n  CASE\n    WHEN e.operator = '<' AND lv.value < rv.value THEN 'true'\n    WHEN e.operator = '>' AND lv.value > rv.value THEN 'true'\n    WHEN e.operator = '=' AND lv.value = rv.value THEN 'true'\n    ELSE 'false'\n  END AS value\nFROM Expressions e\nINNER JOIN Variables lv\n  ON e.left_operand = lv.name\nINNER JOIN Variables rv\n  ON e.right_operand = rv.name;",
    "solutionExplanation": "Joining Variables twice under separate aliases (lv for left_operand and rv for right_operand) fetches both numeric values onto the same row, even when an expression compares a variable to itself like x = x. A CASE expression checks the operator symbol and evaluates the matching integer comparison. Returning literal strings 'true' and 'false' ensures identical output across PostgreSQL, MySQL, and SQLite.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Variables (name, value) VALUES ('x', 66), ('y', 77);\nINSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('x', '>', 'y'), ('x', '<', 'y'), ('x', '=', 'y'), ('y', '>', 'x'), ('y', '<', 'x'), ('x', '=', 'x');",
        "expectedColumns": [
          "left_operand",
          "operator",
          "right_operand",
          "value"
        ],
        "expectedRows": [
          [
            "x",
            ">",
            "y",
            "false"
          ],
          [
            "x",
            "<",
            "y",
            "true"
          ],
          [
            "x",
            "=",
            "y",
            "false"
          ],
          [
            "y",
            ">",
            "x",
            "true"
          ],
          [
            "y",
            "<",
            "x",
            "false"
          ],
          [
            "x",
            "=",
            "x",
            "true"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "left_operand",
          "operator",
          "right_operand",
          "value"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Variables (name, value) VALUES ('x', 66), ('y', 77);\nINSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('x', '>', 'y'), ('x', '<', 'y'), ('x', '=', 'y'), ('y', '>', 'x');",
        "expectedColumns": [
          "left_operand",
          "operator",
          "right_operand",
          "value"
        ],
        "expectedRows": [
          [
            "x",
            ">",
            "y",
            "false"
          ],
          [
            "x",
            "<",
            "y",
            "true"
          ],
          [
            "x",
            "=",
            "y",
            "false"
          ],
          [
            "y",
            ">",
            "x",
            "true"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Variables (name, value) VALUES ('y', 77), ('x', 66);\nINSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('x', '=', 'x'), ('y', '<', 'x'), ('y', '>', 'x'), ('x', '=', 'y'), ('x', '<', 'y'), ('x', '>', 'y');",
        "expectedColumns": [
          "left_operand",
          "operator",
          "right_operand",
          "value"
        ],
        "expectedRows": [
          [
            "x",
            "=",
            "x",
            "true"
          ],
          [
            "y",
            "<",
            "x",
            "false"
          ],
          [
            "y",
            ">",
            "x",
            "true"
          ],
          [
            "x",
            "=",
            "y",
            "false"
          ],
          [
            "x",
            "<",
            "y",
            "true"
          ],
          [
            "x",
            ">",
            "y",
            "false"
          ]
        ]
      }
    ]
  },
  "suspended-accounts": {
    "slug": "suspended-accounts",
    "ordered": false,
    "ddl": "CREATE TABLE LogInfo (account_id INT, ip_address INT, login TEXT, logout TEXT);",
    "verifiedSolution": "SELECT DISTINCT a.account_id\nFROM LogInfo a\nINNER JOIN LogInfo b\n  ON a.account_id = b.account_id\n AND a.ip_address <> b.ip_address\n AND a.login <= b.logout\n AND a.logout >= b.login;",
    "solutionExplanation": "The self-join compares pairs of sessions belonging to the same account from different IP addresses. Two closed time ranges [a.login, a.logout] and [b.login, b.logout] overlap—including touching at a single second like 17:00:00—precisely when a.login <= b.logout AND a.logout >= b.login. DISTINCT deduplicates accounts that trigger multiple overlapping pairs or appear in duplicate log rows.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 1, '2021-02-01 09:00:00', '2021-02-01 09:30:00'), (1, 2, '2021-02-01 08:00:00', '2021-02-01 11:30:00'), (2, 6, '2021-02-01 20:30:00', '2021-02-01 22:00:00'), (2, 7, '2021-02-02 20:30:00', '2021-02-02 22:00:00'), (3, 9, '2021-02-01 16:00:00', '2021-02-01 16:59:59'), (3, 13, '2021-02-01 17:00:00', '2021-02-01 17:59:59'), (4, 10, '2021-02-01 16:00:00', '2021-02-01 17:00:00'), (4, 11, '2021-02-01 17:00:00', '2021-02-01 17:59:59');",
        "expectedColumns": [
          "account_id"
        ],
        "expectedRows": [
          [
            1
          ],
          [
            4
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "account_id"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 1, '2021-02-01 09:00:00', '2021-02-01 09:30:00'), (1, 2, '2021-02-01 08:00:00', '2021-02-01 11:30:00'), (2, 6, '2021-02-01 20:30:00', '2021-02-01 22:00:00'), (2, 7, '2021-02-02 20:30:00', '2021-02-02 22:00:00'), (3, 9, '2021-02-01 16:00:00', '2021-02-01 16:59:59');",
        "expectedColumns": [
          "account_id"
        ],
        "expectedRows": [
          [
            1
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 11, '2021-02-01 17:00:00', '2021-02-01 17:59:59'), (4, 10, '2021-02-01 16:00:00', '2021-02-01 17:00:00'), (3, 13, '2021-02-01 17:00:00', '2021-02-01 17:59:59'), (3, 9, '2021-02-01 16:00:00', '2021-02-01 16:59:59'), (2, 7, '2021-02-02 20:30:00', '2021-02-02 22:00:00'), (2, 6, '2021-02-01 20:30:00', '2021-02-01 22:00:00'), (1, 2, '2021-02-01 08:00:00', '2021-02-01 11:30:00'), (1, 1, '2021-02-01 09:00:00', '2021-02-01 09:30:00');",
        "expectedColumns": [
          "account_id"
        ],
        "expectedRows": [
          [
            4
          ],
          [
            1
          ]
        ]
      }
    ]
  },
  "generate-all-possible-user-category-pairs": {
    "slug": "generate-all-possible-user-category-pairs",
    "ordered": false,
    "ddl": "CREATE TABLE Users (user_id INT PRIMARY KEY, name TEXT);\nCREATE TABLE Categories (category_id INT PRIMARY KEY, category TEXT);",
    "verifiedSolution": "SELECT u.user_id, u.name, c.category_id, c.category\nFROM Users u\nCROSS JOIN Categories c;",
    "solutionExplanation": "CROSS JOIN builds the Cartesian product of Users and Categories, pairing every row in Users with every row in Categories without needing an ON condition. With 2 users and 2 categories, the output contains 2 × 2 = 4 rows. Be cautious when applying CROSS JOIN to large tables because the result size grows multiplicatively.",
    "testCases": [
      {
        "label": "Sample Case",
        "isSample": true,
        "seedSql": "INSERT INTO Users (user_id, name) VALUES (1, 'Aarav'), (2, 'Neha');\nINSERT INTO Categories (category_id, category) VALUES (10, 'Sports'), (20, 'Music');",
        "expectedColumns": [
          "user_id",
          "name",
          "category_id",
          "category"
        ],
        "expectedRows": [
          [
            1,
            "Aarav",
            10,
            "Sports"
          ],
          [
            1,
            "Aarav",
            20,
            "Music"
          ],
          [
            2,
            "Neha",
            10,
            "Sports"
          ],
          [
            2,
            "Neha",
            20,
            "Music"
          ]
        ]
      },
      {
        "label": "Hidden Test 1",
        "isSample": false,
        "seedSql": "",
        "expectedColumns": [
          "user_id",
          "name",
          "category_id",
          "category"
        ],
        "expectedRows": []
      },
      {
        "label": "Hidden Test 2",
        "isSample": false,
        "seedSql": "INSERT INTO Users (user_id, name) VALUES (1, 'Aarav'), (2, 'Neha');\nINSERT INTO Categories (category_id, category) VALUES (10, 'Sports'), (20, 'Music');",
        "expectedColumns": [
          "user_id",
          "name",
          "category_id",
          "category"
        ],
        "expectedRows": [
          [
            1,
            "Aarav",
            10,
            "Sports"
          ],
          [
            1,
            "Aarav",
            20,
            "Music"
          ],
          [
            2,
            "Neha",
            10,
            "Sports"
          ],
          [
            2,
            "Neha",
            20,
            "Music"
          ]
        ]
      },
      {
        "label": "Hidden Test 3",
        "isSample": false,
        "seedSql": "INSERT INTO Users (user_id, name) VALUES (2, 'Neha'), (1, 'Aarav');\nINSERT INTO Categories (category_id, category) VALUES (20, 'Music'), (10, 'Sports');",
        "expectedColumns": [
          "user_id",
          "name",
          "category_id",
          "category"
        ],
        "expectedRows": [
          [
            2,
            "Neha",
            20,
            "Music"
          ],
          [
            2,
            "Neha",
            10,
            "Sports"
          ],
          [
            1,
            "Aarav",
            20,
            "Music"
          ],
          [
            1,
            "Aarav",
            10,
            "Sports"
          ]
        ]
      }
    ]
  }
};
