import React, { useState } from 'react';
import { useTheme } from '../hooks/useTheme';
import { useProgress } from '../hooks/useProgress';
import { PLAYBACK_SPEEDS } from '../hooks/useExecution';

const SHORTCUTS = [
  { key: 'Space', desc: 'Play or pause the active visualization' },
  { key: 'Arrow Right', desc: 'Step forward one execution snapshot' },
  { key: 'Arrow Left', desc: 'Step backward one execution snapshot' },
  { key: 'R', desc: 'Restart timeline to step 1' },
  { key: 'Ctrl / Cmd + K', desc: 'Open global search' },
  { key: 'Escape', desc: 'Close search modal or expanded code panel' },
];

export const PreferencesPage: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const { progress, setDefaultSpeed, resetAllProgress } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">Preferences</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Customize appearance, default playback speed, and local session storage.
        </p>
      </div>

      {/* Appearance */}
      <div className="surface-panel rounded-xl p-6 space-y-4">
        <div>
          <h2 className="font-display text-base font-semibold">Theme</h2>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Switch between the Midnight Lab dark interface and crisp Daylight mode.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {(['dark', 'light'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setTheme(mode)}
              className={`px-4 py-2 rounded-lg text-xs font-medium border capitalize cursor-pointer transition-colors ${
                theme === mode
                  ? 'bg-violet-600 text-white border-violet-600'
                  : 'bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {mode === 'dark' ? 'Midnight Dark' : 'Daylight Light'}
            </button>
          ))}
        </div>
      </div>

      {/* Default Speed */}
      <div className="surface-panel rounded-xl p-6 space-y-4">
        <div>
          <h2 className="font-display text-base font-semibold">Default Playback Speed</h2>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Applied automatically whenever you open a Sorting, Searching, or Recursion lab.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {PLAYBACK_SPEEDS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setDefaultSpeed(s)}
              className={`px-3.5 py-2 rounded-lg font-mono text-xs border cursor-pointer transition-colors ${
                progress.defaultSpeed === s
                  ? 'bg-cyan-600 text-white border-cyan-600'
                  : 'bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      {/* Keyboard Shortcuts */}
      <div id="shortcuts" className="surface-panel rounded-xl p-6 space-y-4">
        <h2 className="font-display text-base font-semibold">Keyboard Shortcuts</h2>
        <div className="divide-y divide-[var(--border-subtle)]">
          {SHORTCUTS.map((s) => (
            <div key={s.key} className="py-2.5 flex items-center justify-between gap-4 text-sm">
              <span className="text-[var(--text-secondary)]">{s.desc}</span>
              <kbd className="font-mono text-xs px-2.5 py-1 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-subtle)] whitespace-nowrap shrink-0">
                {s.key}
              </kbd>
            </div>
          ))}
        </div>
      </div>

      {/* Reset LocalStorage */}
      <div className="surface-panel rounded-xl p-6 space-y-4 border-rose-500/30">
        <div>
          <h2 className="font-display text-base font-semibold">Reset Local Learning Data</h2>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Clears explored modules, completed traces, recent searches, and session history stored in this browser.
          </p>
        </div>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="px-4 py-2 rounded-lg border border-rose-500/40 text-rose-500 text-xs font-medium hover:bg-rose-500/10 cursor-pointer"
          >
            Clear Saved Progress
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                resetAllProgress();
                setConfirmReset(false);
              }}
              className="px-4 py-2 rounded-lg bg-rose-600 text-white text-xs font-medium cursor-pointer"
            >
              Confirm Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-4 py-2 rounded-lg border border-[var(--border-subtle)] text-xs cursor-pointer"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
