export default {
  topicNumber: 10,
  title: "Parentheses and Monotonic Stacks",
  slug: "parentheses-and-monotonic-stacks",
  pdfFile: "TCS_NQT_10_Parentheses_and_Monotonic_Stacks.pdf",
  questions: [
    {
      number: 1,
      title: "Maximum Nesting Depth of the Parentheses",
      description:
        "Given a valid parentheses expression string S, find its maximum nesting depth (the largest number of simultaneously open parentheses at any point).",
      inputFormat: "A single line containing valid expression string S.",
      outputFormat: "Print the maximum nesting depth.",
      constraints: "1 <= |S| <= 10^4",
      sampleInput: "(1+(2*3)+((8)/4))+1",
      sampleOutput: "3",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLine()) return;
        String s = sc.nextLine();
        int depth = 0, maxDepth = 0;
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (ch == '(') {
                depth++;
                if (depth > maxDepth) maxDepth = depth;
            } else if (ch == ')') {
                depth--;
            }
        }
        System.out.println(maxDepth);
    }
}`,
      timeComplexity: "O(|S|)",
      spaceComplexity: "O(1)",
    },
    {
      number: 2,
      title: "Remove Outermost Parentheses",
      description:
        "A valid parentheses string is primitive if it is non-empty and cannot be split into two non-empty valid parentheses strings. Given a valid parentheses string S, decompose it into primitive substrings and remove the outermost '(' and ')' from each primitive block.",
      inputFormat: "A single line containing valid parentheses string S.",
      outputFormat: "Print the string after removing outermost parentheses of each primitive component.",
      constraints: "1 <= |S| <= 10^5",
      sampleInput: "(()())(())(()(()))",
      sampleOutput: "()()()()(())",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        StringBuilder sb = new StringBuilder();
        int depth = 0;
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (ch == '(') {
                if (depth > 0) sb.append(ch);
                depth++;
            } else {
                depth--;
                if (depth > 0) sb.append(ch);
            }
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(|S|)",
      spaceComplexity: "O(|S|) for output",
    },
    {
      number: 3,
      title: "Balanced Paranthesis",
      description:
        "Given a string S consisting of characters '(', ')', '{', '}', '[', and ']', determine whether all brackets are properly matched and nested in valid order.",
      inputFormat: "A single line containing bracket string S.",
      outputFormat: "Print true if balanced, otherwise print false.",
      constraints: "1 <= |S| <= 10^5",
      sampleInput: "{[()]}",
      sampleOutput: "true",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (ch == '(' || ch == '{' || ch == '[') {
                stack.push(ch);
            } else {
                if (stack.isEmpty()) { System.out.println(false); return; }
                char top = stack.pop();
                if ((ch == ')' && top != '(') ||
                    (ch == '}' && top != '{') ||
                    (ch == ']' && top != '[')) {
                    System.out.println(false);
                    return;
                }
            }
        }
        System.out.println(stack.isEmpty());
    }
}`,
      timeComplexity: "O(|S|)",
      spaceComplexity: "O(|S|)",
    },
    {
      number: 4,
      title: "Next Greater Element",
      description:
        "Given an integer array of size N, for each element find the first strictly greater element to its right using a monotonic decreasing stack. Print -1 for elements with no greater value to their right.",
      inputFormat: "First line contains integer N. Second line contains N space-separated integers.",
      outputFormat: "Print N space-separated integers representing the next greater element for each index.",
      constraints: "1 <= N <= 10^5, -10^9 <= arr[i] <= 10^9",
      sampleInput: "4\n4 5 2 25",
      sampleOutput: "5 25 25 -1",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        int[] nge = new int[n];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = n - 1; i >= 0; i--) {
            while (!stack.isEmpty() && stack.peek() <= arr[i]) {
                stack.pop();
            }
            nge[i] = stack.isEmpty() ? -1 : stack.peek();
            stack.push(arr[i]);
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(nge[i]);
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 5,
      title: "Remove K Digits",
      description:
        "Given a non-negative integer represented as a string num and an integer K, remove K digits from num so that the resulting number is the smallest possible without leading zeros.",
      inputFormat: "First line contains digit string num. Second line contains integer K.",
      outputFormat: "Print the smallest possible integer string (print 0 if empty).",
      constraints: "1 <= K <= |num| <= 10^5",
      sampleInput: "1432219\n3",
      sampleOutput: "1219",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String num = sc.next();
        int k = sc.nextInt();
        StringBuilder stack = new StringBuilder();
        for (int i = 0; i < num.length(); i++) {
            char c = num.charAt(i);
            while (k > 0 && stack.length() > 0 && stack.charAt(stack.length() - 1) > c) {
                stack.deleteCharAt(stack.length() - 1);
                k--;
            }
            stack.append(c);
        }
        while (k > 0 && stack.length() > 0) {
            stack.deleteCharAt(stack.length() - 1);
            k--;
        }
        int idx = 0;
        while (idx < stack.length() && stack.charAt(idx) == '0') idx++;
        String ans = stack.substring(idx);
        System.out.println(ans.isEmpty() ? "0" : ans);
    }
}`,
      timeComplexity: "O(|num|)",
      spaceComplexity: "O(|num|)",
    },
  ],
};
