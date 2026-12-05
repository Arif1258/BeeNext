export default {
  topicNumber: 5,
  title: "Strings and Text processing",
  slug: "strings-and-text-processing",
  pdfFile: "TCS_NQT_05_Strings_and_Text_processing.pdf",
  questions: [
    {
      number: 1,
      title: "Count Vowels, Consonants, and Spaces in a String",
      description:
        "Given a string S that may contain uppercase/lowercase English letters and whitespace characters, count the total number of vowels, consonants, and spaces.",
      inputFormat: "A single line containing string S.",
      outputFormat: "Print three integers on a single line: Vowels, Consonants, and Spaces separated by spaces.",
      constraints: "1 <= |S| <= 10^5",
      sampleInput: "Take You Forward",
      sampleOutput: "6 8 2",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLine()) return;
        String s = sc.nextLine();
        int vowels = 0, consonants = 0, spaces = 0;
        for (int i = 0; i < s.length(); i++) {
            char ch = Character.toLowerCase(s.charAt(i));
            if (ch == ' ') {
                spaces++;
            } else if (ch >= 'a' && ch <= 'z') {
                if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') vowels++;
                else consonants++;
            }
        }
        System.out.println(vowels + " " + consonants + " " + spaces);
    }
}`,
      timeComplexity: "O(|S|)",
      spaceComplexity: "O(1)",
    },
    {
      number: 2,
      title: "Find Non-Repeating Characters in a String",
      description:
        "Given a string S, identify and print all characters (excluding spaces) that appear exactly once in S, preserving their first appearance order.",
      inputFormat: "A single line containing string S.",
      outputFormat: "Print non-repeating characters separated by spaces, or None if all characters repeat.",
      constraints: "1 <= |S| <= 10^5",
      sampleInput: "programming",
      sampleOutput: "p o a i n",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLine()) return;
        String s = sc.nextLine();
        int[] freq = new int[256];
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c != ' ') freq[c]++;
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c != ' ' && freq[c] == 1) {
                if (sb.length() > 0) sb.append(' ');
                sb.append(c);
            }
        }
        System.out.println(sb.length() == 0 ? "None" : sb.toString());
    }
}`,
      timeComplexity: "O(|S|)",
      spaceComplexity: "O(1)",
    },
    {
      number: 3,
      title: "Maximum Occurring Character in a String",
      description:
        "Given a non-empty string S, find the character with the maximum frequency. If multiple characters tie for maximum frequency, print the lexicographically smallest one.",
      inputFormat: "A single line containing string S without spaces.",
      outputFormat: "Print the maximum occurring character.",
      constraints: "1 <= |S| <= 10^5",
      sampleInput: "takeuforward",
      sampleOutput: "a",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        int[] freq = new int[256];
        for (int i = 0; i < s.length(); i++) freq[s.charAt(i)]++;

        char best = s.charAt(0);
        int maxFreq = 0;
        for (int c = 0; c < 256; c++) {
            if (freq[c] > maxFreq) {
                maxFreq = freq[c];
                best = (char) c;
            }
        }
        System.out.println(best);
    }
}`,
      timeComplexity: "O(|S|)",
      spaceComplexity: "O(1)",
    },
    {
      number: 4,
      title: "Remove Characters from First String Present in the Second String",
      description:
        "Given two strings S1 and S2, remove all characters from S1 that also appear anywhere in S2, keeping remaining characters of S1 in order.",
      inputFormat: "First line contains string S1. Second line contains string S2.",
      outputFormat: "Print the resulting filtered string.",
      constraints: "1 <= |S1|, |S2| <= 10^5",
      sampleInput: "abcdef\ncefz",
      sampleOutput: "abd",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLine()) return;
        String s1 = sc.nextLine();
        String s2 = sc.hasNextLine() ? sc.nextLine() : "";
        boolean[] present = new boolean[256];
        for (int i = 0; i < s2.length(); i++) {
            present[s2.charAt(i)] = true;
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < s1.length(); i++) {
            char ch = s1.charAt(i);
            if (!present[ch]) sb.append(ch);
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(|S1| + |S2|)",
      spaceComplexity: "O(1)",
    },
    {
      number: 5,
      title: "Capitalize First and Last Character of Each Word",
      description:
        "Given a sentence S consisting of space-separated words, convert the first and last character of every word to uppercase while keeping intermediate characters unchanged.",
      inputFormat: "A single line containing string S.",
      outputFormat: "Print the transformed sentence.",
      constraints: "1 <= |S| <= 10^5",
      sampleInput: "take u forward is awesome",
      sampleOutput: "TakE U ForwarD IS AwesomE",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLine()) return;
        char[] arr = sc.nextLine().toCharArray();
        int n = arr.length;
        for (int i = 0; i < n; i++) {
            if (arr[i] != ' ') {
                if (i == 0 || arr[i - 1] == ' ') {
                    arr[i] = Character.toUpperCase(arr[i]);
                }
                if (i == n - 1 || arr[i + 1] == ' ') {
                    arr[i] = Character.toUpperCase(arr[i]);
                }
            }
        }
        System.out.println(new String(arr));
    }
}`,
      timeComplexity: "O(|S|)",
      spaceComplexity: "O(|S|)",
    },
    {
      number: 6,
      title: "Change Every Letter with the Next Lexicographic",
      description:
        "Given a string S, shift every alphabetical character to the next letter in the English alphabet ('z' wraps to 'a', 'Z' wraps to 'A'), leaving non-alphabetical characters unchanged.",
      inputFormat: "A single line containing string S.",
      outputFormat: "Print the shifted string.",
      constraints: "1 <= |S| <= 10^5",
      sampleInput: "abcdxyz",
      sampleOutput: "bcdeyza",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLine()) return;
        String s = sc.nextLine();
        StringBuilder sb = new StringBuilder(s.length());
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (ch >= 'a' && ch <= 'z') {
                sb.append((char) ('a' + (ch - 'a' + 1) % 26));
            } else if (ch >= 'A' && ch <= 'Z') {
                sb.append((char) ('A' + (ch - 'A' + 1) % 26));
            } else {
                sb.append(ch);
            }
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(|S|)",
      spaceComplexity: "O(|S|)",
    },
    {
      number: 7,
      title: "Sum of the Numbers in a String",
      description:
        "Given an alphanumeric string S containing positive integer substrings embedded among letters, compute the sum of all maximal contiguous numbers present in the string.",
      inputFormat: "A single line containing string S.",
      outputFormat: "Print the sum of all numbers extracted from S.",
      constraints: "1 <= |S| <= 10^5",
      sampleInput: "1xyz23",
      sampleOutput: "24",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLine()) return;
        String s = sc.nextLine();
        long sum = 0, curr = 0;
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (Character.isDigit(ch)) {
                curr = curr * 10 + (ch - '0');
            } else {
                sum += curr;
                curr = 0;
            }
        }
        sum += curr;
        System.out.println(sum);
    }
}`,
      timeComplexity: "O(|S|)",
      spaceComplexity: "O(1)",
    },
    {
      number: 8,
      title: "Reverse Words in a String II",
      description:
        "Given a character sequence representing single-space-separated words without leading or trailing spaces, reverse the order of the words in-place in O(1) extra space.",
      inputFormat: "A single line containing space-separated words.",
      outputFormat: "Print the line with word order reversed.",
      constraints: "1 <= |S| <= 10^5",
      sampleInput: "the sky is blue",
      sampleOutput: "blue is sky the",
      javaCode: `import java.util.*;

