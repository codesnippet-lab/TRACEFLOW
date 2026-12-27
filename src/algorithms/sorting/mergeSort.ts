import type { SortOrder, SortingSnapshot } from '../../types/execution';

export const MERGE_SORT_JAVA = [
  'void mergeSort(int[] arr, int l, int r) {',
  '    if (l >= r) return;',
  '    int mid = l + (r - l) / 2;',
  '    mergeSort(arr, l, mid);',
  '    mergeSort(arr, mid + 1, r);',
  '    merge(arr, l, mid, r);',
  '}',
  'void merge(int[] arr, int l, int m, int r) {',
  '    int[] L = copy(arr, l, m);',
  '    int[] R = copy(arr, m + 1, r);',
  '    int i = 0, j = 0, k = l;',
  '    while (i < L.length && j < R.length) {',
  '        if (L[i] <= R[j]) arr[k++] = L[i++];',
  '        else arr[k++] = R[j++];',
  '    }',
  '    while (i < L.length) arr[k++] = L[i++];',
  '    while (j < R.length) arr[k++] = R[j++];',
  '}',
];

export function generateMergeSortSteps(input: number[], order: SortOrder = 'asc'): SortingSnapshot[] {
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

  const leftFirst = (a: number, b: number) => (order === 'asc' ? a <= b : a >= b);

  push({
    comparing: [],
    swapping: [],
    active: [],
    sorted: [],
    line: 1,
    variables: { l: 0, r: Math.max(0, n - 1), n, order },
    explanation: `Starting Merge Sort on ${n} element${n === 1 ? '' : 's'} using divide and conquer.`,
    whyLine: 'Merge Sort recursively splits the array into halves until single elements remain.',
    phase: 'init',
  });

  if (n <= 1) {
    push({
      comparing: [],
      swapping: [],
      active: [],
      sorted: n === 1 ? [0] : [],
      line: 2,
      variables: { n },
      explanation: n === 0 ? 'Array is empty — nothing to sort.' : 'A single element is already sorted.',
      whyLine: 'Base case l >= r returns immediately without further splitting.',
      phase: 'complete',
    });
    return snapshots;
  }

  function merge(l: number, m: number, r: number) {
    const L = arr.slice(l, m + 1);
    const R = arr.slice(m + 1, r + 1);
    accesses += r - l + 1;
    let i = 0;
    let j = 0;
    let k = l;

    push({
      comparing: [],
      swapping: [],
      active: Array.from({ length: r - l + 1 }, (_, idx) => l + idx),
      sorted: [],
      mergeRange: [l, r],
      line: 9,
      variables: { l, m, r, L: `[${L.join(',')}]`, R: `[${R.join(',')}]` },
      explanation: `Merge sorted halves L=[${L.join(', ')}] and R=[${R.join(', ')}] into indices ${l}..${r}.`,
      whyLine: 'We copy both sorted subarrays so we can merge them back in order into arr.',
      phase: 'init',
    });

    while (i < L.length && j < R.length) {
      comparisons++;
      accesses += 2;
      const takeLeft = leftFirst(L[i], R[j]);

      push({
        comparing: [l + i, m + 1 + j],
        swapping: [],
        active: [k],
        sorted: [],
        mergeRange: [l, r],
        line: takeLeft ? 13 : 14,
        variables: { l, m, r, i, j, k, 'L[i]': L[i], 'R[j]': R[j] },
        explanation: `Compare L[${i}]=${L[i]} and R[${j}]=${R[j]} → write ${takeLeft ? L[i] : R[j]} at index ${k}.`,
        whyLine: takeLeft
          ? 'The front element of L belongs earlier, so it is written next to arr[k].'
          : 'The front element of R belongs earlier, so it is written next to arr[k].',
        phase: 'compare',
      });

      if (takeLeft) {
        arr[k] = L[i];
        i++;
      } else {
        arr[k] = R[j];
        j++;
      }
      swaps++;
      accesses++;

      push({
        comparing: [],
        swapping: [k],
        active: [],
        sorted: [],
        mergeRange: [l, r],
        line: takeLeft ? 13 : 14,
        variables: { k, written: arr[k], i, j },
        explanation: `Placed ${arr[k]} at arr[${k}].`,
        whyLine: 'Advancing k moves the write cursor to the next open slot in the merged segment.',
        phase: 'write',
      });
      k++;
    }

    while (i < L.length) {
      arr[k] = L[i];
      swaps++;
      accesses += 2;
      push({
        comparing: [],
        swapping: [k],
        active: [],
        sorted: [],
        mergeRange: [l, r],
        line: 16,
        variables: { i, k, written: L[i] },
        explanation: `Copy remaining left element L[${i}]=${L[i]} to arr[${k}].`,
        whyLine: 'R is exhausted, so leftover sorted items in L are copied straight into place.',
        phase: 'write',
      });
      i++;
      k++;
    }

    while (j < R.length) {
      arr[k] = R[j];
      swaps++;
      accesses += 2;
      push({
        comparing: [],
        swapping: [k],
        active: [],
        sorted: [],
        mergeRange: [l, r],
        line: 17,
        variables: { j, k, written: R[j] },
        explanation: `Copy remaining right element R[${j}]=${R[j]} to arr[${k}].`,
        whyLine: 'L is exhausted, so leftover sorted items in R are copied straight into place.',
        phase: 'write',
      });
      j++;
      k++;
    }

    push({
      comparing: [],
      swapping: [],
      active: [],
      sorted: Array.from({ length: r - l + 1 }, (_, idx) => l + idx),
      mergeRange: [l, r],
      line: 18,
      variables: { l, r, merged: `[${arr.slice(l, r + 1).join(',')}]` },
      explanation: `Merged range [${l}..${r}] is now sorted: [${arr.slice(l, r + 1).join(', ')}].`,
      whyLine: 'Merging two sorted halves always yields a single sorted segment.',
      phase: 'sorted',
    });
  }

  function sort(l: number, r: number) {
    if (l >= r) return;
    const mid = l + Math.floor((r - l) / 2);
    push({
      comparing: [],
      swapping: [],
      active: Array.from({ length: r - l + 1 }, (_, idx) => l + idx),
      sorted: [],
      mergeRange: [l, r],
      line: 3,
      variables: { l, mid, r },
      explanation: `Split range [${l}..${r}] at mid=${mid} into [${l}..${mid}] and [${mid + 1}..${r}].`,
      whyLine: 'Computing mid as l + (r - l) / 2 avoids integer overflow and splits the range evenly.',
      phase: 'init',
    });
    sort(l, mid);
    sort(mid + 1, r);
    merge(l, mid, r);
  }

  sort(0, n - 1);

  push({
    comparing: [],
    swapping: [],
    active: [],
    sorted: Array.from({ length: n }, (_, idx) => idx),
    line: 7,
    variables: { n, comparisons, writes: swaps },
    explanation: `Merge Sort complete! Final array: [${arr.join(', ')}].`,
    whyLine: 'The top-level merge finished combining both halves into the completely sorted array.',
    phase: 'complete',
  });

  return snapshots;
}
