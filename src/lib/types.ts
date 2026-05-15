export type Dalil = {
  id: string;           // "h01-d1"
  arabic: string;       // Raw Arabic verse/hadith
  translation: string;  // Indonesian translation
  source: string;       // "QS. Adz-Dzāriyāt: 56" or "HR. Muslim"
  type?: "quran" | "hadith" | "atsar";
};

export type Lesson = {
  id: number;           // 1–25
  lessonId: number;     // Original ilmiyyah ID (531, 534, etc.)
  title: string;        // Indonesian title from source
  slug: string;         // URL-safe slug
  url: string;          // Original ilmiyyah.com URL
  summary: string;      // Extracted & condensed summary (Indonesian)
  body: string;         // Full lesson body (Indonesian, markdown)
  keywords: string[];   // Key terms for Study Mode blur
  dalils: Dalil[];      // All proofs from this halaqah
  quiz: QuizQuestion[]; // Per-halaqah questions
  keyTakeaway: string;  // 1-sentence takeaway (Indonesian)
};

export type QuizQuestion = {
  id: string;           // "h01-q1"
  question: string;     // Indonesian
  options: string[];    // 4 options, Indonesian
  correct: number;      // 0-indexed
  explanation: string;  // Why correct answer is correct (Indonesian)
  dalilRef?: string;    // Links to a dalil ID if relevant
};

export type GlossaryEntry = {
  term: string;         // Arabic/transliterated term
  arabic: string;
  definition: string;
  relatedLessons: number[];
};
