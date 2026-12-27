import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const DEMO_FRAMES = [
  { arr: [38, 19, 64, 27, 52], compare: [0, 1], line: 3, note: 'Compare 38 and 19 → swap' },
  { arr: [19, 38, 64, 27, 52], compare: [1, 2], line: 3, note: 'Compare 38 and 64 → keep' },
  { arr: [19, 38, 64, 27, 52], compare: [2, 3], line: 4, note: 'Swap 64 and 27' },
  { arr: [19, 38, 27, 64, 52], compare: [3, 4], line: 4, note: 'Swap 64 and 52' },
  { arr: [19, 38, 27, 52, 64], compare: [], line: 6, note: '64 locked at index 4' },
];

const SNIPPET = [
  'for (int i = 0; i < n - 1; i++) {',
  '  for (int j = 0; j < n - i - 1; j++) {',
  '    if (arr[j] > arr[j + 1]) {',
  '      swap(arr, j, j + 1);',
  '    }',
  '  } // Pass complete',
  '}',
];

export const HeroVisualization: React.FC = () => {
  const [frameIdx, setFrameIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setFrameIdx((i) => (i + 1) % DEMO_FRAMES.length);
    }, 1500);
    return () => window.clearInterval(timer);
  }, []);

  const frame = DEMO_FRAMES[frameIdx];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: px * 10, y: py * -8 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative w-full h-full flex items-center justify-center"
      style={{ perspective: '1100px' }}
    >
      {/* Subtle radial backlight */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-3xl bg-gradient-to-tr from-violet-600/20 via-transparent to-cyan-400/20 blur-2xl pointer-events-none"
      />

      <motion.div
        animate={{ rotateY: tilt.x, rotateX: tilt.y }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        className="relative w-full rounded-2xl border border-[var(--border-strong)] bg-[#0B101D]/95 p-5 sm:p-6 shadow-2xl overflow-hidden"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800">
          <div className="text-xs font-mono text-slate-300">bubbleSort(int[] arr)</div>
          <div className="text-xs font-mono text-cyan-400 tabular-nums">
            Step {frameIdx + 1} / {DEMO_FRAMES.length}
          </div>
        </div>

        {/* Array bars */}
        <div className="h-36 flex items-end justify-between gap-2.5 sm:gap-3 px-1 pb-2">
          {frame.arr.map((val, idx) => {
            const isComparing = frame.compare.includes(idx);
            const isLocked = frameIdx === DEMO_FRAMES.length - 1 && idx === 4;
            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <span className="font-mono text-[11px] text-slate-300 tabular-nums">{val}</span>
                <motion.div
                  layout
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  style={{ height: `${Math.max(22, (val / 70) * 100)}%` }}
                  className={`w-full rounded-t-md transition-colors duration-200 ${
                    isLocked
                      ? 'bg-emerald-400'
                      : isComparing
                      ? 'bg-violet-500'
                      : 'bg-sky-500/75'
                  }`}
                />
                <span className="font-mono text-[10px] text-slate-500 tabular-nums">[{idx}]</span>
              </div>
            );
          })}
        </div>

        {/* Linked execution path */}
        <div className="my-4 py-3 border-y border-slate-800/80 flex items-center justify-between gap-2 overflow-x-auto">
          {['State', 'Compare', 'Swap', 'Trace'].map((label, i) => {
            const active =
              (i === 0 && frameIdx === 0) ||
              (i === 1 && frameIdx === 1) ||
              (i === 2 && (frameIdx === 2 || frameIdx === 3)) ||
              (i === 3 && frameIdx === 4);
            return (
              <React.Fragment key={label}>
                <div
                  className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors shrink-0 ${
                    active
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                      : 'bg-slate-900 text-slate-400 border border-slate-800'
                  }`}
                >
                  {label}
                </div>
                {i < 3 && (
                  <div className="h-px flex-1 min-w-[16px] bg-gradient-to-r from-violet-500/50 to-cyan-500/50" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Synchronized Java snippet */}
        <div className="font-mono text-[11.5px] leading-5 space-y-0.5 overflow-x-auto">
          {SNIPPET.map((line, i) => {
            const lineNo = i + 1;
            const active = lineNo === frame.line;
            return (
              <div
                key={lineNo}
                className={`flex gap-3 px-2 rounded transition-colors ${
                  active ? 'bg-violet-500/20 text-cyan-200' : 'text-slate-400'
                }`}
              >
                <span className="text-slate-600 select-none w-3 text-right tabular-nums">{lineNo}</span>
                <pre className="whitespace-pre">{line}</pre>
              </div>
            );
          })}
        </div>

        <p className="mt-3 pt-3 border-t border-slate-800/80 text-xs text-slate-300">
          {frame.note}
        </p>
      </motion.div>
    </div>
  );
};
