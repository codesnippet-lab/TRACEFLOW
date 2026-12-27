import type { SearchingSnapshot } from '../../types/execution';

export const BINARY_SEARCH_JAVA = [
  'int binarySearch(int[] arr, int target) {',
  '    int left = 0, right = arr.length - 1;',
  '    while (left <= right) {',
  '        int mid = left + (right - left) / 2;',
  '        if (arr[mid] == target) {',
  '            return mid;',
  '        } else if (arr[mid] < target) {',
  '            left = mid + 1;',
  '        } else {',
  '            right = mid - 1;',
  '        }',
  '    }',
  '    return -1;',
  '}',
];

export function generateBinarySearchSteps(input: number[], target: number): SearchingSnapshot[] {
  const arr = [...input];
  const n = arr.length;
  const snapshots: SearchingSnapshot[] = [];
  const eliminated = new Set<number>();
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

  let left = 0;
  let right = n - 1;

  push({
    currentIndex: null,
    left,
    right: Math.max(0, right),
    mid: null,
    eliminated: [],
    foundIndex: null,
    line: 2,
    variables: { target, left, right },
    explanation: `Initialize search boundaries: left = ${left}, right = ${right} (target = ${target}).`,
    whyLine: 'Binary Search tracks the active candidate window using left and right pointers.',
    phase: 'init',
  });

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    comparisons++;
    accesses++;

    push({
      currentIndex: mid,
      left,
      right,
      mid,
      eliminated: Array.from(eliminated),
      foundIndex: null,
      line: 4,
      variables: { target, left, right, mid, 'arr[mid]': arr[mid] },
      explanation: `Compute mid = ${mid}. Value at midpoint is arr[${mid}] = ${arr[mid]}.`,
      whyLine: 'Calculating left + (right - left) / 2 finds the middle index safely without overflow.',
      phase: 'check',
    });

    if (arr[mid] === target) {
      push({
        currentIndex: mid,
        left,
        right,
        mid,
        eliminated: Array.from(eliminated),
        foundIndex: mid,
        line: 6,
        variables: { target, left, right, mid, result: mid },
        explanation: `Match! arr[${mid}] equals target ${target}. Found in ${comparisons} comparison${comparisons === 1 ? '' : 's'}.`,
        whyLine: 'The midpoint equals the target, so we return mid immediately.',
        phase: 'found',
      });
      return snapshots;
    }

    if (arr[mid] < target) {
      for (let i = left; i <= mid; i++) eliminated.add(i);
      const oldLeft = left;
      left = mid + 1;
      push({
        currentIndex: mid,
        left,
        right,
        mid,
        eliminated: Array.from(eliminated),
        foundIndex: null,
        line: 8,
        variables: { target, left, right, mid, 'arr[mid]': arr[mid] },
        explanation: `arr[${mid}] = ${arr[mid]} < ${target}, so discard indices ${oldLeft}..${mid}. New left = ${left}.`,
        whyLine: 'Because the array is sorted, every value at or left of mid is too small.',
        phase: 'narrow',
      });
    } else {
      for (let i = mid; i <= right; i++) eliminated.add(i);
      const oldRight = right;
      right = mid - 1;
      push({
        currentIndex: mid,
        left,
        right,
        mid,
        eliminated: Array.from(eliminated),
        foundIndex: null,
        line: 10,
        variables: { target, left, right, mid, 'arr[mid]': arr[mid] },
        explanation: `arr[${mid}] = ${arr[mid]} > ${target}, so discard indices ${mid}..${oldRight}. New right = ${right}.`,
        whyLine: 'Because the array is sorted, every value at or right of mid is too large.',
        phase: 'narrow',
      });
    }
  }

  push({
    currentIndex: null,
    left,
    right,
    mid: null,
    eliminated: Array.from({ length: n }, (_, i) => i),
    foundIndex: null,
    line: 13,
    variables: { target, left, right, result: -1 },
    explanation: `Search range exhausted (left ${left} > right ${right}). Target ${target} not found; returning -1.`,
    whyLine: 'Once left passes right, no candidate elements remain in the sorted array.',
    phase: 'notFound',
  });

  return snapshots;
}
