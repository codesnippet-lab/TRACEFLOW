import React from 'react';

interface VariableInspectorProps {
  variables: Record<string, string | number | boolean | null>;
  title?: string;
}

export const VariableInspector: React.FC<VariableInspectorProps> = ({
  variables,
  title = 'Variable Inspector',
}) => {
  const entries = Object.entries(variables);

  return (
    <div className="surface-panel rounded-xl p-4">
      <h3 className="text-xs font-medium text-[var(--text-secondary)] mb-3">{title}</h3>
      {entries.length === 0 ? (
        <p className="text-xs text-[var(--text-muted)]">No active variables at this step.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {entries.map(([key, value]) => (
            <div
              key={key}
              className="px-3 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] min-w-0"
            >
              <p className="font-mono text-[11px] text-[var(--text-muted)] truncate">{key}</p>
              <p className="font-mono text-sm font-medium text-cyan-600 dark:text-cyan-300 tabular-nums truncate mt-0.5">
                {value === null ? 'null' : String(value)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
