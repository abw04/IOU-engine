const fs = require("fs");
const path = require("path");

const workspaceRoot = path.resolve(__dirname, "../..");
const hadRoot = path.join(workspaceRoot, "HAD");
const editorialFile = path.join(hadRoot, "learning-guides", "had-editorial.json");
const learningDesignFile = path.join(hadRoot, "learning-guides", "had-learning-design.json");
const outputFile = path.join(__dirname, "../src/lib/courses/had.ts");

const read = (file) =>
  fs
    .readFileSync(file, "utf8")
    .replace(/^\uFEFF/, "")
    .replace(/\r\n/g, "\n");

const editorial = JSON.parse(read(editorialFile));
const learningDesign = JSON.parse(read(learningDesignFile));

for (let unit = 1; unit <= 30; unit += 1) {
  const entry = editorial[String(unit)];
  if (
    !entry?.title ||
    !entry.summary ||
    !entry.keyTakeaway ||
    !Array.isArray(entry.sections) ||
    entry.sections.length < 3
  ) {
    throw new Error(`Missing editorial guide content for HAD unit ${unit}`);
  }
  const design = learningDesign[String(unit)];
  if (
    !design?.misconception ||
    !design.comparison?.title ||
    !Array.isArray(design.comparison.columns) ||
    !Array.isArray(design.comparison.rows) ||
    !design.workedCase?.title ||
    !design.workedCase.prompt ||
    !design.workedCase.analysis ||
    !design.workedCase.principle
  ) {
    throw new Error(`Missing learning-design content for HAD unit ${unit}`);
  }
  const transcript = path.join(hadRoot, `U${String(unit).padStart(2, "0")}.md`);
  if (!fs.existsSync(transcript)) throw new Error(`Missing HAD transcript: ${transcript}`);
}

const sourceLabel = (unit) => `HAD transcript · Unit ${String(unit).padStart(2, "0")}`;
const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const coreTermsByUnit = {
  1: ["Hadith", "Sunnah", "khabar", "athar"],
  2: ["Hadith", "Sunnah", "sahifah", "riwayah"],
  3: ["sahifah", "tadwin", "tasnif", "musannaf", "musnad"],
  4: ["tahammul", "sama", "qira'ah", "ijazah", "munawalah"],
  5: ["sanad", "isnad", "matn", "ittisal"],
  6: ["sahih", "adalah", "dabt", "shudhudh", "illah"],
  7: ["hasan", "sahih li-dhatihi", "hasan li-dhatihi", "hasan li-ghayrihi"],
  8: ["da'if", "muallaq", "inqita", "sighat al-jazm"],
  9: ["muallaq", "mursal", "Tabi'i", "ittisal"],
  10: ["munqati", "mu'dal", "tadlis al-isnad", "tadlis al-taswiyah"],
  11: ["mudallis", "irsal khafi", "mawdu", "wad'"],
  12: ["mawdu", "wadda", "zandaqah", "qassas"],
  13: ["mutaba'at", "shawahid", "Isra'iliyyat", "takhrij"],
  14: ["mukhtalif al-hadith", "al-jam'", "naskh", "tarjih", "tawaqquf"],
  15: ["naqd al-hadith", "jarh wa ta'dil", "muqaranah", "illah"],
  16: ["tabaqat", "continuity", "teacher-student contact", "mutawatir"],
  17: ["mutawatir lafzi", "mutawatir ma'nawi", "ahad", "route count"],
  18: ["ahad", "reliable individual transmission", "burden of proof", "Companion practice"],
  19: ["ahad", "mashhur", "aziz", "gharib", "gharib mutlaq", "gharib nisbi"],
  20: ["ahad", "narrator practice", "widespread need", "Madinan practice"],
  21: ["musnad", "Musnad Ahmad", "collection architecture", "report-level grading"],
  22: ["musannaf", "sahih collection", "Sahih al-Bukhari", "compiler conditions"],
  23: ["Sahih al-Bukhari", "Sahih Muslim", "Sahihayn", "Sunan Abi Dawud"],
  24: ["jami", "Jami al-Tirmidhi", "hasan sahih", "al-Sunan al-Kubra", "al-Sunan al-Sughra"],
  25: ["al-Sunan al-Sughra", "Sunan Ibn Majah", "Kutub al-Sittah", "canonization"],
  26: ["sunan", "biographical dictionary", "narrator identification", "al-Isabah"],
  27: ["tarikh", "Tarikh Baghdad", "Tarikh Dimashq", "rihlah fi talab al-ilm"],
  28: ["women hadith scholars", "ijazah", "Karimah al-Marwaziyyah", "public teaching"],
  29: ["Musa", "al-Khidr", "rihlah fi talab al-ilm", "inshallah"],
  30: ["Musa", "al-Khidr", "scholarly restraint", "sincerity"],
};

const objectiveFor = (title) => {
  const normalized = title.replace(/^(the|a|an)\s+/i, "").replace(/\.$/, "");
  return `Explain ${normalized.charAt(0).toLowerCase()}${normalized.slice(1)}.`;
};

