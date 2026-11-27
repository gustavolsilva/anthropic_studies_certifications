/**
 * @file Unified data registry aggregating tracks, lessons, scenarios,
 * bilingual questions, flashcards, Academy courses, glossary, and playbooks.
 */
import { TRACKS, getTrackById } from './tracks';
import { ACADEMY_COURSES } from './academyCourses';
import { GLOSSARY_TERMS } from './glossary';
import { PLAYBOOKS } from './playbooks';
import { CCAO_FLASHCARDS, CCAO_LESSONS, CCAO_QUESTIONS, CCAO_SCENARIOS } from './ccao-f';
import { CCAO_EXTRA_QUESTIONS } from './ccao-f-extra';
import { CCDV_FLASHCARDS, CCDV_LESSONS, CCDV_QUESTIONS, CCDV_SCENARIOS } from './ccdv-f';
import { CCDV_EXTRA_QUESTIONS } from './ccdv-f-extra';
import { CCAR_FLASHCARDS, CCAR_LESSONS, CCAR_QUESTIONS, CCAR_SCENARIOS } from './ccar-f';
import { CCAR_EXTRA_QUESTIONS } from './ccar-f-extra';
import { PRO_FLASHCARDS, PRO_LESSONS, PRO_QUESTIONS, PRO_SCENARIOS } from './professional';
import { PRO_EXTRA_QUESTIONS } from './professional-extra';
import { Flashcard, Lesson, Question, Scenario, TrackId } from '../types/certification';

export { TRACKS, getTrackById, ACADEMY_COURSES, GLOSSARY_TERMS, PLAYBOOKS };

export const ALL_LESSONS: Lesson[] = [
  ...CCAO_LESSONS,
  ...CCDV_LESSONS,
  ...CCAR_LESSONS,
  ...PRO_LESSONS,
];

export const ALL_SCENARIOS: Scenario[] = [
  ...CCAO_SCENARIOS,
  ...CCDV_SCENARIOS,
  ...CCAR_SCENARIOS,
  ...PRO_SCENARIOS,
];

export const ALL_QUESTIONS: Question[] = [
  ...CCAO_QUESTIONS,
  ...CCAO_EXTRA_QUESTIONS,
  ...CCDV_QUESTIONS,
  ...CCDV_EXTRA_QUESTIONS,
  ...CCAR_QUESTIONS,
  ...CCAR_EXTRA_QUESTIONS,
  ...PRO_QUESTIONS,
  ...PRO_EXTRA_QUESTIONS,
];

export const ALL_FLASHCARDS: Flashcard[] = [
  ...CCAO_FLASHCARDS,
  ...CCDV_FLASHCARDS,
  ...CCAR_FLASHCARDS,
  ...PRO_FLASHCARDS,
];

export function getLessonsByTrack(trackId: TrackId): Lesson[] {
  return ALL_LESSONS.filter((l) => l.trackId === trackId);
}

export function getQuestionsByTrack(trackId: TrackId): Question[] {
  return ALL_QUESTIONS.filter((q) => q.trackId === trackId);
}

export function getScenariosByTrack(trackId: TrackId): Scenario[] {
  return ALL_SCENARIOS.filter((s) => s.trackId === trackId);
}

export function getFlashcardsByTrack(trackId: TrackId): Flashcard[] {
  return ALL_FLASHCARDS.filter((f) => f.trackId === trackId);
}

