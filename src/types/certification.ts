/**
 * @file Domain models for the Anthropic Certification Prep Portal.
 * Covers all 5 official Pearson VUE / Partner Academy tracks (Blueprint v1.1),
 * bilingual (PT/EN) scenario questions, Leitner SRS cards, and user study state.
 */

/** Official Anthropic certification track identifiers in progressive order. */
export type TrackId = 'ccao-f' | 'ccdv-f' | 'ccar-f' | 'ccdv-p' | 'ccar-p';

/** Supported simulator and flashcard display languages. */
export type Lang = 'pt' | 'en';
export type Theme = 'light' | 'dark';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface OfficialSource {
  title: string;
  url: string;
  section?: string;
}

export interface TaskStatement {
  id: string;
  code: string;
  title: LocalizedText;
  summary: string;
}

export interface Domain {
  id: string;
  trackId: TrackId;
  number: number;
  title: LocalizedText;
  weight: number; // Percentage (sum per track = 100)
  description: string;
  taskStatements: TaskStatement[];
}

export interface Track {
  id: TrackId;
  code: string;
  name: string;
  level: 'Foundations' | 'Professional';
  role: string;
  order: number;
  blueprintVersion: string;
  effectiveDate: string;
  questionCount: number;
  scoredCount: number;
  durationMinutes: number;
  passingScore: number; // 720
  targetScore: number;  // 850
  feeUsd: number;
  partnerRequired: boolean;
  summary: string;
  blueprintNote: string;
  domains: Domain[];
}

export interface CodeExample {
  title: string;
  language: 'python' | 'typescript' | 'json' | 'markdown' | 'bash';
  code: string;
  caption?: string;
}

export interface ExamTrap {
  trapTitle: string;
  wrongAssumption: string;
  correctArchitecture: string;
}

export interface MicroQuizItem {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  number: string; // e.g., "0001"
  trackId: TrackId;
  domainId: string;
  taskCode: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  keyTakeaways: string[];
  sections: Array<{
    heading: string;
    body: string[];
    bullets?: string[];
  }>;
  codeExamples?: CodeExample[];
  examTraps: ExamTrap[];
  microQuiz: MicroQuizItem[];
  officialSource: OfficialSource;
  relatedTerms: string[];
}

export interface Scenario {
  id: string;
  trackId: TrackId;
  title: LocalizedText;
  context: LocalizedText;
  architectureNotes: string;
}

export interface QuestionOption {
  id: string;
  pt: string;
  en: string;
  isCorrect: boolean;
  rationale: LocalizedText;
}

export interface Question {
  id: string;
  trackId: TrackId;
  domainId: string;
  scenarioId?: string;
  taskCode: string;
  selectCount: 1 | 2 | 3;
  difficulty: 'foundations' | 'applied' | 'architect';
  prompt: LocalizedText;
  options: QuestionOption[];
  officialSource: OfficialSource;
  lessonId?: string;
}

export interface Flashcard {
  id: string;
  trackId: TrackId;
  domainId: string;
  front: LocalizedText;
  back: LocalizedText;
  tag: string;
  sourceUrl: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  category: 'Architecture' | 'API & SDK' | 'MCP & Tools' | 'Claude Code' | 'Prompting' | 'Governance';
  tracks: TrackId[];
  definition: string;
  examTip: string;
  sourceUrl: string;
}

export interface AcademyCourse {
  id: string;
  title: string;
  category: 'Productivity & Fluency' | 'Developer & API' | 'MCP & Agents' | 'Cloud Platforms';
  url: string;
  duration: string;
  free: boolean;
  coversTracks: TrackId[];
  mappedDomains: string[];
  description: string;
}

export interface Playbook {
  id: string;
  title: string;
  trackIds: TrackId[];
  category: 'Messages API' | 'Agent SDK' | 'MCP Server' | 'Claude Code' | 'Prompt Engineering';
  summary: string;
  language: 'python' | 'typescript' | 'json' | 'markdown';
  code: string;
  checklist: string[];
  sourceUrl: string;
}

export interface ExamAttempt {
  id: string;
  trackId: TrackId;
  mode: 'exam' | 'practice';
  dateIso: string;
  durationSeconds: number;
  totalQuestions: number;
  correctCount: number;
  scaledScore: number; // 100 - 1000
  passed: boolean;     // >= 720
  domainBreakdown: Record<string, { correct: number; total: number }>;
}

export interface SrsCardProgress {
  cardId: string;
  box: number; // Leitner box 1..5
  nextReviewIso: string;
  lastReviewedIso: string;
  lapses: number;
}

export interface ErrorNoteEntry {
  questionId: string;
  trackId: TrackId;
  domainId: string;
  wrongCount: number;
  flagged: boolean;
  lastMissedIso: string;
  mastered: boolean;
}

export interface StudyState {
  activeTrackId: TrackId;
  theme: Theme;
  simLang: Lang;
  completedLessons: string[];
  microQuizScores: Record<string, number>;
  completedAcademyCourses: string[];
  examAttempts: ExamAttempt[];
  srsProgress: Record<string, SrsCardProgress>;
  errorNotebook: Record<string, ErrorNoteEntry>;
}

