import questionBankMarkdown from "../../AQD202_questions.md?raw";
import {
  cleanText,
  parseQuestionBank,
  sentenceCase,
  type TafQuizQuestion,
  type TafQuizTest,
} from "./taf-quiz";

// AQD 202 uses the same question-bank format and parser as the TAF quiz.
export type Aqd202QuizQuestion = TafQuizQuestion;
export type Aqd202QuizTest = TafQuizTest;

const TEST_COUNT = 10;
const EXPECTED_QUESTIONS = 50;
const EXPECTED_ANSWERABLE = 50; // All seven unconfirmed answers were verified against the course sources.

const parsedQuestions = parseQuestionBank(questionBankMarkdown);

if (parsedQuestions.length !== EXPECTED_QUESTIONS) {
  throw new Error(
    `Expected ${EXPECTED_QUESTIONS} AQD 202 questions, found ${parsedQuestions.length}`,
  );
}

const answerableQuestionCount = parsedQuestions.filter(
  (question) => question.correct !== null,
).length;
if (answerableQuestionCount !== EXPECTED_ANSWERABLE) {
  throw new Error(
    `Expected ${EXPECTED_ANSWERABLE} answerable AQD 202 questions, found ${answerableQuestionCount}`,
  );
}

const parsedText = parsedQuestions.flatMap((question) => [question.question, ...question.options]);
if (parsedText.some((text) => /Quiz page:|Recorded question result:|https?:\/\//i.test(text))) {
  throw new Error("AQD 202 quiz metadata leaked into a question or option");
}

export const aqd202QuizQuestions: Aqd202QuizQuestion[] = parsedQuestions.map((question) => {
  const testLabel = String(question.test).padStart(2, "0");
  const disabled = question.correct === null;
  const correctText = question.correct === null ? null : question.options[question.correct];

  return {
    id: `aqd202-${testLabel}-q${question.number}`,
    test: question.test,
    number: question.number,
    question: sentenceCase(question.question),
    options: question.options.map(sentenceCase),
    correct: question.correct,
    disabled,
    explanation: disabled
      ? "No verified correct answer is available for this question."
      : `The answer key marks “${cleanText(correctText ?? "the highlighted option")}” as Correct, using recorded review results where available and verification against the lecture transcripts and course readings.`,
    source: `AQD 202 answer key · Test ${testLabel}`,
  };
});

export const aqd202QuizTests: Aqd202QuizTest[] = Array.from({ length: TEST_COUNT }, (_, index) => {
  const test = index + 1;
  return {
    test,
    title: `Test ${String(test).padStart(2, "0")}`,
    questions: aqd202QuizQuestions.filter((question) => question.test === test),
  };
});

if (aqd202QuizTests.some((test) => test.questions.length !== 5)) {
  throw new Error("Expected exactly five AQD 202 questions in every test");
}

export const aqd202QuizQuestionCount = aqd202QuizQuestions.length;
export const aqd202QuizAnswerableQuestionCount = answerableQuestionCount;
export const aqd202QuizDisabledQuestionCount =
  aqd202QuizQuestionCount - aqd202QuizAnswerableQuestionCount;
