// Generated from the TAF transcript-derived study notes and exam-prep cards.
// Regenerate with: pnpm run content:taf

import type { GlossaryEntry, Lesson } from "../types";

export const courseMetadata = {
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
} as const;

export const lessons: Lesson[] = [
  {
    id: 1,
    lessonId: 1,
    title: "Foundations of Tafsir and Ulum al-Qur'an",
    slug: "lecture-1",
    url: "",
    summary:
      "This lecture introduces tafsir and Ulum al-Qur'an as connected disciplines for understanding Allah's intended meaning in the Qur'an. It explains that tafsir is not an unrestricted personal reading: it is a disciplined effort grounded in the Qur'anic text, Arabic language, Prophetic explanation, and the understanding of the earliest generations.",
    learningSections: [
      {
        title: "What tafsir means",
        body: "Tafsir is the branch of knowledge concerned with understanding, as far as humanly possible, the meaning intended by Allah in the Qur'an. The lecture connects the word with explanation and clarification. It also introduces the wider field of Ulum al-Qur'an, the collection of disciplines that support a sound understanding of revelation.",
      },
      {
        title: "Who or what determines meaning?",
        body: "The lecture contrasts three broad approaches to meaning: locating it primarily in the author, in the text itself, or in the reader's response. The classical Islamic approach begins with the conviction that Allah has an intended meaning. Since people cannot ask Allah directly, the interpreter works through the Qur'an's internal connections, the rules of Arabic, Prophetic explanations, and the understanding of those who witnessed revelation.",
      },
      {
        title: "Why interpretation needs a method",
        body: "Qur'anic wording can carry different levels of meaning depending on the word, sentence, and surrounding passage being studied. This explains why generations of scholars continued to write tafsir: each generation had to engage the Qur'an while remaining accountable to the inherited sources and methods. At the same time, not every interpretation is acceptable; some readings force the text to say what the interpreter already wants it to say.",
      },
      {
        title: "The course's purpose",
        body: "The course aims to introduce the classical methodology of tafsir so that students can evaluate how closely a commentator follows it. It also prepares students to assess modern revisionist approaches that separate timeless principles from historical context. Ulum al-Qur'an is therefore presented as a framework for studying revelation, preservation, language, context, recitation, and interpretation.",
      },
    ],
    keywords: ["ulum-al-quran", "foundations", "tafsir", "ulum"],
    cards: [
      {
        id: "taf-mid-000",
        front: "What does Ulum al-Qur'an refer to?",
        back: "The connected disciplines used to understand the Qur'an, including revelation, preservation, language, context, recitation, and tafsir.",
        source: "TAF transcript · Unit 01",
        tags: ["ulum-al-quran", "foundations"],
      },
    ],
    quiz: [
      {
        id: "taf-01-q1",
        question: "What does Ulum al-Qur'an refer to?",
        options: [
          "Accept what agrees with Qur'an and Sunnah; reject what conflicts; suspend judgment on what is neither confirmed nor contradicted.",
          "The connected disciplines used to understand the Qur'an, including revelation, preservation, language, context, recitation, and tafsir.",
          "Incomplete coverage, tangential reports, weak or fabricated narrations, and irrelevant Israa'iliyyat.",
          "He preserves reports with isnads so later scholars can assess them.",
        ],
        correct: 1,
        explanation:
          "The connected disciplines used to understand the Qur'an, including revelation, preservation, language, context, recitation, and tafsir. (Review TAF transcript · Unit 01.)",
      },
    ],
    keyTakeaway:
      "Tafsir is the disciplined effort to understand the Qur'an's intended meaning, while Ulum al-Qur'an provides the supporting knowledge and methods needed for that effort.",
    sourceTranscript: "../TAF/transcript/01.md",
  },
  {
    id: 2,
    lessonId: 2,
    title: "Wahy: Revelation, Its Process, and Its Nature",
    slug: "lecture-2",
    url: "",
    summary:
      "This lecture examines wahy, the special form of communication by which Allah guides His prophets. It defines revelation, describes its relationship to the Qur'an and other revealed messages, outlines the different ways revelation can occur, and responds to objections that reduce revelation to ordinary inspiration, private experience, or human authorship.",
    learningSections: [
      {
        title: "The definition and purpose of wahy",
        body: "Wahy refers to Allah's special communication of guidance to a prophet or messenger by a non-ordinary means. The concept includes both the act of communicating and the message received. It is not simply a strong feeling or an idea that appears in a person's mind; it is connected to prophethood and divine authority.",
      },
      {
        title: "Forms of revelation",
        body: "The lecture discusses several ways revelation may reach a prophet, including communication through an angel, direct communication in a manner appropriate to Allah, and true dreams or other forms identified in the revealed sources. These forms differ in how they are experienced, but they share a divine source and a prophetic function.",
      },
      {
        title: "The Qur'an as revelation",
        body: "The Qur'an is Allah's speech revealed to Muhammad ﷺ in Arabic and transmitted to the community through mass transmission. Its wording is part of its miraculous character and is recited as an act of worship. This distinguishes the Qur'an from translations, ordinary speech, and reports in which the Prophet ﷺ conveys meaning in his own words.",
      },
      {
        title: "Responding to doubts about revelation",
        body: "The lecture considers explanations that treat revelation as poetry, imagination, psychological experience, or borrowing from earlier traditions. The response is that these theories do not account for the Qur'an's content, authority, preservation, and effect, nor for the Prophet's consistent claim that the message came from Allah. The discussion returns to the need to distinguish a claim about divine revelation from a merely human religious experience.",
      },
    ],
    keywords: ["wahy", "revelation", "process", "nature"],
    cards: [
      {
        id: "taf-mid-001",
        front: "What are three methods of Wahy?",
        back: "True dreams; direct speech from behind a veil; and an angelic intermediary such as Jibril.",
        source: "TAF transcript · Unit 02",
        tags: ["wahy"],
      },
      {
        id: "taf-mid-002",
        front: "What does Wahy mean in the Shariah?",
        back: "Allah's special communication of guidance to a prophet or messenger.",
        source: "TAF transcript · Unit 02",
        tags: ["wahy"],
      },
    ],
    quiz: [
      {
        id: "taf-02-q1",
        question: "What are three methods of Wahy?",
        options: [
          "Allah's special communication of guidance to a prophet or messenger.",
          "Accept what agrees with Qur'an and Sunnah; reject what conflicts; suspend judgment on what is neither confirmed nor contradicted.",
          "True dreams; direct speech from behind a veil; and an angelic intermediary such as Jibril.",
          "Incomplete coverage, tangential reports, weak or fabricated narrations, and irrelevant Israa'iliyyat.",
        ],
        correct: 2,
        explanation:
          "True dreams; direct speech from behind a veil; and an angelic intermediary such as Jibril. (Review TAF transcript · Unit 02.)",
      },
    ],
    keyTakeaway:
      "Wahy is a distinct, reliable form of divine communication that explains the origin and authority of prophetic revelation.",
    sourceTranscript: "../TAF/transcript/02.md",
  },
  {
    id: 3,
    lessonId: 3,
    title: "The Uniqueness and Miraculous Nature of the Qur'an",
    slug: "lecture-3",
    url: "",
    summary:
      "This lecture focuses on the Qur'an's uniqueness and miraculous nature. It explains the idea of i'jaz, considers the Qur'an's challenge to human beings, and distinguishes its miraculous linguistic form from the wider guidance it provides. The lecture also connects the Qur'an's preservation and continuing accessibility with the believer's ability to examine its wording directly.",
    learningSections: [
      {
        title: "The meaning of i'jaz",
        body: "I'jaz refers to the inability of human beings to produce something comparable to the Qur'an. The challenge is not merely that the Qur'an contains information; its wording, arrangement, expression, and combination of meaning are presented as beyond human capacity. The lecture uses this as evidence of the Qur'an's divine origin.",
      },
      {
        title: "A miracle that remains available",
        body: "Earlier prophets were given physical miracles witnessed by their contemporaries. The Qur'an is different because its wording has been transmitted and remains available for later generations to hear, recite, and examine. Its continuing presence allows people to engage the miracle directly rather than relying only on a historical report.",
      },
      {
        title: "The Qur'an as guidance",
        body: "The Qur'an is not primarily a technical manual for science, politics, or social administration. Its central purpose is to guide people in knowing their Creator, preparing for the Hereafter, and living in a way that pleases Allah. Its social and legal guidance is important, but it serves this wider purpose.",
      },
      {
        title: "How Ulum al-Qur'an supports these purposes",
        body: "The plural in Ulum al-Qur'an reflects the many disciplines that help explain the Qur'an's miraculous character and guidance. These include revelation, compilation, recitation, language, context, and interpretation. The lecture also notes that these fields overlap, which is why a course must coordinate them rather than repeat the same material without distinction.",
      },
    ],
    keywords: ["quran", "uniqueness", "miraculous", "nature"],
    cards: [
      {
        id: "taf-mid-003",
        front: "Name five aspects of the Qur'an's miracle.",
        back: "Language, absence of contradiction, reliable history/prediction, preservation, and transformative guidance.",
        source: "TAF transcript · Unit 03",
        tags: ["quran"],
      },
    ],
    quiz: [
      {
        id: "taf-03-q1",
        question: "Name five aspects of the Qur'an's miracle.",
        options: [
          "Accept what agrees with Qur'an and Sunnah; reject what conflicts; suspend judgment on what is neither confirmed nor contradicted.",
          "Incomplete coverage, tangential reports, weak or fabricated narrations, and irrelevant Israa'iliyyat.",
          "He preserves reports with isnads so later scholars can assess them.",
          "Language, absence of contradiction, reliable history/prediction, preservation, and transformative guidance.",
        ],
        correct: 3,
        explanation:
          "Language, absence of contradiction, reliable history/prediction, preservation, and transformative guidance. (Review TAF transcript · Unit 03.)",
      },
    ],
    keyTakeaway:
      "The Qur'an is both a lasting linguistic miracle and a book of guidance, so its message and its form must be studied together.",
    sourceTranscript: "../TAF/transcript/03.md",
  },
  {
    id: 4,
    lessonId: 4,
    title: "Preservation, Compilation, and Modes of Qur'anic Recitation",
    slug: "lecture-4",
    url: "",
    summary:
      "This lecture explains how the Qur'an was preserved, compiled, and transmitted, and then introduces the different modes of Qur'anic recitation. It follows the movement from oral preservation during the Prophet's lifetime to written collection and later standardization, while distinguishing accepted recitations from anomalous readings.",
    learningSections: [
      {
        title: "Preservation during the Prophet's lifetime",
        body: "The Qur'an was preserved through the Prophet's recitation, the memorization of his Companions, and written materials recorded as revelation was received. Oral transmission was not an informal substitute for writing; both forms supported one another and allowed the community to check what was being recited.",
      },
      {
        title: "Collection and compilation",
        body: "After the Prophet's death, the community collected the written materials into a unified copy. Later, when Islam spread and differences in recitation became more visible, the caliphate produced standardized copies and sent them to major centers. The purpose was to protect the community's established transmission, not to create a new text.",
      },
      {
        title: "The modes of recitation",
        body: "The lecture introduces the reports about the Qur'an being revealed in multiple modes and explains that the accepted readings remain within the revealed Arabic tradition. A recitation cannot be accepted merely because it sounds plausible; it must meet the requirements of reliable transmission and compatibility with Arabic and the written Qur'anic text.",
      },
      {
        title: "Mass transmission and anomalous readings",
        body: "Mass transmission produces certainty because it is not realistically possible for a large, independent community to conspire on the same fabrication. A shadh, or anomalous, reading lacks the necessary status and is not treated as part of the Qur'an used in ordinary recitation. This distinction is essential when discussing preservation and variant readings.",
      },
    ],
    keywords: ["quran", "preservation", "ahruf", "qiraat", "compilation", "modes"],
    cards: [
      {
        id: "taf-mid-004",
        front: "Who led the first formal compilation of the Qur'an?",
        back: "Zayd ibn Thabit.",
        source: "TAF transcript · Unit 04",
        tags: ["quran", "preservation"],
      },
      {
        id: "taf-mid-005",
        front: "Who kept the compiled copy before Uthman's standardization?",
        back: "Hafsah bint Umar.",
        source: "TAF transcript · Unit 04",
        tags: ["quran", "preservation"],
      },
      {
        id: "taf-mid-006",
        front: "In how many Ahruf was the Qur'an revealed?",
        back: "Seven.",
        source: "TAF transcript · Unit 04",
        tags: ["ahruf"],
      },
      {
        id: "taf-mid-007",
        front: "How many canonical recitations are identified in the course?",
        back: "Ten.",
        source: "TAF transcript · Unit 04",
        tags: ["ahruf", "qiraat"],
      },
    ],
    quiz: [
      {
        id: "taf-04-q1",
        question: "Who led the first formal compilation of the Qur'an?",
        options: ["Zayd ibn Thabit.", "Hafsah bint Umar.", "Seven.", "Ten."],
        correct: 0,
        explanation: "Zayd ibn Thabit. (Review TAF transcript · Unit 04.)",
      },
    ],
    keyTakeaway:
      "The Qur'an was preserved through both memorization and writing, then transmitted through a controlled tradition of recognized recitations.",
    sourceTranscript: "../TAF/transcript/04.md",
  },
  {
    id: 5,
    lessonId: 5,
    title: "Qualifications of the Mufassir and the Methodology of Tafsir",
    slug: "lecture-5",
    url: "",
    summary:
      "This lecture sets out the qualifications and methodology required for a mufassir. It presents tafsir as a disciplined field that depends on the Qur'an, Sunnah, Arabic language, scholarly reports, and careful reasoning. The lecturer emphasizes that sincerity alone does not make an interpretation valid; the interpreter must possess the knowledge and method needed to handle the text responsibly.",
    learningSections: [
      {
        title: "The interpreter's responsibility",
        body: "A mufassir is not simply someone who offers reflections on a verse. The task is to explain Allah's speech while distinguishing what is established from what is speculative. The interpreter therefore needs intellectual honesty, awareness of personal limitations, and a serious commitment to the revealed sources.",
      },
      {
        title: "Sources used in tafsir",
        body: "The first source for explaining the Qur'an is the Qur'an itself, including cross-references between verses and passages. The Sunnah and the explanations of the Companions and early generations are also central, especially where they witnessed the circumstances of revelation. Arabic grammar, vocabulary, rhetoric, and established principles of interpretation complete the basic toolkit.",
      },
      {
        title: "Reasoning within limits",
        body: "Reason can help connect evidence, compare interpretations, and apply general principles, but it cannot replace revelation or override clear textual evidence. The lecture distinguishes qualified reasoning from tafsir based on personal preference. The difference is whether the interpreter is guided by a recognized method and can account for the evidence.",
      },
      {
        title: "Etiquette and practical method",
        body: "The interpreter should approach the Qur'an with reverence, avoid speaking with false certainty, and recognize when a matter is unclear or disputed. A practical method begins with the text, gathers relevant evidence, considers language and context, compares earlier explanations, and only then states a conclusion with appropriate qualification.",
      },
    ],
    keywords: ["usool", "qualifications", "mufassir", "methodology", "tafsir"],
    cards: [
      {
        id: "taf-mid-008",
        front: "What is tafsir bil-riwayah?",
        back: "tafsir based on transmitted evidence.",
        source: "TAF transcript · Unit 05",
        tags: ["usool"],
      },
      {
        id: "taf-mid-009",
        front: "What is tafsir bil-dirayah?",
        back: "Qualified interpretation using language, context, and reasoning grounded in revelation.",
        source: "TAF transcript · Unit 05",
        tags: ["usool"],
      },
    ],
    quiz: [
      {
        id: "taf-05-q1",
        question: "What is tafsir bil-riwayah?",
        options: [
          "Qualified interpretation using language, context, and reasoning grounded in revelation.",
          "tafsir based on transmitted evidence.",
          "Accept what agrees with Qur'an and Sunnah; reject what conflicts; suspend judgment on what is neither confirmed nor contradicted.",
          "Incomplete coverage, tangential reports, weak or fabricated narrations, and irrelevant Israa'iliyyat.",
        ],
        correct: 1,
        explanation: "tafsir based on transmitted evidence. (Review TAF transcript · Unit 05.)",
      },
    ],
    keyTakeaway:
      "A valid mufassir combines sincerity with the knowledge, language skills, transmitted evidence, and method required to interpret the Qur'an responsibly.",
    sourceTranscript: "../TAF/transcript/05.md",
  },
  {
    id: 6,
    lessonId: 6,
    title: "Asbab al-Nuzul: Circumstances of Revelation",
    slug: "lecture-6",
    url: "",
    summary:
      "This lecture explains Asbab al-Nuzul, the circumstances connected with the revelation of particular verses. It shows how reports about questions, events, and situations can clarify a verse's meaning and application, while warning that such reports must be evaluated carefully and must not be used to restrict a verse without evidence.",
    learningSections: [
      {
        title: "What Asbab al-Nuzul means",
        body: "Asbab al-Nuzul refers to events or questions that occurred around the time a verse was revealed. Some verses respond directly to a situation, while others were revealed without a single identifiable incident. The term therefore describes a specific kind of context, not every historical fact about the Qur'an.",
      },
      {
        title: "How context helps interpretation",
        body: "A reliable report can explain what question was being answered, who was being addressed, and which misunderstanding or problem the revelation corrected. It can also explain why a particular wording was chosen. Context supports interpretation by making the relationship between the verse and the original situation clearer.",
      },
      {
        title: "The wording and the occasion",
        body: "The lecture discusses the principle that the generality of the wording is not automatically limited to the specific occasion. A verse revealed in response to one person or event may still establish guidance that applies more broadly. The interpreter must therefore distinguish the reason for revelation from the scope of the revealed wording.",
      },
      {
        title: "Evaluating reports",
        body: "Reports about revelation are transmitted material and must be checked for reliability. Multiple reports may describe the same verse, and some may be weak or contradictory. The interpreter should not build a major restriction or legal conclusion on an uncertain report without considering the Qur'an, Sunnah, language, and other evidence.",
      },
    ],
    keywords: ["asbab", "nuzul", "circumstances", "revelation"],
    cards: [
      {
        id: "taf-mid-010",
        front: "What are Asbaab An-Nuzool?",
        back: "Circumstances or events connected with a verse's revelation.",
        source: "TAF transcript · Unit 06",
        tags: ["asbab"],
      },
      {
        id: "taf-mid-011",
        front: "Do only legal verses have revelation circumstances?",
        back: "No; belief, guidance, warning, and other passages can have them too.",
        source: "TAF transcript · Unit 06",
        tags: ["asbab"],
      },
    ],
    quiz: [
      {
        id: "taf-06-q1",
        question: "What are Asbaab An-Nuzool?",
        options: [
          "No; belief, guidance, warning, and other passages can have them too.",
          "Accept what agrees with Qur'an and Sunnah; reject what conflicts; suspend judgment on what is neither confirmed nor contradicted.",
          "Circumstances or events connected with a verse's revelation.",
          "Incomplete coverage, tangential reports, weak or fabricated narrations, and irrelevant Israa'iliyyat.",
        ],
        correct: 2,
        explanation:
          "Circumstances or events connected with a verse's revelation. (Review TAF transcript · Unit 06.)",
      },
    ],
    keyTakeaway:
      "Knowledge of a verse's circumstance of revelation can clarify its meaning, but the report and its interpretive use must both be assessed carefully.",
    sourceTranscript: "../TAF/transcript/06.md",
  },
  {
    id: 7,
    lessonId: 7,
    title: "Makki and Madani Revelation",
    slug: "lecture-7",
    url: "",
    summary:
      "This lecture introduces the Makki and Madani classification of Qur'anic revelation. It explains the main definitions, the historical period of each category, the themes commonly associated with them, and the ways scholars use the classification to understand a passage's audience, development, and legal or theological emphasis.",
    learningSections: [
      {
        title: "Definitions of Makki and Madani",
        body: "The strongest classification is based on the time of revelation: what was revealed before the Hijrah is Makki, and what was revealed after the Hijrah is Madani. This definition is more precise than classifying only by location, since some passages were revealed away from Makkah or Madinah while still belonging to the relevant period.",
      },
      {
        title: "Common features of Makki revelation",
        body: "Makki revelation commonly addresses belief in Allah, resurrection, prophethood, accountability, and the stories of earlier peoples. It builds the foundations of faith and challenges idolatry. Its style often speaks to a society that has not yet been organized as a Muslim polity.",
      },
      {
        title: "Common features of Madani revelation",
        body: "Madani revelation addresses a community that now has social, legal, political, and military responsibilities. It develops rulings, family and community relations, relations with other groups, and the obligations of an established Muslim society. These are common patterns rather than absolute rules for every verse.",
      },
      {
        title: "Why the classification matters",
        body: "Knowing whether a passage is Makki or Madani can clarify its audience, historical setting, and place in the development of revelation. It can also support discussions of chronology, contextual interpretation, and abrogation. The classification should be based on transmitted evidence and careful analysis rather than assumptions drawn from style alone.",
      },
    ],
    keywords: ["makki", "madani", "revelation"],
    cards: [
      {
        id: "taf-mid-012",
        front: "What determines Makkan versus Madinan?",
        back: "Before or after the Hijrah, not the location alone.",
        source: "TAF transcript · Unit 07",
        tags: ["makki", "madani"],
      },
      {
        id: "taf-mid-013",
        front: "How many Madinan surahs does the course identify?",
        back: "Twenty-eight.",
        source: "TAF transcript · Unit 07",
        tags: ["makki", "madani"],
      },
    ],
    quiz: [
      {
        id: "taf-07-q1",
        question: "What determines Makkan versus Madinan?",
        options: [
          "Twenty-eight.",
          "Accept what agrees with Qur'an and Sunnah; reject what conflicts; suspend judgment on what is neither confirmed nor contradicted.",
          "Incomplete coverage, tangential reports, weak or fabricated narrations, and irrelevant Israa'iliyyat.",
          "Before or after the Hijrah, not the location alone.",
        ],
        correct: 3,
        explanation:
          "Before or after the Hijrah, not the location alone. (Review TAF transcript · Unit 07.)",
      },
    ],
    keyTakeaway:
      "Makki and Madani classification is a tool for reading revelation in historical sequence and understanding how its themes addressed the developing Muslim community.",
    sourceTranscript: "../TAF/transcript/07.md",
  },
  {
    id: 8,
    lessonId: 8,
    title: "Naskh: Abrogation in the Qur'an and Islamic Law",
    slug: "lecture-8",
    url: "",
    summary:
      "This lecture examines naskh, the principle that a later revealed ruling may supersede an earlier ruling under established conditions. It distinguishes abrogation from specification, qualification, and gradual legislation, and emphasizes that claims of abrogation require strong evidence rather than a simple perception that two verses are difficult to reconcile.",
    learningSections: [
      {
        title: "What naskh means",
        body: "Naskh is the removal or replacement of an earlier ruling by a later revealed ruling. The lecture treats it as a matter of revelation and legislation, not as a correction caused by Allah learning something new. The change occurs within the unfolding of guidance to a community.",
      },
      {
        title: "Naskh and related concepts",
        body: "A later verse may explain, qualify, or specify an earlier general statement without abrogating it. Two passages may also address different situations and therefore not actually conflict. The interpreter must distinguish these possibilities before using the language of naskh.",
      },
      {
        title: "Evidence and conditions",
        body: "A claim of abrogation requires evidence about chronology and meaning. Scholars discuss whether the abrogated matter is a ruling, a recitation, or both, and they place conditions on the claim. Apparent tension is not enough; the interpreter must show that the earlier and later texts concern the same matter in a way that cannot be reconciled.",
      },
      {
        title: "Why the issue matters",
        body: "Naskh affects how the Qur'an is read as a coherent guide and how legal rulings are derived. Overusing it can make verses appear irrelevant or contradictory, while denying every form of development ignores the evidence for gradual legislation. The lecture presents the classical debate as a methodological question requiring precision.",
      },
    ],
    keywords: ["naskh", "abrogation", "islamic"],
    cards: [
      {
        id: "taf-mid-014",
        front: "What is a Naasikh?",
        back: "The later evidence or ruling that abrogates an earlier one.",
        source: "TAF transcript · Unit 08",
        tags: ["naskh"],
      },
      {
        id: "taf-mid-015",
        front: "What is a Mansookh?",
        back: "The earlier ruling or recitation that has been abrogated.",
        source: "TAF transcript · Unit 08",
        tags: ["naskh"],
      },
      {
        id: "taf-mid-016",
        front: "What are the three classic forms of Naskh?",
        back: "Ruling only; wording/recitation only; or both ruling and wording.",
        source: "TAF transcript · Unit 08",
        tags: ["naskh"],
      },
    ],
    quiz: [
      {
        id: "taf-08-q1",
        question: "What is a Naasikh?",
        options: [
          "The later evidence or ruling that abrogates an earlier one.",
          "The earlier ruling or recitation that has been abrogated.",
          "Ruling only; wording/recitation only; or both ruling and wording.",
          "Accept what agrees with Qur'an and Sunnah; reject what conflicts; suspend judgment on what is neither confirmed nor contradicted.",
        ],
        correct: 0,
        explanation:
          "The later evidence or ruling that abrogates an earlier one. (Review TAF transcript · Unit 08.)",
      },
    ],
    keyTakeaway:
      "Abrogation is a specific form of divinely guided legal change and cannot be claimed merely because two passages appear to differ.",
    sourceTranscript: "../TAF/transcript/08.md",
  },
  {
    id: 9,
    lessonId: 9,
    title: "The Qur'an as an Arabic and Oral-Linguistic Text",
    slug: "lecture-9",
    url: "",
    summary:
      "This lecture begins the linguistic portion of the course by examining the Qur'an as an Arabic, oral, and highly structured text. It explains why vocabulary, grammar, pronunciation, recitation, and the conventions of Arabic usage all matter for tafsir, and why a translation or isolated word study cannot reproduce every layer of the original.",
    learningSections: [
      {
        title: "Arabic as the language of revelation",
        body: "The Qur'an identifies itself as an Arabic revelation. Its meanings are communicated through Arabic vocabulary, grammar, style, and rhetorical choices, so interpretation cannot be separated from the language in which the text was revealed. A translation can convey meaning, but it does not replace the Arabic text.",
      },
      {
        title: "Oral and written transmission",
        body: "The Qur'an is both a written book and a recited text. Oral transmission preserves pronunciation and recitation, while the written form preserves the arrangement of words and passages. Tafsir must account for both dimensions rather than treating the Qur'an like an ordinary book that exists only on a page.",
      },
      {
        title: "Words in context",
        body: "A word's dictionary meaning is only the starting point. Its grammatical form, surrounding words, recurring Qur'anic usage, and place in a passage help determine what it means in context. This is why the interpreter compares verses and studies the language as it is actually used.",
      },
      {
        title: "The limits of translation",
        body: "Translation involves choices between possible meanings and usually loses some of the original's sound, structure, implication, or rhetorical force. It is useful for communicating the Qur'an's guidance, but it should be described as a rendering of meanings rather than the Qur'an itself.",
      },
    ],
    keywords: ["language", "arabic", "oral", "linguistic", "text"],
    cards: [
      {
        id: "taf-mid-017",
        front: "What is Mutlaq?",
        back: "An unrestricted expression.",
        source: "TAF transcript · Unit 09",
        tags: ["language"],
      },
      {
        id: "taf-mid-018",
        front: "What is Aam?",
        back: "A general expression covering members of a class.",
        source: "TAF transcript · Unit 09",
        tags: ["language"],
      },
      {
        id: "taf-mid-019",
        front: "What is Mafhoom Al-Mukhaalafa?",
        back: "An implied opposite meaning from a qualification or restriction.",
        source: "TAF transcript · Unit 09",
        tags: ["language"],
      },
    ],
    quiz: [
      {
        id: "taf-09-q1",
        question: "What is Mutlaq?",
        options: [
          "A general expression covering members of a class.",
          "An unrestricted expression.",
          "An implied opposite meaning from a qualification or restriction.",
          "Accept what agrees with Qur'an and Sunnah; reject what conflicts; suspend judgment on what is neither confirmed nor contradicted.",
        ],
        correct: 1,
        explanation: "An unrestricted expression. (Review TAF transcript · Unit 09.)",
      },
    ],
    keyTakeaway:
      "Understanding the Qur'an requires attention to Arabic language, oral transmission, recitation, and the relationships between words in their context.",
    sourceTranscript: "../TAF/transcript/09.md",
  },
  {
    id: 10,
    lessonId: 10,
    title: "Levels of Clarity and Ambiguity in Qur'anic Wording",
    slug: "lecture-10",
    url: "",
    summary:
      "This lecture surveys the levels of clarity and ambiguity found in Qur'anic wording. It introduces the need to distinguish expressions that clearly indicate one meaning from expressions that allow more than one interpretation, and it explains how scholars use these categories to control interpretation rather than treating every possible reading as equally strong.",
    learningSections: [
      {
        title: "Why clarity has levels",
        body: "Some expressions communicate their intended meaning directly, while others require context, grammar, cross-reference, or transmitted explanation. Clarity is therefore not a simple division between clear and unclear. Scholars developed technical categories to describe how strongly a wording points to a meaning.",
      },
      {
        title: "Clear and decisive expressions",
        body: "A clear expression can be understood without substantial interpretive difficulty, while a decisive expression carries a particularly strong indication of one meaning. The lecture notes that even a word with a narrow meaning sits within a larger sentence, and the passage as a whole may still require contextual study.",
      },
      {
        title: "Ambiguous and non-specific expressions",
        body: "Some wording can be understood in more than one way or refers to a reality whose full nature is not accessible. The presence of ambiguity does not mean that interpretation is impossible; it means that the interpreter must rely on stronger evidence, recognize the limits of certainty, and avoid forcing a conclusion.",
      },
      {
        title: "Using the categories",
        body: "These distinctions help scholars compare evidence and explain why one interpretation is stronger than another. They also protect the Qur'an from readings that begin with a preferred idea and then search for any possible wording to support it. The categories are tools for disciplined interpretation, not ends in themselves.",
      },
    ],
    keywords: ["muhkam", "mutashabih", "levels", "clarity", "ambiguity", "anic"],
    cards: [
      {
        id: "taf-mid-020",
        front: "What is Muhkam?",
        back: "Clear, decisive wording.",
        source: "TAF transcript · Unit 10",
        tags: ["muhkam"],
      },
      {
        id: "taf-mid-021",
        front: "What is Mutashaabih?",
        back: "Wording whose full reality or precise meaning is not immediately accessible.",
        source: "TAF transcript · Unit 10",
        tags: ["mutashabih"],
      },
    ],
    quiz: [
      {
        id: "taf-10-q1",
        question: "What is Muhkam?",
        options: [
          "Wording whose full reality or precise meaning is not immediately accessible.",
          "Accept what agrees with Qur'an and Sunnah; reject what conflicts; suspend judgment on what is neither confirmed nor contradicted.",
          "Clear, decisive wording.",
          "Incomplete coverage, tangential reports, weak or fabricated narrations, and irrelevant Israa'iliyyat.",
        ],
        correct: 2,
        explanation: "Clear, decisive wording. (Review TAF transcript · Unit 10.)",
      },
    ],
    keyTakeaway:
      "Qur'anic wording has different levels of clarity, and disciplined tafsir ranks possible meanings instead of treating every interpretation as equally valid.",
    sourceTranscript: "../TAF/transcript/10.md",
  },
  {
    id: 11,
    lessonId: 11,
    title: "Arabic Usage: Literal, Figurative, and Related Expressions",
    slug: "lecture-11",
    url: "",
    summary:
      "This lecture develops the study of Arabic usage by distinguishing literal and figurative meaning and by examining how expressions acquire their intended sense in context. It explains why an interpreter must first establish the ordinary meaning of a word and then identify the evidence that would justify moving to a figurative or extended meaning.",
    learningSections: [
      {
        title: "Literal and established meaning",
        body: "Haqiqah refers to an established or original meaning of an expression. The interpreter begins with the meaning recognized in Arabic usage and examines how the word functions in the sentence. This provides a stable starting point for understanding the Qur'anic text.",
      },
      {
        title: "Figurative meaning",
        body: "Majaz refers to using an expression beyond its original meaning because a relationship and contextual indication point to the intended sense. The lecture treats figurative language as a real feature of Arabic, but insists that a figurative reading needs evidence. Difficulty or personal preference alone is not sufficient.",
      },
      {
        title: "Context and rhetorical choice",
        body: "Meaning can be shaped by the surrounding words, the subject being discussed, the speaker's purpose, and recognized rhetorical conventions. Expressions such as metaphor, comparison, and indirect reference must be understood within this wider setting. The interpreter should not isolate a phrase from the passage that gives it meaning.",
      },
      {
        title: "Controlling interpretation",
        body: "The categories of literal and figurative meaning are useful only when combined with Qur'anic cross-reference, Sunnah, Arabic usage, and scholarly explanation. They help explain why a passage is read in one way rather than another, while preserving the distinction between a possible meaning and the strongest supported meaning.",
      },
    ],
    keywords: ["language", "arabic", "usage", "literal", "figurative", "related"],
    cards: [
      {
        id: "taf-mid-022",
        front: "What is Haqeeqah?",
        back: "Established or literal meaning.",
        source: "TAF transcript · Unit 11",
        tags: ["language"],
      },
      {
        id: "taf-mid-023",
        front: "What is Majaaz?",
        back: "A non-original meaning indicated by a relationship and contextual evidence.",
        source: "TAF transcript · Unit 11",
        tags: ["language"],
      },
    ],
    quiz: [
      {
        id: "taf-11-q1",
        question: "What is Haqeeqah?",
        options: [
          "A non-original meaning indicated by a relationship and contextual evidence.",
          "Accept what agrees with Qur'an and Sunnah; reject what conflicts; suspend judgment on what is neither confirmed nor contradicted.",
          "Incomplete coverage, tangential reports, weak or fabricated narrations, and irrelevant Israa'iliyyat.",
          "Established or literal meaning.",
        ],
        correct: 3,
        explanation: "Established or literal meaning. (Review TAF transcript · Unit 11.)",
      },
    ],
    keyTakeaway:
      "A figurative interpretation requires contextual and linguistic evidence; it cannot be chosen simply because the literal meaning feels difficult.",
    sourceTranscript: "../TAF/transcript/11.md",
  },
  {
    id: 12,
    lessonId: 12,
    title: "Implicit References, Word Order, and Qur'anic Oaths",
    slug: "lecture-12",
    url: "",
    summary:
      "This lecture examines additional linguistic tools for tafsir, including implicit references, word order, emphasis, and Qur'anic oaths. It shows how the Qur'an can communicate through what is left understood, through the placement of words, and through rhetorical forms that direct attention to a truth being affirmed.",
    learningSections: [
      {
        title: "Implicit meaning and omitted elements",
        body: "Arabic can leave part of an expression understood when the context makes it clear. This does not mean that the interpreter may invent whatever unstated material is convenient. The omitted meaning must be supported by grammar, context, established usage, or another clear indication in the text.",
      },
      {
        title: "Word order and emphasis",
        body: "The Qur'an's arrangement of words can place emphasis on a person, action, restriction, or contrast. Moving an element forward or leaving it in its expected position may affect what the listener notices. A translation that preserves only the basic vocabulary can miss this rhetorical relationship.",
      },
      {
        title: "Qur'anic oaths",
        body: "The Qur'an uses oaths to draw attention to signs, realities, and truths that follow. The object of the oath may be a created thing, while the emphasis belongs to the statement being affirmed. Interpreting an oath therefore requires examining both what is sworn by and the message connected to it.",
      },
      {
        title: "A layered approach",
        body: "These topics reinforce the wider linguistic method: begin with the Arabic text, examine its immediate context, compare related passages, and then consider rhetorical and transmitted explanations. The goal is not to over-read every stylistic choice, but to notice meaningful features that contribute to the passage's guidance.",
      },
    ],
    keywords: ["literary-forms", "implicit", "references", "word", "order", "anic"],
    cards: [
      {
        id: "taf-mid-024",
        front: "What is the purpose of Mubhamaat?",
        back: "Leaving identities unspecified can focus attention on the lesson and universal application.",
        source: "TAF transcript · Unit 12",
        tags: ["literary-forms"],
      },
    ],
    quiz: [
      {
        id: "taf-12-q1",
        question: "What is the purpose of Mubhamaat?",
        options: [
          "Leaving identities unspecified can focus attention on the lesson and universal application.",
          "Accept what agrees with Qur'an and Sunnah; reject what conflicts; suspend judgment on what is neither confirmed nor contradicted.",
          "Incomplete coverage, tangential reports, weak or fabricated narrations, and irrelevant Israa'iliyyat.",
          "He preserves reports with isnads so later scholars can assess them.",
        ],
        correct: 0,
        explanation:
          "Leaving identities unspecified can focus attention on the lesson and universal application. (Review TAF transcript · Unit 12.)",
      },
    ],
    keyTakeaway:
      "Qur'anic meaning is carried not only by vocabulary but also by implication, arrangement, emphasis, and rhetorical form.",
    sourceTranscript: "../TAF/transcript/12.md",
  },
  {
    id: 13,
    lessonId: 13,
    title: "Qur'anic Argumentation and Stories",
    slug: "lecture-13",
    url: "",
    summary:
      "This lecture concludes the foundations section by examining Qur'anic argumentation and stories. It explains how the Qur'an establishes conclusions through signs, questions, dialogue, examples, and repeated narrative patterns, and it introduces the way scholars have studied these features before turning to specific tafsir works.",
    learningSections: [
      {
        title: "How the Qur'an argues",
        body: "The Qur'an argues through direct statements, questions, comparisons, observed signs, historical examples, and dialogue. These forms address the intellect, conscience, and lived experience of the listener. An interpreter should therefore ask what conclusion a passage is establishing and how its argument leads the audience there.",
      },
      {
        title: "The purpose of Qur'anic stories",
        body: "Qur'anic stories select and arrange details for guidance. They may repeat an event with different emphases because each context serves a distinct lesson. The purpose is not to provide a complete chronology of every event, but to expose patterns of belief, rejection, patience, accountability, and divine support.",
      },
      {
        title: "Dialogue and example",
        body: "The lecture highlights dialogue as a way the Qur'an presents competing claims and answers them. Conversations involving prophets and opponents allow the reader to follow the reasoning rather than only receive a conclusion. Examples from earlier peoples also show how ideas become actions and how actions produce consequences.",
      },
      {
        title: "Transition to tafsir works",
        body: "The course now moves from background disciplines to examples of tafsir and its different methodologies. The history of Qur'anic studies includes works focused on individual linguistic or thematic questions as well as broader commentaries. This transition makes the earlier tools practical: students will compare how different mufassirun use them.",
      },
    ],
    keywords: ["stories", "anic", "argumentation"],
    cards: [
      {
        id: "taf-mid-025",
        front: "What is the focus of Qur'anic stories?",
        back: "Guidance through belief, choices, attitudes, dialogue, and consequences rather than exhaustive biography.",
        source: "TAF transcript · Unit 13",
        tags: ["stories"],
      },
    ],
    quiz: [
      {
        id: "taf-13-q1",
        question: "What is the focus of Qur'anic stories?",
        options: [
          "Accept what agrees with Qur'an and Sunnah; reject what conflicts; suspend judgment on what is neither confirmed nor contradicted.",
          "Guidance through belief, choices, attitudes, dialogue, and consequences rather than exhaustive biography.",
          "Incomplete coverage, tangential reports, weak or fabricated narrations, and irrelevant Israa'iliyyat.",
          "He preserves reports with isnads so later scholars can assess them.",
        ],
        correct: 1,
        explanation:
          "Guidance through belief, choices, attitudes, dialogue, and consequences rather than exhaustive biography. (Review TAF transcript · Unit 13.)",
      },
    ],
    keyTakeaway:
      "Qur'anic arguments and stories are purposeful forms of guidance, not merely historical information or literary decoration.",
    sourceTranscript: "../TAF/transcript/13.md",
  },
  {
    id: 14,
    lessonId: 14,
    title: "Tafsir by Transmitted Reports: Method and Examples",
    slug: "lecture-14",
    url: "",
    summary:
      "This lecture begins the survey of tafsir by transmitted reports, or tafsir bil-riwayah. It explains how interpreters use the Qur'an, Prophetic reports, Companions, and early generations, then considers representative works and the importance of comparing transmitted material with its chains, wording, and context.",
    learningSections: [
      {
        title: "What transmitted tafsir prioritizes",
        body: "Tafsir bil-riwayah gives priority to explanations transmitted from the Qur'an, the Prophet ﷺ, the Companions, and the early generations. An isnad identifies the chain of transmission, an athar commonly names an early report, and marwiyyat refers to a collected body of narrations without guaranteeing authenticity. The method preserves the first community's understanding rather than making personal reflection the starting point.",
      },
      {
        title: "The growth of the literature",
        body: "Early material was often preserved as reports connected to particular verses or topics. Tafsir Abd al-Razzaq is associated with Abd al-Razzaq al-San'ani, and Tafsir Sufyan al-Thawri preserves material attributed to Sufyan al-Thawri. Marwiyyat al-Imam Ahmad fi al-Tafsir collects reports transmitted from or through Ahmad ibn Hanbal. Such compilations helped the literature develop from individual narrations into commentaries arranged passage by passage.",
      },
      {
        title: "Using reports responsibly",
        body: "A transmitted explanation is not automatically equal in strength to every other report. The interpreter must consider its chain, the reliability of its transmitters, its wording, and whether it conflicts with stronger evidence. Where several reports exist, the mufassir may record the disagreement and explain which view appears weightier.",
      },
      {
        title: "Why the method matters",
        body: "Transmitted tafsir protects interpretation from being detached from the first audience and from the Prophet's explanation. At the same time, its method requires scholarly judgment: collecting reports, distinguishing levels of evidence, and relating them to Arabic and the passage's context.",
      },
    ],
    objectives: [
      "Identify the principal transmitted sources used in tafsir bil-riwayah.",
      "Explain why a transmitted report still requires evaluation.",
      "Apply the three-way rule when encountering Israa'iliyyat.",
    ],
    coreTerms: ["tafsir bil-riwayah", "isnad", "marwiyyat", "Israa'iliyyat"],
    misconception:
      "Calling a report 'transmitted' does not make it authentic or equally authoritative. Its source, chain, wording, and relationship to stronger evidence still matter.",
    comparison: {
      title: "Kinds of transmitted evidence",
      columns: ["Source", "What it contributes", "What the reader must check"],
      rows: [
        [
          "The Qur'an",
          "One passage clarifies another through wording, context, or a parallel account.",
          "That the passages genuinely address the same subject or expression.",
        ],
        [
          "Prophetic explanation",
          "Authoritative explanation, application, or specification of revelation.",
          "Authenticity, wording, and whether the report directly explains the verse.",
        ],
        [
          "Companion or early report",
          "Language, context, and the understanding of those closest to revelation.",
          "Attribution, disagreement among reports, and whether the statement is interpretation or transmitted knowledge.",
        ],
        [
          "Israa'iliyyat",
          "Background details found in reports from earlier communities.",
          "Accept what revelation confirms, reject what it contradicts, and suspend judgment otherwise.",
        ],
      ],
    },
    workedCase: {
      title: "A detail the revelation neither confirms nor denies",
      prompt:
        "A commentary names the exact tree involved in a Qur'anic story, but the Qur'an and authentic Sunnah do not identify it. The report comes through material associated with earlier communities. Should the detail be taught as established fact?",
      analysis:
        "No. First ask whether the detail affects the guidance of the passage. Then apply the three-way rule: the report is not accepted as revelation because no sound text confirms it, and it is not rejected merely because no text mentions it. Judgment is suspended, and the detail should not be presented with certainty.",
      principle:
        "Israa'iliyyat that are neither confirmed nor contradicted may be mentioned cautiously, but belief and interpretation must not depend on them.",
    },
    keywords: [
      "tafsir bil-riwayah",
      "isnad",
      "marwiyyat",
      "israa'iliyyat",
      "bir-riwaayah",
      "israailiyaat",
    ],
    cards: [
      {
        id: "taf-001",
        front: "What is the safe three-way rule for Israa'iliyyat?",
        back: "Accept what agrees with Qur'an and Sunnah; reject what conflicts; suspend judgment on what is neither confirmed nor contradicted.",
        source: "TAF transcript · Unit 14",
        tags: ["bir-riwaayah", "israailiyaat"],
      },
      {
        id: "taf-002",
        front: "What are common limitations of transmitted tafsir?",
        back: "Incomplete coverage, tangential reports, weak or fabricated narrations, and irrelevant Israa'iliyyat.",
        source: "TAF transcript · Unit 14",
        tags: ["bir-riwaayah"],
      },
    ],
    quiz: [
      {
        id: "taf-14-q1",
        question: "What best defines tafsir bil-riwayah?",
        options: [
          "Interpretation based primarily on transmitted evidence from the Qur'an, Sunnah, Companions, and early generations.",
          "Any interpretation that quotes an earlier book, regardless of authenticity.",
          "Interpretation based only on Arabic grammar without transmitted evidence.",
          "A commentary that records reports but never evaluates them.",
        ],
        correct: 0,
        explanation:
          "Tafsir bil-riwayah begins with inherited explanations from authoritative early sources; collection and evaluation remain part of the method.",
      },
      {
        id: "taf-14-q2",
        question: "Why is a transmitted explanation not automatically conclusive?",
        options: [
          "Early Muslims never interpreted the Qur'an.",
          "Reports may differ in authenticity, wording, attribution, and compatibility with stronger evidence.",
          "Arabic language always overrides transmitted evidence.",
          "Only reports found in modern commentaries can be used.",
        ],
        correct: 1,
        explanation:
          "A report must be evaluated by its chain, transmitters, wording, context, and relationship to stronger evidence.",
      },
      {
        id: "taf-14-q3",
        question:
          "What is the correct treatment of an Israa'ili report that revelation neither confirms nor contradicts?",
        options: [
          "Accept it as part of the Qur'an.",
          "Reject it as necessarily false.",
          "Suspend judgment and do not base belief or interpretation upon it.",
          "Treat it as stronger than a Companion's explanation.",
        ],
        correct: 2,
        explanation:
          "The safe three-way rule requires suspension where revelation provides neither confirmation nor contradiction.",
      },
      {
        id: "taf-14-q4",
        question:
          "Which question most directly tests whether a Prophetic report can explain a verse?",
        options: [
          "Is the report popular in public lectures?",
          "Does it contain an unusual story?",
          "Was it translated into English?",
          "Is it authentic, and does its wording actually address the verse?",
        ],
        correct: 3,
        explanation:
          "Authenticity and relevance to the verse are both necessary; popularity or narrative appeal is not evidence.",
      },
    ],
    keyTakeaway:
      "Tafsir by transmitted reports is rooted in inherited explanations, but those reports still require careful collection, evaluation, and comparison.",
    sourceTranscript: "../TAF/transcript/14.md",
  },
  {
    id: 15,
    lessonId: 15,
    title: "Further Examples of Tafsir by Transmitted Reports",
    slug: "lecture-15",
    url: "",
    summary:
      "This lecture continues the study of transmitted tafsir by comparing several major commentators and the kinds of material they preserve. The examples show that works based on reports can still differ in organization, linguistic analysis, selection of evidence, and the amount of personal evaluation included by the author.",
    learningSections: [
      {
        title: "Comparing commentators",
        body: "The lecture centers on al-Tabari's Jami al-Bayan, commonly known as Tafsir al-Tabari. al-Tabari preserves reports with isnads, discusses Arabic usage, compares interpretations, and makes his own assessment visible. This combination shows how a transmitted commentary can preserve inherited evidence while still exercising scholarly judgment.",
      },
      {
        title: "Narration and authorial voice",
        body: "Some works primarily assemble reports and make the chain of transmission visible. Others combine transmitted material with linguistic or legal discussion and tarjih, the weighing of evidence to identify the stronger view. The reader must distinguish a quoted narration from the commentator's authorial voice, especially when the author signals a preferred interpretation.",
      },
      {
        title: "The value of multiple works",
        body: "Reading more than one transmitted commentary can reveal both the continuity of early interpretation and the range of scholarly judgment. It also helps students notice when a view is widely transmitted, when it is one opinion among several, and when a later author adds analysis beyond the original report.",
      },
      {
        title: "Methodological lesson",
        body: "The main lesson is not simply to collect quotations. A responsible reader tracks who said what, how the material was transmitted, how the author evaluates it, and how the explanation fits the Qur'anic wording. This is the same method of accountability introduced in the foundations section.",
      },
    ],
    objectives: [
      "Separate quoted narration from a commentator's own analysis.",
      "Compare transmitted commentaries by organization, attribution, and evaluation.",
      "Explain why consulting more than one commentary can clarify the status of a view.",
    ],
    coreTerms: ["al-Tabari", "isnad", "tarjih", "authorial voice"],
    misconception:
      "Two works classified as tafsir bil-riwayah do not necessarily present or assess the same reports in the same way.",
    comparison: {
      title: "How transmitted commentaries can differ",
      columns: ["Feature", "Report-dominant presentation", "More evaluative presentation"],
      rows: [
        [
          "Attribution",
          "The chain and speaker are kept highly visible.",
          "Reports may be summarized after their sources are identified.",
        ],
        [
          "Organization",
          "Several reports may be placed together under a verse.",
          "Reports may be grouped by interpretation or argument.",
        ],
        [
          "Authorial voice",
          "Preference may remain implicit or brief.",
          "The author may compare evidence and state a preferred view.",
        ],
        [
          "Use for study",
          "Excellent for tracing what was transmitted.",
          "Helpful for seeing why one transmitted view may be preferred.",
        ],
      ],
    },
    workedCase: {
      title: "The quotation ends, but the explanation continues",
      prompt:
        "A commentary quotes an early report and then adds a linguistic argument without clearly changing paragraphs. A student attributes the entire discussion to the early authority. How should the passage be checked?",
      analysis:
        "Trace the grammatical markers of quotation, identify the named speaker, and note where the commentator resumes speaking. Then consult another edition or commentary to see how the same report is transmitted. The linguistic argument may be valuable, but it must be attributed to its actual author.",
      principle:
        "Always distinguish the transmitted report from the commentator's selection, arrangement, and analysis.",
    },
    keywords: ["al-tabari", "isnad", "tarjih", "authorial voice", "tabari", "further"],
    cards: [
      {
        id: "taf-003",
        front: "What is a key strength of al-Tabari?",
        back: "He preserves reports with isnads so later scholars can assess them.",
        source: "TAF transcript · Unit 15",
        tags: ["tabari"],
      },
    ],
    quiz: [
      {
        id: "taf-15-q1",
        question: "What is a key strength of al-Tabari's tafsir highlighted in the course?",
        options: [
          "It excludes every disputed interpretation.",
          "It preserves reports with isnads so later scholars can assess them.",
          "It limits tafsir to legal verses.",
          "It replaces transmitted reports with philosophical reasoning.",
        ],
        correct: 1,
        explanation:
          "Keeping isnads visible preserves evidence for later evaluation rather than requiring readers to accept every report uncritically.",
      },
      {
        id: "taf-15-q2",
        question:
          "Why can two transmitted commentaries reach different presentations of the same verse?",
        options: [
          "Only one of them can contain any transmitted evidence.",
          "Every mufassir used a different Qur'anic text.",
          "They may select, arrange, supplement, and evaluate overlapping reports differently.",
          "Transmitted tafsir prohibits comparing reports.",
        ],
        correct: 2,
        explanation:
          "A shared source base does not remove authorial decisions about selection, organization, language, and preference.",
      },
      {
        id: "taf-15-q3",
        question:
          "What should a reader identify before attributing a statement to an early authority?",
        options: [
          "Where the quoted report ends and the commentator's own analysis begins.",
          "Whether the statement is the longest paragraph.",
          "Whether the commentary is available in translation.",
          "Whether the conclusion agrees with the reader's prior view.",
        ],
        correct: 0,
        explanation:
          "Accurate attribution requires separating narration from the later author's explanatory voice.",
      },
      {
        id: "taf-15-q4",
        question: "What is the best reason to consult several transmitted commentaries?",
        options: [
          "To count which book has the most pages.",
          "To avoid evaluating chains of transmission.",
          "To assume the latest work is always strongest.",
          "To distinguish widely transmitted views, isolated reports, and later analysis.",
        ],
        correct: 3,
        explanation:
          "Comparison makes continuity, disagreement, and later authorial contribution easier to see.",
      },
    ],
    keyTakeaway:
      "Transmitted tafsir shares a source base across generations, but commentators differ in how they organize, evaluate, and supplement that material.",
    sourceTranscript: "../TAF/transcript/15.md",
  },
  {
    id: 16,
    lessonId: 16,
    title: "Medieval Mixed-Method Tafsir",
    slug: "lecture-16",
    url: "",
    summary:
      "This lecture examines medieval tafsir works that combine transmitted reports with language, grammar, theology, law, and reasoned analysis. These commentaries show how the categories of tafsir overlap: an author may rely heavily on inherited material while also resolving linguistic questions and weighing competing interpretations.",
    learningSections: [
      {
        title: "From pure transmission to mixed methods",
        body: "The lecture moves from works that emphasize narration to commentaries that use narration alongside other tools. This does not necessarily mean abandoning transmitted evidence. Rather, the commentator places reports within a wider discussion of grammar, rhetoric, law, theology, and the relationship between verses.",
      },
      {
        title: "How mixed-method tafsir works",
        body: "A commentator may present reports about a verse, explain the Arabic construction, compare possible meanings, and then select an interpretation. The result can be more expansive than a report collection, but it also requires the reader to identify which parts are transmitted and which represent the author's reasoning.",
      },
      {
        title: "Strengths and risks",
        body: "Mixed-method works preserve the inherited tradition while making it useful for difficult linguistic and theological questions. Their risk is that a reader may confuse a later analysis with a Prophetic or Companion explanation. Careful attribution and attention to the author's method are therefore essential.",
      },
      {
        title: "Reading examples as methodology",
        body: "al-Suyuti's al-Durr al-Manthur uses abbreviated isnads while naming earlier sources. Ibn al-Jawzi's Zad al-Masir, Ibn Kathir's tafsir, al-Baghawi's Ma'alim al-Tanzil, and Ibn Atiyyah's al-Muharrar al-Wajiz combine transmitted material with different degrees of language, law, theology, and evaluation. These examples should be compared as methods, not merely memorized as titles.",
      },
    ],
    objectives: [
      "Recognize a mixed-method tafsir rather than forcing a work into a single category.",
      "Separate transmitted evidence from linguistic or theological analysis.",
      "Evaluate both the strengths and risks of shortening source attribution.",
    ],
    coreTerms: ["mixed-method tafsir", "isnad", "linguistic analysis", "tarjih"],
    misconception:
      "Using grammar, law, or reason alongside reports does not automatically make a commentary opposed to transmitted tafsir.",
    comparison: {
      title: "Report collection and mixed-method commentary",
      columns: ["Dimension", "Report-focused work", "Mixed-method work"],
      rows: [
        [
          "Primary activity",
          "Collect and attribute inherited explanations.",
          "Combine reports with language, law, theology, or reasoned preference.",
        ],
        [
          "Typical strength",
          "Preserves early evidence and disagreement.",
          "Explains difficult wording and evaluates competing possibilities.",
        ],
        [
          "Typical risk",
          "Weak or tangential reports may accumulate.",
          "Later reasoning may be mistaken for transmitted authority.",
        ],
        [
          "Reader's task",
          "Evaluate authenticity and relevance.",
          "Identify the source and evidentiary status of each part of the argument.",
        ],
      ],
    },
    workedCase: {
      title: "A source name replaces the full chain",
      prompt:
        "A later commentary attributes a report to an earlier collection but omits the full isnad. Does the shorter citation make the report authentic, inauthentic, or something that still requires checking?",
      analysis:
        "The omission changes how the evidence is presented, not automatically its authenticity. The reader should return to the named source, locate the report and its chain, then apply the relevant hadith and tafsir evaluation. A compact citation is useful for organization but cannot substitute for verification.",
      principle:
        "Abbreviated attribution preserves a path to the source; it does not itself establish the strength of the report.",
    },
    keywords: [
      "mixed-method tafsir",
      "isnad",
      "linguistic analysis",
      "tarjih",
      "suyuti",
      "medieval",
    ],
    cards: [
      {
        id: "taf-004",
        front: "What did al-Suyuti remove?",
        back: "Full isnads; he generally named the source book instead.",
        source: "TAF transcript · Unit 16",
        tags: ["suyuti"],
      },
    ],
    quiz: [
      {
        id: "taf-16-q1",
        question: "What makes a tafsir 'mixed-method'?",
        options: [
          "It combines transmitted reports with tools such as language, law, theology, and reasoned analysis.",
          "It mixes several translations without consulting Arabic.",
          "It accepts every report and every opinion as equal.",
          "It discusses only verses that have no early explanations.",
        ],
        correct: 0,
        explanation:
          "Mixed-method tafsir places transmitted evidence within a wider disciplined analysis rather than abandoning it.",
      },
      {
        id: "taf-16-q2",
        question: "What did al-Suyuti generally remove when presenting earlier reports?",
        options: [
          "All references to earlier sources.",
          "The Qur'anic verses being explained.",
          "Full isnads, usually naming the source book instead.",
          "Every report involving linguistic interpretation.",
        ],
        correct: 2,
        explanation:
          "The course highlights his abbreviation of full chains while generally retaining attribution to source works.",
      },
      {
        id: "taf-16-q3",
        question: "What is the main attribution risk in a mixed-method commentary?",
        options: [
          "The commentary must contain no transmitted reports.",
          "The reader may confuse the author's later analysis with Prophetic or early explanation.",
          "The Arabic text will necessarily be changed.",
          "Every juristic observation becomes a hadith.",
        ],
        correct: 1,
        explanation:
          "The reader must keep the evidentiary status of narration, language, and authorial reasoning distinct.",
      },
      {
        id: "taf-16-q4",
        question:
          "A commentary names an earlier source but omits the isnad. What should the reader do?",
        options: [
          "Assume the report is fabricated.",
          "Assume the named book guarantees authenticity.",
          "Ignore the report because short citations are forbidden.",
          "Locate it in the named source and evaluate the original transmission.",
        ],
        correct: 3,
        explanation:
          "A source citation enables verification; it does not replace evaluation of the report.",
      },
    ],
    keyTakeaway:
      "Many classical tafsir works are mixed-method commentaries that combine transmitted evidence with disciplined linguistic and analytical reasoning.",
    sourceTranscript: "../TAF/transcript/16.md",
  },
  {
    id: 17,
    lessonId: 17,
    title: "Tafsir by Opinion: Principles and Examples",
    slug: "lecture-17",
    url: "",
    summary:
      "This lecture discusses tafsir by opinion, or tafsir bil-dirayah, and distinguishes qualified reasoning from condemned interpretation based on ignorance or preference. It considers the evidence used by scholars on both sides and explains the conditions under which language, context, and principles may be used to derive meaning.",
    learningSections: [
      {
        title: "The concern about personal opinion",
        body: "Tafsir bil-ra'y involves reasoned judgment and may be qualified or blameworthy depending on method and evidence. Reports warning against speaking about the Qur'an by ra'y condemn interpretation without knowledge or a recognized method. A person who forces a verse to support a private idea is not doing qualified tafsir bil-dirayah.",
      },
      {
        title: "Evidence for reflection",
        body: "The lecture also points to Qur'anic encouragement toward tadabbur: attentive reflection on meaning and guidance. Muslims are expected to engage revelation, but personal tadabbur is not automatically formal tafsir. The issue is whether a claim about intended meaning operates within the limits set by revelation, language, and scholarly method.",
      },
      {
        title: "Qualified dirayah",
        body: "Qualified reasoning uses Arabic grammar and rhetoric, the relationships between passages, known principles of law and theology, and the accumulated explanations of earlier scholars. It can compare possibilities and infer implications, but it cannot make the text say the opposite of its clear meaning.",
      },
      {
        title: "How to evaluate an interpretation",
        body: "al-Zamakhshari's al-Kashshaf is renowned for Arabic rhetoric, Fakhr al-Din al-Razi's Mafatih al-Ghayb for expansive rational analysis, and Ibn Ashur's al-Tahrir wa al-Tanwir for modern-era linguistic and purposive analysis. Each must be evaluated by its actual evidence, theological assumptions, handling of stronger sources, and distinction between certainty and speculation.",
      },
    ],
    objectives: [
      "Distinguish qualified tafsir bil-dirayah from interpretation based on preference.",
      "List the main controls governing valid reasoned interpretation.",
      "Evaluate whether a proposed meaning is linguistically and evidentially defensible.",
    ],
    coreTerms: ["tafsir bil-ra'y", "tafsir bil-dirayah", "ra'y", "tadabbur"],
    misconception:
      "The warnings against tafsir by opinion do not prohibit every use of reason; they prohibit speaking without knowledge, evidence, or a recognized method.",
    comparison: {
      title: "Qualified reasoning and condemned opinion",
      columns: ["Test", "Qualified dirayah", "Condemned personal opinion"],
      rows: [
        [
          "Starting point",
          "Begins from the Qur'anic wording and relevant evidence.",
          "Begins with a preferred conclusion and recruits the verse afterward.",
        ],
        [
          "Tools",
          "Uses Arabic, context, Sunnah, early tafsir, and established principles.",
          "Relies on intuition, ideology, or an isolated possibility.",
        ],
        [
          "Treatment of limits",
          "Distinguishes certainty, probability, and speculation.",
          "States an unsupported possibility as Allah's intended meaning.",
        ],
        [
          "Response to contrary evidence",
          "Revises or qualifies the conclusion.",
          "Overrides, ignores, or redefines stronger evidence.",
        ],
      ],
    },
    workedCase: {
      title: "A possible dictionary meaning",
      prompt:
        "An interpreter finds a rare dictionary meaning for a Qur'anic word and uses it to support a new doctrine, although the surrounding passage, common Arabic usage, and early explanations point elsewhere. Is lexical possibility enough?",
      analysis:
        "No. A dictionary may show that a meaning exists somewhere in the language, but tafsir asks what the word means in this construction and context. Grammar, usage, passage-level coherence, Prophetic explanation, and early interpretation must all be considered. A remote possibility cannot displace stronger contextual evidence.",
      principle:
        "A meaning must be possible in Arabic and probable in context; lexical possibility alone does not establish intended meaning.",
    },
    keywords: [
      "tafsir bil-ra'y",
      "tafsir bil-dirayah",
      "ra'y",
      "tadabbur",
      "bir-ray",
      "zamakhshari",
    ],
    cards: [
      {
        id: "taf-005",
        front: "Who wrote al-Kashshaf?",
        back: "Abu al-Qasim al-Zamakhshari.",
        source: "TAF transcript · Unit 17",
        tags: ["bir-ray", "zamakhshari"],
      },
      {
        id: "taf-006",
        front: "What famous criticism is made of Fakhr al-Din al-Razi's tafsir?",
        back: "It contains everything except tafsir.",
        source: "TAF transcript · Unit 17",
        tags: ["bir-ray", "razi"],
      },
    ],
    quiz: [
      {
        id: "taf-17-q1",
        question: "Which description best fits qualified tafsir bil-dirayah?",
        options: [
          "Interpretation based on personal sincerity alone.",
          "Reasoning governed by revelation, Arabic, context, and established interpretive principles.",
          "Rejecting all transmitted explanations in favor of philosophy.",
          "Selecting any dictionary meaning that supports a desired conclusion.",
        ],
        correct: 1,
        explanation:
          "Qualified dirayah uses reason as a disciplined tool within the limits of revelation and language.",
      },
      {
        id: "taf-17-q2",
        question: "What do warnings against tafsir by personal opinion primarily condemn?",
        options: [
          "All reflection on the Qur'an.",
          "Learning Arabic grammar.",
          "Comparing earlier scholarly interpretations.",
          "Speaking about Allah's intended meaning without knowledge or method.",
        ],
        correct: 3,
        explanation:
          "The problem is unsupported assertion and preference-driven reading, not disciplined reflection.",
      },
      {
        id: "taf-17-q3",
        question:
          "Which evidence most weakens a proposed new meaning based only on a rare dictionary definition?",
        options: [
          "The meaning conflicts with context, normal usage, and stronger transmitted explanations.",
          "The interpreter expresses the view cautiously.",
          "The dictionary was printed recently.",
          "The proposed meaning is easy to remember.",
        ],
        correct: 0,
        explanation:
          "Contextual and transmitted evidence determine intended usage more strongly than an isolated lexical possibility.",
      },
      {
        id: "taf-17-q4",
        question: "Who wrote al-Kashshaf?",
        options: [
          "Fakhr al-Din al-Razi.",
          "Abu Bakr al-Jassas.",
          "Abu al-Qasim al-Zamakhshari.",
          "Jalal al-Din al-Suyuti.",
        ],
        correct: 2,
        explanation:
          "al-Zamakhshari authored al-Kashshaf, a major example discussed in relation to reasoned and linguistic tafsir.",
      },
    ],
    keyTakeaway:
      "Reasoned tafsir is valid only when it is qualified, evidence-based, and governed by the Qur'an, Sunnah, Arabic, and established interpretive principles.",
    sourceTranscript: "../TAF/transcript/17.md",
  },
  {
    id: 18,
    lessonId: 18,
    title: "Fiqhi Tafsir: Legal Interpretation of the Qur'an",
    slug: "lecture-18",
    url: "",
    summary:
      "This lecture surveys fiqhi tafsir, the branch of interpretation focused on deriving legal rulings from the Qur'an. It explains that many legal commentaries are selective, compares their relationship to hadith and juristic principles, and highlights the need to distinguish the Qur'anic evidence from the author's school-based legal reasoning.",
    learningSections: [
      {
        title: "What fiqhi tafsir focuses on",
        body: "Fiqhi tafsir concentrates on verses with legal implications: worship, transactions, family matters, punishments, testimony, and social obligations. Since only a portion of the Qur'an is directly legal in this sense, many works discuss selected passages rather than comment on every verse equally.",
      },
      {
        title: "The role of transmitted evidence",
        body: "Legal interpretation is not separated from the transmitted tradition. Commentators use hadith, statements of the Companions and early scholars, Arabic usage, and reports about revelation. They also examine how a ruling relates to other verses and to the general principles of Islamic law.",
      },
      {
        title: "School-based reasoning",
        body: "A legal commentary may reflect the principles and preferred positions of a madhhab. This can make the work systematic, but it also means the reader should distinguish the verse's wording from the jurist's reasoning and from later debate between schools. Agreement on the method does not always produce identical rulings.",
      },
      {
        title: "Reading legal disagreement",
        body: "Representative works make their legal-school frameworks visible: Abu Bakr al-Jassas wrote a Hanafi Ahkam al-Qur'an; al-Kiya al-Harrasi produced a Shafi'i work under the same genre title; and al-Qurtubi's al-Jami li-Ahkam al-Qur'an is a broad Maliki tafsir with strong legal emphasis. Muhammad Ali al-Sabuni's Rawa'i al-Bayan is a modern legal tafsir. Their differences should be traced through reports, language, istinbat, and usul al-fiqh rather than reduced to labels.",
      },
    ],
    objectives: [
      "Identify the sources and tools used in fiqhi tafsir.",
      "Separate Qur'anic wording from juristic inference and madhhab preference.",
      "Explain several methodological causes of legal disagreement.",
    ],
    coreTerms: ["fiqhi tafsir", "Ahkam al-Qur'an", "madhhab", "usul al-fiqh"],
    misconception:
      "A ruling found in a legal tafsir is not necessarily the verse's only explicit meaning; it may include juristic inference shaped by hadith, legal principles, and a madhhab.",
    comparison: {
      title: "Layers in a legal-tafsir argument",
      columns: ["Layer", "Question to ask", "Example of evidence"],
      rows: [
        [
          "Qur'anic wording",
          "What does the verse explicitly state and what is its grammatical scope?",
          "Commands, prohibitions, general or qualified expressions.",
        ],
        [
          "Transmitted explanation",
          "Does the Sunnah or an early report explain, specify, or apply the verse?",
          "Hadith, Companion practice, Asbab al-Nuzul.",
        ],
        [
          "Legal principle",
          "Which usul rule connects the evidence to the ruling?",
          "Implication of a command, general and specific, unrestricted and qualified.",
        ],
        [
          "Madhhab judgment",
          "Where does the jurist weigh competing evidence or apply a school principle?",
          "Preference between reports or reconciliation of apparently conflicting texts.",
        ],
      ],
    },
    workedCase: {
      title: "A general command and a specifying hadith",
      prompt:
        "A verse states a ruling in general terms, while an authentic hadith limits its application to a particular category. One reader ignores the hadith because the verse appears general. How should a legal mufassir approach the evidence?",
      analysis:
        "The mufassir first establishes the scope of the Qur'anic expression, then verifies that the hadith is authentic and genuinely addresses the same ruling. If it does, the Sunnah may specify the general wording rather than contradict it. Remaining disagreement may concern the report's strength or the applicable legal principle.",
      principle:
        "Fiqhi tafsir reads Qur'an, Sunnah, Arabic scope, and usul al-fiqh together; specification is not the same as contradiction.",
    },
    keywords: ["fiqhi tafsir", "ahkam al-qur'an", "madhhab", "usul al-fiqh", "fiqhi", "hanafi"],
    cards: [
      {
        id: "taf-007",
        front: "What is the common title for legal tafsir?",
        back: "Ahkam al-Qur'an.",
        source: "TAF transcript · Unit 18",
        tags: ["fiqhi"],
      },
      {
        id: "taf-008",
        front: "Who is the major Hanafi author of Ahkam al-Qur'an?",
        back: "Abu Bakr al-Jassas.",
        source: "TAF transcript · Unit 18",
        tags: ["fiqhi", "hanafi"],
      },
      {
        id: "taf-009",
        front: "What is Muhammad Ali al-Sabuni's legal tafsir?",
        back: "Rawa'i al-Bayan fi Tafsir Ayat al-Ahkam min al-Qur'an.",
        source: "TAF transcript · Unit 18",
        tags: ["fiqhi"],
      },
    ],
    quiz: [
      {
        id: "taf-18-q1",
        question: "What is the common title for tafsir works focused on legal rulings?",
        options: ["Asbab al-Nuzul.", "Ahkam al-Qur'an.", "Gharib al-Qur'an.", "Fada'il al-Qur'an."],
        correct: 1,
        explanation:
          "Ahkam al-Qur'an is the common title for commentaries devoted to legal verses and rulings.",
      },
      {
        id: "taf-18-q2",
        question:
          "Why do legal commentaries from different madhhabs sometimes reach different conclusions?",
        options: [
          "They necessarily use different Qur'anic texts.",
          "Legal tafsir excludes hadith evidence.",
          "They may assess reports, linguistic scope, and legal principles differently.",
          "Every disagreement results from rejecting Arabic grammar.",
        ],
        correct: 2,
        explanation:
          "Differences often arise from evidence evaluation and usul, not from arbitrary preference.",
      },
      {
        id: "taf-18-q3",
        question:
          "What is the best response when an authentic hadith specifies a general Qur'anic ruling?",
        options: [
          "Study the texts together; specification can clarify the scope without contradicting the verse.",
          "Ignore the hadith because the Qur'an is always read in isolation.",
          "Declare the verse abrogated immediately.",
          "Treat the madhhab's conclusion as part of the Qur'anic wording.",
        ],
        correct: 0,
        explanation:
          "The Sunnah can explain and specify Qur'anic wording; this must be distinguished from contradiction or abrogation.",
      },
      {
        id: "taf-18-q4",
        question: "Which statement correctly separates evidence from juristic reasoning?",
        options: [
          "Every legal conclusion is explicitly worded in the verse.",
          "A madhhab preference replaces the need for textual evidence.",
          "Only historical reports matter in fiqhi tafsir.",
          "The verse supplies revealed evidence, while the jurist uses language, hadith, and usul to derive and weigh rulings.",
        ],
        correct: 3,
        explanation:
          "Legal tafsir combines revealed evidence with a traceable process of juristic inference.",
      },
    ],
    keyTakeaway:
      "Fiqhi tafsir reads the Qur'an for legal guidance while relying on hadith, Arabic, legal principles, and the interpretive framework of a juristic school.",
    sourceTranscript: "../TAF/transcript/18.md",
  },
  {
    id: 19,
    lessonId: 19,
    title: "Sufi Tafsir: Mystical Interpretation of the Qur'an",
    slug: "lecture-19",
    url: "",
    summary:
      "This lecture distinguishes metaphysical Sufi tafsir from ishari tafsir, a spiritual indication offered alongside a verse's established meaning. It introduces zahir and batin, explains the acceptance conditions for ishari reflection, and examines Ibn al-Arabi's framework of wahdat al-wujud while noting that the work circulated as Tafsir Ibn Arabi is disputed in attribution.",
    learningSections: [
      {
        title: "A diverse field, not one method",
        body: "Sufi tafsir refers to interpretive approaches associated with the diverse spiritual traditions of Sufism. Following the methodological classification discussed by Muhammad Husayn al-Dhahabi, the lecture separates metaphysical Sufi tafsir from ishari tafsir. The categories describe different claims about meaning and should not be used to treat every Sufi author or spiritual reflection as though it followed one uniform method.",
      },
      {
        title: "Metaphysical Sufi tafsir",
        body: "Metaphysical Sufi tafsir reads verses through a prior account of reality. The lecture associates this approach especially with Ibn al-Arabi and explains wahdat al-wujud neutrally as the doctrine of the unity of existence before presenting the lecturer's criticism of its interpretive effects. A work circulated as Tafsir Ibn Arabi is used as an example, but its attribution to Ibn al-Arabi is disputed and must not be stated as certain.",
      },
      {
        title: "Zahir, batin, and ishari tafsir",
        body: "Zahir is the apparent meaning supported by the Arabic wording and context, while batin names an inward or hidden dimension claimed for the text. Ishari tafsir proposes a spiritual indication beyond the outward meaning without displacing it. An acceptable indication must be compatible with the wording, the Qur'an and Sunnah, and the principles of Sharia; it must not contradict the established meaning or be presented as the only meaning without evidence.",
      },
      {
        title: "Reflection, tafsir, and esoteric replacement",
        body: "A personal spiritual reflection can be beneficial without being a formal claim about Allah's intended meaning. The reader should ask whether an author presents the batin as complementing the zahir or replacing it, and whether the proposed relationship is supported by the text. Esoteric readings associated with the Batiniyyah become unacceptable when privileged hidden claims override ordinary language, revelation, or Sharia.",
      },
    ],
    objectives: [
      "Distinguish metaphysical Sufi tafsir from ishari tafsir.",
      "State the conditions for accepting a spiritual indication.",
      "Explain how zahir, batin, and disputed attribution affect the evaluation of a reading.",
    ],
    coreTerms: ["Sufi tafsir", "ishari tafsir", "zahir and batin", "wahdat al-wujud"],
    misconception:
      "A spiritually beneficial reflection is not automatically the tafsir of a verse. It must not replace the clear Arabic meaning or be attributed to Allah without evidence.",
    comparison: {
      title: "Three levels of spiritual reading",
      columns: ["Reading", "Relationship to the outward meaning", "How it should be presented"],
      rows: [
        [
          "Ordinary tafsir",
          "Explains the wording through Arabic, context, and transmitted evidence.",
          "As the verse's supported meaning, with an appropriate level of certainty.",
        ],
        [
          "Metaphysical reading",
          "Interprets the wording through a prior account of reality, such as wahdat al-wujud.",
          "As a distinct metaphysical argument whose premises and textual evidence must be tested.",
        ],
        [
          "Acceptable ishari reflection",
          "Adds a compatible spiritual lesson without cancelling the wording.",
          "As a possible reflection, not the only meaning or a replacement for tafsir.",
        ],
        [
          "Uncontrolled esoteric reading",
          "Overrides the language or contradicts revelation and Sharia.",
          "Rejected as an interpretation of the verse.",
        ],
      ],
    },
    workedCase: {
      title: "A spiritual lesson drawn from physical light",
      prompt:
        "A teacher explains a verse mentioning physical light according to its Arabic context, then adds that guidance also illuminates the believer's heart. Is the second statement necessarily the verse's tafsir?",
      analysis:
        "The additional lesson may be a sound reflection if it agrees with revelation and does not replace the contextual meaning. It should be labelled as an indication or application unless textual evidence establishes it as the intended explanation. Its spiritual value does not remove the need for careful attribution.",
      principle:
        "A compatible spiritual indication may accompany the outward meaning, but it cannot cancel it or be presented as Allah's intended meaning without evidence.",
    },
    keywords: [
      "sufi tafsir",
      "ishari tafsir",
      "zahir and batin",
      "wahdat al-wujud",
      "sufi",
      "ishaaree",
    ],
    cards: [
      {
        id: "taf-010",
        front: "What are the two Sufi approaches?",
        back: "Metaphysical/philosophical and ishari/symbolic.",
        source: "TAF transcript · Unit 19",
        tags: ["sufi"],
      },
      {
        id: "taf-011",
        front: "What must ishari meaning never do?",
        back: "Contradict or replace the clear Arabic meaning.",
        source: "TAF transcript · Unit 19",
        tags: ["sufi", "ishaaree"],
      },
      {
        id: "taf-012",
        front: "Who is the major metaphysical Sufi example?",
        back: "Ibn al-Arabi, al-Shaykh al-Akbar.",
        source: "TAF transcript · Unit 19",
        tags: ["sufi"],
      },
    ],
    quiz: [
      {
        id: "taf-19-q1",
        question: "What are the two broad Sufi approaches identified in the course?",
        options: [
          "Legal and linguistic.",
          "Metaphysical Sufi tafsir and ishari tafsir.",
          "Makki and Madani.",
          "Transmitted and scientific.",
        ],
        correct: 1,
        explanation:
          "The lecture distinguishes metaphysical or philosophical interpretation from ishaaree symbolic indications.",
      },
      {
        id: "taf-19-q2",
        question: "What must an acceptable ishari indication never do?",
        options: [
          "Encourage spiritual reflection.",
          "Use an analogy.",
          "Contradict or replace the clear Arabic meaning.",
          "Remain secondary to the outward meaning.",
        ],
        correct: 2,
        explanation:
          "A spiritual indication remains accountable to Arabic, revelation, and Sharia and cannot displace the established meaning.",
      },
      {
        id: "taf-19-q3",
        question:
          "How should a beneficial reflection without evidence of intended meaning be labelled?",
        options: [
          "As a possible reflection or application, not necessarily the tafsir of the verse.",
          "As the only valid meaning.",
          "As a Prophetic explanation.",
          "As an abrogated interpretation.",
        ],
        correct: 0,
        explanation:
          "Benefit alone does not establish that Allah intended the proposed meaning in that verse.",
      },
      {
        id: "taf-19-q4",
        question: "Which figure is the lecture's major metaphysical Sufi example?",
        options: [
          "al-Tabari.",
          "al-Jassas.",
          "Tantawi Jawhari.",
          "Ibn al-Arabi, known as al-Shaykh al-Akbar.",
        ],
        correct: 3,
        explanation:
          "The course names Ibn al-Arabi as its major example while treating the attribution of Tafsir Ibn Arabi as disputed.",
      },
    ],
    keyTakeaway:
      "An ishari reflection may accompany a verse's established meaning, but it cannot contradict, replace, or claim exclusive authority over that meaning.",
    sourceTranscript: "../TAF/transcript/19.md",
  },
  {
    id: 20,
    lessonId: 20,
    title: "Shia Tafsir: Background and Methodology",
    slug: "lecture-20",
    url: "",
    summary:
      "This lecture surveys Shia tafsir with particular attention to the Twelver Shia tradition. It explains how the doctrine of Imamate grants the Imams a tradition-specific interpretive authority and how that premise shapes report selection, readings about leadership, treatment of the Sahabah, and the relationship between outward and symbolic meanings.",
    learningSections: [
      {
        title: "Scope and historical setting",
        body: "Shia tafsir is not one undifferentiated method. The lecture focuses particularly on the Twelver Shia tradition and uses selected early, medieval, and contemporary examples to show how historical and theological commitments shape interpretation. Claims should therefore be attached to the specific tradition, source, or commentary under discussion.",
      },
      {
        title: "Authority and interpretation",
        body: "Imamate is the Twelver doctrine of divinely guided leadership. In this context, an Imam is not merely a prayer leader but one of the specially authoritative leaders recognized by the tradition. Reports attributed to the Imams therefore become a major source for tafsir. This differs from the Sunni framework described in the course, which gives primary human authority to Prophet Muhammad ﷺ and then weighs reports from the Sahabah (Companions) and early generations.",
      },
      {
        title: "Report selection and doctrinal readings",
        body: "Beliefs about the Imams and the Sahabah can influence which reports are accepted, how chains and speakers are evaluated, and how verses about authority or leadership are read. Some passages also receive both outward and symbolic readings. The student should trace each step from the doctrinal premise to report selection and then to the proposed meaning rather than treating the conclusion as self-evident.",
      },
      {
        title: "A fair comparative method",
        body: "A fair comparison first identifies the commentary's specific Shia tradition, sources, authority claims, and criteria for accepting reports. It then tests the Arabic wording, context, outward and symbolic readings, and treatment of contrary evidence. Describing the method accurately is a prerequisite for evaluation, not an endorsement of its premises.",
      },
    ],
    objectives: [
      "Explain how a theory of religious authority shapes tafsir.",
      "Trace the relationship between doctrine, report selection, and interpretation.",
      "Apply a consistent framework when comparing Sunni and Twelver Shia commentaries.",
    ],
    coreTerms: ["Twelver Shia", "Imamate", "Imam", "interpretive authority"],
    misconception:
      "Shia tafsir is not a single undifferentiated commentary. Works and periods vary, even though doctrines of Imamate and reports attributed to the Imams strongly shape the tradition.",
    comparison: {
      title: "Authority as a methodological starting point",
      columns: [
        "Question",
        "Sunni framework described in the course",
        "Twelver Shia framework described in the course",
      ],
      rows: [
        [
          "Primary human authority after revelation",
          "The Prophet, followed by the Companions and early generations according to evidentiary weight.",
          "The Prophet and specially authoritative Imams.",
        ],
        [
          "Key transmitted material",
          "Hadith and early reports evaluated through Sunni transmission disciplines.",
          "Reports attributed to the Imams alongside other transmitted material.",
        ],
        [
          "Verses about leadership",
          "Read through Arabic, context, Sunnah, and early reports.",
          "Often read in relation to Imamate and the authority of the Prophet's household.",
        ],
        [
          "Fair evaluation",
          "Test attribution, language, context, and consistency with the method's stated sources.",
          "Use the same tests while also examining the doctrinal claim that grants special authority.",
        ],
      ],
    },
    workedCase: {
      title: "A doctrine directs the reading",
      prompt:
        "A commentary interprets a general verse about guidance as referring exclusively to a particular Imam, based on a report accepted within its tradition. What should a comparative reader examine before accepting or rejecting the interpretation?",
      analysis:
        "Identify the report and its claimed authority, test whether the Qur'anic wording and context support exclusivity, and ask how the commentary handles competing reports or broader readings. The doctrinal premise and the textual argument should be evaluated separately rather than assumed or dismissed without analysis.",
      principle:
        "Understand the authority claim, verify its evidence, and then test whether the proposed interpretation is carried by the verse's language and context.",
    },
    keywords: ["twelver shia", "imamate", "imam", "interpretive authority", "shia", "tafsir"],
    cards: [
      {
        id: "taf-013",
        front: "What is a central Twelver Shia interpretive claim?",
        back: "The Imams possess special authority to explain the Qur'an.",
        source: "TAF transcript · Unit 20",
        tags: ["shia"],
      },
    ],
    quiz: [
      {
        id: "taf-20-q1",
        question: "What is a central Shia interpretive claim discussed in the lecture?",
        options: [
          "Translations replace the Arabic Qur'an.",
          "The Imams possess special authority to explain the Qur'an.",
          "Only legal verses require tafsir.",
          "Scientific theories determine intended meaning.",
        ],
        correct: 1,
        explanation:
          "Special interpretive authority attributed to the Imams shapes the tradition's sources and readings.",
      },
      {
        id: "taf-20-q2",
        question: "How can theological commitments affect tafsir?",
        options: [
          "They can shape which reports are accepted and how verses about authority are read.",
          "They remove the need to study Arabic.",
          "They make every commentary identical.",
          "They affect titles but never interpretation.",
        ],
        correct: 0,
        explanation:
          "Doctrine can influence source selection, evidentiary authority, and the range of readings considered plausible.",
      },
      {
        id: "taf-20-q3",
        question:
          "What is the fairest first step when comparing a Shia commentary with another tradition?",
        options: [
          "Reject it based only on its label.",
          "Assume all Shia works use exactly the same method.",
          "Identify its sources, authority claims, use of language, and handling of contrary evidence.",
          "Evaluate only whether its conclusion is familiar.",
        ],
        correct: 2,
        explanation:
          "Accurate evaluation begins by understanding the work's actual method and evidence.",
      },
      {
        id: "taf-20-q4",
        question:
          "A report assigns an exclusive meaning to a general verse. Which question is most important?",
        options: [
          "Is the report emotionally powerful?",
          "Is the commentary recent?",
          "Does the view have a short name?",
          "Do the report's authority, the Arabic wording, and the context support exclusivity?",
        ],
        correct: 3,
        explanation:
          "The authority of the evidence and the verse's capacity to carry the exclusive meaning must both be tested.",
      },
    ],
    keyTakeaway:
      "Twelver Shia tafsir must be evaluated by tracing how Imamate, reports attributed to the Imams, and the Qur'anic wording interact in each interpretation.",
    sourceTranscript: "../TAF/transcript/20.md",
  },
  {
    id: 21,
    lessonId: 21,
    title: "Thematic Unity and Topical Tafsir",
    slug: "lecture-21",
    url: "",
    summary:
      "This lecture distinguishes thematic unity from topical tafsir. Thematic unity studies coherence and munasabah within a passage or surah, while topical tafsir gathers relevant verses across the Qur'an to study one subject. Fazlur Rahman's Major Themes of the Qur'an illustrates topical synthesis, while both approaches remain accountable to wording, arrangement, context, and counterevidence.",
    learningSections: [
      {
        title: "Thematic unity within a surah",
        body: "A verse can be studied closely while still belonging to a larger passage, surah, and Qur'anic structure. Thematic unity asks how the parts of a passage or surah form a coherent whole and whether they develop a central subject or movement. It complements rather than replaces detailed verse-by-verse tafsir.",
      },
      {
        title: "Munasabah and textual coherence",
        body: "Munasabah studies relationships and correspondence between verses or surahs. Scholars investigate transitions, repeated ideas, contrasts, adjacency, and the relationship between an opening and a conclusion. A proposed connection requires textual evidence; elegance alone does not prove that the arrangement carries the claimed meaning.",
      },
      {
        title: "Topical tafsir across the Qur'an",
        body: "Topical tafsir gathers relevant verses from across the Qur'an to study one subject. It can prevent a conclusion from resting on an isolated proof-text, but it requires care with vocabulary, chronology, context, and general and specific passages. Fazlur Rahman's Major Themes of the Qur'an is introduced as a prominent thematic study of Qur'anic concepts.",
      },
      {
        title: "Keep the two methods distinct",
        body: "The phrase thematic tafsir can ambiguously refer either to unity within a surah or to topical synthesis across the Qur'an. The reader should state which method is intended. Both approaches can reveal wider guidance, but both risk selective reading or imposed structure; sound analysis lets the full textual evidence correct the researcher's initial thesis.",
      },
    ],
    objectives: [
      "Distinguish thematic unity from topical tafsir.",
      "Explain how close reading and whole-text analysis complement one another.",
      "Design a topical study that reduces selection bias.",
    ],
    coreTerms: ["thematic unity", "topical tafsir", "munasabah", "coherence"],
    misconception:
      "A theme is not established merely because several selected verses fit it. The proposed theme must account for arrangement, context, and relevant passages that complicate the thesis.",
    comparison: {
      title: "Thematic unity and topical tafsir",
      columns: ["Dimension", "Thematic unity", "Topical tafsir"],
      rows: [
        [
          "Primary question",
          "How do the parts of this passage or surah form a coherent whole?",
          "What does the Qur'an teach across its passages about this subject?",
        ],
        [
          "Unit of study",
          "A passage, surah, sequence, or relationship between adjacent units.",
          "Relevant verses gathered from across the Qur'an.",
        ],
        [
          "Main strength",
          "Reveals structure, development, transitions, and central purpose.",
          "Prevents doctrine from resting on one isolated verse.",
        ],
        [
          "Main risk",
          "Imposing an elegant structure the text does not demonstrate.",
          "Cherry-picking verses or flattening their distinct contexts.",
        ],
      ],
    },
    workedCase: {
      title: "Building a Qur'anic study of justice",
      prompt:
        "A student gathers five verses containing the word 'justice' and concludes that the topic is complete. What additional work is required?",
      analysis:
        "The student should define the concept carefully, search related vocabulary and narratives, include passages that qualify or complicate the initial thesis, and study each verse in its local and historical context. Only then should the passages be synthesized without erasing their differences.",
      principle:
        "A topical study must be comprehensive enough to let the Qur'an refine the researcher's categories rather than merely confirm them.",
    },
    keywords: [
      "thematic unity",
      "topical tafsir",
      "munasabah",
      "coherence",
      "thematic",
      "fazlur-rahman",
    ],
    cards: [
      {
        id: "taf-014",
        front: "What is thematic unity?",
        back: "Studying relationships among verses and surahs to identify coherence and central themes.",
        source: "TAF transcript · Unit 21",
        tags: ["thematic"],
      },
      {
        id: "taf-015",
        front: "What is topical tafsir?",
        back: "Gathering all verses related to one subject and explaining them together.",
        source: "TAF transcript · Unit 21",
        tags: ["thematic"],
      },
      {
        id: "taf-016",
        front: "What is Fazlur Rahman's key book?",
        back: "Major Themes of the Qur'an.",
        source: "TAF transcript · Unit 21",
        tags: ["thematic", "fazlur-rahman"],
      },
    ],
    quiz: [
      {
        id: "taf-21-q1",
        question: "What is thematic unity?",
        options: [
          "Replacing verse-by-verse tafsir with one personal idea.",
          "Studying relationships among verses and surahs to identify coherence and central themes.",
          "Collecting only legal verses.",
          "Arranging surahs by length.",
        ],
        correct: 1,
        explanation:
          "Thematic unity examines how textual parts relate to a larger coherent movement or purpose.",
      },
      {
        id: "taf-21-q2",
        question: "What is topical tafsir?",
        options: [
          "Gathering and interpreting relevant verses across the Qur'an around one subject.",
          "Explaining only the title of each surah.",
          "Studying one verse without its context.",
          "Translating technical terms into several languages.",
        ],
        correct: 0,
        explanation:
          "Topical tafsir synthesizes the Qur'an's treatment of a subject across multiple passages.",
      },
      {
        id: "taf-21-q3",
        question: "What is the principal danger of a poorly designed topical study?",
        options: [
          "It must include too much Arabic grammar.",
          "It can never use chronology.",
          "It may cherry-pick supporting verses and ignore relevant counterevidence or context.",
          "It always produces a legal ruling.",
        ],
        correct: 2,
        explanation:
          "Selection bias can make the study reflect the researcher's thesis rather than the full Qur'anic evidence.",
      },
      {
        id: "taf-21-q4",
        question: "Which method best tests a proposed central theme for a surah?",
        options: [
          "Count how often one word appears.",
          "Use the theme preferred by the latest commentator.",
          "Ignore transitions that do not fit.",
          "Show how the opening, sections, transitions, and conclusion contribute to it.",
        ],
        correct: 3,
        explanation:
          "A credible claim of unity should explain the actual structure and movement of the text.",
      },
    ],
    keyTakeaway:
      "Thematic unity explains how one text coheres; topical tafsir synthesizes one subject across texts, and neither method may impose a theme the evidence cannot sustain.",
    sourceTranscript: "../TAF/transcript/21.md",
  },
  {
    id: 22,
    lessonId: 22,
    title: "Islamist or Activist Tafsir",
    slug: "lecture-22",
    url: "",
    summary:
      "This lecture examines activist tafsir, a modern approach emphasizing social reform, collective action, and harakah. Against the background of colonialism and political decline, Sayyid Qutb's Fi Zilal al-Qur'an and Abul A'la Maududi's Tafhim al-Qur'an read revelation as guidance for transforming society. Evaluation must separate textual meaning, enduring principle, historical diagnosis, and proposed strategy.",
    learningSections: [
      {
        title: "The modern setting",
        body: "The lecture places activist tafsir against the background of colonial rule, the weakening of Muslim political power, and the dominance of competing modern ideologies. In that setting, commentators sought an interpretation that could restore Muslim identity and give believers a practical program for action.",
      },
      {
        title: "From personal guidance to harakah",
        body: "The approach emphasizes that the Qur'an addresses more than private belief. It speaks to justice, authority, community, struggle, and social responsibility. Harakah refers here to organized Islamic movement and movement-oriented activity, not activism in every general sense. The Qur'an is read as a source of principles for organized reform as well as individual guidance.",
      },
      {
        title: "Representative authors and works",
        body: "Sayyid Qutb's Fi Zilal al-Qur'an, or In the Shade of the Qur'an, highlights a committed community, conflict with unjust systems, and the practical demands of faith. Abul A'la Maududi's Tafhim al-Qur'an likewise joins interpretation to social reform and the movement context of Jamaat-e-Islami, which Maududi founded. The two works share an activist orientation but should not be treated as identical.",
      },
      {
        title: "Questions for evaluation",
        body: "The lecture invites students to ask how historical circumstances influence the commentator's priorities, how the method handles passages that do not fit its program, and whether contemporary application follows the Qur'an's wider methodology. Understanding the movement's aims is necessary before assessing the strengths and limits of its tafsir.",
      },
    ],
    objectives: [
      "Explain the historical conditions that contributed to activist tafsir.",
      "Identify characteristic themes and applications in activist commentaries.",
      "Distinguish a verse's supported meaning from a commentator's contemporary program.",
    ],
    coreTerms: ["activist tafsir", "Islamism", "harakah", "social reform"],
    misconception:
      "Showing that a Qur'anic principle applies to society does not prove that one modern movement or political strategy is the verse's exclusive intended meaning.",
    comparison: {
      title: "From interpretation to contemporary action",
      columns: ["Layer", "Guiding question", "Characteristic risk"],
      rows: [
        [
          "Textual meaning",
          "What does the passage communicate in its language and original context?",
          "Reading modern political vocabulary directly into the wording.",
        ],
        [
          "Qur'anic principle",
          "What enduring guidance can be responsibly generalized?",
          "Reducing the Qur'an's wider aims to one social program.",
        ],
        [
          "Historical diagnosis",
          "Which modern problem is the commentator trying to address?",
          "Allowing the diagnosis to control which passages receive attention.",
        ],
        [
          "Proposed action",
          "Does the application follow from the principle and account for consequences?",
          "Presenting a strategic judgment as though it were revelation.",
        ],
      ],
    },
    workedCase: {
      title: "A prophetic struggle becomes a fixed political sequence",
      prompt:
        "A commentator derives a universal, step-by-step movement strategy from a passage describing one prophet's conflict with his people. What should be tested?",
      analysis:
        "First establish the passage's guidance and the role of its historical details. Then distinguish enduring principles, such as patience or truthfulness, from strategic choices tied to that setting. Compare the proposal with other Qur'anic passages and Prophetic practice before treating the sequence as universally binding.",
      principle:
        "Contemporary application should grow from established meaning and the Qur'an's wider guidance; a useful strategy is not automatically a revealed rule.",
    },
    keywords: ["activist tafsir", "islamism", "harakah", "social reform", "activist", "islamist"],
    cards: [
      {
        id: "taf-017",
        front: "What is Sayyid Qutb's tafsir?",
        back: "Fi Zilal al-Qur'an.",
        source: "TAF transcript · Unit 22",
        tags: ["activist"],
      },
      {
        id: "taf-018",
        front: "What is Maududi's tafsir?",
        back: "Tafhim al-Qur'an.",
        source: "TAF transcript · Unit 22",
        tags: ["activist"],
      },
      {
        id: "taf-019",
        front: "What organization did Maududi found?",
        back: "Jamaat-e-Islami.",
        source: "TAF transcript · Unit 22",
        tags: ["activist"],
      },
    ],
    quiz: [
      {
        id: "taf-22-q1",
        question: "What is Sayyid Qutb's tafsir?",
        options: [
          "Tafhim al-Qur'an.",
          "Fi Zilal al-Qur'an.",
          "al-Kashshaf.",
          "al-Jami' li-Ahkam al-Qur'an.",
        ],
        correct: 1,
        explanation: "Sayyid Qutb authored Fi Zilal al-Qur'an, a major example of activist tafsir.",
      },
      {
        id: "taf-22-q2",
        question: "What is Maududi's tafsir?",
        options: ["Tafhim al-Qur'an.", "Fi Zilal al-Qur'an.", "al-Itqan.", "Mafatih al-Ghayb."],
        correct: 0,
        explanation: "Maududi authored Tafhim al-Qur'an and founded Jamaat-e-Islami.",
      },
      {
        id: "taf-22-q3",
        question: "Which distinction is essential when evaluating activist tafsir?",
        options: [
          "Arabic and every other language.",
          "Makki verses and all social guidance.",
          "The verse's supported meaning, the enduring principle, and the commentator's proposed strategy.",
          "Personal devotion and every communal obligation.",
        ],
        correct: 2,
        explanation:
          "A contemporary application may be defensible without becoming the verse's exclusive meaning or a universally binding strategy.",
      },
      {
        id: "taf-22-q4",
        question: "What is a characteristic risk of activist tafsir?",
        options: [
          "It cannot discuss community responsibilities.",
          "It always rejects modern history.",
          "It never uses Qur'anic stories.",
          "A political program may narrow which themes are emphasized or be read back into the text.",
        ],
        correct: 3,
        explanation:
          "The method should be tested for selective emphasis and for collapsing interpretation into a particular program.",
      },
    ],
    keyTakeaway:
      "Activist tafsir can illuminate collective guidance, but a movement's diagnosis and strategy must not be presented as the verse's exclusive or revealed meaning.",
    sourceTranscript: "../TAF/transcript/22.md",
  },
  {
    id: 23,
    lessonId: 23,
    title: "Scientific Exegesis of the Qur'an (Tafsir)",
    slug: "lecture-23",
    url: "",
    summary:
      "This lecture studies scientific tafsir from rational-enlightenment responses by Sir Sayyid Ahmad Khan and Muhammad Abduh to the works of Muhammad Ahmad al-Iskandarani and Tantawi Jawhari. It distinguishes reflection on ayat kawniyyah from compatibility, concordist interpretation, and prediction, warning that provisional theories cannot determine a verse's fixed meaning.",
    learningSections: [
      {
        title: "Modern origins",
        body: "The lecture connects scientific tafsir with nineteenth-century efforts to respond to European rationalism and political dominance. Sir Sayyid Ahmad Khan and Muhammad Abduh both argued that revelation and sound reason cannot truly conflict, though their methods and conclusions differed.",
      },
      {
        title: "From rational enlightenment to scientific tafsir",
        body: "Some modern interpreters treated contemporary science as an established standard and reinterpreted verses that appeared to conflict with it. Muhammad Ahmad al-Iskandarani produced an early work relating Qur'anic interpretation to modern science. Others allowed that the problem could lie in a scientific theory, an interpretation of nature, or an interpretation of the text. These are distinct claims and require different levels of evidence.",
      },
      {
        title: "Tantawi Jawhari and ayat kawniyyah",
        body: "Tantawi Jawhari is presented as the best-known proponent of scientific tafsir. His al-Jawahir fi Tafsir al-Qur'an al-Karim gives substantial attention to ayat kawniyyah, the signs in creation, and combines traditional commentary with extensive scientific reflection. The lecture uses his treatment of Surah al-Anfal to show where explanation of a verse ends and an author's wider reflection begins.",
      },
      {
        title: "Reflection, concordism, and prediction",
        body: "Reflection uses knowledge of nature to deepen appreciation of creation; compatibility asks whether a sound interpretation conflicts with an established fact; concordism reads a modern scientific concept into the verse as its intended meaning; and prediction claims that the verse disclosed a later discovery. Critics warn that provisional theories and retrospective resemblance cannot carry the certainty required by the stronger claims.",
      },
    ],
    objectives: [
      "Distinguish reflection on creation from scientific claims about intended meaning.",
      "Explain why changing theories create risk for scientific tafsir.",
      "Evaluate a proposed science-and-Qur'an connection by its language, context, and certainty.",
    ],
    coreTerms: ["scientific tafsir", "concordism", "ayat kawniyyah", "provisional theory"],
    misconception:
      "Scientific compatibility, scientific reflection, and scientific prediction are different claims. Evidence for one does not automatically establish the others.",
    comparison: {
      title: "Ways of relating science to the Qur'an",
      columns: ["Claim", "What it says", "Required caution"],
      rows: [
        [
          "Reflection",
          "Knowledge of nature deepens appreciation of signs in creation.",
          "Do not claim the scientific detail is encoded in the verse.",
        ],
        [
          "Compatibility",
          "A sound interpretation does not conflict with a well-established fact.",
          "Recheck both the scientific status and the range of valid interpretations.",
        ],
        [
          "Concordist interpretation",
          "A technical scientific concept is proposed as the verse's intended meaning.",
          "Demand strong linguistic and contextual evidence, not resemblance alone.",
        ],
        [
          "Prediction claim",
          "The verse allegedly disclosed a discovery before science.",
          "Avoid ambiguous wording, retrospective matching, and overstating certainty.",
        ],
      ],
    },
    workedCase: {
      title: "A verse is tied to a fashionable theory",
      prompt:
        "A popular article claims that an ambiguous Qur'anic expression predicts a recent scientific model. The model is still debated, and earlier Arabic sources do not use the word in that technical sense. How should the claim be assessed?",
      analysis:
        "Separate the model's scientific confidence from the verse's interpretive evidence. Ask whether the Arabic wording and passage support the technical meaning independently of the modern theory. The verse may inspire reflection on creation, but a debated model should not be installed as its fixed tafsir.",
      principle:
        "Do not make provisional science the measure of revelation or lexical resemblance the proof of intended meaning.",
    },
    keywords: [
      "scientific tafsir",
      "concordism",
      "ayat kawniyyah",
      "provisional theory",
      "scientific",
      "exegesis",
    ],
    cards: [
      {
        id: "taf-020",
        front: "Who are the two rational-enlightenment figures?",
        back: "Sir Sayyid Ahmad Khan and Muhammad Abduh.",
        source: "TAF transcript · Unit 23",
        tags: ["scientific"],
      },
      {
        id: "taf-021",
        front: "Who wrote an early scientific tafsir in 1880?",
        back: "Muhammad Ahmad al-Iskandarani.",
        source: "TAF transcript · Unit 23",
        tags: ["scientific"],
      },
      {
        id: "taf-022",
        front: "Who is the prominent scientific exegete whose tafsir appeared in the 1920s?",
        back: "Tantawi Jawhari.",
        source: "TAF transcript · Unit 23",
        tags: ["scientific"],
      },
      {
        id: "taf-023",
        front: "What is the main criticism of scientific tafsir?",
        back: "Scientific theories change, so forced concordism can make interpretation unstable.",
        source: "TAF transcript · Unit 23",
        tags: ["scientific"],
      },
    ],
    quiz: [
      {
        id: "taf-23-q1",
        question: "What is the main methodological criticism of scientific tafsir?",
        options: [
          "The Qur'an never directs people to observe creation.",
          "Changing theories can make forced interpretations unstable.",
          "Scientific knowledge is always false.",
          "Arabic has no words for natural phenomena.",
        ],
        correct: 1,
        explanation:
          "When a provisional theory is treated as a verse's fixed meaning, later scientific change can undermine the interpretation.",
      },
      {
        id: "taf-23-q2",
        question: "Which is the most defensible contribution of scientific reflection?",
        options: [
          "It can deepen reflection on the signs of creation without claiming every scientific detail is encoded in a verse.",
          "It proves that every modern theory appears explicitly in the Qur'an.",
          "It replaces Arabic and context with laboratory findings.",
          "It makes scientific consensus a source of revelation.",
        ],
        correct: 0,
        explanation:
          "Reflection on creation is Qur'anically encouraged, but it must be distinguished from technical claims about intended meaning.",
      },
      {
        id: "taf-23-q3",
        question: "Who is the prominent scientific exegete whose tafsir appeared in the 1920s?",
        options: [
          "Muhammad Ahmad al-Iskandarani.",
          "Fazlur Rahman.",
          "Tantawi Jawhari.",
          "Muhammad Marmaduke Pickthall.",
        ],
        correct: 2,
        explanation:
          "Tantawi Jawhari is presented as the best-known proponent of scientific tafsir.",
      },
      {
        id: "taf-23-q4",
        question:
          "What must be checked before treating a scientific concept as the intended meaning of a verse?",
        options: [
          "Whether the claim is popular online.",
          "Whether it makes an impressive presentation.",
          "Whether the theory has a memorable name.",
          "Whether the science is established and the Arabic wording and context independently support the meaning.",
        ],
        correct: 3,
        explanation:
          "Both sides of the comparison require evidence: the status of the science and the textual basis for the interpretation.",
      },
    ],
    keyTakeaway:
      "Ayat kawniyyah invite reflection on creation, but concordism requires independent textual evidence and must never make provisional science the measure of revelation.",
    sourceTranscript: "../TAF/transcript/U23.md",
  },
  {
    id: 24,
    lessonId: 24,
    title: "Modernist Trends in Islamic Thought",
    slug: "lecture-24",
    url: "",
    summary:
      "This lecture surveys modernist approaches that reinterpret the Qur'an and Sunnah in response to modern political, social, and intellectual conditions. It discusses Fazlur Rahman's hermeneutics, feminist readings by Azizah al-Hibri and Amina Wadud, Khaled Abou El Fadl's account of authority, and postmodern influences on Muhammad Arkoun and Nasr Hamid Abu Zayd.",
    learningSections: [
      {
        title: "From apologetic modernism to activist reaction",
        body: "The lecture begins with two responses to Western dominance. Earlier modernists tried to show that Islam could fit within the prevailing modern worldview, while activist movements sought to recover Islam as a comprehensive alternative. The later modernist project returns to reinterpretation after the political project fails to achieve its aims.",
      },
      {
        title: "Hermeneutics, historicism, and double movement",
        body: "Hermeneutics concerns the theory and method of understanding texts. In Islam and Modernity, Fazlur Rahman's double movement travels from a present question to revelation's historical setting, derives a general principle, and returns to contemporary application. Attention to context is not automatically historicism; historicism arises when meaning, rulings, or concepts are treated as deeply conditioned by their historical setting.",
      },
      {
        title: "Gender-focused interpretations",
        body: "Azizah al-Hibri and Amina Wadud are discussed as examples of feminist reinterpretation. Their readings revisit questions of patriarchy, creation, gendered language, Qur'anic narratives, and the relationship between spiritual equality and social roles. The lecture presents these arguments critically and asks students to examine their textual and methodological basis.",
      },
      {
        title: "Authority, hadith, and postmodern influence",
        body: "Khaled Abou El Fadl's Speaking in God's Name examines responsible interpretive authority, while The Search for Beauty in Islam supplies a moral-aesthetic example discussed in the lecture. Mohammed Arkoun and Nasr Hamid Abu Zayd represent distinct postmodern-influenced proposals that question stable meaning, inherited authority, or textual formation. Each proposal should be named and evaluated on its own terms.",
      },
    ],
    objectives: [
      "Explain the modernist distinction between universal principles and historical applications.",
      "Identify how assumptions about revelation, authority, and history shape conclusions.",
      "Evaluate a modernist proposal without confusing description of the method with acceptance of it.",
    ],
    coreTerms: ["modernism", "hermeneutics", "historicism", "double movement"],
    misconception:
      "Calling a conclusion a 'universal principle' does not prove that it is the text's controlling principle; the move from historical ruling to modern application requires evidence at every stage.",
    comparison: {
      title: "The interpretive movement from past to present",
      columns: ["Stage", "Modernist question", "Evaluation question"],
      rows: [
        [
          "Historical context",
          "Which social problem did the revelation originally address?",
          "Is the reconstruction supported by reliable historical and textual evidence?",
        ],
        [
          "Specific ruling",
          "How did revelation respond in that setting?",
          "Does the interpretation account for wording, Sunnah, and legal context?",
        ],
        [
          "General principle",
          "Which moral purpose can be abstracted from the response?",
          "Why is this principle controlling rather than one value among several?",
        ],
        [
          "Contemporary application",
          "What new form would realize the principle today?",
          "Does the application preserve textual limits and address relevant consequences?",
        ],
      ],
    },
    workedCase: {
      title: "From a historical ruling to a modern principle",
      prompt:
        "An interpreter argues that a specific Qur'anic ruling addressed a seventh-century social problem and that only its broader moral objective remains binding today. What must be demonstrated?",
      analysis:
        "The argument must accurately establish the original context, explain the wording and Prophetic application, justify the proposed moral principle, and show why the specific form is historical rather than normative. The contemporary application must then be tested against the Qur'an, Sunnah, and the method's own stated objectives.",
      principle:
        "Moving from context to principle to new application is an argument, not a shortcut; each transition requires independent evidence.",
    },
    keywords: [
      "modernism",
      "hermeneutics",
      "historicism",
      "double movement",
      "modernist",
      "trends",
    ],
    cards: [
      {
        id: "taf-024",
        front: "What do modernists often distinguish?",
        back: "Universal principles from historically particular applications.",
        source: "TAF transcript · Unit 24",
        tags: ["modernist"],
      },
      {
        id: "taf-025",
        front: "Who wrote Islam and Modernity?",
        back: "Fazlur Rahman.",
        source: "TAF transcript · Unit 24",
        tags: ["modernist"],
      },
      {
        id: "taf-026",
        front: "Name two postmodern-influenced Muslim thinkers.",
        back: "Mohammed Arkoun and Nasr Hamid Abu Zayd.",
        source: "TAF transcript · Unit 24",
        tags: ["modernist"],
      },
    ],
    quiz: [
      {
        id: "taf-24-q1",
        question: "What do modernists often distinguish?",
        options: [
          "Universal principles from historically particular applications.",
          "Makki vocabulary from Arabic grammar.",
          "Every hadith from every legal ruling.",
          "Translation from all interpretation.",
        ],
        correct: 0,
        explanation:
          "A characteristic modernist move is to seek a general moral principle behind a historically situated application.",
      },
      {
        id: "taf-24-q2",
        question: "Who wrote Islam and Modernity?",
        options: [
          "Muhammad Arkoun.",
          "Fazlur Rahman.",
          "Nasr Hamid Abu Zayd.",
          "Khaled Abou El Fadl.",
        ],
        correct: 1,
        explanation:
          "Fazlur Rahman authored Islam and Modernity and is associated with the double-movement approach.",
      },
      {
        id: "taf-24-q3",
        question:
          "What is the central methodological question when a historical ruling is replaced by a new application?",
        options: [
          "Whether the new application is more popular.",
          "Whether the interpreter uses modern terminology.",
          "Whether context, principle, textual limits, and the transition between them are adequately demonstrated.",
          "Whether the conclusion differs from every earlier scholar.",
        ],
        correct: 2,
        explanation:
          "Each move from historical reconstruction to principle and contemporary application needs evidence.",
      },
      {
        id: "taf-24-q4",
        question: "Which pair is named among postmodern-influenced Muslim thinkers in the course?",
        options: [
          "Sayyid Qutb and Maududi.",
          "al-Tabari and Ibn Kathir.",
          "Pickthall and Yusuf Ali.",
          "Muhammad Arkoun and Nasr Hamid Abu Zayd.",
        ],
        correct: 3,
        explanation:
          "The course identifies Arkoun and Abu Zayd in its discussion of postmodern influence.",
      },
    ],
    keyTakeaway:
      "Modernist tafsir often seeks to recover universal principles from historical applications, but its conclusions depend on its assumptions about revelation, authority, language, and interpretation.",
    sourceTranscript: "../TAF/transcript/U24.md",
  },
  {
    id: 25,
    lessonId: 25,
    title: "Translation of the Qur'an",
    slug: "lecture-25",
    url: "",
    summary:
      "This final lecture distinguishes the Arabic Qur'an from a translation of meanings and explains why every translation is interpretive. It compares formal equivalence with interpretive rendering, revisits the legal debate about recitation in prayer, and surveys influential Latin and English renderings to show how translation, inserted explanation, and commentary must remain distinguishable.",
    learningSections: [
      {
        title: "Universality and translation",
        body: "The Qur'an was revealed in Arabic, yet the Prophet Muhammad ﷺ was sent to all people. Non-Arabic speakers can learn Arabic, hear a summary of Islam, or study a translation of Qur'anic meanings. Translation therefore has an important communicative role even though it is not identical to the Arabic revelation.",
      },
      {
        title: "The classical legal debate",
        body: "The central legal question arose around reciting a translation in prayer. The majority of scholars held that a translation does not fulfil the required Qur'anic recitation, while the Hanafi discussion includes more qualified exceptions for someone unable to recite Arabic. The debate also distinguishes the Qur'an itself from an explanation of its meanings.",
      },
      {
        title: "Formal equivalence and interpretive rendering",
        body: "Formal equivalence prioritizes close correspondence to the source form, but it is not interpretation-free. An interpretive rendering makes explanatory choices more visible in the translated wording. Every strategy chooses among possibilities in vocabulary, grammar, emphasis, implied meaning, and rhetoric, so inserted explanation and commentary should remain distinguishable from translated text.",
      },
      {
        title: "A selective history of translation",
        body: "The lecture moves from Robert of Ketton's 1143 Latin translation to major English Muslim renderings: Muhammad Marmaduke Pickthall's The Meaning of the Glorious Koran; Abdullah Yusuf Ali's The Holy Qur'an: Text, Translation and Commentary; The Noble Qur'an by Muhammad Taqi-ud-Din al-Hilali and Muhammad Muhsin Khan; Muhammad Asad's The Message of the Qur'an; and M. A. S. Abdel Haleem's The Qur'an: A New Translation. Comparing them reveals both translation choices and different boundaries between rendering and commentary.",
      },
    ],
    objectives: [
      "Distinguish the Arabic Qur'an from a translation of its meanings.",
      "Explain why every translation necessarily involves interpretation.",
      "Compare translations responsibly without treating one rendering as exhaustive.",
    ],
    coreTerms: [
      "translation of meanings",
      "tafsir",
      "formal equivalence",
      "interpretive rendering",
    ],
    misconception:
      "A fluent or literal-sounding English rendering is not interpretation-free. Grammar, implied subjects, semantic range, and rhetorical force require the translator to choose.",
    comparison: {
      title: "What changes when Qur'anic meaning is translated",
      columns: ["Dimension", "Arabic Qur'an", "Translation of meanings"],
      rows: [
        [
          "Status",
          "The revealed Arabic wording recited as Qur'an.",
          "A human rendering that explains selected meanings.",
        ],
        [
          "Semantic range",
          "A word or construction may sustain several related meanings.",
          "The translator often must foreground one possibility.",
        ],
        [
          "Form and sound",
          "Recitation, rhythm, word order, and rhetoric are part of the text.",
          "Some effects can be described or approximated but not reproduced fully.",
        ],
        [
          "Use in study",
          "Primary text for detailed interpretation and recitation.",
          "An access point best compared with other translations and reliable tafsir.",
        ],
      ],
    },
    workedCase: {
      title: "Two translations choose different English verbs",
      prompt:
        "One translation renders a Qur'anic verb as 'fear' and another as 'be mindful of.' A reader concludes that one must be dishonest. What is the better method?",
      analysis:
        "Check the Arabic root, grammatical construction, local context, and how the word is used elsewhere in the Qur'an. Consult tafsir and several translations to see which dimension each rendering emphasizes. One English word may not carry the complete semantic range, so the difference can reveal interpretation rather than error.",
      principle:
        "Compare the evidence behind translation choices; no single rendering should silently replace the semantic range of the Arabic text.",
    },
    keywords: [
      "translation of meanings",
      "tafsir",
      "formal equivalence",
      "interpretive rendering",
      "translation",
    ],
    cards: [
      {
        id: "taf-027",
        front: "What is the key translation distinction?",
        back: "A translation conveys meanings; it is not the Arabic Qur'an itself.",
        source: "TAF transcript · Unit 25",
        tags: ["translation"],
      },
      {
        id: "taf-028",
        front: "What was the earliest European translation language?",
        back: "Latin.",
        source: "TAF transcript · Unit 25",
        tags: ["translation"],
      },
      {
        id: "taf-029",
        front: "Who completed the Latin translation in 1143?",
        back: "Robert of Ketton, with assistance from an Arabic speaker named Muhammad.",
        source: "TAF transcript · Unit 25",
        tags: ["translation"],
      },
      {
        id: "taf-030",
        front: "Who was the first native English-speaking Muslim translator?",
        back: "Muhammad Marmaduke Pickthall.",
        source: "TAF transcript · Unit 25",
        tags: ["translation"],
      },
      {
        id: "taf-031",
        front: "Name two widely used Muslim English translations.",
        back: "Pickthall and Abdullah Yusuf Ali.",
        source: "TAF transcript · Unit 25",
        tags: ["translation"],
      },
      {
        id: "taf-032",
        front: "What is a caution about Hilali-Khan?",
        back: "Tafsir and explanation are mixed into the translation, making the boundary difficult to see.",
        source: "TAF transcript · Unit 25",
        tags: ["translation"],
      },
    ],
    quiz: [
      {
        id: "taf-25-q1",
        question: "What is the key distinction concerning Qur'an translation?",
        options: [
          "A translation conveys selected meanings; it is not the Arabic Qur'an itself.",
          "Every translation is a new canonical recitation.",
          "Only a literal English version counts as Qur'an.",
          "Translation removes the need for tafsir.",
        ],
        correct: 0,
        explanation:
          "The revealed Qur'an is its Arabic wording; a translation is a human rendering of meanings.",
      },
      {
        id: "taf-25-q2",
        question: "Why does every translation involve interpretation?",
        options: [
          "Translators are allowed to omit any verse.",
          "Choices about vocabulary, grammar, emphasis, and implied meaning cannot always be transferred one-to-one.",
          "Arabic words never have contextual meanings.",
          "All translators follow the same tafsir.",
        ],
        correct: 1,
        explanation:
          "Moving between languages requires choices that foreground some dimensions of meaning over others.",
      },
      {
        id: "taf-25-q3",
        question:
          "Who was the first native English-speaking Muslim translator named in the course?",
        options: [
          "Robert of Ketton.",
          "Abdullah Yusuf Ali.",
          "Muhammad Marmaduke Pickthall.",
          "Tantawi Jawhari.",
        ],
        correct: 2,
        explanation:
          "The course identifies Muhammad Marmaduke Pickthall as the first native English-speaking Muslim translator.",
      },
      {
        id: "taf-25-q4",
        question:
          "What is the most responsible way to study an important verse through translation?",
        options: [
          "Use whichever rendering is shortest.",
          "Assume the most literal-looking version has no interpretation.",
          "Choose one translation and ignore all notes.",
          "Compare renderings, inspect the Arabic where possible, and consult reliable tafsir.",
        ],
        correct: 3,
        explanation:
          "Comparison makes interpretive choices visible and prevents one English rendering from being mistaken for the full Arabic meaning.",
      },
    ],
    keyTakeaway:
      "A translation of meanings provides access to Qur'anic guidance, but no formal or interpretive rendering can replace the revealed Arabic wording or eliminate translator judgment.",
    sourceTranscript: "../TAF/transcript/U25.md",
  },
];

