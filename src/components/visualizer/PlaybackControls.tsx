import React from 'react';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { PLAYBACK_SPEEDS } from '../../hooks/useExecution';

interface PlaybackControlsProps {
  currentStep: number;
  maxStep: number;
  isPlaying: boolean;
  speed: number;
  onTogglePlay: () => void;
  onStepBack: () => void;
  onStepForward: () => void;
  onRestart: () => void;
  onSpeedChange: (speed: number) => void;
  onJumpTo: (step: number) => void;
  explanation?: string;
}

export const PlaybackControls: React.FC<PlaybackControlsProps> = ({
  currentStep,
  maxStep,
  isPlaying,
  speed,
  onTogglePlay,
  onStepBack,
  onStepForward,
  onRestart,
  onSpeedChange,
  onJumpTo,
  explanation,
}) => {
  const pct = maxStep > 0 ? Math.round((currentStep / maxStep) * 100) : 100;

  return (
    <div className="surface-panel rounded-xl p-4 space-y-3">
      {explanation && (
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-[var(--border-subtle)]">
          <p className="text-sm text-[var(--text-primary)] leading-snug">{explanation}</p>
          <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums whitespace-nowrap shrink-0">
            Step {currentStep + 1} / {maxStep + 1}
          </span>
        </div>
      )}

      {/* Timeline scrubber */}
      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums w-9 shrink-0">
          {pct}%
        </span>
        <input
          type="range"
          min={0}
          max={Math.max(0, maxStep)}
          value={currentStep}
          onChange={(e) => onJumpTo(Number(e.target.value))}
          aria-label="Execution timeline"
          className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-slate-200 dark:bg-slate-800 accent-violet-500"
        />
      </div>

      {/* Buttons row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onRestart}
            title="Restart (R)"
            aria-label="Restart"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onStepBack}
            disabled={currentStep <= 0}
            title="Step backward (Left Arrow)"
            aria-label="Step backward"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <SkipBack className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onTogglePlay}
            title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
            className="inline-flex items-center gap-2 px-4 h-9 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : currentStep >= maxStep && maxStep > 0 ? 'Replay' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={onStepForward}
            disabled={currentStep >= maxStep}
            title="Step forward (Right Arrow)"
            aria-label="Step forward"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
          {PLAYBACK_SPEEDS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onSpeedChange(s)}
              className={`px-2.5 py-1 text-xs font-mono tabular-nums rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                speed === s
                  ? 'bg-violet-600 text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      <p className="text-[11px] text-[var(--text-muted)]">
        Shortcuts: Space play/pause · Arrow Left/Right step · R restart
      </p>
    </div>
  );
};
