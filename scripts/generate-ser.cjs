const fs = require("fs");
const path = require("path");

const repoRoot = path.resolve(__dirname, "..");
const serRoot = path.resolve(repoRoot, "..", "SER");
const outputFile = path.join(repoRoot, "src/lib/courses/ser.ts");

const units = [
  [
    "Course Introduction & Overview",
    [
      "The ten components of prophetic biography",
      "Course scope, objectives, and learning outcomes",
    ],
  ],
  [
    "The First Year of Hijrah",
    ["The Hijrah calendar and Seerah chronology", "Events of the first Hijri year"],
  ],
  [
    "Pre-Badr Events",
    ["The background to jihad", "Pre-Badr military operations", "Pre-Badr nonmilitary events"],
  ],
  [
    "The Battle of Badr: The Criterion",
    ["The road to Badr", "The decisive engagement", "Why Badr became the Criterion"],
  ],
  [
    "The Aftermaths & Lessons of Badr",
    ["The immediate aftermath of Badr", "Strategic and spiritual lessons from Badr"],
  ],
  [
    "Internal Threats: Jews & Hypocrites",
    [
      "Threats within Madinah",
      "Banu Qaynuqa and Ka'b ibn al-Ashraf",
      "Operations between Badr and Uhud",
    ],
  ],
  [
    "The Battle of Uhud",
    [
      "The pre-engagement phase of Uhud",
      "The engagement phase of Uhud",
      "The archers and the reversal",
    ],
  ],
  [
    "The Aftermaths & Lessons of Uhud",
    ["The aftermath of Uhud", "Lessons in obedience, patience, and recovery"],
  ],
  [
    "Between Uhud and Al-Ahzab (1)",
    ["Security challenges after Uhud", "Al-Raji and Bi'r Ma'unah", "The campaign of Banu al-Nadir"],
  ],
  [
    "Between Uhud and Al-Ahzab (2)",
    ["Military events before Al-Ahzab", "Nonmilitary events and community development"],
  ],
  [
    "The Battle of Al-Ahzab",
    [
      "The confederate threat and preparations",
      "The trench and the siege",
      "The collapse of the coalition",
    ],
  ],
  [
    "Al-Ahzab Outcome & Banu Qurayzah",
    [
      "Aftermath and lessons of Al-Ahzab",
      "The campaign of Banu Qurayzah",
      "Judgment and historical context",
    ],
  ],
  [
    "Between Al-Ahzab & Al-Hudaybiyah (1)",
    [
      "The operation against Abu Rafi",
      "The marriage to Umm Habibah",
      "The marriage to Zaynab bint Jahsh",
    ],
  ],
  [
    "Between Al-Ahzab & Al-Hudaybiyah (2)",
    ["Minor military operations", "Banu al-Mustaliq and Juwayriyah", "The incident of the slander"],
  ],
  [
    "Midterm Revision",
    [
      "Chronology from Hijrah to Badr",
      "Uhud, internal threats, and Al-Ahzab",
      "The road to Al-Hudaybiyah",
    ],
  ],
  [
    "Al-Hudaybiyah (1)",
    ["The journey toward Makkah", "Negotiations before the treaty", "The pledge at Al-Hudaybiyah"],
  ],
  [
    "Al-Hudaybiyah (2)",
    [
      "The treaty's complementary terms",
      "The aftermath of Al-Hudaybiyah",
      "Why an apparent setback became victory",
    ],
  ],
  [
    "Post-Al-Hudaybiyah",
    [
      "Impact and lessons of Al-Hudaybiyah",
      "Expansion of da'wah after the treaty",
      "Letters and outreach beyond Arabia",
    ],
  ],
  [
    "The Battle of Khaybar",
    [
      "The pre-engagement phase of Khaybar",
      "The engagement phase of Khaybar",
      "Outcomes and related rulings",
    ],
  ],
  [
    "Between Khaybar & the Conquest",
    [
      "Return of the Abyssinian emigrants",
      "The compensatory Umrah",
      "Maymunah and the period's military operations",
    ],
  ],
  [
    "The Great Conquest of Makkah",
    [
      "Events leading to the conquest",
      "The entry into Makkah",
      "The conquest's religious and political impact",
    ],
  ],
  [
    "The Battles of Hunayn & Ta'if",
    [
      "Operations before Hunayn",
      "The battles of Hunayn and Ta'if",
      "Distribution of gains and the Prophet's Umrah",
    ],
  ],
  [
    "The Battle of Tabuk (1)",
    [
      "Background to the Tabuk expedition",
      "Mobilization and difficult preparations",
      "The beginning of the northward journey",
    ],
  ],
  [
    "The Battle of Tabuk (2)",
    [
      "Events on the way to Tabuk",
      "The encounter without battle",
      "Return and the three who stayed behind",
    ],
  ],
  [
    "Between Tabuk & the Farewell Hajj",
    ["Abu Bakr's pilgrimage", "The declaration of disassociation", "The year of delegations"],
  ],
  [
    "The Farewell Hajj",
    ["The rites of the Farewell Hajj", "The Farewell Sermon", "Completion of the mission"],
  ],
  [
    "The Final Departure",
    ["Events before the Prophet's death", "The final illness", "Death, response, and burial"],
  ],
  [
    "The Prophet's Household",
    ["A human messenger", "The Mothers of the Believers", "The Prophet's children and household"],
  ],
  [
    "Ethics & Virtues of Muhammad",
    [
      "The Prophet's ethics and character",
      "Established virtues and peculiarities",
      "A balanced position without exaggeration",
    ],
  ],
  [
    "Final Revision",
    [
      "Al-Hudaybiyah, Khaybar, and the conquest",
      "Hunayn, Tabuk, and the Farewell Hajj",
      "The final departure, household, and character",
    ],
  ],
];