export const glossary: GlossaryEntry[] = [
  {
    term: "Ulum al-Qur'an",
    arabic: "",
    definition:
      "The disciplines that support understanding the Qur'an: revelation, preservation, language, context, recitation, and interpretation.",
    relatedLessons: [1, 3, 4, 5],
  },
  {
    term: "Wahy",
    arabic: "",
    definition:
      "Allah's special communication of guidance to a prophet or messenger by a non-ordinary means.",
    relatedLessons: [2],
  },
  {
    term: "tafsir bil-riwayah",
    arabic: "",
    definition:
      "Interpretation based primarily on transmitted reports from the Qur'an, Prophet, Companions, and early generations.",
    relatedLessons: [5, 14, 15, 16],
  },
  {
    term: "tafsir bil-dirayah",
    arabic: "",
    definition:
      "Qualified interpretation using language, context, and reasoning while remaining grounded in revelation.",
    relatedLessons: [5, 17],
  },
  {
    term: "Asbab al-Nuzul",
    arabic: "",
    definition: "The circumstances or events connected with the revelation of a verse or passage.",
    relatedLessons: [6],
  },
  {
    term: "Makki and Madani",
    arabic: "",
    definition: "A classification based on whether revelation came before or after the Hijrah.",
    relatedLessons: [7],
  },
  {
    term: "Naskh",
    arabic: "",
    definition:
      "Abrogation: a later revealed ruling or text superseding an earlier one under established conditions.",
    relatedLessons: [8],
  },
  {
    term: "Mutlaq",
    arabic: "",
    definition: "An unrestricted expression whose wording does not itself impose a qualification.",
    relatedLessons: [9],
  },
  {
    term: "Aam",
    arabic: "",
    definition: "A general expression that covers members of a class or category.",
    relatedLessons: [9],
  },
  {
    term: "Muhkam",
    arabic: "",
    definition:
      "Clear, decisive wording whose intended meaning is accessible and not dependent on unresolved ambiguity.",
    relatedLessons: [10],
  },
  {
    term: "Mutashabih",
    arabic: "",
    definition: "Wording whose full reality or precise meaning is not immediately accessible.",
    relatedLessons: [10],
  },
  {
    term: "Haqiqah",
    arabic: "",
    definition: "The established or literal meaning of an expression.",
    relatedLessons: [11],
  },
  {
    term: "Majaz",
    arabic: "",
    definition: "A non-original meaning indicated by a relationship and contextual evidence.",
    relatedLessons: [11],
  },
  {
    term: "Israa'iliyyat",
    arabic: "",
    definition:
      "Reports from earlier communities that must be accepted, rejected, or suspended according to Qur'an and Sunnah.",
    relatedLessons: [14, 15],
  },
  {
    term: "isnad",
    arabic: "",
    definition:
      "The named chain through which a report is transmitted, distinct from the report's wording.",
    relatedLessons: [14, 15, 16, 24],
  },
  {
    term: "athar",
    arabic: "",
    definition: "A transmitted report, often from a Companion or another early authority.",
    relatedLessons: [14, 15, 16],
  },
  {
    term: "marwiyyat",
    arabic: "",
    definition:
      "A body or compilation of transmitted narrations, without implying that every report is authentic.",
    relatedLessons: [14, 15, 16],
  },
  {
    term: "tarjih",
    arabic: "",
    definition:
      "The disciplined weighing of competing interpretations or evidence to identify the stronger view.",
    relatedLessons: [15, 16, 17, 18],
  },
  {
    term: "tafsir bil-ra'y",
    arabic: "",
    definition:
      "Tafsir involving reasoned judgment, which may be qualified or blameworthy depending on its method and evidence.",
    relatedLessons: [17],
  },
  {
    term: "tadabbur",
    arabic: "",
    definition:
      "Attentive reflection on the Qur'an's meanings and guidance, not automatically a formal tafsir claim.",
    relatedLessons: [17, 21],
  },
  {
    term: "fiqhi tafsir",
    arabic: "",
    definition: "Tafsir focused on deriving and explaining legal rulings from Qur'anic evidence.",
    relatedLessons: [18],
  },
  {
    term: "Ahkam al-Qur'an",
    arabic: "",
    definition: "The common title for tafsir focused on extracting legal rulings from the Qur'an.",
    relatedLessons: [18],
  },
  {
    term: "madhhab",
    arabic: "",
    definition: "A recognized school of Islamic legal interpretation, not a sect.",
    relatedLessons: [18],
  },
  {
    term: "istinbat",
    arabic: "",
    definition: "Disciplined derivation of a ruling or implication from evidence.",
    relatedLessons: [18],
  },
  {
    term: "usul al-fiqh",
    arabic: "",
    definition:
      "The principles that govern legal interpretation and connect Qur'anic evidence to rulings.",
    relatedLessons: [18],
  },
  {
    term: "Sufi tafsir",
    arabic: "",
    definition:
      "Interpretive approaches associated with diverse Sufi spiritual traditions rather than one uniform method.",
    relatedLessons: [19],
  },
  {
    term: "ishari tafsir",
    arabic: "",
    definition:
      "A symbolic or spiritual indication that may be accepted only when it does not contradict the clear meaning or Sharia.",
    relatedLessons: [19],
  },
  {
    term: "batin",
    arabic: "",
    definition:
      "An inward or hidden dimension claimed for a text, contrasted with its zahir or apparent meaning.",
    relatedLessons: [19],
  },
  {
    term: "wahdat al-wujud",
    arabic: "",
    definition:
      "A metaphysical doctrine associated in this course with Ibn al-Arabi's interpretive framework.",
    relatedLessons: [19],
  },
  {
    term: "Shia tafsir",
    arabic: "",
    definition:
      "Qur'anic interpretation shaped by Shia sources and doctrines, especially authority attributed to the Imams.",
    relatedLessons: [20],
  },
  {
    term: "Imamate",
    arabic: "",
    definition: "The doctrine of divinely guided leadership central to Twelver Shia thought.",
    relatedLessons: [20],
  },
  {
    term: "thematic unity",
    arabic: "",
    definition: "Study of how the parts of a passage or surah form a coherent whole.",
    relatedLessons: [21],
  },
  {
    term: "munasabah",
    arabic: "",
    definition: "Study of relationships and correspondence between verses or surahs.",
    relatedLessons: [21],
  },
  {
    term: "topical tafsir",
    arabic: "",
    definition:
      "Gathering relevant verses from across the Qur'an to study one subject comprehensively.",
    relatedLessons: [21],
  },
  {
    term: "activist tafsir",
    arabic: "",
    definition:
      "An approach that presents the Qur'an as a guide for transforming individuals, communities, and society.",
    relatedLessons: [22],
  },
  {
    term: "harakah",
    arabic: "",
    definition:
      "Organized Islamic movement or movement-oriented activity in the context of activist tafsir.",
    relatedLessons: [22],
  },
  {
    term: "scientific tafsir",
    arabic: "",
    definition:
      "An approach that relates Qur'anic interpretation to scientific knowledge, with caution about changing theories.",
    relatedLessons: [23],
  },
  {
    term: "ayat kawniyyah",
    arabic: "",
    definition: "Passages or signs that direct attention to the created order.",
    relatedLessons: [23],
  },
  {
    term: "concordism",
    arabic: "",
    definition:
      "Reading a modern scientific theory into scripture as the verse's intended meaning.",
    relatedLessons: [23],
  },
  {
    term: "modernism",
    arabic: "",
    definition:
      "Interpretive approaches that respond to modern intellectual conditions and distinguish universal principles from historical applications.",
    relatedLessons: [24],
  },
  {
    term: "hermeneutics",
    arabic: "",
    definition: "Theory and method concerning how texts are understood.",
    relatedLessons: [24],
  },
  {
    term: "historicism",
    arabic: "",
    definition:
      "An approach that treats meaning, rulings, or concepts as deeply conditioned by historical context.",
    relatedLessons: [24],
  },
  {
    term: "double movement",
    arabic: "",
    definition:
      "Fazlur Rahman's movement from a present question to revelation's historical setting and back through general principles to present application.",
    relatedLessons: [24],
  },
  {
    term: "translation of meanings",
    arabic: "",
    definition:
      "A rendering of Qur'anic meanings into another language; it is not the Arabic Qur'an itself.",
    relatedLessons: [25],
  },
  {
    term: "formal equivalence",
    arabic: "",
    definition:
      "A translation strategy that prioritizes close correspondence to source form without eliminating interpretation.",
    relatedLessons: [25],
  },
  {
    term: "interpretive rendering",
    arabic: "",
    definition:
      "A translation that makes explanatory choices visible in its wording and remains distinct from commentary.",
    relatedLessons: [25],
  },
];
