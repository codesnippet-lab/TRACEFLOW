import { useCallback, useEffect, useState } from 'react';

export const PLAYBACK_SPEEDS = [0.5, 1, 1.5, 2, 3] as const;

interface UseExecutionOptions {
  totalSteps: number;
  initialSpeed?: number;
  onComplete?: () => void;
}

export function useExecution({ totalSteps, initialSpeed = 1, onComplete }: UseExecutionOptions) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(initialSpeed);

  const maxStep = Math.max(0, totalSteps - 1);

  useEffect(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, [totalSteps]);

  useEffect(() => {
    if (!isPlaying) return;
    if (currentStep >= maxStep) {
      setIsPlaying(false);
      onComplete?.();
      return;
    }

    const baseDelay = 760;
    const delay = Math.max(120, Math.round(baseDelay / speed));
    const timer = window.setTimeout(() => {
      setCurrentStep((prev) => {
        const next = Math.min(maxStep, prev + 1);
        if (next === maxStep) {
          setIsPlaying(false);
          onComplete?.();
        }
        return next;
      });
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isPlaying, currentStep, maxStep, speed, onComplete]);

  const play = useCallback(() => {
    if (maxStep === 0) return;
    if (currentStep >= maxStep) {
      setCurrentStep(0);
    }
    setIsPlaying(true);
  }, [currentStep, maxStep]);

  const pause = useCallback(() => setIsPlaying(false), []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const stepForward = useCallback(() => {
    setIsPlaying(false);
    setCurrentStep((prev) => {
      const next = Math.min(maxStep, prev + 1);
      if (next === maxStep && prev < maxStep) {
        onComplete?.();
      }
      return next;
    });
  }, [maxStep, onComplete]);

  const stepBackward = useCallback(() => {
    setIsPlaying(false);
    setCurrentStep((prev) => Math.max(0, prev - 1));
  }, []);

  const restart = useCallback(() => {
    setIsPlaying(false);
    setCurrentStep(0);
  }, []);

  const jumpTo = useCallback(
    (step: number) => {
      setIsPlaying(false);
      setCurrentStep(Math.max(0, Math.min(maxStep, step)));
    },
    [maxStep]
  );

  return {
    currentStep,
    maxStep,
    isPlaying,
    speed,
    setSpeed,
    play,
    pause,
    togglePlay,
    stepForward,
    stepBackward,
    restart,
    jumpTo,
  };
}
