export default {
  topicNumber: 6,
  title: "Sorting and Binary search",
  slug: "sorting-and-binary-search",
  pdfFile: "TCS_NQT_06_Sorting_and_Binary_search.pdf",
  questions: [
    {
      number: 1,
      title: "Replace Elements by Their Rank",
      description:
        "Given an integer array of size N, replace each element with its 1-based rank when sorted in ascending order. Equal elements receive the exact same rank.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the transformed array of 1-based ranks separated by spaces.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "6\n20 15 26 2 98 6",
      sampleOutput: "4 3 5 1 6 2",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] arr = new int[n];
        int[] sorted = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
            sorted[i] = arr[i];
        }
        Arrays.sort(sorted);
        Map<Integer, Integer> rank = new HashMap<>();
        int r = 1;
        for (int val : sorted) {
            if (!rank.containsKey(val)) rank.put(val, r++);
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(rank.get(arr[i]));
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 2,
      title: "Sort Elements of an Array by Frequency",
      description:
        "Given an array of N integers, sort the elements in descending order of frequency. When two elements have identical frequency, place the smaller value first.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the frequency-sorted elements separated by spaces.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "6\n1 2 3 2 4 3",
      sampleOutput: "2 2 3 3 1 4",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        Integer[] arr = new Integer[n];
        Map<Integer, Integer> freq = new HashMap<>();
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
            freq.put(arr[i], freq.getOrDefault(arr[i], 0) + 1);
        }
        Arrays.sort(arr, (a, b) -> {
            int fa = freq.get(a), fb = freq.get(b);
            if (fa != fb) return Integer.compare(fb, fa);
            return Integer.compare(a, b);
        });
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(arr[i]);
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 3,
      title: "First and last occurrence",
      description:
        "Given a non-decreasing sorted array of N integers and a target X, find the 0-based first and last positions of X using binary search, or print -1 -1 if absent.",
      inputFormat: "First line contains N and target X. Second line contains N sorted space-separated integers.",
      outputFormat: "Print firstIndex lastIndex separated by space.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i], X <= 10^9",
      sampleInput: "6 8\n5 7 7 8 8 10",
      sampleOutput: "3 4",
      javaCode: `import java.util.*;

public class Main {
    private static int findBound(int[] arr, int x, boolean first) {
        int lo = 0, hi = arr.length - 1, ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (arr[mid] == x) {
                ans = mid;
                if (first) hi = mid - 1;
                else lo = mid + 1;
            } else if (arr[mid] < x) {
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return ans;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), x = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        System.out.println(findBound(arr, x, true) + " " + findBound(arr, x, false));
    }
}`,
      timeComplexity: "O(log N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 4,
      title: "Count Occurrences in a Sorted Array",
      description:
        "Given a sorted array of N integers and a target integer X, count the total number of times X appears in the array in logarithmic time.",
      inputFormat: "First line contains N and target X. Second line contains N sorted integers.",
      outputFormat: "Print the frequency count of X.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i], X <= 10^9",
      sampleInput: "7 3\n1 1 2 2 2 2 3",
      sampleOutput: "1",
      javaCode: `import java.util.*;

public class Main {
    private static int lowerBound(int[] arr, int target) {
        int lo = 0, hi = arr.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (arr[mid] >= target) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), x = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int first = lowerBound(arr, x);
        if (first == n || arr[first] != x) {
            System.out.println(0);
            return;
        }
        int after = lowerBound(arr, x + 1);
        System.out.println(after - first);
    }
}`,
      timeComplexity: "O(log N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 5,
      title: "Find square root of a number",
      description:
        "Given a non-negative integer N, find and print the floor of its integer square root using binary search without using built-in Math.sqrt.",
      inputFormat: "A single line containing non-negative integer N.",
      outputFormat: "Print floor(sqrt(N)).",
      constraints: "0 <= N <= 2^31 - 1",
      sampleInput: "28",
      sampleOutput: "5",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLong()) return;
        long n = sc.nextLong();
        if (n < 2) {
            System.out.println(n);
            return;
        }
        long lo = 1, hi = n / 2, ans = 1;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            if (mid <= n / mid) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        System.out.println(ans);
    }
}`,
      timeComplexity: "O(log N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 6,
      title: "Merge Sorting",
      description:
        "Given an unsorted array of N integers, sort the array in non-decreasing order using the divide-and-conquer Merge Sort algorithm.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the sorted array separated by spaces.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "5\n4 1 3 9 7",
      sampleOutput: "1 3 4 7 9",
      javaCode: `import java.util.*;

