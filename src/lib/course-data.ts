import { courseMetadata, lessons as tauhidLessons, glossary as tauhidGlossary } from "./courses/tauhid";
import type { Dalil as OriginalDalil, Lesson as OriginalLesson, GlossaryEntry } from "./types";

// Re-export the types so components don't break
export type Dalil = OriginalDalil;
export type Lesson = OriginalLesson;

export const courseTitle = courseMetadata.title;
export const courseSubtitle = courseMetadata.subtitle;
export const courseTheme = courseMetadata.description;

export const lessons = tauhidLessons;

// Map the real glossary to match what components expect, if needed.
// The TestingGround expects { term: string, def: string } for glossary
export const glossary = tauhidGlossary.map((g) => ({
  term: g.term,
  def: g.definition,
}));

// Aggregate all quiz questions into practice questions
export const practiceQuestions = tauhidLessons.flatMap((l) =>
  l.quiz.map((q) => ({
    q: q.question,
    options: q.options,
    correct: q.correct,
  }))
);
