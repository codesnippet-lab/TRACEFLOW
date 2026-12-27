import type { CallStackFrame, CallTreeNode, RecursionSnapshot } from '../../types/execution';

export const FACTORIAL_JAVA = [
  'int factorial(int n) {',
  '    if (n <= 1) {',
  '        return 1;',
  '    }',
  '    int sub = factorial(n - 1);',
  '    return n * sub;',
  '}',
];

export function generateFactorialSteps(inputN: number): RecursionSnapshot[] {
  const n = Math.max(0, Math.min(8, Math.floor(inputN)));
  const snapshots: RecursionSnapshot[] = [];
  const stack: CallStackFrame[] = [];
  const tree: CallTreeNode[] = [];
  let maxDepth = 0;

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
    const id = `fact-${depth}-${k}`;
    maxDepth = Math.max(maxDepth, depth);
    const label = `factorial(${k})`;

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
      { n: k, depth, stackSize: stack.length },
      `Call ${label} pushed onto the call stack at depth ${depth}.`,
      'Every recursive invocation creates its own stack frame holding parameter n.'
    );

    if (k <= 1) {
      frame.status = 'base';
      frame.returnValue = 1;
      node.status = 'base';
      node.returnValue = 1;
      snap(
        'BASE CASE',
        id,
        3,
        { n: k, returnVal: 1, stackSize: stack.length },
        `Base case reached for factorial(${k}) → returning 1 immediately.`,
        'The base case stops recursion so the stack can begin unwinding.'
      );
      stack.pop();
      node.status = 'returned';
      return 1;
    }

    snap(
      'CALL',
      id,
      5,
      { n: k, nextCall: `factorial(${k - 1})` },
      `Pause ${label} and invoke factorial(${k - 1}) to compute sub-problem.`,
      'This frame waits on the stack until the smaller factorial call returns its value.'
    );

    const sub = run(k - 1, id, depth + 1);
    const result = k * sub;

    frame.status = 'returned';
    frame.returnValue = result;
    frame.note = `${k} × ${sub} = ${result}`;
    node.status = 'returned';
    node.returnValue = result;

    snap(
      'RETURN',
      id,
      6,
      { n: k, sub, returnVal: result, stackSize: stack.length },
      `Unwind ${label}: compute ${k} × ${sub} = ${result} and return.`,
      'Multiplying n by the returned sub-result completes this frame.'
    );

    stack.pop();
    return result;
  }

  const finalVal = run(n, null, 0);

  snap(
    'COMPLETE',
    null,
    7,
    { n, result: finalVal, totalCalls: tree.length, maxDepth: maxDepth + 1 },
    `Execution complete! factorial(${n}) = ${finalVal}.`,
    'All stack frames have unwound and returned the final computed value.',
    finalVal
  );

  return snapshots;
}
