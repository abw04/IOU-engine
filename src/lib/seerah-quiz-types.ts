export type SeerahQuizQuestion = {
  id: string;
  module: number;
  number: number;
  moduleTitle: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  source: string;
  screenshotStatus: string | null;
  screenshotSelectedIndex: number | null;
};

export type SeerahQuizModule = {
  module: number;
  title: string;
  slug: string;
  questions: SeerahQuizQuestion[];
};
