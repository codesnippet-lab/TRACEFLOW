import type { CallStackFrame, CallTreeNode, RecursionSnapshot } from '../../types/execution';

export const FIBONACCI_JAVA = [
  'int fibonacci(int n) {',
  '    if (n <= 1) {',
  '        return n;',
  '    }',
  '    int left = fibonacci(n - 1);',
  '    int right = fibonacci(n - 2);',
  '    return left + right;',
  '}',
];

export function generateFibonacciSteps(inputN: number): RecursionSnapshot[] {
  const n = Math.max(0, Math.min(6, Math.floor(inputN)));
  const snapshots: RecursionSnapshot[] = [];
  const stack: CallStackFrame[] = [];
  const tree: CallTreeNode[] = [];
  let maxDepth = 0;
  let idCounter = 0;

  const snap = (
    phase: RecursionSnapshot['phase'],
    activeNodeId: string | null,
    line: number,
    variables: Record<string, string | number | boolean | null>,
    explanation: string,
    whyLine: string,
    finalResult: number | null = null
  ) => {
    snapshots.push({
      step: snapshots.length,
      phase,
      callStack: stack.map((f) => ({ ...f })),
      treeNodes: tree.map((t) => ({ ...t })),
      activeNodeId,
      line,
      variables,
      explanation,
      whyLine,
      finalResult,
      totalCalls: tree.length,
      maxDepth,
    });
  };

  function run(k: number, parentId: string | null, depth: number): number {
    const id = `fib-${idCounter++}`;
    maxDepth = Math.max(maxDepth, depth);
    const label = `fib(${k})`;

    stack.forEach((f) => {
      if (f.status === 'active') f.status = 'waiting';
    });

    const frame: CallStackFrame = {
      id,
      label,
      param: k,
      depth,
      status: 'active',
      returnValue: null,
    };
    const node: CallTreeNode = {
      id,
      parentId,
      label,
      param: k,
      depth,
      status: 'active',
      returnValue: null,
    };
    stack.push(frame);
    tree.push(node);

    snap(
      'CALL',
      id,
      1,
      { n: k, depth, totalCalls: tree.length },
      `Call ${label} pushed onto stack (depth ${depth}).`,
      'Binary recursion branches into two sub-calls for every n > 1.'
    );

    if (k <= 1) {
      frame.status = 'base';
      frame.returnValue = k;
      node.status = 'base';
      node.returnValue = k;
      snap(
        'BASE CASE',
        id,
        3,
        { n: k, returnVal: k },
        `Base case reached: ${label} returns ${k}.`,
        'When n is 0 or 1, Fibonacci returns n directly with no further recursive calls.'
      );
      stack.pop();
      node.status = 'returned';
      return k;
    }

    snap(
      'CALL',
      id,
      5,
      { n: k, nextCall: `fib(${k - 1})` },
      `From ${label}, explore left branch fib(${k - 1}).`,
      'Java evaluates the left recursive call completely before starting the right call.'
    );
    const left = run(k - 1, id, depth + 1);

    frame.status = 'active';
    frame.note = `left = ${left}`;
    snap(
      'CALL',
      id,
      6,
      { n: k, left, nextCall: `fib(${k - 2})` },
      `${label} received left=${left}. Now explore right branch fib(${k - 2}).`,
      'After the left subtree unwinds, the frame executes the second recursive call.'
    );
    const right = run(k - 2, id, depth + 1);

    const sum = left + right;
    frame.status = 'returned';
    frame.returnValue = sum;
    frame.note = `${left} + ${right} = ${sum}`;
    node.status = 'returned';
    node.returnValue = sum;

    snap(
      'RETURN',
      id,
      7,
      { n: k, left, right, returnVal: sum },
      `Unwind ${label}: ${left} + ${right} = ${sum}.`,
      'Adding both branch results finishes this frame and sends the sum to its caller.'
    );

    stack.pop();
    return sum;
  }

  const finalVal = run(n, null, 0);

  snap(
    'COMPLETE',
    null,
    8,
    { n, result: finalVal, totalCalls: tree.length, maxDepth: maxDepth + 1 },
    `Execution complete! fibonacci(${n}) = ${finalVal} (${tree.length} total calls).`,
    'Notice how naive Fibonacci repeats sub-problems — that is why its time complexity is O(2ⁿ).',
    finalVal
  );

  return snapshots;
}
