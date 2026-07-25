import { createFileRoute } from "@tanstack/react-router";
import {
  FinalStudyExperience,
  type FinalStudyExperienceConfig,
} from "@/components/FinalStudyExperience";
import {
  getHadeethFinalStudyTopic,
  hadeethFinalStudyQuestionCount,
  hadeethFinalStudyTopics,
} from "@/lib/hadeeth-final-study";

type StudySearch = {
  topic?: string;
};

const hadeethStudyConfig: FinalStudyExperienceConfig = {
  courseId: "had",
  courseName: "Hadeeth 101",
  studyTitle: "Final Study",
  storageNamespace: "had-final-study",
  topics: hadeethFinalStudyTopics,
  questionCount: hadeethFinalStudyQuestionCount,
  getTopic: getHadeethFinalStudyTopic,
};

export const Route = createFileRoute("/course/had/final-study")({
  validateSearch: (search: Record<string, unknown>): StudySearch => ({
    topic: typeof search.topic === "string" ? search.topic : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Hadeeth Final Study — IOU Revision Engine" },
      {
        name: "description",
        content:
          "Study all 44 Hadeeth 101 final questions through layered topic explanations and teach-it-back review.",
      },
      { property: "og:title", content: "Hadeeth Final Study — IOU Revision Engine" },
      {
        property: "og:description",
        content: "A focused, topic-by-topic study guide for the Hadeeth 101 final material.",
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
  component: HadeethFinalStudyPage,
});

function HadeethFinalStudyPage() {
  const { topic } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <FinalStudyExperience
      config={hadeethStudyConfig}
      topicSlug={topic}
      onTopicChange={(slug) => navigate({ search: { topic: slug } })}
    />
  );
}
