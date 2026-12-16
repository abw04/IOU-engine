import { createFileRoute } from "@tanstack/react-router";
import { CourseHadithsExperience } from "@/components/CourseHadithsExperience";
import { had102Hadiths } from "@/lib/course-hadiths/had102";
import { getCourse } from "@/lib/course-data";

export const Route = createFileRoute("/course/had102/hadiths")({
  head: () => ({
    meta: [
      { title: "Hadeeth 102 — Hadiths and Verses — IOU Revision Engine" },
      {
        name: "description",
        content:
          "The hadiths studied in each Hadeeth 102 module, how the lectures use them, and the Qur'an verses the course cites.",
      },
      { property: "og:title", content: "Hadeeth 102 — Hadiths and Verses — IOU Revision Engine" },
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
  component: Had102HadithsPage,
});

function Had102HadithsPage() {
  const lessons = getCourse("had102")?.lessons ?? [];
  return (
    <CourseHadithsExperience
      courseId="had102"
      courseName="Hadeeth 102"
      title="Hadeeth 102 — Hadiths and Verses"
      lessons={lessons}
      hadiths={had102Hadiths}
    />
  );
}
