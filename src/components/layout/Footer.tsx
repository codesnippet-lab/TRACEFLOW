import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../common/Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2 space-y-3">
          <Logo />
          <p className="text-sm text-[var(--text-secondary)] max-w-sm leading-relaxed">
            See the Logic. Follow the Flow. Master the Code. An interactive algorithm and data structure
            visualization environment built for clarity.
          </p>
        </div>
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-[var(--text-primary)]">Visual Labs</p>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            <li><Link to="/sorting" className="hover:text-[var(--text-primary)] transition-colors">Sorting Algorithms</Link></li>
            <li><Link to="/searching" className="hover:text-[var(--text-primary)] transition-colors">Searching Algorithms</Link></li>
            <li><Link to="/recursion" className="hover:text-[var(--text-primary)] transition-colors">Recursion Explorer</Link></li>
            <li><Link to="/data-structures" className="hover:text-[var(--text-primary)] transition-colors">Data Structures</Link></li>
          </ul>
        </div>
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-[var(--text-primary)]">Workspace</p>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            <li><Link to="/dashboard" className="hover:text-[var(--text-primary)] transition-colors">Dashboard</Link></li>
            <li><Link to="/playground" className="hover:text-[var(--text-primary)] transition-colors">Code Playground</Link></li>
            <li><Link to="/complexity" className="hover:text-[var(--text-primary)] transition-colors">Complexity Analyzer</Link></li>
            <li><Link to="/about" className="hover:text-[var(--text-primary)] transition-colors">About TRACEFLOW</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--border-subtle)] py-5 px-4 sm:px-6 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
        <span>© {new Date().getFullYear()} TRACEFLOW. Built for visual computer science learning.</span>
        <span>Deterministic client-side execution · Progress saved locally</span>
      </div>
    </footer>
  );
};
