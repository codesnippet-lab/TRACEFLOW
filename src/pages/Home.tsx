import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, ChevronLeft, ChevronRight, Code2, Eye, GitBranch, Layers, Search, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { LandingNavbar } from '../components/layout/LandingNavbar';
import { Footer } from '../components/layout/Footer';
import { HeroVisualization } from '../components/landing/HeroVisualization';
import { ALGORITHM_METADATA } from '../data/algorithmMetadata';
import { generateBinarySearchSteps } from '../algorithms/searching/binarySearch';

interface HomeProps {
  onOpenSearch: () => void;
}

const DEMO_ARRAY = [6, 14, 21, 29, 37, 45, 58, 63, 79];
const DEMO_TARGET = 45;

export const Home: React.FC<HomeProps> = ({ onOpenSearch }) => {
  const demoSteps = useMemo(() => generateBinarySearchSteps(DEMO_ARRAY, DEMO_TARGET), []);
  const [demoIdx, setDemoIdx] = useState(0);
  const demoSnap = demoSteps[demoIdx];

  const featuredAlgos = ALGORITHM_METADATA.filter((m) =>
    ['bubble', 'merge', 'binary', 'fibonacci'].includes(m.id)
  );
  const dataStructures = ALGORITHM_METADATA.filter((m) => m.category === 'data-structure');

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <LandingNavbar onOpenSearch={onOpenSearch} />

      {/* 1. Hero Section */}
      <section className="relative pt-24 pb-16 lg:pt-28 lg:pb-20 overflow-hidden bg-lab-grid">
        <div
          aria-hidden="true"
          className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-violet-600/12 blur-[120px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute top-20 right-0 w-[440px] h-[440px] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-xs font-medium tracking-wide text-cyan-600 dark:text-cyan-400">
                TRACEFLOW · Interactive Algorithm Laboratory
              </p>

              <h1 className="font-display font-bold tracking-tight text-balance leading-[1.08] text-[clamp(2.25rem,4.5vw,3.75rem)]">
                Code is not magic.
                <br />
                <span className="bg-gradient-to-r from-violet-500 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                  Watch it think.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed">
                Turn invisible programming logic into interactive visual experiences. Explore algorithms,
                understand data structures, and discover what happens behind every line of Java code.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <span>Launch Visual Lab</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/sorting"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-panel)] hover:bg-[var(--bg-secondary)] text-[var(--text-primary)] text-sm font-medium transition-colors whitespace-nowrap"
                >
                  Explore Algorithms
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <HeroVisualization />
            </motion.div>
          </div>

          {/* Stats strip */}
          <div className="mt-14 pt-8 border-t border-[var(--border-subtle)] grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-[var(--text-primary)]">14</p>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">Interactive Visualizations</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-[var(--text-primary)]">5</p>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">Core Learning Modules</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">Step-by-Step</p>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">Forward &amp; Reverse Tracing</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">Java-First</p>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">Synchronized Line Highlight</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Explore the Visual Lab */}
      <section id="explore" className="py-20 border-t border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Explore the Visual Lab
            </h2>
            <p className="text-[var(--text-secondary)]">
              Every module runs a deterministic execution engine that generates inspectable snapshots for custom inputs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: 'Sorting Lab',
                desc: 'Compare Bubble, Selection, Insertion, and Merge Sort with animated bars, swaps, and live counts.',
                to: '/sorting',
                icon: BarChart3,
              },
              {
                title: 'Searching Lab',
                desc: 'Trace Linear and Binary Search with moving left, right, and mid pointers and eliminated regions.',
                to: '/searching',
                icon: Search,
              },
              {
                title: 'Recursion Explorer',
                desc: 'Watch call stacks grow and unwind alongside live recursive call trees for Factorial, Fibonacci, and Sum.',
                to: '/recursion',
                icon: GitBranch,
              },
              {
                title: 'Data Structures',
                desc: 'Manipulate real Arrays, Linked Lists, Stacks, Linear & Circular Queues, and Binary Search Trees.',
                to: '/data-structures',
                icon: Layers,
              },
              {
                title: 'Code Playground',
                desc: 'Browse, edit, and study foundational Java programs paired with explanations and complexity notes.',
                to: '/playground',
                icon: Code2,
              },
              {
                title: 'Complexity Analyzer',
                desc: 'Compare Big-O growth curves and actual comparison counts from real algorithm executions.',
                to: '/complexity',
                icon: TrendingUp,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  to={item.to}
                  className="group surface-panel rounded-xl p-6 hover:border-violet-500/45 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <Icon className="w-5 h-5 text-cyan-500" />
                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-600 dark:text-violet-400 group-hover:translate-x-0.5 transition-transform">
                    Open module <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. How TRACEFLOW Works */}
      <section className="py-20 bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              How TRACEFLOW works
            </h2>
            <p className="text-[var(--text-secondary)]">
              No fake loops or canned animations. Every frame reflects an actual recorded algorithm snapshot.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01. Choose & configure',
                body: 'Pick an algorithm or data structure, enter your own array, target, or value, or randomize an edge case like duplicates or negative integers.',
              },
              {
                num: '02. Generate real trace',
                body: 'The execution engine runs deterministically and records variable states, comparisons, swaps, pointers, and the exact matching Java line.',
              },
              {
                num: '03. Scrub time both ways',
                body: 'Play at 0.5x to 3x speed, pause with Space, or step backward and forward with arrow keys to inspect every decision.',
              },
            ].map((step) => (
              <div key={step.num} className="pt-5 border-t border-[var(--border-strong)] space-y-2.5">
                <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">{step.num}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Algorithms */}
      <section className="py-20 border-t border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Featured algorithms
              </h2>
              <p className="text-[var(--text-secondary)]">
                Jump directly into our most-explored interactive tracers.
              </p>
            </div>
            <Link
              to="/compare"
              className="text-sm font-medium text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap"
            >
              Compare side by side →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredAlgos.map((algo) => (
              <Link
                key={algo.id}
                to={algo.route}
                className="surface-panel rounded-xl p-5 hover:border-cyan-500/45 transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <p className="text-xs text-[var(--text-muted)] capitalize">
                    {algo.category} · <span className="font-mono text-cyan-600 dark:text-cyan-400">{algo.timeAverage}</span>
                  </p>
                  <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {algo.name}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {algo.shortDesc}
                  </p>
                </div>
                <span className="text-xs font-medium text-[var(--text-primary)]">Launch tracer →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Data Structure Explorer */}
      <section className="py-20 bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Data Structure Explorer
            </h2>
            <p className="text-[var(--text-secondary)]">
              Perform live inserts, deletes, searches, pushes, pops, and traversals on genuine in-memory structures.
            </p>
          </div>
          <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {dataStructures.map((ds) => (
              <Link
                key={ds.id}
                to={ds.route}
                className="py-4 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[var(--bg-panel)] transition-colors rounded-lg"
              >
                <div className="space-y-0.5">
                  <p className="font-display font-semibold text-[var(--text-primary)]">{ds.name}</p>
                  <p className="text-sm text-[var(--text-secondary)]">{ds.shortDesc}</p>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono text-[var(--text-muted)] shrink-0">
                  <span>{ds.timeAverage} avg</span>
                  <ArrowRight className="w-4 h-4 text-violet-500" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Visual Learning Matters + 7. Interactive Demo Preview */}
      <section className="py-20 border-t border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <Eye className="w-5 h-5 text-violet-500" />
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance">
              Why visual execution clicks faster than memorizing pseudocode
            </h2>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              Reading a while-loop hides how pointers cross, why a stack unwinds in reverse, or how
              halving a search space skips millions of checks. Seeing each state change side by side with
              Java code builds durable mental models.
            </p>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)] pt-1">
              <li>• Spot off-by-one boundaries immediately as pointers update.</li>
              <li>• Build intuition for why O(log n) outpaces O(n) as input grows.</li>
              <li>• Understand recursive stack frames before debugging StackOverflowError.</li>
            </ul>
          </div>

          <div className="lg:col-span-7 surface-panel rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs text-cyan-600 dark:text-cyan-400 font-medium">Interactive preview</p>
                <h3 className="font-display text-lg font-semibold">
                  Binary Search for target <span className="font-mono">{DEMO_TARGET}</span>
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDemoIdx((i) => Math.max(0, i - 1))}
                  disabled={demoIdx === 0}
                  aria-label="Previous preview step"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums min-w-[52px] text-center">
                  {demoIdx + 1} / {demoSteps.length}
                </span>
                <button
                  type="button"
                  onClick={() => setDemoIdx((i) => Math.min(demoSteps.length - 1, i + 1))}
                  disabled={demoIdx >= demoSteps.length - 1}
                  aria-label="Next preview step"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-violet-600 text-white disabled:opacity-40 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-9 gap-1.5 sm:gap-2">
              {demoSnap.array.map((val, idx) => {
                const isFound = demoSnap.foundIndex === idx;
                const isMid = demoSnap.mid === idx;
                const isElim = demoSnap.eliminated.includes(idx);
                return (
                  <div
                    key={idx}
                    className={`rounded-lg border py-3 text-center transition-all duration-200 ${
                      isFound
                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-600 dark:text-emerald-300'
                        : isMid
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-700 dark:text-cyan-200'
                        : isElim
                        ? 'bg-[var(--bg-secondary)] border-[var(--border-subtle)] opacity-35'
                        : 'bg-[var(--bg-secondary)] border-[var(--border-strong)]'
                    }`}
                  >
                    <p className="font-mono text-sm font-semibold tabular-nums">{val}</p>
                    <p className="font-mono text-[10px] text-[var(--text-muted)] mt-0.5">{idx}</p>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <p className="text-[var(--text-primary)]">{demoSnap.explanation}</p>
              <Link to="/searching?algo=binary" className="text-violet-600 dark:text-violet-400 font-medium whitespace-nowrap hover:underline">
                Try custom input →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA */}
      <section className="py-20 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            Ready to trace every step?
          </h2>
          <p className="text-[var(--text-secondary)]">
            Launch your personal Visual Lab and explore sorting, searching, recursion, and data structures at your own pace.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-colors"
            >
              Open Visual Lab <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/playground"
              className="inline-flex items-center px-6 py-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-panel)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] transition-colors"
            >
              Browse Java Playground
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
