import { QuizBankExperience, type QuizBankConfig } from "@/components/QuizBankExperience";
import {
  had102QuizAnswerableQuestionCount,
  had102QuizDisabledQuestionCount,
  had102QuizQuestionCount,
  had102QuizTests,
} from "@/lib/had102-quiz";

const had102QuizConfig: QuizBankConfig = {
  storageKey: "dew-scribe:had102-quiz:answers",
  idPrefix: "had102-quiz",
  tests: had102QuizTests,
  questionCount: had102QuizQuestionCount,
  answerableCount: had102QuizAnswerableQuestionCount,
  disabledCount: had102QuizDisabledQuestionCount,
  eyebrow: "Hadeeth 102 / Tests 01-15",
  title: "Test the best,",
  subtitle: "then return to the hadith.",
  intro: `Work through all ${had102QuizQuestionCount} HAD 102 lecture-test questions. The answer key combines recorded review markings with answers verified against the module transcripts.`,
  answerKeyFile: "HAD102_questions.md",
  courseId: "had102",
  courseLabel: "Hadeeth 102",
};

export function Had102QuizExperience() {
  return <QuizBankExperience config={had102QuizConfig} />;
}
