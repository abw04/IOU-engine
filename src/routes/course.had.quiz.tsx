import { createFileRoute } from "@tanstack/react-router";
import { HadeethQuizExperience } from "@/components/HadeethQuizExperience";
import { hadeethQuizQuestionCount } from "@/lib/hadeeth-quiz";

export const Route = createFileRoute("/course/had/quiz")({
  head: () => ({
    meta: [
      { title: "Hadeeth Quiz - IOU Revision Engine" },
      {
        name: "description",
        content: `Answer and review all ${hadeethQuizQuestionCount} HAD questions across 30 modules.`,
      },
    ],
  }),
  component: HadeethQuizPage,
});

function HadeethQuizPage() {
  return <HadeethQuizExperience />;
}
