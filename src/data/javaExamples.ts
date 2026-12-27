export interface JavaExample {
  id: string;
  title: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate';
  complexity: string;
  code: string;
  explanation: string;
  highlights: string[];
  visualizerRoute: string;
}

export const JAVA_EXAMPLES: JavaExample[] = [
  {
    id: 'array-traversal',
    title: 'Array Traversal & Sum',
    category: 'Arrays',
    difficulty: 'Beginner',
    complexity: 'O(n) time · O(1) space',
    code: `public class ArrayTraversal {
    public static void main(String[] args) {
        int[] nums = {12, 7, 25, 4, 18};
        int sum = 0;

        for (int i = 0; i < nums.length; i++) {
            sum += nums[i];
            System.out.println("Index " + i + ": " + nums[i]);
        }

        System.out.println("Total sum = " + sum);
    }
}`,
    explanation:
      'Iterates sequentially through each index from 0 to nums.length - 1, accumulating a running total in constant extra memory.',
    highlights: [
      'Java arrays are zero-indexed; valid indices run from 0 to length - 1.',
      'nums.length is a field, not a method call.',
      'Running sum requires only one extra integer variable.',
    ],
    visualizerRoute: '/data-structures?ds=array',
  },
  {
    id: 'bubble-sort',
    title: 'Bubble Sort (Early Exit)',
    category: 'Sorting',
    difficulty: 'Beginner',
    complexity: 'O(n²) worst · O(n) best · O(1) space',
    code: `public class BubbleSortExample {
    static void bubbleSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
    }
}`,
    explanation:
      'Compares adjacent pairs on each pass, pushing the largest unsorted value to the right. The swapped flag terminates early if a pass completes without changes.',
    highlights: [
      'Inner loop shrinks by i because the rightmost i elements are already sorted.',
      'Uses a temp variable for an in-place swap with O(1) extra space.',
      'Stable algorithm: equal elements keep their original relative order.',
    ],
    visualizerRoute: '/sorting?algo=bubble',
  },
  {
    id: 'binary-search',
    title: 'Binary Search (Overflow-Safe)',
    category: 'Searching',
    difficulty: 'Beginner',
    complexity: 'O(log n) time · O(1) space',
    code: `public class BinarySearchExample {
    static int binarySearch(int[] arr, int target) {
        int left = 0;
        int right = arr.length - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (arr[mid] == target) {
                return mid;
            } else if (arr[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return -1;
    }
}`,
    explanation:
      'Repeatedly halves a sorted search window until the target is located or the bounds cross (left > right).',
    highlights: [
      'Input array must be sorted in ascending order.',
      'left + (right - left) / 2 prevents integer overflow on large arrays.',
      'Returns -1 when the target does not exist in the array.',
    ],
    visualizerRoute: '/searching?algo=binary',
  },
  {
    id: 'factorial-recursion',
    title: 'Factorial Recursion',
    category: 'Recursion',
    difficulty: 'Beginner',
    complexity: 'O(n) time · O(n) call stack space',
    code: `public class FactorialExample {
    static int factorial(int n) {
        if (n <= 1) {
            return 1; // Base case
        }
        int sub = factorial(n - 1);
        return n * sub;
    }

    public static void main(String[] args) {
        System.out.println("5! = " + factorial(5));
    }
}`,
    explanation:
      'Each recursive call pushes a frame onto the JVM stack until n reaches 1, then multiplies values back up as the stack unwinds.',
    highlights: [
      'Without the base case (n <= 1), Java throws StackOverflowError.',
      'Watch int overflow for values above 12!; use long or BigInteger for larger n.',
      'Tail-call or iterative loops can reduce space complexity to O(1).',
    ],
    visualizerRoute: '/recursion?algo=factorial',
  },
  {
    id: 'fibonacci-recursion',
    title: 'Fibonacci Recursion',
    category: 'Recursion',
    difficulty: 'Intermediate',
    complexity: 'O(2ⁿ) time · O(n) call stack space',
    code: `public class FibonacciExample {
    static int fibonacci(int n) {
        if (n <= 1) {
            return n; // Base cases: F(0)=0, F(1)=1
        }
        int left = fibonacci(n - 1);
        int right = fibonacci(n - 2);
        return left + right;
    }

    public static void main(String[] args) {
        System.out.println("F(6) = " + fibonacci(6));
    }
}`,
    explanation:
      'Branches into two recursive calls per frame, forming a binary call tree with many overlapping sub-problems.',
    highlights: [
      'Time grows exponentially because values like fib(2) are recalculated repeatedly.',
      'Maximum stack depth stays O(n) even though total calls are O(2ⁿ).',
      'Caching computed results (memoization) lowers time to O(n).',
    ],
    visualizerRoute: '/recursion?algo=fibonacci',
  },
];
