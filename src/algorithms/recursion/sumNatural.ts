import type { CallStackFrame, CallTreeNode, RecursionSnapshot } from '../../types/execution';

export const SUM_NATURAL_JAVA = [
  'int sumNatural(int n) {',
  '    if (n <= 0) {',
  '        return 0;',
  '    }',
  '    int rest = sumNatural(n - 1);',
  '    return n + rest;',
  '}',
];

export function generateSumNaturalSteps(inputN: number): RecursionSnapshot[] {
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
    const id = `sum-${depth}-${k}`;
    maxDepth = Math.max(maxDepth, depth);
    const label = `sum(${k})`;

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
      `Call ${label} pushed onto the call stack.`,
      'Each frame holds its own n while waiting for sum(n - 1) to finish.'
    );

    if (k <= 0) {
      frame.status = 'base';
      frame.returnValue = 0;
      node.status = 'base';
      node.returnValue = 0;
      snap(
        'BASE CASE',
        id,
        3,
        { n: k, returnVal: 0 },
        `Base case reached: sum(${k}) returns 0.`,
        'The sum of zero natural numbers is 0, terminating further recursive calls.'
      );
      stack.pop();
      node.status = 'returned';
      return 0;
    }

    snap(
      'CALL',
      id,
      5,
      { n: k, nextCall: `sum(${k - 1})` },
      `Wait on sum(${k - 1}) before adding ${k}.`,
      'We reduce the problem size by 1 on each recursive step.'
    );

    const rest = run(k - 1, id, depth + 1);
    const result = k + rest;

    frame.status = 'returned';
    frame.returnValue = result;
    frame.note = `${k} + ${rest} = ${result}`;
    node.status = 'returned';
    node.returnValue = result;

    snap(
      'RETURN',
      id,
      6,
      { n: k, rest, returnVal: result },
      `Unwind ${label}: ${k} + ${rest} = ${result}.`,
      'Each returning frame adds its own n to the running total from below.'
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
    `Execution complete! sumNatural(${n}) = ${finalVal}.`,
    `Matches the closed-form formula n(n+1)/2 = ${(n * (n + 1)) / 2}.`,
    finalVal
  );

  return snapshots;
}
