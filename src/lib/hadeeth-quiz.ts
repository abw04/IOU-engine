import questionBankMarkdown from "../../HAD_questions.md?raw";

export type HadeethQuizQuestion = {
  id: string;
  module: number;
  number: number;
  question: string;
  options: string[];
  correct: number;
  selectedFromSource: number | null;
  explanation: string;
  source: string;
  transcriptChecked: boolean;
};

export type HadeethQuizModule = {
  module: number;
  title: string;
  questions: HadeethQuizQuestion[];
};

// The markdown records the green answers and the selected red answers from the screenshots.
// These are the red-answer corrections found by checking the corresponding HAD/Uxx.md transcript.
const transcriptVerifiedAnswers: Record<string, number> = {
  "1-5": 0,
  "2-5": 2,
  "3-1": 2,
  "3-5": 4,
  "5-1": 3,
  "5-2": 0,
  "5-4": 3,
  "6-2": 2,
  "6-3": 2,
  "6-4": 3,
  "6-5": 1,
  "8-1": 4,
  "10-3": 4,
  "11-5": 3,
  "12-2": 4,
  "12-4": 2,
  "13-4": 1,
  "13-5": 2,
  "14-5": 2,
  "15-2": 1,
  "15-4": 3,
  "16-1": 4,
  "16-2": 3,
  "17-4": 1,
  "18-1": 0,
  "18-2": 1,
  "19-1": 4,
  "21-4": 4,
  "21-5": 1,
  "22-2": 0,
  "24-2": 2,
  "24-4": 4,
  "24-5": 2,
  "25-1": 0,
  "25-3": 4,
  "25-4": 1,
  "26-2": 0,
  "26-4": 1,
  "28-1": 3,
  "28-2": 4,
  "28-3": 0,
  "28-4": 0,
  "30-3": 2,
};

const windows1252Bytes: Record<string, number> = {
  "\u20ac": 0x80,
  "\u201a": 0x82,
  "\u0192": 0x83,
  "\u201e": 0x84,
  "\u2026": 0x85,
  "\u2020": 0x86,
  "\u2021": 0x87,
  "\u02c6": 0x88,
  "\u2030": 0x89,
  "\u0160": 0x8a,
  "\u2039": 0x8b,
  "\u0152": 0x8c,
  "\u017d": 0x8e,
  "\u2018": 0x91,
  "\u2019": 0x92,
  "\u201c": 0x93,
  "\u201d": 0x94,
  "\u2022": 0x95,
  "\u2013": 0x96,
  "\u2014": 0x97,
  "\u02dc": 0x98,
  "\u2122": 0x99,
  "\u0161": 0x9a,
  "\u203a": 0x9b,
  "\u0153": 0x9c,
  "\u017e": 0x9e,
  "\u0178": 0x9f,
};

function repairMojibake(value: string) {
  if (!/[ÃÂÐÑØÙâ]/.test(value)) return value;

  const bytes = new Uint8Array(
    Array.from(value, (character) => {
      const code = character.charCodeAt(0);
      return code <= 0xff ? code : (windows1252Bytes[character] ?? 0x3f);
    }),
  );
  const repaired = new TextDecoder("utf-8").decode(bytes);
  return repaired.includes("�") ? value : repaired;
}

