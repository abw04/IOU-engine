// Generates src/lib/courses/had102.ts from the HAD 102 learning guide.
// Source of truth: ../2026-2/HAD/learning-guides/had102-guide.json (built from Modules 1-15).
// Regenerate with: pnpm run content:had102
const fs = require("fs");
const path = require("path");

const workspaceRoot = path.resolve(__dirname, "../..");
const guideFile = path.join(workspaceRoot, "2026-2", "HAD", "learning-guides", "had102-guide.json");
const outputFile = path.join(__dirname, "../src/lib/courses/had102.ts");

const guide = JSON.parse(fs.readFileSync(guideFile, "utf8").replace(/^﻿/, ""));
const modules = Object.keys(guide)
  .map(Number)
  .sort((a, b) => a - b);

const pad = (n) => String(n).padStart(2, "0");
const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Deterministic shuffle so the correct option is not always first.
function seededOrder(length, seed) {
  const order = Array.from({ length }, (_, i) => i);
  let state = seed * 9301 + 49297;
  for (let i = order.length - 1; i > 0; i -= 1) {
    state = (state * 9301 + 49297) % 233280;
    const j = Math.floor((state / 233280) * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

const sourceFor = (unit) => `HAD 102 · Module ${unit} (2026-2/HAD)`;

const lessons = modules.map((unit) => {
  const entry = guide[String(unit)];
  const required = [
    "title",
    "summary",
    "keyTakeaway",
    "sections",
    "cards",
    "quiz",
    "misconception",
  ];
  for (const key of required) {
    if (!entry[key] || (Array.isArray(entry[key]) && entry[key].length === 0)) {
      throw new Error(`HAD 102 module ${unit} is missing "${key}"`);
    }
  }

  const quiz = entry.quiz.map((item, index) => {
    const order = seededOrder(item.options.length, unit * 31 + index * 7);
    const options = order.map((i) => item.options[i]);
    const correct = options.indexOf(item.answer);
    if (correct < 0) throw new Error(`Module ${unit} quiz ${index + 1}: answer not in options`);
    return {
      id: `had102-${pad(unit)}-q${index + 1}`,
      question: item.question,
      options,
      correct,
      explanation: item.explanation,
    };
  });

  return {
    id: unit,
    lessonId: unit,
    title: entry.title,
    slug: `module-${unit}`,
    url: "",
    summary: entry.summary,
    learningSections: entry.sections,
    objectives: entry.sections
      .slice(0, 3)
      .map(
        (section) => `Explain ${section.title.charAt(0).toLowerCase()}${section.title.slice(1)}.`,
      ),
    coreTerms: entry.coreTerms,
    misconception: entry.misconception,
    comparison: entry.comparison,
    workedCase: entry.workedCase,
    keywords: [
      ...new Set(
        entry.sections
          .flatMap((section) => slugify(section.title).split("-"))
          .filter((w) => w.length > 3),
      ),
    ].slice(0, 8),
    cards: entry.cards.map((card, index) => ({
      id: `had102-${pad(unit)}-card-${index + 1}`,
      front: card.front,
      back: card.back,
      source: sourceFor(unit),
      tags: ["had102", `module-${unit}`],
    })),
    quiz,
    keyTakeaway: entry.keyTakeaway,
    sourceTranscript: sourceFor(unit),
  };
});

const glossary = [
  [
    "The Best in Islam",
    "Dr. Bilal Philips' authenticated compilation of hadiths in which the Prophet ﷺ called something the best or better.",
    [1],
  ],
  [
    "Taqwa",
    "Consciousness of Allah; the core of good character and the purpose of fasting (2:183).",
    [1, 13, 15],
  ],
  ["Blessed sale", "A sale free from deception and dealing only in halal goods.", [1]],
  [
    "Fi sabilillah",
    "In Allah's path; historically understood as jihad, not preaching tours.",
    [2, 6],
  ],
  ["Khuluq", "Character; Ibn 'Abbas explained it in 68:4 as the religion itself.", [2, 3, 14]],
  ["Birr", "Righteousness, defined by the Prophet ﷺ as good character.", [3]],
  ["Sadaqah", "Voluntary charity beyond the obligatory zakah.", [4, 11, 12]],
  ["Sadaqah jariyah", "Ongoing charity that keeps benefiting, such as a well.", [4]],
  ["Upper hand", "The giver, who is better than the receiver.", [4]],
  [
    "Darurah",
    "Dire necessity where life or limb is threatened, permitting only what is needed of the haram.",
    [2, 4, 8],
  ],
  ["Riba", "Interest: an extra stipulated on a loan; cursed by Allah.", [4, 8]],
  ["Katam", "A Yemeni plant added to henna to darken it.", [5]],
  ["'Usfur", "A red-orange dye; garments dyed with it are prohibited for men.", [5]],
  [
    "Al-'Abadilah al-Arba'ah",
    "The four 'Abdullahs: Ibn 'Umar, Ibn 'Abbas, Ibn Mas'ud and Ibn 'Amr ibn al-'As.",
    [5],
  ],
  [
    "Bid'ah",
    "Innovation in religion; rejected because worship is only what is prescribed.",
    [5, 13],
  ],
  [
    "Wali",
    "Close friend or ally; the awliya' of Allah are the believers with taqwa (10:62–63).",
    [6, 13],
  ],
  ["Mursal", "A report whose Companion link is missing.", [6]],
  [
    "Hadir wa nadhir",
    "The Barelwi belief that the Prophet ﷺ is present and seeing everywhere; rejected.",
    [7],
  ],
  ["Days of Tashriq", "The 11th, 12th and 13th of Dhul-Hijjah after the Day of Sacrifice.", [7]],
  [
    "I'tikaf",
    "Secluding oneself in the masjid for worship, especially in the last ten nights of Ramadan.",
    [7],
  ],
  ["Dayn", "Debt; linked linguistically to submission and humiliation.", [8]],
  ["Fitrah", "The inborn disposition to recognise God.", [9]],
  ["Tayammum", "Dry purification with dust when water is unavailable.", [10]],
  ["Salat al-muwaddi'", "The farewell prayer: praying as if it were one's last.", [10, 11, 15]],
  ["Tahajjud", "Voluntary night prayer after sleep.", [10, 12]],
  ["Istighfar", "Seeking Allah's forgiveness; 'the soap of sinners'.", [11, 12]],
  ["Tawassul", "Seeking nearness in du'a; legitimate by one's own sincere deeds.", [11, 12]],
  ["Riya'", "Showing off in worship, which cancels a deed's value.", [12]],
  ["Karamat", "Miracles attributed to saints; not the definition of a wali.", [13]],
  ["Ighlaq", "Extreme anger that closes the mind; divorce in this state is not counted.", [14]],
  ["Ihsan", "Worshipping Allah as if you see Him, knowing that He sees you.", [13, 14, 15]],
].map(([term, definition, relatedLessons]) => ({ term, arabic: "", definition, relatedLessons }));

const metadata = {
  id: "had102",
  title: "Hadeeth 102",
  subtitle: `${lessons.length} modules · The Best of Islam`,
  description:
    "A module-grounded revision path through Hadeeth 102: the hadiths in which the Prophet ﷺ named the best character, earnings, charity, days, deeds and worship.",
  totalLessons: lessons.length,
  sourceUrl: "",
  arcs: [
    {
      label: "Character and wealth",
      range: "01–06",
      description:
        "Long life, earning, spending, charity, dyes and colours, companions and neighbours",
    },
    {
      label: "Days, debts and faith",
      range: "07–10",
      description: "Jumu'ah and the best days, repaying debts, faith in Allah, prayer and wudu",
    },
    {
      label: "Deeds and devotion",
      range: "11–15",
      description: "Consistent small deeds, the awliya', Islamic morality, and fasting with taqwa",
    },
  ],
};

const course = `// Generated from the HAD 102 learning guide (2026-2/HAD/learning-guides/had102-guide.json).
// Regenerate with: pnpm run content:had102

import type { GlossaryEntry, Lesson } from "../types";

export const courseMetadata = ${JSON.stringify(metadata, null, 2)} as const;

export const lessons: Lesson[] = ${JSON.stringify(lessons, null, 2)};

export const glossary: GlossaryEntry[] = ${JSON.stringify(glossary, null, 2)};
`;

fs.writeFileSync(outputFile, course);
console.log(
  `Generated ${lessons.length} lessons, ${lessons.reduce((s, l) => s + l.cards.length, 0)} cards, ${lessons.reduce((s, l) => s + l.quiz.length, 0)} quiz questions and ${glossary.length} glossary terms at ${outputFile}`,
);
