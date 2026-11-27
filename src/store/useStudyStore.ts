/**
 * @file Persistent client-side study state hook backed by `localStorage`.
 * Tracks completed lessons, micro-quiz best scores, Anthropic Academy courses,
 * Pearson VUE exam attempts (scaled 100–1000), Leitner SRS boxes, and error notebook.
 */
import { useEffect, useState, useCallback } from 'react';
import {
  ExamAttempt,
  Lang,
  SrsCardProgress,
  StudyState,
  Theme,
  TrackId,
} from '../types/certification';

const STORAGE_KEY = 'anthropic_cert_portal_state_v1';

const DEFAULT_STATE: StudyState = {
  activeTrackId: 'ccao-f',
  theme: 'light',
  simLang: 'pt',
  completedLessons: [],
  microQuizScores: {},
  completedAcademyCourses: [],
  examAttempts: [],
  srsProgress: {},
  errorNotebook: {},
};

const LEITNER_DAYS = [1, 3, 7, 14, 30];

function loadState(): StudyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudyState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

/**
 * Central state manager for the portal. Automatically syncs `data-theme` on `<html>`
 * and persists progress JSON in `localStorage`.
 */
export function useStudyStore() {
  const [state, setState] = useState<StudyState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state]);

  const setActiveTrack = useCallback((trackId: TrackId) => {
    setState((prev) => ({ ...prev, activeTrackId: trackId }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  }, []);

  const setTheme = useCallback((theme: Theme) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const toggleSimLang = useCallback(() => {
    setState((prev) => ({
      ...prev,
      simLang: prev.simLang === 'pt' ? 'en' : 'pt',
    }));
  }, []);

  const setSimLang = useCallback((lang: Lang) => {
    setState((prev) => ({ ...prev, simLang: lang }));
  }, []);

  const toggleLessonComplete = useCallback((lessonId: string) => {
    setState((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      return { ...prev, completedLessons };
    });
  }, []);

  const saveMicroQuizScore = useCallback((lessonId: string, scorePct: number) => {
    setState((prev) => ({
      ...prev,
      microQuizScores: {
        ...prev.microQuizScores,
        [lessonId]: Math.max(prev.microQuizScores[lessonId] ?? 0, scorePct),
      },
    }));
  }, []);

  const toggleAcademyCourse = useCallback((courseId: string) => {
    setState((prev) => {
      const exists = prev.completedAcademyCourses.includes(courseId);
      const completedAcademyCourses = exists
        ? prev.completedAcademyCourses.filter((id) => id !== courseId)
        : [...prev.completedAcademyCourses, courseId];
      return { ...prev, completedAcademyCourses };
    });
  }, []);

  const recordExamAttempt = useCallback(
    (
      attempt: ExamAttempt,
      missedQuestionIds: Array<{ questionId: string; domainId: string }>,
      flaggedQuestionIds: Array<{ questionId: string; domainId: string }>
    ) => {
      const nowIso = new Date().toISOString();
      setState((prev) => {
        const nextNotebook = { ...prev.errorNotebook };

        for (const item of missedQuestionIds) {
          const existing = nextNotebook[item.questionId];
          nextNotebook[item.questionId] = {
            questionId: item.questionId,
            trackId: attempt.trackId,
            domainId: item.domainId,
            wrongCount: (existing?.wrongCount ?? 0) + 1,
            flagged: existing?.flagged ?? false,
            lastMissedIso: nowIso,
            mastered: false,
          };
        }

        for (const item of flaggedQuestionIds) {
          const existing = nextNotebook[item.questionId];
          nextNotebook[item.questionId] = {
            questionId: item.questionId,
            trackId: attempt.trackId,
            domainId: item.domainId,
            wrongCount: existing?.wrongCount ?? 0,
            flagged: true,
            lastMissedIso: existing?.lastMissedIso ?? nowIso,
            mastered: existing?.mastered ?? false,
          };
        }

        return {
          ...prev,
          examAttempts: [attempt, ...prev.examAttempts].slice(0, 50),
          errorNotebook: nextNotebook,
        };
      });
    },
    []
  );

  const reviewFlashcard = useCallback((cardId: string, remembered: boolean) => {
    const now = new Date();
    setState((prev) => {
      const existing = prev.srsProgress[cardId];
      const currentBox = existing?.box ?? 1;
      const nextBox = remembered ? Math.min(5, currentBox + 1) : 1;
      const days = LEITNER_DAYS[nextBox - 1] ?? 1;
      const nextDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);

      const updated: SrsCardProgress = {
        cardId,
        box: nextBox,
        lastReviewedIso: now.toISOString(),
        nextReviewIso: nextDate.toISOString(),
        lapses: remembered ? existing?.lapses ?? 0 : (existing?.lapses ?? 0) + 1,
      };

      return {
        ...prev,
        srsProgress: {
          ...prev.srsProgress,
          [cardId]: updated,
        },
      };
    });
  }, []);

  const toggleErrorMastered = useCallback((questionId: string) => {
    setState((prev) => {
      const existing = prev.errorNotebook[questionId];
      if (!existing) return prev;
      return {
        ...prev,
        errorNotebook: {
          ...prev.errorNotebook,
          [questionId]: {
            ...existing,
            mastered: !existing.mastered,
          },
        },
      };
    });
  }, []);

  const exportProgressJson = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importProgressJson = useCallback((jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<StudyState>;
      if (!parsed || typeof parsed !== 'object') return false;
      setState({ ...DEFAULT_STATE, ...parsed });
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetProgress = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  return {
    state,
    setActiveTrack,
    toggleTheme,
    setTheme,
    toggleSimLang,
    setSimLang,
    toggleLessonComplete,
    saveMicroQuizScore,
    toggleAcademyCourse,
    recordExamAttempt,
    reviewFlashcard,
    toggleErrorMastered,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  };
}

