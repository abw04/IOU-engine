import { createFileRoute } from "@tanstack/react-router";
import {
  FinalStudyExperience,
  type FinalStudyExperienceConfig,
} from "@/components/FinalStudyExperience";
import {
  getSeerahFinalStudyTopic,
  seerahFinalStudyQuestionCount,
  seerahFinalStudyTopics,
} from "@/lib/seerah-final-study";

type StudySearch = { topic?: string };

const seerahStudyConfig: FinalStudyExperienceConfig = {
  courseId: "ser",
  courseName: "Seerah 201",
  studyTitle: "Final Study",
  storageNamespace: "ser-final-study",
  topics: seerahFinalStudyTopics,
  questionCount: seerahFinalStudyQuestionCount,
  getTopic: getSeerahFinalStudyTopic,
};

export const Route = createFileRoute("/course/ser/final-study")({
  validateSearch: (search: Record<string, unknown>): StudySearch => ({
    topic: typeof search.topic === "string" ? search.topic : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Seerah Final Study — IOU Revision Engine" },
      {
        name: "description",
        content:
          "Study all 34 Seerah 201 final questions through transcript-grounded explanations and teach-it-back review.",
      },
    ],
  }),
  component: SeerahFinalStudyPage,
});

function SeerahFinalStudyPage() {
  const { topic } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <FinalStudyExperience
      config={seerahStudyConfig}
      topicSlug={topic}
      onTopicChange={(slug) => navigate({ search: { topic: slug } })}
    />
  );
}