const quizFor = (unit, entry) =>
  entry.sections.map((section, index) => {
    const description = section.body.split(/(?<=[.!?])\s+/)[0];
    const shift = (unit + index) % entry.sections.length;
    const options = [...entry.sections.slice(shift), ...entry.sections.slice(0, shift)].map(
      (candidate) => candidate.title,
    );
    return {
      id: `had-${String(unit).padStart(2, "0")}-q${index + 1}`,
      question: `Which Module ${unit} concept is best described here: ${description}`,
      options,
      correct: options.indexOf(section.title),
      explanation: `This describes “${section.title}.” ${section.body}`,
    };
  });

const lessons = Object.entries(editorial).map(([unitKey, entry]) => {
  const unit = Number(unitKey);
  const design = learningDesign[unitKey];
  const cards = entry.sections.map((section, index) => ({
    id: `had-${String(unit).padStart(2, "0")}-card-${index + 1}`,
    front: `What should you remember about “${section.title}”?`,
    back: section.body,
    source: sourceLabel(unit),
    tags: slugify(section.title).split("-").filter(Boolean).slice(0, 4),
  }));

  return {
    id: unit,
    lessonId: unit,
    title: entry.title,
    slug: `lecture-${unit}`,
    url: "",
    summary: entry.summary,
    learningSections: entry.sections,
    objectives: entry.sections.slice(0, 3).map((section) => objectiveFor(section.title)),
    coreTerms: coreTermsByUnit[unit],
    misconception: design.misconception,
    comparison: design.comparison,
    workedCase: design.workedCase,
    keywords: [
      ...new Set(
        entry.sections
          .flatMap((section) => slugify(section.title).split("-"))
          .filter((word) => word.length > 3),
      ),
    ].slice(0, 8),
    cards,
    quiz: quizFor(unit, entry),
    keyTakeaway: entry.keyTakeaway,
    sourceTranscript: `../../../../HAD/U${String(unit).padStart(2, "0")}.md`,
  };
});

