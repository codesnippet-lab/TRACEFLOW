import React, { useMemo, useState } from 'react';
import { Bar, BarChart, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Shuffle } from 'lucide-react';
import type { SortOrder } from '../types/execution';
import { generateBubbleSortSteps } from '../algorithms/sorting/bubbleSort';
import { generateSelectionSortSteps } from '../algorithms/sorting/selectionSort';
import { generateInsertionSortSteps } from '../algorithms/sorting/insertionSort';
import { generateMergeSortSteps } from '../algorithms/sorting/mergeSort';
import { generateRandomArray, parseNumberArray } from '../utils/validation';

const DEFAULT_SAMPLE = [64, 25, 12, 22, 11, 90, 34, 7, 48, 19];

export const CompareAlgorithms: React.FC = () => {
  const [rawInput, setRawInput] = useState(DEFAULT_SAMPLE.join(', '));
  const [array, setArray] = useState<number[]>(DEFAULT_SAMPLE);
  const [order, setOrder] = useState<SortOrder>('asc');
  const [error, setError] = useState<string | null>(null);

  const results = useMemo(() => {
    const runs = [
      { id: 'bubble', name: 'Bubble Sort', steps: generateBubbleSortSteps(array, order) },
      { id: 'selection', name: 'Selection Sort', steps: generateSelectionSortSteps(array, order) },
      { id: 'insertion', name: 'Insertion Sort', steps: generateInsertionSortSteps(array, order) },
      { id: 'merge', name: 'Merge Sort', steps: generateMergeSortSteps(array, order) },
    ];
    return runs.map((r) => {
      const last = r.steps[r.steps.length - 1];
      return {
        name: r.name,
        comparisons: last.stats.comparisons,
        swaps: last.stats.swaps,
        accesses: last.stats.accesses,
        totalSteps: r.steps.length,
      };
    });
  }, [array, order]);

  const applyInput = () => {
    const parsed = parseNumberArray(rawInput, 2, 20);
    if (parsed.error) return setError(parsed.error);
    setError(null);
    setArray(parsed.values);
  };

  const presets = [
    { label: 'Random (10)', data: () => generateRandomArray(10, 5, 95) },
    { label: 'Already Sorted', data: () => [5, 12, 19, 26, 33, 41, 52, 64] },
    { label: 'Reverse Sorted', data: () => [88, 72, 61, 49, 37, 25, 14, 6] },
    { label: 'Duplicates', data: () => [14, 7, 14, 3, 7, 14, 3, 9] },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs text-cyan-600 dark:text-cyan-400 font-medium">Side-by-Side Execution Benchmark</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mt-0.5">
          Compare Sorting Algorithms
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Every figure below is computed from actual step-by-step runs on your exact input array.
        </p>
      </div>

      <div className="surface-panel rounded-xl p-4 space-y-3">
        <div className="flex flex-col lg:flex-row gap-3">
          <input
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && applyInput()}
            className="flex-1 h-9 px-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] font-mono text-xs"
            aria-label="Comparison array input"
          />
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={applyInput} className="px-4 h-9 rounded-lg bg-violet-600 text-white text-xs font-medium cursor-pointer">
              Run Comparison
            </button>
            <button
              type="button"
              onClick={() => setOrder((o) => (o === 'asc' ? 'desc' : 'asc'))}
              className="px-3 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-medium cursor-pointer"
            >
              Order: {order === 'asc' ? 'Asc' : 'Desc'}
            </button>
          </div>
        </div>
        {error && <p className="text-xs text-rose-500">{error}</p>}
        <div className="flex flex-wrap gap-2">
          {presets.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                const next = p.data();
                setArray(next);
                setRawInput(next.join(', '));
                setError(null);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              {p.label === 'Random (10)' && <Shuffle className="w-3 h-3" />}
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Recharts Comparison */}
      <div className="surface-panel rounded-xl p-6">
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={results} margin={{ top: 10, right: 16, left: -12, bottom: 4 }}>
              <XAxis dataKey="name" tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F172A',
                  border: '1px solid rgba(148,163,184,0.2)',
                  borderRadius: 8,
                  color: '#F8FAFC',
                  fontSize: 12,
                }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="comparisons" fill="#FBBF24" radius={[4, 4, 0, 0]} name="Comparisons" />
              <Bar dataKey="swaps" fill="#8B5CF6" radius={[4, 4, 0, 0]} name="Swaps / Writes" />
              <Bar dataKey="totalSteps" fill="#22D3EE" radius={[4, 4, 0, 0]} name="Recorded Steps" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Exact Table */}
      <div className="surface-panel rounded-xl overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="border-b border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
            <tr>
              <th className="py-3 px-5 font-medium">Algorithm</th>
              <th className="py-3 px-5 font-medium text-right">Comparisons</th>
              <th className="py-3 px-5 font-medium text-right">Swaps / Writes</th>
              <th className="py-3 px-5 font-medium text-right">Array Accesses</th>
              <th className="py-3 px-5 font-medium text-right">Total Steps</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)] font-mono text-xs tabular-nums">
            {results.map((r) => (
              <tr key={r.name} className="hover:bg-[var(--bg-secondary)] transition-colors">
                <td className="py-3.5 px-5 font-sans font-medium text-sm">{r.name}</td>
                <td className="py-3.5 px-5 text-right text-amber-500">{r.comparisons}</td>
                <td className="py-3.5 px-5 text-right text-violet-500">{r.swaps}</td>
                <td className="py-3.5 px-5 text-right text-cyan-500">{r.accesses}</td>
                <td className="py-3.5 px-5 text-right">{r.totalSteps}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