public class Main {
    private static void reverse(char[] arr, int l, int r) {
        while (l < r) {
            char tmp = arr[l];
            arr[l++] = arr[r];
            arr[r--] = tmp;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLine()) return;
        char[] arr = sc.nextLine().toCharArray();
        int n = arr.length;
        reverse(arr, 0, n - 1);
        int start = 0;
        for (int end = 0; end <= n; end++) {
            if (end == n || arr[end] == ' ') {
                reverse(arr, start, end - 1);
                start = end + 1;
            }
        }
        System.out.println(new String(arr));
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1) auxiliary space (on character array)",
    },
    {
      number: 9,
      title: "Longest Common Prefix",
      description:
        "Given N strings, find the longest common prefix shared across all of them. Print -1 (or empty marker) if there is no common prefix.",
      inputFormat: "First line contains integer N. Second line contains N space-separated strings.",
      outputFormat: "Print the longest common prefix string, or NONE if no common prefix exists.",
      constraints: "1 <= N <= 200, 1 <= |str[i]| <= 200",
      sampleInput: "3\nflower flow flight",
      sampleOutput: "fl",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        String[] strs = new String[n];
        for (int i = 0; i < n; i++) strs[i] = sc.next();

        String prefix = strs[0];
        for (int i = 1; i < n; i++) {
            while (!strs[i].startsWith(prefix)) {
                prefix = prefix.substring(0, prefix.length() - 1);
                if (prefix.isEmpty()) {
                    System.out.println("NONE");
                    return;
                }
            }
        }
        System.out.println(prefix);
    }
}`,
      timeComplexity: "O(S) where S is sum of all string lengths",
      spaceComplexity: "O(1) auxiliary space",
    },
    {
      number: 10,
      title: "Rotate String",
      description:
        "Given two strings S and goal, determine if S can become goal after some number of circular left/right character shifts.",
      inputFormat: "First line contains string S. Second line contains string goal.",
      outputFormat: "Print true if goal is a rotation of S, otherwise print false.",
      constraints: "1 <= |S|, |goal| <= 10^4",
      sampleInput: "abcde\ncdeab",
      sampleOutput: "true",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        String goal = sc.next();
        boolean ok = s.length() == goal.length() && (s + s).contains(goal);
        System.out.println(ok);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 11,
      title: "Valid Anagram",
      description:
        "Given two lowercase English strings S and T, determine whether T is an anagram of S (uses the exact same character frequencies).",
      inputFormat: "First line contains string S. Second line contains string T.",
      outputFormat: "Print true if S and T are anagrams, otherwise print false.",
      constraints: "1 <= |S|, |T| <= 5 * 10^4",
      sampleInput: "anagram\nnagaram",
      sampleOutput: "true",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        String t = sc.next();
        if (s.length() != t.length()) {
            System.out.println(false);
            return;
        }
        int[] count = new int[26];
        for (int i = 0; i < s.length(); i++) {
            count[s.charAt(i) - 'a']++;
            count[t.charAt(i) - 'a']--;
        }
        for (int c : count) {
            if (c != 0) {
                System.out.println(false);
                return;
            }
        }
        System.out.println(true);
    }
}`,
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
    },
    {
      number: 12,
      title: "Find the Position of a Substring within a String",
      description:
        "Given a haystack string H and a needle pattern P, find the 0-based index of the first occurrence of P in H using KMP (Knuth-Morris-Pratt) prefix matching, or print -1 if P does not occur.",
      inputFormat: "First line contains string H. Second line contains pattern P.",
      outputFormat: "Print the 0-based starting index of the first occurrence, or -1.",
      constraints: "1 <= |H|, |P| <= 10^5",
      sampleInput: "sadbutsad\nbut",
      sampleOutput: "3",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String text = sc.next();
        String pat = sc.next();
        int n = text.length(), m = pat.length();
        int[] lps = new int[m];
        for (int i = 1, len = 0; i < m; ) {
            if (pat.charAt(i) == pat.charAt(len)) {
                lps[i++] = ++len;
            } else if (len > 0) {
                len = lps[len - 1];
            } else {
                lps[i++] = 0;
            }
        }
        for (int i = 0, j = 0; i < n; ) {
            if (text.charAt(i) == pat.charAt(j)) {
                i++; j++;
                if (j == m) {
                    System.out.println(i - m);
                    return;
                }
            } else if (j > 0) {
                j = lps[j - 1];
            } else {
                i++;
            }
        }
        System.out.println(-1);
    }
}`,
      timeComplexity: "O(|H| + |P|)",
      spaceComplexity: "O(|P|)",
    },
    {
      number: 13,
      title: "Roman to Integer",
      description:
        "Given a valid Roman numeral string using symbols I, V, X, L, C, D, and M, convert it into its corresponding base-10 integer value.",
      inputFormat: "A single line containing Roman numeral string S.",
      outputFormat: "Print the converted integer.",
      constraints: "1 <= |S| <= 15, value in range [1, 3999]",
      sampleInput: "MCMXCIV",
      sampleOutput: "1994",
      javaCode: `import java.util.*;

