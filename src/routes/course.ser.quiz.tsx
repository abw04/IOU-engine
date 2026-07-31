import { createFileRoute } from "@tanstack/react-router";
import { SeerahQuizExperience } from "@/components/SeerahQuizExperience";
import { seerahQuizQuestionCount } from "@/lib/seerah-quiz";

export const Route = createFileRoute("/course/ser/quiz")({
  head: () => ({
    meta: [
      { title: "Seerah Quiz - IOU Revision Engine" },
      {
        name: "description",
        content: `Answer and review all ${seerahQuizQuestionCount} screenshot questions across 30 modules.`,
      },
    ],
  }),
  component: SeerahQuizPage,
});

function SeerahQuizPage() {
  return <SeerahQuizExperience />;
}
