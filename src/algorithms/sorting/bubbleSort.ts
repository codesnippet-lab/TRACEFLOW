import type { SortOrder, SortingSnapshot } from '../../types/execution';

export const BUBBLE_SORT_JAVA = [
  'void bubbleSort(int[] arr) {',
  '    int n = arr.length;',
  '    for (int i = 0; i < n - 1; i++) {',
  '        boolean swapped = false;',
  '        for (int j = 0; j < n - i - 1; j++) {',
  '            if (arr[j] > arr[j + 1]) {',
  '                int temp = arr[j];',
  '                arr[j] = arr[j + 1];',
  '                arr[j + 1] = temp;',
  '                swapped = true;',
  '            }',
  '        }',
  '        if (!swapped) break;',
  '    }',
  '}',
];

export function generateBubbleSortSteps(input: number[], order: SortOrder = 'asc'): SortingSnapshot[] {
  const arr = [...input];
  const n = arr.length;
  const snapshots: SortingSnapshot[] = [];
  const sorted: number[] = [];
  let comparisons = 0;
  let swaps = 0;
  let accesses = 0;

  const push = (snap: Omit<SortingSnapshot, 'step' | 'array' | 'stats'>) => {
    snapshots.push({
      step: snapshots.length,
      array: [...arr],
      stats: { comparisons, swaps, accesses },
      ...snap,
    });
  };

  const outOfOrder = (a: number, b: number) => (order === 'asc' ? a > b : a < b);
  const cmpSymbol = order === 'asc' ? '>' : '<';

  push({
    comparing: [],
    swapping: [],
    active: [],
    sorted: [],
    line: 2,
    variables: { n, order, swapped: false },
    explanation: `Starting Bubble Sort on ${n} element${n === 1 ? '' : 's'} (${order === 'asc' ? 'ascending' : 'descending'}).`,
    whyLine: 'We store the array length so loop bounds know how many passes are required.',
    phase: 'init',
  });

  if (n <= 1) {
    push({
      comparing: [],
      swapping: [],
      active: [],
      sorted: n === 1 ? [0] : [],
      line: 15,
      variables: { n },
      explanation: n === 0 ? 'Array is empty — nothing to sort.' : 'A single element is already sorted.',
      whyLine: 'With fewer than 2 elements, the outer loop condition i < n - 1 is immediately false.',
      phase: 'complete',
    });
    return snapshots;
  }

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    push({
      comparing: [],
      swapping: [],
      active: [i],
      sorted: [...sorted],
      line: 4,
      variables: { n, i, swapped },
      explanation: `Pass ${i + 1}: starting scan across unsorted indices 0 to ${n - i - 1}.`,
      whyLine: 'We reset swapped to false before each pass so we can exit early if the array is already sorted.',
      phase: 'init',
    });

    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      accesses += 2;
      const shouldSwap = outOfOrder(arr[j], arr[j + 1]);

      push({
        comparing: [j, j + 1],
        swapping: [],
        active: [],
        sorted: [...sorted],
        line: 6,
        variables: { n, i, j, 'arr[j]': arr[j], 'arr[j+1]': arr[j + 1], swapped },
        explanation: `Compare arr[${j}] = ${arr[j]} and arr[${j + 1}] = ${arr[j + 1]} (${arr[j]} ${cmpSymbol} ${arr[j + 1]} is ${shouldSwap}).`,
        whyLine: 'Adjacent elements are compared; if they are out of order, they must be exchanged.',
        phase: 'compare',
      });

      if (shouldSwap) {
        swaps++;
        accesses += 4;
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
        swapped = true;

        push({
          comparing: [],
          swapping: [j, j + 1],
          active: [],
          sorted: [...sorted],
          line: 9,
          variables: { n, i, j, temp, 'arr[j]': arr[j], 'arr[j+1]': arr[j + 1], swapped },
          explanation: `Swapped positions ${j} and ${j + 1} so ${arr[j]} moves before ${arr[j + 1]}.`,
          whyLine: 'A temporary variable holds the first value while the two adjacent elements trade places.',
          phase: 'swap',
        });
      }
    }

    sorted.push(n - i - 1);
    if (!swapped) {
      for (let k = 0; k < n - i - 1; k++) {
        if (!sorted.includes(k)) sorted.push(k);
      }
      push({
        comparing: [],
        swapping: [],
        active: [],
        sorted: [...sorted].sort((a, b) => a - b),
        line: 13,
        variables: { n, i, swapped },
        explanation: 'No swaps occurred during this pass — early exit triggered!',
        whyLine: 'If an entire pass completes without swapping, every adjacent pair is already in order.',
        phase: 'complete',
      });
      return snapshots;
    }

    push({
      comparing: [],
      swapping: [],
      active: [],
      sorted: [...sorted].sort((a, b) => a - b),
      line: 12,
      variables: { n, i, lockedIndex: n - i - 1, lockedValue: arr[n - i - 1], swapped },
      explanation: `Pass ${i + 1} finished. ${arr[n - i - 1]} is now in its final position at index ${n - i - 1}.`,
      whyLine: 'Each full pass bubbles the next extreme element into the sorted suffix on the right.',
      phase: 'sorted',
    });
  }

  sorted.push(0);
  push({
    comparing: [],
    swapping: [],
    active: [],
    sorted: Array.from({ length: n }, (_, idx) => idx),
    line: 15,
    variables: { n, comparisons, swaps },
    explanation: `Bubble Sort complete! Final array: [${arr.join(', ')}].`,
    whyLine: 'All passes are finished and every element is locked in its sorted position.',
    phase: 'complete',
  });

  return snapshots;
}
