import { createFileRoute } from "@tanstack/react-router";
import {
  FinalStudyExperience,
  type FinalStudyExperienceConfig,
} from "@/components/FinalStudyExperience";
import { finalStudyQuestionCount, finalStudyTopics, getFinalStudyTopic } from "@/lib/final-study";

type StudySearch = {
  topic?: string;
};

const tafseerStudyConfig: FinalStudyExperienceConfig = {
  courseId: "taf",
  courseName: "Tafseer 101",
  studyTitle: "Final Study",
  storageNamespace: "taf-final-study",
  topics: finalStudyTopics,
  questionCount: finalStudyQuestionCount,
  getTopic: getFinalStudyTopic,
};

export const Route = createFileRoute("/course/taf/final-study")({
  validateSearch: (search: Record<string, unknown>): StudySearch => ({
    topic: typeof search.topic === "string" ? search.topic : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Tafseer Final Study — IOU Revision Engine" },
      {
        name: "description",
        content:
          "Study the ten final Tafseer 101 topics through layered explanations and teach-it-back review.",
      },
      { property: "og:title", content: "Tafseer Final Study — IOU Revision Engine" },
      {
        property: "og:description",
        content: "A focused, topic-by-topic study guide for the Tafseer 101 final material.",
      },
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
  component: TafseerFinalStudyPage,
});

function TafseerFinalStudyPage() {
  const { topic } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <FinalStudyExperience
      config={tafseerStudyConfig}
      topicSlug={topic}
      onTopicChange={(slug) => navigate({ search: { topic: slug } })}
    />
  );
}
