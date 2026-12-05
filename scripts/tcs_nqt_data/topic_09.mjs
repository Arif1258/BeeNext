export default {
  topicNumber: 9,
  title: "Scenario-based Implementation",
  slug: "scenario-based-implementation",
  pdfFile: "TCS_NQT_09_Scenario_based_Implementation.pdf",
  questions: [
    {
      number: 1,
      title: "Library Late Fee Calculator",
      description:
        "A library computes overdue penalties for N returned books given daysLate[i] for each book: if daysLate == 1 the fee is 1; if 2 <= daysLate <= 5 the fee is 2 * daysLate; if daysLate > 5 the fee is 3 * daysLate. Calculate the total late fee across all books.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers representing daysLate.",
      outputFormat: "Print the total penalty fee.",
      constraints: "1 <= N <= 10^5, 1 <= daysLate[i] <= 10^4",
      sampleInput: "3\n5 1 7",
      sampleOutput: "32",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        long totalFee = 0;
        for (int i = 0; i < n; i++) {
            long d = sc.nextLong();
            if (d == 1) totalFee += 1;
            else if (d <= 5) totalFee += 2 * d;
            else totalFee += 3 * d;
        }
        System.out.println(totalFee);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 2,
      title: "Perform String Shifts",
      description:
        "Given a string S and M shift operations [direction, amount] where direction 0 means left shift by amount and direction 1 means right shift by amount, compute the final string efficiently using the net combined shift.",
      inputFormat: "First line contains string S. Second line contains integer M. Next M lines contain two integers: direction and amount.",
      outputFormat: "Print the final shifted string.",
      constraints: "1 <= |S| <= 10^5, 1 <= M <= 10^4, 0 <= amount <= 10^9",
      sampleInput: "abcdefg\n3\n1 1\n1 1\n0 2\n",
      sampleOutput: "abcdefg",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        int m = sc.nextInt();
        int n = s.length();
        long netRight = 0;
        for (int i = 0; i < m; i++) {
            int dir = sc.nextInt();
            long amt = sc.nextLong() % n;
            if (dir == 1) netRight += amt;
            else netRight -= amt;
        }
        int leftShift = (int) (((-netRight % n) + n) % n);
        String result = s.substring(leftShift) + s.substring(0, leftShift);
        System.out.println(result);
    }
}`,
      timeComplexity: "O(M + |S|)",
      spaceComplexity: "O(|S|)",
    },
    {
      number: 3,
      title: "Convert Number Words to Digits",
      description:
        "Given a lowercase string S that may contain spelled-out English digit words ('zero' through 'nine') embedded in the text, scan left to right, replace non-overlapping matched number words with their digits, and skip unmatched letters one character at a time.",
      inputFormat: "A single line containing lowercase string S.",
      outputFormat: "Print the extracted string of digits (or NONE if no number words match).",
      constraints: "1 <= |S| <= 10^5",
      sampleInput: "xoneytwozthree",
      sampleOutput: "123",
      javaCode: `import java.util.*;

public class Main {
    private static final String[] WORDS = {
        "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"
    };

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        StringBuilder sb = new StringBuilder();
        int i = 0;
        while (i < s.length()) {
            boolean matched = false;
            for (int d = 0; d < WORDS.length; d++) {
                if (s.startsWith(WORDS[d], i)) {
                    sb.append(d);
                    i += WORDS[d].length();
                    matched = true;
                    break;
                }
            }
            if (!matched) i++;
        }
        System.out.println(sb.length() == 0 ? "NONE" : sb.toString());
    }
}`,
      timeComplexity: "O(|S|)",
      spaceComplexity: "O(|S|) for output",
    },
  ],
};
