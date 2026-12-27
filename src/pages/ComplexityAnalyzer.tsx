import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ALGORITHM_METADATA } from '../data/algorithmMetadata';
import { COMPLEXITY_DESCRIPTIONS, buildComplexityCurves } from '../utils/complexity';

const CURVE_KEYS = ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'] as const;

export const ComplexityAnalyzer: React.FC = () => {
  const [params] = useSearchParams();
  const highlightParam = params.get('highlight');
  const [maxN, setMaxN] = useState(24);
  const [selectedIds, setSelectedIds] = useState<string[]>(['bubble', 'merge', 'binary']);
  const [activeCurves, setActiveCurves] = useState<string[]>(
    highlightParam && CURVE_KEYS.includes(highlightParam as (typeof CURVE_KEYS)[number])
      ? [highlightParam, 'O(n)', 'O(n log n)']
      : [...CURVE_KEYS]
  );

  const curveData = useMemo(() => buildComplexityCurves(maxN), [maxN]);
  const comparableAlgos = ALGORITHM_METADATA.filter((m) => m.category !== 'data-structure');

  const toggleAlgo = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.length > 2
          ? prev.filter((x) => x !== id)
          : prev
        : [...prev, id]
    );
  };

  const toggleCurve = (key: string) => {
    setActiveCurves((prev) =>
      prev.includes(key)
        ? prev.length > 1
          ? prev.filter((k) => k !== key)
          : prev
        : [...prev, key]
    );
  };

  const selectedAlgos = comparableAlgos.filter((a) => selectedIds.includes(a.id));

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs text-cyan-600 dark:text-cyan-400 font-medium">Algorithm Complexity Analyzer</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mt-0.5">
          Big-O Growth &amp; Comparison
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-2xl">
          Inspect how theoretical operation counts scale as input size n grows, and compare two or more algorithms side by side.
        </p>
      </div>

      {/* Growth Curve Chart */}
      <div className="surface-panel rounded-xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CURVE_KEYS.map((key) => {
              const info = COMPLEXITY_DESCRIPTIONS[key];
              const active = activeCurves.includes(key);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleCurve(key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--bg-secondary)] border-[var(--border-strong)] text-[var(--text-primary)] font-semibold'
                      : 'border-[var(--border-subtle)] text-[var(--text-muted)] opacity-55'
                  }`}
                >
                  <span
                    className="inline-block w-2 h-2 rounded-full mr-1.5"
                    style={{ backgroundColor: info.color }}
                  />
                  {key}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <label htmlFor="max-n" className="text-xs text-[var(--text-secondary)] whitespace-nowrap">
              Input size n = <span className="font-mono text-[var(--text-primary)] font-semibold">{maxN}</span>
            </label>
            <input
              id="max-n"
              type="range"
              min={8}
              max={48}
              step={4}
              value={maxN}
              onChange={(e) => setMaxN(Number(e.target.value))}
              className="w-32 accent-violet-500 cursor-pointer"
            />
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={curveData} margin={{ top: 10, right: 20, left: -6, bottom: 5 }}>
              <XAxis dataKey="n" tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} />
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
              {activeCurves.map((key) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={COMPLEXITY_DESCRIPTIONS[key].color}
                  strokeWidth={2.2}
                  dot={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Algorithm Comparison Selector + Table */}
      <div className="space-y-4">
        <div className="space-y-2">
          <h2 className="font-display text-base font-semibold">Select Algorithms to Compare (at least 2)</h2>
          <div className="flex flex-wrap gap-2">
            {comparableAlgos.map((algo) => {
              const selected = selectedIds.includes(algo.id);
              return (
                <button
                  key={algo.id}
                  type="button"
                  onClick={() => toggleAlgo(algo.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-violet-600 text-white border-violet-600'
                      : 'bg-[var(--bg-panel)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {algo.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="surface-panel rounded-xl overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
              <tr>
                <th className="py-3 px-5 font-medium">Algorithm</th>
                <th className="py-3 px-5 font-medium">Best</th>
                <th className="py-3 px-5 font-medium">Average</th>
                <th className="py-3 px-5 font-medium">Worst</th>
                <th className="py-3 px-5 font-medium">Space</th>
                <th className="py-3 px-5 font-medium">Key Insight</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {selectedAlgos.map((a) => (
                <tr key={a.id} className="hover:bg-[var(--bg-secondary)] transition-colors">
                  <td className="py-3.5 px-5 font-medium whitespace-nowrap">{a.name}</td>
                  <td className="py-3.5 px-5 font-mono text-xs text-emerald-500 whitespace-nowrap">{a.timeBest}</td>
                  <td className="py-3.5 px-5 font-mono text-xs text-amber-500 whitespace-nowrap">{a.timeAverage}</td>
                  <td className="py-3.5 px-5 font-mono text-xs text-rose-500 whitespace-nowrap">{a.timeWorst}</td>
                  <td className="py-3.5 px-5 font-mono text-xs text-cyan-500 whitespace-nowrap">{a.space}</td>
                  <td className="py-3.5 px-5 text-xs text-[var(--text-secondary)] min-w-[240px]">{a.keyTakeaway}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Educational Big-O Reference */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CURVE_KEYS.map((key) => {
          const info = COMPLEXITY_DESCRIPTIONS[key];
          return (
            <div key={key} className="surface-panel rounded-xl p-5 space-y-2">
              <p className="font-mono text-sm font-bold" style={{ color: info.color }}>
                {key} · {info.label}
              </p>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{info.summary}</p>
              <p className="text-[11px] text-[var(--text-muted)]">{info.example}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
