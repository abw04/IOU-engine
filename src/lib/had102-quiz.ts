import questionBankMarkdown from "../../HAD102_questions.md?raw";
import {
  cleanText,
  parseQuestionBank,
  sentenceCase,
  type TafQuizQuestion,
  type TafQuizTest,
} from "./taf-quiz";

// HAD 102 uses the same question-bank format and parser as the TAF quiz.
export type Had102QuizQuestion = TafQuizQuestion;
export type Had102QuizTest = TafQuizTest;

const TEST_COUNT = 15;
const EXPECTED_QUESTIONS = 75;
const EXPECTED_ANSWERABLE = 74; // Test 3, Question 5 has no verified answer.

const parsedQuestions = parseQuestionBank(questionBankMarkdown);

if (parsedQuestions.length !== EXPECTED_QUESTIONS) {
  throw new Error(
    `Expected ${EXPECTED_QUESTIONS} HAD 102 questions, found ${parsedQuestions.length}`,
  );
}

const answerableQuestionCount = parsedQuestions.filter(
  (question) => question.correct !== null,
).length;
if (answerableQuestionCount !== EXPECTED_ANSWERABLE) {
  throw new Error(
    `Expected ${EXPECTED_ANSWERABLE} answerable HAD 102 questions, found ${answerableQuestionCount}`,
  );
}

const parsedText = parsedQuestions.flatMap((question) => [question.question, ...question.options]);
if (parsedText.some((text) => /Quiz page:|Recorded question result:|https?:\/\//i.test(text))) {
  throw new Error("HAD 102 quiz metadata leaked into a question or option");
}

export const had102QuizQuestions: Had102QuizQuestion[] = parsedQuestions.map((question) => {
  const testLabel = String(question.test).padStart(2, "0");
  const disabled = question.correct === null;
  const correctText = question.correct === null ? null : question.options[question.correct];

  return {
    id: `had102-${testLabel}-q${question.number}`,
    test: question.test,
    number: question.number,
    question: sentenceCase(question.question),
    options: question.options.map(sentenceCase),
    correct: question.correct,
    disabled,
    explanation: disabled
      ? "No verified correct answer is available for this question."
      : `The answer key marks “${cleanText(correctText ?? "the highlighted option")}” as Correct, using recorded review results where available and verification against the module transcripts.`,
    source: `HAD 102 answer key · Test ${testLabel}`,
  };
});

export const had102QuizTests: Had102QuizTest[] = Array.from({ length: TEST_COUNT }, (_, index) => {
  const test = index + 1;
  return {
    test,
    title: `Test ${String(test).padStart(2, "0")}`,
    questions: had102QuizQuestions.filter((question) => question.test === test),
  };
});

if (had102QuizTests.some((test) => test.questions.length !== 5)) {
  throw new Error("Expected exactly five HAD 102 questions in every test");
}

export const had102QuizQuestionCount = had102QuizQuestions.length;
export const had102QuizAnswerableQuestionCount = answerableQuestionCount;
export const had102QuizDisabledQuestionCount =
  had102QuizQuestionCount - had102QuizAnswerableQuestionCount;
