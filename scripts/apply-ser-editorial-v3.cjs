const fs = require("fs");
const path = require("path");

const editorial = require("./ser-editorial.cjs");
const courseFile = path.join(__dirname, "../src/lib/courses/ser.ts");
const source = fs.readFileSync(courseFile, "utf8");
const lessonsMatch = source.match(
  /export const lessons: Lesson\[\] = (\[[\s\S]*?\]);\r?\n\r?\nexport const glossary/,
);

if (!lessonsMatch) throw new Error("Could not locate the generated SER lessons array");

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const allSectionTitles = Object.values(editorial).flatMap((entry) =>
  entry.sections.map((section) => section.title),
);

const quizFor = (unit, entry) =>
  entry.sections.map((section, index) => {
    const description = section.body.split(/(?<=[.!?])\s+/)[0];
    const nearbyStart = allSectionTitles.indexOf(section.title) + entry.sections.length;
    const candidates = [
      section.title,
      ...entry.sections.map((candidate) => candidate.title),
      ...Array.from(
        { length: allSectionTitles.length },
        (_, offset) => allSectionTitles[(nearbyStart + offset) % allSectionTitles.length],
      ),
    ];
    const distinct = [...new Set(candidates)].slice(0, 4);
    const shift = (unit + index) % distinct.length;
    const options = [...distinct.slice(shift), ...distinct.slice(0, shift)];
    return {
      id: `ser-${String(unit).padStart(2, "0")}-q${index + 1}`,
      question: `Which Session ${unit} topic is best described here: ${description}`,
      options,
      correct: options.indexOf(section.title),
      explanation: `This describes “${section.title}.” ${section.body}`,
    };
  });

const existingLessons = Function(`"use strict"; return (${lessonsMatch[1]});`)();
const lessons = existingLessons.map((existing) => {
  const entry = editorial[existing.id];
  if (!entry) throw new Error(`Missing SER editorial guide for unit ${existing.id}`);
  if (entry.sections.length !== existing.learningSections.length) {
    throw new Error(`Section count mismatch in SER unit ${existing.id}`);
  }
  entry.sections.forEach((section, index) => {
    if (section.title !== existing.learningSections[index].title) {
      throw new Error(`Section title mismatch in SER unit ${existing.id}: ${section.title}`);
    }
  });

  return {
    ...existing,
    summary: entry.summary,
    learningSections: entry.sections,
    objectives: entry.sections.map((section) => `Explain ${section.title.toLowerCase()}.`),
    misconception: entry.misconception,
    keywords: [
      ...new Set(
        entry.sections
          .flatMap((section) => slugify(section.title).split("-"))
          .filter((word) => word.length > 3),
      ),
    ].slice(0, 8),
    cards: entry.sections.map((section, index) => ({
      id: `ser-${String(existing.id).padStart(2, "0")}-card-${index + 1}`,
      front: `What should you remember about “${section.title}”?`,
      back: section.body,
      source: `SER transcript · Session ${String(existing.id).padStart(2, "0")}`,
      tags: slugify(section.title).split("-").filter(Boolean).slice(0, 4),
    })),
    quiz: quizFor(existing.id, entry),
    keyTakeaway: entry.keyTakeaway,
  };
});

const replacement = `export const lessons: Lesson[] = ${JSON.stringify(lessons, null, 2)};\n\nexport const glossary`;
const updated = source.replace(lessonsMatch[0], replacement);
fs.writeFileSync(courseFile, updated, "utf8");
console.log(`Applied curated editorial content to ${lessons.length} SER lessons.`);
