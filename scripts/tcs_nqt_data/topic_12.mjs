export default {
  topicNumber: 12,
  title: "Dynamic programming and Backtracking",
  slug: "dynamic-programming-and-backtracking",
  pdfFile: "TCS_NQT_12_Dynamic_programming_and_Backtracking.pdf",
  questions: [
    {
      number: 1,
      title: "Climbing stairs",
      description:
        "You are climbing a staircase with N steps. Each time you can climb either 1 step or 2 steps. Find the total number of distinct ways to reach the top.",
      inputFormat: "A single line containing integer N.",
      outputFormat: "Print the number of distinct ways to climb N steps.",
      constraints: "1 <= N <= 45",
      sampleInput: "5",
      sampleOutput: "8",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        if (n <= 2) { System.out.println(n); return; }
        long prev2 = 1, prev1 = 2;
        for (int i = 3; i <= n; i++) {
            long curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        System.out.println(prev1);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 2,
      title: "Maximum sum of non adjacent elements",
      description:
        "Given an array of N non-negative integers, find the maximum possible sum of a subsequence such that no two selected elements are adjacent in the array.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the maximum non-adjacent subsequence sum.",
      constraints: "1 <= N <= 10^5, 0 <= arr[i] <= 10^4",
      sampleInput: "5\n2 7 9 3 1",
      sampleOutput: "12",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        long prev2 = 0, prev1 = 0;
        for (int i = 0; i < n; i++) {
            long val = sc.nextLong();
            long pick = val + prev2;
            long curr = Math.max(pick, prev1);
            prev2 = prev1;
            prev1 = curr;
        }
        System.out.println(prev1);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 3,
      title: "Grid unique paths",
      description:
        "A robot starts at the top-left corner (0, 0) of an M x N grid and can move only right or down at each step. Compute the number of unique paths to reach the bottom-right corner (M - 1, N - 1).",
      inputFormat: "A single line containing two space-separated integers M and N.",
      outputFormat: "Print the total number of unique paths.",
      constraints: "1 <= M, N <= 20",
      sampleInput: "3 7",
      sampleOutput: "28",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int m = sc.nextInt(), n = sc.nextInt();
        long[] dp = new long[n];
        Arrays.fill(dp, 1);
        for (int r = 1; r < m; r++) {
            for (int c = 1; c < n; c++) {
                dp[c] += dp[c - 1];
            }
        }
        System.out.println(dp[n - 1]);
    }
}`,
      timeComplexity: "O(M * N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 4,
      title: "Unique paths II",
      description:
        "Given an M x N grid where 0 denotes an open cell and 1 denotes an obstacle, find the number of distinct paths from top-left to bottom-right moving only right or down without stepping on obstacles.",
      inputFormat: "First line contains M and N. Next M lines contain N space-separated integers (0 or 1).",
      outputFormat: "Print the number of obstacle-free paths.",
      constraints: "1 <= M, N <= 100",
      sampleInput: "3 3\n0 0 0\n0 1 0\n0 0 0",
      sampleOutput: "2",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int m = sc.nextInt(), n = sc.nextInt();
        long[] dp = new long[n];
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                int cell = sc.nextInt();
                if (cell == 1) {
                    dp[c] = 0;
                } else if (r == 0 && c == 0) {
                    dp[c] = 1;
                } else if (c > 0) {
                    dp[c] += dp[c - 1];
                }
            }
        }
        System.out.println(dp[n - 1]);
    }
}`,
      timeComplexity: "O(M * N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 5,
      title: "Subset sum equals to target",
      description:
        "Given an array of N non-negative integers and a target integer K, determine whether there exists any subset whose sum equals K.",
      inputFormat: "First line contains N and target K. Second line contains N space-separated non-negative integers.",
      outputFormat: "Print true if a subset sums to K, otherwise print false.",
      constraints: "1 <= N <= 200, 0 <= arr[i], K <= 10^4",
      sampleInput: "4 4\n1 2 3 4",
      sampleOutput: "true",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), k = sc.nextInt();
        boolean[] dp = new boolean[k + 1];
        dp[0] = true;
        for (int i = 0; i < n; i++) {
            int val = sc.nextInt();
            for (int s = k; s >= val; s--) {
                if (dp[s - val]) dp[s] = true;
            }
        }
        System.out.println(dp[k]);
    }
}`,
      timeComplexity: "O(N * K)",
      spaceComplexity: "O(K)",
    },
    {
      number: 6,
      title: "Count subsets with sum K",
      description:
        "Given an array of N non-negative integers and a target integer K, count the number of subsets whose elements sum to K, modulo 1000000007.",
      inputFormat: "First line contains N and K. Second line contains N non-negative integers.",
      outputFormat: "Print the count of valid subsets modulo 1000000007.",
      constraints: "1 <= N <= 200, 0 <= arr[i], K <= 10^4",
      sampleInput: "4 3\n1 2 2 3",
      sampleOutput: "3",
      javaCode: `import java.util.*;

