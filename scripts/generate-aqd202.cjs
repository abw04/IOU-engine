// Generates src/lib/courses/aqd202.ts from the AQD 202 learning guide.
// Source of truth: ../2026-2/AQD/learning-guides/aqd202-guide.json (built from Lectures 1-10 in 2026-2/AQD/transcript).
// Regenerate with: pnpm run content:aqd202
const fs = require("fs");
const path = require("path");

const workspaceRoot = path.resolve(__dirname, "../..");
const guideFile = path.join(workspaceRoot, "2026-2", "AQD", "learning-guides", "aqd202-guide.json");
const outputFile = path.join(__dirname, "../src/lib/courses/aqd202.ts");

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

const sourceFor = (unit) => `AQD 202 · Lecture ${unit} (2026-2/AQD/transcript)`;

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
      throw new Error(`AQD 202 lecture ${unit} is missing "${key}"`);
    }
  }

  const quiz = entry.quiz.map((item, index) => {
    const order = seededOrder(item.options.length, unit * 31 + index * 7);
    const options = order.map((i) => item.options[i]);
    const correct = options.indexOf(item.answer);
    if (correct < 0) throw new Error(`Lecture ${unit} quiz ${index + 1}: answer not in options`);
    return {
      id: `aqd202-${pad(unit)}-q${index + 1}`,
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
    slug: `lecture-${unit}`,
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
      id: `aqd202-${pad(unit)}-card-${index + 1}`,
      front: card.front,
      back: card.back,
      source: sourceFor(unit),
      tags: ["aqd202", `lecture-${unit}`],
    })),
    quiz,
    keyTakeaway: entry.keyTakeaway,
    sourceTranscript: sourceFor(unit),
  };
});

const glossary = [
  ["Heresiology", "The study of the sects that broke away from Islam or changed it so much that the main body no longer accepts them.", [1]],
  ["Talbis Iblis", "The Devil's Deception, Ibn al-Jawzi's book exposing the devil's tactics, the course's base text.", [1, 2, 8]],
  ["Sunnah", "Literally a path; the Prophet's way as the Companions understood and practised it.", [1]],
  ["Jama'ah", "The main body of Muslims on the Prophet's way; the devil accompanies the one who is alone.", [1]],
  ["Bid'ah", "Something invented in the religion that did not exist before; it implies the perfected religion was incomplete.", [1]],
  ["Khawarij", "'Those who go out': the first sect to break away, rejecting the arbitration between 'Ali and Mu'awiyah.", [2, 3, 10]],
  ["Thul-Khuwaisarah", "The man who told the Prophet ﷺ to fear Allah over the division of gold; considered the first Khariji.", [2]],
  ["Tahkim", "The arbitration between 'Ali and Mu'awiyah after Siffin, with Abu Musa and 'Amr ibn al-'As as arbitrators.", [2, 10]],
  ["Haruriyyah", "Early name of the Khawarij, from Harura near Kufa, where they first camped.", [2]],
  ["Ash-Shurat", "'The vendors': what the Khawarij called themselves, as those who sold their souls for Allah.", [3]],
  ["Azariqah", "The extreme Kharijite sect of Nafi' ibn al-Azraq, who made the killing of other Muslims and their families lawful.", [3]],
  ["Isti'rad", "Political or religious murder of non-Kharijite Muslims and their families as apostates.", [3]],
  ["Ibadiyyah", "The moderate surviving Kharijite branch, mainly in Oman and Zanzibar.", [3]],
  ["Takfir", "Declaring a Muslim a disbeliever; for the Khawarij, any sin was enough.", [3, 10]],
  ["Shi'ah", "From sha'a, to spread: a faction; first used for supporters of both 'Ali and Mu'awiyah.", [4]],
  ["Ghulat", "Extremists: the Shiite sects that the Shia themselves regard as extreme.", [4, 5]],
  ["Ta'ziyah", "Condolence; for the Shia, the 10 Muharram procession and passion play for al-Husayn.", [4, 10]],
  ["Turbah", "A clay tablet from Karbala on which the Shia prostrate.", [4, 6]],
  ["Rafidah", "'Rejectors': the Shia who rejected Zayd ibn 'Ali for refusing to curse Abu Bakr and 'Umar.", [5, 10]],
  ["Zaydiyyah", "The followers of Zayd ibn 'Ali, mainly in Yemen; close to Sunnis and Hanafi fiqh.", [5]],
  ["Fadak", "An oasis the Prophet ﷺ received as fay'; Abu Bakr ruled that prophets leave charity, not inheritance.", [5]],
  ["Wilayat al-faqih", "Khomeini's 'rule of the jurist', standing in for the hidden imam.", [5, 8]],
  ["Imamah", "The Shiite doctrine of divinely appointed, infallible imams; the core difference with Sunnis.", [4, 6, 7, 10]],
  ["Wilayah", "Loyalty to the imams, made a pillar of Islam in al-Kafi.", [6, 10]],
  ["Al-Kafi", "Al-Kulayni's hadith collection, the most authoritative book of the Twelvers.", [6, 7]],
  ["Mushaf Fatimah", "A book the Shia say is three times the Qur'an, with not one letter of it.", [5, 6]],
  ["'Ismah", "Infallibility; the Shia claim the imams are sinless in thought, word and deed.", [7, 10]],
  ["Wilayah takwiniyyah", "'Creative' authority: the claim that the imam controls the universe.", [7, 10]],
  ["Taqiyyah", "Concealing one's belief; a fundamental belief among the Shia.", [4, 10]],
  ["Batiniyyah", "Sects that give texts hidden inner meanings to cancel the outward law.", [8, 9]],
  ["Usuli / Akhbari", "The two Twelver schools: Usulis reason to new rulings; Akhbaris apply narrated reports only.", [8]],
  ["Nizari / Musta'li", "The two Ismaili branches after al-Mustansir: Nizaris (later Aga Khanis) and Musta'lians (Bohras).", [8, 9]],
  ["Druze", "Followers of the claim that the Fatimid caliph al-Hakim was God incarnate.", [8, 9]],
  ["Hashshashin", "The Assassins of Alamut; the Crusaders' name from hashish users.", [8, 9]],
  ["Qaramitah", "An Ismaili offshoot that raided Makkah and took the Black Stone to al-Ahsa.", [9]],
].map(([term, definition, relatedLessons]) => ({ term, arabic: "", definition, relatedLessons }));

