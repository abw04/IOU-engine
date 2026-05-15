export type Dalil = {
  id: string;
  arabic: string;
  translation: string;
  source: string;
};

export type Lesson = {
  id: number;
  title: string;
  summary: string;
  keywords: string[];
  dalils: Dalil[];
};

export const courseTitle = "The Foundations of Tawḥīd";
export const courseSubtitle = "A 25-Halaqah Journey through ʿAqīdah";
export const courseTheme = `This course traces the **architecture of belief**—from the lexical roots of *tawḥīd* to its lived implications. Across twenty-five halaqāt, we move from definition to evidence, from evidence to category, and from category to objection. The intent: that the student leaves not merely *informed*, but *anchored*.

Key arcs:
- **Halaqāt 1–8** — Lexical and theological foundations
- **Halaqāt 9–17** — The three categories and their proofs
- **Halaqāt 18–25** — Common doubts, modern applications, and synthesis`;

const sampleDalils: Dalil[] = [
  {
    id: "d1",
    arabic: "وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ",
    translation: "And I did not create the jinn and mankind except to worship Me.",
    source: "Sūrah adh-Dhāriyāt (51:56)",
  },
  {
    id: "d2",
    arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ",
    translation: "Say, He is Allāh, [who is] One.",
    source: "Sūrah al-Ikhlāṣ (112:1)",
  },
  {
    id: "d3",
    arabic: "لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ",
    translation: "There is nothing like unto Him, and He is the Hearing, the Seeing.",
    source: "Sūrah ash-Shūrā (42:11)",
  },
  {
    id: "d4",
    arabic: "وَلَقَدْ بَعَثْنَا فِي كُلِّ أُمَّةٍ رَّسُولًا أَنِ اعْبُدُوا اللَّهَ وَاجْتَنِبُوا الطَّاغُوتَ",
    translation: "And We certainly sent into every nation a messenger, [saying], 'Worship Allāh and avoid Ṭāghūt.'",
    source: "Sūrah an-Naḥl (16:36)",
  },
];

const titles = [
  "Introduction to Tawḥīd",
  "The Lexical Meaning",
  "The Technical Definition",
  "The Three Categories",
  "Tawḥīd ar-Rubūbiyyah",
  "Tawḥīd al-Ulūhiyyah",
  "Tawḥīd al-Asmāʾ wa-ṣ-Ṣifāt",
  "Evidence from the Qurʾān",
  "Evidence from the Sunnah",
  "The First Pillar of Faith",
  "Negation and Affirmation",
  "The Conditions of Shahādah",
  "Nullifiers of Tawḥīd",
  "Major Shirk",
  "Minor Shirk",
  "Hidden Shirk",
  "The Methodology of the Salaf",
  "Refuting Common Doubts",
  "Tawḥīd and Daily Life",
  "The Heart's Connection",
  "Acts of the Heart",
  "Love, Fear, and Hope",
  "Tawakkul (Reliance)",
  "Synthesis and Review",
  "Closing Reflections",
];

export const lessons: Lesson[] = titles.map((title, i) => ({
  id: i + 1,
  title,
  summary: `This halaqah examines the **${title.toLowerCase()}** through the lens of the early scholars. We trace the *evidence* from primary sources, address contemporary misconceptions, and ground the principle in lived practice. The student should leave with a structured mental model linking definition, proof, and application.`,
  keywords: ["evidence", "scholars", "misconceptions", "principle"],
  dalils: sampleDalils.slice(0, 3 + (i % 2)),
}));

export const glossary = [
  { term: "Tawḥīd", def: "The affirmation of Allāh's absolute oneness in lordship, worship, and names & attributes." },
  { term: "Shirk", def: "The association of partners with Allāh in any of the three categories of tawḥīd." },
  { term: "ʿAqīdah", def: "Creed; the binding theological convictions of a Muslim." },
  { term: "Dalīl", def: "A textual or rational proof establishing a religious ruling." },
  { term: "Salaf", def: "The first three generations of Muslims, the methodological reference point." },
  { term: "Ṭāghūt", def: "Anything worshipped or obeyed in opposition to Allāh." },
  { term: "Rubūbiyyah", def: "Lordship — Allāh's exclusive role as Creator, Sustainer, and Sovereign." },
  { term: "Ulūhiyyah", def: "Worship — directing all acts of devotion to Allāh alone." },
  { term: "Halaqah", def: "A circle of study; a single lesson within a course." },
];

export const practiceQuestions = [
  {
    q: "Which category of tawḥīd concerns directing all acts of worship to Allāh alone?",
    options: ["Tawḥīd ar-Rubūbiyyah", "Tawḥīd al-Ulūhiyyah", "Tawḥīd al-Asmāʾ wa-ṣ-Ṣifāt", "Tawḥīd al-Ḥākimiyyah"],
    correct: 1,
  },
  {
    q: "The verse 'And I did not create the jinn and mankind except to worship Me' is from which sūrah?",
    options: ["Al-Ikhlāṣ", "An-Naḥl", "Adh-Dhāriyāt", "Ash-Shūrā"],
    correct: 2,
  },
  {
    q: "Who are the Salaf?",
    options: [
      "Contemporary scholars of the Arabian peninsula",
      "The first three generations of Muslims",
      "Companions of the Prophet only",
      "Scholars of the four madhāhib",
    ],
    correct: 1,
  },
  {
    q: "What does 'Lā ilāha illā Allāh' establish through its structure?",
    options: ["Affirmation only", "Negation only", "Negation followed by affirmation", "Question and answer"],
    correct: 2,
  },
];
