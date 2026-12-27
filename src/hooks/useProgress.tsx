import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { LearningSession, ProgressData } from '../types/execution';
import { DEFAULT_PROGRESS, clearProgress, loadProgress, saveProgress } from '../utils/storage';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
}

interface ProgressContextValue {
  progress: ProgressData;
  achievements: Achievement[];
  recordExploration: (
    moduleId: string,
    moduleName: string,
    category: LearningSession['category'],
    route: string,
    inputSummary: string
  ) => void;
  recordCompletion: (moduleId: string) => void;
  addRecentSearch: (query: string) => void;
  markChallengeSolved: (challengeId: string) => void;
  setDefaultSpeed: (speed: number) => void;
  resetAllProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<ProgressData>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const recordExploration = useCallback(
    (
      moduleId: string,
      moduleName: string,
      category: LearningSession['category'],
      route: string,
      inputSummary: string
    ) => {
      setProgress((prev) => {
        const exploredModules = prev.exploredModules.includes(moduleId)
          ? prev.exploredModules
          : [...prev.exploredModules, moduleId];

        const now = new Date().toISOString();
        const latest = prev.sessions[0];
        let sessions = prev.sessions;
        if (latest && latest.moduleId === moduleId && Date.now() - new Date(latest.timestamp).getTime() < 30000) {
          sessions = [{ ...latest, inputSummary, timestamp: now }, ...prev.sessions.slice(1)];
        } else {
          const entry: LearningSession = {
            id: `${moduleId}-${Date.now()}`,
            moduleId,
            moduleName,
            category,
            route,
            timestamp: now,
            completed: prev.completedModules.includes(moduleId),
            inputSummary,
          };
          sessions = [entry, ...prev.sessions].slice(0, 20);
        }
        return { ...prev, exploredModules, sessions };
      });
    },
    []
  );

  const recordCompletion = useCallback((moduleId: string) => {
    setProgress((prev) => {
      const completedModules = prev.completedModules.includes(moduleId)
        ? prev.completedModules
        : [...prev.completedModules, moduleId];
      const exploredModules = prev.exploredModules.includes(moduleId)
        ? prev.exploredModules
        : [...prev.exploredModules, moduleId];
      const sessions = prev.sessions.map((s) =>
        s.moduleId === moduleId ? { ...s, completed: true } : s
      );
      return { ...prev, exploredModules, completedModules, sessions };
    });
  }, []);

  const addRecentSearch = useCallback((query: string) => {
    const clean = query.trim();
    if (!clean) return;
    setProgress((prev) => {
      const filtered = prev.recentSearches.filter((q) => q.toLowerCase() !== clean.toLowerCase());
      return { ...prev, recentSearches: [clean, ...filtered].slice(0, 6) };
    });
  }, []);

  const markChallengeSolved = useCallback((challengeId: string) => {
    setProgress((prev) => ({
      ...prev,
      solvedChallenges: prev.solvedChallenges.includes(challengeId)
        ? prev.solvedChallenges
        : [...prev.solvedChallenges, challengeId],
    }));
  }, []);

  const setDefaultSpeed = useCallback((defaultSpeed: number) => {
    setProgress((prev) => ({ ...prev, defaultSpeed }));
  }, []);

  const resetAllProgress = useCallback(() => {
    clearProgress();
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const sortingIds = ['bubble', 'selection', 'insertion', 'merge'];
  const recursionIds = ['factorial', 'fibonacci', 'sumNatural'];
  const dsIds = ['ds-array', 'ds-linkedList', 'ds-stack', 'ds-queue', 'ds-tree'];

  const achievements: Achievement[] = [
    {
      id: 'first-viz',
      title: 'First Visualization',
      description: 'Complete your first step-by-step execution trace.',
      unlocked: progress.completedModules.length >= 1,
    },
    {
      id: 'sorting-explorer',
      title: 'Sorting Explorer',
      description: 'Complete at least 2 sorting algorithms.',
      unlocked: sortingIds.filter((id) => progress.completedModules.includes(id)).length >= 2,
    },
    {
      id: 'recursion-master',
      title: 'Recursion Master',
      description: 'Complete all 3 recursion call-stack explorations.',
      unlocked: recursionIds.every((id) => progress.completedModules.includes(id)),
    },
    {
      id: 'ds-beginner',
      title: 'Data Structure Beginner',
      description: 'Interact with at least 3 data structure labs.',
      unlocked: dsIds.filter((id) => progress.exploredModules.includes(id)).length >= 3,
    },
    {
      id: 'algo-enthusiast',
      title: 'Algorithm Enthusiast',
      description: 'Explore 6 or more interactive modules.',
      unlocked: progress.exploredModules.length >= 6,
    },
  ];

  return (
    <ProgressContext.Provider
      value={{
        progress,
        achievements,
        recordExploration,
        recordCompletion,
        addRecentSearch,
        markChallengeSolved,
        setDefaultSpeed,
        resetAllProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
