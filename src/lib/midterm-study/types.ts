// A block of a model answer, parsed from the exam-prep answer outlines.
// Inline text keeps **bold**, *italic* and `code` markers for the renderer.
export type AnswerBlock =
  | { type: "p"; text: string }
  | { type: "list"; ordered: boolean; items: { text: string; children?: AnswerBlock[] }[] }
  | { type: "table"; header: string[]; rows: string[][] };

export type MidtermQuestion = {
  /** Number in the official PDF */
  id: number;
  /** The PDF's section, or the answer outline's grouping where the PDF has none */
  section?: string;
  /** The question, verbatim from the PDF */
  prompt: string;
  /** Short topic label from the question map */
  topic: string;
  /** Where the answer comes from, e.g. "Module 1, p.2" */
  source?: string;
  /** Module or lecture numbers, main source first */
  lessons: number[];
  /** Verification flag kept visible on the question */
  flag?: string;
  answer: AnswerBlock[];
};
