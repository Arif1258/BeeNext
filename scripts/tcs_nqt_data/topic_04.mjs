export default {
  topicNumber: 4,
  title: "Frequency Counting and Hashing",
  slug: "frequency-counting-and-hashing",
  pdfFile: "TCS_NQT_04_Frequency_Counting_and_Hashing.pdf",
  questions: [
    {
      number: 1,
      title: "Counting Frequencies of Array Elements",
      description:
        "Given an integer array of size N, count the frequency of each distinct element and print the element-frequency pairs sorted by element value ascending.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print each distinct value and its frequency separated by space on a new line.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "6\n10 5 10 15 10 5",
      sampleOutput: "5 2\n10 3\n15 1",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        Map<Integer, Integer> freq = new TreeMap<>();
        for (int i = 0; i < n; i++) {
            int val = sc.nextInt();
            freq.put(val, freq.getOrDefault(val, 0) + 1);
        }
        StringBuilder sb = new StringBuilder();
        for (Map.Entry<Integer, Integer> e : freq.entrySet()) {
            sb.append(e.getKey()).append(' ').append(e.getValue()).append('\\n');
        }
        System.out.print(sb.toString());
    }
}`,
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 2,
      title: "Highest Occurring Element in an Array",
      description:
        "Given an array of N integers, find the element that appears the maximum number of times. If multiple elements share the highest frequency, output the smallest among them.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the highest occurring element.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "6\n4 4 5 5 6 4",
      sampleOutput: "4",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        Map<Integer, Integer> freq = new HashMap<>();
        for (int i = 0; i < n; i++) {
            int val = sc.nextInt();
            freq.put(val, freq.getOrDefault(val, 0) + 1);
        }
        int bestElem = 0, maxCount = -1;
        for (Map.Entry<Integer, Integer> e : freq.entrySet()) {
            int key = e.getKey(), cnt = e.getValue();
            if (cnt > maxCount || (cnt == maxCount && key < bestElem)) {
                maxCount = cnt;
                bestElem = key;
            }
        }
        System.out.println(bestElem);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 3,
      title: "Find All Non-Repeating Elements in Array",
      description:
        "Given an array of N integers, find and print all elements that appear exactly once in the array while preserving their original order of appearance.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print all non-repeating elements separated by spaces, or print None if no such element exists.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "6\n1 2 -1 1 3 1",
      sampleOutput: "2 -1 3",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] arr = new int[n];
        Map<Integer, Integer> freq = new HashMap<>();
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
            freq.put(arr[i], freq.getOrDefault(arr[i], 0) + 1);
        }
        StringBuilder sb = new StringBuilder();
        for (int val : arr) {
            if (freq.get(val) == 1) {
                if (sb.length() > 0) sb.append(' ');
                sb.append(val);
            }
        }
        System.out.println(sb.length() == 0 ? "None" : sb.toString());
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 4,
      title: "Find All Repeating Elements in an Array",
      description:
        "Given an array of N integers, print all distinct elements that occur more than once in ascending order.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print repeating elements separated by spaces in ascending order, or None if all elements are unique.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "8\n1 1 2 3 4 4 5 2",
      sampleOutput: "1 2 4",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        Map<Integer, Integer> freq = new TreeMap<>();
        for (int i = 0; i < n; i++) {
            int val = sc.nextInt();
            freq.put(val, freq.getOrDefault(val, 0) + 1);
        }
        StringBuilder sb = new StringBuilder();
        for (Map.Entry<Integer, Integer> e : freq.entrySet()) {
            if (e.getValue() > 1) {
                if (sb.length() > 0) sb.append(' ');
                sb.append(e.getKey());
            }
        }
        System.out.println(sb.length() == 0 ? "None" : sb.toString());
    }
}`,
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 5,
      title: "Remove Duplicates from Unsorted Array",
      description:
        "Given an unsorted array of N integers, remove duplicate occurrences while keeping only the first appearance of each element in its original relative order.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the unique elements in original order separated by spaces.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "7\n2 3 1 9 3 1 3",
      sampleOutput: "2 3 1 9",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        Set<Integer> seen = new LinkedHashSet<>();
        for (int i = 0; i < n; i++) {
            seen.add(sc.nextInt());
        }
        StringBuilder sb = new StringBuilder();
        for (int val : seen) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(val);
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 6,
      title: "Check if Array is Subset of Another",
      description:
        "Given two arrays A of size N and B of size M, check whether every element of A (counting multiplicities, so every value of A appears in B with sufficient frequency) is contained within B.",
      inputFormat: "First line contains N and M. Second line contains N integers of A. Third line contains M integers of B.",
      outputFormat: "Print Yes if A is a subset of B, otherwise print No.",
      constraints: "1 <= N <= M <= 10^5, -10^9 <= A[i], B[j] <= 10^9",
      sampleInput: "3 5\n1 3 2\n2 4 1 3 5",
      sampleOutput: "Yes",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), m = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        Map<Integer, Integer> freqB = new HashMap<>();
        for (int j = 0; j < m; j++) {
            int val = sc.nextInt();
            freqB.put(val, freqB.getOrDefault(val, 0) + 1);
        }
        for (int val : a) {
            int count = freqB.getOrDefault(val, 0);
            if (count == 0) {
                System.out.println("No");
                return;
            }
            freqB.put(val, count - 1);
        }
        System.out.println("Yes");
    }
}`,
      timeComplexity: "O(N + M)",
      spaceComplexity: "O(M)",
    },
    {
      number: 7,
      title: "Find All Symmetric Pairs",
      description:
        "Given N pairs of integers (a, b), two pairs (a, b) and (c, d) are symmetric if a = d and b = c. Find and print all symmetric pairs encountered (printing each symmetric match once in discovery order).",
      inputFormat: "First line contains integer N. Next N lines each contain two integers a and b.",
      outputFormat: "Print each symmetric pair (b, a) on a new line, or print None if no symmetric pair exists.",
      constraints: "1 <= N <= 10^5, -10^9 <= a, b <= 10^9",
      sampleInput: "5\n1 2\n2 1\n3 4\n4 5\n5 4",
      sampleOutput: "1 2\n4 5",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        Map<Integer, Integer> map = new HashMap<>();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            int first = sc.nextInt();
            int second = sc.nextInt();
            Integer prev = map.get(second);
            if (prev != null && prev == first) {
                sb.append(second).append(' ').append(first).append('\\n');
            } else {
                map.put(first, second);
            }
        }
        System.out.print(sb.length() == 0 ? "None\\n" : sb.toString());
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 8,
      title: "Two Sum",
      description:
        "Given an array of N integers and a target integer T, find two distinct indices i and j (i < j) such that arr[i] + arr[j] = T.",
      inputFormat: "First line contains N and target T. Second line contains N space-separated integers.",
      outputFormat: "Print the two 0-based indices separated by space, or -1 -1 if no pair sums to T.",
      constraints: "2 <= N <= 10^5, -10^9 <= arr[i], T <= 10^9",
      sampleInput: "4 9\n2 7 11 15",
      sampleOutput: "0 1",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        long target = sc.nextLong();
        Map<Long, Integer> seen = new HashMap<>();
        for (int i = 0; i < n; i++) {
            long val = sc.nextLong();
            long need = target - val;
            if (seen.containsKey(need)) {
                System.out.println(seen.get(need) + " " + i);
                return;
            }
            seen.put(val, i);
        }
        System.out.println("-1 -1");
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 9,
      title: "Majority Element-I",
      description:
        "Given an integer array of size N where a majority element appears strictly more than N / 2 times, find that majority element using Boyer-Moore Voting Algorithm in O(1) auxiliary space.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the majority element.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "7\n2 2 1 1 1 2 2",
      sampleOutput: "2",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int candidate = 0, count = 0;
        for (int i = 0; i < n; i++) {
            int val = sc.nextInt();
            if (count == 0) {
                candidate = val;
                count = 1;
            } else if (val == candidate) {
                count++;
            } else {
                count--;
            }
        }
        System.out.println(candidate);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 10,
      title: "Longest Consecutive Sequence in an Array",
      description:
        "Given an unsorted array of N integers, find the length of the longest sequence of consecutive integer values (in any order within the array) in O(N) expected time.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the length of the longest consecutive sequence.",
      constraints: "0 <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "6\n100 4 200 1 3 2",
      sampleOutput: "4",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        Set<Integer> set = new HashSet<>();
        for (int i = 0; i < n; i++) set.add(sc.nextInt());

        int longest = 0;
        for (int num : set) {
            if (!set.contains(num - 1)) {
                int curr = num;
                int streak = 1;
                while (set.contains(curr + 1)) {
                    curr++;
                    streak++;
                }
                if (streak > longest) longest = streak;
            }
        }
        System.out.println(longest);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
    },
  ],
};
