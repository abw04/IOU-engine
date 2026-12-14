import { createFileRoute } from "@tanstack/react-router";
import { MidtermStudyExperience } from "@/components/MidtermStudyExperience";
import { midtermStudies } from "@/lib/midterm-study";

export const Route = createFileRoute("/course/had102/midterm-study")({
  head: () => ({
    meta: [
      { title: "Hadeeth 102 Midterm Study — IOU Revision Engine" },
      {
        name: "description",
        content:
          "The 50 official Hadeeth 102 midterm study questions, with model answers from the module PDFs.",
      },
      { property: "og:title", content: "Hadeeth 102 Midterm Study — IOU Revision Engine" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  component: Had102MidtermStudyPage,
});

function Had102MidtermStudyPage() {
  return <MidtermStudyExperience study={midtermStudies.had102} />;
}