public class Main {
    private static int valueOf(char ch) {
        switch (ch) {
            case 'I': return 1;
            case 'V': return 5;
            case 'X': return 10;
            case 'L': return 50;
            case 'C': return 100;
            case 'D': return 500;
            case 'M': return 1000;
            default: return 0;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        int total = 0;
        for (int i = 0; i < s.length(); i++) {
            int curr = valueOf(s.charAt(i));
            int next = (i + 1 < s.length()) ? valueOf(s.charAt(i + 1)) : 0;
            if (curr < next) total -= curr;
            else total += curr;
        }
        System.out.println(total);
    }
}`,
      timeComplexity: "O(|S|)",
      spaceComplexity: "O(1)",
    },
    {
      number: 14,
      title: "Isomorphic Strings",
      description:
        "Two strings S and T of equal length are isomorphic if there is a one-to-one character mapping that transforms every character of S into the corresponding character of T while preserving order.",
      inputFormat: "First line contains string S. Second line contains string T.",
      outputFormat: "Print true if S and T are isomorphic, otherwise print false.",
      constraints: "1 <= |S| = |T| <= 5 * 10^4",
      sampleInput: "paper\ntitle",
      sampleOutput: "true",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        String t = sc.next();
        if (s.length() != t.length()) {
            System.out.println(false);
            return;
        }
        int[] lastS = new int[256];
        int[] lastT = new int[256];
        for (int i = 0; i < s.length(); i++) {
            char c1 = s.charAt(i), c2 = t.charAt(i);
            if (lastS[c1] != lastT[c2]) {
                System.out.println(false);
                return;
            }
            lastS[c1] = i + 1;
            lastT[c2] = i + 1;
        }
        System.out.println(true);
    }
}`,
      timeComplexity: "O(|S|)",
      spaceComplexity: "O(1)",
    },
    {
      number: 15,
      title: "Group Words by Anagrams",
      description:
        "Given an array of N words, group all words that are anagrams of each other together. Sort words within each group alphabetically and print groups ordered by their first word.",
      inputFormat: "First line contains integer N. Second line contains N space-separated lowercase words.",
      outputFormat: "Print each anagram group on its own line with space-separated words.",
      constraints: "1 <= N <= 10^4, 1 <= |word| <= 100",
      sampleInput: "6\neat tea tan ate nat bat",
      sampleOutput: "ate eat tea\nbat\nnat tan",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        Map<String, List<String>> groups = new HashMap<>();
        for (int i = 0; i < n; i++) {
            String w = sc.next();
            int[] cnt = new int[26];
            for (int j = 0; j < w.length(); j++) cnt[w.charAt(j) - 'a']++;
            StringBuilder key = new StringBuilder();
            for (int c = 0; c < 26; c++) key.append('#').append(cnt[c]);
            groups.computeIfAbsent(key.toString(), k -> new ArrayList<>()).add(w);
        }
        List<List<String>> result = new ArrayList<>(groups.values());
        for (List<String> grp : result) Collections.sort(grp);
        result.sort(Comparator.comparing(g -> g.get(0)));

        StringBuilder sb = new StringBuilder();
        for (List<String> grp : result) {
            sb.append(String.join(" ", grp)).append('\\n');
        }
        System.out.print(sb.toString());
    }
}`,
      timeComplexity: "O(N * K + N log N) where K is max word length",
      spaceComplexity: "O(N * K)",
    },
    {
      number: 16,
      title: "Better Compression of String",
      description:
        "Given a run-length compressed string consisting of lowercase letters followed by positive integers where the same letter may appear in multiple blocks, combine total frequencies per letter and emit a canonical compressed string sorted alphabetically by letter.",
      inputFormat: "A single line containing the compressed string S.",
      outputFormat: "Print the optimized compressed string.",
      constraints: "2 <= |S| <= 10^5",
      sampleInput: "a3c9b2c1",
      sampleOutput: "a3b2c10",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        long[] freq = new long[26];
        int i = 0, n = s.length();
        while (i < n) {
            char ch = s.charAt(i++);
            long num = 0;
            while (i < n && Character.isDigit(s.charAt(i))) {
                num = num * 10 + (s.charAt(i++) - '0');
            }
            freq[ch - 'a'] += num;
        }
        StringBuilder sb = new StringBuilder();
        for (int c = 0; c < 26; c++) {
            if (freq[c] > 0) {
                sb.append((char) ('a' + c)).append(freq[c]);
            }
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(|S|)",
      spaceComplexity: "O(1)",
    },
    {
      number: 17,
      title: "Longest Palindromic Substring",
      description:
        "Given a string S, find and print the longest contiguous substring that reads identically forward and backward. If multiple exist of maximum length, return the earliest occurring one.",
      inputFormat: "A single line containing string S.",
      outputFormat: "Print the longest palindromic substring.",
      constraints: "1 <= |S| <= 2000",
      sampleInput: "babad",
      sampleOutput: "bab",
      javaCode: `import java.util.*;

