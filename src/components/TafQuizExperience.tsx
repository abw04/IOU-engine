import { QuizBankExperience, type QuizBankConfig } from "@/components/QuizBankExperience";
import {
  tafQuizAnswerableQuestionCount,
  tafQuizDisabledQuestionCount,
  tafQuizQuestionCount,
  tafQuizTests,
} from "@/lib/taf-quiz";

const tafQuizConfig: QuizBankConfig = {
  storageKey: "dew-scribe:taf-quiz:answers",
  idPrefix: "taf-quiz",
  tests: tafQuizTests,
  questionCount: tafQuizQuestionCount,
  answerableCount: tafQuizAnswerableQuestionCount,
  disabledCount: tafQuizDisabledQuestionCount,
  eyebrow: "Tafseer 102 / Tests 01-25",
  title: "Test the tafsir,",
  subtitle: "then return to the evidence.",
  intro: `Work through all ${tafQuizQuestionCount} TAF questions. The answer key combines recorded review markings with answers verified against the cleaned study notes and lecture transcripts.`,
  answerKeyFile: "TAF_questions.md",
  courseId: "taf",
  courseLabel: "Tafseer 101",
};

export function TafQuizExperience() {
  return <QuizBankExperience config={tafQuizConfig} />;
}
