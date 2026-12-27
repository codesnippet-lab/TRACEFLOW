import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { CallTreeNode, RecursionAlgorithmId } from '../types/execution';
import { FACTORIAL_JAVA, generateFactorialSteps } from '../algorithms/recursion/factorial';
import { FIBONACCI_JAVA, generateFibonacciSteps } from '../algorithms/recursion/fibonacci';
import { SUM_NATURAL_JAVA, generateSumNaturalSteps } from '../algorithms/recursion/sumNatural';
import { getMetadataById } from '../data/algorithmMetadata';
import { useExecution } from '../hooks/useExecution';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { useProgress } from '../hooks/useProgress';
import { JavaCodePanel } from '../components/visualizer/JavaCodePanel';
import { PlaybackControls } from '../components/visualizer/PlaybackControls';
import { VariableInspector } from '../components/visualizer/VariableInspector';

const ALGOS: { id: RecursionAlgorithmId; label: string; min: number; max: number; defaultN: number }[] = [
  { id: 'factorial', label: 'Factorial', min: 0, max: 7, defaultN: 4 },
  { id: 'fibonacci', label: 'Fibonacci', min: 0, max: 5, defaultN: 4 },
  { id: 'sumNatural', label: 'Sum Natural', min: 0, max: 7, defaultN: 4 },
];

const JAVA_MAP: Record<RecursionAlgorithmId, string[]> = {
  factorial: FACTORIAL_JAVA,
  fibonacci: FIBONACCI_JAVA,
  sumNatural: SUM_NATURAL_JAVA,
};

function layoutCallTree(nodes: CallTreeNode[]) {
  if (nodes.length === 0) return { positioned: [], width: 640, height: 260 };

  const childrenMap = new Map<string | null, CallTreeNode[]>();
  nodes.forEach((n) => {
    const arr = childrenMap.get(n.parentId) || [];
    arr.push(n);
    childrenMap.set(n.parentId, arr);
  });

  const positions = new Map<string, { x: number; y: number }>();
  let leafX = 0;

  const isLinear = Math.max(0, ...Array.from(childrenMap.values()).map((c) => c.length)) <= 1;

  if (isLinear) {
    nodes.forEach((n) => {
      positions.set(n.id, { x: 180 + n.depth * 32, y: 36 + n.depth * 58 });
    });
    const maxD = Math.max(...nodes.map((n) => n.depth));
    return {
      positioned: nodes.map((n) => ({
        ...n,
        ...positions.get(n.id)!,
        parentPos: n.parentId ? positions.get(n.parentId) || null : null,
      })),
      width: 480,
      height: Math.max(220, (maxD + 1) * 60 + 30),
    };
  }

  const place = (id: string, depth: number): number => {
    const kids = childrenMap.get(id) || [];
    const y = 36 + depth * 64;
    if (kids.length === 0) {
      const x = 60 + leafX * 92;
      leafX++;
      positions.set(id, { x, y });
      return x;
    }
    const xs = kids.map((k) => place(k.id, depth + 1));
    const midX = (xs[0] + xs[xs.length - 1]) / 2;
    positions.set(id, { x: midX, y });
    return midX;
  };

  const root = nodes.find((n) => n.parentId === null);
  if (root) place(root.id, 0);

  const allPos = Array.from(positions.values());
  const maxX = Math.max(420, ...allPos.map((p) => p.x + 70));
  const maxY = Math.max(260, ...allPos.map((p) => p.y + 44));

  return {
    positioned: nodes.map((n) => ({
      ...n,
      ...(positions.get(n.id) || { x: 100, y: 40 }),
      parentPos: n.parentId ? positions.get(n.parentId) || null : null,
    })),
    width: maxX,
    height: maxY,
  };
}

