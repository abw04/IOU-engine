import questionBankMarkdown from "../../TAF_questions.md?raw";

export type TafQuizQuestion = {
  id: string;
  test: number;
  number: number;
  question: string;
  options: string[];
  correct: number | null;
  disabled: boolean;
  explanation: string;
  source: string;
};

export type TafQuizTest = {
  test: number;
  title: string;
  questions: TafQuizQuestion[];
};

type MutableQuestion = {
  test: number;
  number: number;
  question: string;
  options: string[];
  correct: number | null;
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
  if (!/[ÃƒÃ‚ÃÃ‘Ã˜Ã™Ã¢]/.test(value)) return value.replace(/\uFFFD/g, "");

  const bytes = new Uint8Array(
    Array.from(value, (character) => {
      const code = character.charCodeAt(0);
      return code <= 0xff ? code : (windows1252Bytes[character] ?? 0x3f);
    }),
  );
  const repaired = new TextDecoder("utf-8").decode(bytes);
  return repaired.includes("\uFFFD") ? value.replace(/\uFFFD/g, "") : repaired;
}

export function cleanText(value: string) {
  return repairMojibake(value)
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/\(\?\)/g, "")
    .replace(/Makkah\?blessed/g, "Makkah, blessed")
    .replace(/([.!?])(?=[A-Za-z])/g, "$1 ")
    .replace(/\u00c2/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function sentenceCase(value: string) {
  return cleanText(value).replace(/^([^A-Za-z]*)([a-z])/, (_, prefix, firstLetter) => {
    return `${prefix}${firstLetter.toUpperCase()}`;
  });
}

export function parseQuestionBank(markdown: string) {
  const parsed: MutableQuestion[] = [];
  let test = 0;
  let current: MutableQuestion | null = null;

  for (const rawLine of markdown.replace(/\r/g, "").split("\n")) {
    const line = rawLine.trimEnd();
    const testMatch = line.match(/^## Test (\d+)$/);
    if (testMatch) {
      test = Number(testMatch[1]);
      current = null;
      continue;
    }

    const questionMatch = line.match(/^### Question (\d+)\b/);
    if (questionMatch) {
      current = {
        test,
        number: Number(questionMatch[1]),
        question: "",
        options: [],
        correct: null,
      };
      parsed.push(current);
      continue;
    }

    if (/^(?:Quiz page:|\*\*Recorded question result:|- \*\*Final Exam Part)/.test(line.trim())) {
      continue;
    }

    if (!current) continue;

    const optionMatch = line.match(
      /^\s*-\s+([a-e])\.\s+(.*?)\s+—\s+(Correct|Incorrect|Not selected; no correctness indicator)\s*$/i,
    );
    if (optionMatch) {
      current.options.push(optionMatch[2].trim());
      if (optionMatch[3].toLowerCase() === "correct") {
        current.correct = current.options.length - 1;
      }
      continue;
    }

    const continuation = line.trim();
    if (!continuation || continuation.startsWith("#")) continue;
    if (current.options.length > 0) {
      const optionIndex = current.options.length - 1;
      current.options[optionIndex] = `${current.options[optionIndex]} ${continuation}`;
    } else {
      current.question = `${current.question} ${continuation}`.trim();
    }
  }

  return parsed;
}

const parsedQuestions = parseQuestionBank(questionBankMarkdown);

if (parsedQuestions.length !== 125) {
  throw new Error(`Expected 125 TAF questions, found ${parsedQuestions.length}`);
}

const answerableQuestionCount = parsedQuestions.filter(
  (question) => question.correct !== null,
).length;
if (answerableQuestionCount !== 125) {
  throw new Error(`Expected 125 answerable TAF questions, found ${answerableQuestionCount}`);
}

const parsedText = parsedQuestions.flatMap((question) => [question.question, ...question.options]);
if (
  parsedText.some((text) =>
    /Quiz page:|Recorded question result:|Final Exam Part|https?:\/\//i.test(text),
  )
) {
  throw new Error("TAF quiz metadata leaked into a question or option");
}

export const tafQuizQuestions: TafQuizQuestion[] = parsedQuestions.map((question) => {
  const source = `TAF 102 answer key · Test ${String(question.test).padStart(2, "0")}`;
  const disabled = question.correct === null;
  const correctText = question.correct === null ? null : question.options[question.correct];

  return {
    id: `taf-${String(question.test).padStart(2, "0")}-q${question.number}`,
    test: question.test,
    number: question.number,
    question: sentenceCase(question.question),
    options: question.options.map(sentenceCase),
    correct: question.correct,
    disabled,
    explanation: disabled
      ? "No verified correct answer is available for this question."
      : `The answer key marks “${cleanText(correctText ?? "the highlighted option")}” as Correct, using recorded review results where available and verification against the cleaned study notes and lecture transcripts.`,
    source,
  };
});

const cleanedText = tafQuizQuestions.flatMap((question) => [
  question.question,
  ...question.options,
  question.explanation,
]);
if (cleanedText.some((text) => /\uFFFD|\(\?\)|Makkah\?blessed/.test(text))) {
  throw new Error("TAF quiz cleanup left an invalid replacement character or placeholder");
}

export const tafQuizTests: TafQuizTest[] = Array.from({ length: 25 }, (_, index) => {
  const test = index + 1;
  return {
    test,
    title: `Test ${String(test).padStart(2, "0")}`,
    questions: tafQuizQuestions.filter((question) => question.test === test),
  };
});

if (tafQuizTests.some((test) => test.questions.length !== 5)) {
  throw new Error("Expected exactly five TAF questions in every test");
}

export const tafQuizQuestionCount = tafQuizQuestions.length;
export const tafQuizAnswerableQuestionCount = answerableQuestionCount;
export const tafQuizDisabledQuestionCount = tafQuizQuestionCount - tafQuizAnswerableQuestionCount;
