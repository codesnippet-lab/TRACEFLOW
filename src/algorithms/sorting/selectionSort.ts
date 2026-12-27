import type { SortOrder, SortingSnapshot } from '../../types/execution';

export const SELECTION_SORT_JAVA = [
  'void selectionSort(int[] arr) {',
  '    int n = arr.length;',
  '    for (int i = 0; i < n - 1; i++) {',
  '        int minIdx = i;',
  '        for (int j = i + 1; j < n; j++) {',
  '            if (arr[j] < arr[minIdx]) {',
  '                minIdx = j;',
  '            }',
  '        }',
  '        if (minIdx != i) {',
  '            int temp = arr[i];',
  '            arr[i] = arr[minIdx];',
  '            arr[minIdx] = temp;',
  '        }',
  '    }',
  '}',
];

export function generateSelectionSortSteps(input: number[], order: SortOrder = 'asc'): SortingSnapshot[] {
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

  const isBetter = (candidate: number, current: number) =>
    order === 'asc' ? candidate < current : candidate > current;

  push({
    comparing: [],
    swapping: [],
    active: [],
    sorted: [],
    line: 2,
    variables: { n, order },
    explanation: `Starting Selection Sort on ${n} element${n === 1 ? '' : 's'} (${order === 'asc' ? 'ascending' : 'descending'}).`,
    whyLine: 'We read array length once to control where the unsorted region ends.',
    phase: 'init',
  });

  if (n <= 1) {
    push({
      comparing: [],
      swapping: [],
      active: [],
      sorted: n === 1 ? [0] : [],
      line: 16,
      variables: { n },
      explanation: n === 0 ? 'Array is empty — nothing to sort.' : 'A single element is already sorted.',
      whyLine: 'With fewer than 2 elements, no selection pass is needed.',
      phase: 'complete',
    });
    return snapshots;
  }

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    push({
      comparing: [],
      swapping: [],
      active: [minIdx],
      sorted: [...sorted],
      line: 4,
      variables: { n, i, minIdx, [`arr[minIdx]`]: arr[minIdx] },
      explanation: `Start pass ${i + 1}: assume index ${i} (${arr[i]}) is the ${order === 'asc' ? 'smallest' : 'largest'} remaining value.`,
      whyLine: 'minIdx tracks the index of the best candidate found so far in the unsorted suffix.',
      phase: 'init',
    });

    for (let j = i + 1; j < n; j++) {
      comparisons++;
      accesses += 2;
      const better = isBetter(arr[j], arr[minIdx]);

      push({
        comparing: [j, minIdx],
        swapping: [],
        active: [minIdx],
        sorted: [...sorted],
        line: 6,
        variables: { n, i, j, minIdx, 'arr[j]': arr[j], 'arr[minIdx]': arr[minIdx] },
        explanation: `Check arr[${j}] = ${arr[j]} against current target arr[${minIdx}] = ${arr[minIdx]}.`,
        whyLine: 'We scan every remaining unsorted element to see if it beats our current target.',
        phase: 'compare',
      });

      if (better) {
        minIdx = j;
        push({
          comparing: [],
          swapping: [],
          active: [minIdx],
          sorted: [...sorted],
          line: 7,
          variables: { n, i, j, minIdx, 'arr[minIdx]': arr[minIdx] },
          explanation: `New ${order === 'asc' ? 'minimum' : 'maximum'} found: arr[${minIdx}] = ${arr[minIdx]}.`,
          whyLine: 'Updating minIdx remembers the position of the better element without swapping yet.',
          phase: 'write',
        });
      }
    }

    if (minIdx !== i) {
      swaps++;
      accesses += 4;
      const temp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = temp;
      push({
        comparing: [],
        swapping: [i, minIdx],
        active: [],
        sorted: [...sorted],
        line: 13,
        variables: { n, i, minIdx, temp, 'arr[i]': arr[i] },
        explanation: `Swapped index ${i} with index ${minIdx}, placing ${arr[i]} at position ${i}.`,
        whyLine: 'Selection Sort performs at most one swap per pass after the entire scan finishes.',
        phase: 'swap',
      });
    }

    sorted.push(i);
    push({
      comparing: [],
      swapping: [],
      active: [],
      sorted: [...sorted],
      line: 14,
      variables: { n, i, lockedValue: arr[i] },
      explanation: `Index ${i} (${arr[i]}) is now locked in the sorted prefix.`,
      whyLine: 'After placing the chosen element at i, the sorted prefix grows by one.',
      phase: 'sorted',
    });
  }

  push({
    comparing: [],
    swapping: [],
    active: [],
    sorted: Array.from({ length: n }, (_, idx) => idx),
    line: 16,
    variables: { n, comparisons, swaps },
    explanation: `Selection Sort complete! Final array: [${arr.join(', ')}].`,
    whyLine: 'Every position except the last was explicitly placed; the last element is automatically sorted.',
    phase: 'complete',
  });

  return snapshots;
}