function cleanText(value: string) {
  return repairMojibake(value)
    .replace(/\u00f0\u0178\u0178\u00a9|\u00f0\u0178\u0178\u00a5/g, "")
    .replace(/\u00e2\u20ac\u2122/g, "’")
    .replace(/\u00e2\u20ac\u0153/g, "“")
    .replace(/\u00e2\u20ac\u009d/g, "”")
    .replace(/\u00e2\u20ac\u0093/g, "–")
    .replace(/\u00e2\u20ac\u0094/g, "—")
    .replace(/\u00e2\u20ac\u00a6/g, "…")
    .replace(/\u00c2/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function comparableText(value: string) {
  return cleanText(value)
    .toLowerCase()
    .replace(/[’‘“”'".,:;()[\]]/g, "")
    .replace(/shafee/g, "shafie")
    .replace(/\s+/g, " ")
    .trim();
}

type MutableQuestion = {
  module: number;
  number: number;
  question: string;
  options: string[];
  answerText: string | null;
  selectedText: string | null;
  hasOptions: boolean;
};

function parseQuestionBank(markdown: string) {
  const parsed: MutableQuestion[] = [];
  let module = 0;
  let current: MutableQuestion | null = null;

  for (const rawLine of markdown.replace(/\r/g, "").split("\n")) {
    const line = rawLine.trimEnd();
    const moduleMatch = line.match(/^<summary>Module (\d+)<\/summary>$/);
    if (moduleMatch) {
      module = Number(moduleMatch[1]);
      continue;
    }

    const questionMatch = line.match(/^(\d+)\.\s+(.*)$/);
    if (questionMatch) {
      current = {
        module,
        number: Number(questionMatch[1]),
        question: questionMatch[2].trim(),
        options: [],
        answerText: null,
        selectedText: null,
        hasOptions: false,
      };
      parsed.push(current);
      continue;
    }

    if (!current) continue;

    const optionMatch = line.match(/^\s*-\s+[^a-zA-Z\n]*([a-e])\.\s+(.*)$/i);
    if (optionMatch) {
      current.options.push(optionMatch[2].trim());
      current.hasOptions = true;
      continue;
    }

    const correctMatch = line.match(/^\s*>\s+.*?Correct:\s*(.*)$/i);
    const incorrectMatch = line.match(/^\s*>\s+.*?Incorrect selected answer:\s*(.*)$/i);
    if (incorrectMatch) {
      current.selectedText = incorrectMatch[1].trim();
      continue;
    }
    if (correctMatch) {
      current.answerText = correctMatch[1].trim();
      continue;
    }

    const continuation = line.trim();
    if (!continuation || continuation.startsWith("<") || continuation.startsWith("#")) continue;
    if (current.hasOptions && current.options.length > 0) {
      const optionIndex = current.options.length - 1;
      current.options[optionIndex] = `${current.options[optionIndex]} ${continuation}`;
    } else {
      current.question = `${current.question} ${continuation}`;
    }
  }

  return parsed;
}

function answerIndex(question: MutableQuestion) {
  const key = `${question.module}-${question.number}`;
  const verified = transcriptVerifiedAnswers[key];
  if (verified !== undefined) return verified;

  if (!question.answerText) {
    throw new Error(`Missing answer key for HAD question ${key}`);
  }

  const answer = comparableText(question.answerText);
  const exactIndex = question.options.findIndex((option) => comparableText(option) === answer);
  if (exactIndex >= 0) return exactIndex;

  const index = question.options.findIndex((option) => {
    const normalized = comparableText(option);
    return normalized.includes(answer) || answer.includes(normalized);
  });
  if (index < 0) {
    throw new Error(`Could not match answer for HAD question ${key}: ${question.answerText}`);
  }
  return index;
}

function selectedIndex(question: MutableQuestion) {
  if (!question.selectedText) return null;
  const selected = comparableText(question.selectedText);
  const index = question.options.findIndex((option) => comparableText(option) === selected);
  return index >= 0 ? index : null;
}

const parsedQuestions = parseQuestionBank(questionBankMarkdown);

if (parsedQuestions.length !== 150) {
  throw new Error(`Expected 150 HAD questions, found ${parsedQuestions.length}`);
}

export const hadeethQuizQuestions: HadeethQuizQuestion[] = parsedQuestions.map((question) => {
  const key = `${question.module}-${question.number}`;
  const correct = answerIndex(question);
  const source = `HAD transcript · Unit ${String(question.module).padStart(2, "0")}`;
  const correctText = question.options[correct];
  const transcriptChecked = transcriptVerifiedAnswers[key] !== undefined;

  return {
    id: `had-${String(question.module).padStart(2, "0")}-q${question.number}`,
    module: question.module,
    number: question.number,
    question: cleanText(question.question),
    options: question.options.map(cleanText),
    correct,
    selectedFromSource: selectedIndex(question),
    explanation: transcriptChecked
      ? `The screenshot source selected a different option. The correct answer was checked against ${source}.`
      : `The source answer key marks “${cleanText(correctText ?? "the highlighted option")}” as correct. Use ${source} to review the supporting lesson.`,
    source,
    transcriptChecked,
  };
});

export const hadeethQuizModules: HadeethQuizModule[] = Array.from({ length: 30 }, (_, index) => {
  const module = index + 1;
  return {
    module,
    title: `Module ${String(module).padStart(2, "0")}`,
    questions: hadeethQuizQuestions.filter((question) => question.module === module),
  };
});

const redQuestionKeys = new Set(
  parsedQuestions
    .filter((question) => question.selectedText !== null)
    .map((question) => `${question.module}-${question.number}`),
);
const verifiedQuestionKeys = new Set(Object.keys(transcriptVerifiedAnswers));
const missingCorrections = [...redQuestionKeys].filter((key) => !verifiedQuestionKeys.has(key));
const extraCorrections = [...verifiedQuestionKeys].filter((key) => !redQuestionKeys.has(key));

if (missingCorrections.length > 0 || extraCorrections.length > 0) {
  throw new Error(
    `HAD transcript correction coverage mismatch. Missing: ${missingCorrections.join(", ")}; extra: ${extraCorrections.join(", ")}`,
  );
}

if (hadeethQuizModules.some((module) => module.questions.length !== 5)) {
  throw new Error("Expected exactly five HAD questions in every module");
}

export const hadeethQuizQuestionCount = hadeethQuizQuestions.length;
