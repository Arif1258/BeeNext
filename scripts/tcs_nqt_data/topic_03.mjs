export default {
  topicNumber: 3,
  title: "Arrays and Rearrangement",
  slug: "arrays-and-rearrangement",
  pdfFile: "TCS_NQT_03_Arrays_and_Rearrangement.pdf",
  questions: [
    {
      number: 1,
      title: "Second Largest Element",
      description:
        "Given an integer array of size N, find the second largest distinct element in the array in a single traversal without sorting. Print -1 if no second largest distinct value exists.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the second largest distinct element, or -1 if it does not exist.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "6\n12 35 1 10 34 1",
      sampleOutput: "34",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        long largest = Long.MIN_VALUE;
        long secondLargest = Long.MIN_VALUE;
        for (int i = 0; i < n; i++) {
            long x = sc.nextLong();
            if (x > largest) {
                secondLargest = largest;
                largest = x;
            } else if (x < largest && x > secondLargest) {
                secondLargest = x;
            }
        }
        System.out.println(secondLargest == Long.MIN_VALUE ? -1 : secondLargest);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 2,
      title: "Find missing number",
      description:
        "Given an array containing N distinct integers taken from the range [0, N], find the single number from the range that is missing from the array.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the missing integer.",
      constraints: "1 <= N <= 10^5, 0 <= arr[i] <= N",
      sampleInput: "4\n3 0 1 4",
      sampleOutput: "2",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int xorAll = n;
        for (int i = 0; i < n; i++) {
            xorAll ^= i ^ sc.nextInt();
        }
        System.out.println(xorAll);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 3,
      title: "Move Zeros to End",
      description:
        "Given an integer array of size N, move all occurrences of 0 to the end of the array in-place while preserving the relative order of all non-zero elements.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the modified array as space-separated integers.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "5\n0 1 0 3 12",
      sampleOutput: "1 3 12 0 0",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int insertPos = 0;
        for (int i = 0; i < n; i++) {
            if (arr[i] != 0) {
                int tmp = arr[insertPos];
                arr[insertPos] = arr[i];
                arr[i] = tmp;
                insertPos++;
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(arr[i]);
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 4,
      title: "Remove duplicates from sorted array",
      description:
        "Given a non-decreasing sorted array of N integers, remove duplicate elements in-place so each unique value appears once, then print the count of unique elements followed by the unique elements.",
      inputFormat: "First line contains integer N. Second line contains N sorted space-separated integers.",
      outputFormat: "First line prints count K of unique elements. Second line prints the K unique elements separated by spaces.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "6\n1 1 2 2 3 4",
      sampleOutput: "4\n1 2 3 4",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int k = 1;
        for (int i = 1; i < n; i++) {
            if (arr[i] != arr[k - 1]) {
                arr[k++] = arr[i];
            }
        }
        System.out.println(k);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < k; i++) {
            if (i > 0) sb.append(' ');
            sb.append(arr[i]);
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 5,
      title: "Left Rotate Array by K Places",
      description:
        "Given an array of N integers and a non-negative integer K, left-rotate the array cyclically by K positions in-place using the reversal algorithm.",
      inputFormat: "First line contains N and K. Second line contains N space-separated integers.",
      outputFormat: "Print the rotated array as space-separated integers.",
      constraints: "1 <= N <= 10^5, 0 <= K <= 10^9",
      sampleInput: "5 2\n1 2 3 4 5",
      sampleOutput: "3 4 5 1 2",
      javaCode: `import java.util.*;

public class Main {
    private static void reverse(int[] arr, int left, int right) {
        while (left < right) {
            int tmp = arr[left];
            arr[left] = arr[right];
            arr[right] = tmp;
            left++;
            right--;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int k = sc.nextInt() % n;
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        if (k > 0) {
            reverse(arr, 0, k - 1);
            reverse(arr, k, n - 1);
            reverse(arr, 0, n - 1);
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(arr[i]);
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 6,
      title: "Leaders in an Array",
      description:
        "An element in an array is called a leader if it is strictly greater than all elements positioned to its right. The rightmost element is always a leader. Print all leaders in their original left-to-right order.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print all leader elements separated by spaces in original order.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "6\n16 17 4 3 5 2",
      sampleOutput: "17 5 2",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        List<Integer> leaders = new ArrayList<>();
        int maxRight = Integer.MIN_VALUE;
        for (int i = n - 1; i >= 0; i--) {
            if (arr[i] > maxRight) {
                leaders.add(arr[i]);
                maxRight = arr[i];
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int i = leaders.size() - 1; i >= 0; i--) {
            sb.append(leaders.get(i));
            if (i > 0) sb.append(' ');
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(N) for storing output leaders",
    },
    {
      number: 7,
      title: "Union of two sorted arrays",
      description:
        "Given two sorted integer arrays A and B of sizes N and M (which may contain duplicates), find the sorted union containing every distinct element present in either array.",
      inputFormat: "First line contains N and M. Second line contains N sorted integers of A. Third line contains M sorted integers of B.",
      outputFormat: "Print the distinct union elements in ascending sorted order separated by spaces.",
      constraints: "1 <= N, M <= 10^5, -10^9 <= A[i], B[j] <= 10^9",
      sampleInput: "5 4\n1 2 3 4 5\n2 3 5 6",
      sampleOutput: "1 2 3 4 5 6",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), m = sc.nextInt();
        int[] a = new int[n], b = new int[m];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        for (int j = 0; j < m; j++) b[j] = sc.nextInt();

        List<Integer> union = new ArrayList<>();
        int i = 0, j = 0;
        while (i < n && j < m) {
            int val = (a[i] <= b[j]) ? a[i++] : b[j++];
            if (union.isEmpty() || union.get(union.size() - 1) != val) {
                union.add(val);
            }
        }
        while (i < n) {
            if (union.isEmpty() || union.get(union.size() - 1) != a[i]) union.add(a[i]);
            i++;
        }
        while (j < m) {
            if (union.isEmpty() || union.get(union.size() - 1) != b[j]) union.add(b[j]);
            j++;
        }
        StringBuilder sb = new StringBuilder();
        for (int k = 0; k < union.size(); k++) {
            if (k > 0) sb.append(' ');
            sb.append(union.get(k));
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(N + M)",
      spaceComplexity: "O(N + M) for output",
    },
    {
      number: 8,
      title: "Intersection of two sorted arrays",
      description:
        "Given two sorted integer arrays A and B of sizes N and M, return all common distinct elements present in both arrays in ascending order.",
      inputFormat: "First line contains N and M. Second line contains N sorted integers of A. Third line contains M sorted integers of B.",
      outputFormat: "Print the distinct common elements separated by spaces, or print Empty if none exist.",
      constraints: "1 <= N, M <= 10^5, -10^9 <= A[i], B[j] <= 10^9",
      sampleInput: "5 4\n1 2 2 3 4\n2 2 4 6",
      sampleOutput: "2 4",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), m = sc.nextInt();
        int[] a = new int[n], b = new int[m];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        for (int j = 0; j < m; j++) b[j] = sc.nextInt();

        List<Integer> res = new ArrayList<>();
        int i = 0, j = 0;
        while (i < n && j < m) {
            if (a[i] < b[j]) {
                i++;
            } else if (a[i] > b[j]) {
                j++;
            } else {
                if (res.isEmpty() || res.get(res.size() - 1) != a[i]) {
                    res.add(a[i]);
                }
                i++;
                j++;
            }
        }
        if (res.isEmpty()) {
            System.out.println("Empty");
            return;
        }
        StringBuilder sb = new StringBuilder();
        for (int k = 0; k < res.size(); k++) {
            if (k > 0) sb.append(' ');
            sb.append(res.get(k));
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(N + M)",
      spaceComplexity: "O(min(N, M)) for output",
    },
    {
      number: 9,
      title: "Merge two sorted arrays without extra space",
      description:
        "Given two sorted arrays A of size N and B of size M, rearrange their elements so that A holds the smallest N elements and B holds the largest M elements in sorted order using O(1) extra space.",
      inputFormat: "First line contains N and M. Second line contains N sorted integers of A. Third line contains M sorted integers of B.",
      outputFormat: "First line prints updated array A. Second line prints updated array B.",
      constraints: "1 <= N, M <= 10^5, -10^9 <= A[i], B[j] <= 10^9",
      sampleInput: "4 3\n1 3 5 7\n0 2 6",
      sampleOutput: "0 1 2 3\n5 6 7",
      javaCode: `import java.util.*;

public class Main {
    private static void swap(int[] a, int i, int[] b, int j) {
        int tmp = a[i];
        a[i] = b[j];
        b[j] = tmp;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), m = sc.nextInt();
        int[] a = new int[n], b = new int[m];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        for (int j = 0; j < m; j++) b[j] = sc.nextInt();

        int total = n + m;
        int gap = (total + 1) / 2;
        while (gap > 0) {
            int left = 0, right = gap;
            while (right < total) {
                if (left < n && right >= n) {
                    if (a[left] > b[right - n]) swap(a, left, b, right - n);
                } else if (left >= n) {
                    if (b[left - n] > b[right - n]) swap(b, left - n, b, right - n);
                } else {
                    if (a[left] > a[right]) swap(a, left, a, right);
                }
                left++;
                right++;
            }
            if (gap == 1) break;
            gap = (gap + 1) / 2;
        }
        StringBuilder s1 = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) s1.append(' ');
            s1.append(a[i]);
        }
        StringBuilder s2 = new StringBuilder();
        for (int j = 0; j < m; j++) {
            if (j > 0) s2.append(' ');
            s2.append(b[j]);
        }
        System.out.println(s1.toString());
        System.out.println(s2.toString());
    }
}`,
      timeComplexity: "O((N + M) log(N + M))",
      spaceComplexity: "O(1)",
    },
    {
      number: 10,
      title: "Sort an array of 0's 1's and 2's",
      description:
        "Given an array containing only 0s, 1s, and 2s, sort the array in-place in a single pass using the Dutch National Flag three-pointer algorithm.",
      inputFormat: "First line contains integer N. Second line contains N integers from {0, 1, 2}.",
      outputFormat: "Print the sorted array as space-separated integers.",
      constraints: "1 <= N <= 10^5",
      sampleInput: "6\n2 0 2 1 1 0",
      sampleOutput: "0 0 1 1 2 2",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int low = 0, mid = 0, high = n - 1;
        while (mid <= high) {
            if (arr[mid] == 0) {
                int tmp = arr[low]; arr[low] = arr[mid]; arr[mid] = tmp;
                low++; mid++;
            } else if (arr[mid] == 1) {
                mid++;
            } else {
                int tmp = arr[mid]; arr[mid] = arr[high]; arr[high] = tmp;
                high--;
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(arr[i]);
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 11,
      title: "Rearrange array elements by sign",
      description:
        "Given an even-length array containing equal numbers of positive and negative integers, rearrange the elements so that positive and negative integers alternate starting with a positive integer while preserving relative order within each sign group.",
      inputFormat: "First line contains even integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the rearranged array as space-separated integers.",
      constraints: "2 <= N <= 10^5, N is even",
      sampleInput: "6\n3 1 -2 -5 2 -4",
      sampleOutput: "3 -2 1 -5 2 -4",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] ans = new int[n];
        int posIdx = 0, negIdx = 1;
        for (int i = 0; i < n; i++) {
            int val = sc.nextInt();
            if (val >= 0) {
                ans[posIdx] = val;
                posIdx += 2;
            } else {
                ans[negIdx] = val;
                negIdx += 2;
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(ans[i]);
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 12,
      title: "Best time to buy and sell stock",
      description:
        "Given an array of daily stock prices of length N, find the maximum profit achievable from at most one buy followed by one sell on a later day. Return 0 if no profit is possible.",
      inputFormat: "First line contains integer N. Second line contains N space-separated stock prices.",
      outputFormat: "Print the maximum achievable profit.",
      constraints: "1 <= N <= 10^5, 0 <= prices[i] <= 10^4",
      sampleInput: "6\n7 1 5 3 6 4",
      sampleOutput: "5",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int minPrice = Integer.MAX_VALUE;
        int maxProfit = 0;
        for (int i = 0; i < n; i++) {
            int price = sc.nextInt();
            if (price < minPrice) minPrice = price;
            else if (price - minPrice > maxProfit) maxProfit = price - minPrice;
        }
        System.out.println(maxProfit);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 13,
      title: "Maximum Product of Three Numbers",
      description:
        "Given an integer array of size N (which may include negative values), find the maximum product obtainable from any three distinct indices.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the maximum product of three numbers.",
      constraints: "3 <= N <= 10^4, -1000 <= arr[i] <= 1000",
      sampleInput: "4\n-10 -10 5 2",
      sampleOutput: "500",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        long max1 = Long.MIN_VALUE, max2 = Long.MIN_VALUE, max3 = Long.MIN_VALUE;
        long min1 = Long.MAX_VALUE, min2 = Long.MAX_VALUE;
        for (int i = 0; i < n; i++) {
            long x = sc.nextLong();
            if (x >= max1) { max3 = max2; max2 = max1; max1 = x; }
            else if (x >= max2) { max3 = max2; max2 = x; }
            else if (x > max3) { max3 = x; }

            if (x <= min1) { min2 = min1; min1 = x; }
            else if (x < min2) { min2 = x; }
        }
        long ans = Math.max(max1 * max2 * max3, min1 * min2 * max1);
        System.out.println(ans);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 14,
      title: "Find the repeating and missing number",
      description:
        "Given an array of size N containing numbers from 1 to N where exactly one number A appears twice and one number B is missing, determine both A and B in O(N) time and O(1) space.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print two integers: the repeating number A followed by the missing number B.",
      constraints: "2 <= N <= 10^5, 1 <= arr[i] <= N",
      sampleInput: "5\n3 1 2 5 3",
      sampleOutput: "3 4",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        long n = sc.nextInt();
        long sumArr = 0, sumSqArr = 0;
        for (int i = 0; i < n; i++) {
            long val = sc.nextLong();
            sumArr += val;
            sumSqArr += val * val;
        }
        long expectedSum = n * (n + 1) / 2;
        long expectedSqSum = n * (n + 1) * (2 * n + 1) / 6;

        long diff = sumArr - expectedSum; // A - B
        long sqDiff = sumSqArr - expectedSqSum; // A^2 - B^2 = (A - B)(A + B)
        long sumAB = sqDiff / diff; // A + B

        long repeating = (diff + sumAB) / 2;
        long missing = repeating - diff;
        System.out.println(repeating + " " + missing);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 15,
      title: "Find the Duplicate Number",
      description:
        "Given an array of N + 1 integers where each integer lies in [1, N] and exactly one integer appears more than once, locate the duplicate number without modifying the array using Floyd's Cycle Detection algorithm.",
      inputFormat: "First line contains M = N + 1. Second line contains M space-separated integers.",
      outputFormat: "Print the duplicate integer.",
      constraints: "2 <= M <= 10^5, 1 <= arr[i] <= M - 1",
      sampleInput: "5\n1 3 4 2 2",
      sampleOutput: "2",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int m = sc.nextInt();
        int[] nums = new int[m];
        for (int i = 0; i < m; i++) nums[i] = sc.nextInt();

        int slow = nums[0], fast = nums[0];
        do {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while (slow != fast);

        slow = nums[0];
        while (slow != fast) {
            slow = nums[slow];
            fast = nums[fast];
        }
        System.out.println(slow);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 16,
      title: "3 Sum",
      description:
        "Given an integer array of size N, find all unique triplets (a, b, c) such that a + b + c = 0. Each triplet should be ordered non-decreasingly and printed in lexicographical order without duplicates.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print each unique triplet on a new line with space-separated elements, or print None if no valid triplet exists.",
      constraints: "3 <= N <= 3000, -10^5 <= arr[i] <= 10^5",
      sampleInput: "6\n-1 0 1 2 -1 -4",
      sampleOutput: "-1 -1 2\n-1 0 1",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();

        Arrays.sort(nums);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n - 2; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            int left = i + 1, right = n - 1;
            while (left < right) {
                long sum = (long) nums[i] + nums[left] + nums[right];
                if (sum == 0) {
                    sb.append(nums[i]).append(' ').append(nums[left]).append(' ').append(nums[right]).append('\\n');
                    left++;
                    right--;
                    while (left < right && nums[left] == nums[left - 1]) left++;
                    while (left < right && nums[right] == nums[right + 1]) right--;
                } else if (sum < 0) {
                    left++;
                } else {
                    right--;
                }
            }
        }
        System.out.print(sb.length() == 0 ? "None\\n" : sb.toString());
    }
}`,
      timeComplexity: "O(N^2)",
      spaceComplexity: "O(1) auxiliary space (excluding output)",
    },
  ],
};
