import { QuizBankExperience, type QuizBankConfig } from "@/components/QuizBankExperience";
import {
  aqd202QuizAnswerableQuestionCount,
  aqd202QuizDisabledQuestionCount,
  aqd202QuizQuestionCount,
  aqd202QuizTests,
} from "@/lib/aqd202-quiz";

const aqd202QuizConfig: QuizBankConfig = {
  storageKey: "dew-scribe:aqd202-quiz:answers",
  idPrefix: "aqd202-quiz",
  tests: aqd202QuizTests,
  questionCount: aqd202QuizQuestionCount,
  answerableCount: aqd202QuizAnswerableQuestionCount,
  disabledCount: aqd202QuizDisabledQuestionCount,
  eyebrow: "Aqeedah 202 / Tests 01-10",
  title: "Test the sects,",
  subtitle: "then return to the sources.",
  intro: `Work through all ${aqd202QuizQuestionCount} AQD 202 lecture-test questions. The answer key combines recorded review markings with answers verified against the lecture transcripts and course readings.`,
  answerKeyFile: "AQD202_questions.md",
  courseId: "aqd202",
  courseLabel: "Aqeedah 202",
};

export function Aqd202QuizExperience() {
  return <QuizBankExperience config={aqd202QuizConfig} />;
}