export const RecursionLab: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const rawParam = params.get('algo') as RecursionAlgorithmId;
  const validParam: RecursionAlgorithmId = ['factorial', 'fibonacci', 'sumNatural'].includes(rawParam)
    ? rawParam
    : 'factorial';

  const [algo, setAlgo] = useState<RecursionAlgorithmId>(validParam);
  const [nVal, setNVal] = useState<number>(4);

  const { progress, recordExploration, recordCompletion } = useProgress();

  useEffect(() => {
    const p = params.get('algo') as RecursionAlgorithmId;
    if (p && ['factorial', 'fibonacci', 'sumNatural'].includes(p)) {
      setAlgo(p);
    }
  }, [params]);

  const config = ALGOS.find((a) => a.id === algo)!;
  const clampedN = Math.max(config.min, Math.min(config.max, nVal));
  const meta = getMetadataById(algo)!;

  const snapshots = useMemo(() => {
    switch (algo) {
      case 'factorial':
        return generateFactorialSteps(clampedN);
      case 'fibonacci':
        return generateFibonacciSteps(clampedN);
      case 'sumNatural':
        return generateSumNaturalSteps(clampedN);
    }
  }, [algo, clampedN]);

  const handleComplete = useCallback(() => {
    recordCompletion(algo);
  }, [algo, recordCompletion]);

  const exec = useExecution({
    totalSteps: snapshots.length,
    initialSpeed: progress.defaultSpeed,
    onComplete: handleComplete,
  });

  useEffect(() => {
    recordExploration(algo, meta.name, 'recursion', `/recursion?algo=${algo}`, `n = ${clampedN}`);
  }, [algo, clampedN, meta.name, recordExploration]);

  useKeyboardShortcuts({
    onTogglePlay: exec.togglePlay,
    onNext: exec.stepForward,
    onPrev: exec.stepBackward,
    onRestart: exec.restart,
  });

  const snap = snapshots[Math.min(exec.currentStep, snapshots.length - 1)];
  const treeLayout = useMemo(() => layoutCallTree(snap.treeNodes), [snap.treeNodes]);

  const phases: ('CALL' | 'BASE CASE' | 'RETURN' | 'COMPLETE')[] = [
    'CALL',
    'BASE CASE',
    'RETURN',
    'COMPLETE',
  ];

  const handleSelectAlgo = (id: RecursionAlgorithmId) => {
    setAlgo(id);
    setParams({ algo: id });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-cyan-600 dark:text-cyan-400 font-medium">Recursion Explorer</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mt-0.5">{meta.name}</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-2xl">{meta.description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] shrink-0">
          {ALGOS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelectAlgo(opt.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                algo === opt.id
                  ? 'bg-violet-600 text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input N & Lifecycle timeline */}
      <div className="surface-panel rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <label htmlFor="rec-n" className="text-xs font-medium text-[var(--text-secondary)] whitespace-nowrap">
            Input <span className="font-mono text-[var(--text-primary)] font-semibold">n = {clampedN}</span>
          </label>
          <input
            id="rec-n"
            type="range"
            min={config.min}
            max={config.max}
            value={clampedN}
            onChange={(e) => setNVal(Number(e.target.value))}
            className="w-36 accent-violet-500 cursor-pointer"
          />
          <span className="text-[11px] text-[var(--text-muted)]">
            Range {config.min}–{config.max}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
          {phases.map((p, idx) => (
            <React.Fragment key={p}>
              <span
                className={`px-2.5 py-1 rounded-md border transition-colors ${
                  snap.phase === p
                    ? p === 'BASE CASE'
                      ? 'bg-amber-500/20 border-amber-400 text-amber-600 dark:text-amber-300 font-semibold'
                      : p === 'RETURN' || p === 'COMPLETE'
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-600 dark:text-emerald-300 font-semibold'
                      : 'bg-cyan-500/20 border-cyan-400 text-cyan-700 dark:text-cyan-200 font-semibold'
                    : 'bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-muted)]'
                }`}
              >
                {p}
              </span>
              {idx < phases.length - 1 && <span className="text-[var(--text-muted)]">→</span>}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Synchronized Split: Left Call Tree + Call Stack | Right Java Code */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-7 space-y-4">
          {/* Recursive Call Tree SVG */}
          <div className="surface-panel rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-sm font-semibold">Recursive Call Tree</h2>
              <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                Calls: {snap.totalCalls} · Max depth: {snap.maxDepth + 1}
              </span>
            </div>

            <div className="overflow-x-auto rounded-lg bg-[var(--bg-secondary)]/55 border border-[var(--border-subtle)] p-2">
              <svg
                viewBox={`0 0 ${treeLayout.width} ${treeLayout.height}`}
                className="w-full min-w-[360px]"
                style={{ maxHeight: '340px' }}
              >
                {treeLayout.positioned.map((node) =>
                  node.parentPos ? (
                    <line
                      key={`edge-${node.id}`}
                      x1={node.parentPos.x}
                      y1={node.parentPos.y + 16}
                      x2={node.x}
                      y2={node.y - 16}
                      stroke="rgba(148,163,184,0.45)"
                      strokeWidth="1.5"
                    />
                  ) : null
                )}
                {treeLayout.positioned.map((node) => {
                  const isActive = node.id === snap.activeNodeId;
                  const fill =
                    node.status === 'base'
                      ? '#FBBF24'
                      : node.status === 'returned'
                      ? '#34D399'
                      : isActive
                      ? '#22D3EE'
                      : '#8B5CF6';
                  return (
                    <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                      <rect
                        x={-44}
                        y={-17}
                        width={88}
                        height={34}
                        rx={8}
                        fill="#0F172A"
                        stroke={fill}
                        strokeWidth={isActive ? 2.5 : 1.5}
                      />
                      <text
                        textAnchor="middle"
                        y={node.returnValue !== null ? -1 : 4}
                        fill="#F8FAFC"
                        fontSize="10.5"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {node.label}
                      </text>
                      {node.returnValue !== null && (
                        <text
                          textAnchor="middle"
                          y={11}
                          fill="#34D399"
                          fontSize="9.5"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          → {node.returnValue}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Animated Vertical Call Stack */}
          <div className="surface-panel rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold">Live Call Stack (TOP on top)</h2>
              <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                Depth: {snap.callStack.length}
              </span>
            </div>

            {snap.callStack.length === 0 ? (
              <div className="py-6 text-center text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                Stack empty · Final Result = <span className="font-mono">{snap.finalResult}</span>
              </div>
            ) : (
              <div className="flex flex-col-reverse gap-2">
                {snap.callStack.map((frame, i) => {
                  const isTop = i === snap.callStack.length - 1;
                  return (
                    <motion.div
                      key={frame.id}
                      layout
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.18 }}
                      style={{ marginLeft: `${Math.min(frame.depth * 14, 70)}px` }}
                      className={`rounded-lg border px-4 py-2.5 flex items-center justify-between gap-3 ${
                        frame.status === 'base'
                          ? 'bg-amber-500/12 border-amber-400/60'
                          : frame.status === 'returned'
                          ? 'bg-emerald-500/12 border-emerald-400/60'
                          : isTop
                          ? 'bg-cyan-500/12 border-cyan-400/70'
                          : 'bg-[var(--bg-secondary)] border-[var(--border-subtle)]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                          {frame.label}
                          {isTop && <span className="ml-2 text-[10px] text-cyan-500 font-normal">TOP</span>}
                        </p>
                        <p className="text-[11px] text-[var(--text-muted)]">
                          Depth {frame.depth} · param n = {frame.param}
                          {frame.note ? ` · ${frame.note}` : ''}
                        </p>
                      </div>
                      <span className="font-mono text-xs shrink-0 text-[var(--text-secondary)]">
                        {frame.returnValue !== null ? `returns ${frame.returnValue}` : frame.status}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>

          <PlaybackControls
            currentStep={exec.currentStep}
            maxStep={exec.maxStep}
            isPlaying={exec.isPlaying}
            speed={exec.speed}
            onTogglePlay={exec.togglePlay}
            onStepBack={exec.stepBackward}
            onStepForward={exec.stepForward}
            onRestart={exec.restart}
            onSpeedChange={exec.setSpeed}
            onJumpTo={exec.jumpTo}
            explanation={snap.explanation}
          />
        </div>

        <div className="xl:col-span-5 space-y-4">
          <JavaCodePanel
            title={`${meta.name} (Java)`}
            lines={JAVA_MAP[algo]}
            activeLine={snap.line}
            whyLine={snap.whyLine}
          />
          <VariableInspector variables={snap.variables} />
        </div>
      </div>
    </div>
  );
};