public class Main {
    private static final int MOD = 1000000007;

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), k = sc.nextInt();
        int[] dp = new int[k + 1];
        dp[0] = 1;
        for (int i = 0; i < n; i++) {
            int val = sc.nextInt();
            for (int s = k; s >= val; s--) {
                dp[s] = (dp[s] + dp[s - val]) % MOD;
            }
        }
        System.out.println(dp[k]);
    }
}`,
      timeComplexity: "O(N * K)",
      spaceComplexity: "O(K)",
    },
    {
      number: 7,
      title: "Minimum coins",
      description:
        "Given N coin denominations with unlimited supply of each and a target amount A, find the minimum number of coins required to make sum A. Print -1 if forming amount A is impossible.",
      inputFormat: "First line contains N and target amount A. Second line contains N coin denominations.",
      outputFormat: "Print the minimum number of coins, or -1.",
      constraints: "1 <= N <= 50, 0 <= A <= 10^4, 1 <= coin[i] <= 10^4",
      sampleInput: "3 11\n1 2 5",
      sampleOutput: "3",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), amount = sc.nextInt();
        int[] coins = new int[n];
        for (int i = 0; i < n; i++) coins[i] = sc.nextInt();

        int inf = amount + 1;
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, inf);
        dp[0] = 0;
        for (int coin : coins) {
            for (int a = coin; a <= amount; a++) {
                if (dp[a - coin] + 1 < dp[a]) {
                    dp[a] = dp[a - coin] + 1;
                }
            }
        }
        System.out.println(dp[amount] > amount ? -1 : dp[amount]);
    }
}`,
      timeComplexity: "O(N * A)",
      spaceComplexity: "O(A)",
    },
    {
      number: 8,
      title: "Coin change II",
      description:
        "Given N distinct coin denominations with infinite supply and a target amount A, count the number of distinct combinations of coins that sum to A.",
      inputFormat: "First line contains N and amount A. Second line contains N distinct coin denominations.",
      outputFormat: "Print the total number of combinations.",
      constraints: "1 <= N <= 300, 0 <= A <= 5000",
      sampleInput: "3 5\n1 2 5",
      sampleOutput: "4",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), amount = sc.nextInt();
        int[] coins = new int[n];
        for (int i = 0; i < n; i++) coins[i] = sc.nextInt();

        long[] dp = new long[amount + 1];
        dp[0] = 1;
        for (int coin : coins) {
            for (int a = coin; a <= amount; a++) {
                dp[a] += dp[a - coin];
            }
        }
        System.out.println(dp[amount]);
    }
}`,
      timeComplexity: "O(N * A)",
      spaceComplexity: "O(A)",
    },
    {
      number: 9,
      title: "Partition equal subset sum",
      description:
        "Given an array of N positive integers, determine whether it can be partitioned into two disjoint subsets having identical sums.",
      inputFormat: "First line contains integer N. Second line contains N positive integers.",
      outputFormat: "Print true if an equal-sum partition exists, otherwise print false.",
      constraints: "1 <= N <= 200, 1 <= arr[i] <= 100",
      sampleInput: "4\n1 5 11 5",
      sampleOutput: "true",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] nums = new int[n];
        int total = 0;
        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt();
            total += nums[i];
        }
        if ((total & 1) != 0) {
            System.out.println(false);
            return;
        }
        int target = total / 2;
        boolean[] dp = new boolean[target + 1];
        dp[0] = true;
        for (int num : nums) {
            for (int s = target; s >= num; s--) {
                if (dp[s - num]) dp[s] = true;
            }
        }
        System.out.println(dp[target]);
    }
}`,
      timeComplexity: "O(N * sum)",
      spaceComplexity: "O(sum)",
    },
    {
      number: 10,
      title: "0 and 1 Knapsack",
      description:
        "Given N items each with weight wt[i] and value val[i], and a knapsack of maximum capacity W, find the maximum total value obtainable without exceeding capacity W (each item may be chosen at most once).",
      inputFormat: "First line contains N and capacity W. Second line contains N weights. Third line contains N values.",
      outputFormat: "Print the maximum total value.",
      constraints: "1 <= N <= 500, 0 <= W <= 10^4, 1 <= wt[i], val[i] <= 10^5",
      sampleInput: "3 50\n10 20 30\n60 100 120",
      sampleOutput: "220",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), wCap = sc.nextInt();
        int[] wt = new int[n], val = new int[n];
        for (int i = 0; i < n; i++) wt[i] = sc.nextInt();
        for (int i = 0; i < n; i++) val[i] = sc.nextInt();

        long[] dp = new long[wCap + 1];
        for (int i = 0; i < n; i++) {
            for (int w = wCap; w >= wt[i]; w--) {
                dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]]);
            }
        }
        System.out.println(dp[wCap]);
    }
}`,
      timeComplexity: "O(N * W)",
      spaceComplexity: "O(W)",
    },
    {
      number: 11,
      title: "Longest Increasing Subsequence",
      description:
        "Given an integer array of size N, find the length of the longest strictly increasing subsequence using binary search (patience sorting) in O(N log N) time.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the length of the longest strictly increasing subsequence.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "8\n10 9 2 5 3 7 101 18",
      sampleOutput: "4",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] tails = new int[n];
        int len = 0;
        for (int i = 0; i < n; i++) {
            int x = sc.nextInt();
            int lo = 0, hi = len;
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                if (tails[mid] < x) lo = mid + 1;
                else hi = mid;
            }
            tails[lo] = x;
            if (lo == len) len++;
        }
        System.out.println(len);
    }
}`,
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 12,
      title: "Longest common subsequence",
      description:
        "Given two strings S1 and S2, find the length of their longest common subsequence (characters appearing in the same relative order in both strings, not necessarily contiguous).",
      inputFormat: "First line contains string S1. Second line contains string S2.",
      outputFormat: "Print the length of the longest common subsequence.",
      constraints: "1 <= |S1|, |S2| <= 1000",
      sampleInput: "abcde\nace",
      sampleOutput: "3",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s1 = sc.next();
        String s2 = sc.next();
        int n = s1.length(), m = s2.length();
        int[] dp = new int[m + 1];
        for (int i = 1; i <= n; i++) {
            int prevDiag = 0;
            for (int j = 1; j <= m; j++) {
                int savedUp = dp[j];
                if (s1.charAt(i - 1) == s2.charAt(j - 1)) {
                    dp[j] = 1 + prevDiag;
                } else {
                    dp[j] = Math.max(dp[j], dp[j - 1]);
                }
                prevDiag = savedUp;
            }
        }
        System.out.println(dp[m]);
    }
}`,
      timeComplexity: "O(|S1| * |S2|)",
      spaceComplexity: "O(min(|S1|, |S2|))",
    },
    {
      number: 13,
      title: "Longest palindromic subsequence",
      description:
        "Given a string S, find the length of the longest subsequence of S that forms a palindrome.",
      inputFormat: "A single line containing string S.",
      outputFormat: "Print the length of the longest palindromic subsequence.",
      constraints: "1 <= |S| <= 1000",
      sampleInput: "bbbab",
      sampleOutput: "4",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        String rev = new StringBuilder(s).reverse().toString();
        int n = s.length();
        int[] dp = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            int prevDiag = 0;
            for (int j = 1; j <= n; j++) {
                int saved = dp[j];
                if (s.charAt(i - 1) == rev.charAt(j - 1)) {
                    dp[j] = 1 + prevDiag;
                } else {
                    dp[j] = Math.max(dp[j], dp[j - 1]);
                }
                prevDiag = saved;
            }
        }
        System.out.println(dp[n]);
    }
}`,
      timeComplexity: "O(|S|^2)",
      spaceComplexity: "O(|S|)",
    },
    {
      number: 14,
      title: "Permutations of a String",
      description:
        "Given a string S (which may contain duplicate characters), generate and print all unique permutations of S in ascending lexicographical order.",
      inputFormat: "A single line containing string S.",
      outputFormat: "Print each unique permutation on a new line in lexicographical order.",
      constraints: "1 <= |S| <= 8",
      sampleInput: "aba",
      sampleOutput: "aab\naba\nbaa",
      javaCode: `import java.util.*;

public class Main {
    private static void backtrack(char[] chars, boolean[] used, StringBuilder curr, StringBuilder out) {
        if (curr.length() == chars.length) {
            out.append(curr).append('\\n');
            return;
        }
        for (int i = 0; i < chars.length; i++) {
            if (used[i]) continue;
            if (i > 0 && chars[i] == chars[i - 1] && !used[i - 1]) continue;
            used[i] = true;
            curr.append(chars[i]);
            backtrack(chars, used, curr, out);
            curr.deleteCharAt(curr.length() - 1);
            used[i] = false;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        char[] chars = sc.next().toCharArray();
        Arrays.sort(chars);
        StringBuilder out = new StringBuilder();
        backtrack(chars, new boolean[chars.length], new StringBuilder(), out);
        System.out.print(out.toString());
    }
}`,
      timeComplexity: "O(N! * N)",
      spaceComplexity: "O(N) recursion stack",
    },
    {
      number: 15,
      title: "Combination Sum",
      description:
        "Given N distinct positive candidate integers and a target T, find all unique combinations of candidates summing to T where each candidate may be chosen any number of times.",
      inputFormat: "First line contains N and target T. Second line contains N distinct positive integers.",
      outputFormat: "Print each unique combination in ascending order on a new line, or print None if impossible.",
      constraints: "1 <= N <= 30, 1 <= target <= 100",
      sampleInput: "4 7\n2 3 6 7",
      sampleOutput: "2 2 3\n7",
      javaCode: `import java.util.*;

public class Main {
    private static void dfs(int idx, int rem, int[] cand, List<Integer> path, StringBuilder out) {
        if (rem == 0) {
            for (int i = 0; i < path.size(); i++) {
                if (i > 0) out.append(' ');
                out.append(path.get(i));
            }
            out.append('\\n');
            return;
        }
        for (int i = idx; i < cand.length; i++) {
            if (cand[i] > rem) break;
            path.add(cand[i]);
            dfs(i, rem - cand[i], cand, path, out);
            path.remove(path.size() - 1);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), target = sc.nextInt();
        int[] cand = new int[n];
        for (int i = 0; i < n; i++) cand[i] = sc.nextInt();
        Arrays.sort(cand);
        StringBuilder out = new StringBuilder();
        dfs(0, target, cand, new ArrayList<>(), out);
        System.out.print(out.length() == 0 ? "None\\n" : out.toString());
    }
}`,
      timeComplexity: "O(2^T * N) bounded search",
      spaceComplexity: "O(T)",
    },
    {
      number: 16,
      title: "Palindrome partitioning",
      description:
        "Given a string S, partition S such that every substring in the partition is a palindrome. Print all possible palindrome partitionings.",
      inputFormat: "A single line containing string S.",
      outputFormat: "Print each valid partitioning on a new line with space-separated substrings.",
      constraints: "1 <= |S| <= 16",
      sampleInput: "aab",
      sampleOutput: "a a b\naa b",
      javaCode: `import java.util.*;

public class Main {
    private static boolean isPal(String s, int l, int r) {
        while (l < r) {
            if (s.charAt(l++) != s.charAt(r--)) return false;
        }
        return true;
    }

    private static void solve(int start, String s, List<String> path, StringBuilder out) {
        if (start == s.length()) {
            out.append(String.join(" ", path)).append('\\n');
            return;
        }
        for (int end = start; end < s.length(); end++) {
            if (isPal(s, start, end)) {
                path.add(s.substring(start, end + 1));
                solve(end + 1, s, path, out);
                path.remove(path.size() - 1);
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        StringBuilder out = new StringBuilder();
        solve(0, s, new ArrayList<>(), out);
        System.out.print(out.toString());
    }
}`,
      timeComplexity: "O(N * 2^N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 17,
      title: "Rat in a Maze",
      description:
        "Given an N x N binary maze where 1 indicates an open cell and 0 indicates a blocked cell, find all paths from (0, 0) to (N - 1, N - 1) using moves D (Down), L (Left), R (Right), and U (Up) without revisiting any cell in the same path, printed in lexicographical order.",
      inputFormat: "First line contains N. Next N lines contain N space-separated integers (0 or 1).",
      outputFormat: "Print all valid move strings separated by spaces in lexicographical order, or -1 if no path exists.",
      constraints: "2 <= N <= 6",
      sampleInput: "4\n1 0 0 0\n1 1 0 1\n1 1 0 0\n0 1 1 1",
      sampleOutput: "DDRDRR DRDDRR",
      javaCode: `import java.util.*;

public class Main {
    private static final int[] DR = {1, 0, 0, -1};
    private static final int[] DC = {0, -1, 1, 0};
    private static final char[] DIR = {'D', 'L', 'R', 'U'};

    private static void dfs(int r, int c, int n, int[][] maze, boolean[][] vis,
                            StringBuilder path, List<String> ans) {
        if (r == n - 1 && c == n - 1) {
            ans.add(path.toString());
            return;
        }
        vis[r][c] = true;
        for (int d = 0; d < 4; d++) {
            int nr = r + DR[d], nc = c + DC[d];
            if (nr >= 0 && nr < n && nc >= 0 && nc < n && maze[nr][nc] == 1 && !vis[nr][nc]) {
                path.append(DIR[d]);
                dfs(nr, nc, n, maze, vis, path, ans);
                path.deleteCharAt(path.length() - 1);
            }
        }
        vis[r][c] = false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[][] maze = new int[n][n];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) maze[i][j] = sc.nextInt();
        }
        List<String> ans = new ArrayList<>();
        if (maze[0][0] == 1 && maze[n - 1][n - 1] == 1) {
            dfs(0, 0, n, maze, new boolean[n][n], new StringBuilder(), ans);
        }
        System.out.println(ans.isEmpty() ? "-1" : String.join(" ", ans));
    }
}`,
      timeComplexity: "O(4^(N^2))",
      spaceComplexity: "O(N^2)",
    },
  ],
};
