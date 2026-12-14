import { createFileRoute } from "@tanstack/react-router";
import { MidtermStudyExperience } from "@/components/MidtermStudyExperience";
import { midtermStudies } from "@/lib/midterm-study";

export const Route = createFileRoute("/course/aqd202/midterm-study")({
  head: () => ({
    meta: [
      { title: "Aqeedah 202 Midterm Study — IOU Revision Engine" },
      {
        name: "description",
        content:
          "The 44 official Aqeedah 202 midterm study questions, with model answers from the lecture transcripts.",
      },
      { property: "og:title", content: "Aqeedah 202 Midterm Study — IOU Revision Engine" },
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
  component: Aqd202MidtermStudyPage,
});

function Aqd202MidtermStudyPage() {
  return <MidtermStudyExperience study={midtermStudies.aqd202} />;
}
