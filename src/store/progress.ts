import { getLessonById } from '../data/curriculum';
import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'intuition_atlas_progress_v1';

export interface ProgressState {
  completedLessons: number[];
  passedChallenges: number[];
  activeLessonId: number;
}

const DEFAULT_STATE: ProgressState = {
  completedLessons: [],
  passedChallenges: [],
  activeLessonId: 1,
};

function readInitialProgress(): ProgressState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons)
        ? parsed.completedLessons.filter((n) => typeof n === 'number')
        : [],
      passedChallenges: Array.isArray(parsed.passedChallenges)
        ? parsed.passedChallenges.filter((n) => typeof n === 'number')
        : [],
      activeLessonId:
        typeof parsed.activeLessonId === 'number' &&
        getLessonById(parsed.activeLessonId)?.status === 'active'
          ? parsed.activeLessonId
          : 1,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useProgress() {
  const [state, setState] = useState<ProgressState>(readInitialProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  const setActiveLesson = useCallback((lessonId: number) => {
    if (getLessonById(lessonId)?.status === 'active') {
      setState((prev) => ({ ...prev, activeLessonId: lessonId }));
    }
  }, []);

  const markChallengePassed = useCallback((lessonId: number) => {
    setState((prev) => {
      const passedChallenges = prev.passedChallenges.includes(lessonId)
        ? prev.passedChallenges
        : [...prev.passedChallenges, lessonId];
      const completedLessons = prev.completedLessons.includes(lessonId)
        ? prev.completedLessons
        : [...prev.completedLessons, lessonId];
      return { ...prev, passedChallenges, completedLessons };
    });
  }, []);

  const toggleLessonComplete = useCallback((lessonId: number) => {
    setState((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId],
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  return {
    progress: state,
    setActiveLesson,
    markChallengePassed,
    toggleLessonComplete,
    resetProgress,
  };
}
