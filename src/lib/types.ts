export type RevisionCard = {
  id: string;
  front: string;
  back: string;
  source: string;
  tags: string[];
};

export type LearningSection = {
  title: string;
  body: string;
};

export type ComparisonTable = {
  title: string;
  columns: string[];
  rows: string[][];
};

export type WorkedCase = {
  title: string;
  prompt: string;
  analysis: string;
  principle: string;
};

export type Lesson = {
  id: number;
  lessonId: number;
  title: string;
  slug: string;
  url: string;
  summary: string;
  body?: string;
  learningSections: LearningSection[];
  objectives?: string[];
  coreTerms?: string[];
  misconception?: string;
  comparison?: ComparisonTable;
  workedCase?: WorkedCase;
  keywords: string[];
  cards: RevisionCard[];
  quiz: QuizQuestion[];
  keyTakeaway: string;
  sourceTranscript: string;
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  dalilRef?: string;
};

export type GlossaryEntry = {
  term: string;
  arabic: string;
  definition: string;
  relatedLessons: number[];
};
