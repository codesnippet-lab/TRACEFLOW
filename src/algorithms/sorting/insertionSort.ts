import type { SortOrder, SortingSnapshot } from '../../types/execution';

export const INSERTION_SORT_JAVA = [
  'void insertionSort(int[] arr) {',
  '    int n = arr.length;',
  '    for (int i = 1; i < n; i++) {',
  '        int key = arr[i];',
  '        int j = i - 1;',
  '        while (j >= 0 && arr[j] > key) {',
  '            arr[j + 1] = arr[j];',
  '            j--;',
  '        }',
  '        arr[j + 1] = key;',
  '    }',
  '}',
];

export function generateInsertionSortSteps(input: number[], order: SortOrder = 'asc'): SortingSnapshot[] {
  const arr = [...input];
  const n = arr.length;
  const snapshots: SortingSnapshot[] = [];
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

  const shouldShift = (leftVal: number, key: number) => (order === 'asc' ? leftVal > key : leftVal < key);

  push({
    comparing: [],
    swapping: [],
    active: n > 0 ? [0] : [],
    sorted: n > 0 ? [0] : [],
    line: 2,
    variables: { n, order },
    explanation: `Starting Insertion Sort. Index 0${n > 0 ? ` (${arr[0]})` : ''} forms the initial sorted prefix.`,
    whyLine: 'A single-element prefix is trivially sorted, so insertion begins at index 1.',
    phase: 'init',
  });

  if (n <= 1) {
    push({
      comparing: [],
      swapping: [],
      active: [],
      sorted: n === 1 ? [0] : [],
      line: 12,
      variables: { n },
      explanation: n === 0 ? 'Array is empty — nothing to sort.' : 'A single element is already sorted.',
      whyLine: 'The loop starts at i = 1, so arrays of size 0 or 1 exit immediately.',
      phase: 'complete',
    });
    return snapshots;
  }

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    accesses++;
    let j = i - 1;
    const prefix = Array.from({ length: i }, (_, idx) => idx);

    push({
      comparing: [],
      swapping: [],
      active: [i],
      sorted: prefix,
      line: 4,
      variables: { n, i, key, j },
      explanation: `Pick key = arr[${i}] = ${key} to insert into the sorted prefix [0..${i - 1}].`,
      whyLine: 'We save arr[i] in key so shifting larger elements right does not overwrite it.',
      phase: 'init',
    });

    while (j >= 0) {
      comparisons++;
      accesses++;
      const move = shouldShift(arr[j], key);

      push({
        comparing: [j, j + 1],
        swapping: [],
        active: [j + 1],
        sorted: prefix,
        line: 6,
        variables: { n, i, key, j, 'arr[j]': arr[j] },
        explanation: `Compare arr[${j}] = ${arr[j]} with key = ${key} (${move ? 'shift needed' : 'stop here'}).`,
        whyLine: 'We walk left through the sorted prefix as long as elements belong after key.',
        phase: 'compare',
      });

      if (!move) break;

      arr[j + 1] = arr[j];
      swaps++;
      accesses += 2;
      push({
        comparing: [],
        swapping: [j, j + 1],
        active: [j],
        sorted: prefix,
        line: 7,
        variables: { n, i, key, j, shifted: arr[j + 1] },
        explanation: `Shift arr[${j}] (${arr[j]}) one position right to index ${j + 1}.`,
        whyLine: 'Shifting opens a gap in the sorted prefix where key will eventually land.',
        phase: 'swap',
      });
      j--;
    }

    arr[j + 1] = key;
    accesses++;
    push({
      comparing: [],
      swapping: [],
      active: [j + 1],
      sorted: Array.from({ length: i + 1 }, (_, idx) => idx),
      line: 10,
      variables: { n, i, key, insertedAt: j + 1 },
      explanation: `Inserted key = ${key} at index ${j + 1}. Prefix [0..${i}] is now sorted.`,
      whyLine: 'j + 1 is the exact position where all earlier elements are properly ordered before key.',
      phase: 'sorted',
    });
  }

  push({
    comparing: [],
    swapping: [],
    active: [],
    sorted: Array.from({ length: n }, (_, idx) => idx),
    line: 12,
    variables: { n, comparisons, shifts: swaps },
    explanation: `Insertion Sort complete! Final array: [${arr.join(', ')}].`,
    whyLine: 'Every element from index 1 to n - 1 has been inserted into the sorted prefix.',
    phase: 'complete',
  });

  return snapshots;
}
