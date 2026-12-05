export default {
  topicNumber: 7,
  title: "Prefix sums and Sliding Windows",
  slug: "prefix-sums-and-sliding-windows",
  pdfFile: "TCS_NQT_07_Prefix_sums_and_Sliding_Windows.pdf",
  questions: [
    {
      number: 1,
      title: "Finding Equilibrium Index in an Array",
      description:
        "Given an integer array of size N, find the leftmost 0-based index where the sum of elements strictly to its left equals the sum of elements strictly to its right. Print -1 if no such index exists.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the leftmost equilibrium index, or -1.",
      constraints: "1 <= N <= 10^5, -10^6 <= arr[i] <= 10^6",
      sampleInput: "6\n1 7 3 6 5 6",
      sampleOutput: "3",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        long[] arr = new long[n];
        long totalSum = 0;
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextLong();
            totalSum += arr[i];
        }
        long leftSum = 0;
        for (int i = 0; i < n; i++) {
            long rightSum = totalSum - leftSum - arr[i];
            if (leftSum == rightSum) {
                System.out.println(i);
                return;
            }
            leftSum += arr[i];
        }
        System.out.println(-1);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1) auxiliary space beyond input array",
    },
    {
      number: 2,
      title: "Max Odd Numbers in K Window",
      description:
        "Given an integer array of size N and a window size K, find the maximum number of odd integers inside any contiguous subarray of length K.",
      inputFormat: "First line contains N and K. Second line contains N space-separated integers.",
      outputFormat: "Print the maximum count of odd numbers in any window of size K.",
      constraints: "1 <= K <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "6 3\n2 3 5 4 7 9",
      sampleOutput: "2",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), k = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int oddCount = 0;
        for (int i = 0; i < k; i++) {
            if ((arr[i] & 1) != 0) oddCount++;
        }
        int maxOdd = oddCount;
        for (int i = k; i < n; i++) {
            if ((arr[i] & 1) != 0) oddCount++;
            if ((arr[i - k] & 1) != 0) oddCount--;
            if (oddCount > maxOdd) maxOdd = oddCount;
        }
        System.out.println(maxOdd);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1) auxiliary space",
    },
    {
      number: 3,
      title: "Diet Plan Performance",
      description:
        "Given daily calorie intakes for N days along with integers K, lower, and upper: evaluate every consecutive K-day window's calorie sum T. Subtract 1 point if T < lower, add 1 point if T > upper, and add 0 otherwise. Print the total final score.",
      inputFormat: "First line contains N, K, lower, upper. Second line contains N space-separated calorie integers.",
      outputFormat: "Print the net total points earned.",
      constraints: "1 <= K <= N <= 10^5, 0 <= lower <= upper, 0 <= calories[i] <= 2 * 10^4",
      sampleInput: "5 1 3 3\n1 2 3 4 5",
      sampleOutput: "0",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), k = sc.nextInt();
        long lower = sc.nextLong(), upper = sc.nextLong();
        long[] cal = new long[n];
        for (int i = 0; i < n; i++) cal[i] = sc.nextLong();

        long sum = 0;
        for (int i = 0; i < k; i++) sum += cal[i];
        int points = 0;
        if (sum < lower) points--;
        else if (sum > upper) points++;

        for (int i = k; i < n; i++) {
            sum += cal[i] - cal[i - k];
            if (sum < lower) points--;
            else if (sum > upper) points++;
        }
        System.out.println(points);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1) auxiliary space",
    },
    {
      number: 4,
      title: "Distinct Numbers in Each Subarray",
      description:
        "Given an integer array of size N and window size K, calculate the number of distinct integers present in every contiguous subarray of length K from left to right.",
      inputFormat: "First line contains N and K. Second line contains N space-separated integers.",
      outputFormat: "Print the N - K + 1 distinct counts separated by spaces.",
      constraints: "1 <= K <= N <= 10^5, 1 <= arr[i] <= 10^5",
      sampleInput: "7 4\n1 2 3 2 2 1 3",
      sampleOutput: "3 2 3 3",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), k = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        Map<Integer, Integer> freq = new HashMap<>();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            freq.put(arr[i], freq.getOrDefault(arr[i], 0) + 1);
            if (i >= k) {
                int out = arr[i - k];
                int c = freq.get(out) - 1;
                if (c == 0) freq.remove(out);
                else freq.put(out, c);
            }
            if (i >= k - 1) {
                if (sb.length() > 0) sb.append(' ');
                sb.append(freq.size());
            }
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(K)",
    },
    {
      number: 5,
      title: "Kadane's Algorithm",
      description:
        "Given a non-empty integer array of size N (containing positive and/or negative numbers), find the largest possible sum of any contiguous non-empty subarray.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the maximum contiguous subarray sum.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "9\n-2 1 -3 4 -1 2 1 -5 4",
      sampleOutput: "6",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        long best = Long.MIN_VALUE;
        long curr = 0;
        for (int i = 0; i < n; i++) {
            long val = sc.nextLong();
            curr = Math.max(val, curr + val);
            if (curr > best) best = curr;
        }
        System.out.println(best);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 6,
      title: "Count subarrays with given sum",
      description:
        "Given an integer array of size N (which may include negative values and zeros) and an integer K, count the total number of contiguous subarrays whose sum equals K.",
      inputFormat: "First line contains N and target sum K. Second line contains N space-separated integers.",
      outputFormat: "Print the number of subarrays with sum K.",
      constraints: "1 <= N <= 10^5, -10^4 <= arr[i] <= 10^4, -10^9 <= K <= 10^9",
      sampleInput: "5 2\n1 1 1 2 -1",
      sampleOutput: "4",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        long k = sc.nextLong();
        Map<Long, Integer> prefixCount = new HashMap<>();
        prefixCount.put(0L, 1);

        long sum = 0, total = 0;
        for (int i = 0; i < n; i++) {
            sum += sc.nextLong();
            total += prefixCount.getOrDefault(sum - k, 0);
            prefixCount.put(sum, prefixCount.getOrDefault(sum, 0) + 1);
        }
        System.out.println(total);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 7,
      title: "Longest subarray with sum K",
      description:
        "Given an integer array of size N (which may include positive, zero, and negative values) and an integer K, find the length of the longest contiguous subarray whose sum equals K.",
      inputFormat: "First line contains N and target K. Second line contains N space-separated integers.",
      outputFormat: "Print the length of the longest subarray with sum K (0 if none exists).",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i], K <= 10^9",
      sampleInput: "6 15\n10 5 2 7 1 9",
      sampleOutput: "4",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        long k = sc.nextLong();
        Map<Long, Integer> firstIdx = new HashMap<>();
        long sum = 0;
        int maxLen = 0;
        for (int i = 0; i < n; i++) {
            sum += sc.nextLong();
            if (sum == k) maxLen = i + 1;
            if (firstIdx.containsKey(sum - k)) {
                maxLen = Math.max(maxLen, i - firstIdx.get(sum - k));
            }
            firstIdx.putIfAbsent(sum, i);
        }
        System.out.println(maxLen);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 8,
      title: "Largest Subarray with Sum 0",
      description:
        "Given an integer array of size N containing positive, negative, or zero elements, find the maximum length of a contiguous subarray with a total sum equal to 0.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the length of the largest zero-sum subarray.",
      constraints: "1 <= N <= 10^5, -10^5 <= arr[i] <= 10^5",
      sampleInput: "8\n15 -2 2 -8 1 7 10 23",
      sampleOutput: "5",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        Map<Long, Integer> firstIdx = new HashMap<>();
        firstIdx.put(0L, -1);
        long sum = 0;
        int maxLen = 0;
        for (int i = 0; i < n; i++) {
            sum += sc.nextLong();
            if (firstIdx.containsKey(sum)) {
                maxLen = Math.max(maxLen, i - firstIdx.get(sum));
            } else {
                firstIdx.put(sum, i);
            }
        }
        System.out.println(maxLen);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 9,
      title: "Count of Subarrays with Sum Divisible by K",
      description:
        "Given an integer array of size N and a positive integer K, return the count of non-empty contiguous subarrays whose element sum is divisible by K.",
      inputFormat: "First line contains N and K. Second line contains N space-separated integers.",
      outputFormat: "Print the count of subarrays whose sum is divisible by K.",
      constraints: "1 <= N <= 10^5, 2 <= K <= 10^4, -10^4 <= arr[i] <= 10^4",
      sampleInput: "6 5\n4 5 0 -2 -3 1",
      sampleOutput: "7",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), k = sc.nextInt();
        int[] modCount = new int[k];
        modCount[0] = 1;
        long prefix = 0, ans = 0;
        for (int i = 0; i < n; i++) {
            prefix += sc.nextLong();
            int rem = (int) (((prefix % k) + k) % k);
            ans += modCount[rem];
            modCount[rem]++;
        }
        System.out.println(ans);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(K)",
    },
    {
      number: 10,
      title: "Binary Subarrays With Sum",
      description:
        "Given a binary array containing only 0s and 1s and an integer goal, count how many non-empty contiguous subarrays have sum equal to goal in O(1) extra space.",
      inputFormat: "First line contains N and goal. Second line contains N binary integers.",
      outputFormat: "Print the number of subarrays with sum equal to goal.",
      constraints: "1 <= N <= 3 * 10^4, 0 <= goal <= N",
      sampleInput: "5 2\n1 0 1 0 1",
      sampleOutput: "4",
      javaCode: `import java.util.*;

public class Main {
    private static long atMost(int[] nums, int goal) {
        if (goal < 0) return 0;
        int l = 0, sum = 0;
        long count = 0;
        for (int r = 0; r < nums.length; r++) {
            sum += nums[r];
            while (sum > goal) {
                sum -= nums[l++];
            }
            count += (r - l + 1);
        }
        return count;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), goal = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(atMost(nums, goal) - atMost(nums, goal - 1));
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1) auxiliary space",
    },
    {
      number: 11,
      title: "Longest Substring Without Repeating Characters",
      description:
        "Given a string S, determine the length of the longest contiguous substring that contains no duplicate characters.",
      inputFormat: "A single line containing string S.",
      outputFormat: "Print the maximum substring length with all distinct characters.",
      constraints: "0 <= |S| <= 5 * 10^4",
      sampleInput: "abcabcbb",
      sampleOutput: "3",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLine()) return;
        String s = sc.nextLine();
        int[] lastSeen = new int[256];
        Arrays.fill(lastSeen, -1);
        int left = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            char ch = s.charAt(right);
            if (lastSeen[ch] >= left) {
                left = lastSeen[ch] + 1;
            }
            lastSeen[ch] = right;
            best = Math.max(best, right - left + 1);
        }
        System.out.println(best);
    }
}`,
      timeComplexity: "O(|S|)",
      spaceComplexity: "O(1)",
    },
    {
      number: 12,
      title: "Max Consecutive Ones III",
      description:
        "Given a binary array of size N and an integer K, find the maximum number of consecutive 1s obtainable if at most K zeros may be flipped to ones.",
      inputFormat: "First line contains N and K. Second line contains N binary integers (0 or 1).",
      outputFormat: "Print the maximum length of consecutive 1s.",
      constraints: "1 <= N <= 10^5, 0 <= K <= N",
      sampleInput: "11 2\n1 1 1 0 0 0 1 1 1 1 0",
      sampleOutput: "6",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), k = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int left = 0, zeros = 0, maxLen = 0;
        for (int right = 0; right < n; right++) {
            if (arr[right] == 0) zeros++;
            while (zeros > k) {
                if (arr[left] == 0) zeros--;
                left++;
            }
            maxLen = Math.max(maxLen, right - left + 1);
        }
        System.out.println(maxLen);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1) auxiliary space",
    },
    {
      number: 13,
      title: "Maximum Product Subarray in an Array",
      description:
        "Given an integer array of size N (containing positive, negative, or zero elements), find the largest product of any contiguous non-empty subarray.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the maximum subarray product.",
      constraints: "1 <= N <= 2 * 10^4, -10 <= arr[i] <= 10",
      sampleInput: "4\n2 3 -2 4",
      sampleOutput: "6",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();

        long maxProd = nums[0];
        long prefix = 1, suffix = 1;
        for (int i = 0; i < n; i++) {
            if (prefix == 0) prefix = 1;
            if (suffix == 0) suffix = 1;
            prefix *= nums[i];
            suffix *= nums[n - 1 - i];
            maxProd = Math.max(maxProd, Math.max(prefix, suffix));
        }
        System.out.println(maxProd);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1) auxiliary space",
    },
    {
      number: 14,
      title: "Count subarrays with given xor K",
      description:
        "Given an array of N integers and an integer K, count the total number of contiguous subarrays whose bitwise XOR equals K.",
      inputFormat: "First line contains N and K. Second line contains N space-separated integers.",
      outputFormat: "Print the number of subarrays with XOR equal to K.",
      constraints: "1 <= N <= 10^5, 0 <= arr[i], K <= 10^9",
      sampleInput: "5 6\n4 2 2 6 4",
      sampleOutput: "4",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int k = sc.nextInt();
        Map<Integer, Integer> xorFreq = new HashMap<>();
        xorFreq.put(0, 1);

        int prefixXor = 0;
        long count = 0;
        for (int i = 0; i < n; i++) {
            prefixXor ^= sc.nextInt();
            int target = prefixXor ^ k;
            count += xorFreq.getOrDefault(target, 0);
            xorFreq.put(prefixXor, xorFreq.getOrDefault(prefixXor, 0) + 1);
        }
        System.out.println(count);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 15,
      title: "Longest Substring With At Most K Distinct Characters",
      description:
        "Given a string S and a non-negative integer K, find the length of the longest contiguous substring containing at most K distinct characters.",
      inputFormat: "First line contains string S. Second line contains integer K.",
      outputFormat: "Print the length of the longest valid substring.",
      constraints: "1 <= |S| <= 10^5, 0 <= K <= 256",
      sampleInput: "eceba\n2",
      sampleOutput: "3",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        int k = sc.nextInt();
        if (k == 0) { System.out.println(0); return; }

        int[] freq = new int[256];
        int distinct = 0, left = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            char r = s.charAt(right);
            if (freq[r] == 0) distinct++;
            freq[r]++;
            while (distinct > k) {
                char l = s.charAt(left++);
                freq[l]--;
                if (freq[l] == 0) distinct--;
            }
            best = Math.max(best, right - left + 1);
        }
        System.out.println(best);
    }
}`,
      timeComplexity: "O(|S|)",
      spaceComplexity: "O(1)",
    },
    {
      number: 16,
      title: "Maximum Points You Can Obtain from Cards",
      description:
        "Given N card values arranged in a row and an integer K, in each step you may pick one card from either the beginning or the end of the row until K cards are taken. Maximize the total score.",
      inputFormat: "First line contains N and K. Second line contains N space-separated integers.",
      outputFormat: "Print the maximum score achievable with K picks.",
      constraints: "1 <= K <= N <= 10^5, 1 <= cardPoints[i] <= 10^4",
      sampleInput: "7 3\n1 2 3 4 5 6 1",
      sampleOutput: "12",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), k = sc.nextInt();
        int[] cards = new int[n];
        for (int i = 0; i < n; i++) cards[i] = sc.nextInt();

        long leftSum = 0;
        for (int i = 0; i < k; i++) leftSum += cards[i];
        long maxScore = leftSum, rightSum = 0;
        for (int i = 0; i < k; i++) {
            leftSum -= cards[k - 1 - i];
            rightSum += cards[n - 1 - i];
            maxScore = Math.max(maxScore, leftSum + rightSum);
        }
        System.out.println(maxScore);
    }
}`,
      timeComplexity: "O(K)",
      spaceComplexity: "O(1) auxiliary space",
    },
    {
      number: 17,
      title: "Sliding Window Maximum",
      description:
        "Given an integer array of size N and a sliding window size K, find the maximum element in each contiguous window of size K as it moves from left to right using a monotonic deque.",
      inputFormat: "First line contains N and K. Second line contains N space-separated integers.",
      outputFormat: "Print the N - K + 1 window maximums separated by spaces.",
      constraints: "1 <= K <= N <= 10^5, -10^4 <= arr[i] <= 10^4",
      sampleInput: "8 3\n1 3 -1 -3 5 3 6 7",
      sampleOutput: "3 3 5 5 6 7",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), k = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        Deque<Integer> dq = new ArrayDeque<>();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
            while (!dq.isEmpty() && arr[dq.peekLast()] <= arr[i]) dq.pollLast();
            dq.offerLast(i);
            if (i >= k - 1) {
                if (sb.length() > 0) sb.append(' ');
                sb.append(arr[dq.peekFirst()]);
            }
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(K)",
    },
    {
      number: 18,
      title: "Minimum Window Substring",
      description:
        "Given two strings S and T, find the smallest contiguous substring of S that contains every character in T (including multiplicities). Print NONE if no such window exists.",
      inputFormat: "First line contains string S. Second line contains string T.",
      outputFormat: "Print the minimum window substring, or NONE.",
      constraints: "1 <= |S|, |T| <= 10^5",
      sampleInput: "ADOBECODEBANC\nABC",
      sampleOutput: "BANC",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        String t = sc.next();
        if (t.length() > s.length()) { System.out.println("NONE"); return; }

        int[] need = new int[256];
        for (int i = 0; i < t.length(); i++) need[t.charAt(i)]++;

        int required = t.length(), left = 0, minLen = Integer.MAX_VALUE, start = 0;
        for (int right = 0; right < s.length(); right++) {
            char rc = s.charAt(right);
            if (need[rc] > 0) required--;
            need[rc]--;

            while (required == 0) {
                if (right - left + 1 < minLen) {
                    minLen = right - left + 1;
                    start = left;
                }
                char lc = s.charAt(left++);
                need[lc]++;
                if (need[lc] > 0) required++;
            }
        }
        System.out.println(minLen == Integer.MAX_VALUE ? "NONE" : s.substring(start, start + minLen));
    }
}`,
      timeComplexity: "O(|S| + |T|)",
      spaceComplexity: "O(1)",
    },
  ],
};
