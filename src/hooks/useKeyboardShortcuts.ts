import { useEffect } from 'react';

interface ShortcutHandlers {
  onTogglePlay?: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  onRestart?: () => void;
  onEscape?: () => void;
}

export function useKeyboardShortcuts(handlers: ShortcutHandlers) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (e.key === 'Escape' && handlers.onEscape) {
        handlers.onEscape();
        return;
      }

      if (isInput || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.code === 'Space' && handlers.onTogglePlay) {
        e.preventDefault();
        handlers.onTogglePlay();
      } else if (e.key === 'ArrowRight' && handlers.onNext) {
        e.preventDefault();
        handlers.onNext();
      } else if (e.key === 'ArrowLeft' && handlers.onPrev) {
        e.preventDefault();
        handlers.onPrev();
      } else if ((e.key === 'r' || e.key === 'R') && handlers.onRestart) {
        e.preventDefault();
        handlers.onRestart();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlers]);
}
