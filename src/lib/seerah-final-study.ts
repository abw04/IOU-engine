import type { FinalStudyConcept, FinalStudyQuestion, FinalStudyTopic } from "@/lib/final-study";
import { lessons } from "@/lib/courses/ser";

type SourceQuestion = FinalStudyQuestion & {
  unit: number;
  section?: number;
};

const questions: SourceQuestion[] = [
  {
    id: 1,
    unit: 16,
    section: 0,
    prompt: "What is the significance of the Initial Part of Al-Hudaybiyah?",
  },
  {
    id: 2,
    unit: 17,
    section: 0,
    prompt: "What comprises the Complementary Part of Al-Hudaybiyah?",
  },
  { id: 3, unit: 17, section: 1, prompt: "What were the Aftermaths of Al-Hudaybiyah?" },
  { id: 4, unit: 18, section: 0, prompt: "What are the Impact and Lessons of Al-Hudaybiyah?" },
  {
    id: 5,
    unit: 18,
    section: 1,
    prompt: "How did Da'wah Expansionism evolve after Al-Hudaybiyah?",
  },
  {
    id: 6,
    unit: 19,
    section: 0,
    prompt: "What characterized the Pre-Engagement Phase of Khaybar?",
  },
  { id: 7, unit: 19, section: 1, prompt: "What unfolded during the Engagement Phase of Khaybar?" },
  {
    id: 8,
    unit: 19,
    section: 2,
    prompt: "What were the Outcomes of Khaybar, and what were the Important Related Issues?",
  },
  { id: 9, unit: 20, prompt: "What events transpired Between Khaybar and the Conquest of Makkah?" },
  {
    id: 10,
    unit: 20,
    section: 0,
    prompt: "What marked the Return of Remaining Abyssinia Emigrants?",
  },
  { id: 11, unit: 20, section: 1, prompt: "Describe 'Umrah Al-Qada' (The Compensatory 'Umrah)." },
  {
    id: 12,
    unit: 20,
    section: 2,
    prompt: "What is known about the Marriage to Maymunah bint Al-Harith?",
  },
  { id: 13, unit: 20, section: 2, prompt: "What Military Operations occurred within this period?" },
  { id: 14, unit: 21, prompt: "How did the Great Conquest of Makkah unfold?" },
  { id: 15, unit: 21, section: 0, prompt: "What events characterized the Pre-Conquest Phase?" },
  { id: 16, unit: 21, section: 2, prompt: "What were the Impacts of the Great Conquest?" },
  { id: 17, unit: 22, prompt: "What transpired during the Battles of Hunayn and Ta'if?" },
  { id: 18, unit: 22, section: 0, prompt: "Describe the Pre-Hunayn Operations." },
  {
    id: 19,
    unit: 22,
    section: 1,
    prompt: "What were the events during the Battle of Hunayn and Ta'if?",
  },
  {
    id: 20,
    unit: 22,
    section: 2,
    prompt: "How were the War Gains distributed, and what happened during the Prophet's 'Umrah?",
  },
  { id: 21, unit: 23, prompt: "Provide insights into the Battle of Tabuk." },
  { id: 22, unit: 23, section: 0, prompt: "What were the Background and Preparations for Tabuk?" },
  { id: 23, unit: 24, section: 0, prompt: "What occurred On the Way to Tabuk?" },
  { id: 24, unit: 25, prompt: "What happened Between Tabuk and The Farewell Hajj?" },
  { id: 25, unit: 25, section: 0, prompt: "Give details of the Pilgrimage of Abu Bakr." },
  {
    id: 26,
    unit: 25,
    section: 2,
    prompt: "What was the significance of the Arrival of Delegations?",
  },
  { id: 27, unit: 26, section: 0, prompt: "What were the key events during The Farewell Hajj?" },
  {
    id: 28,
    unit: 26,
    section: 2,
    prompt: "How was the Mission Completed, and what marked The Final Departure?",
  },
  { id: 29, unit: 27, section: 0, prompt: "What events preceded The Prophet's Death?" },
  {
    id: 30,
    unit: 27,
    section: 1,
    prompt: "Can you elaborate on the Illness and Death of The Prophet?",
  },
  { id: 31, unit: 28, prompt: "Provide insights into the Household of The Prophet." },
  { id: 32, unit: 28, section: 0, prompt: "What is meant by A Human Messenger?" },
  { id: 33, unit: 29, section: 0, prompt: "What are the Ethics of The Prophet?" },
  { id: 34, unit: 29, section: 1, prompt: "Discuss the Virtues and Peculiarities of The Prophet." },
];

function lessonFor(unit: number) {
  const lesson = lessons.find((candidate) => candidate.id === unit);
  if (!lesson) throw new Error(`Missing SER lesson ${unit}`);
  return lesson;
}

