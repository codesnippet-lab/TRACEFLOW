import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, Copy, Info, RotateCcw } from 'lucide-react';
import { JAVA_EXAMPLES } from '../data/javaExamples';
import { JavaEditor } from '../components/code-editor/JavaEditor';

export const Playground: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const initialId = params.get('example') || JAVA_EXAMPLES[0].id;
  const [selectedId, setSelectedId] = useState(initialId);
  const example = JAVA_EXAMPLES.find((e) => e.id === selectedId) || JAVA_EXAMPLES[0];
  const [code, setCode] = useState(example.code);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const p = params.get('example');
    const found = JAVA_EXAMPLES.find((e) => e.id === p);
    if (found) {
      setSelectedId(found.id);
      setCode(found.code);
    }
  }, [params]);

  const handleSelect = (id: string) => {
    const found = JAVA_EXAMPLES.find((e) => e.id === id);
    if (!found) return;
    setSelectedId(id);
    setCode(found.code);
    setParams({ example: id });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-cyan-600 dark:text-cyan-400 font-medium">Java Code Playground</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mt-0.5">
            Study &amp; Edit Java Examples
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Inspect clean Java implementations, customize snippets for your notes, or open the matching step-by-step tracer.
          </p>
        </div>
        <Link
          to={example.visualizerRoute}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium whitespace-nowrap shrink-0"
        >
          Visualize Algorithm <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Scope notice — honest about execution */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 flex items-start gap-2.5 text-xs text-[var(--text-secondary)]">
        <Info className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
        <span>
          This playground is an editable Java study environment and does not compile or execute arbitrary Java code on a server. Use the Visualize Algorithm button to trace the real deterministic engine step by step.
        </span>
      </div>

      {/* Example Selector */}
      <div className="flex flex-wrap gap-2">
        {JAVA_EXAMPLES.map((ex) => (
          <button
            key={ex.id}
            type="button"
            onClick={() => handleSelect(ex.id)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
              ex.id === selectedId
                ? 'bg-violet-600 text-white border-violet-600'
                : 'bg-[var(--bg-panel)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {ex.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-8 space-y-3">
          <div className="flex items-center justify-between px-1">
            <p className="text-xs font-mono text-[var(--text-muted)]">
              {example.title} · {example.complexity}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCode(example.code)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs text-[var(--text-primary)] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy Code'}
              </button>
            </div>
          </div>
          <JavaEditor value={code} onChange={setCode} minHeight="400px" />
        </div>

        <div className="xl:col-span-4 space-y-4">
          <div className="surface-panel rounded-xl p-5 space-y-4">
            <div>
              <p className="text-xs text-[var(--text-muted)]">
                {example.category} · {example.difficulty}
              </p>
              <h2 className="font-display text-lg font-semibold mt-1">{example.title}</h2>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{example.explanation}</p>
            <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
              <p className="text-xs font-semibold text-[var(--text-primary)]">Key Concepts</p>
              <ul className="space-y-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                {example.highlights.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
