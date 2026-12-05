export default {
  topicNumber: 8,
  title: "Matrices",
  slug: "matrices",
  pdfFile: "TCS_NQT_08_Matrices.pdf",
  questions: [
    {
      number: 1,
      title: "Find row with maximum 1's",
      description:
        "Given an R x C binary matrix where every row is sorted in non-decreasing order (all 0s followed by 1s), find the 0-based index of the first row containing the maximum number of 1s. Print -1 if the matrix contains no 1s.",
      inputFormat: "First line contains R and C. Next R lines contain C space-separated binary integers (0 or 1).",
      outputFormat: "Print the 0-based row index with the most 1s, or -1.",
      constraints: "1 <= R, C <= 10^3",
      sampleInput: "4 4\n0 1 1 1\n0 0 1 1\n1 1 1 1\n0 0 0 0",
      sampleOutput: "2",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) mat[i][j] = sc.nextInt();
        }
        int bestRow = -1, col = c - 1;
        for (int row = 0; row < r; row++) {
            while (col >= 0 && mat[row][col] == 1) {
                col--;
                bestRow = row;
            }
        }
        System.out.println(bestRow);
    }
}`,
      timeComplexity: "O(R + C)",
      spaceComplexity: "O(1) auxiliary space",
    },
    {
      number: 2,
      title: "Print the matrix in spiral manner",
      description:
        "Given an R x C integer matrix, traverse and print all its elements in clockwise spiral order starting from the top-left corner.",
      inputFormat: "First line contains R and C. Next R lines contain C space-separated integers.",
      outputFormat: "Print all R * C elements in spiral order separated by spaces.",
      constraints: "1 <= R, C <= 500",
      sampleInput: "3 3\n1 2 3\n4 5 6\n7 8 9",
      sampleOutput: "1 2 3 6 9 8 7 4 5",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) mat[i][j] = sc.nextInt();
        }
        int top = 0, bottom = r - 1, left = 0, right = c - 1;
        StringBuilder sb = new StringBuilder();
        while (top <= bottom && left <= right) {
            for (int j = left; j <= right; j++) sb.append(mat[top][j]).append(' ');
            top++;
            for (int i = top; i <= bottom; i++) sb.append(mat[i][right]).append(' ');
            right--;
            if (top <= bottom) {
                for (int j = right; j >= left; j--) sb.append(mat[bottom][j]).append(' ');
                bottom--;
            }
            if (left <= right) {
                for (int i = bottom; i >= top; i--) sb.append(mat[i][left]).append(' ');
                left++;
            }
        }
        System.out.println(sb.toString().trim());
    }
}`,
      timeComplexity: "O(R * C)",
      spaceComplexity: "O(1) auxiliary space",
    },
    {
      number: 3,
      title: "Rotate matrix by 90 degrees",
      description:
        "Given an N x N square matrix, rotate it 90 degrees clockwise in-place without allocating another 2D matrix.",
      inputFormat: "First line contains integer N. Next N lines contain N space-separated integers.",
      outputFormat: "Print the rotated N x N matrix row by row.",
      constraints: "1 <= N <= 500, -10^6 <= mat[i][j] <= 10^6",
      sampleInput: "3\n1 2 3\n4 5 6\n7 8 9",
      sampleOutput: "7 4 1\n8 5 2\n9 6 3",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[][] mat = new int[n][n];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) mat[i][j] = sc.nextInt();
        }
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int tmp = mat[i][j];
                mat[i][j] = mat[j][i];
                mat[j][i] = tmp;
            }
        }
        for (int i = 0; i < n; i++) {
            int l = 0, r = n - 1;
            while (l < r) {
                int tmp = mat[i][l];
                mat[i][l++] = mat[i][r];
                mat[i][r--] = tmp;
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (j > 0) sb.append(' ');
                sb.append(mat[i][j]);
            }
            sb.append('\\n');
        }
        System.out.print(sb.toString());
    }
}`,
      timeComplexity: "O(N^2)",
      spaceComplexity: "O(1) auxiliary space",
    },
    {
      number: 4,
      title: "Set Matrix Zeroes",
      description:
        "Given an R x C integer matrix, if any element is 0, set its entire row and column to 0 in-place using O(1) extra space.",
      inputFormat: "First line contains R and C. Next R lines contain C space-separated integers.",
      outputFormat: "Print the updated R x C matrix row by row.",
      constraints: "1 <= R, C <= 500",
      sampleInput: "3 3\n1 1 1\n1 0 1\n1 1 1",
      sampleOutput: "1 0 1\n0 0 0\n1 0 1",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) mat[i][j] = sc.nextInt();
        }
        boolean firstColZero = false;
        for (int i = 0; i < r; i++) {
            if (mat[i][0] == 0) firstColZero = true;
            for (int j = 1; j < c; j++) {
                if (mat[i][j] == 0) {
                    mat[i][0] = 0;
                    mat[0][j] = 0;
                }
            }
        }
        for (int i = r - 1; i >= 0; i--) {
            for (int j = c - 1; j >= 1; j--) {
                if (mat[i][0] == 0 || mat[0][j] == 0) mat[i][j] = 0;
            }
            if (firstColZero) mat[i][0] = 0;
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                if (j > 0) sb.append(' ');
                sb.append(mat[i][j]);
            }
            sb.append('\\n');
        }
        System.out.print(sb.toString());
    }
}`,
      timeComplexity: "O(R * C)",
      spaceComplexity: "O(1) auxiliary space",
    },
    {
      number: 5,
      title: "Search in a 2D Matrix",
      description:
        "Given an R x C matrix where each row is sorted left to right and the first element of each row is strictly greater than the last element of the previous row, search for target T in O(log(R * C)) time.",
      inputFormat: "First line contains R, C, and target T. Next R lines contain C space-separated integers.",
      outputFormat: "Print true if T exists in the matrix, otherwise print false.",
      constraints: "1 <= R, C <= 500, -10^9 <= mat[i][j], T <= 10^9",
      sampleInput: "3 4 3\n1 3 5 7\n10 11 16 20\n23 30 34 60",
      sampleOutput: "true",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int r = sc.nextInt(), c = sc.nextInt(), target = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) mat[i][j] = sc.nextInt();
        }
        int lo = 0, hi = r * c - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int val = mat[mid / c][mid % c];
            if (val == target) {
                System.out.println(true);
                return;
            } else if (val < target) {
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        System.out.println(false);
    }
}`,
      timeComplexity: "O(log(R * C))",
      spaceComplexity: "O(1) auxiliary space",
    },
    {
      number: 6,
      title: "Search in 2D matrix - II",
      description:
        "Given an R x C integer matrix where every row is sorted ascending left to right and every column is sorted ascending top to bottom, determine whether target T exists using staircase search.",
      inputFormat: "First line contains R, C, and target T. Next R lines contain C space-separated integers.",
      outputFormat: "Print true if T is present, otherwise print false.",
      constraints: "1 <= R, C <= 500, -10^9 <= mat[i][j], T <= 10^9",
      sampleInput: "5 5 5\n1 4 7 11 15\n2 5 8 12 19\n3 6 9 16 22\n10 13 14 17 24\n18 21 23 26 30",
      sampleOutput: "true",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int r = sc.nextInt(), c = sc.nextInt(), target = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) mat[i][j] = sc.nextInt();
        }
        int row = 0, col = c - 1;
        while (row < r && col >= 0) {
            if (mat[row][col] == target) {
                System.out.println(true);
                return;
            } else if (mat[row][col] > target) {
                col--;
            } else {
                row++;
            }
        }
        System.out.println(false);
    }
}`,
      timeComplexity: "O(R + C)",
      spaceComplexity: "O(1) auxiliary space",
    },
    {
      number: 7,
      title: "Count Square Submatrices with All Ones",
      description:
        "Given an R x C binary matrix of 0s and 1s, count the total number of square submatrices (of all possible sizes 1x1, 2x2, ...) composed entirely of 1s.",
      inputFormat: "First line contains R and C. Next R lines contain C space-separated binary integers.",
      outputFormat: "Print the total count of all-ones square submatrices.",
      constraints: "1 <= R, C <= 500",
      sampleInput: "3 4\n0 1 1 1\n1 1 1 1\n0 1 1 1",
      sampleOutput: "15",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] dp = new int[r][c];
        int total = 0;
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                int val = sc.nextInt();
                if (val == 1) {
                    if (i == 0 || j == 0) dp[i][j] = 1;
                    else dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
                    total += dp[i][j];
                }
            }
        }
        System.out.println(total);
    }
}`,
      timeComplexity: "O(R * C)",
      spaceComplexity: "O(R * C)",
    },
  ],
};
