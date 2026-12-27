import React, { useState } from 'react';
import { Check, Copy, Maximize2, Minimize2 } from 'lucide-react';

interface JavaCodePanelProps {
  title?: string;
  lines: string[];
  activeLine: number; // 1-indexed
  whyLine?: string;
  explanation?: string;
  className?: string;
}

const KEYWORDS = new Set([
  'void', 'int', 'boolean', 'if', 'else', 'for', 'while', 'return', 'break',
  'public', 'static', 'class', 'new', 'true', 'false', 'null', 'String', 'char', 'long', 'double',
]);

function renderJavaTokens(line: string): React.ReactNode {
  const commentIdx = line.indexOf('//');
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

  const parts = codePart.split(/(\b[A-Za-z_]\w*\b|"[^"]*"|\b\d+\b)/g);

  return (
    <>
      {parts.map((part, i) => {
        if (!part) return null;
        if (part.startsWith('"') && part.endsWith('"')) {
          return (
            <span key={i} className="text-emerald-300">
              {part}
            </span>
          );
        }
        if (KEYWORDS.has(part)) {
          return (
            <span key={i} className="text-violet-300 font-medium">
              {part}
            </span>
          );
        }
        if (/^\d+$/.test(part)) {
          return (
            <span key={i} className="text-amber-300">
              {part}
            </span>
          );
        }
        if (/^[a-z][A-Za-z0-9_]*$/.test(part) && parts[i + 1]?.startsWith('(')) {
          return (
            <span key={i} className="text-cyan-300">
              {part}
            </span>
          );
        }
        return (
          <span key={i} className="text-slate-200">
            {part}
          </span>
        );
      })}
      {commentPart && <span className="text-slate-500 italic">{commentPart}</span>}
    </>
  );
}

export const JavaCodePanel: React.FC<JavaCodePanelProps> = ({
  title = 'Java Source Trace',
  lines,
  activeLine,
  whyLine,
  explanation,
  className = '',
}) => {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const panelBody = (
    <div
      className={`rounded-xl border border-slate-800 bg-[#0B101D] text-slate-100 overflow-hidden flex flex-col ${
        expanded ? 'w-full max-w-3xl max-h-[85vh]' : className
      }`}
    >
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-slate-800/90 bg-[#0F1629]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs font-medium text-slate-300 truncate">{title}</span>
          <span className="text-xs text-slate-500">·</span>
          <span className="text-xs font-mono text-cyan-400 tabular-nums shrink-0">
            Line {activeLine}
          </span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-md text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-label={expanded ? 'Collapse code panel' : 'Expand code panel'}
            className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {expanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto overflow-y-auto py-3 font-mono text-[12.5px] leading-6 flex-1">
        {lines.map((line, idx) => {
          const lineNumber = idx + 1;
          const isActive = lineNumber === activeLine;
          return (
            <div
              key={lineNumber}
              className={`flex items-start px-4 transition-colors duration-150 ${
                isActive
                  ? 'bg-violet-500/18 shadow-[inset_2px_0_0_0_#22D3EE]'
                  : 'hover:bg-slate-800/35'
              }`}
            >
              <span
                className={`w-7 shrink-0 select-none text-right pr-3 tabular-nums ${
                  isActive ? 'text-cyan-300 font-semibold' : 'text-slate-600'
                }`}
              >
                {lineNumber}
              </span>
              <pre className="whitespace-pre flex-1">{renderJavaTokens(line) || ' '}</pre>
            </div>
          );
        })}
      </div>

      {(whyLine || explanation) && (
        <div className="px-4 py-3 border-t border-slate-800/90 bg-[#0F1629]/80 space-y-1">
          <p className="text-[11px] font-medium text-cyan-400">Why is this line executing?</p>
          <p className="text-xs leading-relaxed text-slate-300">{whyLine || explanation}</p>
        </div>
      )}
    </div>
  );

  if (expanded) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
        {panelBody}
      </div>
    );
  }

  return panelBody;
};
