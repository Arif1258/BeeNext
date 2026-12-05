export default {
  topicNumber: 1,
  title: "Number Logic and Prime Numbers",
  slug: "number-logic-and-prime-numbers",
  pdfFile: "TCS_NQT_01_Number_Logic_and_Prime_Numbers.pdf",
  questions: [
    {
      number: 1,
      title: "Palindrome Number",
      description:
        "Given a signed integer N, determine whether it reads the same forward and backward without converting it into a string. Negative integers cannot be palindromes because of the leading minus sign.",
      inputFormat: "A single line containing an integer N.",
      outputFormat: "Print true if N is a palindrome, otherwise print false.",
      constraints: "-2^31 <= N <= 2^31 - 1",
      sampleInput: "12321",
      sampleOutput: "true",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLong()) return;
        long n = sc.nextLong();
        if (n < 0 || (n % 10 == 0 && n != 0)) {
            System.out.println(false);
            return;
        }
        long reversedHalf = 0;
        while (n > reversedHalf) {
            reversedHalf = reversedHalf * 10 + (n % 10);
            n /= 10;
        }
        System.out.println(n == reversedHalf || n == reversedHalf / 10);
    }
}`,
      timeComplexity: "O(log10(N))",
      spaceComplexity: "O(1)",
    },
    {
      number: 2,
      title: "Check if the Number is Armstrong",
      description:
        "An Armstrong (narcissistic) number is a non-negative integer equal to the sum of its own digits each raised to the power of the total number of digits. Given an integer N, check whether it is an Armstrong number.",
      inputFormat: "A single line containing a non-negative integer N.",
      outputFormat: "Print true if N is an Armstrong number, otherwise print false.",
      constraints: "0 <= N <= 10^9",
      sampleInput: "153",
      sampleOutput: "true",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLong()) return;
        long n = sc.nextLong();
        if (n < 0) {
            System.out.println(false);
            return;
        }
        if (n == 0) {
            System.out.println(true);
            return;
        }
        int digits = 0;
        for (long temp = n; temp > 0; temp /= 10) digits++;
        long sum = 0;
        for (long temp = n; temp > 0; temp /= 10) {
            long d = temp % 10;
            long pow = 1;
            for (int i = 0; i < digits; i++) pow *= d;
            sum += pow;
        }
        System.out.println(sum == n);
    }
}`,
      timeComplexity: "O((log10(N))^2)",
      spaceComplexity: "O(1)",
    },
    {
      number: 3,
      title: "Check if a Number is a Strong Number",
      description:
        "A Strong number is a positive integer whose value equals the sum of the factorials of its decimal digits. Given a positive integer N, determine whether N is a Strong number.",
      inputFormat: "A single line containing an integer N.",
      outputFormat: "Print Yes if N is a Strong number, otherwise print No.",
      constraints: "1 <= N <= 10^9",
      sampleInput: "145",
      sampleOutput: "Yes",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLong()) return;
        long n = sc.nextLong();
        int[] fact = new int[10];
        fact[0] = 1;
        for (int i = 1; i <= 9; i++) fact[i] = fact[i - 1] * i;

        long temp = n;
        long sum = 0;
        while (temp > 0) {
            sum += fact[(int) (temp % 10)];
            temp /= 10;
        }
        System.out.println((n > 0 && sum == n) ? "Yes" : "No");
    }
}`,
      timeComplexity: "O(log10(N))",
      spaceComplexity: "O(1)",
    },
    {
      number: 4,
      title: "Check for Perfect Number",
      description:
        "A Perfect number is a positive integer that equals the sum of all its proper positive divisors (excluding the number itself). Given an integer N, check whether it is a Perfect number.",
      inputFormat: "A single line containing an integer N.",
      outputFormat: "Print true if N is a Perfect number, otherwise print false.",
      constraints: "1 <= N <= 10^8",
      sampleInput: "28",
      sampleOutput: "true",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        if (n <= 1) {
            System.out.println(false);
            return;
        }
        int sum = 1;
        for (int i = 2; (long) i * i <= n; i++) {
            if (n % i == 0) {
                sum += i;
                if (i != n / i) sum += n / i;
            }
        }
        System.out.println(sum == n);
    }
}`,
      timeComplexity: "O(sqrt(N))",
      spaceComplexity: "O(1)",
    },
    {
      number: 5,
      title: "Check if a Number is a Harshad (Niven) Number",
      description:
        "An integer is called a Harshad (or Niven) number if it is divisible by the sum of its digits. Given a positive integer N, check whether N is a Harshad number.",
      inputFormat: "A single line containing a positive integer N.",
      outputFormat: "Print Yes if N is a Harshad number, otherwise print No.",
      constraints: "1 <= N <= 10^9",
      sampleInput: "18",
      sampleOutput: "Yes",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLong()) return;
        long n = sc.nextLong();
        long temp = n, digitSum = 0;
        while (temp > 0) {
            digitSum += temp % 10;
            temp /= 10;
        }
        System.out.println((digitSum != 0 && n % digitSum == 0) ? "Yes" : "No");
    }
}`,
      timeComplexity: "O(log10(N))",
      spaceComplexity: "O(1)",
    },
    {
      number: 6,
      title: "Replace All Zeros With Ones",
      description:
        "Given an integer N, replace every occurrence of the digit 0 in its decimal representation with the digit 1 and output the resulting number.",
      inputFormat: "A single line containing a non-negative integer N.",
      outputFormat: "Print the updated integer with all zeros replaced by ones.",
      constraints: "0 <= N <= 10^9",
      sampleInput: "102003",
      sampleOutput: "112113",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLong()) return;
        long n = sc.nextLong();
        if (n == 0) {
            System.out.println(1);
            return;
        }
        long result = 0, place = 1;
        while (n > 0) {
            long d = n % 10;
            if (d == 0) d = 1;
            result += d * place;
            place *= 10;
            n /= 10;
        }
        System.out.println(result);
    }
}`,
      timeComplexity: "O(log10(N))",
      spaceComplexity: "O(1)",
    },
    {
      number: 7,
      title: "Sum of Digits in a Given Number",
      description:
        "Given a non-negative integer N, calculate and print the sum of all its decimal digits.",
      inputFormat: "A single line containing a non-negative integer N.",
      outputFormat: "Print a single integer representing the sum of digits of N.",
      constraints: "0 <= N <= 10^18",
      sampleInput: "4729",
      sampleOutput: "22",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLong()) return;
        long n = Math.abs(sc.nextLong());
        long sum = 0;
        while (n > 0) {
            sum += n % 10;
            n /= 10;
        }
        System.out.println(sum);
    }
}`,
      timeComplexity: "O(log10(N))",
      spaceComplexity: "O(1)",
    },
    {
      number: 8,
      title: "Check if a Large Number is Divisible by 9",
      description:
        "Given a very large non-negative integer N as a numeric string (potentially exceeding 64-bit integer limits), determine whether N is divisible by 9.",
      inputFormat: "A single line containing a numeric string S representing the integer.",
      outputFormat: "Print Yes if the number is divisible by 9, otherwise print No.",
      constraints: "1 <= |S| <= 10^5",
      sampleInput: "999999999999999999",
      sampleOutput: "Yes",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        int sumMod9 = 0;
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (Character.isDigit(ch)) {
                sumMod9 = (sumMod9 + (ch - '0')) % 9;
            }
        }
        System.out.println(sumMod9 == 0 ? "Yes" : "No");
    }
}`,
      timeComplexity: "O(|S|)",
      spaceComplexity: "O(1)",
    },
    {
      number: 9,
      title: "GCD of Two Numbers",
      description:
        "Given two positive integers A and B, compute their Greatest Common Divisor (GCD), which is the largest positive integer that divides both numbers evenly.",
      inputFormat: "A single line containing two space-separated integers A and B.",
      outputFormat: "Print the GCD of A and B.",
      constraints: "1 <= A, B <= 10^9",
      sampleInput: "36 60",
      sampleOutput: "12",
      javaCode: `import java.util.*;

public class Main {
    private static long gcd(long a, long b) {
        while (b != 0) {
            long rem = a % b;
            a = b;
            b = rem;
        }
        return a;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLong()) return;
        long a = sc.nextLong();
        long b = sc.nextLong();
        System.out.println(gcd(a, b));
    }
}`,
      timeComplexity: "O(log(min(A, B)))",
      spaceComplexity: "O(1)",
    },
    {
      number: 10,
      title: "LCM of two numbers",
      description:
        "Given two positive integers A and B, find their Least Common Multiple (LCM), which is the smallest positive integer divisible by both A and B.",
      inputFormat: "A single line containing two space-separated integers A and B.",
      outputFormat: "Print the LCM of A and B.",
      constraints: "1 <= A, B <= 10^9",
      sampleInput: "12 18",
      sampleOutput: "36",
      javaCode: `import java.util.*;

public class Main {
    private static long gcd(long a, long b) {
        while (b != 0) {
            long rem = a % b;
            a = b;
            b = rem;
        }
        return a;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLong()) return;
        long a = sc.nextLong();
        long b = sc.nextLong();
        long lcm = (a / gcd(a, b)) * b;
        System.out.println(lcm);
    }
}`,
      timeComplexity: "O(log(min(A, B)))",
      spaceComplexity: "O(1)",
    },
    {
      number: 11,
      title: "Add Two Fractions",
      description:
        "Given two fractions n1/d1 and n2/d2, compute their sum and express the resulting fraction in its simplest reduced form num/den.",
      inputFormat: "Four space-separated integers n1 d1 n2 d2.",
      outputFormat: "Print the reduced sum in the format num/den.",
      constraints: "1 <= n1, d1, n2, d2 <= 10^6",
      sampleInput: "1 4 1 6",
      sampleOutput: "5/12",
      javaCode: `import java.util.*;

public class Main {
    private static long gcd(long a, long b) {
        a = Math.abs(a);
        b = Math.abs(b);
        while (b != 0) {
            long rem = a % b;
            a = b;
            b = rem;
        }
        return a;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLong()) return;
        long n1 = sc.nextLong(), d1 = sc.nextLong();
        long n2 = sc.nextLong(), d2 = sc.nextLong();

        long commonDen = (d1 / gcd(d1, d2)) * d2;
        long num = n1 * (commonDen / d1) + n2 * (commonDen / d2);
        long g = gcd(num, commonDen);
        num /= g;
        commonDen /= g;
        System.out.println(num + "/" + commonDen);
    }
}`,
      timeComplexity: "O(log(max(d1, d2)))",
      spaceComplexity: "O(1)",
    },
    {
      number: 12,
      title: "Divisors of a Number",
      description:
        "Given a positive integer N, find and print all positive divisors of N in ascending sorted order.",
      inputFormat: "A single line containing a positive integer N.",
      outputFormat: "Print all divisors of N separated by spaces in ascending order.",
      constraints: "1 <= N <= 10^9",
      sampleInput: "36",
      sampleOutput: "1 2 3 4 6 9 12 18 36",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        List<Integer> small = new ArrayList<>();
        List<Integer> large = new ArrayList<>();
        for (int i = 1; (long) i * i <= n; i++) {
            if (n % i == 0) {
                small.add(i);
                if (i != n / i) large.add(n / i);
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int val : small) sb.append(val).append(' ');
        for (int i = large.size() - 1; i >= 0; i--) sb.append(large.get(i)).append(' ');
        System.out.println(sb.toString().trim());
    }
}`,
      timeComplexity: "O(sqrt(N))",
      spaceComplexity: "O(sqrt(N))",
    },
    {
      number: 13,
      title: "Permutations in which N people can occupy R seats",
      description:
        "Given N people and R seats (N >= R), compute the number of distinct ordered arrangements P(N, R) in which N people can occupy the R seats.",
      inputFormat: "A single line containing two space-separated integers N and R.",
      outputFormat: "Print the value of P(N, R).",
      constraints: "1 <= R <= N <= 20",
      sampleInput: "5 3",
      sampleOutput: "60",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int r = sc.nextInt();
        if (r > n || r < 0) {
            System.out.println(0);
            return;
        }
        long ans = 1;
        for (int i = 0; i < r; i++) {
            ans *= (n - i);
        }
        System.out.println(ans);
    }
}`,
      timeComplexity: "O(R)",
      spaceComplexity: "O(1)",
    },
    {
      number: 14,
      title: "Print all primes till N",
      description:
        "Given an integer N, generate and print all prime numbers less than or equal to N in ascending order using the Sieve of Eratosthenes.",
      inputFormat: "A single line containing an integer N.",
      outputFormat: "Print all prime numbers from 2 to N separated by spaces.",
      constraints: "2 <= N <= 10^6",
      sampleInput: "20",
      sampleOutput: "2 3 5 7 11 13 17 19",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        boolean[] isComposite = new boolean[n + 1];
        for (int p = 2; (long) p * p <= n; p++) {
            if (!isComposite[p]) {
                for (int m = p * p; m <= n; m += p) {
                    isComposite[m] = true;
                }
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 2; i <= n; i++) {
            if (!isComposite[i]) sb.append(i).append(' ');
        }
        System.out.println(sb.toString().trim());
    }
}`,
      timeComplexity: "O(N log log N)",
      spaceComplexity: "O(N)",
    },
    {
      number: 15,
      title: "Count primes in range L to R",
      description:
        "Given two integers L and R, count how many prime numbers exist in the inclusive range [L, R].",
      inputFormat: "A single line containing two space-separated integers L and R.",
      outputFormat: "Print the count of prime numbers between L and R inclusive.",
      constraints: "1 <= L <= R <= 10^6",
      sampleInput: "10 30",
      sampleOutput: "6",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int l = Math.max(2, sc.nextInt());
        int r = sc.nextInt();
        if (r < l) {
            System.out.println(0);
            return;
        }
        boolean[] isComposite = new boolean[r + 1];
        for (int p = 2; (long) p * p <= r; p++) {
            if (!isComposite[p]) {
                for (int m = p * p; m <= r; m += p) {
                    isComposite[m] = true;
                }
            }
        }
        int count = 0;
        for (int i = l; i <= r; i++) {
            if (!isComposite[i]) count++;
        }
        System.out.println(count);
    }
}`,
      timeComplexity: "O(R log log R)",
      spaceComplexity: "O(R)",
    },
    {
      number: 16,
      title: "Express Number as Sum of Two Primes",
      description:
        "Given an integer N, determine whether N can be expressed as the sum of two prime numbers.",
      inputFormat: "A single line containing an integer N.",
      outputFormat: "Print Yes if N can be written as the sum of two primes, otherwise print No.",
      constraints: "1 <= N <= 10^6",
      sampleInput: "74",
      sampleOutput: "Yes",
      javaCode: `import java.util.*;

public class Main {
    private static boolean isPrime(int x) {
        if (x < 2) return false;
        if (x == 2 || x == 3) return true;
        if (x % 2 == 0 || x % 3 == 0) return false;
        for (int i = 5; (long) i * i <= x; i += 6) {
            if (x % i == 0 || x % (i + 2) == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        for (int a = 2; a <= n / 2; a++) {
            if (isPrime(a) && isPrime(n - a)) {
                System.out.println("Yes");
                return;
            }
        }
        System.out.println("No");
    }
}`,
      timeComplexity: "O(N * sqrt(N))",
      spaceComplexity: "O(1)",
    },
    {
      number: 17,
      title: "Calculate the Power of a Number using Binary Exponentiation",
      description:
        "Given a base double value X and a signed 32-bit integer exponent N, compute X raised to the power N efficiently using binary exponentiation.",
      inputFormat: "A single line containing a decimal number X and an integer N separated by space.",
      outputFormat: "Print the result formatted to 5 decimal places.",
      constraints: "-100.0 < X < 100.0, -2^31 <= N <= 2^31 - 1",
      sampleInput: "2.0 10",
      sampleOutput: "1024.00000",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextDouble()) return;
        double x = sc.nextDouble();
        long n = sc.nextLong();
        if (n < 0) {
            x = 1.0 / x;
            n = -n;
        }
        double ans = 1.0;
        while (n > 0) {
            if ((n & 1L) == 1L) ans *= x;
            x *= x;
            n >>= 1;
        }
        System.out.printf(Locale.US, "%.5f%n", ans);
    }
}`,
      timeComplexity: "O(log |N|)",
      spaceComplexity: "O(1)",
    },
    {
      number: 18,
      title: "Prime factorisation of a Number",
      description:
        "Given an integer N greater than 1, print all its prime factors in non-decreasing order (including repeated prime factors according to their multiplicity).",
      inputFormat: "A single line containing an integer N.",
      outputFormat: "Print the prime factors separated by spaces in ascending order.",
      constraints: "2 <= N <= 10^9",
      sampleInput: "60",
      sampleOutput: "2 2 3 5",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLong()) return;
        long n = sc.nextLong();
        StringBuilder sb = new StringBuilder();
        while (n % 2 == 0) {
            sb.append(2).append(' ');
            n /= 2;
        }
        for (long i = 3; i * i <= n; i += 2) {
            while (n % i == 0) {
                sb.append(i).append(' ');
                n /= i;
            }
        }
        if (n > 1) sb.append(n);
        System.out.println(sb.toString().trim());
    }
}`,
      timeComplexity: "O(sqrt(N))",
      spaceComplexity: "O(1)",
    },
  ],
};
