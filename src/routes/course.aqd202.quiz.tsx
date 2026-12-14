import { createFileRoute } from "@tanstack/react-router";
import { Aqd202QuizExperience } from "@/components/Aqd202QuizExperience";
import { aqd202QuizQuestionCount } from "@/lib/aqd202-quiz";

export const Route = createFileRoute("/course/aqd202/quiz")({
  head: () => ({
    meta: [
      { title: "Aqeedah 202 Quiz - IOU Revision Engine" },
      {
        name: "description",
        content: `Answer and review ${aqd202QuizQuestionCount} AQD 202 questions across 10 tests.`,
      },
    ],
  }),
  component: Aqd202QuizPage,
});

function Aqd202QuizPage() {
  return <Aqd202QuizExperience />;
}