const glossary = [
  ["Hadith", "A transmitted report preserving what is attributed to the Prophet ﷺ.", [1, 2]],
  [
    "Sunnah",
    "The Prophet's way, including his statements, actions, approvals, qualities, and example.",
    [1, 2],
  ],
  ["Sahifah", "An early personal written sheet or collection of hadith.", [2, 3]],
  ["Tahammul", "The recognized methods by which a student receives hadith from a teacher.", [4]],
  ["Sama", "Directly hearing a teacher recite hadith.", [4]],
  ["Ijazah", "A teacher's authorization for a student to transmit specified material.", [4, 28]],
  ["Isnad", "The chain or act of attributing a report through its transmitters.", [5]],
  ["Matn", "The wording or content of a hadith after its chain.", [5]],
  [
    "Sahih",
    "A report with a continuous chain of upright, precise narrators, free from contradiction and hidden defects.",
    [6],
  ],
  ["Hasan", "An acceptable report whose narrator precision is below the level of sahih.", [7]],
  ["Da'if", "A weak report that fails one or more conditions of acceptance.", [8]],
  [
    "Muallaq",
    "A report missing one or more narrators from the compiler's end of the chain.",
    [8, 9],
  ],
  [
    "Mursal",
    "A Successor's direct attribution of a report to the Prophet ﷺ without naming the intermediary.",
    [9, 10],
  ],
  ["Munqati", "A report with a break somewhere in its chain.", [10]],
  ["Mu'dal", "A report missing two or more consecutive narrators.", [10]],
  ["Tadlis", "Concealing a transmission defect through ambiguous wording or omission.", [10, 11]],
  ["Mawdu", "A fabricated report falsely attributed to the Prophet ﷺ.", [11, 12, 13]],
  [
    "Mutabaat",
    "Supporting routes used to corroborate an existing report rather than stand alone.",
    [13],
  ],
  [
    "Mukhtalif al-Hadith",
    "The study of hadith that appear to conflict and the methods used to reconcile them.",
    [14],
  ],
  [
    "Naskh",
    "Abrogation established when reliable chronology shows that a later ruling replaced an earlier one.",
    [14],
  ],
  ["Jarh wa Ta'dil", "Critical evaluation of narrators' reliability and precision.", [15, 16]],
  [
    "Tabaqat",
    "Generational groupings based on period, teachers, students, and scholarly contact.",
    [16, 26, 27, 28],
  ],
  [
    "Mutawatir",
    "A report transmitted through sufficiently numerous independent routes to yield certainty.",
    [16, 17],
  ],
  ["Mutawatir lafzi", "Mass transmission of substantially the same wording.", [17]],
  [
    "Mutawatir ma'nawi",
    "Numerous reports whose different wordings establish a shared meaning.",
    [17],
  ],
  ["Ahad", "A report that does not reach the numerical level of mutawatir.", [17, 18, 19, 20]],
  [
    "Mashhur",
    "An ahad report transmitted through three or more routes at a relevant level without reaching mutawatir.",
    [19],
  ],
  ["Aziz", "An ahad report with at least two narrators at a relevant level of the chain.", [19]],
  ["Gharib", "A report with only one narrator at some point in its chain.", [19]],
  ["Gharib mutlaq", "A gharib report whose singularity begins at the origin of the chain.", [19]],
  [
    "Gharib nisbi",
    "A report whose singularity is relative to a place, teacher, or narrator quality.",
    [19],
  ],
  ["Musnad", "A collection arranged by Companion narrator.", [21]],
  [
    "Musnad Ahmad",
    "Ahmad ibn Hanbal's large collection arranged primarily by Companion narrator; inclusion is not a blanket sahih grade.",
    [21],
  ],
  [
    "Musannaf",
    "A topical collection often containing Prophetic reports and statements of early Muslims.",
    [22],
  ],
  [
    "Sahih al-Bukhari",
    "Muhammad ibn Isma'il al-Bukhari's rigorously selected collection with juristic chapter headings.",
    [22, 23, 24, 25],
  ],
  [
    "Sahih Muslim",
    "Muslim ibn al-Hajjaj's rigorously selected collection, noted for grouping a report's routes.",
    [23, 24, 25],
  ],
  ["Sahihayn", "Sahih al-Bukhari and Sahih Muslim together.", [22, 23, 25]],
  ["Sunan", "A hadith collection usually arranged by legal chapters.", [23, 24, 25, 26]],
  [
    "Sunan Abi Dawud",
    "Abu Dawud al-Sijistani's legal hadith collection, whose reports have varied grades.",
    [23, 24, 25, 26],
  ],
  [
    "Jami al-Tirmidhi",
    "Muhammad ibn Isa al-Tirmidhi's broad collection combining reports, grades, route notes, and juristic practice.",
    [24, 25, 26],
  ],
  ["Al-Sunan al-Kubra", "Ahmad ibn Shu'ayb al-Nasa'i's larger Sunan collection.", [24, 25, 26]],
  [
    "Al-Sunan al-Sughra",
    "Al-Nasa'i's selected Sunan collection, also known as al-Mujtaba and commonly counted among the six books.",
    [24, 25, 26],
  ],
  [
    "Sunan Ibn Majah",
    "Muhammad ibn Yazid Ibn Majah's legal collection, which includes reports of varied grades.",
    [25, 26],
  ],
  ["Kutub al-Sittah", "The six major Sunni hadith collections.", [25]],
  ["Tarikh", "A biographical history, often organized around a city or region.", [26, 27]],
  [
    "Biographical dictionary",
    "A reference work recording narrator identities, teachers, students, dates, travel, and critical judgments.",
    [26, 27, 28],
  ],
  [
    "Narrator identification",
    "Resolving a narrator's identity through teachers, students, dates, place, and nisbah before evaluation.",
    [16, 26, 27, 28],
  ],
  [
    "Report-level grading",
    "Evaluating a particular chain and wording instead of assigning a blanket grade from its collection.",
    [21, 22, 23, 24, 25, 26],
  ],
  [
    "Rihlah fi talab al-ilm",
    "Travel undertaken to hear, verify, and transmit knowledge.",
    [3, 27, 28, 29],
  ],
  [
    "Scholarly restraint",
    "Withholding a premature conclusion while seeking evidence and qualified explanation.",
    [29, 30],
  ],
].map(([term, definition, relatedLessons]) => ({
  term,
  arabic: "",
  definition,
  relatedLessons,
}));

const metadata = {
  id: "had",
  title: "Hadeeth 101",
  subtitle: "30 modules · Prophetic narration and hadith sciences",
  description:
    "A transcript-grounded revision path through Hadeeth 101: preservation, transmission, grading, evidentiary authority, the major collections, and the scholars who carried them.",
  totalLessons: 30,
  sourceUrl: "",
  arcs: [
    {
      label: "Transmission and grading",
      range: "01–13",
      description:
        "Hadith authority, preservation, isnad, authenticity, weak reports, and fabrication",
    },
    {
      label: "Criticism and authority",
      range: "14–20",
      description: "Reconciling reports, narrator criticism, mutawatir, ahad, and legal evidence",
    },
    {
      label: "Books and scholars",
      range: "21–30",
      description:
        "Major collections, biographical dictionaries, women scholars, and seeking knowledge",
    },
  ],
};

const course = `// Generated from the HAD transcripts and curated editorial study guides.
// Regenerate with: pnpm run content:had

import type { GlossaryEntry, Lesson } from "../types";

export const courseMetadata = ${JSON.stringify(metadata, null, 2)} as const;

export const lessons: Lesson[] = ${JSON.stringify(lessons, null, 2)};

export const glossary: GlossaryEntry[] = ${JSON.stringify(glossary, null, 2)};
`;

fs.writeFileSync(outputFile, course);
console.log(
  `Generated ${lessons.length} lessons, ${lessons.reduce((sum, lesson) => sum + lesson.cards.length, 0)} revision cards, and ${glossary.length} glossary terms at ${outputFile}`,
);