public class Main {
    private static int expand(String s, int l, int r) {
        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) {
            l--;
            r++;
        }
        return r - l - 1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        int bestStart = 0, bestLen = 1;
        for (int i = 0; i < s.length(); i++) {
            int len1 = expand(s, i, i);
            int len2 = expand(s, i, i + 1);
            int maxLen = Math.max(len1, len2);
            if (maxLen > bestLen) {
                bestLen = maxLen;
                bestStart = i - (maxLen - 1) / 2;
            }
        }
        System.out.println(s.substring(bestStart, bestStart + bestLen));
    }
}`,
      timeComplexity: "O(|S|^2)",
      spaceComplexity: "O(1)",
    },
    {
      number: 18,
      title: "Palindromic Substrings",
      description:
        "Given a string S, count the total number of non-empty contiguous substrings that are palindromes (counting distinct positions).",
      inputFormat: "A single line containing string S.",
      outputFormat: "Print the total number of palindromic substrings.",
      constraints: "1 <= |S| <= 2000",
      sampleInput: "aaa",
      sampleOutput: "6",
      javaCode: `import java.util.*;

public class Main {
    private static int countFromCenter(String s, int l, int r) {
        int count = 0;
        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) {
            count++;
            l--;
            r++;
        }
        return count;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        int total = 0;
        for (int i = 0; i < s.length(); i++) {
            total += countFromCenter(s, i, i);
            total += countFromCenter(s, i, i + 1);
        }
        System.out.println(total);
    }
}`,
      timeComplexity: "O(|S|^2)",
      spaceComplexity: "O(1)",
    },
    {
      number: 19,
      title: "Convert Digits/Numbers to Words",
      description:
        "Given a non-negative integer N, convert it into its standard English words representation (supporting up to billions using Thousand, Million, and Billion scales).",
      inputFormat: "A single line containing a non-negative integer N.",
      outputFormat: "Print the English words representation of N.",
      constraints: "0 <= N <= 2^31 - 1",
      sampleInput: "12345",
      sampleOutput: "Twelve Thousand Three Hundred Forty Five",
      javaCode: `import java.util.*;

