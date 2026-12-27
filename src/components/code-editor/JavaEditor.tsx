import React, { useRef } from 'react';

interface JavaEditorProps {
  value: string;
  onChange: (value: string) => void;
  minHeight?: string;
}

export const JavaEditor: React.FC<JavaEditorProps> = ({ value, onChange, minHeight = '360px' }) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);

  const lineCount = value.split('\n').length;

  const handleScroll = () => {
    if (textareaRef.current && gutterRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = `${value.substring(0, start)}    ${value.substring(end)}`;
      onChange(next);
      window.requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    }
  };

  return (
    <div
      className="flex rounded-xl border border-slate-800 bg-[#0B101D] overflow-hidden font-mono text-[13px] leading-6"
      style={{ minHeight }}
    >
      <div
        ref={gutterRef}
        aria-hidden="true"
        className="w-12 shrink-0 py-4 pr-3 text-right select-none text-slate-600 bg-[#0F1629] border-r border-slate-800/80 overflow-hidden tabular-nums"
      >
        {Array.from({ length: lineCount }, (_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        spellCheck={false}
        aria-label="Java code editor"
        className="flex-1 w-full py-4 px-4 bg-transparent text-slate-100 caret-cyan-400 resize-none focus:outline-none whitespace-pre overflow-x-auto leading-6"
        style={{ minHeight }}
      />
    </div>
  );
};
