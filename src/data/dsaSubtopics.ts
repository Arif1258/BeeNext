export interface SubtopicDefinition {
  slug: string;
  title: string;
  problemSlugs: string[];
}

/**
 * Static Striver A2Z-aligned subtopic hierarchy mapped to existing BeeNext problem slugs.
 * Preserves all existing problem IDs, slugs, URLs, and database records without migrations.
 */
export const TOPIC_SUBTOPICS_MAP: Record<string, SubtopicDefinition[]> = {
  "beginner-problems": [
    {
      "slug": "patterns",
      "title": "Patterns",
      "problemSlugs": [
        "pattern-1",
        "pattern-2",
        "pattern-3",
        "pattern-4",
        "pattern-5",
        "pattern-6",
        "pattern-7",
        "pattern-8",
        "pattern-9",
        "pattern-10",
        "pattern-11",
        "pattern-12",
        "pattern-13",
        "pattern-14",
        "pattern-15",
        "pattern-16",
        "pattern-17",
        "pattern-18",
        "pattern-19",
        "pattern-20",
        "pattern-21",
        "pattern-22"
      ]
    },
    {
      "slug": "basic-maths",
      "title": "Basic Maths",
      "problemSlugs": [
        "count-all-digits-of-a-number",
        "count-number-of-odd-digits-in-a-number",
        "reverse-a-number",
        "palindrome-number",
        "return-the-largest-digit-in-a-number",
        "factorial-of-a-given-number-i",
        "check-if-the-number-if-armstrong",
        "check-for-perfect-number",
        "check-for-prime-number",
        "count-of-prime-numbers-till-n",
        "gcd-of-two-numbers",
        "lcm-of-two-numbers",
        "divisors-of-a-number"
      ]
    },
    {
      "slug": "basic-arrays",
      "title": "Basic Arrays",
      "problemSlugs": [
        "sum-of-array-elements",
        "count-of-odd-numbers-in-array",
        "check-if-the-array-is-sorted-i",
        "reverse-an-array"
      ]
    },
    {
      "slug": "basic-hashing",
      "title": "Basic Hashing",
      "problemSlugs": [
        "highest-occurring-element-in-an-array",
        "second-highest-occurring-element",
        "sum-of-highest-and-lowest-frequency"
      ]
    },
    {
      "slug": "basic-strings",
      "title": "Basic Strings",
      "problemSlugs": [
        "reverse-a-string-ii",
        "palindrome-check",
        "largest-odd-number-in-a-string",
        "longest-common-prefix",
        "isomorphic-string",
        "rotate-string",
        "valid-anagram",
        "sort-characters-by-frequency"
      ]
    },
    {
      "slug": "basic-recursion",
      "title": "Basic Recursion",
      "problemSlugs": [
        "sum-of-first-n-numbers",
        "factorial-of-a-given-number-ii",
        "sum-of-array-elements-ii",
        "reverse-a-string-i",
        "check-if-string-is-palindrome-or-not-",
        "check-if-a-number-is-prime-or-not",
        "reverse-an-array-ii",
        "check-if-the-array-is-sorted-ii",
        "sum-of-digits-in-a-given-number",
        "fibonacci-number"
      ]
    }
  ],
  "sorting": [
    {
      "slug": "algorithms",
      "title": "Algorithms",
      "problemSlugs": [
        "selection-sort",
        "bubble-sort",
        "insertion-sort",
        "merge-sort",
        "quick-sort",
        "recursive-bubble-sort",
        "recursive-insertion-sort"
      ]
    }
  ],
  "arrays": [
    {
      "slug": "fundamentals",
      "title": "Fundamentals",
      "problemSlugs": [
        "linear-search",
        "largest-element",
        "second-largest-element",
        "maximum-consecutive-ones",
        "left-rotate-array-by-one",
        "left-rotate-array"
      ]
    },
    {
      "slug": "logic-building",
      "title": "Logic Building",
      "problemSlugs": [
        "move-zeros-to-end",
        "remove-duplicates-from-sorted-array",
        "find-missing-number",
        "union-of-two-sorted-arrays",
        "intersection-of-two-sorted-arrays"
      ]
    },
    {
      "slug": "faqs-medium",
      "title": "FAQs(Medium)",
      "problemSlugs": [
        "majority-element-i",
        "leaders-in-an-array",
        "rearrange-array-elements-by-sign",
        "print-the-matrix-in-spiral-manner",
        "pascals-triangle-i",
        "pascals-triangle-ii",
        "pascals-triangle-iii",
        "rotate-matrix-by-90-degrees",
        "set-matrix-zeroes",
        "two-sum",
        "3-sum",
        "4-sum",
        "sort-an-array-of-0's-1's-and-2's",
        "kadane's-algorithm",
        "next-permutation"
      ]
    },
    {
      "slug": "faqs-hard",
      "title": "FAQs(Hard)",
      "problemSlugs": [
        "majority-element-ii",
        "find-the-repeating-and-missing-number",
        "count-inversions",
        "reverse-pairs",
        "maximum-product-subarray-in-an-array",
        "merge-two-sorted-arrays-without-extra-space"
      ]
    }
  ],
  "hashing": [
    {
      "slug": "theory",
      "title": "Theory",
      "problemSlugs": [
        "basic-hashing"
      ]
    },
    {
      "slug": "faqs",
      "title": "FAQs",
      "problemSlugs": [
        "longest-consecutive-sequence-in-an-array",
        "longest-subarray-with-sum-k",
        "largest-subarray-with-sum-0",
        "count-subarrays-with-given-sum",
        "count-subarrays-with-given-xor-k"
      ]
    }
  ],
  "binary-search": [
    {
      "slug": "fundamentals",
      "title": "Fundamentals",
      "problemSlugs": [
        "search-x-in-sorted-array",
        "lower-bound-",
        "upper-bound"
      ]
    },
    {
      "slug": "logic-building",
      "title": "Logic Building",
      "problemSlugs": [
        "search-insert-position",
        "floor-and-ceil-in-sorted-array",
        "first-and-last-occurrence",
        "search-in-rotated-sorted-array-i",
        "search-in-rotated-sorted-array-2",
        "find-minimum-in-rotated-sorted-array",
        "find-out-how-many-times-the-array-is-rotated",
        "single-element-in-sorted-array",
        "count-occurrences-in-a-sorted-array"
      ]
    },
    {
      "slug": "on-answers",
      "title": "On answers",
      "problemSlugs": [
        "find-square-root-of-a-number",
        "find-nth-root-of-a-number",
        "find-the-smallest-divisor",
        "koko-eating-bananas",
        "minimum-days-to-make-m-bouquets",
        "capacity-to-ship-packages-within-d-days",
        "kth-missing-positive-number",
        "painters-partition"
      ]
    },
    {
      "slug": "faqs",
      "title": "FAQs",
      "problemSlugs": [
        "aggressive-cows",
        "book-allocation-problem",
        "find-peak-element",
        "median-of-2-sorted-arrays",
        "kth-element-of-2-sorted-arrays",
        "minimise-max-distance-to-gas-stations",
        "split-array---largest-sum"
      ]
    },
    {
      "slug": "2d-arrays",
      "title": "2D Arrays",
      "problemSlugs": [
        "find-row-with-maximum-1's",
        "search-in-a-2d-matrix",
        "search-in-2d-matrix-ii",
        "find-peak-element-ii",
        "matrix-median"
      ]
    }
  ],
  "strings-basic-and-medium": [
    {
      "slug": "parentheses",
      "title": "Parentheses",
      "problemSlugs": [
        "remove-outermost-parentheses",
        "maximum-nesting-depth-of-the-parentheses"
      ]
    },
    {
      "slug": "string-conversions",
      "title": "String Conversions",
      "problemSlugs": [
        "roman-to-integer",
        "string-to-integer-atoi"
      ]
    },
    {
      "slug": "substring-problems",
      "title": "Substring Problems",
      "problemSlugs": [
        "count-number-of-substring",
        "longest-palindromic-substring",
        "sum-of-beauty-of-all-substrings"
      ]
    }
  ],
  "recursion": [
    {
      "slug": "implementation-problems",
      "title": "Implementation Problems",
      "problemSlugs": [
        "pow(x,n)",
        "generate-parentheses",
        "power-set",
        "count-good-numbers",
        "reverse-a-stack"
      ]
    },
    {
      "slug": "subsequence-pattern-problems",
      "title": "Subsequence Pattern Problems",
      "problemSlugs": [
        "check-if-there-exists-a-subsequence-with-sum-k",
        "count-all-subsequences-with-sum-k",
        "generate-binary-strings-without-consecutive-1s"
      ]
    },
    {
      "slug": "faqs-medium",
      "title": "FAQs (Medium)",
      "problemSlugs": [
        "combination-sum",
        "combination-sum-ii",
        "subsets-i",
        "subsets-ii",
        "combination-sum-iii"
      ]
    },
    {
      "slug": "hard",
      "title": "Hard",
      "problemSlugs": [
        "letter-combinations-of-a-phone-number"
      ]
    },
    {
      "slug": "faqs-hard",
      "title": "FAQs (Hard)",
      "problemSlugs": [
        "palindrome-partitioning",
        "word-search",
        "n-queen",
        "rat-in-a-maze",
        "m-coloring-problem",
        "sudoko-solver",
        "expression-add-operators"
      ]
    }
  ],
  "linked-list": [
    {
      "slug": "fundamentals-single-ll",
      "title": "Fundamentals (Single LL)",
      "problemSlugs": [
        "introduction-to-singly-linkedlist",
        "traversal-in-linked-list",
        "deletion-in-linked-list",
        "insertion-in-linked-list",
        "deletion-of-the-head-of-ll",
        "deletion-of-the-tail-of-ll",
        "deletion-of-the-kth-element-of-ll",
        "delete-the-element-with-value-x",
        "insertion-at-the-head-of-ll",
        "insertion-at-the-tail-of-ll",
        "insertion-at-the-kth-position-of-ll",
        "insertion-before-the-value-x-in-ll",
        "find-the-length-of-the-linked-list",
        "search-in-linked-list"
      ]
    },
    {
      "slug": "fundamentals-doubly-ll",
      "title": "Fundamentals (Doubly LL)",
      "problemSlugs": [
        "introduction-to-doubly-ll",
        "deletion-in-doubly-ll",
        "insertion-in-dll",
        "convert-array-to-dll",
        "delete-tail-of-dll",
        "delete-kth-element-of-dll",
        "removing-given-node-in-dll",
        "insert-node-before-head-in-dll",
        "insert-node-before-tail-in-dll",
        "insert-node-before-kth-node-in-dll",
        "insert-before-given-node-in-dll",
        "delete-head-of-dll",
        "reverse-a-doubly-linked-list"
      ]
    },
    {
      "slug": "logic-building",
      "title": "Logic Building",
      "problemSlugs": [
        "add-two-numbers-in-ll",
        "segregate-odd-and-even-nodes-in-ll",
        "sort-a-ll-of-0's-1's-and-2's",
        "remove-nth-node-from-the-back-of-the-ll",
        "reverse-a-ll"
      ]
    },
    {
      "slug": "faqs--medium",
      "title": "FAQs (Medium)",
      "problemSlugs": [
        "add-one-to-a-number-represented-by-ll",
        "find-middle-of-linked-list",
        "delete-the-middle-node-in-ll",
        "check-if-ll-is-palindrome-or-not",
        "find-the-intersection-point-of-y-ll",
        "detect-a-loop-in-ll",
        "find-the-starting-point-in-ll",
        "length-of-loop-in-ll"
      ]
    },
    {
      "slug": "faqs--hard",
      "title": "FAQs (Hard)",
      "problemSlugs": [
        "reverse-ll-in-group-of-given-size-k",
        "rotate-a-ll",
        "merge-sorted-lists-",
        "flattening-of-ll",
        "sort-ll",
        "clone-a-ll-with-random-and-next-pointer"
      ]
    },
    {
      "slug": "faqs--dll",
      "title": "FAQs (DLL)",
      "problemSlugs": [
        "delete-all-occurrences-of-a-key-in-dll",
        "remove-duplicated-from-sorted-dll",
        "find-pairs-with-given-sum-in-doubly-linked-list"
      ]
    }
  ],
  "bit-manipulation": [
    {
      "slug": "theory",
      "title": "Theory",
      "problemSlugs": [
        "introduction-to-bits-and-tricks"
      ]
    },
    {
      "slug": "bit-fundamentals",
      "title": "Bit Fundamentals",
      "problemSlugs": [
        "check-if-the-i-th-bit-is-set-or-not",
        "check-if-a-number-is-odd-or-not",
        "check-if-a-number-is-power-of-2-or-not",
        "count-the-number-of-set-bits",
        "set-the-rightmost-unset-bit",
        "swap-two-numbers"
      ]
    },
    {
      "slug": "problems",
      "title": "Problems",
      "problemSlugs": [
        "minimum-bit-flips-to-convert-number",
        "single-number---i",
        "single-number---ii",
        "single-number---iii",
        "divide-two-numbers-without-multiplication-and-division",
        "power-set-bit-manipulation",
        "xor-of-numbers-in-a-given-range"
      ]
    }
  ],
  "greedy-algorithms": [
    {
      "slug": "easy",
      "title": "Easy",
      "problemSlugs": [
        "assign-cookies",
        "lemonade-change",
        "fractional-knapsack",
        "jump-game---i"
      ]
    },
    {
      "slug": "scheduling-and-interval-problems",
      "title": "Scheduling and Interval Problems",
      "problemSlugs": [
        "shortest-job-first",
        "job-sequencing-problem",
        "n-meetings-in-one-room",
        "non-overlapping-intervals",
        "insert-interval",
        "merge-intervals",
        "minimum-number-of-platforms-required-for-a-railway"
      ]
    },
    {
      "slug": "hard",
      "title": "Hard",
      "problemSlugs": [
        "valid-paranthesis-checker",
        "candy",
        "jump-game-ii"
      ]
    }
  ],
  "sliding-window-2-pointer": [
    {
      "slug": "constant-window",
      "title": "Constant Window",
      "problemSlugs": [
        "maximum-points-you-can-obtain-from-cards-"
      ]
    },
    {
      "slug": "longest-and-smallest-window-problems",
      "title": "Longest and Smallest Window Problems",
      "problemSlugs": [
        "longest-substring-without-repeating-characters",
        "max-consecutive-ones-iii",
        "fruit-into-baskets",
        "longest-substring-with-at-most-k-distinct-characters",
        "longest-repeating-character-replacement",
        "minimum-window-substring-",
        "minimum-window-subsequence"
      ]
    },
    {
      "slug": "counting-subarrays-and-substrings-problems",
      "title": "Counting Subarrays / Substrings Problems",
      "problemSlugs": [
        "number-of-substrings-containing-all-three-characters",
        "binary-subarrays-with-sum",
        "count-number-of-nice-subarrays",
        "subarrays-with-k-different-integers"
      ]
    }
  ],
  "stack-queues": [
    {
      "slug": "implementation",
      "title": "Implementation",
      "problemSlugs": [
        "implement-stack-using-arrays",
        "implement-queue-using-arrays",
        "implement-stack-using-queue",
        "implement-queue-using-stack",
        "implement-stack-using-linkedlist",
        "implement-queue-using-linkedlist",
        "balanced-paranthesis"
      ]
    },
    {
      "slug": "expression-conversions",
      "title": "Prefix, Infix and Postfix Conversions",
      "problemSlugs": [
        "infix-to-postfix-conversion",
        "infix-to-prefix-conversion",
        "prefix-to-infix-conversion",
        "prefix-to-postfix-conversion",
        "postfix-to-infix-conversion",
        "postfix-to-prefix-conversion"
      ]
    },
    {
      "slug": "monotonic-stack",
      "title": "Monotonic Stack",
      "problemSlugs": [
        "next-greater-element",
        "next-greater-element---2",
        "asteroid-collision",
        "sum-of-subarray-minimums",
        "sum-of-subarray-ranges",
        "remove-k-digits",
        "next-smaller-element"
      ]
    },
    {
      "slug": "faqs",
      "title": "FAQs",
      "problemSlugs": [
        "implement-min-stack",
        "sliding-window-maximum",
        "trapping-rainwater",
        "largest-rectangle-in-a-histogram",
        "maximum-rectangles",
        "stock-span-problem",
        "celebrity-problem",
        "lru-cache",
        "lfu-cache",
        "number-of-greater-elements-to-the-right"
      ]
    }
  ],
  "binary-trees": [
    {
      "slug": "theory-and-traversals",
      "title": "Theory/Traversals",
      "problemSlugs": [
        "introduction-",
        "inorder-traversal",
        "preorder-traversal",
        "postorder-traversal",
        "level-order-traversal",
        "pre,-post,-inorder-in-one-traversal"
      ]
    },
    {
      "slug": "medium-problems",
      "title": "Medium Problems",
      "problemSlugs": [
        "maximum-depth-in-bt",
        "check-if-two-trees-are-identical-or-not",
        "check-for-balanced-binary-tree",
        "diameter-of-binary-tree",
        "maximum-path-sum-",
        "check-for-symmetrical-bts",
        "children-sum-property-in-binary-tree"
      ]
    },
    {
      "slug": "faqs",
      "title": "FAQs",
      "problemSlugs": [
        "zig-zag-or-spiral-traversal",
        "boundary-traversal",
        "vertical-order-traversal",
        "top-view-of-bt",
        "bottom-view-of-bt",
        "right-left-view-of-bt",
        "print-root-to-leaf-path-in-bt",
        "lca-in-bt",
        "maximum-width-of-bt",
        "print-all-nodes-at-a-distance-of-k-in-bt",
        "minimum-time-taken-to-burn-the-bt-from-a-given-node",
        "count-total-nodes-in-a-complete-bt",
        "flatten-binary-tree-to-linked-list"
      ]
    },
    {
      "slug": "construction-problems",
      "title": "Construction Problems",
      "problemSlugs": [
        "requirements-needed-to-construct-a-unique-bt",
        "construct-a-bt-from-preorder-and-inorder",
        "construct-a-bt-from-postorder-and-inorder",
        "serialize-and-de-serialize-bt"
      ]
    },
    {
      "slug": "traversal-in-constant-space",
      "title": "Traversal in Constant Space",
      "problemSlugs": [
        "morris-inorder-traversal-",
        "morris-preorder-traversal-"
      ]
    }
  ],
  "binary-search-trees": [
    {
      "slug": "theory-and-basics",
      "title": "Theory and Basics",
      "problemSlugs": [
        "introduction-to-bst",
        "search-in-bst",
        "floor-and-ceil-in-a-bst",
        "minimum-and-maximum-in-bst"
      ]
    },
    {
      "slug": "medium",
      "title": "Medium",
      "problemSlugs": [
        "insert-a-given-node-in-bst",
        "delete-a-node-in-bst",
        "kth-smallest-and-largest-element-in-bst",
        "check-if-a-tree-is-a-bst-or-not",
        "lca-in-bst",
        "construct-a-bst-from-a-preorder-traversal",
        "inorder-successor-and-predecessor-in-bst"
      ]
    },
    {
      "slug": "faqs",
      "title": "FAQs",
      "problemSlugs": [
        "bst-iterator",
        "two-sum-in-bst",
        "correct-bst-with-two-nodes-swapped",
        "largest-bst-in-binary-tree"
      ]
    }
  ],
  "heaps": [
    {
      "slug": "theory-and-implementation",
      "title": "Theory and Implementation",
      "problemSlugs": [
        "heapify-algorithm",
        "build-heap-from-a-given-array",
        "implement-min-heap",
        "implement-max-heap",
        "check-if-an-array-represents-a-min-heap-",
        "convert-min-heap-to-max-heap",
        "heap-sort",
        "k-th-largest-element-in-an-array"
      ]
    },
    {
      "slug": "faqs",
      "title": "FAQs",
      "problemSlugs": [
        "kth-largest-element-in-a-stream-of-running-integers",
        "sort-a-k-sorted-array",
        "merge-k-sorted-lists",
        "replace-elements-by-their-rank",
        "task-scheduler",
        "hand-of-straights",
        "design-twitter",
        "minimum-cost-to-connect-sticks",
        "maximum-sum-combination",
        "find-median-from-data-stream",
        "top-k-frequent-elements"
      ]
    }
  ],
  "graphs": [
    {
      "slug": "theory-and-traversals",
      "title": "Theory and traversals",
      "problemSlugs": [
        "introduction-to-graph",
        "traversal-techniques",
        "connected-components"
      ]
    },
    {
      "slug": "traversal-problems",
      "title": "Traversal Problems",
      "problemSlugs": [
        "number-of-provinces",
        "number-of-islands",
        "flood-fill-algorithm",
        "number-of-enclaves",
        "rotten-oranges",
        "distance-of-nearest-cell-having-one",
        "surrounded-regions",
        "number-of-distinct-islands"
      ]
    },
    {
      "slug": "cycles",
      "title": "Cycles",
      "problemSlugs": [
        "detect-a-cycle-in-an-undirected-graph",
        "bipartite-graph",
        "topological-sort-or-kahns-algorithm",
        "detect-a-cycle-in-a-directed-graph"
      ]
    },
    {
      "slug": "hard-problems",
      "title": "Hard Problems",
      "problemSlugs": [
        "find-eventual-safe-states",
        "course-schedule-i",
        "course-schedule-ii",
        "alient-dictionary",
        "shortest-path-in-dag",
        "shortest-path-in-undirected-graph-with-unit-weights",
        "word-ladder-i",
        "word-ladder-ii"
      ]
    },
    {
      "slug": "shortest-path-algorithms",
      "title": "Shortest Path Algorithms",
      "problemSlugs": [
        "dijkstra's-algorithm",
        "print-shortest-path-",
        "shortest-path-with-minimum-effort",
        "path-with-minimum-effort",
        "cheapest-flight-within-k-stops",
        "minimum-multiplications-to-reach-end",
        "number-of-ways-to-arrive-at-destination",
        "bellman-ford-algorithm",
        "floyd-warshall-algorithm",
        "find-the-city-with-the-smallest-number-of-neighbors",
        "network-delay-time",
        "swim-in-rising-water"
      ]
    },
    {
      "slug": "minimum-spanning-tree",
      "title": "Minimum Spanning Tree",
      "problemSlugs": [
        "disjoint-set-",
        "find-the-mst-weight"
      ]
    },
    {
      "slug": "hard-problems-ii",
      "title": "Hard Problems II",
      "problemSlugs": [
        "number-of-operations-to-make-network-connected",
        "accounts-merge",
        "number-of-islands-ii",
        "making-a-large-island",
        "most-stones-removed-with-same-row-or-column"
      ]
    },
    {
      "slug": "additional-algorithms",
      "title": "Additional Algorithms",
      "problemSlugs": [
        "kosaraju's-algorithm",
        "bridges-in-graph",
        "articulation-point-in-graph"
      ]
    }
  ],
  "dynamic-programming": [
    {
      "slug": "1d-dp",
      "title": "1D DP",
      "problemSlugs": [
        "climbing-stairs",
        "frog-jump",
        "frog-jump-with-k-distances",
        "maximum-sum-of-non-adjacent-elements",
        "house-robber"
      ]
    },
    {
      "slug": "2d-dp",
      "title": "2D DP",
      "problemSlugs": [
        "ninja's-training"
      ]
    },
    {
      "slug": "dp-on-grids",
      "title": "DP on grids",
      "problemSlugs": [
        "grid-unique-paths",
        "unique-paths-ii",
        "minimum-falling-path-sum",
        "triangle",
        "cherry-pickup-ii",
        "count-square-submatrices-with-all-one"
      ]
    },
    {
      "slug": "dp-on-stocks",
      "title": "DP on stocks",
      "problemSlugs": [
        "best-time-to-buy-and-sell-stock",
        "best-time-to-buy-and-sell-stock-ii",
        "best-time-to-buy-and-sell-stock-iii",
        "best-time-to-buy-and-sell-stock-iv",
        "best-time-to-buy-and-sell-stock-with-cooldown-and-transaction-fees",
        "best-time-to-buy-and-sell-stock-with-cooldown"
      ]
    },
    {
      "slug": "dp-on-subsequences",
      "title": "DP on subsequences",
      "problemSlugs": [
        "subset-sum-equals-to-target",
        "partition-equal-subset-sum",
        "partition-a-set-into-two-subsets-with-minimum-absolute-sum-difference",
        "count-subsets-with-sum-k",
        "count-partitions-with-given-difference",
        "0-and-1-knapsack",
        "minimum-coins",
        "target-sum",
        "coin-change-ii",
        "unbounded-knapsack",
        "rod-cutting-problem"
      ]
    },
    {
      "slug": "lis-dp",
      "title": "LIS",
      "problemSlugs": [
        "longest-increasing-subsequence",
        "print-longest-increasing-subsequence",
        "largest-divisible-subset",
        "longest-string-chain",
        "longest-bitonic-subsequence",
        "number-of-longest-increasing-subsequences"
      ]
    },
    {
      "slug": "dp-on-strings",
      "title": "DP on strings",
      "problemSlugs": [
        "longest-common-subsequence",
        "longest-common-substring",
        "longest-palindromic-subsequence",
        "minimum-insertions-to-make-string-palindrome",
        "minimum-insertions-or-deletions-to-convert-string-a-to-b",
        "shortest-common-supersequence",
        "distinct-subsequences",
        "edit-distance",
        "wildcard-matching",
        "word-break",
        "count-palindromic-subsequences"
      ]
    },
    {
      "slug": "mcm-dp",
      "title": "MCM DP",
      "problemSlugs": [
        "matrix-chain-multiplication",
        "burst-balloons",
        "palindrome-partitioning-ii-",
        "partition-array-for-maximum-sum",
        "minimum-cost-to-cut-the-stick",
        "different-ways-to-evaluate-a-boolean-expression"
      ]
    }
  ],
  "tries": [
    {
      "slug": "triessubc",
      "title": "Theory",
      "problemSlugs": [
        "trie-implementation-and-operations",
        "trie-implementation-and-advanced-operations"
      ]
    },
    {
      "slug": "problems",
      "title": "Problems",
      "problemSlugs": [
        "longest-word-with-all-prefixes",
        "number-of-distinct-substrings-in-a-string",
        "maximum-xor-of-two-numbers-in-an-array",
        "maximum-xor-with-an-element-from-an-array"
      ]
    }
  ],
  "strings-advanced-algo": [
    {
      "slug": "medium-problems",
      "title": "Medium Problems",
      "problemSlugs": [
        "reverse-every-word-in-a-string",
        "minimum-number-of-bracket-reversals-to-make-an-expression-balanced",
        "count-and-say"
      ]
    },
    {
      "slug": "advanced-problems-(less-asked)",
      "title": "Advanced Problems (Less asked)",
      "problemSlugs": [
        "rabin-karp-algorithm",
        "z-function",
        "kmp-algorithm-or-lps-array",
        "shortest-palindrome",
        "longest-happy-prefix"
      ]
    }
  ],
  "maths": [
    {
      "slug": "sieve-of-eratosthenes",
      "title": "Sieve of Eratosthenes",
      "problemSlugs": [
        "print-all-primes-till-n",
        "prime-factorisation-of-a-number",
        "count-primes-in-range-l-to-r"
      ]
    }
  ],
  "miscellaneous": [
    {
      "slug": "arrays-hashing-matrix",
      "title": "Arrays, Hashing & Matrix",
      "problemSlugs": [
        "contains-duplicate",
        "summary-ranges",
        "plus-one",
        "island-perimeter",
        "group-anagrams",
        "valid-sudoku",
        "subarray-sums-divisible-by-k",
        "max-area-of-island",
        "first-missing-positive",
        "longest-increasing-path-in-a-matrix"
      ]
    },
    {
      "slug": "strings-two-pointers-parsing",
      "title": "Strings, Two Pointers & Parsing",
      "problemSlugs": [
        "backspace-string-compare",
        "ransom-note",
        "word-pattern",
        "is-subsequence",
        "squares-of-a-sorted-array",
        "length-of-last-word",
        "zigzag-conversion",
        "text-justification",
        "substring-with-concatenation-of-all-words",
        "regular-expression-matching"
      ]
    },
    {
      "slug": "stacks-simulation-math",
      "title": "Stacks, Simulation & Math",
      "problemSlugs": [
        "happy-number",
        "add-binary",
        "daily-temperatures",
        "car-fleet",
        "evaluate-reverse-polish-notation",
        "decode-string",
        "basic-calculator",
        "longest-valid-parentheses"
      ]
    },
    {
      "slug": "greedy-intervals-graphs-dp",
      "title": "Greedy, Intervals, Graphs & DP",
      "problemSlugs": [
        "gas-station",
        "k-closest-points-to-origin",
        "car-pooling",
        "minimum-interval-to-include-each-query",
        "reconstruct-itinerary",
        "scramble-string",
        "dungeon-game",
        "russian-doll-envelopes"
      ]
    }
  ]
};