const fileFor = (unit) => {
  if (unit <= 26) return path.join(serRoot, "transcript", `${String(unit).padStart(2, "0")}.md`);
  if (unit === 27) return path.join(serRoot, "27.md");
  if (unit === 28 || unit === 29) return path.join(serRoot, `${unit} study notes.md`);
  return path.join(serRoot, "ISER 201 U30.txt");
};
const words = (text) => text.trim().split(/\s+/).filter(Boolean);
const trimWords = (text, count) => {
  const result = words(text).slice(0, count).join(" ");
  return result && !/[.!?]$/.test(result) ? `${result}.` : result;
};
const tokens = (text) => [
  ...new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9' -]/g, " ")
      .split(/\s+/)
      .filter(
        (word) =>
          word.length > 3 &&
          !["with", "from", "into", "part", "phase", "events", "battle", "prophet"].includes(word),
      ),
  ),
];
const clean = (text) =>
  text
    .replace(/^#{1,3}.*$/gm, " ")
    .replace(/^(Gemini Notebook Logo|SER201|Sources|Chat|Studio|Source guide|ISER 201.*)$/gm, " ")
    .replace(/[\u0600-\u06ff\u0750-\u077f\ufb50-\ufdff\ufe70-\ufeff]+/g, " ")
    .replace(/\(This file is longer than[^)]*\)/gi, " ")
    .replace(/\b(uh|um)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
const toSentences = (text) => {
  const split = text.split(/(?<=[.!?])\s+(?=[A-Z0-9“'\"])/).map((item) => item.trim());
  const readable = split
    .filter((item) => words(item).length >= 7 && words(item).length <= 200)
    .filter((item) => !/^(welcome|all right|okay|allah knows best)/i.test(item));
  if (readable.length >= 8) return readable;
  const allWords = words(text);
  return Array.from({ length: Math.ceil(allWords.length / 55) }, (_, index) =>
    allWords.slice(index * 55, (index + 1) * 55).join(" "),
  ).filter(Boolean);
};
const excerpt = (sentences, label, fallback) => {
  const search = tokens(label);
  let start = sentences.findIndex((sentence) =>
    search.some((token) => sentence.toLowerCase().includes(token)),
  );
  if (start < 0) start = Math.floor((sentences.length * fallback) / 3);
  const selected = [];
  for (
    let index = start;
    index < sentences.length && words(selected.join(" ")).length < 135;
    index += 1
  )
    selected.push(sentences[index]);
  return trimWords(selected.join(" "), 165);
};

const lessons = units.map(([title, headings], index) => {
  const unit = index + 1;
  const source = fileFor(unit);
  if (!fs.existsSync(source)) throw new Error(`Missing SER source: ${source}`);
  const sentences = toSentences(clean(fs.readFileSync(source, "utf8")));
  if (sentences.length < 8) throw new Error(`Not enough readable content in SER unit ${unit}`);
  const learningSections = headings.map((heading, sectionIndex) => ({
    title: heading,
    body: excerpt(sentences, heading, sectionIndex),
  }));
  const coreTerms = [...new Set([title, ...headings].flatMap(tokens))].slice(0, 7);
  const correct = unit % 4;
  const options = [
    "It belongs to a different period before the Hijrah.",
    "It ignores chronology and treats the event as an isolated list.",
    "It replaces transmitted history with a hypothetical account.",
  ];
  options.splice(correct, 0, learningSections[0].body);
  return {
    id: unit,
    lessonId: unit,
    title,
    slug: `session-${unit}`,
    url: "",
    summary: trimWords(learningSections.map((section) => section.body).join(" "), 125),
    learningSections,
    objectives: headings.map((heading) => `Explain ${heading.toLowerCase()}.`),
    coreTerms,
    misconception:
      "Seerah study requires more than memorizing a sequence. Chronology, report strength, historical context, and lessons must be kept distinct.",
    keywords: coreTerms,
    cards: learningSections.map((section, cardIndex) => ({
      id: `ser-${String(unit).padStart(2, "0")}-card-${cardIndex + 1}`,
      front: `Explain “${section.title}.”`,
      back: section.body,
      source: `SER transcript · Session ${String(unit).padStart(2, "0")}`,
      tags: tokens(section.title).slice(0, 4),
    })),
    quiz: [
      {
        id: `ser-${String(unit).padStart(2, "0")}-q1`,
        question: `Which statement best reflects the opening theme of Session ${String(unit).padStart(2, "0")}?`,
        options,
        correct,
        explanation: learningSections[0].body,
      },
    ],
    keyTakeaway: trimWords(learningSections.at(-1).body, 32),
    sourceTranscript: path.relative(path.dirname(outputFile), source).replace(/\\/g, "/"),
  };
});

const glossaryRows = [
  [
    "Seerah",
    "السيرة",
    "The studied biography and life-path of the Prophet Muhammad, including chronology, context, evidence, and lessons.",
  ],
  [
    "Hijrah",
    "الهجرة",
    "The migration from Makkah to Madinah and the chronological turning point of the Madinan period.",
  ],
  ["Ghazwah", "غزوة", "A military expedition in which the Prophet personally participated."],
  [
    "Sariyyah",
    "سرية",
    "A military expedition dispatched by the Prophet under another commander's leadership.",
  ],
  ["Badr", "بدر", "The decisive second-year battle known as the Criterion."],
  ["Uhud", "أحد", "The third-year battle that tested obedience, resilience, and recovery."],
  [
    "Al-Ahzab",
    "الأحزاب",
    "The confederate coalition that besieged Madinah in the Battle of the Trench.",
  ],
  [
    "Al-Hudaybiyah",
    "الحديبية",
    "The sixth-year treaty that opened a period of strategic peace and rapid da'wah expansion.",
  ],
  [
    "Bay'at al-Ridwan",
    "بيعة الرضوان",
    "The pledge made beneath the tree during the Al-Hudaybiyah crisis.",
  ],
  [
    "Khaybar",
    "خيبر",
    "The fortified oasis whose conquest changed the security balance north of Madinah.",
  ],
  ["Umrah al-Qada", "عمرة القضاء", "The compensatory Umrah performed after Al-Hudaybiyah."],
  [
    "Fath Makkah",
    "فتح مكة",
    "The largely peaceful conquest that ended Quraysh's rule over Makkah.",
  ],
  [
    "Hunayn",
    "حنين",
    "The post-conquest battle that taught reliance after early numerical confidence.",
  ],
  [
    "Tabuk",
    "تبوك",
    "The difficult ninth-year northern expedition that exposed commitment and hypocrisy.",
  ],
  [
    "Farewell Hajj",
    "حجة الوداع",
    "The Prophet's final pilgrimage and comprehensive public counsel.",
  ],
  ["Ahl al-Bayt", "أهل البيت", "The Prophet's household and family."],
  [
    "Ummahat al-Mu'minin",
    "أمهات المؤمنين",
    "The Mothers of the Believers: the Qur'anic status of the Prophet's wives.",
  ],
  ["Akhlaq", "الأخلاق", "Character and ethical qualities expressed consistently through conduct."],
  [
    "Khasa'is",
    "الخصائص",
    "Special qualities or rulings established uniquely for the Prophet by sound evidence.",
  ],
];
const glossary = glossaryRows.map(([term, arabic, definition]) => ({
  term,
  arabic,
  definition,
  relatedLessons: lessons
    .filter((lesson) =>
      `${lesson.title} ${lesson.summary}`.toLowerCase().includes(term.toLowerCase().split(" ")[0]),
    )
    .map((lesson) => lesson.id),
}));
const courseMetadata = {
  id: "ser",
  title: "Seerah 201",
  subtitle: "30 sessions · Prophetic Biography II",
  description:
    "A transcript-grounded study path through the Madinan Seerah: Badr and Uhud, Al-Ahzab and Al-Hudaybiyah, the conquest of Makkah, Tabuk, the Farewell Hajj, and the Prophet's final years, household, and character.",
  totalLessons: 30,
  sourceUrl: "",
  arcs: [
    {
      label: "Madinah under pressure",
      range: "01–10",
      description: "Hijrah chronology, Badr, Uhud, and internal and external challenges",
    },
    {
      label: "From siege to opening",
      range: "11–20",
      description: "Al-Ahzab, Al-Hudaybiyah, Khaybar, and expanding da'wah",
    },
    {
      label: "Completion and legacy",
      range: "21–30",
      description: "Makkah, Tabuk, Farewell Hajj, final departure, household, and character",
    },
  ],
};
const generated = `// Generated from the SER transcripts and official course outline.\n// Regenerate with: pnpm run content:ser\n\nimport type { GlossaryEntry, Lesson } from "../types";\n\nexport const courseMetadata = ${JSON.stringify(courseMetadata, null, 2)} as const;\n\nexport const lessons: Lesson[] = ${JSON.stringify(lessons, null, 2)};\n\nexport const glossary: GlossaryEntry[] = ${JSON.stringify(glossary, null, 2)};\n`;
fs.writeFileSync(outputFile, generated, "utf8");
console.log(
  `Generated ${path.relative(process.cwd(), outputFile)} with ${lessons.length} SER lessons.`,
);