public class Main {
    private static void merge(int[] arr, int l, int m, int r, int[] temp) {
        int i = l, j = m + 1, k = l;
        while (i <= m && j <= r) {
            temp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];
        }
        while (i <= m) temp[k++] = arr[i++];
        while (j <= r) temp[k++] = arr[j++];
        for (int p = l; p <= r; p++) arr[p] = temp[p];
    }

    private static void mergeSort(int[] arr, int l, int r, int[] temp) {
        if (l >= r) return;
        int mid = l + (r - l) / 2;
        mergeSort(arr, l, mid, temp);
        mergeSort(arr, mid + 1, r, temp);
        merge(arr, l, mid, r, temp);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        mergeSort(arr, 0, n - 1, new int[n]);

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(arr[i]);
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 7,
      title: "Sort Threats",
      description:
        "Given N security threats each described by [id, severity, exploitability], compute score = 2 * severity + exploitability. Sort threats in descending order of score, breaking ties by ascending id.",
      inputFormat: "First line contains N. Next N lines contain three space-separated integers: id severity exploitability.",
      outputFormat: "Print each sorted threat's id severity exploitability on a new line.",
      constraints: "1 <= N <= 10^5, 1 <= id, severity, exploitability <= 10^9",
      sampleInput: "3\n101 2 3\n102 3 2\n103 1 5",
      sampleOutput: "102 3 2\n101 2 3\n103 1 5",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        long[][] threats = new long[n][3];
        for (int i = 0; i < n; i++) {
            threats[i][0] = sc.nextLong();
            threats[i][1] = sc.nextLong();
            threats[i][2] = sc.nextLong();
        }
        Arrays.sort(threats, (a, b) -> {
            long scoreA = 2L * a[1] + a[2];
            long scoreB = 2L * b[1] + b[2];
            if (scoreA != scoreB) return Long.compare(scoreB, scoreA);
            return Long.compare(a[0], b[0]);
        });
        StringBuilder sb = new StringBuilder();
        for (long[] t : threats) {
            sb.append(t[0]).append(' ').append(t[1]).append(' ').append(t[2]).append('\\n');
        }
        System.out.print(sb.toString());
    }
}`,
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(log N) sorting stack",
    },
    {
      number: 8,
      title: "K-th Largest element in an array",
      description:
        "Given an integer array of size N and an integer K, find the K-th largest element in sorted order using a min-heap of size K without sorting the entire array.",
      inputFormat: "First line contains N and K. Second line contains N space-separated integers.",
      outputFormat: "Print the K-th largest element.",
      constraints: "1 <= K <= N <= 10^5, -10^4 <= arr[i] <= 10^4",
      sampleInput: "6 2\n3 2 1 5 6 4",
      sampleOutput: "5",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), k = sc.nextInt();
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int i = 0; i < n; i++) {
            minHeap.offer(sc.nextInt());
            if (minHeap.size() > k) minHeap.poll();
        }
        System.out.println(minHeap.peek());
    }
}`,
      timeComplexity: "O(N log K)",
      spaceComplexity: "O(K)",
    },
    {
      number: 9,
      title: "Search in rotated sorted array-I",
      description:
        "Given a sorted array of N distinct integers that has been rotated at an unknown pivot index and a target value T, find the 0-based index of T in O(log N) time, or print -1 if not found.",
      inputFormat: "First line contains N and target T. Second line contains N space-separated integers.",
      outputFormat: "Print the 0-based index of T, or -1.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i], T <= 10^9",
      sampleInput: "7 0\n4 5 6 7 0 1 2",
      sampleOutput: "4",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), target = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int lo = 0, hi = n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (arr[mid] == target) {
                System.out.println(mid);
                return;
            }
            if (arr[lo] <= arr[mid]) {
                if (target >= arr[lo] && target < arr[mid]) hi = mid - 1;
                else lo = mid + 1;
            } else {
                if (target > arr[mid] && target <= arr[hi]) lo = mid + 1;
                else hi = mid - 1;
            }
        }
        System.out.println(-1);
    }
}`,
      timeComplexity: "O(log N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 10,
      title: "Find peak element",
      description:
        "A peak element is strictly greater than its adjacent neighbors (assuming -infinity outside array boundaries). Given an integer array of size N where adjacent elements differ, find the index of any peak element in O(log N) time.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the 0-based index of a peak element.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "4\n1 2 3 1",
      sampleOutput: "2",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        if (n == 1) { System.out.println(0); return; }
        if (arr[0] > arr[1]) { System.out.println(0); return; }
        if (arr[n - 1] > arr[n - 2]) { System.out.println(n - 1); return; }

        int lo = 1, hi = n - 2;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (arr[mid] > arr[mid - 1] && arr[mid] > arr[mid + 1]) {
                System.out.println(mid);
                return;
            } else if (arr[mid] < arr[mid + 1]) {
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
    }
}`,
      timeComplexity: "O(log N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 11,
      title: "Koko eating bananas",
      description:
        "Given N piles of bananas where pile i has piles[i] bananas and H total hours, find the minimum integer eating speed K (bananas per hour) such that all bananas can be eaten within H hours. Each hour, at most K bananas are eaten from one chosen pile.",
      inputFormat: "First line contains N and H. Second line contains N space-separated pile sizes.",
      outputFormat: "Print the minimum eating speed K.",
      constraints: "1 <= N <= 10^4, N <= H <= 10^9, 1 <= piles[i] <= 10^9",
      sampleInput: "4 8\n3 6 7 11",
      sampleOutput: "4",
      javaCode: `import java.util.*;

public class Main {
    private static boolean canFinish(int[] piles, long h, long speed) {
        long hours = 0;
        for (int p : piles) {
            hours += (p + speed - 1) / speed;
        }
        return hours <= h;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        long h = sc.nextLong();
        int[] piles = new int[n];
        long maxPile = 1;
        for (int i = 0; i < n; i++) {
            piles[i] = sc.nextInt();
            if (piles[i] > maxPile) maxPile = piles[i];
        }
        long lo = 1, hi = maxPile, ans = maxPile;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            if (canFinish(piles, h, mid)) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        System.out.println(ans);
    }
}`,
      timeComplexity: "O(N log(maxPile))",
      spaceComplexity: "O(1)",
    },
    {
      number: 12,
      title: "Book Allocation Problem",
      description:
        "Given N books with pages[i] pages each and M students, allocate contiguous books so every student receives at least one book and the maximum pages assigned to any student is minimized. Print -1 if N < M.",
      inputFormat: "First line contains N and M. Second line contains N space-separated page counts.",
      outputFormat: "Print the minimized maximum pages allocated to a student, or -1.",
      constraints: "1 <= N, M <= 10^5, 1 <= pages[i] <= 10^6",
      sampleInput: "4 2\n12 34 67 90",
      sampleOutput: "113",
      javaCode: `import java.util.*;

public class Main {
    private static boolean isPossible(long[] pages, int m, long limit) {
        int students = 1;
        long sum = 0;
        for (long p : pages) {
            if (sum + p <= limit) {
                sum += p;
            } else {
                students++;
                sum = p;
                if (students > m) return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), m = sc.nextInt();
        long[] pages = new long[n];
        long lo = 0, hi = 0;
        for (int i = 0; i < n; i++) {
            pages[i] = sc.nextLong();
            if (pages[i] > lo) lo = pages[i];
            hi += pages[i];
        }
        if (m > n) {
            System.out.println(-1);
            return;
        }
        long ans = hi;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            if (isPossible(pages, m, mid)) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        System.out.println(ans);
    }
}`,
      timeComplexity: "O(N log(sum(pages)))",
      spaceComplexity: "O(1)",
    },
    {
      number: 13,
      title: "Count Inversions",
      description:
        "Given an array of N integers, count the total number of inversion pairs (i, j) where i < j and arr[i] > arr[j] using Merge Sort.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the total number of inversions.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "5\n2 4 1 3 5",
      sampleOutput: "3",
      javaCode: `import java.util.*;

public class Main {
    private static long mergeCount(long[] arr, int l, int m, int r, long[] temp) {
        int i = l, j = m + 1, k = l;
        long inv = 0;
        while (i <= m && j <= r) {
            if (arr[i] <= arr[j]) {
                temp[k++] = arr[i++];
            } else {
                inv += (m - i + 1);
                temp[k++] = arr[j++];
            }
        }
        while (i <= m) temp[k++] = arr[i++];
        while (j <= r) temp[k++] = arr[j++];
        for (int p = l; p <= r; p++) arr[p] = temp[p];
        return inv;
    }

    private static long sortCount(long[] arr, int l, int r, long[] temp) {
        if (l >= r) return 0;
        int mid = l + (r - l) / 2;
        long inv = sortCount(arr, l, mid, temp);
        inv += sortCount(arr, mid + 1, r, temp);
        inv += mergeCount(arr, l, mid, r, temp);
        return inv;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        long[] arr = new long[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextLong();
        System.out.println(sortCount(arr, 0, n - 1, new long[n]));
    }
}`,
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
    },
  ],
};
