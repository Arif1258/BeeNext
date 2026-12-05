export default {
  topicNumber: 2,
  title: "Number Representation and Bit Manipulation",
  slug: "number-representation-and-bit-manipulation",
  pdfFile: "TCS_NQT_02_Number_Representation_and_Bit_Manipulation.pdf",
  questions: [
    {
      number: 1,
      title: "Convert Binary to Decimal",
      description:
        "Given a binary number as a string consisting only of '0' and '1', convert it into its equivalent base-10 decimal integer.",
      inputFormat: "A single line containing a binary string B.",
      outputFormat: "Print the decimal integer value.",
      constraints: "1 <= |B| <= 62",
      sampleInput: "101101",
      sampleOutput: "45",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String b = sc.next();
        long decimal = 0;
        for (int i = 0; i < b.length(); i++) {
            decimal = (decimal << 1) + (b.charAt(i) - '0');
        }
        System.out.println(decimal);
    }
}`,
      timeComplexity: "O(|B|)",
      spaceComplexity: "O(1)",
    },
    {
      number: 2,
      title: "Convert Decimal to Binary Number",
      description:
        "Given a non-negative base-10 integer N, convert it into its binary representation without unnecessary leading zeros.",
      inputFormat: "A single line containing a non-negative integer N.",
      outputFormat: "Print the binary string representation of N.",
      constraints: "0 <= N <= 10^9",
      sampleInput: "45",
      sampleOutput: "101101",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        if (n == 0) {
            System.out.println("0");
            return;
        }
        StringBuilder sb = new StringBuilder();
        while (n > 0) {
            sb.append(n & 1);
            n >>= 1;
        }
        System.out.println(sb.reverse().toString());
    }
}`,
      timeComplexity: "O(log2(N))",
      spaceComplexity: "O(log2(N))",
    },
    {
      number: 3,
      title: "Count the Number of Set Bits",
      description:
        "Given an unsigned 32-bit integer N, count how many 1-bits (Hamming weight) are present in its binary representation.",
      inputFormat: "A single line containing a non-negative integer N.",
      outputFormat: "Print the count of set bits.",
      constraints: "0 <= N <= 2^31 - 1",
      sampleInput: "11",
      sampleOutput: "3",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int count = 0;
        while (n != 0) {
            n &= (n - 1);
            count++;
        }
        System.out.println(count);
    }
}`,
      timeComplexity: "O(number of set bits)",
      spaceComplexity: "O(1)",
    },
    {
      number: 4,
      title: "Minimum Bit Flips to Convert Number",
      description:
        "Given two non-negative integers start and goal, determine the minimum number of bit flips needed to convert start into goal.",
      inputFormat: "A single line containing two space-separated integers start and goal.",
      outputFormat: "Print the minimum number of bit flips required.",
      constraints: "0 <= start, goal <= 10^9",
      sampleInput: "10 7",
      sampleOutput: "3",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int start = sc.nextInt();
        int goal = sc.nextInt();
        int xor = start ^ goal;
        int flips = 0;
        while (xor != 0) {
            xor &= (xor - 1);
            flips++;
        }
        System.out.println(flips);
    }
}`,
      timeComplexity: "O(number of differing bits)",
      spaceComplexity: "O(1)",
    },
    {
      number: 5,
      title: "Single Number - I",
      description:
        "Given a non-empty array of integers where every element appears exactly twice except for one unique element that appears once, find and print that single element in linear time and constant space.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the element that appears only once.",
      constraints: "1 <= N <= 3 * 10^4, -3 * 10^4 <= arr[i] <= 3 * 10^4",
      sampleInput: "5\n4 1 2 1 2",
      sampleOutput: "4",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int xor = 0;
        for (int i = 0; i < n; i++) {
            xor ^= sc.nextInt();
        }
        System.out.println(xor);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 6,
      title: "Count Distinct Bitwise OR Values of Subarrays",
      description:
        "Given an integer array arr of length N, return the number of distinct bitwise OR results obtainable across all non-empty contiguous subarrays.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print the count of unique bitwise OR values across all subarrays.",
      constraints: "1 <= N <= 5 * 10^4, 0 <= arr[i] <= 10^9",
      sampleInput: "3\n1 1 2",
      sampleOutput: "3",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        Set<Integer> distinct = new HashSet<>();
        Set<Integer> prevEndingHere = new HashSet<>();
        for (int i = 0; i < n; i++) {
            int val = sc.nextInt();
            Set<Integer> curr = new HashSet<>();
            curr.add(val);
            for (int x : prevEndingHere) {
                curr.add(x | val);
            }
            distinct.addAll(curr);
            prevEndingHere = curr;
        }
        System.out.println(distinct.size());
    }
}`,
      timeComplexity: "O(N * 32)",
      spaceComplexity: "O(N * 32)",
    },
  ],
};
