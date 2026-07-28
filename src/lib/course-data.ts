import {
  courseMetadata as tafMetadata,
  lessons as tafLessons,
  glossary as tafGlossary,
} from "./courses/taf";
import {
  courseMetadata as hadMetadata,
  lessons as hadLessons,
  glossary as hadGlossary,
} from "./courses/had";
import {
  courseMetadata as serMetadata,
  lessons as serLessons,
  glossary as serGlossary,
} from "./courses/ser";
import type { GlossaryEntry, Lesson, QuizQuestion, RevisionCard } from "./types";

export type { GlossaryEntry, Lesson, QuizQuestion, RevisionCard };

export type CourseMetadata = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  totalLessons: number;
  sourceUrl: string;
  arcs: ReadonlyArray<{
    label: string;
    range: string;
    description: string;
  }>;
};

export type CourseData = {
  metadata: CourseMetadata;
  lessons: Lesson[];
  glossary: Array<{ term: string; def: string }>;
  practiceQuestions: Array<{
    q: string;
    options: string[];
    correct: number;
    explanation: string;
  }>;
};

function createCourseData(
  metadata: CourseMetadata,
  lessons: Lesson[],
  glossary: GlossaryEntry[],
): CourseData {
  return {
    metadata,
    lessons,
    glossary: glossary.map((entry) => ({
      term: entry.term,
      def: entry.definition,
    })),
    practiceQuestions: lessons.flatMap((lesson) =>
      lesson.quiz.map((question) => ({
        q: question.question,
        options: question.options,
        correct: question.correct,
        explanation: question.explanation,
      })),
    ),
  };
}

export const courses = {
  taf: createCourseData(tafMetadata, tafLessons, tafGlossary),
  had: createCourseData(hadMetadata, hadLessons, hadGlossary),
  ser: createCourseData(serMetadata, serLessons, serGlossary),
} satisfies Record<string, CourseData>;

export type CourseId = keyof typeof courses;

export function getCourse(courseId: string): CourseData | undefined {
  return courses[courseId as CourseId];
}

export const courseIndex = Object.values(courses).map(({ metadata }) => ({
  id: metadata.id,
  title: metadata.title,
  subtitle: metadata.subtitle,
}));
