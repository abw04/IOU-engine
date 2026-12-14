import { createFileRoute } from "@tanstack/react-router";
import { Had102QuizExperience } from "@/components/Had102QuizExperience";
import { had102QuizQuestionCount } from "@/lib/had102-quiz";

export const Route = createFileRoute("/course/had102/quiz")({
  head: () => ({
    meta: [
      { title: "Hadeeth 102 Quiz - IOU Revision Engine" },
      {
        name: "description",
        content: `Answer and review ${had102QuizQuestionCount} HAD 102 questions across 15 tests.`,
      },
    ],
  }),
  component: Had102QuizPage,
});

function Had102QuizPage() {
  return <Had102QuizExperience />;
}
