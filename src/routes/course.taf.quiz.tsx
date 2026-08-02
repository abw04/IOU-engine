import { createFileRoute } from "@tanstack/react-router";
import { TafQuizExperience } from "@/components/TafQuizExperience";
import { tafQuizQuestionCount } from "@/lib/taf-quiz";

export const Route = createFileRoute("/course/taf/quiz")({
  head: () => ({
    meta: [
      { title: "Tafseer Quiz - IOU Revision Engine" },
      {
        name: "description",
        content: `Answer and review ${tafQuizQuestionCount} TAF questions across 25 tests.`,
      },
    ],
  }),
  component: TafQuizPage,
});

function TafQuizPage() {
  return <TafQuizExperience />;
}
