import { aqd202MidtermStudy } from "./aqd202";
import { had102MidtermStudy } from "./had102";
import type { MidtermQuestion } from "./types";

export type { AnswerBlock, MidtermQuestion } from "./types";

export type MidtermStudyCourseId = "had102" | "aqd202";

export type MidtermStudy = {
  courseId: MidtermStudyCourseId;
  courseName: string;
  title: string;
  /** "Module" or "Lecture" */
  unit: string;
  sourceNote: string;
  questions: MidtermQuestion[];
};

export const midtermStudies: Record<MidtermStudyCourseId, MidtermStudy> = {
  had102: {
    courseId: "had102",
    courseName: "Hadeeth 102",
    title: "Hadeeth 102 Midterm Study",
    unit: "Module",
    sourceNote:
      "The 50 official midterm study questions, worded and numbered as in the PDF. Model answers are built only from the module PDFs.",
    questions: had102MidtermStudy,
  },
  aqd202: {
    courseId: "aqd202",
    courseName: "Aqeedah 202",
    title: "Aqeedah 202 Midterm Study",
    unit: "Lecture",
    sourceNote:
      "The 44 official midterm study questions, worded, numbered and sectioned as in the PDF. Model answers are built from the 10 lecture transcripts.",
    questions: aqd202MidtermStudy,
  },
};
