import React from 'react';
import { Link } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress';
import { EmptyState } from '../components/common/EmptyState';

export const RecentSessions: React.FC = () => {
  const { progress } = useProgress();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">Recent Sessions</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          A chronological log of the algorithms and data structures you have launched in this browser.
        </p>
      </div>

      {progress.sessions.length === 0 ? (
        <EmptyState
          title="No sessions yet"
          description="Launch any sorting, searching, recursion, or data structure visualization to start recording your session history."
          actionLabel="Open Sorting Lab"
          actionTo="/sorting"
        />
      ) : (
        <div className="surface-panel rounded-xl overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
              <tr>
                <th className="py-3 px-5 font-medium">Module</th>
                <th className="py-3 px-5 font-medium">Category</th>
                <th className="py-3 px-5 font-medium">Input / Action</th>
                <th className="py-3 px-5 font-medium">Status</th>
                <th className="py-3 px-5 font-medium text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {progress.sessions.map((session) => (
                <tr key={session.id} className="hover:bg-[var(--bg-secondary)] transition-colors">
                  <td className="py-3.5 px-5 font-medium">
                    <Link to={session.route} className="hover:text-violet-500 transition-colors">
                      {session.moduleName}
                    </Link>
                  </td>
                  <td className="py-3.5 px-5 text-[var(--text-secondary)] capitalize">{session.category}</td>
                  <td className="py-3.5 px-5 font-mono text-xs text-[var(--text-secondary)]">{session.inputSummary}</td>
                  <td className="py-3.5 px-5">
                    <span
                      className={`text-xs font-medium ${
                        session.completed ? 'text-emerald-600 dark:text-emerald-400' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {session.completed ? 'Completed' : 'Explored'}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right font-mono text-xs text-[var(--text-muted)] tabular-nums whitespace-nowrap">
                    {new Date(session.timestamp).toLocaleString([], {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
