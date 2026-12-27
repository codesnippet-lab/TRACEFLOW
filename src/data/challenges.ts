export interface CodingChallenge {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium';
  concept: string;
  description: string;
  sampleInput: string;
  expectedOutput: string;
  hint: string;
  javaSolution: string;
  explanation: string;
  relatedRoute: string;
}

export const CODING_CHALLENGES: CodingChallenge[] = [
  {
    id: 'ch-first-last-bs',
    title: 'Find Target Index in Sorted Array',
    difficulty: 'Easy',
    concept: 'Binary Search',
    description:
      'Given a sorted integer array in ascending order and a target value, determine its index in O(log n) time. Return -1 if the target does not appear.',
    sampleInput: 'arr = [-5, 2, 9, 14, 21, 34, 48], target = 21',
    expectedOutput: '4',
    hint: 'Compare target against arr[mid]. Discard the entire left or right half each iteration.',
    javaSolution: `int search(int[] arr, int target) {
    int left = 0, right = arr.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`,
    explanation:
      'Binary Search maintains the invariant that if target exists, it lies within [left, right]. Each check cuts the remaining window in half.',
    relatedRoute: '/searching?algo=binary',
  },
  {
    id: 'ch-almost-sorted',
    title: 'Sort a Nearly Sorted Array Quickly',
    difficulty: 'Easy',
    concept: 'Insertion Sort vs Bubble Sort',
    description:
      'You receive an array where almost every element is already in order, except one out-of-place value. Which O(n²) sorting algorithm finishes in near-linear O(n) comparisons, and how many swaps does it do?',
    sampleInput: 'arr = [3, 8, 12, 19, 25, 10, 31]',
    expectedOutput: '[3, 8, 10, 12, 19, 25, 31] (3 shifts for key=10)',
    hint: 'Insertion Sort only shifts elements greater than key, stopping as soon as arr[j] <= key.',
    javaSolution: `// In Insertion Sort, only the single out-of-place key
// triggers inner shifts:
// key = 10 shifts 25, 19, and 12 right by one slot.
// Every other element confirms arr[j] <= key in 1 check!`,
    explanation:
      'Because the inner while-loop breaks immediately for sorted elements, Insertion Sort runs in O(n) time on nearly sorted inputs with minimal memory movement.',
    relatedRoute: '/sorting?algo=insertion',
  },
  {
    id: 'ch-balanced-parens',
    title: 'Validate Balanced Parentheses',
    difficulty: 'Medium',
    concept: 'Stack (LIFO)',
    description:
      'Given a string containing "(", ")", "{", "}", "[" and "]", decide whether every opening bracket is closed in the exact reverse order it was opened.',
    sampleInput: 's = "{[()]}"',
    expectedOutput: 'true',
    hint: 'Push opening brackets onto a Stack. When a closing bracket appears, pop and check whether it matches.',
    javaSolution: `boolean isValid(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (c == '(' || c == '[' || c == '{') {
            stack.push(c);
        } else {
            if (stack.isEmpty()) return false;
            char top = stack.pop();
            if ((c == ')' && top != '(') ||
                (c == ']' && top != '[') ||
                (c == '}' && top != '{')) return false;
        }
    }
    return stack.isEmpty();
}`,
    explanation:
      'The most recently opened bracket must always be closed first — a perfect match for a Stack’s Last-In, First-Out guarantee.',
    relatedRoute: '/data-structures?ds=stack',
  },
  {
    id: 'ch-fib-calls',
    title: 'Count Calls in Naive Fibonacci(5)',
    difficulty: 'Medium',
    concept: 'Recursion Call Tree',
    description:
      'When running naive recursive fibonacci(5) with base cases n <= 1 returning n, how many total function calls are placed on the call stack over the entire execution?',
    sampleInput: 'n = 5',
    expectedOutput: '15 total calls (result = 5)',
    hint: 'Total calls follow C(n) = 1 + C(n - 1) + C(n - 2), with C(0) = C(1) = 1.',
    javaSolution: `// Trace:
// C(0) = 1, C(1) = 1
// C(2) = 1 + 1 + 1 = 3
// C(3) = 1 + 3 + 1 = 5
// C(4) = 1 + 5 + 3 = 9
// C(5) = 1 + 9 + 5 = 15`,
    explanation:
      'The Fibonacci Explorer lets you verify all 15 nodes visually in the recursive call tree and notice duplicate subtrees like fib(2) and fib(3).',
    relatedRoute: '/recursion?algo=fibonacci',
  },
  {
    id: 'ch-bst-sorted',
    title: 'Read a BST in Ascending Order',
    difficulty: 'Easy',
    concept: 'Binary Search Tree Traversal',
    description:
      'Given a Binary Search Tree containing [50, 30, 70, 20, 40, 60, 80], which depth-first traversal visits every value in sorted ascending order?',
    sampleInput: 'root = 50 (left: 30, right: 70)',
    expectedOutput: 'Inorder: 20, 30, 40, 50, 60, 70, 80',
    hint: 'Every left subtree holds smaller keys and every right subtree holds larger keys.',
    javaSolution: `void inorder(Node node) {
    if (node == null) return;
    inorder(node.left);
    System.out.print(node.val + " ");
    inorder(node.right);
}`,
    explanation:
      'Visiting Left → Root → Right guarantees all smaller keys print before the current node and all larger keys print after.',
    relatedRoute: '/data-structures?ds=tree',
  },
];

export function getDailyChallengeIndex(): number {
  const now = new Date();
  const dayOfYear = Math.floor(
    (now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24)
  );
  return dayOfYear % CODING_CHALLENGES.length;
}
