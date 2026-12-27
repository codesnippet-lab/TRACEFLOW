import type { SearchingSnapshot } from '../../types/execution';

export const LINEAR_SEARCH_JAVA = [
  'int linearSearch(int[] arr, int target) {',
  '    for (int i = 0; i < arr.length; i++) {',
  '        if (arr[i] == target) {',
  '            return i;',
  '        }',
  '    }',
  '    return -1;',
  '}',
];

export function generateLinearSearchSteps(input: number[], target: number): SearchingSnapshot[] {
  const arr = [...input];
  const n = arr.length;
  const snapshots: SearchingSnapshot[] = [];
  const eliminated: number[] = [];
  let comparisons = 0;
  let accesses = 0;

  const push = (snap: Omit<SearchingSnapshot, 'step' | 'array' | 'target' | 'stats'>) => {
    snapshots.push({
      step: snapshots.length,
      array: [...arr],
      target,
      stats: { comparisons, swaps: 0, accesses },
      ...snap,
    });
  };

  push({
    currentIndex: null,
    left: 0,
    right: Math.max(0, n - 1),
    mid: null,
    eliminated: [],
    foundIndex: null,
    line: 2,
    variables: { target, length: n, i: 0 },
    explanation: `Starting Linear Search for target ${target} across ${n} element${n === 1 ? '' : 's'}.`,
    whyLine: 'Linear Search inspects each element sequentially from index 0 to the end.',
    phase: 'init',
  });

  for (let i = 0; i < n; i++) {
    comparisons++;
    accesses++;
    const match = arr[i] === target;

    push({
      currentIndex: i,
      left: i,
      right: n - 1,
      mid: null,
      eliminated: [...eliminated],
      foundIndex: match ? i : null,
      line: 3,
      variables: { target, i, 'arr[i]': arr[i], match },
      explanation: `Inspect index ${i}: arr[${i}] = ${arr[i]} ${match ? 'equals' : 'does not equal'} ${target}.`,
      whyLine: 'We compare the current array element directly against the target value.',
      phase: 'check',
    });

    if (match) {
      push({
        currentIndex: i,
        left: i,
        right: i,
        mid: null,
        eliminated: [...eliminated],
        foundIndex: i,
        line: 4,
        variables: { target, i, 'arr[i]': arr[i], result: i },
        explanation: `Found target ${target} at index ${i} after ${comparisons} comparison${comparisons === 1 ? '' : 's'}!`,
        whyLine: 'Returning i immediately ends the search as soon as the first match is found.',
        phase: 'found',
      });
      return snapshots;
    }

    eliminated.push(i);
  }

  push({
    currentIndex: null,
    left: 0,
    right: Math.max(0, n - 1),
    mid: null,
    eliminated: [...eliminated],
    foundIndex: null,
    line: 7,
    variables: { target, result: -1, comparisons },
    explanation: `Target ${target} was not found in the array. Returning -1.`,
    whyLine: 'After checking every element with no match, -1 signals that the target is absent.',
    phase: 'notFound',
  });

  return snapshots;
}