function answerFor(question: SourceQuestion) {
  const lesson = lessonFor(question.unit);
  if (question.section !== undefined) {
    const section = lesson.learningSections[question.section];
    return section ? [section.body] : [lesson.summary];
  }
  return lesson.learningSections.map((section) => `${section.title}: ${section.body}`);
}

function conceptFor(unit: number, eyebrow: string): FinalStudyConcept {
  const lesson = lessonFor(unit);
  return {
    eyebrow,
    title: lesson.title,
    essential: lesson.summary,
    whyItMatters:
      "This episode belongs to a connected chronology. Its causes, evidence, immediate outcome, and later effects should be explained together rather than memorized as isolated facts.",
    details: lesson.learningSections.map((section) => `${section.title}: ${section.body}`),
    remember: lesson.coreTerms,
    confusion: lesson.misconception,
  };
}

type TopicDefinition = Omit<FinalStudyTopic, "questions" | "concepts"> & {
  questionIds: number[];
  conceptUnits: number[];
};

const definitions: TopicDefinition[] = [
  {
    slug: "al-hudaybiyah",
    title: "Al-Hudaybiyah",
    shortTitle: "Al-Hudaybiyah",
    number: "01",
    questionRange: "Questions 1–5",
    overview:
      "The journey, negotiations, treaty terms, aftermath, and strategic opening created by Al-Hudaybiyah.",
    questionIds: [1, 2, 3, 4, 5],
    conceptUnits: [16, 17, 18],
  },
  {
    slug: "khaybar",
    title: "The Battle of Khaybar",
    shortTitle: "Khaybar",
    number: "02",
    questionRange: "Questions 6–8",
    overview: "The preparation, engagement, outcomes, and related issues of the Khaybar campaign.",
    questionIds: [6, 7, 8],
    conceptUnits: [19],
  },
  {
    slug: "road-to-makkah",
    title: "Between Khaybar & Makkah",
    shortTitle: "Road to Makkah",
    number: "03",
    questionRange: "Questions 9–13",
    overview:
      "The Abyssinian return, compensatory Umrah, Maymunah's marriage, and operations before the conquest.",
    questionIds: [9, 10, 11, 12, 13],
    conceptUnits: [20],
  },
  {
    slug: "makkah-hunayn-taif",
    title: "Makkah, Hunayn & Ta'if",
    shortTitle: "Conquest & battles",
    number: "04",
    questionRange: "Questions 14–20",
    overview:
      "The conquest of Makkah and the campaigns, reversals, recovery, and distribution that followed.",
    questionIds: [14, 15, 16, 17, 18, 19, 20],
    conceptUnits: [21, 22],
  },
  {
    slug: "tabuk-and-delegations",
    title: "Tabuk & the Delegations",
    shortTitle: "Tabuk",
    number: "05",
    questionRange: "Questions 21–26",
    overview:
      "The difficult Tabuk expedition, its aftermath, Abu Bakr's Hajj, and the arrival of delegations.",
    questionIds: [21, 22, 23, 24, 25, 26],
    conceptUnits: [23, 24, 25],
  },
  {
    slug: "farewell-and-departure",
    title: "Farewell & Final Departure",
    shortTitle: "Farewell",
    number: "06",
    questionRange: "Questions 27–30",
    overview:
      "The Farewell Hajj, completion of the mission, final illness, death, response, and burial.",
    questionIds: [27, 28, 29, 30],
    conceptUnits: [26, 27],
  },
  {
    slug: "household-and-character",
    title: "Household & Character",
    shortTitle: "Household & ethics",
    number: "07",
    questionRange: "Questions 31–34",
    overview:
      "The Prophet as a human messenger, his household, ethics, virtues, and evidence-based peculiarities.",
    questionIds: [31, 32, 33, 34],
    conceptUnits: [28, 29],
  },
];

export const seerahFinalStudyTopics: FinalStudyTopic[] = definitions.map((definition) => ({
  slug: definition.slug,
  title: definition.title,
  shortTitle: definition.shortTitle,
  number: definition.number,
  questionRange: definition.questionRange,
  overview: definition.overview,
  questions: definition.questionIds.map((id) => {
    const question = questions.find((candidate) => candidate.id === id);
    if (!question) throw new Error(`Missing SER final-study question ${id}`);
    return { id: question.id, prompt: question.prompt, answer: answerFor(question) };
  }),
  concepts: definition.conceptUnits.map((unit) => conceptFor(unit, `Session ${unit}`)),
}));

export const seerahFinalStudyQuestionCount = seerahFinalStudyTopics.reduce(
  (count, topic) => count + topic.questions.length,
  0,
);

export function getSeerahFinalStudyTopic(slug: string | undefined) {
  return seerahFinalStudyTopics.find((topic) => topic.slug === slug);
}
