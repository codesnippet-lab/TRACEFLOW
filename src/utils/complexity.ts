export interface ComplexityCurvePoint {
  n: number;
  'O(1)': number;
  'O(log n)': number;
  'O(n)': number;
  'O(n log n)': number;
  'O(n²)': number;
}

export function buildComplexityCurves(maxN = 32): ComplexityCurvePoint[] {
  const points: ComplexityCurvePoint[] = [];
  const step = maxN <= 16 ? 2 : 4;
  for (let n = 1; n <= maxN; n = n === 1 ? step : n + step) {
    points.push({
      n,
      'O(1)': 1,
      'O(log n)': Number(Math.log2(n).toFixed(2)),
      'O(n)': n,
      'O(n log n)': Number((n * Math.log2(n)).toFixed(2)),
      'O(n²)': n * n,
    });
  }
  if (points[points.length - 1]?.n !== maxN) {
    points.push({
      n: maxN,
      'O(1)': 1,
      'O(log n)': Number(Math.log2(maxN).toFixed(2)),
      'O(n)': maxN,
      'O(n log n)': Number((maxN * Math.log2(maxN)).toFixed(2)),
      'O(n²)': maxN * maxN,
    });
  }
  return points;
}

export const COMPLEXITY_DESCRIPTIONS: Record<
  string,
  { label: string; color: string; summary: string; example: string }
> = {
  'O(1)': {
    label: 'Constant',
    color: '#34D399',
    summary: 'Runtime stays the same regardless of how large the input grows.',
    example: 'Array index access, Stack push/pop, Queue enqueue/dequeue.',
  },
  'O(log n)': {
    label: 'Logarithmic',
    color: '#22D3EE',
    summary: 'Each step cuts the remaining problem size roughly in half.',
    example: 'Binary Search on a sorted array, balanced BST lookup.',
  },
  'O(n)': {
    label: 'Linear',
    color: '#3B82F6',
    summary: 'Work grows directly in proportion to the number of elements.',
    example: 'Linear Search, array traversal, Factorial & Sum recursion.',
  },
  'O(n log n)': {
    label: 'Linearithmic',
    color: '#8B5CF6',
    summary: 'Splits input recursively and merges results across linear passes.',
    example: 'Merge Sort, efficient divide-and-conquer sorting.',
  },
  'O(n²)': {
    label: 'Quadratic',
    color: '#FBBF24',
    summary: 'Nested passes compare pairs of elements, growing rapidly with input size.',
    example: 'Bubble Sort, Selection Sort, Insertion Sort worst case.',
  },
};
