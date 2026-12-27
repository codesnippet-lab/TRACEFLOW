import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Logo } from '../components/common/Logo';

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-8 max-w-3xl">
      <div className="space-y-3">
        <Logo />
        <h1 className="font-display text-3xl font-bold tracking-tight">
          See the Logic. Follow the Flow. Master the Code.
        </h1>
        <p className="text-[var(--text-secondary)] leading-relaxed">
          TRACEFLOW is an interactive algorithm and data structure visualization lab designed to turn
          abstract programming concepts into deterministic, inspectable visual traces.
        </p>
      </div>

      <div className="surface-panel rounded-xl p-6 space-y-4">
        <h2 className="font-display text-lg font-semibold">Core Design Principles</h2>
        <div className="space-y-3 text-sm text-[var(--text-secondary)] leading-relaxed">
          <p>
            <strong className="text-[var(--text-primary)]">Deterministic snapshots, not canned animations.</strong>{' '}
            Every sorting pass, binary search interval update, recursive call frame, and data structure mutation is computed directly from your input and stored so you can step backward and forward seamlessly.
          </p>
          <p>
            <strong className="text-[var(--text-primary)]">Java-first clarity.</strong>{' '}
            Each visualization highlights the exact corresponding line in readable Java code alongside a plain-language explanation of why that line runs.
          </p>
          <p>
            <strong className="text-[var(--text-primary)]">Honest scope.</strong>{' '}
            The Code Playground provides an editable Java study workspace and does not execute arbitrary code on a server. All learning progress is saved strictly in your browser&apos;s LocalStorage.
          </p>
        </div>
      </div>

      <div className="surface-panel rounded-xl p-6 space-y-3">
        <h2 className="font-display text-lg font-semibold">Implemented Modules</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[var(--text-secondary)]">
          <li>• Sorting: Bubble, Selection, Insertion, Merge</li>
          <li>• Searching: Linear &amp; Binary Search</li>
          <li>• Recursion: Factorial, Fibonacci, Sum</li>
          <li>• Data Structures: Arrays, Linked List, Stack, Queue, BST</li>
          <li>• Interactive Complexity Analyzer (Recharts)</li>
          <li>• Side-by-Side Sorting Comparison Tool</li>
          <li>• Curated Java Code Playground</li>
          <li>• Daily Challenges &amp; Local Progress Tracker</li>
        </ul>
      </div>

      <Link
        to="/dashboard"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-colors"
      >
        Open Visual Lab <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
};