public class Main {
    private static final String[] BELOW_20 = {
        "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
        "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"
    };
    private static final String[] TENS = {
        "", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"
    };
    private static final String[] THOUSANDS = {"", "Thousand", "Million", "Billion"};

    private static String helper(int num) {
        if (num == 0) return "";
        if (num < 20) return BELOW_20[num] + " ";
        if (num < 100) return TENS[num / 10] + " " + helper(num % 10);
        return BELOW_20[num / 100] + " Hundred " + helper(num % 100);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int num = sc.nextInt();
        if (num == 0) {
            System.out.println("Zero");
            return;
        }
        String res = "";
        int i = 0;
        while (num > 0) {
            if (num % 1000 != 0) {
                res = helper(num % 1000) + THOUSANDS[i] + " " + res;
            }
            num /= 1000;
            i++;
        }
        System.out.println(res.trim().replaceAll("\\\\s+", " "));
    }
}`,
      timeComplexity: "O(1) since digits <= 10",
      spaceComplexity: "O(1)",
    },
    {
      number: 20,
      title: "Compare version numbers",
      description:
        "Given two dot-separated version strings V1 and V2, compare their numeric revision segments from left to right ignoring leading zeros and treating omitted trailing segments as 0.",
      inputFormat: "First line contains version string V1. Second line contains version string V2.",
      outputFormat: "Print -1 if V1 < V2, 1 if V1 > V2, or 0 if equal.",
      constraints: "1 <= |V1|, |V2| <= 500",
      sampleInput: "1.01\n1.001",
      sampleOutput: "0",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String v1 = sc.next();
        String v2 = sc.next();
        int i = 0, j = 0, n1 = v1.length(), n2 = v2.length();
        while (i < n1 || j < n2) {
            long num1 = 0, num2 = 0;
            while (i < n1 && v1.charAt(i) != '.') num1 = num1 * 10 + (v1.charAt(i++) - '0');
            while (j < n2 && v2.charAt(j) != '.') num2 = num2 * 10 + (v2.charAt(j++) - '0');
            if (num1 < num2) { System.out.println(-1); return; }
            if (num1 > num2) { System.out.println(1); return; }
            i++;
            j++;
        }
        System.out.println(0);
    }
}`,
      timeComplexity: "O(|V1| + |V2|)",
      spaceComplexity: "O(1)",
    },
    {
      number: 21,
      title: "String to Integer (atoi)",
      description:
        "Implement 32-bit signed integer parsing (myAtoi): skip leading spaces, read an optional '+' or '-' sign, parse consecutive digits while stopping at any non-digit character, and clamp values outside [-2^31, 2^31 - 1].",
      inputFormat: "A single line containing string S.",
      outputFormat: "Print the parsed 32-bit signed integer.",
      constraints: "0 <= |S| <= 200",
      sampleInput: "   -042abc",
      sampleOutput: "-42",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLine()) return;
        String s = sc.nextLine();
        int i = 0, n = s.length();
        while (i < n && s.charAt(i) == ' ') i++;
        if (i == n) { System.out.println(0); return; }

        int sign = 1;
        if (s.charAt(i) == '+' || s.charAt(i) == '-') {
            sign = (s.charAt(i) == '-') ? -1 : 1;
            i++;
        }

        int res = 0;
        while (i < n && Character.isDigit(s.charAt(i))) {
            int digit = s.charAt(i) - '0';
            if (res > Integer.MAX_VALUE / 10 ||
                (res == Integer.MAX_VALUE / 10 && digit > 7)) {
                System.out.println(sign == 1 ? Integer.MAX_VALUE : Integer.MIN_VALUE);
                return;
            }
            res = res * 10 + digit;
            i++;
        }
        System.out.println(res * sign);
    }
}`,
      timeComplexity: "O(|S|)",
      spaceComplexity: "O(1)",
    },
  ],
};