const metadata = {
  id: "aqd202",
  title: "Aqeedah 202",
  subtitle: `${lessons.length} lectures · Mislamic Sects`,
  description:
    "A lecture-grounded revision path through Aqeedah 202: how the Khawarij and the Shia broke away, what they believe, and the sects that grew out of them.",
  totalLessons: lessons.length,
  sourceUrl: "",
  arcs: [
    {
      label: "Sunnah and the Khawarij",
      range: "01–03",
      description: "Heresiology, Sunnah and bid'ah, the origin, beliefs and sects of the Khawarij",
    },
    {
      label: "The Shia and the imamate",
      range: "04–07",
      description: "Karbala, Ibn Saba, the Zaydis, Iran, imamology and the divine attributes given to the imams",
    },
    {
      label: "Ismailis and review",
      range: "08–10",
      description: "Usulis and Akhbaris, the Batiniyyah, Ismaili branches, the Druze, Assassins and Qaramitah, and a review",
    },
  ],
};

const course = `// Generated from the AQD 202 learning guide (2026-2/AQD/learning-guides/aqd202-guide.json).
// Regenerate with: pnpm run content:aqd202

import type { GlossaryEntry, Lesson } from "../types";

export const courseMetadata = ${JSON.stringify(metadata, null, 2)} as const;

export const lessons: Lesson[] = ${JSON.stringify(lessons, null, 2)};

export const glossary: GlossaryEntry[] = ${JSON.stringify(glossary, null, 2)};
`;

fs.writeFileSync(outputFile, course);
console.log(
  `Generated ${lessons.length} lessons, ${lessons.reduce((s, l) => s + l.cards.length, 0)} cards, ${lessons.reduce((s, l) => s + l.quiz.length, 0)} quiz questions and ${glossary.length} glossary terms at ${outputFile}`,
);
