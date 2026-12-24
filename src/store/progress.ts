import { getLessonById, ORIGINAL_LESSON_COUNT } from '../data/curriculum';
import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'intuition_atlas_progress_v1';

export interface ProgressState {
  completedLessons: number[];
  passedChallenges: number[];
  passedCalculations: number[];
  activeLessonId: number;
}

const DEFAULT_STATE: ProgressState = {
  completedLessons: [],
  passedChallenges: [],
  passedCalculations: [],
  activeLessonId: 1,
};

function validIds(values: unknown) {
  return Array.isArray(values) ? [...new Set(values.filter((id): id is number =>
    typeof id === 'number' && getLessonById(id)?.status === 'active'))] : [];
}

function readInitialProgress(): ProgressState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      completedLessons: validIds(parsed.completedLessons),
      passedChallenges: validIds(parsed.passedChallenges).filter(id=>id<=ORIGINAL_LESSON_COUNT),
      passedCalculations: validIds(parsed.passedCalculations),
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

  const markCalculationPassed = useCallback((id: number) => {
    setState(prev => prev.passedCalculations.includes(id) ? prev :
      {...prev, passedCalculations:[...prev.passedCalculations,id]});
  }, []);

  const markChallengePassed = useCallback((lessonId: number) => {
    setState((prev) => {
      const passedChallenges = lessonId > ORIGINAL_LESSON_COUNT || prev.passedChallenges.includes(lessonId)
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
    markCalculationPassed,
    toggleLessonComplete,
    resetProgress,
  };
}
