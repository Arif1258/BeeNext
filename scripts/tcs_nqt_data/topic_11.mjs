export default {
  topicNumber: 11,
  title: "Greedy selection, Intervals and Heaps",
  slug: "greedy-selection-intervals-and-heaps",
  pdfFile: "TCS_NQT_11_Greedy_selection_Intervals_and_Heaps.pdf",
  questions: [
    {
      number: 1,
      title: "N meetings in one room",
      description:
        "Given N meetings with start times and end times in a single meeting room, find the maximum number of non-overlapping meetings that can be scheduled if a new meeting can start only strictly after the previous meeting ends.",
      inputFormat: "First line contains integer N. Second line contains N start times. Third line contains N end times.",
      outputFormat: "Print the maximum number of meetings that can be held.",
      constraints: "1 <= N <= 10^5, 0 <= start[i] < end[i] <= 10^9",
      sampleInput: "6\n1 3 0 5 8 5\n2 4 6 7 9 9",
      sampleOutput: "4",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[][] meetings = new int[n][2];
        for (int i = 0; i < n; i++) meetings[i][0] = sc.nextInt();
        for (int i = 0; i < n; i++) meetings[i][1] = sc.nextInt();

        Arrays.sort(meetings, (a, b) -> a[1] != b[1] ? Integer.compare(a[1], b[1]) : Integer.compare(a[0], b[0]));
        int count = 0, lastEnd = Integer.MIN_VALUE;
        for (int[] m : meetings) {
            if (m[0] > lastEnd) {
                count++;
                lastEnd = m[1];
            }
        }
        System.out.println(count);
    }
}`,
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 2,
      title: "Merge Overlapping Subintervals",
      description:
        "Given N intervals [start, end], merge all overlapping intervals and print the resulting non-overlapping intervals sorted by start time.",
      inputFormat: "First line contains integer N. Next N lines contain two space-separated integers start and end.",
      outputFormat: "Print each merged interval on a new line as start end.",
      constraints: "1 <= N <= 10^5, 0 <= start <= end <= 10^9",
      sampleInput: "4\n1 3\n2 6\n8 10\n15 18",
      sampleOutput: "1 6\n8 10\n15 18",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[][] intervals = new int[n][2];
        for (int i = 0; i < n; i++) {
            intervals[i][0] = sc.nextInt();
            intervals[i][1] = sc.nextInt();
        }
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> merged = new ArrayList<>();
        for (int[] iv : intervals) {
            if (merged.isEmpty() || merged.get(merged.size() - 1)[1] < iv[0]) {
                merged.add(new int[]{iv[0], iv[1]});
            } else {
                merged.get(merged.size() - 1)[1] = Math.max(merged.get(merged.size() - 1)[1], iv[1]);
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int[] iv : merged) {
            sb.append(iv[0]).append(' ').append(iv[1]).append('\\n');
        }
        System.out.print(sb.toString());
    }
}`,
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 3,
      title: "Minimum number of platforms required for a railway",
      description:
        "Given arrival and departure times (in HHMM integer format) of N trains at a station, determine the minimum number of railway platforms required so no train ever has to wait. Note that arrival and departure at the exact same time require separate platforms.",
      inputFormat: "First line contains integer N. Second line contains N arrival times. Third line contains N departure times.",
      outputFormat: "Print the minimum number of platforms needed.",
      constraints: "1 <= N <= 10^5, 0 <= arr[i] <= dep[i] <= 2359",
      sampleInput: "6\n900 940 950 1100 1500 1800\n910 1200 1120 1130 1900 2000",
      sampleOutput: "3",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] arr = new int[n], dep = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        for (int i = 0; i < n; i++) dep[i] = sc.nextInt();

        Arrays.sort(arr);
        Arrays.sort(dep);
        int i = 0, j = 0, platforms = 0, maxPlatforms = 0;
        while (i < n) {
            if (arr[i] <= dep[j]) {
                platforms++;
                if (platforms > maxPlatforms) maxPlatforms = platforms;
                i++;
            } else {
                platforms--;
                j++;
            }
        }
        System.out.println(maxPlatforms);
    }
}`,
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1) auxiliary space",
    },
    {
      number: 4,
      title: "Jump Game - I",
      description:
        "Given an array of N non-negative integers where nums[i] specifies the maximum jump length from index i, determine whether you can reach the last index starting from index 0.",
      inputFormat: "First line contains integer N. Second line contains N space-separated non-negative integers.",
      outputFormat: "Print true if the last index is reachable, otherwise print false.",
      constraints: "1 <= N <= 10^5, 0 <= nums[i] <= 10^5",
      sampleInput: "5\n2 3 1 1 4",
      sampleOutput: "true",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int maxReach = 0;
        boolean possible = true;
        for (int i = 0; i < n; i++) {
            int jump = sc.nextInt();
            if (i > maxReach) possible = false;
            if (possible) maxReach = Math.max(maxReach, i + jump);
        }
        System.out.println(possible);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 5,
      title: "Minimum Cost to Connect Sticks",
      description:
        "Given N sticks of positive lengths, joining two sticks of lengths x and y costs x + y and merges them into one stick of length x + y. Find the minimum total cost to connect all sticks into a single stick using a min-heap.",
      inputFormat: "First line contains integer N. Second line contains N space-separated positive stick lengths.",
      outputFormat: "Print the minimum total cost.",
      constraints: "1 <= N <= 10^5, 1 <= length[i] <= 10^5",
      sampleInput: "4\n1 8 3 5",
      sampleOutput: "30",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        PriorityQueue<Long> minHeap = new PriorityQueue<>();
        for (int i = 0; i < n; i++) minHeap.offer(sc.nextLong());

        long totalCost = 0;
        while (minHeap.size() > 1) {
            long combined = minHeap.poll() + minHeap.poll();
            totalCost += combined;
            minHeap.offer(combined);
        }
        System.out.println(totalCost);
    }
}`,
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
    },
  ],
};
