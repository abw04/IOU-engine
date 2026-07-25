const fs = require("fs");
const path = require("path");

const workspaceRoot = path.resolve(__dirname, "../..");
const tafRoot = path.join(workspaceRoot, "TAF");
const examRoot = path.join(workspaceRoot, "exam-prep", "TAF");
const outputFile = path.join(__dirname, "../src/lib/courses/taf.ts");
const editorialFile = path.join(tafRoot, "learning-guides", "taf-editorial.json");

const read = (file) =>
  fs
    .readFileSync(file, "utf8")
    .replace(/^\uFEFF/, "")
    .replace(/\r\n/g, "\n");
const normalize = (value) => value.replace(/\r\n/g, "\n").trim();
const canonicalizePresentation = (value) =>
  value
    .replace(/\bTafseer Bil Riwaayah\b/g, "tafsir bil-riwayah")
    .replace(/\bTafsir Bil Riwaayah\b/g, "tafsir bil-riwayah")
    .replace(/\bTafseer Bid Diraayah\b/g, "tafsir bil-dirayah")
    .replace(/\bTafsir Bid Diraayah\b/g, "tafsir bil-dirayah")
    .replace(/\bTafseer\b/g, "tafsir")
    .replace(/\bQuranic\b/g, "Qur'anic")
    .replace(/\bQuran\b/g, "Qur'an")
    .replace(/\bQur[’']an\b/g, "Qur'an")
    .replace(/\bAt-Tabari\b/g, "al-Tabari")
    .replace(/\bAs-Suyuti\b/g, "al-Suyuti")
    .replace(/\bAs-Saboonee\b/g, "Muhammad Ali al-Sabuni")
    .replace(/\bAl-Kashshaaf\b/g, "al-Kashshaf")
    .replace(/\bAr-Razi\b/g, "Fakhr al-Din al-Razi")
    .replace(/\bIshaaree\b/g, "ishari")
    .replace(/\bShi'ite\b/g, "Twelver Shia")
    .replace(/\bIsraa'iliyaat\b/g, "Israa'iliyyat")
    .replace(/\bAl-(Tabari|Suyuti|Zamakhshari|Jassas|Kashshaf|Jami|Itqan|Shaykh)\b/g, "al-$1");

const canonicalizeEditorial = (value) => {
  if (typeof value === "string") return canonicalizePresentation(value);
  if (Array.isArray(value)) return value.map(canonicalizeEditorial);
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [key, canonicalizeEditorial(child)]),
    );
  return value;
};

const sourceForUnit = (unit) => {
  if (unit <= 22)
    return path.join(tafRoot, "study-notes", `${String(unit).padStart(2, "0")} study notes.md`);
  return path.join(tafRoot, unit === 23 ? "U23_cleaned.md" : `U${unit} study notes.md`);
};

const editorial = canonicalizeEditorial(JSON.parse(read(editorialFile)));
for (let unit = 1; unit <= 25; unit += 1) {
  const entry = editorial[String(unit)];
  if (
    !entry?.summary ||
    !entry.keyTakeaway ||
    !Array.isArray(entry.sections) ||
    entry.sections.length === 0
  ) {
    throw new Error("Missing editorial guide content for TAF unit " + unit);
  }
}

const transcriptForUnit = (unit) =>
  path.join(
    tafRoot,
    "transcript",
    unit <= 22 ? `${String(unit).padStart(2, "0")}.md` : `U${unit}.md`,
  );

const titleFrom = (text, unit) => {
  const heading = text.match(/^#\s+(.+)$/m)?.[1] ?? `Lecture ${unit}`;
  const colon = heading.indexOf(":");
  return canonicalizePresentation(
    normalize(colon >= 0 ? heading.slice(colon + 1) : heading)
      .replace(/^Study Notes:\s*/i, "")
      .replace(/^Lecture\s+\d+\s*/i, "")
      .trim(),
  );
};

const extractSections = (text) => {
  const sections = [];
  let current = null;
  for (const line of text.split("\n")) {
    const heading = line.match(/^(##|###)\s+(.+)$/);
    if (heading) {
      if (current && current.body.trim())
        sections.push({ title: current.title, body: current.body });
      current = { title: heading[2].trim(), body: "" };
      continue;
    }
    if (current) current.body += `${line}\n`;
  }
  if (current && current.body.trim()) sections.push({ title: current.title, body: current.body });
  return sections
    .map((section) => ({
      ...section,
      title: section.title.replace(/^Chronological lecture notes$/i, "Lecture summary"),
      body: normalize(section.body)
        .replace(/^\s*Source:.*\n?/im, "")
        .replace(/^This document reshapes.*\n?/im, "")
        .replace(/^Alhamdulillah\.\s*/i, "")
        .replace(/^(?:Muhammad and\s+)?welcome to[\s\S]*?[.?!]\s*/i, "")
        .trim(),
    }))
    .filter((section) => !/^(Aim and scope|Review points)$/i.test(section.title))
    .filter((section) => section.body.length > 0);
};

const firstParagraphs = (text, maxLength = 900) => {
  const cleaned = normalize(text)
    .replace(/^Source:.*\n?/im, "")
    .replace(/^This document reshapes.*\n?/im, "")
    .replace(/^Alhamdulillah\.\s*/i, "")
    .replace(/^(?:Muhammad and\s+)?welcome to[\s\S]*?[.?!]\s*/i, "")
    .replace(/\n{3,}/g, "\n\n");
  if (cleaned.length <= maxLength) return cleaned;
  const cutoff = cleaned.lastIndexOf(".", maxLength);
  return `${cleaned.slice(0, cutoff > 200 ? cutoff + 1 : maxLength).trim()}…`;
};

const sourceLabel = (unit) => `TAF transcript · Unit ${String(unit).padStart(2, "0")}`;
const parseUnit = (source) => Number(source.match(/transcript\/(?:U)?(\d+)\.md/)?.[1] ?? 0);

const rawCards = [
  ...JSON.parse(read(path.join(examRoot, "midterm-cards.json"))),
  ...JSON.parse(read(path.join(examRoot, "cards.json"))),
];

const extraCards = [
  {
    id: "taf-mid-000",
    prompt: "What does Ulum al-Qur'an refer to?",
    answer:
      "The connected disciplines used to understand the Qur'an, including revelation, preservation, language, context, recitation, and tafsir.",
    source: "../../TAF/transcript/01.md",
    tags: ["ulum-al-quran", "foundations"],
  },
];

const cardsByUnit = new Map();
for (const card of [...extraCards, ...rawCards]) {
  const unit = parseUnit(card.source);
  if (!cardsByUnit.has(unit)) cardsByUnit.set(unit, []);
  cardsByUnit.get(unit).push({
    id: card.id,
    front: canonicalizePresentation(card.prompt),
    back: canonicalizePresentation(card.answer),
    source: sourceLabel(unit),
    tags: (card.tags ?? []).map((tag) => canonicalizePresentation(tag).toLowerCase()),
  });
}

const glossary = [
  [
    "Ulum al-Qur'an",
    "The disciplines that support understanding the Qur'an: revelation, preservation, language, context, recitation, and interpretation.",
    [1, 3, 4, 5],
  ],
  [
    "Wahy",
    "Allah's special communication of guidance to a prophet or messenger by a non-ordinary means.",
    [2],
  ],
  [
    "tafsir bil-riwayah",
    "Interpretation based primarily on transmitted reports from the Qur'an, Prophet, Companions, and early generations.",
    [5, 14, 15, 16],
  ],
  [
    "tafsir bil-dirayah",
    "Qualified interpretation using language, context, and reasoning while remaining grounded in revelation.",
    [5, 17],
  ],
  [
    "Asbab al-Nuzul",
    "The circumstances or events connected with the revelation of a verse or passage.",
    [6],
  ],
  [
    "Makki and Madani",
    "A classification based on whether revelation came before or after the Hijrah.",
    [7],
  ],
  [
    "Naskh",
    "Abrogation: a later revealed ruling or text superseding an earlier one under established conditions.",
    [8],
  ],
  [
    "Mutlaq",
    "An unrestricted expression whose wording does not itself impose a qualification.",
    [9],
  ],
  ["Aam", "A general expression that covers members of a class or category.", [9]],
  [
    "Muhkam",
    "Clear, decisive wording whose intended meaning is accessible and not dependent on unresolved ambiguity.",
    [10],
  ],
  [
    "Mutashabih",
    "Wording whose full reality or precise meaning is not immediately accessible.",
    [10],
  ],
  ["Haqiqah", "The established or literal meaning of an expression.", [11]],
  ["Majaz", "A non-original meaning indicated by a relationship and contextual evidence.", [11]],
  [
    "Israa'iliyyat",
    "Reports from earlier communities that must be accepted, rejected, or suspended according to Qur'an and Sunnah.",
    [14, 15],
  ],
  [
    "isnad",
    "The named chain through which a report is transmitted, distinct from the report's wording.",
    [14, 15, 16, 24],
  ],
  [
    "athar",
    "A transmitted report, often from a Companion or another early authority.",
    [14, 15, 16],
  ],
  [
    "marwiyyat",
    "A body or compilation of transmitted narrations, without implying that every report is authentic.",
    [14, 15, 16],
  ],
  [
    "tarjih",
    "The disciplined weighing of competing interpretations or evidence to identify the stronger view.",
    [15, 16, 17, 18],
  ],
  [
    "tafsir bil-ra'y",
    "Tafsir involving reasoned judgment, which may be qualified or blameworthy depending on its method and evidence.",
    [17],
  ],
  [
    "tadabbur",
    "Attentive reflection on the Qur'an's meanings and guidance, not automatically a formal tafsir claim.",
    [17, 21],
  ],
  [
    "fiqhi tafsir",
    "Tafsir focused on deriving and explaining legal rulings from Qur'anic evidence.",
    [18],
  ],
  [
    "Ahkam al-Qur'an",
    "The common title for tafsir focused on extracting legal rulings from the Qur'an.",
    [18],
  ],
  ["madhhab", "A recognized school of Islamic legal interpretation, not a sect.", [18]],
  ["istinbat", "Disciplined derivation of a ruling or implication from evidence.", [18]],
  [
    "usul al-fiqh",
    "The principles that govern legal interpretation and connect Qur'anic evidence to rulings.",
    [18],
  ],
  [
    "Sufi tafsir",
    "Interpretive approaches associated with diverse Sufi spiritual traditions rather than one uniform method.",
    [19],
  ],
  [
    "ishari tafsir",
    "A symbolic or spiritual indication that may be accepted only when it does not contradict the clear meaning or Sharia.",
    [19],
  ],
  [
    "batin",
    "An inward or hidden dimension claimed for a text, contrasted with its zahir or apparent meaning.",
    [19],
  ],
  [
    "wahdat al-wujud",
    "A metaphysical doctrine associated in this course with Ibn al-Arabi's interpretive framework.",
    [19],
  ],
  [
    "Shia tafsir",
    "Qur'anic interpretation shaped by Shia sources and doctrines, especially authority attributed to the Imams.",
    [20],
  ],
  ["Imamate", "The doctrine of divinely guided leadership central to Twelver Shia thought.", [20]],
  ["thematic unity", "Study of how the parts of a passage or surah form a coherent whole.", [21]],
  ["munasabah", "Study of relationships and correspondence between verses or surahs.", [21]],
  [
    "topical tafsir",
    "Gathering relevant verses from across the Qur'an to study one subject comprehensively.",
    [21],
  ],
  [
    "activist tafsir",
    "An approach that presents the Qur'an as a guide for transforming individuals, communities, and society.",
    [22],
  ],
  [
    "harakah",
    "Organized Islamic movement or movement-oriented activity in the context of activist tafsir.",
    [22],
  ],
  [
    "scientific tafsir",
    "An approach that relates Qur'anic interpretation to scientific knowledge, with caution about changing theories.",
    [23],
  ],
  ["ayat kawniyyah", "Passages or signs that direct attention to the created order.", [23]],
  [
    "concordism",
    "Reading a modern scientific theory into scripture as the verse's intended meaning.",
    [23],
  ],
  [
    "modernism",
    "Interpretive approaches that respond to modern intellectual conditions and distinguish universal principles from historical applications.",
    [24],
  ],
  ["hermeneutics", "Theory and method concerning how texts are understood.", [24]],
  [
    "historicism",
    "An approach that treats meaning, rulings, or concepts as deeply conditioned by historical context.",
    [24],
  ],
  [
    "double movement",
    "Fazlur Rahman's movement from a present question to revelation's historical setting and back through general principles to present application.",
    [24],
  ],
  [
    "translation of meanings",
    "A rendering of Qur'anic meanings into another language; it is not the Arabic Qur'an itself.",
    [25],
  ],
  [
    "formal equivalence",
    "A translation strategy that prioritizes close correspondence to source form without eliminating interpretation.",
    [25],
  ],
  [
    "interpretive rendering",
    "A translation that makes explanatory choices visible in its wording and remains distinct from commentary.",
    [25],
  ],
].map(([term, definition, relatedLessons]) => ({ term, arabic: "", definition, relatedLessons }));

const allCards = [...cardsByUnit.values()].flat();
const distractorsFor = (correct, unit) => {
  const candidates = allCards
    .filter((card) => card.back !== correct.back && card.id !== correct.id)
    .sort((a, b) => a.id.localeCompare(b.id));
  const sameUnit = candidates.filter(
    (card) => Number(card.source.match(/(\d+)$/)?.[1] ?? 0) === unit,
  );
  return [...sameUnit, ...candidates]
    .filter((card, index, list) => list.findIndex((item) => item.back === card.back) === index)
    .slice(0, 3)
    .map((card) => card.back);
};

const lessons = [];
for (let unit = 1; unit <= 25; unit += 1) {
  const studyNotes = read(sourceForUnit(unit));
  const transcript = transcriptForUnit(unit);
  const sections = editorial[String(unit)]?.sections ?? extractSections(studyNotes);
  const cards = cardsByUnit.get(unit) ?? [];
  const notesSummary = firstParagraphs(sections[0]?.body ?? titleFrom(studyNotes, unit));
  if (cards.length === 0) {
    cards.push({
      id: `taf-${String(unit).padStart(2, "0")}-core`,
      front: `What is the central focus of Lecture ${unit}?`,
      back: notesSummary,
      source: sourceLabel(unit),
      tags: ["overview"],
    });
  }
  const summary = editorial[String(unit)]?.summary ?? notesSummary;
  const editorialQuiz = editorial[String(unit)]?.quiz;
  const correct = cards[0];
  const options = [correct.back, ...distractorsFor(correct, unit)];
  const correctIndex = unit % 4;
  const rotated = options.slice(0, 4);
  const answer = rotated.splice(0, 1)[0];
  rotated.splice(correctIndex, 0, answer);
  lessons.push({
    id: unit,
    lessonId: unit,
    title: titleFrom(studyNotes, unit),
    slug: `lecture-${unit}`,
    url: "",
    summary,
    learningSections: sections,
    objectives: editorial[String(unit)]?.objectives,
    coreTerms: editorial[String(unit)]?.coreTerms,
    misconception: editorial[String(unit)]?.misconception,
    comparison: editorial[String(unit)]?.comparison,
    workedCase: editorial[String(unit)]?.workedCase,
    keywords: [
      ...new Set(
        (editorial[String(unit)]?.coreTerms ?? [])
          .map((term) => canonicalizePresentation(term).toLowerCase())
          .concat(cards.flatMap((card) => card.tags.map((tag) => canonicalizePresentation(tag))))
          .concat(
            titleFrom(studyNotes, unit)
              .toLowerCase()
              .split(/[^a-z0-9]+/)
              .filter((word) => word.length > 3),
          ),
      ),
    ].slice(0, 6),
    cards,
    quiz:
      Array.isArray(editorialQuiz) && editorialQuiz.length > 0
        ? editorialQuiz.map((question, index) => ({
            id: `taf-${String(unit).padStart(2, "0")}-q${index + 1}`,
            ...question,
          }))
        : [
            {
              id: `taf-${String(unit).padStart(2, "0")}-q1`,
              question: correct.front,
              options: rotated,
              correct: correctIndex,
              explanation: `${correct.back} (Review ${sourceLabel(unit)}.)`,
            },
          ],
    keyTakeaway: (
      editorial[String(unit)]?.keyTakeaway ??
      correct.back.split(/(?<=[.!?])\s+/).find((sentence) => sentence.trim().length > 35) ??
      correct.back
    ).slice(0, 240),
    sourceTranscript: path.relative(path.join(__dirname, ".."), transcript).replace(/\\/g, "/"),
  });
}

const course = `// Generated from the TAF transcript-derived study notes and exam-prep cards.\n// Regenerate with: pnpm run content:taf\n\nimport type { GlossaryEntry, Lesson } from "../types";\n\nexport const courseMetadata = ${JSON.stringify(
  {
    id: "taf",
    title: "Tafseer 101",
    subtitle: "25 lectures · Qur'anic interpretation and its disciplines",
    description:
      "A transcript-grounded revision path through Tafseer 101, from revelation and preservation to interpretive methods, schools, and translation.",
    totalLessons: 25,
    sourceUrl: "",
    arcs: [
      {
        label: "Foundations",
        range: "01–13",
        description: "Revelation, preservation, language, and Qur'anic expression",
      },
      {
        label: "Interpretive methods",
        range: "14–20",
        description: "Transmitted, rational, legal, Sufi, and Shi'a tafsir",
      },
      {
        label: "Modern approaches",
        range: "21–25",
        description: "Thematic, activist, scientific, modernist, and translated Qur'an",
      },
    ],
  },
  null,
  2,
)} as const;\n\nexport const lessons: Lesson[] = ${JSON.stringify(lessons, null, 2)};\n\nexport const glossary: GlossaryEntry[] = ${JSON.stringify(glossary, null, 2)};\n`;

fs.writeFileSync(outputFile, course);
console.log(
  `Generated ${lessons.length} lessons and ${allCards.length} revision cards at ${outputFile}`,
);
