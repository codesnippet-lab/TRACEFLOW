import type { ProgressData } from '../types/execution';

const STORAGE_KEY = 'traceflow_progress_v1';
const THEME_KEY = 'traceflow_theme_v1';

export const DEFAULT_PROGRESS: ProgressData = {
  exploredModules: [],
  completedModules: [],
  sessions: [],
  recentSearches: [],
  solvedChallenges: [],
  defaultSpeed: 1,
};

export function loadProgress(): ProgressData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressData>;
    return {
      exploredModules: Array.isArray(parsed.exploredModules) ? parsed.exploredModules : [],
      completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      recentSearches: Array.isArray(parsed.recentSearches) ? parsed.recentSearches : [],
      solvedChallenges: Array.isArray(parsed.solvedChallenges) ? parsed.solvedChallenges : [],
      defaultSpeed: typeof parsed.defaultSpeed === 'number' ? parsed.defaultSpeed : 1,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(data: ProgressData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearProgress(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function loadTheme(): 'dark' | 'light' {
  try {
    const raw = window.localStorage.getItem(THEME_KEY);
    return raw === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function saveTheme(theme: 'dark' | 'light'): void {
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage errors
  }
}
