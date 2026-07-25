// Generated from the HAD transcripts and curated editorial study guides.
// Regenerate with: pnpm run content:had

import type { GlossaryEntry, Lesson } from "../types";

export const courseMetadata = {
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
} as const;

export const lessons: Lesson[] = [
  {
    id: 1,
    lessonId: 1,
    title: "Hadith: Definition, Authority, and Importance",
    slug: "lecture-1",
    url: "",
    summary:
      "This opening lecture defines hadith in its linguistic and technical senses and explains why the Prophet's Sunnah is indispensable to Islam. The Qur'an commands obedience to the Messenger, while the hadith preserve his explanations, rulings, worship, character, and practical example.",
    learningSections: [
      {
        title: "What the word hadith means",
        body: "In Arabic, hadith can refer to something new, a conversation, a report, a tale, or a story. As a technical term, it refers to reports that preserve what is attributed to the Prophet ﷺ, including his statements, actions, approvals, qualities, and relevant biographical details.",
      },
      {
        title: "The Sunnah explains revelation",
        body: "The Qur'an gives foundational commands such as prayer, fasting, and charity, while the Prophet ﷺ demonstrated their detailed practice. Understanding what Allah requires therefore depends on reading the Qur'an together with the authentic Sunnah.",
      },
      {
        title: "Prophetic authority and example",
        body: "Allah commands believers to obey the Messenger and refer disputes to Allah and His Messenger. The Prophet ﷺ also serves as the moral and practical model for worship, family life, social conduct, leadership, and dealings with both allies and opponents.",
      },
      {
        title: "Preservation of the religion",
        body: "Hadith transmit the lived form of Islam across generations. The lecture connects Allah's preservation of revelation with the scholarly effort to distinguish truthful transmission from false attribution, making the isnad and hadith sciences central safeguards of the religion.",
      },
    ],
    objectives: [
      "Explain what the word hadith means.",
      "Explain sunnah explains revelation.",
      "Explain prophetic authority and example.",
    ],
    coreTerms: ["Hadith", "Sunnah", "khabar", "athar"],
    misconception:
      "The Sunnah is not an optional historical supplement to the Qur'an; authentic Prophetic guidance explains and applies revelation and is itself authoritative.",
    comparison: {
      title: "Hadith, Sunnah, and authority",
      columns: ["Concept", "Focus", "Why it matters"],
      rows: [
        [
          "Hadith",
          "A report transmitting what is attributed to the Prophet.",
          "It carries Prophetic guidance to later generations.",
        ],
        [
          "Sunnah",
          "The Prophet's normative way and example.",
          "It explains how revelation is practiced.",
        ],
        [
          "Hadith sciences",
          "Methods for testing attribution.",
          "They distinguish reliable guidance from error.",
        ],
      ],
    },
    workedCase: {
      title: "A command without its Prophetic explanation",
      prompt:
        "A reader says that the Qur'an commands prayer, so hadith are unnecessary for knowing how to pray. What is missing?",
      analysis:
        "The command establishes the obligation, while the Prophet's words and practice explain its times, units, conditions, and performance. The Qur'an also commands obedience to the Messenger, so the authentic Sunnah supplies authoritative explanation rather than a competing source.",
      principle:
        "Read Qur'anic commands together with authentic Prophetic explanation and practice.",
    },
    keywords: ["what", "word", "hadith", "means", "sunnah", "explains", "revelation", "prophetic"],
    cards: [
      {
        id: "had-01-card-1",
        front: "What should you remember about “What the word hadith means”?",
        back: "In Arabic, hadith can refer to something new, a conversation, a report, a tale, or a story. As a technical term, it refers to reports that preserve what is attributed to the Prophet ﷺ, including his statements, actions, approvals, qualities, and relevant biographical details.",
        source: "HAD transcript · Unit 01",
        tags: ["what", "the", "word", "hadith"],
      },
      {
        id: "had-01-card-2",
        front: "What should you remember about “The Sunnah explains revelation”?",
        back: "The Qur'an gives foundational commands such as prayer, fasting, and charity, while the Prophet ﷺ demonstrated their detailed practice. Understanding what Allah requires therefore depends on reading the Qur'an together with the authentic Sunnah.",
        source: "HAD transcript · Unit 01",
        tags: ["the", "sunnah", "explains", "revelation"],
      },
      {
        id: "had-01-card-3",
        front: "What should you remember about “Prophetic authority and example”?",
        back: "Allah commands believers to obey the Messenger and refer disputes to Allah and His Messenger. The Prophet ﷺ also serves as the moral and practical model for worship, family life, social conduct, leadership, and dealings with both allies and opponents.",
        source: "HAD transcript · Unit 01",
        tags: ["prophetic", "authority", "and", "example"],
      },
      {
        id: "had-01-card-4",
        front: "What should you remember about “Preservation of the religion”?",
        back: "Hadith transmit the lived form of Islam across generations. The lecture connects Allah's preservation of revelation with the scholarly effort to distinguish truthful transmission from false attribution, making the isnad and hadith sciences central safeguards of the religion.",
        source: "HAD transcript · Unit 01",
        tags: ["preservation", "of", "the", "religion"],
      },
    ],
    quiz: [
      {
        id: "had-01-q1",
        question:
          "Which Module 1 concept is best described here: In Arabic, hadith can refer to something new, a conversation, a report, a tale, or a story.",
        options: [
          "The Sunnah explains revelation",
          "Prophetic authority and example",
          "Preservation of the religion",
          "What the word hadith means",
        ],
        correct: 3,
        explanation:
          "This describes “What the word hadith means.” In Arabic, hadith can refer to something new, a conversation, a report, a tale, or a story. As a technical term, it refers to reports that preserve what is attributed to the Prophet ﷺ, including his statements, actions, approvals, qualities, and relevant biographical details.",
      },
      {
        id: "had-01-q2",
        question:
          "Which Module 1 concept is best described here: The Qur'an gives foundational commands such as prayer, fasting, and charity, while the Prophet ﷺ demonstrated their detailed practice.",
        options: [
          "Prophetic authority and example",
          "Preservation of the religion",
          "What the word hadith means",
          "The Sunnah explains revelation",
        ],
        correct: 3,
        explanation:
          "This describes “The Sunnah explains revelation.” The Qur'an gives foundational commands such as prayer, fasting, and charity, while the Prophet ﷺ demonstrated their detailed practice. Understanding what Allah requires therefore depends on reading the Qur'an together with the authentic Sunnah.",
      },
      {
        id: "had-01-q3",
        question:
          "Which Module 1 concept is best described here: Allah commands believers to obey the Messenger and refer disputes to Allah and His Messenger.",
        options: [
          "Preservation of the religion",
          "What the word hadith means",
          "The Sunnah explains revelation",
          "Prophetic authority and example",
        ],
        correct: 3,
        explanation:
          "This describes “Prophetic authority and example.” Allah commands believers to obey the Messenger and refer disputes to Allah and His Messenger. The Prophet ﷺ also serves as the moral and practical model for worship, family life, social conduct, leadership, and dealings with both allies and opponents.",
      },
      {
        id: "had-01-q4",
        question:
          "Which Module 1 concept is best described here: Hadith transmit the lived form of Islam across generations.",
        options: [
          "What the word hadith means",
          "The Sunnah explains revelation",
          "Prophetic authority and example",
          "Preservation of the religion",
        ],
        correct: 3,
        explanation:
          "This describes “Preservation of the religion.” Hadith transmit the lived form of Islam across generations. The lecture connects Allah's preservation of revelation with the scholarly effort to distinguish truthful transmission from false attribution, making the isnad and hadith sciences central safeguards of the religion.",
      },
    ],
    keyTakeaway:
      "The Sunnah is an authoritative and preserved explanation of Islam, not an optional supplement to the Qur'an.",
    sourceTranscript: "../../../../HAD/U01.md",
  },
  {
    id: 2,
    lessonId: 2,
    title: "Hadith, Sunnah, and Early Preservation",
    slug: "lecture-2",
    url: "",
    summary:
      "This lecture distinguishes the related meanings of hadith and Sunnah, then traces the writing and transmission of Prophetic reports from the Prophet's lifetime into the age of formal compilation. It also introduces the Companions who narrated large numbers of reports.",
    learningSections: [
      {
        title: "How hadith and Sunnah relate",
        body: "Sunnah linguistically means a way, practice, manner, or conduct. Hadith and Sunnah often overlap technically, although jurists, legal theorists, theologians, and hadith specialists may use the term Sunnah with different emphases. Hadith can be described as the report-form through which the Sunnah is conveyed.",
      },
      {
        title: "Writing during the Prophetic period",
        body: "Some early instructions restricted writing so Qur'anic revelation would not be confused with other material. Other reports show that the Prophet ﷺ later permitted or directed the writing of hadith, so the initial restriction was not a permanent prohibition.",
      },
      {
        title: "Companions as transmitters",
        body: "The lecture surveys how many Companions narrated only a few reports while a smaller group narrated hundreds or thousands. Abu Hurayrah stands first among the prolific narrators, alongside figures such as Ibn Umar, Anas ibn Malik, Aishah, Ibn Abbas, Jabir, and Abu Sa'id al-Khudri.",
      },
      {
        title: "From individual records to major books",
        body: "Transmission developed from memorization and personal written sheets into organized collections. By the third century, works such as Sahih al-Bukhari and Sahih Muslim selected rigorously authenticated reports from the much larger body known to their compilers.",
      },
    ],
    objectives: [
      "Explain how hadith and Sunnah relate.",
      "Explain writing during the Prophetic period.",
      "Explain companions as transmitters.",
    ],
    coreTerms: ["Hadith", "Sunnah", "sahifah", "riwayah"],
    misconception:
      "Early restrictions on writing hadith do not prove that hadith remained unwritten; other reports permit writing, and oral and written preservation operated together.",
    comparison: {
      title: "Related preservation terms",
      columns: ["Term", "Meaning", "Common confusion"],
      rows: [
        [
          "Sunnah",
          "The Prophet's way and normative example.",
          "It is broader than one narrated wording.",
        ],
        [
          "Hadith",
          "A transmitted report about the Prophet.",
          "A report still requires authentication.",
        ],
        ["Sahifah", "An early personal written sheet.", "It predates large arranged collections."],
      ],
    },
    workedCase: {
      title: "Two reports about writing",
      prompt:
        "One report discourages writing besides the Qur'an, while another permits a Companion to write Prophetic statements. Must one be rejected?",
      analysis:
        "Verify both reports, then examine audience, timing, and purpose. A precaution against mixing Qur'an with other material can coexist with later or context-specific permission once the distinction was secure.",
      principle: "Investigate authenticity, chronology, and context before claiming contradiction.",
    },
    keywords: [
      "hadith",
      "sunnah",
      "relate",
      "writing",
      "during",
      "prophetic",
      "period",
      "companions",
    ],
    cards: [
      {
        id: "had-02-card-1",
        front: "What should you remember about “How hadith and Sunnah relate”?",
        back: "Sunnah linguistically means a way, practice, manner, or conduct. Hadith and Sunnah often overlap technically, although jurists, legal theorists, theologians, and hadith specialists may use the term Sunnah with different emphases. Hadith can be described as the report-form through which the Sunnah is conveyed.",
        source: "HAD transcript · Unit 02",
        tags: ["how", "hadith", "and", "sunnah"],
      },
      {
        id: "had-02-card-2",
        front: "What should you remember about “Writing during the Prophetic period”?",
        back: "Some early instructions restricted writing so Qur'anic revelation would not be confused with other material. Other reports show that the Prophet ﷺ later permitted or directed the writing of hadith, so the initial restriction was not a permanent prohibition.",
        source: "HAD transcript · Unit 02",
        tags: ["writing", "during", "the", "prophetic"],
      },
      {
        id: "had-02-card-3",
        front: "What should you remember about “Companions as transmitters”?",
        back: "The lecture surveys how many Companions narrated only a few reports while a smaller group narrated hundreds or thousands. Abu Hurayrah stands first among the prolific narrators, alongside figures such as Ibn Umar, Anas ibn Malik, Aishah, Ibn Abbas, Jabir, and Abu Sa'id al-Khudri.",
        source: "HAD transcript · Unit 02",
        tags: ["companions", "as", "transmitters"],
      },
      {
        id: "had-02-card-4",
        front: "What should you remember about “From individual records to major books”?",
        back: "Transmission developed from memorization and personal written sheets into organized collections. By the third century, works such as Sahih al-Bukhari and Sahih Muslim selected rigorously authenticated reports from the much larger body known to their compilers.",
        source: "HAD transcript · Unit 02",
        tags: ["from", "individual", "records", "to"],
      },
    ],
    quiz: [
      {
        id: "had-02-q1",
        question:
          "Which Module 2 concept is best described here: Sunnah linguistically means a way, practice, manner, or conduct.",
        options: [
          "Companions as transmitters",
          "From individual records to major books",
          "How hadith and Sunnah relate",
          "Writing during the Prophetic period",
        ],
        correct: 2,
        explanation:
          "This describes “How hadith and Sunnah relate.” Sunnah linguistically means a way, practice, manner, or conduct. Hadith and Sunnah often overlap technically, although jurists, legal theorists, theologians, and hadith specialists may use the term Sunnah with different emphases. Hadith can be described as the report-form through which the Sunnah is conveyed.",
      },
      {
        id: "had-02-q2",
        question:
          "Which Module 2 concept is best described here: Some early instructions restricted writing so Qur'anic revelation would not be confused with other material.",
        options: [
          "From individual records to major books",
          "How hadith and Sunnah relate",
          "Writing during the Prophetic period",
          "Companions as transmitters",
        ],
        correct: 2,
        explanation:
          "This describes “Writing during the Prophetic period.” Some early instructions restricted writing so Qur'anic revelation would not be confused with other material. Other reports show that the Prophet ﷺ later permitted or directed the writing of hadith, so the initial restriction was not a permanent prohibition.",
      },
      {
        id: "had-02-q3",
        question:
          "Which Module 2 concept is best described here: The lecture surveys how many Companions narrated only a few reports while a smaller group narrated hundreds or thousands.",
        options: [
          "How hadith and Sunnah relate",
          "Writing during the Prophetic period",
          "Companions as transmitters",
          "From individual records to major books",
        ],
        correct: 2,
        explanation:
          "This describes “Companions as transmitters.” The lecture surveys how many Companions narrated only a few reports while a smaller group narrated hundreds or thousands. Abu Hurayrah stands first among the prolific narrators, alongside figures such as Ibn Umar, Anas ibn Malik, Aishah, Ibn Abbas, Jabir, and Abu Sa'id al-Khudri.",
      },
      {
        id: "had-02-q4",
        question:
          "Which Module 2 concept is best described here: Transmission developed from memorization and personal written sheets into organized collections.",
        options: [
          "Writing during the Prophetic period",
          "Companions as transmitters",
          "From individual records to major books",
          "How hadith and Sunnah relate",
        ],
        correct: 2,
        explanation:
          "This describes “From individual records to major books.” Transmission developed from memorization and personal written sheets into organized collections. By the third century, works such as Sahih al-Bukhari and Sahih Muslim selected rigorously authenticated reports from the much larger body known to their compilers.",
      },
    ],
    keyTakeaway:
      "Hadith are the transmitted reports that carry the Sunnah, and their preservation began during the earliest Muslim generations.",
    sourceTranscript: "../../../../HAD/U02.md",
  },
  {
    id: 3,
    lessonId: 3,
    title: "The Stages of Hadith Writing",
    slug: "lecture-3",
    url: "",
    summary:
      "This lecture presents the major stages through which hadith writing developed, from the personal sahifah collections of the first century to organized topical compilations and the canonical books. It also profiles leading Companion narrators and explains why their totals differ.",
    learningSections: [
      {
        title: "The age of the sahifah",
        body: "During the first century, Companions and Successors preserved reports through memory and personal written sheets known as sahifahs. These records show that writing accompanied oral transmission from an early period.",
      },
      {
        title: "Official collection and organization",
        body: "As narrators spread and the first generations passed away, scholars gathered reports more systematically. The effort associated with Umar ibn Abd al-Aziz helped encourage collection, while later compilers arranged material by legal chapter, narrator, or other scholarly purpose.",
      },
      {
        title: "The rise of the major compilations",
        body: "The second and third centuries produced increasingly specialized works: musannafs, musnads, sahih collections, and sunan books. Each form reflects a different organizing principle and a growing critical literature around transmission.",
      },
      {
        title: "Why narration totals differ",
        body: "A Companion's number of transmitted reports depends on opportunity, lifespan, students, travel, teaching activity, and other responsibilities. A smaller recorded total does not necessarily mean less knowledge; some Companions focused more heavily on worship, governance, or other duties.",
      },
    ],
    objectives: [
      "Explain age of the sahifah.",
      "Explain official collection and organization.",
      "Explain rise of the major compilations.",
    ],
    coreTerms: ["sahifah", "tadwin", "tasnif", "musannaf", "musnad"],
    misconception:
      "Formal third-century collections did not emerge from an exclusively oral void; personal sheets, memorization, teaching networks, and earlier topical books preceded them.",
    comparison: {
      title: "Forms of hadith compilation",
      columns: ["Form", "Organization", "Research use"],
      rows: [
        ["Sahifah", "Personal sheet or small collection.", "Evidence of early recording."],
        ["Musannaf", "Subject or legal chapters.", "Study of rulings and early practice."],
        ["Musnad", "Companion narrator.", "Study of routes and Companion corpora."],
        [
          "Sahih or Sunan",
          "Selected reports for a critical or legal purpose.",
          "Access shaped by compiler conditions.",
        ],
      ],
    },
    workedCase: {
      title: "A late compilation and an early report",
      prompt:
        "Someone says a hadith was invented in the third century because the famous book containing it was compiled then. How should this be tested?",
      analysis:
        "Trace the compiler's chain, seek earlier written and oral routes, and compare parallel transmissions. The date of a surviving compilation is not the date when a report first circulated.",
      principle: "Do not confuse the date of compilation with the date of transmission.",
    },
    keywords: [
      "sahifah",
      "official",
      "collection",
      "organization",
      "rise",
      "major",
      "compilations",
      "narration",
    ],
    cards: [
      {
        id: "had-03-card-1",
        front: "What should you remember about “The age of the sahifah”?",
        back: "During the first century, Companions and Successors preserved reports through memory and personal written sheets known as sahifahs. These records show that writing accompanied oral transmission from an early period.",
        source: "HAD transcript · Unit 03",
        tags: ["the", "age", "of", "the"],
      },
      {
        id: "had-03-card-2",
        front: "What should you remember about “Official collection and organization”?",
        back: "As narrators spread and the first generations passed away, scholars gathered reports more systematically. The effort associated with Umar ibn Abd al-Aziz helped encourage collection, while later compilers arranged material by legal chapter, narrator, or other scholarly purpose.",
        source: "HAD transcript · Unit 03",
        tags: ["official", "collection", "and", "organization"],
      },
      {
        id: "had-03-card-3",
        front: "What should you remember about “The rise of the major compilations”?",
        back: "The second and third centuries produced increasingly specialized works: musannafs, musnads, sahih collections, and sunan books. Each form reflects a different organizing principle and a growing critical literature around transmission.",
        source: "HAD transcript · Unit 03",
        tags: ["the", "rise", "of", "the"],
      },
      {
        id: "had-03-card-4",
        front: "What should you remember about “Why narration totals differ”?",
        back: "A Companion's number of transmitted reports depends on opportunity, lifespan, students, travel, teaching activity, and other responsibilities. A smaller recorded total does not necessarily mean less knowledge; some Companions focused more heavily on worship, governance, or other duties.",
        source: "HAD transcript · Unit 03",
        tags: ["why", "narration", "totals", "differ"],
      },
    ],
    quiz: [
      {
        id: "had-03-q1",
        question:
          "Which Module 3 concept is best described here: During the first century, Companions and Successors preserved reports through memory and personal written sheets known as sahifahs.",
        options: [
          "Why narration totals differ",
          "The age of the sahifah",
          "Official collection and organization",
          "The rise of the major compilations",
        ],
        correct: 1,
        explanation:
          "This describes “The age of the sahifah.” During the first century, Companions and Successors preserved reports through memory and personal written sheets known as sahifahs. These records show that writing accompanied oral transmission from an early period.",
      },
      {
        id: "had-03-q2",
        question:
          "Which Module 3 concept is best described here: As narrators spread and the first generations passed away, scholars gathered reports more systematically.",
        options: [
          "The age of the sahifah",
          "Official collection and organization",
          "The rise of the major compilations",
          "Why narration totals differ",
        ],
        correct: 1,
        explanation:
          "This describes “Official collection and organization.” As narrators spread and the first generations passed away, scholars gathered reports more systematically. The effort associated with Umar ibn Abd al-Aziz helped encourage collection, while later compilers arranged material by legal chapter, narrator, or other scholarly purpose.",
      },
      {
        id: "had-03-q3",
        question:
          "Which Module 3 concept is best described here: The second and third centuries produced increasingly specialized works: musannafs, musnads, sahih collections, and sunan books.",
        options: [
          "Official collection and organization",
          "The rise of the major compilations",
          "Why narration totals differ",
          "The age of the sahifah",
        ],
        correct: 1,
        explanation:
          "This describes “The rise of the major compilations.” The second and third centuries produced increasingly specialized works: musannafs, musnads, sahih collections, and sunan books. Each form reflects a different organizing principle and a growing critical literature around transmission.",
      },
      {
        id: "had-03-q4",
        question:
          "Which Module 3 concept is best described here: A Companion's number of transmitted reports depends on opportunity, lifespan, students, travel, teaching activity, and other responsibilities.",
        options: [
          "The rise of the major compilations",
          "Why narration totals differ",
          "The age of the sahifah",
          "Official collection and organization",
        ],
        correct: 1,
        explanation:
          "This describes “Why narration totals differ.” A Companion's number of transmitted reports depends on opportunity, lifespan, students, travel, teaching activity, and other responsibilities. A smaller recorded total does not necessarily mean less knowledge; some Companions focused more heavily on worship, governance, or other duties.",
      },
    ],
    keyTakeaway:
      "Hadith compilation developed in recognizable stages without beginning from an unwritten or unverified void.",
    sourceTranscript: "../../../../HAD/U03.md",
  },
  {
    id: 4,
    lessonId: 4,
    title: "Methods of Receiving and Transmitting Hadith",
    slug: "lecture-4",
    url: "",
    summary:
      "This lecture introduces the technical methods by which students received hadith from teachers and later transmitted them. These methods allowed scholars to describe precisely how knowledge moved from one person to another and to judge the strength of a report's chain.",
    learningSections: [
      {
        title: "Hearing from the teacher",
        body: "Sama occurs when a teacher recites from memory or a written text while students listen. It became one of the strongest and clearest forms of direct transmission, commonly signaled by expressions such as 'he narrated to us' or 'I heard.'",
      },
      {
        title: "Reading to the teacher",
        body: "In qira'ah or ard, a student reads a text before the teacher, who confirms or corrects it. The method remains direct even though the student, rather than the teacher, performs the reading.",
      },
      {
        title: "Authorization and written delivery",
        body: "Ijazah authorizes a student to transmit specified material, while munawalah involves handing over a written collection. Mukatabah transmits material through correspondence. Their force depends on what was authorized and how clearly the teacher established the link.",
      },
      {
        title: "Other recognized methods",
        body: "Scholars also discussed notification, bequest, and finding a written text. Because these methods do not all prove direct hearing in the same way, precise transmission wording prevents a reader from assuming more contact than the evidence establishes.",
      },
    ],
    objectives: [
      "Explain hearing from the teacher.",
      "Explain reading to the teacher.",
      "Explain authorization and written delivery.",
    ],
    coreTerms: ["tahammul", "sama", "qira'ah", "ijazah", "munawalah"],
    misconception:
      "Transmission formulas do not all prove the same degree of direct contact; the method of reception determines what a narrator may accurately claim.",
    comparison: {
      title: "Methods of receiving hadith",
      columns: ["Method", "What occurs", "What it establishes"],
      rows: [
        ["Sama", "The student hears the teacher recite.", "Direct auditory reception."],
        [
          "Qira'ah or ard",
          "The student reads while the teacher verifies.",
          "Direct supervised reception.",
        ],
        [
          "Ijazah",
          "The teacher authorizes specified transmission.",
          "Permission whose scope must be identified.",
        ],
        [
          "Munawalah or mukatabah",
          "A text is handed over or sent.",
          "A documentary link whose wording matters.",
        ],
      ],
    },
    workedCase: {
      title: "Ijazah reported as direct hearing",
      prompt:
        "A student received authorization for a book but later says, 'I heard every report from the teacher.' What is wrong?",
      analysis:
        "Authorization and direct hearing are distinct. The student may transmit according to the accepted wording and scope of the ijazah, but may not claim an event that did not occur.",
      principle: "Transmission wording must describe the actual method of reception.",
    },
    keywords: [
      "hearing",
      "from",
      "teacher",
      "reading",
      "authorization",
      "written",
      "delivery",
      "other",
    ],
    cards: [
      {
        id: "had-04-card-1",
        front: "What should you remember about “Hearing from the teacher”?",
        back: "Sama occurs when a teacher recites from memory or a written text while students listen. It became one of the strongest and clearest forms of direct transmission, commonly signaled by expressions such as 'he narrated to us' or 'I heard.'",
        source: "HAD transcript · Unit 04",
        tags: ["hearing", "from", "the", "teacher"],
      },
      {
        id: "had-04-card-2",
        front: "What should you remember about “Reading to the teacher”?",
        back: "In qira'ah or ard, a student reads a text before the teacher, who confirms or corrects it. The method remains direct even though the student, rather than the teacher, performs the reading.",
        source: "HAD transcript · Unit 04",
        tags: ["reading", "to", "the", "teacher"],
      },
      {
        id: "had-04-card-3",
        front: "What should you remember about “Authorization and written delivery”?",
        back: "Ijazah authorizes a student to transmit specified material, while munawalah involves handing over a written collection. Mukatabah transmits material through correspondence. Their force depends on what was authorized and how clearly the teacher established the link.",
        source: "HAD transcript · Unit 04",
        tags: ["authorization", "and", "written", "delivery"],
      },
      {
        id: "had-04-card-4",
        front: "What should you remember about “Other recognized methods”?",
        back: "Scholars also discussed notification, bequest, and finding a written text. Because these methods do not all prove direct hearing in the same way, precise transmission wording prevents a reader from assuming more contact than the evidence establishes.",
        source: "HAD transcript · Unit 04",
        tags: ["other", "recognized", "methods"],
      },
    ],
    quiz: [
      {
        id: "had-04-q1",
        question:
          "Which Module 4 concept is best described here: Sama occurs when a teacher recites from memory or a written text while students listen.",
        options: [
          "Hearing from the teacher",
          "Reading to the teacher",
          "Authorization and written delivery",
          "Other recognized methods",
        ],
        correct: 0,
        explanation:
          "This describes “Hearing from the teacher.” Sama occurs when a teacher recites from memory or a written text while students listen. It became one of the strongest and clearest forms of direct transmission, commonly signaled by expressions such as 'he narrated to us' or 'I heard.'",
      },
      {
        id: "had-04-q2",
        question:
          "Which Module 4 concept is best described here: In qira'ah or ard, a student reads a text before the teacher, who confirms or corrects it.",
        options: [
          "Reading to the teacher",
          "Authorization and written delivery",
          "Other recognized methods",
          "Hearing from the teacher",
        ],
        correct: 0,
        explanation:
          "This describes “Reading to the teacher.” In qira'ah or ard, a student reads a text before the teacher, who confirms or corrects it. The method remains direct even though the student, rather than the teacher, performs the reading.",
      },
      {
        id: "had-04-q3",
        question:
          "Which Module 4 concept is best described here: Ijazah authorizes a student to transmit specified material, while munawalah involves handing over a written collection.",
        options: [
          "Authorization and written delivery",
          "Other recognized methods",
          "Hearing from the teacher",
          "Reading to the teacher",
        ],
        correct: 0,
        explanation:
          "This describes “Authorization and written delivery.” Ijazah authorizes a student to transmit specified material, while munawalah involves handing over a written collection. Mukatabah transmits material through correspondence. Their force depends on what was authorized and how clearly the teacher established the link.",
      },
      {
        id: "had-04-q4",
        question:
          "Which Module 4 concept is best described here: Scholars also discussed notification, bequest, and finding a written text.",
        options: [
          "Other recognized methods",
          "Hearing from the teacher",
          "Reading to the teacher",
          "Authorization and written delivery",
        ],
        correct: 0,
        explanation:
          "This describes “Other recognized methods.” Scholars also discussed notification, bequest, and finding a written text. Because these methods do not all prove direct hearing in the same way, precise transmission wording prevents a reader from assuming more contact than the evidence establishes.",
      },
    ],
    keyTakeaway:
      "The terminology of transmission records exactly how a narrator received a report and helps test whether the chain is continuous.",
    sourceTranscript: "../../../../HAD/U04.md",
  },
  {
    id: 5,
    lessonId: 5,
    title: "The Isnad and Its Development",
    slug: "lecture-5",
    url: "",
    summary:
      "This lecture explains the structure and historical importance of the isnad, the chain of narrators connecting a report to its source. It follows the growing need to name and investigate transmitters and responds to claims that systematic chains were a late or borrowed invention.",
    learningSections: [
      {
        title: "Sanad, isnad, and matn",
        body: "The sanad is the chain of transmitters, isnad is the act or system of attributing the report through that chain, and the matn is the report's wording. A hadith is evaluated through both its transmission route and its text.",
      },
      {
        title: "Why chains became explicit",
        body: "The earliest community knew many transmitters personally, but political conflict, geographic expansion, and fabrication increased the need to ask who narrated a report. Naming the chain allowed scholars to test meetings, dates, reliability, and memory.",
      },
      {
        title: "A uniquely developed discipline",
        body: "Earlier cultures sometimes attributed information through intermediaries, but Muslim scholars developed isnad criticism into a detailed and systematic discipline. The claim is not that no one ever named a source before Islam, but that the scale and rigor of the Muslim system were distinctive.",
      },
      {
        title: "Reading a complete chain",
        body: "The lecture demonstrates how a report can pass through several Companions and Successors before reaching a compiler. Each link matters: the researcher asks whether the narrators lived at the same time, could have met, and were trustworthy and accurate.",
      },
    ],
    objectives: [
      "Explain sanad, isnad, and matn.",
      "Explain why chains became explicit.",
      "Explain uniquely developed discipline.",
    ],
    coreTerms: ["sanad", "isnad", "matn", "ittisal"],
    misconception:
      "A grammatically complete chain is not automatically continuous or authentic; dates, travel, meetings, reliability, and comparison must support every link.",
    comparison: {
      title: "The two parts of a report",
      columns: ["Element", "Question", "Typical checks"],
      rows: [
        [
          "Sanad or isnad",
          "Through whom did it pass?",
          "Identity, dates, meetings, reliability, and routes.",
        ],
        ["Matn", "What was transmitted?", "Language, variation, context, and contradiction."],
        [
          "Complete evaluation",
          "Does this route carry this text reliably?",
          "Chain and text are studied together.",
        ],
      ],
    },
    workedCase: {
      title: "A plausible-looking chain",
      prompt:
        "Every narrator is trustworthy, but one died before the person from whom he allegedly heard began teaching. Can this route be sahih?",
      analysis:
        "No. Trustworthiness does not repair impossible contact. The route fails continuity even if every named person is reliable; another connected route may still establish the report.",
      principle: "Narrator reliability and chain continuity are separate conditions.",
    },
    keywords: ["sanad", "isnad", "matn", "chains", "became", "explicit", "uniquely", "developed"],
    cards: [
      {
        id: "had-05-card-1",
        front: "What should you remember about “Sanad, isnad, and matn”?",
        back: "The sanad is the chain of transmitters, isnad is the act or system of attributing the report through that chain, and the matn is the report's wording. A hadith is evaluated through both its transmission route and its text.",
        source: "HAD transcript · Unit 05",
        tags: ["sanad", "isnad", "and", "matn"],
      },
      {
        id: "had-05-card-2",
        front: "What should you remember about “Why chains became explicit”?",
        back: "The earliest community knew many transmitters personally, but political conflict, geographic expansion, and fabrication increased the need to ask who narrated a report. Naming the chain allowed scholars to test meetings, dates, reliability, and memory.",
        source: "HAD transcript · Unit 05",
        tags: ["why", "chains", "became", "explicit"],
      },
      {
        id: "had-05-card-3",
        front: "What should you remember about “A uniquely developed discipline”?",
        back: "Earlier cultures sometimes attributed information through intermediaries, but Muslim scholars developed isnad criticism into a detailed and systematic discipline. The claim is not that no one ever named a source before Islam, but that the scale and rigor of the Muslim system were distinctive.",
        source: "HAD transcript · Unit 05",
        tags: ["a", "uniquely", "developed", "discipline"],
      },
      {
        id: "had-05-card-4",
        front: "What should you remember about “Reading a complete chain”?",
        back: "The lecture demonstrates how a report can pass through several Companions and Successors before reaching a compiler. Each link matters: the researcher asks whether the narrators lived at the same time, could have met, and were trustworthy and accurate.",
        source: "HAD transcript · Unit 05",
        tags: ["reading", "a", "complete", "chain"],
      },
    ],
    quiz: [
      {
        id: "had-05-q1",
        question:
          "Which Module 5 concept is best described here: The sanad is the chain of transmitters, isnad is the act or system of attributing the report through that chain, and the matn is the report's wording.",
        options: [
          "Why chains became explicit",
          "A uniquely developed discipline",
          "Reading a complete chain",
          "Sanad, isnad, and matn",
        ],
        correct: 3,
        explanation:
          "This describes “Sanad, isnad, and matn.” The sanad is the chain of transmitters, isnad is the act or system of attributing the report through that chain, and the matn is the report's wording. A hadith is evaluated through both its transmission route and its text.",
      },
      {
        id: "had-05-q2",
        question:
          "Which Module 5 concept is best described here: The earliest community knew many transmitters personally, but political conflict, geographic expansion, and fabrication increased the need to ask who narrated a report.",
        options: [
          "A uniquely developed discipline",
          "Reading a complete chain",
          "Sanad, isnad, and matn",
          "Why chains became explicit",
        ],
        correct: 3,
        explanation:
          "This describes “Why chains became explicit.” The earliest community knew many transmitters personally, but political conflict, geographic expansion, and fabrication increased the need to ask who narrated a report. Naming the chain allowed scholars to test meetings, dates, reliability, and memory.",
      },
      {
        id: "had-05-q3",
        question:
          "Which Module 5 concept is best described here: Earlier cultures sometimes attributed information through intermediaries, but Muslim scholars developed isnad criticism into a detailed and systematic discipline.",
        options: [
          "Reading a complete chain",
          "Sanad, isnad, and matn",
          "Why chains became explicit",
          "A uniquely developed discipline",
        ],
        correct: 3,
        explanation:
          "This describes “A uniquely developed discipline.” Earlier cultures sometimes attributed information through intermediaries, but Muslim scholars developed isnad criticism into a detailed and systematic discipline. The claim is not that no one ever named a source before Islam, but that the scale and rigor of the Muslim system were distinctive.",
      },
      {
        id: "had-05-q4",
        question:
          "Which Module 5 concept is best described here: The lecture demonstrates how a report can pass through several Companions and Successors before reaching a compiler.",
        options: [
          "Sanad, isnad, and matn",
          "Why chains became explicit",
          "A uniquely developed discipline",
          "Reading a complete chain",
        ],
        correct: 3,
        explanation:
          "This describes “Reading a complete chain.” The lecture demonstrates how a report can pass through several Companions and Successors before reaching a compiler. Each link matters: the researcher asks whether the narrators lived at the same time, could have met, and were trustworthy and accurate.",
      },
    ],
    keyTakeaway:
      "The isnad makes transmission auditable by identifying every person through whom a report passed.",
    sourceTranscript: "../../../../HAD/U05.md",
  },
  {
    id: 6,
    lessonId: 6,
    title: "Classifying Hadith and the Conditions of Sahih",
    slug: "lecture-6",
    url: "",
    summary:
      "This lecture begins the formal classification of hadith and defines the five conditions of an authentic report. It shows that authenticity is not a vague judgment but the result of examining continuity, integrity, precision, contradiction, and hidden defects.",
    learningSections: [
      {
        title: "Why reports are classified",
        body: "Not every attributed report has the same evidentiary strength. Classification allows scholars to distinguish material that can independently establish rulings from reports that need support or must be rejected.",
      },
      {
        title: "Continuous transmission",
        body: "The chain must be connected from the compiler back to the source. Each narrator must have had a plausible and established way to receive the report from the person named before them.",
      },
      {
        title: "Integrity and precision",
        body: "Every narrator must possess upright character and reliable accuracy, whether through memory or carefully preserved writing. A pious person may still be weak in precision, just as a sharp memory does not compensate for dishonesty.",
      },
      {
        title: "No contradiction or hidden defect",
        body: "The report must not contradict stronger transmitters and must be free from a subtle defect discovered through comparison. When all five conditions are fulfilled, the hadith is sahih and acts as authoritative evidence.",
      },
    ],
    objectives: [
      "Explain why reports are classified.",
      "Explain continuous transmission.",
      "Explain integrity and precision.",
    ],
    coreTerms: ["sahih", "adalah", "dabt", "shudhudh", "illah"],
    misconception:
      "Sahih is not based only on piety or a chain that looks connected; all five conditions must be tested together.",
    comparison: {
      title: "The five conditions of sahih",
      columns: ["Condition", "What it tests", "Failure prevented"],
      rows: [
        ["Continuity", "Established reception at every link.", "Broken attribution."],
        ["Integrity", "Upright, trustworthy narrators.", "Ethically unreliable transmission."],
        ["Precision", "Accurate memory or writing.", "Frequent error."],
        ["No shudhudh", "No contradiction of stronger routes.", "An anomalous version."],
        ["No hidden illah", "No subtle comparative defect.", "A concealed error."],
      ],
    },
    workedCase: {
      title: "A reliable narrator contradicts stronger students",
      prompt:
        "One trustworthy narrator gives a wording that conflicts with several more precise students of the same teacher. Is his version automatically sahih?",
      analysis:
        "No. Integrity is one condition. Comparison may show the lone version is shadh or contains a hidden mistake even though its narrator is generally reliable.",
      principle: "Authenticity is a report-level judgment produced by all five conditions.",
    },
    keywords: [
      "reports",
      "classified",
      "continuous",
      "transmission",
      "integrity",
      "precision",
      "contradiction",
      "hidden",
    ],
    cards: [
      {
        id: "had-06-card-1",
        front: "What should you remember about “Why reports are classified”?",
        back: "Not every attributed report has the same evidentiary strength. Classification allows scholars to distinguish material that can independently establish rulings from reports that need support or must be rejected.",
        source: "HAD transcript · Unit 06",
        tags: ["why", "reports", "are", "classified"],
      },
      {
        id: "had-06-card-2",
        front: "What should you remember about “Continuous transmission”?",
        back: "The chain must be connected from the compiler back to the source. Each narrator must have had a plausible and established way to receive the report from the person named before them.",
        source: "HAD transcript · Unit 06",
        tags: ["continuous", "transmission"],
      },
      {
        id: "had-06-card-3",
        front: "What should you remember about “Integrity and precision”?",
        back: "Every narrator must possess upright character and reliable accuracy, whether through memory or carefully preserved writing. A pious person may still be weak in precision, just as a sharp memory does not compensate for dishonesty.",
        source: "HAD transcript · Unit 06",
        tags: ["integrity", "and", "precision"],
      },
      {
        id: "had-06-card-4",
        front: "What should you remember about “No contradiction or hidden defect”?",
        back: "The report must not contradict stronger transmitters and must be free from a subtle defect discovered through comparison. When all five conditions are fulfilled, the hadith is sahih and acts as authoritative evidence.",
        source: "HAD transcript · Unit 06",
        tags: ["no", "contradiction", "or", "hidden"],
      },
    ],
    quiz: [
      {
        id: "had-06-q1",
        question:
          "Which Module 6 concept is best described here: Not every attributed report has the same evidentiary strength.",
        options: [
          "Integrity and precision",
          "No contradiction or hidden defect",
          "Why reports are classified",
          "Continuous transmission",
        ],
        correct: 2,
        explanation:
          "This describes “Why reports are classified.” Not every attributed report has the same evidentiary strength. Classification allows scholars to distinguish material that can independently establish rulings from reports that need support or must be rejected.",
      },
      {
        id: "had-06-q2",
        question:
          "Which Module 6 concept is best described here: The chain must be connected from the compiler back to the source.",
        options: [
          "No contradiction or hidden defect",
          "Why reports are classified",
          "Continuous transmission",
          "Integrity and precision",
        ],
        correct: 2,
        explanation:
          "This describes “Continuous transmission.” The chain must be connected from the compiler back to the source. Each narrator must have had a plausible and established way to receive the report from the person named before them.",
      },
      {
        id: "had-06-q3",
        question:
          "Which Module 6 concept is best described here: Every narrator must possess upright character and reliable accuracy, whether through memory or carefully preserved writing.",
        options: [
          "Why reports are classified",
          "Continuous transmission",
          "Integrity and precision",
          "No contradiction or hidden defect",
        ],
        correct: 2,
        explanation:
          "This describes “Integrity and precision.” Every narrator must possess upright character and reliable accuracy, whether through memory or carefully preserved writing. A pious person may still be weak in precision, just as a sharp memory does not compensate for dishonesty.",
      },
      {
        id: "had-06-q4",
        question:
          "Which Module 6 concept is best described here: The report must not contradict stronger transmitters and must be free from a subtle defect discovered through comparison.",
        options: [
          "Continuous transmission",
          "Integrity and precision",
          "No contradiction or hidden defect",
          "Why reports are classified",
        ],
        correct: 2,
        explanation:
          "This describes “No contradiction or hidden defect.” The report must not contradict stronger transmitters and must be free from a subtle defect discovered through comparison. When all five conditions are fulfilled, the hadith is sahih and acts as authoritative evidence.",
      },
    ],
    keyTakeaway:
      "A sahih hadith must satisfy five connected conditions in both its narrators and its transmission.",
    sourceTranscript: "../../../../HAD/U06.md",
  },
  {
    id: 7,
    lessonId: 7,
    title: "Hasan Hadith and Supporting Routes",
    slug: "lecture-7",
    url: "",
    summary:
      "This lecture defines hasan hadith, distinguishes it from sahih, and explains how multiple routes can strengthen a report. It also clarifies expressions such as hasan sahih and warns that grading terminology can vary among scholars.",
    learningSections: [
      {
        title: "The basic meaning of hasan",
        body: "A hasan report generally meets the conditions of acceptance but contains a narrator whose precision is below the level required for sahih. The difference concerns strength of accuracy, not the presence of dishonesty or a broken chain.",
      },
      {
        title: "Hasan in itself and through support",
        body: "Hasan li-dhatihi is acceptable through its own chain. A weaker report may become hasan li-ghayrihi when independent routes support one another and the weakness is not severe.",
      },
      {
        title: "Where hasan reports are found",
        body: "There is no single classical book containing only hasan reports. They appear throughout sunan and other compilations, with al-Tirmidhi especially known for using and discussing the term.",
      },
      {
        title: "Understanding hasan sahih",
        body: "When al-Tirmidhi describes a report as hasan sahih, he may be referring to two routes with different grades or to one disputed chain that some critics grade sahih and others hasan. The phrase must be read within his critical method.",
      },
    ],
    objectives: [
      "Explain basic meaning of hasan.",
      "Explain hasan in itself and through support.",
      "Explain where hasan reports are found.",
    ],
    coreTerms: ["hasan", "sahih li-dhatihi", "hasan li-dhatihi", "hasan li-ghayrihi"],
    misconception:
      "Hasan does not mean doubtful or unusable; it is accepted evidence, though its precision is below the sahih level.",
    comparison: {
      title: "Accepted and strengthened grades",
      columns: ["Grade", "Basis", "Status"],
      rows: [
        ["Sahih li-dhatihi", "All conditions met at a high level.", "Accepted independently."],
        [
          "Hasan li-dhatihi",
          "Acceptable with lesser precision.",
          "Accepted independently at lower strength.",
        ],
        [
          "Hasan li-ghayrihi",
          "Mild weakness repaired by independent support.",
          "Accepted through corroboration.",
        ],
        ["Da'if", "A condition fails without sufficient repair.", "Not independent proof."],
      ],
    },
    workedCase: {
      title: "Two mildly weak routes",
      prompt:
        "Two independent chains each contain a narrator with limited, non-severe weakness. Can the routes affect the final grade?",
      analysis:
        "Yes, if the weaknesses are repairable and the routes are truly independent, agreement can raise the report to hasan li-ghayrihi. Route-counting alone is insufficient.",
      principle:
        "Corroboration strengthens only repairable weakness through genuinely independent routes.",
    },
    keywords: ["basic", "meaning", "hasan", "itself", "through", "support", "where", "reports"],
    cards: [
      {
        id: "had-07-card-1",
        front: "What should you remember about “The basic meaning of hasan”?",
        back: "A hasan report generally meets the conditions of acceptance but contains a narrator whose precision is below the level required for sahih. The difference concerns strength of accuracy, not the presence of dishonesty or a broken chain.",
        source: "HAD transcript · Unit 07",
        tags: ["the", "basic", "meaning", "of"],
      },
      {
        id: "had-07-card-2",
        front: "What should you remember about “Hasan in itself and through support”?",
        back: "Hasan li-dhatihi is acceptable through its own chain. A weaker report may become hasan li-ghayrihi when independent routes support one another and the weakness is not severe.",
        source: "HAD transcript · Unit 07",
        tags: ["hasan", "in", "itself", "and"],
      },
      {
        id: "had-07-card-3",
        front: "What should you remember about “Where hasan reports are found”?",
        back: "There is no single classical book containing only hasan reports. They appear throughout sunan and other compilations, with al-Tirmidhi especially known for using and discussing the term.",
        source: "HAD transcript · Unit 07",
        tags: ["where", "hasan", "reports", "are"],
      },
      {
        id: "had-07-card-4",
        front: "What should you remember about “Understanding hasan sahih”?",
        back: "When al-Tirmidhi describes a report as hasan sahih, he may be referring to two routes with different grades or to one disputed chain that some critics grade sahih and others hasan. The phrase must be read within his critical method.",
        source: "HAD transcript · Unit 07",
        tags: ["understanding", "hasan", "sahih"],
      },
    ],
    quiz: [
      {
        id: "had-07-q1",
        question:
          "Which Module 7 concept is best described here: A hasan report generally meets the conditions of acceptance but contains a narrator whose precision is below the level required for sahih.",
        options: [
          "Understanding hasan sahih",
          "The basic meaning of hasan",
          "Hasan in itself and through support",
          "Where hasan reports are found",
        ],
        correct: 1,
        explanation:
          "This describes “The basic meaning of hasan.” A hasan report generally meets the conditions of acceptance but contains a narrator whose precision is below the level required for sahih. The difference concerns strength of accuracy, not the presence of dishonesty or a broken chain.",
      },
      {
        id: "had-07-q2",
        question:
          "Which Module 7 concept is best described here: Hasan li-dhatihi is acceptable through its own chain.",
        options: [
          "The basic meaning of hasan",
          "Hasan in itself and through support",
          "Where hasan reports are found",
          "Understanding hasan sahih",
        ],
        correct: 1,
        explanation:
          "This describes “Hasan in itself and through support.” Hasan li-dhatihi is acceptable through its own chain. A weaker report may become hasan li-ghayrihi when independent routes support one another and the weakness is not severe.",
      },
      {
        id: "had-07-q3",
        question:
          "Which Module 7 concept is best described here: There is no single classical book containing only hasan reports.",
        options: [
          "Hasan in itself and through support",
          "Where hasan reports are found",
          "Understanding hasan sahih",
          "The basic meaning of hasan",
        ],
        correct: 1,
        explanation:
          "This describes “Where hasan reports are found.” There is no single classical book containing only hasan reports. They appear throughout sunan and other compilations, with al-Tirmidhi especially known for using and discussing the term.",
      },
      {
        id: "had-07-q4",
        question:
          "Which Module 7 concept is best described here: When al-Tirmidhi describes a report as hasan sahih, he may be referring to two routes with different grades or to one disputed chain that some critics grade sahih and others hasan.",
        options: [
          "Where hasan reports are found",
          "Understanding hasan sahih",
          "The basic meaning of hasan",
          "Hasan in itself and through support",
        ],
        correct: 1,
        explanation:
          "This describes “Understanding hasan sahih.” When al-Tirmidhi describes a report as hasan sahih, he may be referring to two routes with different grades or to one disputed chain that some critics grade sahih and others hasan. The phrase must be read within his critical method.",
      },
    ],
    keyTakeaway:
      "Hasan reports are acceptable evidence, although their narrators show a lower degree of precision than those of sahih reports.",
    sourceTranscript: "../../../../HAD/U07.md",
  },
  {
    id: 8,
    lessonId: 8,
    title: "Weak Hadith and the Muallaq Chain",
    slug: "lecture-8",
    url: "",
    summary:
      "This lecture introduces weak hadith and begins the study of breaks in transmission with the muallaq report. It explains where hasan material appears, why a report becomes weak, and how suspended chains in Sahih al-Bukhari must be interpreted.",
    learningSections: [
      {
        title: "What makes a hadith weak",
        body: "A hadith becomes da'if when it fails a condition of sahih or hasan, such as continuity, narrator integrity, precision, freedom from contradiction, or freedom from a hidden defect. Weakness therefore has many degrees and causes.",
      },
      {
        title: "Obvious and hidden breaks",
        body: "Some defects are visible from the chain, while others require comparison and specialist knowledge. The lecture begins with missing links because the location and number of omitted narrators affect classification.",
      },
      {
        title: "Definition of muallaq",
        body: "A muallaq report omits one or more narrators from the compiler's end of the chain. A compiler may cite only a Companion or even state the Prophetic wording without supplying the intervening route in that location.",
      },
      {
        title: "Muallaq reports in al-Bukhari",
        body: "Al-Bukhari's suspended citations are not all treated alike. Reports introduced with decisive wording differ from those introduced passively, and many are connected elsewhere in the same work or through another source. The chain must be located before a final judgment.",
      },
    ],
    objectives: [
      "Explain what makes a hadith weak.",
      "Explain obvious and hidden breaks.",
      "Explain definition of muallaq.",
    ],
    coreTerms: ["da'if", "muallaq", "inqita", "sighat al-jazm"],
    misconception:
      "Da'if is not one uniform category, and a muallaq citation cannot be graded without locating and evaluating its route.",
    comparison: {
      title: "Weakness and suspended transmission",
      columns: ["Question", "Da'if", "Muallaq"],
      rows: [
        [
          "What is known?",
          "An acceptance condition failed.",
          "Narrators are omitted from the compiler's end.",
        ],
        [
          "What remains?",
          "The cause and severity.",
          "The missing route and any connected version.",
        ],
        [
          "What not to assume?",
          "That weak means fabricated.",
          "That location alone authenticates it.",
        ],
      ],
    },
    workedCase: {
      title: "A suspended citation in al-Bukhari",
      prompt:
        "A reader finds al-Bukhari citing a statement without his full chain and says its location alone makes this route sahih. What should be done?",
      analysis:
        "Identify the citation formula and locate a connected version in the work or other sources. The book's status does not turn an intentionally suspended route into a connected chain.",
      principle: "Grade the actual route after recovering its transmission evidence.",
    },
    keywords: ["what", "makes", "hadith", "weak", "obvious", "hidden", "breaks", "definition"],
    cards: [
      {
        id: "had-08-card-1",
        front: "What should you remember about “What makes a hadith weak”?",
        back: "A hadith becomes da'if when it fails a condition of sahih or hasan, such as continuity, narrator integrity, precision, freedom from contradiction, or freedom from a hidden defect. Weakness therefore has many degrees and causes.",
        source: "HAD transcript · Unit 08",
        tags: ["what", "makes", "a", "hadith"],
      },
      {
        id: "had-08-card-2",
        front: "What should you remember about “Obvious and hidden breaks”?",
        back: "Some defects are visible from the chain, while others require comparison and specialist knowledge. The lecture begins with missing links because the location and number of omitted narrators affect classification.",
        source: "HAD transcript · Unit 08",
        tags: ["obvious", "and", "hidden", "breaks"],
      },
      {
        id: "had-08-card-3",
        front: "What should you remember about “Definition of muallaq”?",
        back: "A muallaq report omits one or more narrators from the compiler's end of the chain. A compiler may cite only a Companion or even state the Prophetic wording without supplying the intervening route in that location.",
        source: "HAD transcript · Unit 08",
        tags: ["definition", "of", "muallaq"],
      },
      {
        id: "had-08-card-4",
        front: "What should you remember about “Muallaq reports in al-Bukhari”?",
        back: "Al-Bukhari's suspended citations are not all treated alike. Reports introduced with decisive wording differ from those introduced passively, and many are connected elsewhere in the same work or through another source. The chain must be located before a final judgment.",
        source: "HAD transcript · Unit 08",
        tags: ["muallaq", "reports", "in", "al"],
      },
    ],
    quiz: [
      {
        id: "had-08-q1",
        question:
          "Which Module 8 concept is best described here: A hadith becomes da'if when it fails a condition of sahih or hasan, such as continuity, narrator integrity, precision, freedom from contradiction, or freedom from a hidden defect.",
        options: [
          "What makes a hadith weak",
          "Obvious and hidden breaks",
          "Definition of muallaq",
          "Muallaq reports in al-Bukhari",
        ],
        correct: 0,
        explanation:
          "This describes “What makes a hadith weak.” A hadith becomes da'if when it fails a condition of sahih or hasan, such as continuity, narrator integrity, precision, freedom from contradiction, or freedom from a hidden defect. Weakness therefore has many degrees and causes.",
      },
      {
        id: "had-08-q2",
        question:
          "Which Module 8 concept is best described here: Some defects are visible from the chain, while others require comparison and specialist knowledge.",
        options: [
          "Obvious and hidden breaks",
          "Definition of muallaq",
          "Muallaq reports in al-Bukhari",
          "What makes a hadith weak",
        ],
        correct: 0,
        explanation:
          "This describes “Obvious and hidden breaks.” Some defects are visible from the chain, while others require comparison and specialist knowledge. The lecture begins with missing links because the location and number of omitted narrators affect classification.",
      },
      {
        id: "had-08-q3",
        question:
          "Which Module 8 concept is best described here: A muallaq report omits one or more narrators from the compiler's end of the chain.",
        options: [
          "Definition of muallaq",
          "Muallaq reports in al-Bukhari",
          "What makes a hadith weak",
          "Obvious and hidden breaks",
        ],
        correct: 0,
        explanation:
          "This describes “Definition of muallaq.” A muallaq report omits one or more narrators from the compiler's end of the chain. A compiler may cite only a Companion or even state the Prophetic wording without supplying the intervening route in that location.",
      },
      {
        id: "had-08-q4",
        question:
          "Which Module 8 concept is best described here: Al-Bukhari's suspended citations are not all treated alike.",
        options: [
          "Muallaq reports in al-Bukhari",
          "What makes a hadith weak",
          "Obvious and hidden breaks",
          "Definition of muallaq",
        ],
        correct: 0,
        explanation:
          "This describes “Muallaq reports in al-Bukhari.” Al-Bukhari's suspended citations are not all treated alike. Reports introduced with decisive wording differ from those introduced passively, and many are connected elsewhere in the same work or through another source. The chain must be located before a final judgment.",
      },
    ],
    keyTakeaway:
      "A weak report fails one or more conditions of acceptance, and the exact cause of weakness must be identified.",
    sourceTranscript: "../../../../HAD/U08.md",
  },
  {
    id: 9,
    lessonId: 9,
    title: "Muallaq and Mursal Reports",
    slug: "lecture-9",
    url: "",
    summary:
      "This lecture completes the discussion of suspended reports and introduces the mursal report, in which a Successor attributes a statement directly to the Prophet ﷺ. It compares the major scholarly positions on whether such reports may be accepted.",
    learningSections: [
      {
        title: "Evaluating suspended citations",
        body: "A muallaq citation needs its full route before it can be graded independently. The wording used by a compiler, parallel chains, and connected versions elsewhere help determine its strength.",
      },
      {
        title: "Definition of mursal",
        body: "A mursal report occurs when a Tabi'i says that the Messenger of Allah ﷺ said or did something without naming the Companion or another intermediary. The missing person may be trustworthy, but the chain itself does not identify them.",
      },
      {
        title: "The cautious position",
        body: "Many hadith critics classify mursal reports as weak because the omitted narrator is unknown and may not be a Companion. Without identification, the normal examination of reliability and continuity cannot be completed.",
      },
      {
        title: "Conditional acceptance",
        body: "Other leading jurists accept a reliable Successor's mursal report under conditions, especially when that Successor is known to narrate from trustworthy sources or when other evidence supports the report. The debate reflects different approaches to unresolved omission.",
      },
    ],
    objectives: [
      "Explain evaluating suspended citations.",
      "Explain definition of mursal.",
      "Explain cautious position.",
    ],
    coreTerms: ["muallaq", "mursal", "Tabi'i", "ittisal"],
    misconception:
      "A mursal report does not merely omit a known Companion; the unnamed intermediary is unresolved, which explains disagreement over its use.",
    comparison: {
      title: "Muallaq and mursal",
      columns: ["Category", "Omission", "Research task"],
      rows: [
        ["Muallaq", "From the compiler's end.", "Recover the compiler's omitted route."],
        [
          "Mursal",
          "A Tabi'i attributes directly to the Prophet.",
          "Identify or corroborate the intermediary.",
        ],
        ["Connected", "No omitted link is established.", "Continue all other authenticity tests."],
      ],
    },
    workedCase: {
      title: "A reliable Tabi'i narrates directly",
      prompt:
        "A respected Successor says, 'The Messenger said,' without naming a Companion. Does his reliability prove continuity?",
      analysis:
        "No. Reliability supports confidence in him but does not identify the missing link. Scholars then apply differing conditions or seek corroboration.",
      principle: "Personal reliability cannot identify an omitted transmitter.",
    },
    keywords: [
      "evaluating",
      "suspended",
      "citations",
      "definition",
      "mursal",
      "cautious",
      "position",
      "conditional",
    ],
    cards: [
      {
        id: "had-09-card-1",
        front: "What should you remember about “Evaluating suspended citations”?",
        back: "A muallaq citation needs its full route before it can be graded independently. The wording used by a compiler, parallel chains, and connected versions elsewhere help determine its strength.",
        source: "HAD transcript · Unit 09",
        tags: ["evaluating", "suspended", "citations"],
      },
      {
        id: "had-09-card-2",
        front: "What should you remember about “Definition of mursal”?",
        back: "A mursal report occurs when a Tabi'i says that the Messenger of Allah ﷺ said or did something without naming the Companion or another intermediary. The missing person may be trustworthy, but the chain itself does not identify them.",
        source: "HAD transcript · Unit 09",
        tags: ["definition", "of", "mursal"],
      },
      {
        id: "had-09-card-3",
        front: "What should you remember about “The cautious position”?",
        back: "Many hadith critics classify mursal reports as weak because the omitted narrator is unknown and may not be a Companion. Without identification, the normal examination of reliability and continuity cannot be completed.",
        source: "HAD transcript · Unit 09",
        tags: ["the", "cautious", "position"],
      },
      {
        id: "had-09-card-4",
        front: "What should you remember about “Conditional acceptance”?",
        back: "Other leading jurists accept a reliable Successor's mursal report under conditions, especially when that Successor is known to narrate from trustworthy sources or when other evidence supports the report. The debate reflects different approaches to unresolved omission.",
        source: "HAD transcript · Unit 09",
        tags: ["conditional", "acceptance"],
      },
    ],
    quiz: [
      {
        id: "had-09-q1",
        question:
          "Which Module 9 concept is best described here: A muallaq citation needs its full route before it can be graded independently.",
        options: [
          "Definition of mursal",
          "The cautious position",
          "Conditional acceptance",
          "Evaluating suspended citations",
        ],
        correct: 3,
        explanation:
          "This describes “Evaluating suspended citations.” A muallaq citation needs its full route before it can be graded independently. The wording used by a compiler, parallel chains, and connected versions elsewhere help determine its strength.",
      },
      {
        id: "had-09-q2",
        question:
          "Which Module 9 concept is best described here: A mursal report occurs when a Tabi'i says that the Messenger of Allah ﷺ said or did something without naming the Companion or another intermediary.",
        options: [
          "The cautious position",
          "Conditional acceptance",
          "Evaluating suspended citations",
          "Definition of mursal",
        ],
        correct: 3,
        explanation:
          "This describes “Definition of mursal.” A mursal report occurs when a Tabi'i says that the Messenger of Allah ﷺ said or did something without naming the Companion or another intermediary. The missing person may be trustworthy, but the chain itself does not identify them.",
      },
      {
        id: "had-09-q3",
        question:
          "Which Module 9 concept is best described here: Many hadith critics classify mursal reports as weak because the omitted narrator is unknown and may not be a Companion.",
        options: [
          "Conditional acceptance",
          "Evaluating suspended citations",
          "Definition of mursal",
          "The cautious position",
        ],
        correct: 3,
        explanation:
          "This describes “The cautious position.” Many hadith critics classify mursal reports as weak because the omitted narrator is unknown and may not be a Companion. Without identification, the normal examination of reliability and continuity cannot be completed.",
      },
      {
        id: "had-09-q4",
        question:
          "Which Module 9 concept is best described here: Other leading jurists accept a reliable Successor's mursal report under conditions, especially when that Successor is known to narrate from trustworthy sources or when other evidence supports the report.",
        options: [
          "Evaluating suspended citations",
          "Definition of mursal",
          "The cautious position",
          "Conditional acceptance",
        ],
        correct: 3,
        explanation:
          "This describes “Conditional acceptance.” Other leading jurists accept a reliable Successor's mursal report under conditions, especially when that Successor is known to narrate from trustworthy sources or when other evidence supports the report. The debate reflects different approaches to unresolved omission.",
      },
    ],
    keyTakeaway:
      "A mursal report contains an unknown omission near the Prophetic end of the chain, so scholars differ over the conditions for using it.",
    sourceTranscript: "../../../../HAD/U09.md",
  },
  {
    id: 10,
    lessonId: 10,
    title: "Broken Chains and Tadlis",
    slug: "lecture-10",
    url: "",
    summary:
      "This lecture completes the debate over mursal reports, notes exceptional cases, and distinguishes several other interrupted chains. It then introduces tadlis, the concealment of a defect through ambiguous transmission or selective omission.",
    learningSections: [
      {
        title: "The preferred ruling on mursal",
        body: "The lecture favors rejecting an unsupported mursal report because certainty should not be built on an unidentified link. Corroboration can strengthen it, and unusual cases involving a later convert who directly witnessed the Prophet ﷺ require separate treatment.",
      },
      {
        title: "Munqati and mu'dal",
        body: "A munqati report has a break somewhere in its chain, while a mu'dal report omits two or more consecutive narrators. Mapping teachers, students, dates, and known routes reveals where the chain cannot be continuous.",
      },
      {
        title: "Tadlis al-isnad",
        body: "A narrator may report from a teacher whom he met but use ambiguous wording for a report he did not hear directly from that teacher. The wording suggests possible contact without explicitly claiming direct hearing.",
      },
      {
        title: "Tadlis al-taswiyah",
        body: "In a more serious form, a weak narrator between two trustworthy narrators is omitted so the chain appears stronger. Detecting it requires comparing routes and knowing the actual teacher-student relationships.",
      },
    ],
    objectives: [
      "Explain preferred ruling on mursal.",
      "Explain munqati and mu'dal.",
      "Explain tadlis al-isnad.",
    ],
    coreTerms: ["munqati", "mu'dal", "tadlis al-isnad", "tadlis al-taswiyah"],
    misconception:
      "Interruption and tadlis are not interchangeable: interruption describes a missing link, while tadlis involves concealment in presentation.",
    comparison: {
      title: "Interruption and concealment",
      columns: ["Category", "Feature", "Diagnostic clue"],
      rows: [
        ["Munqati", "A break somewhere in the chain.", "Dates or routes disprove contact."],
        ["Mu'dal", "Two consecutive narrators are omitted.", "A larger generational gap."],
        [
          "Tadlis al-isnad",
          "Ambiguous wording conceals non-hearing.",
          "A known mudallis uses a non-explicit formula.",
        ],
        ["Tadlis al-taswiyah", "A weak link is selectively omitted.", "Parallel routes reveal it."],
      ],
    },
    workedCase: {
      title: "A known mudallis says 'from'",
      prompt:
        "A narrator known for tadlis met the named teacher but reports with ambiguous wording. What must be established?",
      analysis:
        "Meeting makes direct hearing possible, not proven for this report. Seek explicit hearing or a route that establishes reception.",
      principle: "Distinguish possible contact from proof of hearing.",
    },
    keywords: ["preferred", "ruling", "mursal", "munqati", "mudal", "tadlis", "isnad", "taswiyah"],
    cards: [
      {
        id: "had-10-card-1",
        front: "What should you remember about “The preferred ruling on mursal”?",
        back: "The lecture favors rejecting an unsupported mursal report because certainty should not be built on an unidentified link. Corroboration can strengthen it, and unusual cases involving a later convert who directly witnessed the Prophet ﷺ require separate treatment.",
        source: "HAD transcript · Unit 10",
        tags: ["the", "preferred", "ruling", "on"],
      },
      {
        id: "had-10-card-2",
        front: "What should you remember about “Munqati and mu'dal”?",
        back: "A munqati report has a break somewhere in its chain, while a mu'dal report omits two or more consecutive narrators. Mapping teachers, students, dates, and known routes reveals where the chain cannot be continuous.",
        source: "HAD transcript · Unit 10",
        tags: ["munqati", "and", "mudal"],
      },
      {
        id: "had-10-card-3",
        front: "What should you remember about “Tadlis al-isnad”?",
        back: "A narrator may report from a teacher whom he met but use ambiguous wording for a report he did not hear directly from that teacher. The wording suggests possible contact without explicitly claiming direct hearing.",
        source: "HAD transcript · Unit 10",
        tags: ["tadlis", "al", "isnad"],
      },
      {
        id: "had-10-card-4",
        front: "What should you remember about “Tadlis al-taswiyah”?",
        back: "In a more serious form, a weak narrator between two trustworthy narrators is omitted so the chain appears stronger. Detecting it requires comparing routes and knowing the actual teacher-student relationships.",
        source: "HAD transcript · Unit 10",
        tags: ["tadlis", "al", "taswiyah"],
      },
    ],
    quiz: [
      {
        id: "had-10-q1",
        question:
          "Which Module 10 concept is best described here: The lecture favors rejecting an unsupported mursal report because certainty should not be built on an unidentified link.",
        options: [
          "Tadlis al-isnad",
          "Tadlis al-taswiyah",
          "The preferred ruling on mursal",
          "Munqati and mu'dal",
        ],
        correct: 2,
        explanation:
          "This describes “The preferred ruling on mursal.” The lecture favors rejecting an unsupported mursal report because certainty should not be built on an unidentified link. Corroboration can strengthen it, and unusual cases involving a later convert who directly witnessed the Prophet ﷺ require separate treatment.",
      },
      {
        id: "had-10-q2",
        question:
          "Which Module 10 concept is best described here: A munqati report has a break somewhere in its chain, while a mu'dal report omits two or more consecutive narrators.",
        options: [
          "Tadlis al-taswiyah",
          "The preferred ruling on mursal",
          "Munqati and mu'dal",
          "Tadlis al-isnad",
        ],
        correct: 2,
        explanation:
          "This describes “Munqati and mu'dal.” A munqati report has a break somewhere in its chain, while a mu'dal report omits two or more consecutive narrators. Mapping teachers, students, dates, and known routes reveals where the chain cannot be continuous.",
      },
      {
        id: "had-10-q3",
        question:
          "Which Module 10 concept is best described here: A narrator may report from a teacher whom he met but use ambiguous wording for a report he did not hear directly from that teacher.",
        options: [
          "The preferred ruling on mursal",
          "Munqati and mu'dal",
          "Tadlis al-isnad",
          "Tadlis al-taswiyah",
        ],
        correct: 2,
        explanation:
          "This describes “Tadlis al-isnad.” A narrator may report from a teacher whom he met but use ambiguous wording for a report he did not hear directly from that teacher. The wording suggests possible contact without explicitly claiming direct hearing.",
      },
      {
        id: "had-10-q4",
        question:
          "Which Module 10 concept is best described here: In a more serious form, a weak narrator between two trustworthy narrators is omitted so the chain appears stronger.",
        options: [
          "Munqati and mu'dal",
          "Tadlis al-isnad",
          "Tadlis al-taswiyah",
          "The preferred ruling on mursal",
        ],
        correct: 2,
        explanation:
          "This describes “Tadlis al-taswiyah.” In a more serious form, a weak narrator between two trustworthy narrators is omitted so the chain appears stronger. Detecting it requires comparing routes and knowing the actual teacher-student relationships.",
      },
    ],
    keyTakeaway:
      "Different forms of interruption are classified by where and how narrators are omitted, while tadlis adds an element of concealment.",
    sourceTranscript: "../../../../HAD/U10.md",
  },
  {
    id: 11,
    lessonId: 11,
    title: "Hidden Transmission and Fabricated Reports",
    slug: "lecture-11",
    url: "",
    summary:
      "This lecture continues the study of tadlis, introduces hidden irsal, and then turns to fabricated hadith. It explains how critics identify invented reports through confession, impossible history, unreliable transmitters, corrupt wording, and contradiction of established revelation.",
    learningSections: [
      {
        title: "Recognizing a mudallis",
        body: "A narrator's own admission, the repeated findings of critics, and specialist books can establish that the narrator practiced tadlis. Reports using ambiguous wording then require proof of direct hearing.",
      },
      {
        title: "Hidden irsal",
        body: "Irsal khafi occurs when a narrator reports from a contemporary or someone they met without having heard that particular report. Because a meeting is possible, the break is subtler than an obvious chronological gap.",
      },
      {
        title: "What mawdu means",
        body: "A mawdu report is fabricated and falsely attributed to the Prophet ﷺ. It is not merely weak; it is invented material and may not be narrated as Prophetic teaching without clearly exposing its status.",
      },
      {
        title: "Signs of fabrication",
        body: "Evidence includes a fabricator's confession, impossible dates or meetings, known dishonesty, absurd or grammatically corrupt wording, disproportionate rewards, and contradiction of decisive Qur'anic or established Prophetic teaching.",
      },
    ],
    objectives: [
      "Explain recognizing a mudallis.",
      "Explain hidden irsal.",
      "Explain what mawdu means.",
    ],
    coreTerms: ["mudallis", "irsal khafi", "mawdu", "wad'"],
    misconception:
      "A mawdu report is fabricated, not merely very weak; it must not be circulated as Prophetic teaching without exposing its status.",
    comparison: {
      title: "Hidden breaks and fabrication",
      columns: ["Category", "Problem", "Response"],
      rows: [
        [
          "Irsal khafi",
          "Subtle non-hearing despite possible contact.",
          "Investigate the specific transmission.",
        ],
        ["Da'if", "An acceptance condition fails.", "Identify cause and degree."],
        ["Mawdu", "Invented and falsely attributed.", "Reject and warn when mentioning it."],
      ],
    },
    workedCase: {
      title: "A viral report with an impossible date",
      prompt:
        "A narrator claims to hear from a scholar who died before he was born, but the wording is widely shared. How should it be treated?",
      analysis:
        "The chronology disproves the claimed route. Search for another legitimate source, but popularity and benefit cannot repair fabricated attribution.",
      principle: "A useful message never licenses false attribution to the Prophet.",
    },
    keywords: ["recognizing", "mudallis", "hidden", "irsal", "what", "mawdu", "means", "signs"],
    cards: [
      {
        id: "had-11-card-1",
        front: "What should you remember about “Recognizing a mudallis”?",
        back: "A narrator's own admission, the repeated findings of critics, and specialist books can establish that the narrator practiced tadlis. Reports using ambiguous wording then require proof of direct hearing.",
        source: "HAD transcript · Unit 11",
        tags: ["recognizing", "a", "mudallis"],
      },
      {
        id: "had-11-card-2",
        front: "What should you remember about “Hidden irsal”?",
        back: "Irsal khafi occurs when a narrator reports from a contemporary or someone they met without having heard that particular report. Because a meeting is possible, the break is subtler than an obvious chronological gap.",
        source: "HAD transcript · Unit 11",
        tags: ["hidden", "irsal"],
      },
      {
        id: "had-11-card-3",
        front: "What should you remember about “What mawdu means”?",
        back: "A mawdu report is fabricated and falsely attributed to the Prophet ﷺ. It is not merely weak; it is invented material and may not be narrated as Prophetic teaching without clearly exposing its status.",
        source: "HAD transcript · Unit 11",
        tags: ["what", "mawdu", "means"],
      },
      {
        id: "had-11-card-4",
        front: "What should you remember about “Signs of fabrication”?",
        back: "Evidence includes a fabricator's confession, impossible dates or meetings, known dishonesty, absurd or grammatically corrupt wording, disproportionate rewards, and contradiction of decisive Qur'anic or established Prophetic teaching.",
        source: "HAD transcript · Unit 11",
        tags: ["signs", "of", "fabrication"],
      },
    ],
    quiz: [
      {
        id: "had-11-q1",
        question:
          "Which Module 11 concept is best described here: A narrator's own admission, the repeated findings of critics, and specialist books can establish that the narrator practiced tadlis.",
        options: [
          "Signs of fabrication",
          "Recognizing a mudallis",
          "Hidden irsal",
          "What mawdu means",
        ],
        correct: 1,
        explanation:
          "This describes “Recognizing a mudallis.” A narrator's own admission, the repeated findings of critics, and specialist books can establish that the narrator practiced tadlis. Reports using ambiguous wording then require proof of direct hearing.",
      },
      {
        id: "had-11-q2",
        question:
          "Which Module 11 concept is best described here: Irsal khafi occurs when a narrator reports from a contemporary or someone they met without having heard that particular report.",
        options: [
          "Recognizing a mudallis",
          "Hidden irsal",
          "What mawdu means",
          "Signs of fabrication",
        ],
        correct: 1,
        explanation:
          "This describes “Hidden irsal.” Irsal khafi occurs when a narrator reports from a contemporary or someone they met without having heard that particular report. Because a meeting is possible, the break is subtler than an obvious chronological gap.",
      },
      {
        id: "had-11-q3",
        question:
          "Which Module 11 concept is best described here: A mawdu report is fabricated and falsely attributed to the Prophet ﷺ.",
        options: [
          "Hidden irsal",
          "What mawdu means",
          "Signs of fabrication",
          "Recognizing a mudallis",
        ],
        correct: 1,
        explanation:
          "This describes “What mawdu means.” A mawdu report is fabricated and falsely attributed to the Prophet ﷺ. It is not merely weak; it is invented material and may not be narrated as Prophetic teaching without clearly exposing its status.",
      },
      {
        id: "had-11-q4",
        question:
          "Which Module 11 concept is best described here: Evidence includes a fabricator's confession, impossible dates or meetings, known dishonesty, absurd or grammatically corrupt wording, disproportionate rewards, and contradiction of decisive Qur'anic or established Prophetic teaching.",
        options: [
          "What mawdu means",
          "Signs of fabrication",
          "Recognizing a mudallis",
          "Hidden irsal",
        ],
        correct: 1,
        explanation:
          "This describes “Signs of fabrication.” Evidence includes a fabricator's confession, impossible dates or meetings, known dishonesty, absurd or grammatically corrupt wording, disproportionate rewards, and contradiction of decisive Qur'anic or established Prophetic teaching.",
      },
    ],
    keyTakeaway:
      "Fabrication is detected through combined analysis of the chain, narrator history, and the content of the report.",
    sourceTranscript: "../../../../HAD/U11.md",
  },
  {
    id: 12,
    lessonId: 12,
    title: "Why Hadith Were Fabricated",
    slug: "lecture-12",
    url: "",
    summary:
      "This lecture examines the motives that led people to invent reports, including politics, sectarian rivalry, concealed hostility to Islam, storytelling, commercial gain, and misguided piety. Understanding motive helps explain both the content of fabrications and the critics' response.",
    learningSections: [
      {
        title: "Political and sectarian conflict",
        body: "After major political turmoil, partisans sometimes invented reports praising their leaders or condemning opponents. Sectarian competition likewise produced material designed to give a faction Prophetic authority.",
      },
      {
        title: "Enemies working from within",
        body: "Some people outwardly entered Islam while attempting to corrupt it by fabricating teachings that reversed lawful and unlawful matters. The lecture presents such activity as deliberate sabotage rather than sincere error.",
      },
      {
        title: "Storytellers and worldly motives",
        body: "Popular preachers could attract crowds through dramatic stories, while others invented reports to please rulers, defend a trade, or promote a product or locality. A compelling story or useful outcome never justifies false attribution.",
      },
      {
        title: "Misguided asceticism",
        body: "Some fabricators invented rewards and punishments to encourage worship, believing that lying for religion was acceptable. The lecture rejects this completely: sincere intention cannot turn a lie about the Messenger ﷺ into service of Islam.",
      },
    ],
    objectives: [
      "Explain political and sectarian conflict.",
      "Explain enemies working from within.",
      "Explain storytellers and worldly motives.",
    ],
    coreTerms: ["mawdu", "wadda", "zandaqah", "qassas"],
    misconception:
      "Good intentions do not excuse inventing hadith; fabricated encouragement is still lying about the Messenger.",
    comparison: {
      title: "Motives for fabrication",
      columns: ["Motive", "Typical content", "Lesson"],
      rows: [
        [
          "Partisanship",
          "Praise for allies and blame of rivals.",
          "Factional usefulness is not evidence.",
        ],
        [
          "Worldly gain",
          "Sensational, local, or marketable claims.",
          "Popularity is not authentication.",
        ],
        [
          "Hostility",
          "Material intended to corrupt Islam.",
          "Study content and transmitter history.",
        ],
        [
          "Misguided piety",
          "Invented rewards and warnings.",
          "Religious aims never permit fabrication.",
        ],
      ],
    },
    workedCase: {
      title: "Inventing a reward",
      prompt:
        "A preacher invents an enormous reward for a lawful voluntary prayer to encourage worship. Why is this unacceptable?",
      analysis:
        "He has attributed to the Prophet a promise the Prophet did not make. The act's lawfulness and the preacher's intention do not transform false testimony into guidance.",
      principle: "Religious encouragement must use truthful, properly attributed evidence.",
    },
    keywords: [
      "political",
      "sectarian",
      "conflict",
      "enemies",
      "working",
      "from",
      "within",
      "storytellers",
    ],
    cards: [
      {
        id: "had-12-card-1",
        front: "What should you remember about “Political and sectarian conflict”?",
        back: "After major political turmoil, partisans sometimes invented reports praising their leaders or condemning opponents. Sectarian competition likewise produced material designed to give a faction Prophetic authority.",
        source: "HAD transcript · Unit 12",
        tags: ["political", "and", "sectarian", "conflict"],
      },
      {
        id: "had-12-card-2",
        front: "What should you remember about “Enemies working from within”?",
        back: "Some people outwardly entered Islam while attempting to corrupt it by fabricating teachings that reversed lawful and unlawful matters. The lecture presents such activity as deliberate sabotage rather than sincere error.",
        source: "HAD transcript · Unit 12",
        tags: ["enemies", "working", "from", "within"],
      },
      {
        id: "had-12-card-3",
        front: "What should you remember about “Storytellers and worldly motives”?",
        back: "Popular preachers could attract crowds through dramatic stories, while others invented reports to please rulers, defend a trade, or promote a product or locality. A compelling story or useful outcome never justifies false attribution.",
        source: "HAD transcript · Unit 12",
        tags: ["storytellers", "and", "worldly", "motives"],
      },
      {
        id: "had-12-card-4",
        front: "What should you remember about “Misguided asceticism”?",
        back: "Some fabricators invented rewards and punishments to encourage worship, believing that lying for religion was acceptable. The lecture rejects this completely: sincere intention cannot turn a lie about the Messenger ﷺ into service of Islam.",
        source: "HAD transcript · Unit 12",
        tags: ["misguided", "asceticism"],
      },
    ],
    quiz: [
      {
        id: "had-12-q1",
        question:
          "Which Module 12 concept is best described here: After major political turmoil, partisans sometimes invented reports praising their leaders or condemning opponents.",
        options: [
          "Political and sectarian conflict",
          "Enemies working from within",
          "Storytellers and worldly motives",
          "Misguided asceticism",
        ],
        correct: 0,
        explanation:
          "This describes “Political and sectarian conflict.” After major political turmoil, partisans sometimes invented reports praising their leaders or condemning opponents. Sectarian competition likewise produced material designed to give a faction Prophetic authority.",
      },
      {
        id: "had-12-q2",
        question:
          "Which Module 12 concept is best described here: Some people outwardly entered Islam while attempting to corrupt it by fabricating teachings that reversed lawful and unlawful matters.",
        options: [
          "Enemies working from within",
          "Storytellers and worldly motives",
          "Misguided asceticism",
          "Political and sectarian conflict",
        ],
        correct: 0,
        explanation:
          "This describes “Enemies working from within.” Some people outwardly entered Islam while attempting to corrupt it by fabricating teachings that reversed lawful and unlawful matters. The lecture presents such activity as deliberate sabotage rather than sincere error.",
      },
      {
        id: "had-12-q3",
        question:
          "Which Module 12 concept is best described here: Popular preachers could attract crowds through dramatic stories, while others invented reports to please rulers, defend a trade, or promote a product or locality.",
        options: [
          "Storytellers and worldly motives",
          "Misguided asceticism",
          "Political and sectarian conflict",
          "Enemies working from within",
        ],
        correct: 0,
        explanation:
          "This describes “Storytellers and worldly motives.” Popular preachers could attract crowds through dramatic stories, while others invented reports to please rulers, defend a trade, or promote a product or locality. A compelling story or useful outcome never justifies false attribution.",
      },
      {
        id: "had-12-q4",
        question:
          "Which Module 12 concept is best described here: Some fabricators invented rewards and punishments to encourage worship, believing that lying for religion was acceptable.",
        options: [
          "Misguided asceticism",
          "Political and sectarian conflict",
          "Enemies working from within",
          "Storytellers and worldly motives",
        ],
        correct: 0,
        explanation:
          "This describes “Misguided asceticism.” Some fabricators invented rewards and punishments to encourage worship, believing that lying for religion was acceptable. The lecture rejects this completely: sincere intention cannot turn a lie about the Messenger ﷺ into service of Islam.",
      },
    ],
    keyTakeaway:
      "Fabricated hadith arose from many motives, including causes that appeared religious but still involved lying about the Prophet ﷺ.",
    sourceTranscript: "../../../../HAD/U12.md",
  },
  {
    id: 13,
    lessonId: 13,
    title: "Factional Fabrication and Critical Safeguards",
    slug: "lecture-13",
    url: "",
    summary:
      "This lecture completes the causes of fabrication by discussing nationalism, regional rivalry, and factional bias. It then considers fabricated material in religious literature and explains how weak narrators may be used only as supporting evidence rather than independent proof.",
    learningSections: [
      {
        title: "Regional and factional rivalry",
        body: "Authentic revelation may praise or warn about particular places, but partisans also invented reports to glorify their town, ethnicity, language, school, or group and to attack rivals. The existence of genuine virtues makes careful verification essential.",
      },
      {
        title: "Fabrications in popular literature",
        body: "Tafsir, sermons, histories, and devotional works may preserve Isra'iliyyat or fabricated reports without clearly grading them. A report's presence in a respected book is not by itself proof that it is authentic.",
      },
      {
        title: "The critics' response",
        body: "Hadith scholars compiled works identifying fabricators, forged reports, and unreliable transmitters. Their comparisons prevent invented material from remaining hidden behind pious language or wide circulation.",
      },
      {
        title: "Mutabaat and supporting evidence",
        body: "A narrator with limited weakness may sometimes appear in a supporting route. Such a report is not used independently; it follows and reinforces stronger evidence. The distinction between a principal proof and corroboration must remain explicit.",
      },
    ],
    objectives: [
      "Explain regional and factional rivalry.",
      "Explain fabrications in popular literature.",
      "Explain critics' response.",
    ],
    coreTerms: ["mutaba'at", "shawahid", "Isra'iliyyat", "takhrij"],
    misconception:
      "Presence in tafsir, sermons, history, or a respected devotional book is not an authenticity grade.",
    comparison: {
      title: "Proof and corroboration",
      columns: ["Use", "What it does", "What it cannot do"],
      rows: [
        [
          "Principal evidence",
          "Establishes the claim independently.",
          "Rely on an unrepairable defect.",
        ],
        ["Mutaba'ah", "Corroborates an existing route.", "Erase its own weakness."],
        [
          "Popular citation",
          "Points toward a claimed source.",
          "Replace source tracing and grading.",
        ],
      ],
    },
    workedCase: {
      title: "A weak narrator used in support",
      prompt:
        "A critic cites a mildly weak narrator after a sound route. Must the critic regard him as independently reliable?",
      analysis:
        "No. The route may serve only as mutaba'ah. The principal route carries the proof; the secondary route has a limited corroborating role.",
      principle: "Distinguish establishing routes from routes used only in support.",
    },
    keywords: [
      "regional",
      "factional",
      "rivalry",
      "fabrications",
      "popular",
      "literature",
      "critics",
      "response",
    ],
    cards: [
      {
        id: "had-13-card-1",
        front: "What should you remember about “Regional and factional rivalry”?",
        back: "Authentic revelation may praise or warn about particular places, but partisans also invented reports to glorify their town, ethnicity, language, school, or group and to attack rivals. The existence of genuine virtues makes careful verification essential.",
        source: "HAD transcript · Unit 13",
        tags: ["regional", "and", "factional", "rivalry"],
      },
      {
        id: "had-13-card-2",
        front: "What should you remember about “Fabrications in popular literature”?",
        back: "Tafsir, sermons, histories, and devotional works may preserve Isra'iliyyat or fabricated reports without clearly grading them. A report's presence in a respected book is not by itself proof that it is authentic.",
        source: "HAD transcript · Unit 13",
        tags: ["fabrications", "in", "popular", "literature"],
      },
      {
        id: "had-13-card-3",
        front: "What should you remember about “The critics' response”?",
        back: "Hadith scholars compiled works identifying fabricators, forged reports, and unreliable transmitters. Their comparisons prevent invented material from remaining hidden behind pious language or wide circulation.",
        source: "HAD transcript · Unit 13",
        tags: ["the", "critics", "response"],
      },
      {
        id: "had-13-card-4",
        front: "What should you remember about “Mutabaat and supporting evidence”?",
        back: "A narrator with limited weakness may sometimes appear in a supporting route. Such a report is not used independently; it follows and reinforces stronger evidence. The distinction between a principal proof and corroboration must remain explicit.",
        source: "HAD transcript · Unit 13",
        tags: ["mutabaat", "and", "supporting", "evidence"],
      },
    ],
    quiz: [
      {
        id: "had-13-q1",
        question:
          "Which Module 13 concept is best described here: Authentic revelation may praise or warn about particular places, but partisans also invented reports to glorify their town, ethnicity, language, school, or group and to attack rivals.",
        options: [
          "Fabrications in popular literature",
          "The critics' response",
          "Mutabaat and supporting evidence",
          "Regional and factional rivalry",
        ],
        correct: 3,
        explanation:
          "This describes “Regional and factional rivalry.” Authentic revelation may praise or warn about particular places, but partisans also invented reports to glorify their town, ethnicity, language, school, or group and to attack rivals. The existence of genuine virtues makes careful verification essential.",
      },
      {
        id: "had-13-q2",
        question:
          "Which Module 13 concept is best described here: Tafsir, sermons, histories, and devotional works may preserve Isra'iliyyat or fabricated reports without clearly grading them.",
        options: [
          "The critics' response",
          "Mutabaat and supporting evidence",
          "Regional and factional rivalry",
          "Fabrications in popular literature",
        ],
        correct: 3,
        explanation:
          "This describes “Fabrications in popular literature.” Tafsir, sermons, histories, and devotional works may preserve Isra'iliyyat or fabricated reports without clearly grading them. A report's presence in a respected book is not by itself proof that it is authentic.",
      },
      {
        id: "had-13-q3",
        question:
          "Which Module 13 concept is best described here: Hadith scholars compiled works identifying fabricators, forged reports, and unreliable transmitters.",
        options: [
          "Mutabaat and supporting evidence",
          "Regional and factional rivalry",
          "Fabrications in popular literature",
          "The critics' response",
        ],
        correct: 3,
        explanation:
          "This describes “The critics' response.” Hadith scholars compiled works identifying fabricators, forged reports, and unreliable transmitters. Their comparisons prevent invented material from remaining hidden behind pious language or wide circulation.",
      },
      {
        id: "had-13-q4",
        question:
          "Which Module 13 concept is best described here: A narrator with limited weakness may sometimes appear in a supporting route.",
        options: [
          "Regional and factional rivalry",
          "Fabrications in popular literature",
          "The critics' response",
          "Mutabaat and supporting evidence",
        ],
        correct: 3,
        explanation:
          "This describes “Mutabaat and supporting evidence.” A narrator with limited weakness may sometimes appear in a supporting route. Such a report is not used independently; it follows and reinforces stronger evidence. The distinction between a principal proof and corroboration must remain explicit.",
      },
    ],
    keyTakeaway:
      "Bias can manufacture false virtue and blame, so readers must trace reports and distinguish independent evidence from mere corroboration.",
    sourceTranscript: "../../../../HAD/U13.md",
  },
  {
    id: 14,
    lessonId: 14,
    title: "Reconciling Apparently Conflicting Hadith",
    slug: "lecture-14",
    url: "",
    summary:
      "This lecture explains how scholars address hadith that appear contradictory. It prioritizes reconciliation, then considers abrogation, preference, and suspension of judgment, showing that apparent conflict must be investigated before any authentic evidence is discarded.",
    learningSections: [
      {
        title: "Apparent, not real, contradiction",
        body: "Two reports may address different circumstances, people, times, or meanings even when their wording initially appears opposed. Scholars such as al-Shafi'i and al-Tahawi wrote specifically to resolve such cases.",
      },
      {
        title: "Reconciliation first",
        body: "Al-jam' combines the reports by assigning each its proper scope. This method preserves all authentic evidence and is preferred whenever language and context allow a coherent reading.",
      },
      {
        title: "Abrogation and chronology",
        body: "If reconciliation is impossible and reliable evidence establishes which ruling came later, the later text may abrogate the earlier one. Mere assumption about chronology cannot establish naskh.",
      },
      {
        title: "Preference and suspension",
        body: "When neither reconciliation nor abrogation can be proved, critics may prefer the stronger report through recognized criteria. If the evidence remains balanced, they suspend judgment rather than forcing a conclusion.",
      },
    ],
    objectives: [
      "Explain apparent, not real, contradiction.",
      "Explain reconciliation first.",
      "Explain abrogation and chronology.",
    ],
    coreTerms: ["mukhtalif al-hadith", "al-jam'", "naskh", "tarjih", "tawaqquf"],
    misconception:
      "Apparent conflict does not justify choosing a preferred answer first and declaring the other authentic report abrogated.",
    comparison: {
      title: "Resolving apparent conflict",
      columns: ["Method", "When used", "Requirement"],
      rows: [
        [
          "Al-jam'",
          "Both reports can apply in distinct scopes.",
          "A defensible contextual distinction.",
        ],
        ["Naskh", "Reconciliation fails and chronology is known.", "Proof of sequence."],
        [
          "Tarjih",
          "Neither reconciliation nor naskh resolves it.",
          "Recognized strength indicators.",
        ],
        ["Tawaqquf", "Evidence remains balanced.", "Restraint pending more evidence."],
      ],
    },
    workedCase: {
      title: "Two instructions, different circumstances",
      prompt:
        "One authentic report permits an action and another forbids it. What comes before claiming abrogation?",
      analysis:
        "Ask whether they address different people, states, places, purposes, or meanings. Only after reconciliation fails should reliable chronology and then preference criteria be considered.",
      principle: "Preserve authentic evidence through sound reconciliation first.",
    },
    keywords: [
      "apparent",
      "real",
      "contradiction",
      "reconciliation",
      "first",
      "abrogation",
      "chronology",
      "preference",
    ],
    cards: [
      {
        id: "had-14-card-1",
        front: "What should you remember about “Apparent, not real, contradiction”?",
        back: "Two reports may address different circumstances, people, times, or meanings even when their wording initially appears opposed. Scholars such as al-Shafi'i and al-Tahawi wrote specifically to resolve such cases.",
        source: "HAD transcript · Unit 14",
        tags: ["apparent", "not", "real", "contradiction"],
      },
      {
        id: "had-14-card-2",
        front: "What should you remember about “Reconciliation first”?",
        back: "Al-jam' combines the reports by assigning each its proper scope. This method preserves all authentic evidence and is preferred whenever language and context allow a coherent reading.",
        source: "HAD transcript · Unit 14",
        tags: ["reconciliation", "first"],
      },
      {
        id: "had-14-card-3",
        front: "What should you remember about “Abrogation and chronology”?",
        back: "If reconciliation is impossible and reliable evidence establishes which ruling came later, the later text may abrogate the earlier one. Mere assumption about chronology cannot establish naskh.",
        source: "HAD transcript · Unit 14",
        tags: ["abrogation", "and", "chronology"],
      },
      {
        id: "had-14-card-4",
        front: "What should you remember about “Preference and suspension”?",
        back: "When neither reconciliation nor abrogation can be proved, critics may prefer the stronger report through recognized criteria. If the evidence remains balanced, they suspend judgment rather than forcing a conclusion.",
        source: "HAD transcript · Unit 14",
        tags: ["preference", "and", "suspension"],
      },
    ],
    quiz: [
      {
        id: "had-14-q1",
        question:
          "Which Module 14 concept is best described here: Two reports may address different circumstances, people, times, or meanings even when their wording initially appears opposed.",
        options: [
          "Abrogation and chronology",
          "Preference and suspension",
          "Apparent, not real, contradiction",
          "Reconciliation first",
        ],
        correct: 2,
        explanation:
          "This describes “Apparent, not real, contradiction.” Two reports may address different circumstances, people, times, or meanings even when their wording initially appears opposed. Scholars such as al-Shafi'i and al-Tahawi wrote specifically to resolve such cases.",
      },
      {
        id: "had-14-q2",
        question:
          "Which Module 14 concept is best described here: Al-jam' combines the reports by assigning each its proper scope.",
        options: [
          "Preference and suspension",
          "Apparent, not real, contradiction",
          "Reconciliation first",
          "Abrogation and chronology",
        ],
        correct: 2,
        explanation:
          "This describes “Reconciliation first.” Al-jam' combines the reports by assigning each its proper scope. This method preserves all authentic evidence and is preferred whenever language and context allow a coherent reading.",
      },
      {
        id: "had-14-q3",
        question:
          "Which Module 14 concept is best described here: If reconciliation is impossible and reliable evidence establishes which ruling came later, the later text may abrogate the earlier one.",
        options: [
          "Apparent, not real, contradiction",
          "Reconciliation first",
          "Abrogation and chronology",
          "Preference and suspension",
        ],
        correct: 2,
        explanation:
          "This describes “Abrogation and chronology.” If reconciliation is impossible and reliable evidence establishes which ruling came later, the later text may abrogate the earlier one. Mere assumption about chronology cannot establish naskh.",
      },
      {
        id: "had-14-q4",
        question:
          "Which Module 14 concept is best described here: When neither reconciliation nor abrogation can be proved, critics may prefer the stronger report through recognized criteria.",
        options: [
          "Reconciliation first",
          "Abrogation and chronology",
          "Preference and suspension",
          "Apparent, not real, contradiction",
        ],
        correct: 2,
        explanation:
          "This describes “Preference and suspension.” When neither reconciliation nor abrogation can be proved, critics may prefer the stronger report through recognized criteria. If the evidence remains balanced, they suspend judgment rather than forcing a conclusion.",
      },
    ],
    keyTakeaway:
      "Authentic texts are reconciled wherever possible; abrogation or preference requires evidence rather than convenience.",
    sourceTranscript: "../../../../HAD/U14.md",
  },
  {
    id: 15,
    lessonId: 15,
    title: "The Practice of Hadith Criticism",
    slug: "lecture-15",
    url: "",
    summary:
      "This lecture traces hadith criticism back to the earliest generations and presents comparison as a central tool. Critics compare routes, narrators' statements, memory with written records, and reports with established revelation while avoiding unsupported rational rejection.",
    learningSections: [
      {
        title: "Early verification",
        body: "The Companions checked reports, requested witnesses, and compared what they heard. Later critics systematized these practices into narrator evaluation and textual comparison rather than inventing criticism in a much later age.",
      },
      {
        title: "Comparing narrators and routes",
        body: "When several students transmit from one teacher, their versions can expose an error, omission, or reversal. Agreement among reliable routes strengthens a report, while a lone contradiction may reveal where a mistake entered.",
      },
      {
        title: "Memory and written records",
        body: "A narrator's recitation can be compared with an earlier notebook or with what students preserved. Changes after loss of books, aging, or confusion are therefore detectable and can be dated.",
      },
      {
        title: "The limits of pure reason",
        body: "A report is not rejected simply because an individual finds it surprising. Sound reason, decisive revelation, language, and external evidence can expose a problem, but personal intuition cannot replace the critical method.",
      },
    ],
    objectives: [
      "Explain early verification.",
      "Explain comparing narrators and routes.",
      "Explain memory and written records.",
    ],
    coreTerms: ["naqd al-hadith", "jarh wa ta'dil", "muqaranah", "illah"],
    misconception:
      "Hadith criticism is neither blind acceptance nor rejection by intuition; it is comparative, historical, and evidence-based.",
    comparison: {
      title: "Sound criticism and reaction",
      columns: ["Approach", "Basis", "Use"],
      rows: [
        ["Route comparison", "Versions from students of one teacher.", "Locates errors."],
        [
          "Biographical comparison",
          "Dates, travel, and memory changes.",
          "Tests contact and reliable periods.",
        ],
        [
          "Textual comparison",
          "Language, revelation, context, and parallels.",
          "Finds contradiction or defects.",
        ],
        ["Personal reaction", "What feels surprising.", "Cannot grade a report alone."],
      ],
    },
    workedCase: {
      title: "Memory changed late in life",
      prompt:
        "A narrator was precise but became confused after losing his books. How can critics use his reports?",
      analysis:
        "Determine when the change occurred, which students heard before or after it, and compare written and oral versions. Reliability can be period-specific.",
      principle: "Narrator criticism can be time-sensitive and transmission-specific.",
    },
    keywords: [
      "early",
      "verification",
      "comparing",
      "narrators",
      "routes",
      "memory",
      "written",
      "records",
    ],
    cards: [
      {
        id: "had-15-card-1",
        front: "What should you remember about “Early verification”?",
        back: "The Companions checked reports, requested witnesses, and compared what they heard. Later critics systematized these practices into narrator evaluation and textual comparison rather than inventing criticism in a much later age.",
        source: "HAD transcript · Unit 15",
        tags: ["early", "verification"],
      },
      {
        id: "had-15-card-2",
        front: "What should you remember about “Comparing narrators and routes”?",
        back: "When several students transmit from one teacher, their versions can expose an error, omission, or reversal. Agreement among reliable routes strengthens a report, while a lone contradiction may reveal where a mistake entered.",
        source: "HAD transcript · Unit 15",
        tags: ["comparing", "narrators", "and", "routes"],
      },
      {
        id: "had-15-card-3",
        front: "What should you remember about “Memory and written records”?",
        back: "A narrator's recitation can be compared with an earlier notebook or with what students preserved. Changes after loss of books, aging, or confusion are therefore detectable and can be dated.",
        source: "HAD transcript · Unit 15",
        tags: ["memory", "and", "written", "records"],
      },
      {
        id: "had-15-card-4",
        front: "What should you remember about “The limits of pure reason”?",
        back: "A report is not rejected simply because an individual finds it surprising. Sound reason, decisive revelation, language, and external evidence can expose a problem, but personal intuition cannot replace the critical method.",
        source: "HAD transcript · Unit 15",
        tags: ["the", "limits", "of", "pure"],
      },
    ],
    quiz: [
      {
        id: "had-15-q1",
        question:
          "Which Module 15 concept is best described here: The Companions checked reports, requested witnesses, and compared what they heard.",
        options: [
          "The limits of pure reason",
          "Early verification",
          "Comparing narrators and routes",
          "Memory and written records",
        ],
        correct: 1,
        explanation:
          "This describes “Early verification.” The Companions checked reports, requested witnesses, and compared what they heard. Later critics systematized these practices into narrator evaluation and textual comparison rather than inventing criticism in a much later age.",
      },
      {
        id: "had-15-q2",
        question:
          "Which Module 15 concept is best described here: When several students transmit from one teacher, their versions can expose an error, omission, or reversal.",
        options: [
          "Early verification",
          "Comparing narrators and routes",
          "Memory and written records",
          "The limits of pure reason",
        ],
        correct: 1,
        explanation:
          "This describes “Comparing narrators and routes.” When several students transmit from one teacher, their versions can expose an error, omission, or reversal. Agreement among reliable routes strengthens a report, while a lone contradiction may reveal where a mistake entered.",
      },
      {
        id: "had-15-q3",
        question:
          "Which Module 15 concept is best described here: A narrator's recitation can be compared with an earlier notebook or with what students preserved.",
        options: [
          "Comparing narrators and routes",
          "Memory and written records",
          "The limits of pure reason",
          "Early verification",
        ],
        correct: 1,
        explanation:
          "This describes “Memory and written records.” A narrator's recitation can be compared with an earlier notebook or with what students preserved. Changes after loss of books, aging, or confusion are therefore detectable and can be dated.",
      },
      {
        id: "had-15-q4",
        question:
          "Which Module 15 concept is best described here: A report is not rejected simply because an individual finds it surprising.",
        options: [
          "Memory and written records",
          "The limits of pure reason",
          "Early verification",
          "Comparing narrators and routes",
        ],
        correct: 1,
        explanation:
          "This describes “The limits of pure reason.” A report is not rejected simply because an individual finds it surprising. Sound reason, decisive revelation, language, and external evidence can expose a problem, but personal intuition cannot replace the critical method.",
      },
    ],
    keyTakeaway:
      "Hadith criticism is evidence-based comparison, not personal approval or disapproval of a report.",
    sourceTranscript: "../../../../HAD/U15.md",
  },
  {
    id: 16,
    lessonId: 16,
    title: "Narrator Generations and Mutawatir Reports",
    slug: "lecture-16",
    url: "",
    summary:
      "This lecture explains how narrators are classified by generation and scholarly contact, applies the earlier critical method to sample chains, and introduces mutawatir transmission. Knowing dates and teacher-student relationships is essential to proving continuity.",
    learningSections: [
      {
        title: "The tabaqat of narrators",
        body: "Scholars group narrators into generations based on when they lived and which authorities they met. These tabaqat help researchers distinguish Companions, Successors, their students, and later collectors.",
      },
      {
        title: "Testing continuity",
        body: "Births, deaths, travel, residence, and documented study reveal whether direct transmission was possible. A chain that looks grammatically complete may still be historically broken.",
      },
      {
        title: "Applying the method",
        body: "The lecture analyzes sample reports by identifying each narrator, examining reliability, and comparing alternative routes and meanings. The exercise turns terminology into a practical research procedure.",
      },
      {
        title: "The meaning of mutawatir",
        body: "A mutawatir report is transmitted by so many independent narrators at every relevant level that agreement on a lie is inconceivable. It produces certain knowledge and is divided into verbal and meaning-based recurrence.",
      },
    ],
    objectives: [
      "Explain tabaqat of narrators.",
      "Explain testing continuity.",
      "Explain applying the method.",
    ],
    coreTerms: ["tabaqat", "continuity", "teacher-student contact", "mutawatir"],
    misconception:
      "Living in the same century does not prove a meeting, and many later routes do not establish mutawatir if they converge on one early source.",
    comparison: {
      title: "Chronology and recurrence",
      columns: ["Tool", "Establishes", "Still check"],
      rows: [
        ["Tabaqat", "Generation and likely contacts.", "Actual meeting."],
        ["Biographical dates", "Chronological possibility.", "Travel and transmission wording."],
        ["Mutawatir lafzi", "Numerous routes share wording.", "Independence at each level."],
        [
          "Mutawatir ma'nawi",
          "Numerous reports share meaning.",
          "True recurrence of that meaning.",
        ],
      ],
    },
    workedCase: {
      title: "Many routes converge on one source",
      prompt:
        "A report has fifty later chains, all through one early narrator. Is it mutawatir at every level?",
      analysis:
        "No. Later proliferation does not remove the solitary early point. The required independent plurality must exist throughout relevant levels.",
      principle: "Evaluate route distribution at every level, not the final count.",
    },
    keywords: [
      "tabaqat",
      "narrators",
      "testing",
      "continuity",
      "applying",
      "method",
      "meaning",
      "mutawatir",
    ],
    cards: [
      {
        id: "had-16-card-1",
        front: "What should you remember about “The tabaqat of narrators”?",
        back: "Scholars group narrators into generations based on when they lived and which authorities they met. These tabaqat help researchers distinguish Companions, Successors, their students, and later collectors.",
        source: "HAD transcript · Unit 16",
        tags: ["the", "tabaqat", "of", "narrators"],
      },
      {
        id: "had-16-card-2",
        front: "What should you remember about “Testing continuity”?",
        back: "Births, deaths, travel, residence, and documented study reveal whether direct transmission was possible. A chain that looks grammatically complete may still be historically broken.",
        source: "HAD transcript · Unit 16",
        tags: ["testing", "continuity"],
      },
      {
        id: "had-16-card-3",
        front: "What should you remember about “Applying the method”?",
        back: "The lecture analyzes sample reports by identifying each narrator, examining reliability, and comparing alternative routes and meanings. The exercise turns terminology into a practical research procedure.",
        source: "HAD transcript · Unit 16",
        tags: ["applying", "the", "method"],
      },
      {
        id: "had-16-card-4",
        front: "What should you remember about “The meaning of mutawatir”?",
        back: "A mutawatir report is transmitted by so many independent narrators at every relevant level that agreement on a lie is inconceivable. It produces certain knowledge and is divided into verbal and meaning-based recurrence.",
        source: "HAD transcript · Unit 16",
        tags: ["the", "meaning", "of", "mutawatir"],
      },
    ],
    quiz: [
      {
        id: "had-16-q1",
        question:
          "Which Module 16 concept is best described here: Scholars group narrators into generations based on when they lived and which authorities they met.",
        options: [
          "The tabaqat of narrators",
          "Testing continuity",
          "Applying the method",
          "The meaning of mutawatir",
        ],
        correct: 0,
        explanation:
          "This describes “The tabaqat of narrators.” Scholars group narrators into generations based on when they lived and which authorities they met. These tabaqat help researchers distinguish Companions, Successors, their students, and later collectors.",
      },
      {
        id: "had-16-q2",
        question:
          "Which Module 16 concept is best described here: Births, deaths, travel, residence, and documented study reveal whether direct transmission was possible.",
        options: [
          "Testing continuity",
          "Applying the method",
          "The meaning of mutawatir",
          "The tabaqat of narrators",
        ],
        correct: 0,
        explanation:
          "This describes “Testing continuity.” Births, deaths, travel, residence, and documented study reveal whether direct transmission was possible. A chain that looks grammatically complete may still be historically broken.",
      },
      {
        id: "had-16-q3",
        question:
          "Which Module 16 concept is best described here: The lecture analyzes sample reports by identifying each narrator, examining reliability, and comparing alternative routes and meanings.",
        options: [
          "Applying the method",
          "The meaning of mutawatir",
          "The tabaqat of narrators",
          "Testing continuity",
        ],
        correct: 0,
        explanation:
          "This describes “Applying the method.” The lecture analyzes sample reports by identifying each narrator, examining reliability, and comparing alternative routes and meanings. The exercise turns terminology into a practical research procedure.",
      },
      {
        id: "had-16-q4",
        question:
          "Which Module 16 concept is best described here: A mutawatir report is transmitted by so many independent narrators at every relevant level that agreement on a lie is inconceivable.",
        options: [
          "The meaning of mutawatir",
          "The tabaqat of narrators",
          "Testing continuity",
          "Applying the method",
        ],
        correct: 0,
        explanation:
          "This describes “The meaning of mutawatir.” A mutawatir report is transmitted by so many independent narrators at every relevant level that agreement on a lie is inconceivable. It produces certain knowledge and is divided into verbal and meaning-based recurrence.",
      },
    ],
    keyTakeaway:
      "Biographical chronology tests the chain, while mutawatir transmission produces certainty through numerous independent routes.",
    sourceTranscript: "../../../../HAD/U16.md",
  },
  {
    id: 17,
    lessonId: 17,
    title: "Mutawatir and Ahad as Religious Evidence",
    slug: "lecture-17",
    url: "",
    summary:
      "This lecture distinguishes verbal and meaning-based mutawatir reports, introduces ahad reports, and challenges the claim that authentic solitary reports cannot establish matters of belief. The central issue is whether authenticity, rather than route count alone, obligates acceptance.",
    learningSections: [
      {
        title: "Verbal and meaning-based recurrence",
        body: "Mutawatir lafzi preserves substantially identical wording across numerous routes and is relatively rare. Mutawatir ma'nawi occurs when many reports with different wording converge on one shared meaning.",
      },
      {
        title: "What ahad means",
        body: "Ahad includes reports that do not reach the numerical level of mutawatir. The category can include well-attested and fully authentic reports; it does not mean that only one person ever narrated the report in every generation.",
      },
      {
        title: "The claim about creed",
        body: "Some writers argue that ahad reports may establish law but not aqidah because they produce probable rather than certain knowledge. The lecture rejects presenting this as the view of the majority without clear proof.",
      },
      {
        title: "Obedience to authentic revelation",
        body: "The Qur'an commands believers to accept the judgment of Allah and His Messenger. Once a report is authentically established, the lecture argues that Muslims do not gain an option to reject its teaching merely because its chain is classified as ahad.",
      },
    ],
    objectives: [
      "Explain verbal and meaning-based recurrence.",
      "Explain what ahad means.",
      "Explain claim about creed.",
    ],
    coreTerms: ["mutawatir lafzi", "mutawatir ma'nawi", "ahad", "route count"],
    misconception:
      "Ahad describes a route count below mutawatir; it does not itself mean weak or unusable in belief.",
    comparison: {
      title: "Mutawatir and ahad",
      columns: ["Category", "Pattern", "Authority"],
      rows: [
        ["Mutawatir", "Numerous independent routes.", "Certainty through recurrence."],
        [
          "Ahad sahih",
          "Below mutawatir but authentic.",
          "Binding evidence despite probabilistic route count.",
        ],
        [
          "Ahad da'if",
          "Below mutawatir and fails acceptance.",
          "Weak because of its defect, not its ahad label.",
        ],
      ],
    },
    workedCase: {
      title: "Authenticity confused with multiplicity",
      prompt:
        "A student rejects a sahih report because only one Companion transmitted it and says ahad means unreliable. What is confused?",
      analysis:
        "Ahad and mutawatir classify route multiplicity; sahih, hasan, and da'if classify acceptance. A report can be both ahad and sahih.",
      principle: "Keep route-count categories separate from authenticity grades.",
    },
    keywords: ["verbal", "meaning", "based", "recurrence", "what", "ahad", "means", "claim"],
    cards: [
      {
        id: "had-17-card-1",
        front: "What should you remember about “Verbal and meaning-based recurrence”?",
        back: "Mutawatir lafzi preserves substantially identical wording across numerous routes and is relatively rare. Mutawatir ma'nawi occurs when many reports with different wording converge on one shared meaning.",
        source: "HAD transcript · Unit 17",
        tags: ["verbal", "and", "meaning", "based"],
      },
      {
        id: "had-17-card-2",
        front: "What should you remember about “What ahad means”?",
        back: "Ahad includes reports that do not reach the numerical level of mutawatir. The category can include well-attested and fully authentic reports; it does not mean that only one person ever narrated the report in every generation.",
        source: "HAD transcript · Unit 17",
        tags: ["what", "ahad", "means"],
      },
      {
        id: "had-17-card-3",
        front: "What should you remember about “The claim about creed”?",
        back: "Some writers argue that ahad reports may establish law but not aqidah because they produce probable rather than certain knowledge. The lecture rejects presenting this as the view of the majority without clear proof.",
        source: "HAD transcript · Unit 17",
        tags: ["the", "claim", "about", "creed"],
      },
      {
        id: "had-17-card-4",
        front: "What should you remember about “Obedience to authentic revelation”?",
        back: "The Qur'an commands believers to accept the judgment of Allah and His Messenger. Once a report is authentically established, the lecture argues that Muslims do not gain an option to reject its teaching merely because its chain is classified as ahad.",
        source: "HAD transcript · Unit 17",
        tags: ["obedience", "to", "authentic", "revelation"],
      },
    ],
    quiz: [
      {
        id: "had-17-q1",
        question:
          "Which Module 17 concept is best described here: Mutawatir lafzi preserves substantially identical wording across numerous routes and is relatively rare.",
        options: [
          "What ahad means",
          "The claim about creed",
          "Obedience to authentic revelation",
          "Verbal and meaning-based recurrence",
        ],
        correct: 3,
        explanation:
          "This describes “Verbal and meaning-based recurrence.” Mutawatir lafzi preserves substantially identical wording across numerous routes and is relatively rare. Mutawatir ma'nawi occurs when many reports with different wording converge on one shared meaning.",
      },
      {
        id: "had-17-q2",
        question:
          "Which Module 17 concept is best described here: Ahad includes reports that do not reach the numerical level of mutawatir.",
        options: [
          "The claim about creed",
          "Obedience to authentic revelation",
          "Verbal and meaning-based recurrence",
          "What ahad means",
        ],
        correct: 3,
        explanation:
          "This describes “What ahad means.” Ahad includes reports that do not reach the numerical level of mutawatir. The category can include well-attested and fully authentic reports; it does not mean that only one person ever narrated the report in every generation.",
      },
      {
        id: "had-17-q3",
        question:
          "Which Module 17 concept is best described here: Some writers argue that ahad reports may establish law but not aqidah because they produce probable rather than certain knowledge.",
        options: [
          "Obedience to authentic revelation",
          "Verbal and meaning-based recurrence",
          "What ahad means",
          "The claim about creed",
        ],
        correct: 3,
        explanation:
          "This describes “The claim about creed.” Some writers argue that ahad reports may establish law but not aqidah because they produce probable rather than certain knowledge. The lecture rejects presenting this as the view of the majority without clear proof.",
      },
      {
        id: "had-17-q4",
        question:
          "Which Module 17 concept is best described here: The Qur'an commands believers to accept the judgment of Allah and His Messenger.",
        options: [
          "Verbal and meaning-based recurrence",
          "What ahad means",
          "The claim about creed",
          "Obedience to authentic revelation",
        ],
        correct: 3,
        explanation:
          "This describes “Obedience to authentic revelation.” The Qur'an commands believers to accept the judgment of Allah and His Messenger. Once a report is authentically established, the lecture argues that Muslims do not gain an option to reject its teaching merely because its chain is classified as ahad.",
      },
    ],
    keyTakeaway:
      "An authentic ahad report remains authoritative in law and belief; probabilistic transmission does not make it religiously optional.",
    sourceTranscript: "../../../../HAD/U17.md",
  },
  {
    id: 18,
    lessonId: 18,
    title: "Defending Ahad Reports in Matters of Belief",
    slug: "lecture-18",
    url: "",
    summary:
      "This lecture continues the argument for using authentic ahad reports in creed. It points to Prophetic practice, Qur'anic commands, and the behavior of the Companions, while exposing the self-defeating demand that every creedal principle require mutawatir proof.",
    learningSections: [
      {
        title: "The burden of proof",
        body: "The claim that ahad reports cannot establish creed is itself a doctrinal rule requiring decisive evidence. If its proof is only speculative, it fails by the standard it attempts to impose.",
      },
      {
        title: "Prophetic messengers and teachers",
        body: "The Prophet ﷺ sent individual Companions to tribes and rulers to teach Islam, including beliefs, worship, and law. Their audiences were expected to accept a trustworthy messenger rather than demand a mass delegation.",
      },
      {
        title: "Qur'anic support for reliable transmission",
        body: "The Qur'an instructs some members of the community to learn and then warn their people. The wording can apply to a small number or an individual, showing that reliable teaching does not require tawatur in every case.",
      },
      {
        title: "Companion practice",
        body: "Companions accepted verified reports from one another and changed their conduct accordingly. Abdullah ibn Abbas and other Companions did not apply one authenticity rule to belief and a different rule to law.",
      },
    ],
    objectives: [
      "Explain burden of proof.",
      "Explain prophetic messengers and teachers.",
      "Explain qur'anic support for reliable transmission.",
    ],
    coreTerms: [
      "ahad",
      "reliable individual transmission",
      "burden of proof",
      "Companion practice",
    ],
    misconception:
      "Restricting authentic ahad reports to law while excluding belief requires evidence; the early community accepted reliable individual messengers in doctrinal matters.",
    comparison: {
      title: "Ahad reports in belief",
      columns: ["Position", "Evidence considered", "Key question"],
      rows: [
        [
          "Law-only restriction",
          "Ahad transmission is probabilistic.",
          "Why would authority end at doctrine?",
        ],
        [
          "Law and belief",
          "Revelation, Prophetic envoys, and early practice.",
          "Is the report authentic and understood correctly?",
        ],
        [
          "Specific rejection",
          "A demonstrated chain or textual defect.",
          "Is the objection evidentiary or merely numerical?",
        ],
      ],
    },
    workedCase: {
      title: "One envoy teaches a community",
      prompt:
        "The Prophet sends one trusted Companion to teach a distant community worship and belief. What does this indicate?",
      analysis:
        "The community was expected to receive religion from a qualified, trustworthy envoy. Authentication remains necessary, but blanket exclusion of reliable individual transmission from doctrine is challenged.",
      principle: "Early practice helps define the reach of authenticated individual reports.",
    },
    keywords: [
      "burden",
      "proof",
      "prophetic",
      "messengers",
      "teachers",
      "quranic",
      "support",
      "reliable",
    ],
    cards: [
      {
        id: "had-18-card-1",
        front: "What should you remember about “The burden of proof”?",
        back: "The claim that ahad reports cannot establish creed is itself a doctrinal rule requiring decisive evidence. If its proof is only speculative, it fails by the standard it attempts to impose.",
        source: "HAD transcript · Unit 18",
        tags: ["the", "burden", "of", "proof"],
      },
      {
        id: "had-18-card-2",
        front: "What should you remember about “Prophetic messengers and teachers”?",
        back: "The Prophet ﷺ sent individual Companions to tribes and rulers to teach Islam, including beliefs, worship, and law. Their audiences were expected to accept a trustworthy messenger rather than demand a mass delegation.",
        source: "HAD transcript · Unit 18",
        tags: ["prophetic", "messengers", "and", "teachers"],
      },
      {
        id: "had-18-card-3",
        front: "What should you remember about “Qur'anic support for reliable transmission”?",
        back: "The Qur'an instructs some members of the community to learn and then warn their people. The wording can apply to a small number or an individual, showing that reliable teaching does not require tawatur in every case.",
        source: "HAD transcript · Unit 18",
        tags: ["quranic", "support", "for", "reliable"],
      },
      {
        id: "had-18-card-4",
        front: "What should you remember about “Companion practice”?",
        back: "Companions accepted verified reports from one another and changed their conduct accordingly. Abdullah ibn Abbas and other Companions did not apply one authenticity rule to belief and a different rule to law.",
        source: "HAD transcript · Unit 18",
        tags: ["companion", "practice"],
      },
    ],
    quiz: [
      {
        id: "had-18-q1",
        question:
          "Which Module 18 concept is best described here: The claim that ahad reports cannot establish creed is itself a doctrinal rule requiring decisive evidence.",
        options: [
          "Qur'anic support for reliable transmission",
          "Companion practice",
          "The burden of proof",
          "Prophetic messengers and teachers",
        ],
        correct: 2,
        explanation:
          "This describes “The burden of proof.” The claim that ahad reports cannot establish creed is itself a doctrinal rule requiring decisive evidence. If its proof is only speculative, it fails by the standard it attempts to impose.",
      },
      {
        id: "had-18-q2",
        question:
          "Which Module 18 concept is best described here: The Prophet ﷺ sent individual Companions to tribes and rulers to teach Islam, including beliefs, worship, and law.",
        options: [
          "Companion practice",
          "The burden of proof",
          "Prophetic messengers and teachers",
          "Qur'anic support for reliable transmission",
        ],
        correct: 2,
        explanation:
          "This describes “Prophetic messengers and teachers.” The Prophet ﷺ sent individual Companions to tribes and rulers to teach Islam, including beliefs, worship, and law. Their audiences were expected to accept a trustworthy messenger rather than demand a mass delegation.",
      },
      {
        id: "had-18-q3",
        question:
          "Which Module 18 concept is best described here: The Qur'an instructs some members of the community to learn and then warn their people.",
        options: [
          "The burden of proof",
          "Prophetic messengers and teachers",
          "Qur'anic support for reliable transmission",
          "Companion practice",
        ],
        correct: 2,
        explanation:
          "This describes “Qur'anic support for reliable transmission.” The Qur'an instructs some members of the community to learn and then warn their people. The wording can apply to a small number or an individual, showing that reliable teaching does not require tawatur in every case.",
      },
      {
        id: "had-18-q4",
        question:
          "Which Module 18 concept is best described here: Companions accepted verified reports from one another and changed their conduct accordingly.",
        options: [
          "Prophetic messengers and teachers",
          "Qur'anic support for reliable transmission",
          "Companion practice",
          "The burden of proof",
        ],
        correct: 2,
        explanation:
          "This describes “Companion practice.” Companions accepted verified reports from one another and changed their conduct accordingly. Abdullah ibn Abbas and other Companions did not apply one authenticity rule to belief and a different rule to law.",
      },
    ],
    keyTakeaway:
      "The early Muslim community accepted reliable individual transmission in both practical and doctrinal matters.",
    sourceTranscript: "../../../../HAD/U18.md",
  },
  {
    id: 19,
    lessonId: 19,
    title: "Ahad Reports and the Gharib Category",
    slug: "lecture-19",
    url: "",
    summary:
      "This lecture completes the evidentiary discussion by citing early scholarly practice and then introduces gharib reports. It distinguishes different senses in which a report may be solitary and shows that rarity describes a route, not automatically a weakness.",
    learningSections: [
      {
        title: "No creed-law split in early practice",
        body: "The lecture uses examples from Abdullah ibn Abbas and al-Shafi'i to argue that trustworthy reports were accepted without separating historical or doctrinal matters from legal ones. Authenticity remained the governing question.",
      },
      {
        title: "The meaning of gharib",
        body: "A gharib report has a single narrator at some point in its chain. The solitary point may occur at the beginning of the chain or later, and later routes can multiply after that point.",
      },
      {
        title: "Absolute and relative rarity",
        body: "Gharib mutlaq describes absolute singularity near the origin, while gharib nisbi describes rarity relative to a teacher, town, region, or particular group of narrators.",
      },
      {
        title: "Rarity is not a grade",
        body: "A gharib report may be sahih, hasan, or weak. The number of routes is one feature of transmission, while narrator integrity, precision, continuity, contradiction, and defects determine acceptance.",
      },
    ],
    objectives: [
      "Explain no creed-law split in early practice.",
      "Explain meaning of gharib.",
      "Explain absolute and relative rarity.",
    ],
    coreTerms: ["ahad", "mashhur", "aziz", "gharib", "gharib mutlaq", "gharib nisbi"],
    misconception:
      "Gharib means one narrator appears at some point in the chain; it is not automatically a negative authenticity judgment.",
    comparison: {
      title: "Ahad by route count",
      columns: ["Category", "Pattern", "Implication"],
      rows: [
        ["Gharib", "One narrator at some level.", "May be sahih, hasan, or da'if."],
        ["Aziz", "At least two at relevant levels.", "Multiplicity does not settle authenticity."],
        ["Mashhur", "Three or more below mutawatir.", "Technical fame differs from popularity."],
        ["Mutawatir", "Sufficient plurality throughout.", "Certainty through recurrence."],
      ],
    },
    workedCase: {
      title: "A solitary route with excellent narrators",
      prompt:
        "A report is solitary early but connected through precise, upright narrators. Must it be rejected as gharib?",
      analysis:
        "No. Gharib identifies the route pattern. The usual five conditions still determine whether it is sahih, hasan, or da'if.",
      principle: "Numerical classification describes the chain; criticism determines acceptance.",
    },
    keywords: ["creed", "split", "early", "practice", "meaning", "gharib", "absolute", "relative"],
    cards: [
      {
        id: "had-19-card-1",
        front: "What should you remember about “No creed-law split in early practice”?",
        back: "The lecture uses examples from Abdullah ibn Abbas and al-Shafi'i to argue that trustworthy reports were accepted without separating historical or doctrinal matters from legal ones. Authenticity remained the governing question.",
        source: "HAD transcript · Unit 19",
        tags: ["no", "creed", "law", "split"],
      },
      {
        id: "had-19-card-2",
        front: "What should you remember about “The meaning of gharib”?",
        back: "A gharib report has a single narrator at some point in its chain. The solitary point may occur at the beginning of the chain or later, and later routes can multiply after that point.",
        source: "HAD transcript · Unit 19",
        tags: ["the", "meaning", "of", "gharib"],
      },
      {
        id: "had-19-card-3",
        front: "What should you remember about “Absolute and relative rarity”?",
        back: "Gharib mutlaq describes absolute singularity near the origin, while gharib nisbi describes rarity relative to a teacher, town, region, or particular group of narrators.",
        source: "HAD transcript · Unit 19",
        tags: ["absolute", "and", "relative", "rarity"],
      },
      {
        id: "had-19-card-4",
        front: "What should you remember about “Rarity is not a grade”?",
        back: "A gharib report may be sahih, hasan, or weak. The number of routes is one feature of transmission, while narrator integrity, precision, continuity, contradiction, and defects determine acceptance.",
        source: "HAD transcript · Unit 19",
        tags: ["rarity", "is", "not", "a"],
      },
    ],
    quiz: [
      {
        id: "had-19-q1",
        question:
          "Which Module 19 concept is best described here: The lecture uses examples from Abdullah ibn Abbas and al-Shafi'i to argue that trustworthy reports were accepted without separating historical or doctrinal matters from legal ones.",
        options: [
          "Rarity is not a grade",
          "No creed-law split in early practice",
          "The meaning of gharib",
          "Absolute and relative rarity",
        ],
        correct: 1,
        explanation:
          "This describes “No creed-law split in early practice.” The lecture uses examples from Abdullah ibn Abbas and al-Shafi'i to argue that trustworthy reports were accepted without separating historical or doctrinal matters from legal ones. Authenticity remained the governing question.",
      },
      {
        id: "had-19-q2",
        question:
          "Which Module 19 concept is best described here: A gharib report has a single narrator at some point in its chain.",
        options: [
          "No creed-law split in early practice",
          "The meaning of gharib",
          "Absolute and relative rarity",
          "Rarity is not a grade",
        ],
        correct: 1,
        explanation:
          "This describes “The meaning of gharib.” A gharib report has a single narrator at some point in its chain. The solitary point may occur at the beginning of the chain or later, and later routes can multiply after that point.",
      },
      {
        id: "had-19-q3",
        question:
          "Which Module 19 concept is best described here: Gharib mutlaq describes absolute singularity near the origin, while gharib nisbi describes rarity relative to a teacher, town, region, or particular group of narrators.",
        options: [
          "The meaning of gharib",
          "Absolute and relative rarity",
          "Rarity is not a grade",
          "No creed-law split in early practice",
        ],
        correct: 1,
        explanation:
          "This describes “Absolute and relative rarity.” Gharib mutlaq describes absolute singularity near the origin, while gharib nisbi describes rarity relative to a teacher, town, region, or particular group of narrators.",
      },
      {
        id: "had-19-q4",
        question:
          "Which Module 19 concept is best described here: A gharib report may be sahih, hasan, or weak.",
        options: [
          "Absolute and relative rarity",
          "Rarity is not a grade",
          "No creed-law split in early practice",
          "The meaning of gharib",
        ],
        correct: 1,
        explanation:
          "This describes “Rarity is not a grade.” A gharib report may be sahih, hasan, or weak. The number of routes is one feature of transmission, while narrator integrity, precision, continuity, contradiction, and defects determine acceptance.",
      },
    ],
    keyTakeaway:
      "A gharib report is defined by limited transmission at a point in its chain, but its authenticity still depends on the normal critical conditions.",
    sourceTranscript: "../../../../HAD/U19.md",
  },
  {
    id: 20,
    lessonId: 20,
    title: "The Legal Value of Ahad Hadith",
    slug: "lecture-20",
    url: "",
    summary:
      "This lecture surveys juristic conditions placed on the use of authentic ahad reports, especially in the Hanafi and Maliki traditions, and compares them with the approach of the majority. It closes by connecting knowledge with piety and disciplined memory.",
    learningSections: [
      {
        title: "The narrator's own practice",
        body: "One Hanafi condition considers whether a narrator acts contrary to the report. The reasoning is that the narrator may know a qualification not preserved in the wording, while critics respond that a narrator's later action has several possible explanations.",
      },
      {
        title: "General need and widespread practice",
        body: "Some jurists scrutinize solitary reports concerning matters that affect everyone, expecting broader transmission. The majority may still accept an authentic route unless stronger evidence contradicts it.",
      },
      {
        title: "Qur'anic wording and Madinan practice",
        body: "Hanafi and Maliki methods may weigh an ahad report against the apparent Qur'anic meaning or the established practice of Madinah. Al-Shafi'i and other jurists answer from different rules for specifying and reconciling evidence. The debate concerns hierarchy and interpretation, not whether the Sunnah matters.",
      },
      {
        title: "Piety and retention of knowledge",
        body: "The lecture closes with advice that sin darkens the heart while knowledge is light. Students are urged to strengthen taqwa, revision, honesty, and disciplined practice so that learning is preserved and benefits others.",
      },
    ],
    objectives: [
      "Explain narrator's own practice.",
      "Explain general need and widespread practice.",
      "Explain qur'anic wording and Madinan practice.",
    ],
    coreTerms: ["ahad", "narrator practice", "widespread need", "Madinan practice"],
    misconception:
      "Jurists who differ over an ahad report's application may agree on Prophetic authority but weigh legal indicators differently.",
    comparison: {
      title: "Weighing an ahad report legally",
      columns: ["Consideration", "Question", "Possible disagreement"],
      rows: [
        [
          "Authenticity",
          "Does it meet evidentiary conditions?",
          "Standards for routes and narrators.",
        ],
        ["Textual scope", "How does it relate to general texts?", "Specification or conflict."],
        ["Narrator practice", "Did the narrator act consistently?", "Effect on interpretation."],
        [
          "Communal practice",
          "Is inherited practice established?",
          "Its weight against one route.",
        ],
      ],
    },
    workedCase: {
      title: "An authentic report and established practice",
      prompt:
        "A jurist authenticates a report but applies it differently because of a general text and inherited practice. Is he necessarily rejecting Sunnah?",
      analysis:
        "No. Identify his rules for specification, reconciliation, narrator practice, and communal transmission. The dispute may concern application rather than Prophetic authority.",
      principle: "Distinguish authentication from juristic application.",
    },
    keywords: [
      "narrators",
      "practice",
      "general",
      "need",
      "widespread",
      "quranic",
      "wording",
      "madinan",
    ],
    cards: [
      {
        id: "had-20-card-1",
        front: "What should you remember about “The narrator's own practice”?",
        back: "One Hanafi condition considers whether a narrator acts contrary to the report. The reasoning is that the narrator may know a qualification not preserved in the wording, while critics respond that a narrator's later action has several possible explanations.",
        source: "HAD transcript · Unit 20",
        tags: ["the", "narrators", "own", "practice"],
      },
      {
        id: "had-20-card-2",
        front: "What should you remember about “General need and widespread practice”?",
        back: "Some jurists scrutinize solitary reports concerning matters that affect everyone, expecting broader transmission. The majority may still accept an authentic route unless stronger evidence contradicts it.",
        source: "HAD transcript · Unit 20",
        tags: ["general", "need", "and", "widespread"],
      },
      {
        id: "had-20-card-3",
        front: "What should you remember about “Qur'anic wording and Madinan practice”?",
        back: "Hanafi and Maliki methods may weigh an ahad report against the apparent Qur'anic meaning or the established practice of Madinah. Al-Shafi'i and other jurists answer from different rules for specifying and reconciling evidence. The debate concerns hierarchy and interpretation, not whether the Sunnah matters.",
        source: "HAD transcript · Unit 20",
        tags: ["quranic", "wording", "and", "madinan"],
      },
      {
        id: "had-20-card-4",
        front: "What should you remember about “Piety and retention of knowledge”?",
        back: "The lecture closes with advice that sin darkens the heart while knowledge is light. Students are urged to strengthen taqwa, revision, honesty, and disciplined practice so that learning is preserved and benefits others.",
        source: "HAD transcript · Unit 20",
        tags: ["piety", "and", "retention", "of"],
      },
    ],
    quiz: [
      {
        id: "had-20-q1",
        question:
          "Which Module 20 concept is best described here: One Hanafi condition considers whether a narrator acts contrary to the report.",
        options: [
          "The narrator's own practice",
          "General need and widespread practice",
          "Qur'anic wording and Madinan practice",
          "Piety and retention of knowledge",
        ],
        correct: 0,
        explanation:
          "This describes “The narrator's own practice.” One Hanafi condition considers whether a narrator acts contrary to the report. The reasoning is that the narrator may know a qualification not preserved in the wording, while critics respond that a narrator's later action has several possible explanations.",
      },
      {
        id: "had-20-q2",
        question:
          "Which Module 20 concept is best described here: Some jurists scrutinize solitary reports concerning matters that affect everyone, expecting broader transmission.",
        options: [
          "General need and widespread practice",
          "Qur'anic wording and Madinan practice",
          "Piety and retention of knowledge",
          "The narrator's own practice",
        ],
        correct: 0,
        explanation:
          "This describes “General need and widespread practice.” Some jurists scrutinize solitary reports concerning matters that affect everyone, expecting broader transmission. The majority may still accept an authentic route unless stronger evidence contradicts it.",
      },
      {
        id: "had-20-q3",
        question:
          "Which Module 20 concept is best described here: Hanafi and Maliki methods may weigh an ahad report against the apparent Qur'anic meaning or the established practice of Madinah.",
        options: [
          "Qur'anic wording and Madinan practice",
          "Piety and retention of knowledge",
          "The narrator's own practice",
          "General need and widespread practice",
        ],
        correct: 0,
        explanation:
          "This describes “Qur'anic wording and Madinan practice.” Hanafi and Maliki methods may weigh an ahad report against the apparent Qur'anic meaning or the established practice of Madinah. Al-Shafi'i and other jurists answer from different rules for specifying and reconciling evidence. The debate concerns hierarchy and interpretation, not whether the Sunnah matters.",
      },
      {
        id: "had-20-q4",
        question:
          "Which Module 20 concept is best described here: The lecture closes with advice that sin darkens the heart while knowledge is light.",
        options: [
          "Piety and retention of knowledge",
          "The narrator's own practice",
          "General need and widespread practice",
          "Qur'anic wording and Madinan practice",
        ],
        correct: 0,
        explanation:
          "This describes “Piety and retention of knowledge.” The lecture closes with advice that sin darkens the heart while knowledge is light. Students are urged to strengthen taqwa, revision, honesty, and disciplined practice so that learning is preserved and benefits others.",
      },
    ],
    keyTakeaway:
      "Jurists agree on Prophetic authority but differ over how an ahad report interacts with general texts, narrator practice, and inherited communal practice.",
    sourceTranscript: "../../../../HAD/U20.md",
  },
  {
    id: 21,
    lessonId: 21,
    title: "Musnad Collections and Ahmad ibn Hanbal",
    slug: "lecture-21",
    url: "",
    summary:
      "This lecture introduces musnad collections, which arrange hadith by Companion narrator, and focuses on Ahmad ibn Hanbal's Musnad Ahmad. It explains the work's scale, transmission, later arrangement, and place among the large early collections.",
    learningSections: [
      {
        title: "How a musnad is organized",
        body: "Unlike topical legal books, a musnad gathers reports under the Companion who narrated them. This structure helps researchers collect routes from a particular Companion but is less convenient for looking up a legal subject.",
      },
      {
        title: "Musnad Ahmad",
        body: "Ahmad ibn Hanbal's vast collection is among the most important surviving musnads. It draws from a much larger body of material and preserves tens of thousands of reports with repetitions and multiple routes.",
      },
      {
        title: "Completion and transmission",
        body: "Abdullah ibn Ahmad played a major role in transmitting and contributing to the received form of his father's work. Later additions and transmission history must therefore be considered when studying particular entries.",
      },
      {
        title: "Later service to Musnad Ahmad",
        body: "Scholars reorganized the collection by topic, wrote commentaries, identified additional material, and evaluated its reports. Musnad Ahmad is a major source, but inclusion is not a blanket claim that every chain is sahih.",
      },
    ],
    objectives: [
      "Explain how a musnad is organized.",
      "Explain musnad Ahmad.",
      "Explain completion and transmission.",
    ],
    coreTerms: ["musnad", "Musnad Ahmad", "collection architecture", "report-level grading"],
    misconception:
      "A musnad's Companion arrangement does not mean every report is sahih or that the book is designed for quick topical lookup.",
    comparison: {
      title: "Musnad and topical organization",
      columns: ["Feature", "Musnad", "Topical collection"],
      rows: [
        ["Arrangement", "Companion narrator.", "Subject or legal chapter."],
        ["Strength", "Routes and Companion corpora.", "Evidence on one topic."],
        ["Caution", "Reports can have varied grades.", "Inclusion also follows compiler purpose."],
        ["Navigation", "Topics are dispersed.", "One Companion is dispersed."],
      ],
    },
    workedCase: {
      title: "Searching a musnad by topic",
      prompt:
        "A student checks one prayer chapter in Musnad Ahmad and concludes missing reports were unknown to Ahmad. What is wrong?",
      analysis:
        "A musnad is arranged by Companion, not primarily by legal topic. Prayer reports appear throughout multiple Companion sections.",
      principle: "A collection's architecture determines how it should be searched.",
    },
    keywords: ["musnad", "organized", "ahmad", "completion", "transmission", "later", "service"],
    cards: [
      {
        id: "had-21-card-1",
        front: "What should you remember about “How a musnad is organized”?",
        back: "Unlike topical legal books, a musnad gathers reports under the Companion who narrated them. This structure helps researchers collect routes from a particular Companion but is less convenient for looking up a legal subject.",
        source: "HAD transcript · Unit 21",
        tags: ["how", "a", "musnad", "is"],
      },
      {
        id: "had-21-card-2",
        front: "What should you remember about “Musnad Ahmad”?",
        back: "Ahmad ibn Hanbal's vast collection is among the most important surviving musnads. It draws from a much larger body of material and preserves tens of thousands of reports with repetitions and multiple routes.",
        source: "HAD transcript · Unit 21",
        tags: ["musnad", "ahmad"],
      },
      {
        id: "had-21-card-3",
        front: "What should you remember about “Completion and transmission”?",
        back: "Abdullah ibn Ahmad played a major role in transmitting and contributing to the received form of his father's work. Later additions and transmission history must therefore be considered when studying particular entries.",
        source: "HAD transcript · Unit 21",
        tags: ["completion", "and", "transmission"],
      },
      {
        id: "had-21-card-4",
        front: "What should you remember about “Later service to Musnad Ahmad”?",
        back: "Scholars reorganized the collection by topic, wrote commentaries, identified additional material, and evaluated its reports. Musnad Ahmad is a major source, but inclusion is not a blanket claim that every chain is sahih.",
        source: "HAD transcript · Unit 21",
        tags: ["later", "service", "to", "musnad"],
      },
    ],
    quiz: [
      {
        id: "had-21-q1",
        question:
          "Which Module 21 concept is best described here: Unlike topical legal books, a musnad gathers reports under the Companion who narrated them.",
        options: [
          "Musnad Ahmad",
          "Completion and transmission",
          "Later service to Musnad Ahmad",
          "How a musnad is organized",
        ],
        correct: 3,
        explanation:
          "This describes “How a musnad is organized.” Unlike topical legal books, a musnad gathers reports under the Companion who narrated them. This structure helps researchers collect routes from a particular Companion but is less convenient for looking up a legal subject.",
      },
      {
        id: "had-21-q2",
        question:
          "Which Module 21 concept is best described here: Ahmad ibn Hanbal's vast collection is among the most important surviving musnads.",
        options: [
          "Completion and transmission",
          "Later service to Musnad Ahmad",
          "How a musnad is organized",
          "Musnad Ahmad",
        ],
        correct: 3,
        explanation:
          "This describes “Musnad Ahmad.” Ahmad ibn Hanbal's vast collection is among the most important surviving musnads. It draws from a much larger body of material and preserves tens of thousands of reports with repetitions and multiple routes.",
      },
      {
        id: "had-21-q3",
        question:
          "Which Module 21 concept is best described here: Abdullah ibn Ahmad played a major role in transmitting and contributing to the received form of his father's work.",
        options: [
          "Later service to Musnad Ahmad",
          "How a musnad is organized",
          "Musnad Ahmad",
          "Completion and transmission",
        ],
        correct: 3,
        explanation:
          "This describes “Completion and transmission.” Abdullah ibn Ahmad played a major role in transmitting and contributing to the received form of his father's work. Later additions and transmission history must therefore be considered when studying particular entries.",
      },
      {
        id: "had-21-q4",
        question:
          "Which Module 21 concept is best described here: Scholars reorganized the collection by topic, wrote commentaries, identified additional material, and evaluated its reports.",
        options: [
          "How a musnad is organized",
          "Musnad Ahmad",
          "Completion and transmission",
          "Later service to Musnad Ahmad",
        ],
        correct: 3,
        explanation:
          "This describes “Later service to Musnad Ahmad.” Scholars reorganized the collection by topic, wrote commentaries, identified additional material, and evaluated its reports. Musnad Ahmad is a major source, but inclusion is not a blanket claim that every chain is sahih.",
      },
    ],
    keyTakeaway:
      "A musnad organizes reports by their Companion source, making it valuable for chains and narrator-based research.",
    sourceTranscript: "../../../../HAD/U21.md",
  },
  {
    id: 22,
    lessonId: 22,
    title: "Musannaf Works and Sahih al-Bukhari",
    slug: "lecture-22",
    url: "",
    summary:
      "This lecture moves from narrator-based musnads to topical musannaf works and begins the study of Sahih al-Bukhari. It explains the organizing logic of each form and introduces al-Bukhari's life, travels, testing, and demanding selection process.",
    learningSections: [
      {
        title: "The musannaf form",
        body: "Musannaf works arrange reports by subject and often include Prophetic hadith alongside statements of Companions and Successors. Major examples preserve early legal practice and make comparison within a topic easier.",
      },
      {
        title: "The purpose of a sahih collection",
        body: "A sahih work aims to select only reports that meet the compiler's authenticity standard. This differs from broad source collections that preserve material of several grades for later analysis.",
      },
      {
        title: "Al-Bukhari's formation",
        body: "Muhammad ibn Isma'il al-Bukhari studied from a young age, traveled widely, memorized an enormous body of hadith, and became famous for accuracy. Public tests in which chains and texts were deliberately mixed demonstrated his command of the material.",
      },
      {
        title: "Method inferred from the book",
        body: "Al-Bukhari did not leave a single complete manual listing every condition he used. Later scholars infer his standards from the chains he selected, the arrangement of chapters, repeated routes, and the critical wording of his citations.",
      },
    ],
    objectives: [
      "Explain musannaf form.",
      "Explain purpose of a sahih collection.",
      "Explain al-Bukhari's formation.",
    ],
    coreTerms: ["musannaf", "sahih collection", "Sahih al-Bukhari", "compiler conditions"],
    misconception:
      "Topical organization and authenticity selection are separate choices; a musannaf preserves broad early material while a sahih collection has narrower conditions.",
    comparison: {
      title: "Musannaf and Sahih al-Bukhari",
      columns: ["Dimension", "Musannaf", "Sahih al-Bukhari"],
      rows: [
        ["Organization", "Legal topics.", "Juristic chapter headings."],
        [
          "Contents",
          "Prophetic and early reports.",
          "Rigorous connected core reports with other citation forms.",
        ],
        ["Strength", "Broad early evidence.", "Highly authenticated Prophetic evidence."],
        ["Caution", "Grades vary.", "Distinguish connected and suspended citations."],
      ],
    },
    workedCase: {
      title: "Different inclusion rules",
      prompt:
        "A report appears in a musannaf but not Sahih al-Bukhari. Does omission prove al-Bukhari judged it fabricated?",
      analysis:
        "No. Compilers select by purpose, scope, routes, and conditions. Al-Bukhari did not aim to include every authentic report.",
      principle: "Interpret inclusion and omission through compiler purpose.",
    },
    keywords: [
      "musannaf",
      "form",
      "purpose",
      "sahih",
      "collection",
      "bukharis",
      "formation",
      "method",
    ],
    cards: [
      {
        id: "had-22-card-1",
        front: "What should you remember about “The musannaf form”?",
        back: "Musannaf works arrange reports by subject and often include Prophetic hadith alongside statements of Companions and Successors. Major examples preserve early legal practice and make comparison within a topic easier.",
        source: "HAD transcript · Unit 22",
        tags: ["the", "musannaf", "form"],
      },
      {
        id: "had-22-card-2",
        front: "What should you remember about “The purpose of a sahih collection”?",
        back: "A sahih work aims to select only reports that meet the compiler's authenticity standard. This differs from broad source collections that preserve material of several grades for later analysis.",
        source: "HAD transcript · Unit 22",
        tags: ["the", "purpose", "of", "a"],
      },
      {
        id: "had-22-card-3",
        front: "What should you remember about “Al-Bukhari's formation”?",
        back: "Muhammad ibn Isma'il al-Bukhari studied from a young age, traveled widely, memorized an enormous body of hadith, and became famous for accuracy. Public tests in which chains and texts were deliberately mixed demonstrated his command of the material.",
        source: "HAD transcript · Unit 22",
        tags: ["al", "bukharis", "formation"],
      },
      {
        id: "had-22-card-4",
        front: "What should you remember about “Method inferred from the book”?",
        back: "Al-Bukhari did not leave a single complete manual listing every condition he used. Later scholars infer his standards from the chains he selected, the arrangement of chapters, repeated routes, and the critical wording of his citations.",
        source: "HAD transcript · Unit 22",
        tags: ["method", "inferred", "from", "the"],
      },
    ],
    quiz: [
      {
        id: "had-22-q1",
        question:
          "Which Module 22 concept is best described here: Musannaf works arrange reports by subject and often include Prophetic hadith alongside statements of Companions and Successors.",
        options: [
          "Al-Bukhari's formation",
          "Method inferred from the book",
          "The musannaf form",
          "The purpose of a sahih collection",
        ],
        correct: 2,
        explanation:
          "This describes “The musannaf form.” Musannaf works arrange reports by subject and often include Prophetic hadith alongside statements of Companions and Successors. Major examples preserve early legal practice and make comparison within a topic easier.",
      },
      {
        id: "had-22-q2",
        question:
          "Which Module 22 concept is best described here: A sahih work aims to select only reports that meet the compiler's authenticity standard.",
        options: [
          "Method inferred from the book",
          "The musannaf form",
          "The purpose of a sahih collection",
          "Al-Bukhari's formation",
        ],
        correct: 2,
        explanation:
          "This describes “The purpose of a sahih collection.” A sahih work aims to select only reports that meet the compiler's authenticity standard. This differs from broad source collections that preserve material of several grades for later analysis.",
      },
      {
        id: "had-22-q3",
        question:
          "Which Module 22 concept is best described here: Muhammad ibn Isma'il al-Bukhari studied from a young age, traveled widely, memorized an enormous body of hadith, and became famous for accuracy.",
        options: [
          "The musannaf form",
          "The purpose of a sahih collection",
          "Al-Bukhari's formation",
          "Method inferred from the book",
        ],
        correct: 2,
        explanation:
          "This describes “Al-Bukhari's formation.” Muhammad ibn Isma'il al-Bukhari studied from a young age, traveled widely, memorized an enormous body of hadith, and became famous for accuracy. Public tests in which chains and texts were deliberately mixed demonstrated his command of the material.",
      },
      {
        id: "had-22-q4",
        question:
          "Which Module 22 concept is best described here: Al-Bukhari did not leave a single complete manual listing every condition he used.",
        options: [
          "The purpose of a sahih collection",
          "Al-Bukhari's formation",
          "Method inferred from the book",
          "The musannaf form",
        ],
        correct: 2,
        explanation:
          "This describes “Method inferred from the book.” Al-Bukhari did not leave a single complete manual listing every condition he used. Later scholars infer his standards from the chains he selected, the arrangement of chapters, repeated routes, and the critical wording of his citations.",
      },
    ],
    keyTakeaway:
      "Topical arrangement made hadith easier to use for law, while al-Bukhari added an exceptionally rigorous authentic collection.",
    sourceTranscript: "../../../../HAD/U22.md",
  },
  {
    id: 23,
    lessonId: 23,
    title: "Al-Bukhari, Muslim ibn al-Hajjaj, and Abu Dawud",
    slug: "lecture-23",
    url: "",
    summary:
      "This lecture completes the profile of Muhammad ibn Isma'il al-Bukhari, introduces Muslim ibn al-Hajjaj and Sahih Muslim, and then turns to Abu Dawud al-Sijistani and Sunan Abi Dawud. It compares their aims: the Sahihayn prioritize authenticity, while Abu Dawud focuses especially on reports used in legal reasoning.",
    learningSections: [
      {
        title: "Sahih al-Bukhari",
        body: "Al-Bukhari's collection combines rigorous chains with legally suggestive chapter headings and repeated reports placed under different topics. Its repetitions often expose distinct routes or interpretive uses.",
      },
      {
        title: "Sahih Muslim",
        body: "Muslim ibn al-Hajjaj arranges the routes and wordings of a report together more consistently, making comparison easier. His Sahih follows al-Bukhari in overall rank while displaying a different editorial method.",
      },
      {
        title: "The Sahihayn",
        body: "Sahih al-Bukhari and Sahih Muslim are called the Sahihayn. Reports found in both works receive special recognition, but each compiler also includes authentic material absent from the other. Their differences reflect selection and method, not a simple contradiction in standards.",
      },
      {
        title: "Sunan Abi Dawud",
        body: "Abu Dawud al-Sijistani concentrates on hadith relevant to legal rulings and includes reports of more than one grade, often commenting on serious weakness. For legal coverage after the Sahihayn, the lecture gives Sunan Abi Dawud particular importance.",
      },
    ],
    objectives: ["Explain sahih al-Bukhari.", "Explain sahih Muslim.", "Explain sahihayn."],
    coreTerms: ["Sahih al-Bukhari", "Sahih Muslim", "Sahihayn", "Sunan Abi Dawud"],
    misconception:
      "Al-Bukhari, Muslim, and Abu Dawud are not interchangeable databases; each selected and organized reports for a distinct purpose.",
    comparison: {
      title: "Three collection methods",
      columns: ["Collection", "Purpose", "Reading implication"],
      rows: [
        [
          "Sahih al-Bukhari",
          "Rigorous selection with juristic headings.",
          "Headings and repetition carry argument.",
        ],
        ["Sahih Muslim", "Rigorous selection with routes grouped.", "Compare variants together."],
        [
          "Sunan Abi Dawud",
          "Legal evidence for jurists.",
          "Reports vary according to method and commentary.",
        ],
      ],
    },
    workedCase: {
      title: "A report in a Sunan book",
      prompt:
        "A student says every report in Sunan Abi Dawud is sahih because the book is canonical. What should be examined?",
      analysis:
        "Study Abu Dawud's purpose and comments, the route and variants, and critics' grades. Canonical importance is not one grade for every report.",
      principle: "Collection status never replaces report-level grading.",
    },
    keywords: ["sahih", "bukhari", "muslim", "sahihayn", "sunan", "dawud"],
    cards: [
      {
        id: "had-23-card-1",
        front: "What should you remember about “Sahih al-Bukhari”?",
        back: "Al-Bukhari's collection combines rigorous chains with legally suggestive chapter headings and repeated reports placed under different topics. Its repetitions often expose distinct routes or interpretive uses.",
        source: "HAD transcript · Unit 23",
        tags: ["sahih", "al", "bukhari"],
      },
      {
        id: "had-23-card-2",
        front: "What should you remember about “Sahih Muslim”?",
        back: "Muslim ibn al-Hajjaj arranges the routes and wordings of a report together more consistently, making comparison easier. His Sahih follows al-Bukhari in overall rank while displaying a different editorial method.",
        source: "HAD transcript · Unit 23",
        tags: ["sahih", "muslim"],
      },
      {
        id: "had-23-card-3",
        front: "What should you remember about “The Sahihayn”?",
        back: "Sahih al-Bukhari and Sahih Muslim are called the Sahihayn. Reports found in both works receive special recognition, but each compiler also includes authentic material absent from the other. Their differences reflect selection and method, not a simple contradiction in standards.",
        source: "HAD transcript · Unit 23",
        tags: ["the", "sahihayn"],
      },
      {
        id: "had-23-card-4",
        front: "What should you remember about “Sunan Abi Dawud”?",
        back: "Abu Dawud al-Sijistani concentrates on hadith relevant to legal rulings and includes reports of more than one grade, often commenting on serious weakness. For legal coverage after the Sahihayn, the lecture gives Sunan Abi Dawud particular importance.",
        source: "HAD transcript · Unit 23",
        tags: ["sunan", "abi", "dawud"],
      },
    ],
    quiz: [
      {
        id: "had-23-q1",
        question:
          "Which Module 23 concept is best described here: Al-Bukhari's collection combines rigorous chains with legally suggestive chapter headings and repeated reports placed under different topics.",
        options: ["Sunan Abi Dawud", "Sahih al-Bukhari", "Sahih Muslim", "The Sahihayn"],
        correct: 1,
        explanation:
          "This describes “Sahih al-Bukhari.” Al-Bukhari's collection combines rigorous chains with legally suggestive chapter headings and repeated reports placed under different topics. Its repetitions often expose distinct routes or interpretive uses.",
      },
      {
        id: "had-23-q2",
        question:
          "Which Module 23 concept is best described here: Muslim ibn al-Hajjaj arranges the routes and wordings of a report together more consistently, making comparison easier.",
        options: ["Sahih al-Bukhari", "Sahih Muslim", "The Sahihayn", "Sunan Abi Dawud"],
        correct: 1,
        explanation:
          "This describes “Sahih Muslim.” Muslim ibn al-Hajjaj arranges the routes and wordings of a report together more consistently, making comparison easier. His Sahih follows al-Bukhari in overall rank while displaying a different editorial method.",
      },
      {
        id: "had-23-q3",
        question:
          "Which Module 23 concept is best described here: Sahih al-Bukhari and Sahih Muslim are called the Sahihayn.",
        options: ["Sahih Muslim", "The Sahihayn", "Sunan Abi Dawud", "Sahih al-Bukhari"],
        correct: 1,
        explanation:
          "This describes “The Sahihayn.” Sahih al-Bukhari and Sahih Muslim are called the Sahihayn. Reports found in both works receive special recognition, but each compiler also includes authentic material absent from the other. Their differences reflect selection and method, not a simple contradiction in standards.",
      },
      {
        id: "had-23-q4",
        question:
          "Which Module 23 concept is best described here: Abu Dawud al-Sijistani concentrates on hadith relevant to legal rulings and includes reports of more than one grade, often commenting on serious weakness.",
        options: ["The Sahihayn", "Sunan Abi Dawud", "Sahih al-Bukhari", "Sahih Muslim"],
        correct: 1,
        explanation:
          "This describes “Sunan Abi Dawud.” Abu Dawud al-Sijistani concentrates on hadith relevant to legal rulings and includes reports of more than one grade, often commenting on serious weakness. For legal coverage after the Sahihayn, the lecture gives Sunan Abi Dawud particular importance.",
      },
    ],
    keyTakeaway:
      "The major collections differ in purpose and organization, so their contents must be read according to each compiler's method.",
    sourceTranscript: "../../../../HAD/U23.md",
  },
  {
    id: 24,
    lessonId: 24,
    title: "Jami al-Tirmidhi and the Sunan Works of al-Nasa'i",
    slug: "lecture-24",
    url: "",
    summary:
      "This lecture studies Muhammad ibn Isa al-Tirmidhi's comprehensive Jami al-Tirmidhi and begins the profile of Ahmad ibn Shu'ayb al-Nasa'i. It highlights al-Tirmidhi's grading and documentation of juristic practice, then distinguishes al-Nasa'i's larger al-Sunan al-Kubra from the selected al-Sunan al-Sughra.",
    learningSections: [
      {
        title: "The scope of Jami al-Tirmidhi",
        body: "Al-Tirmidhi includes legal rulings, manners, virtues, history, and other subjects, so his work is a jami rather than only a legal sunan. It transmits much of the hadith evidence used by jurists.",
      },
      {
        title: "A distinctive critical method",
        body: "Al-Tirmidhi frequently grades reports, identifies unfamiliar routes, names defects, and states which jurists acted on a hadith. This makes the collection an accessible bridge between narration and legal disagreement.",
      },
      {
        title: "Ahmad ibn Shu'ayb al-Nasa'i",
        body: "Ahmad ibn Shu'ayb al-Nasa'i studied hadith and Qur'anic recitation, traveled widely, and became known for sharp criticism of narrators. His expertise gave his collection a high reputation among the four Sunan books.",
      },
      {
        title: "Al-Sunan al-Kubra and al-Sunan al-Sughra",
        body: "Al-Nasa'i's work is strongly legal in arrangement. His larger al-Sunan al-Kubra must be distinguished from the selected al-Sunan al-Sughra, also known as al-Mujtaba and commonly circulated as Sunan al-Nasa'i.",
      },
    ],
    objectives: [
      "Explain scope of Jami al-Tirmidhi.",
      "Explain distinctive critical method.",
      "Explain ahmad ibn Shu'ayb al-Nasa'i.",
    ],
    coreTerms: [
      "jami",
      "Jami al-Tirmidhi",
      "hasan sahih",
      "al-Sunan al-Kubra",
      "al-Sunan al-Sughra",
    ],
    misconception:
      "Al-Tirmidhi's and al-Nasa'i's works are not equivalent lists; their commentary, selection, arrangement, and purposes differ.",
    comparison: {
      title: "Al-Tirmidhi and al-Nasa'i",
      columns: ["Dimension", "Jami al-Tirmidhi", "Al-Nasa'i's Sunan works"],
      rows: [
        [
          "Contribution",
          "Grades, route notes, and juristic practice.",
          "Stringent criticism and legal selection.",
        ],
        [
          "Architecture",
          "A broad jami extending beyond legal chapters.",
          "Al-Sunan al-Kubra and its selected al-Sunan al-Sughra.",
        ],
        [
          "Caution",
          "Read hasan sahih within al-Tirmidhi's method.",
          "Do not silently identify the larger and selected forms.",
        ],
      ],
    },
    workedCase: {
      title: "A grade without its commentary",
      prompt:
        "A reader quotes al-Tirmidhi's grade but ignores comments on other routes and juristic practice. What is lost?",
      analysis:
        "The label belongs to a larger analysis of routes, narrators, and scholarly use. Extracting it alone flattens the compiler's method.",
      principle: "Read technical labels with their methodological context.",
    },
    keywords: ["scope", "jami", "tirmidhi", "distinctive", "critical", "method", "ahmad", "shuayb"],
    cards: [
      {
        id: "had-24-card-1",
        front: "What should you remember about “The scope of Jami al-Tirmidhi”?",
        back: "Al-Tirmidhi includes legal rulings, manners, virtues, history, and other subjects, so his work is a jami rather than only a legal sunan. It transmits much of the hadith evidence used by jurists.",
        source: "HAD transcript · Unit 24",
        tags: ["the", "scope", "of", "jami"],
      },
      {
        id: "had-24-card-2",
        front: "What should you remember about “A distinctive critical method”?",
        back: "Al-Tirmidhi frequently grades reports, identifies unfamiliar routes, names defects, and states which jurists acted on a hadith. This makes the collection an accessible bridge between narration and legal disagreement.",
        source: "HAD transcript · Unit 24",
        tags: ["a", "distinctive", "critical", "method"],
      },
      {
        id: "had-24-card-3",
        front: "What should you remember about “Ahmad ibn Shu'ayb al-Nasa'i”?",
        back: "Ahmad ibn Shu'ayb al-Nasa'i studied hadith and Qur'anic recitation, traveled widely, and became known for sharp criticism of narrators. His expertise gave his collection a high reputation among the four Sunan books.",
        source: "HAD transcript · Unit 24",
        tags: ["ahmad", "ibn", "shuayb", "al"],
      },
      {
        id: "had-24-card-4",
        front: "What should you remember about “Al-Sunan al-Kubra and al-Sunan al-Sughra”?",
        back: "Al-Nasa'i's work is strongly legal in arrangement. His larger al-Sunan al-Kubra must be distinguished from the selected al-Sunan al-Sughra, also known as al-Mujtaba and commonly circulated as Sunan al-Nasa'i.",
        source: "HAD transcript · Unit 24",
        tags: ["al", "sunan", "al", "kubra"],
      },
    ],
    quiz: [
      {
        id: "had-24-q1",
        question:
          "Which Module 24 concept is best described here: Al-Tirmidhi includes legal rulings, manners, virtues, history, and other subjects, so his work is a jami rather than only a legal sunan.",
        options: [
          "The scope of Jami al-Tirmidhi",
          "A distinctive critical method",
          "Ahmad ibn Shu'ayb al-Nasa'i",
          "Al-Sunan al-Kubra and al-Sunan al-Sughra",
        ],
        correct: 0,
        explanation:
          "This describes “The scope of Jami al-Tirmidhi.” Al-Tirmidhi includes legal rulings, manners, virtues, history, and other subjects, so his work is a jami rather than only a legal sunan. It transmits much of the hadith evidence used by jurists.",
      },
      {
        id: "had-24-q2",
        question:
          "Which Module 24 concept is best described here: Al-Tirmidhi frequently grades reports, identifies unfamiliar routes, names defects, and states which jurists acted on a hadith.",
        options: [
          "A distinctive critical method",
          "Ahmad ibn Shu'ayb al-Nasa'i",
          "Al-Sunan al-Kubra and al-Sunan al-Sughra",
          "The scope of Jami al-Tirmidhi",
        ],
        correct: 0,
        explanation:
          "This describes “A distinctive critical method.” Al-Tirmidhi frequently grades reports, identifies unfamiliar routes, names defects, and states which jurists acted on a hadith. This makes the collection an accessible bridge between narration and legal disagreement.",
      },
      {
        id: "had-24-q3",
        question:
          "Which Module 24 concept is best described here: Ahmad ibn Shu'ayb al-Nasa'i studied hadith and Qur'anic recitation, traveled widely, and became known for sharp criticism of narrators.",
        options: [
          "Ahmad ibn Shu'ayb al-Nasa'i",
          "Al-Sunan al-Kubra and al-Sunan al-Sughra",
          "The scope of Jami al-Tirmidhi",
          "A distinctive critical method",
        ],
        correct: 0,
        explanation:
          "This describes “Ahmad ibn Shu'ayb al-Nasa'i.” Ahmad ibn Shu'ayb al-Nasa'i studied hadith and Qur'anic recitation, traveled widely, and became known for sharp criticism of narrators. His expertise gave his collection a high reputation among the four Sunan books.",
      },
      {
        id: "had-24-q4",
        question:
          "Which Module 24 concept is best described here: Al-Nasa'i's work is strongly legal in arrangement.",
        options: [
          "Al-Sunan al-Kubra and al-Sunan al-Sughra",
          "The scope of Jami al-Tirmidhi",
          "A distinctive critical method",
          "Ahmad ibn Shu'ayb al-Nasa'i",
        ],
        correct: 0,
        explanation:
          "This describes “Al-Sunan al-Kubra and al-Sunan al-Sughra.” Al-Nasa'i's work is strongly legal in arrangement. His larger al-Sunan al-Kubra must be distinguished from the selected al-Sunan al-Sughra, also known as al-Mujtaba and commonly circulated as Sunan al-Nasa'i.",
      },
    ],
    keyTakeaway:
      "Al-Tirmidhi combines hadith with explicit critical and legal commentary, while al-Nasa'i is noted for stringent narrator criticism and two distinct Sunan forms.",
    sourceTranscript: "../../../../HAD/U24.md",
  },
  {
    id: 25,
    lessonId: 25,
    title: "Al-Nasa'i, Ibn Majah, and the Kutub al-Sittah",
    slug: "lecture-25",
    url: "",
    summary:
      "This lecture completes the study of Ahmad ibn Shu'ayb al-Nasa'i, introduces Muhammad ibn Yazid Ibn Majah and Sunan Ibn Majah, and explains how the Kutub al-Sittah came to be recognized. Canonical status developed historically and does not make every individual report equally authentic.",
    learningSections: [
      {
        title: "Al-Nasa'i's critical standing",
        body: "Al-Nasa'i is often regarded as especially strict among the Sunan compilers. His evaluations, arrangement, and limited use of weak narrators give al-Sunan al-Sughra, commonly called Sunan al-Nasa'i, a strong place after the Sahihayn.",
      },
      {
        title: "Sunan Ibn Majah",
        body: "Muhammad ibn Yazid Ibn Majah's Sunan contributes reports not found in the other five major books, but it also contains weak and some severely criticized material. Its value includes these additional routes and chapters, not a blanket claim of authenticity.",
      },
      {
        title: "How the six-book canon formed",
        body: "Earlier lists sometimes gave another work the sixth position. Recognition of Ibn Majah as the sixth book became established later, illustrating that the familiar canon is the product of scholarly reception over time.",
      },
      {
        title: "Canon and criticism",
        body: "Calling the works Kutub al-Sittah identifies their central place in Sunni hadith study. It does not erase the different aims of their compilers or replace report-level grading of each chain and wording.",
      },
    ],
    objectives: [
      "Explain al-Nasa'i's critical standing.",
      "Explain sunan Ibn Majah.",
      "Explain how the six-book canon formed.",
    ],
    coreTerms: ["al-Sunan al-Sughra", "Sunan Ibn Majah", "Kutub al-Sittah", "canonization"],
    misconception:
      "The Kutub al-Sittah are foundational references, but canonization does not make every report in all six books equally authentic.",
    comparison: {
      title: "The six books",
      columns: ["Group", "Role", "Caution"],
      rows: [
        ["Sahihayn", "Rigorous sahih collections.", "Routes and interpretation still need study."],
        ["Four Sunan", "Distinct legal collections.", "Reports carry different grades."],
        ["Six-book canon", "A shared reference set.", "Importance is not a blanket grade."],
      ],
    },
    workedCase: {
      title: "Canonical book, canonical grade",
      prompt:
        "A report appears only in Ibn Majah. Is it automatically sahih because Ibn Majah is one of the six?",
      analysis:
        "No. The chain and text require normal grading. Canon membership makes the book important, but its reports have varied strengths.",
      principle: "Canon membership guides research; it does not suspend criticism.",
    },
    keywords: ["nasais", "critical", "standing", "sunan", "majah", "book", "canon", "formed"],
    cards: [
      {
        id: "had-25-card-1",
        front: "What should you remember about “Al-Nasa'i's critical standing”?",
        back: "Al-Nasa'i is often regarded as especially strict among the Sunan compilers. His evaluations, arrangement, and limited use of weak narrators give al-Sunan al-Sughra, commonly called Sunan al-Nasa'i, a strong place after the Sahihayn.",
        source: "HAD transcript · Unit 25",
        tags: ["al", "nasais", "critical", "standing"],
      },
      {
        id: "had-25-card-2",
        front: "What should you remember about “Sunan Ibn Majah”?",
        back: "Muhammad ibn Yazid Ibn Majah's Sunan contributes reports not found in the other five major books, but it also contains weak and some severely criticized material. Its value includes these additional routes and chapters, not a blanket claim of authenticity.",
        source: "HAD transcript · Unit 25",
        tags: ["sunan", "ibn", "majah"],
      },
      {
        id: "had-25-card-3",
        front: "What should you remember about “How the six-book canon formed”?",
        back: "Earlier lists sometimes gave another work the sixth position. Recognition of Ibn Majah as the sixth book became established later, illustrating that the familiar canon is the product of scholarly reception over time.",
        source: "HAD transcript · Unit 25",
        tags: ["how", "the", "six", "book"],
      },
      {
        id: "had-25-card-4",
        front: "What should you remember about “Canon and criticism”?",
        back: "Calling the works Kutub al-Sittah identifies their central place in Sunni hadith study. It does not erase the different aims of their compilers or replace report-level grading of each chain and wording.",
        source: "HAD transcript · Unit 25",
        tags: ["canon", "and", "criticism"],
      },
    ],
    quiz: [
      {
        id: "had-25-q1",
        question:
          "Which Module 25 concept is best described here: Al-Nasa'i is often regarded as especially strict among the Sunan compilers.",
        options: [
          "Sunan Ibn Majah",
          "How the six-book canon formed",
          "Canon and criticism",
          "Al-Nasa'i's critical standing",
        ],
        correct: 3,
        explanation:
          "This describes “Al-Nasa'i's critical standing.” Al-Nasa'i is often regarded as especially strict among the Sunan compilers. His evaluations, arrangement, and limited use of weak narrators give al-Sunan al-Sughra, commonly called Sunan al-Nasa'i, a strong place after the Sahihayn.",
      },
      {
        id: "had-25-q2",
        question:
          "Which Module 25 concept is best described here: Muhammad ibn Yazid Ibn Majah's Sunan contributes reports not found in the other five major books, but it also contains weak and some severely criticized material.",
        options: [
          "How the six-book canon formed",
          "Canon and criticism",
          "Al-Nasa'i's critical standing",
          "Sunan Ibn Majah",
        ],
        correct: 3,
        explanation:
          "This describes “Sunan Ibn Majah.” Muhammad ibn Yazid Ibn Majah's Sunan contributes reports not found in the other five major books, but it also contains weak and some severely criticized material. Its value includes these additional routes and chapters, not a blanket claim of authenticity.",
      },
      {
        id: "had-25-q3",
        question:
          "Which Module 25 concept is best described here: Earlier lists sometimes gave another work the sixth position.",
        options: [
          "Canon and criticism",
          "Al-Nasa'i's critical standing",
          "Sunan Ibn Majah",
          "How the six-book canon formed",
        ],
        correct: 3,
        explanation:
          "This describes “How the six-book canon formed.” Earlier lists sometimes gave another work the sixth position. Recognition of Ibn Majah as the sixth book became established later, illustrating that the familiar canon is the product of scholarly reception over time.",
      },
      {
        id: "had-25-q4",
        question:
          "Which Module 25 concept is best described here: Calling the works Kutub al-Sittah identifies their central place in Sunni hadith study.",
        options: [
          "Al-Nasa'i's critical standing",
          "Sunan Ibn Majah",
          "How the six-book canon formed",
          "Canon and criticism",
        ],
        correct: 3,
        explanation:
          "This describes “Canon and criticism.” Calling the works Kutub al-Sittah identifies their central place in Sunni hadith study. It does not erase the different aims of their compilers or replace report-level grading of each chain and wording.",
      },
    ],
    keyTakeaway:
      "The six books are foundational reference collections, but each report still carries the grade established by hadith criticism.",
    sourceTranscript: "../../../../HAD/U25.md",
  },
  {
    id: 26,
    lessonId: 26,
    title: "Sunan Methodology and Biographical Dictionaries",
    slug: "lecture-26",
    url: "",
    summary:
      "This lecture compares principles used by the four Sunan compilers and then introduces biographical dictionaries of the Companions. These reference works identify narrators, preserve their lives, and help researchers avoid mistaking later figures for Companions.",
    learningSections: [
      {
        title: "Different Sunan standards",
        body: "The four compilers differ in their use of weak reports, comments on defects, repetition, legal organization, and selection of narrators. A reader must know these principles before treating silence or inclusion as a grade.",
      },
      {
        title: "Why narrator biography matters",
        body: "Hadith criticism depends on identity. Similar names, nicknames, family relations, travel, and dates can determine whether a chain is connected and which individual a compiler intends.",
      },
      {
        title: "Dictionaries of the Companions",
        body: "Specialized works gather the biographies of people identified as Companions, including their lineage, encounters, narrations, and deaths. These works support both historical study and chain criticism.",
      },
      {
        title: "Ibn Hajar al-Asqalani's al-Isabah",
        body: "Ibn Hajar al-Asqalani's al-Isabah fi Tamyiz al-Sahabah is presented as a particularly comprehensive source. Its categories distinguish firmly established Companions from disputed or mistaken entries, helping correct earlier classifications.",
      },
    ],
    objectives: [
      "Explain different Sunan standards.",
      "Explain why narrator biography matters.",
      "Explain dictionaries of the Companions.",
    ],
    coreTerms: ["sunan", "biographical dictionary", "narrator identification", "al-Isabah"],
    misconception:
      "A compiler's silence, inclusion, or chapter placement can be interpreted only after learning that compiler's stated method.",
    comparison: {
      title: "Methods and biographical resources",
      columns: ["Resource", "Question", "Use"],
      rows: [
        ["Compiler method", "Why was material included?", "Interprets selection and terminology."],
        ["Sunan", "Which reports bear on legal chapters?", "Gathers evidence by compiler purpose."],
        [
          "Biographical dictionary",
          "Who was this narrator?",
          "Tests identity, chronology, and reliability.",
        ],
        [
          "City history",
          "How did local networks develop?",
          "Supplies contact and travel evidence.",
        ],
      ],
    },
    workedCase: {
      title: "Two narrators share a name",
      prompt:
        "A chain says 'Muhammad ibn Abdullah,' but several narrators had that name and different reliability. What comes first?",
      analysis:
        "Use teachers, students, location, dates, nisbah, and parallel chains to identify the person before applying a grade.",
      principle: "Narrator identification must precede narrator evaluation.",
    },
    keywords: [
      "different",
      "sunan",
      "standards",
      "narrator",
      "biography",
      "matters",
      "dictionaries",
      "companions",
    ],
    cards: [
      {
        id: "had-26-card-1",
        front: "What should you remember about “Different Sunan standards”?",
        back: "The four compilers differ in their use of weak reports, comments on defects, repetition, legal organization, and selection of narrators. A reader must know these principles before treating silence or inclusion as a grade.",
        source: "HAD transcript · Unit 26",
        tags: ["different", "sunan", "standards"],
      },
      {
        id: "had-26-card-2",
        front: "What should you remember about “Why narrator biography matters”?",
        back: "Hadith criticism depends on identity. Similar names, nicknames, family relations, travel, and dates can determine whether a chain is connected and which individual a compiler intends.",
        source: "HAD transcript · Unit 26",
        tags: ["why", "narrator", "biography", "matters"],
      },
      {
        id: "had-26-card-3",
        front: "What should you remember about “Dictionaries of the Companions”?",
        back: "Specialized works gather the biographies of people identified as Companions, including their lineage, encounters, narrations, and deaths. These works support both historical study and chain criticism.",
        source: "HAD transcript · Unit 26",
        tags: ["dictionaries", "of", "the", "companions"],
      },
      {
        id: "had-26-card-4",
        front: "What should you remember about “Ibn Hajar al-Asqalani's al-Isabah”?",
        back: "Ibn Hajar al-Asqalani's al-Isabah fi Tamyiz al-Sahabah is presented as a particularly comprehensive source. Its categories distinguish firmly established Companions from disputed or mistaken entries, helping correct earlier classifications.",
        source: "HAD transcript · Unit 26",
        tags: ["ibn", "hajar", "al", "asqalanis"],
      },
    ],
    quiz: [
      {
        id: "had-26-q1",
        question:
          "Which Module 26 concept is best described here: The four compilers differ in their use of weak reports, comments on defects, repetition, legal organization, and selection of narrators.",
        options: [
          "Dictionaries of the Companions",
          "Ibn Hajar al-Asqalani's al-Isabah",
          "Different Sunan standards",
          "Why narrator biography matters",
        ],
        correct: 2,
        explanation:
          "This describes “Different Sunan standards.” The four compilers differ in their use of weak reports, comments on defects, repetition, legal organization, and selection of narrators. A reader must know these principles before treating silence or inclusion as a grade.",
      },
      {
        id: "had-26-q2",
        question:
          "Which Module 26 concept is best described here: Hadith criticism depends on identity.",
        options: [
          "Ibn Hajar al-Asqalani's al-Isabah",
          "Different Sunan standards",
          "Why narrator biography matters",
          "Dictionaries of the Companions",
        ],
        correct: 2,
        explanation:
          "This describes “Why narrator biography matters.” Hadith criticism depends on identity. Similar names, nicknames, family relations, travel, and dates can determine whether a chain is connected and which individual a compiler intends.",
      },
      {
        id: "had-26-q3",
        question:
          "Which Module 26 concept is best described here: Specialized works gather the biographies of people identified as Companions, including their lineage, encounters, narrations, and deaths.",
        options: [
          "Different Sunan standards",
          "Why narrator biography matters",
          "Dictionaries of the Companions",
          "Ibn Hajar al-Asqalani's al-Isabah",
        ],
        correct: 2,
        explanation:
          "This describes “Dictionaries of the Companions.” Specialized works gather the biographies of people identified as Companions, including their lineage, encounters, narrations, and deaths. These works support both historical study and chain criticism.",
      },
      {
        id: "had-26-q4",
        question:
          "Which Module 26 concept is best described here: Ibn Hajar al-Asqalani's al-Isabah fi Tamyiz al-Sahabah is presented as a particularly comprehensive source.",
        options: [
          "Why narrator biography matters",
          "Dictionaries of the Companions",
          "Ibn Hajar al-Asqalani's al-Isabah",
          "Different Sunan standards",
        ],
        correct: 2,
        explanation:
          "This describes “Ibn Hajar al-Asqalani's al-Isabah.” Ibn Hajar al-Asqalani's al-Isabah fi Tamyiz al-Sahabah is presented as a particularly comprehensive source. Its categories distinguish firmly established Companions from disputed or mistaken entries, helping correct earlier classifications.",
      },
    ],
    keyTakeaway:
      "Collection methodology explains what a book contains, while biographical dictionaries explain who its narrators were.",
    sourceTranscript: "../../../../HAD/U26.md",
  },
  {
    id: 27,
    lessonId: 27,
    title: "City Histories and Women Scholars of Hadith",
    slug: "lecture-27",
    url: "",
    summary:
      "This lecture surveys biographical dictionaries organized by city or province, especially the histories of Baghdad and Damascus, then begins a major study of women in hadith transmission. The two topics show how biographical literature preserves both scholarly networks and critical judgments.",
    learningSections: [
      {
        title: "Biographies arranged by place",
        body: "Muslim scholars compiled dictionaries for narrators who lived in or visited important towns and provinces. These works record journeys, teachers, students, reliability judgments, and the intellectual history of each region.",
      },
      {
        title: "Al-Khatib and Tarikh Baghdad",
        body: "Al-Khatib al-Baghdadi's vast history records scholars connected with Baghdad and preserves extensive hadith-critical material. His own travels, learning, writings, and trials shaped one of the most important city histories.",
      },
      {
        title: "Ibn Asakir and Damascus",
        body: "Ibn Asakir's Tarikh Dimashq applies a similarly expansive model to Damascus and its visitors. Together, these works demonstrate how place-based biography can preserve a large portion of hadith history.",
      },
      {
        title: "Women from the earliest period",
        body: "Women transmitted hadith from the lifetime of Prophet Muhammad onward. Aishah bint Abi Bakr taught men and women, corrected misunderstandings, and combined narration with legal and interpretive expertise. Class or gender did not prevent recognized scholarly authority.",
      },
    ],
    objectives: [
      "Explain biographies arranged by place.",
      "Explain al-Khatib and Tarikh Baghdad.",
      "Explain ibn Asakir and Damascus.",
    ],
    coreTerms: ["tarikh", "Tarikh Baghdad", "Tarikh Dimashq", "rihlah fi talab al-ilm"],
    misconception:
      "Women's participation in hadith was not an isolated exception; regional histories and transmission records show recognized female teachers.",
    comparison: {
      title: "Sources for scholarly networks",
      columns: ["Source", "Information", "Value"],
      rows: [
        ["Tarikh", "Residents, visitors, and teachers.", "Maps regional networks."],
        [
          "Biographical dictionary",
          "Dates, teachers, students, and reputation.",
          "Tests chains and careers.",
        ],
        [
          "Ijazah and hearing records",
          "Who studied with whom.",
          "Makes teaching relationships visible.",
        ],
        [
          "Rihlah fi talab al-ilm accounts",
          "Travel for knowledge.",
          "Shows movement between regions.",
        ],
      ],
    },
    workedCase: {
      title: "A woman in an isnad",
      prompt:
        "A researcher assumes a female narrator must have been only a copyist. How should this be checked?",
      analysis:
        "Consult biographies, hearing records, ijazahs, and students' chains. Her role must be established from transmission evidence, not assumptions.",
      principle: "Reconstruct scholarly roles from documented networks.",
    },
    keywords: [
      "biographies",
      "arranged",
      "place",
      "khatib",
      "tarikh",
      "baghdad",
      "asakir",
      "damascus",
    ],
    cards: [
      {
        id: "had-27-card-1",
        front: "What should you remember about “Biographies arranged by place”?",
        back: "Muslim scholars compiled dictionaries for narrators who lived in or visited important towns and provinces. These works record journeys, teachers, students, reliability judgments, and the intellectual history of each region.",
        source: "HAD transcript · Unit 27",
        tags: ["biographies", "arranged", "by", "place"],
      },
      {
        id: "had-27-card-2",
        front: "What should you remember about “Al-Khatib and Tarikh Baghdad”?",
        back: "Al-Khatib al-Baghdadi's vast history records scholars connected with Baghdad and preserves extensive hadith-critical material. His own travels, learning, writings, and trials shaped one of the most important city histories.",
        source: "HAD transcript · Unit 27",
        tags: ["al", "khatib", "and", "tarikh"],
      },
      {
        id: "had-27-card-3",
        front: "What should you remember about “Ibn Asakir and Damascus”?",
        back: "Ibn Asakir's Tarikh Dimashq applies a similarly expansive model to Damascus and its visitors. Together, these works demonstrate how place-based biography can preserve a large portion of hadith history.",
        source: "HAD transcript · Unit 27",
        tags: ["ibn", "asakir", "and", "damascus"],
      },
      {
        id: "had-27-card-4",
        front: "What should you remember about “Women from the earliest period”?",
        back: "Women transmitted hadith from the lifetime of Prophet Muhammad onward. Aishah bint Abi Bakr taught men and women, corrected misunderstandings, and combined narration with legal and interpretive expertise. Class or gender did not prevent recognized scholarly authority.",
        source: "HAD transcript · Unit 27",
        tags: ["women", "from", "the", "earliest"],
      },
    ],
    quiz: [
      {
        id: "had-27-q1",
        question:
          "Which Module 27 concept is best described here: Muslim scholars compiled dictionaries for narrators who lived in or visited important towns and provinces.",
        options: [
          "Women from the earliest period",
          "Biographies arranged by place",
          "Al-Khatib and Tarikh Baghdad",
          "Ibn Asakir and Damascus",
        ],
        correct: 1,
        explanation:
          "This describes “Biographies arranged by place.” Muslim scholars compiled dictionaries for narrators who lived in or visited important towns and provinces. These works record journeys, teachers, students, reliability judgments, and the intellectual history of each region.",
      },
      {
        id: "had-27-q2",
        question:
          "Which Module 27 concept is best described here: Al-Khatib al-Baghdadi's vast history records scholars connected with Baghdad and preserves extensive hadith-critical material.",
        options: [
          "Biographies arranged by place",
          "Al-Khatib and Tarikh Baghdad",
          "Ibn Asakir and Damascus",
          "Women from the earliest period",
        ],
        correct: 1,
        explanation:
          "This describes “Al-Khatib and Tarikh Baghdad.” Al-Khatib al-Baghdadi's vast history records scholars connected with Baghdad and preserves extensive hadith-critical material. His own travels, learning, writings, and trials shaped one of the most important city histories.",
      },
      {
        id: "had-27-q3",
        question:
          "Which Module 27 concept is best described here: Ibn Asakir's Tarikh Dimashq applies a similarly expansive model to Damascus and its visitors.",
        options: [
          "Al-Khatib and Tarikh Baghdad",
          "Ibn Asakir and Damascus",
          "Women from the earliest period",
          "Biographies arranged by place",
        ],
        correct: 1,
        explanation:
          "This describes “Ibn Asakir and Damascus.” Ibn Asakir's Tarikh Dimashq applies a similarly expansive model to Damascus and its visitors. Together, these works demonstrate how place-based biography can preserve a large portion of hadith history.",
      },
      {
        id: "had-27-q4",
        question:
          "Which Module 27 concept is best described here: Women transmitted hadith from the lifetime of Prophet Muhammad onward.",
        options: [
          "Ibn Asakir and Damascus",
          "Women from the earliest period",
          "Biographies arranged by place",
          "Al-Khatib and Tarikh Baghdad",
        ],
        correct: 1,
        explanation:
          "This describes “Women from the earliest period.” Women transmitted hadith from the lifetime of Prophet Muhammad onward. Aishah bint Abi Bakr taught men and women, corrected misunderstandings, and combined narration with legal and interpretive expertise. Class or gender did not prevent recognized scholarly authority.",
      },
    ],
    keyTakeaway:
      "Regional dictionaries map hadith networks, and women were integral transmitters and teachers from the earliest generations.",
    sourceTranscript: "../../../../HAD/U27.md",
  },
  {
    id: 28,
    lessonId: 28,
    title: "Women Hadith Scholars Across the Centuries",
    slug: "lecture-28",
    url: "",
    summary:
      "This lecture continues the history of women hadith scholars from the early centuries into the later period. It records prominent teachers of major collections, explains how family education, travel, and ijazah supported their scholarship, and reflects on the later decline of women's participation.",
    learningSections: [
      {
        title: "Authority in the middle centuries",
        body: "Karimah al-Marwaziyyah became a respected transmitter of Sahih al-Bukhari whose recension was sought by leading scholars. The lecture also names Zaynab [verify full identity]; the source does not yet establish which woman scholar this refers to.",
      },
      {
        title: "Families, travel, and public teaching",
        body: "Fathers and scholarly families educated daughters, women traveled for hadith, received ijazah, and taught both male and female students in public lessons. Honorific titles in biographical works record the esteem in which these teachers were held.",
      },
      {
        title: "A long but changing tradition",
        body: "The lecture names female traditionalists across many centuries, including scholars in Syria, Makkah, and other centers. Numbers appear to decline in later periods, but important women continued to teach and preserve collections.",
      },
      {
        title: "Rebuilding opportunities for women",
        body: "The lecturer calls for serious educational structures, suitable teaching spaces, and support from both men and women. Communities need qualified women in hadith and other fields, just as they need female expertise in areas such as medicine.",
      },
    ],
    objectives: [
      "Explain authority in the middle centuries.",
      "Explain families, travel, and public teaching.",
      "Explain long but changing tradition.",
    ],
    coreTerms: ["women hadith scholars", "ijazah", "Karimah al-Marwaziyyah", "public teaching"],
    misconception:
      "Reduced visibility of women in some later institutions should not be projected backward as though women never held sustained hadith authority.",
    comparison: {
      title: "Participation and visibility",
      columns: ["Dimension", "Evidence", "Question"],
      rows: [
        [
          "Transmission",
          "Women appear as teachers in isnads.",
          "How many routes preserve their authority?",
        ],
        ["Teaching", "Scholars traveled to hear from women.", "What did they transmit?"],
        [
          "Recognition",
          "Biographies praise precision and longevity.",
          "How did reputation shape demand?",
        ],
        ["Later decline", "Records show reduced access.", "Which conditions explain the shift?"],
      ],
    },
    workedCase: {
      title: "Silence in a modern summary",
      prompt:
        "A textbook names only male scholars, so a reader concludes women played no serious role. What should be consulted?",
      analysis:
        "Check biographies, city histories, ijazahs, manuscript hearing notes, and isnads. A selective summary is not the historical record.",
      principle: "Absence from a summary is not evidence of historical absence.",
    },
    keywords: [
      "authority",
      "middle",
      "centuries",
      "families",
      "travel",
      "public",
      "teaching",
      "long",
    ],
    cards: [
      {
        id: "had-28-card-1",
        front: "What should you remember about “Authority in the middle centuries”?",
        back: "Karimah al-Marwaziyyah became a respected transmitter of Sahih al-Bukhari whose recension was sought by leading scholars. The lecture also names Zaynab [verify full identity]; the source does not yet establish which woman scholar this refers to.",
        source: "HAD transcript · Unit 28",
        tags: ["authority", "in", "the", "middle"],
      },
      {
        id: "had-28-card-2",
        front: "What should you remember about “Families, travel, and public teaching”?",
        back: "Fathers and scholarly families educated daughters, women traveled for hadith, received ijazah, and taught both male and female students in public lessons. Honorific titles in biographical works record the esteem in which these teachers were held.",
        source: "HAD transcript · Unit 28",
        tags: ["families", "travel", "and", "public"],
      },
      {
        id: "had-28-card-3",
        front: "What should you remember about “A long but changing tradition”?",
        back: "The lecture names female traditionalists across many centuries, including scholars in Syria, Makkah, and other centers. Numbers appear to decline in later periods, but important women continued to teach and preserve collections.",
        source: "HAD transcript · Unit 28",
        tags: ["a", "long", "but", "changing"],
      },
      {
        id: "had-28-card-4",
        front: "What should you remember about “Rebuilding opportunities for women”?",
        back: "The lecturer calls for serious educational structures, suitable teaching spaces, and support from both men and women. Communities need qualified women in hadith and other fields, just as they need female expertise in areas such as medicine.",
        source: "HAD transcript · Unit 28",
        tags: ["rebuilding", "opportunities", "for", "women"],
      },
    ],
    quiz: [
      {
        id: "had-28-q1",
        question:
          "Which Module 28 concept is best described here: Karimah al-Marwaziyyah became a respected transmitter of Sahih al-Bukhari whose recension was sought by leading scholars.",
        options: [
          "Authority in the middle centuries",
          "Families, travel, and public teaching",
          "A long but changing tradition",
          "Rebuilding opportunities for women",
        ],
        correct: 0,
        explanation:
          "This describes “Authority in the middle centuries.” Karimah al-Marwaziyyah became a respected transmitter of Sahih al-Bukhari whose recension was sought by leading scholars. The lecture also names Zaynab [verify full identity]; the source does not yet establish which woman scholar this refers to.",
      },
      {
        id: "had-28-q2",
        question:
          "Which Module 28 concept is best described here: Fathers and scholarly families educated daughters, women traveled for hadith, received ijazah, and taught both male and female students in public lessons.",
        options: [
          "Families, travel, and public teaching",
          "A long but changing tradition",
          "Rebuilding opportunities for women",
          "Authority in the middle centuries",
        ],
        correct: 0,
        explanation:
          "This describes “Families, travel, and public teaching.” Fathers and scholarly families educated daughters, women traveled for hadith, received ijazah, and taught both male and female students in public lessons. Honorific titles in biographical works record the esteem in which these teachers were held.",
      },
      {
        id: "had-28-q3",
        question:
          "Which Module 28 concept is best described here: The lecture names female traditionalists across many centuries, including scholars in Syria, Makkah, and other centers.",
        options: [
          "A long but changing tradition",
          "Rebuilding opportunities for women",
          "Authority in the middle centuries",
          "Families, travel, and public teaching",
        ],
        correct: 0,
        explanation:
          "This describes “A long but changing tradition.” The lecture names female traditionalists across many centuries, including scholars in Syria, Makkah, and other centers. Numbers appear to decline in later periods, but important women continued to teach and preserve collections.",
      },
      {
        id: "had-28-q4",
        question:
          "Which Module 28 concept is best described here: The lecturer calls for serious educational structures, suitable teaching spaces, and support from both men and women.",
        options: [
          "Rebuilding opportunities for women",
          "Authority in the middle centuries",
          "Families, travel, and public teaching",
          "A long but changing tradition",
        ],
        correct: 0,
        explanation:
          "This describes “Rebuilding opportunities for women.” The lecturer calls for serious educational structures, suitable teaching spaces, and support from both men and women. Communities need qualified women in hadith and other fields, just as they need female expertise in areas such as medicine.",
      },
    ],
    keyTakeaway:
      "Women held recognized authority in hadith for centuries, and their decline in visibility reflects changing educational conditions rather than a lack of capacity.",
    sourceTranscript: "../../../../HAD/U28.md",
  },
  {
    id: 29,
    lessonId: 29,
    title: "Musa's Journey and the Ethics of Seeking Knowledge",
    slug: "lecture-29",
    url: "",
    summary:
      "This lecture uses the hadith of Musa and al-Khidr to teach humility, travel, patience, and proper conduct in seeking knowledge. It follows Musa from learning that another servant possessed knowledge he did not have to the conditions placed on their journey together.",
    learningSections: [
      {
        title: "Humility before greater knowledge",
        body: "When Musa is asked who is most knowledgeable, Allah teaches him that another servant possesses knowledge he has not been given. Even a great prophet responds by asking how to reach that teacher rather than treating his own rank as sufficient.",
      },
      {
        title: "Rihlah fi talab al-ilm",
        body: "Musa travels with his young companion to the meeting place of the two seas, using the fish as the appointed sign. This rihlah fi talab al-ilm demonstrates that valuable knowledge may require distance, fatigue, preparation, and service.",
      },
      {
        title: "Patience depends on understanding",
        body: "Al-Khidr warns that Musa will struggle to remain patient with actions whose reasons he does not know. The lecture connects this with patience in obedience, avoiding sin, enduring hardship, and dealing wisely with people.",
      },
      {
        title: "Promises and human will",
        body: "Musa says that al-Khidr will find him patient, if Allah wills. The lecture explains correct use of inshallah: human beings possess a real will and responsibility, but their will remains under Allah's will and cannot be used as an excuse for neglect.",
      },
    ],
    objectives: [
      "Explain humility before greater knowledge.",
      "Explain rihlah fi talab al-ilm.",
      "Explain patience depends on understanding.",
    ],
    coreTerms: ["Musa", "al-Khidr", "rihlah fi talab al-ilm", "inshallah"],
    misconception:
      "Humility in seeking knowledge is not passive doubt; it includes preparation, effort, patience, and learning from one who knows what you do not.",
    comparison: {
      title: "Disciplines of seeking knowledge",
      columns: ["Quality", "Appearance", "Failure corrected"],
      rows: [
        [
          "Humility",
          "Musa accepts another has knowledge he lacks.",
          "Assuming rank means knowing all.",
        ],
        [
          "Preparation",
          "Foundations and provisions precede the journey.",
          "Skipping prerequisites.",
        ],
        ["Patience", "Judgment waits for understanding.", "Premature objection."],
        [
          "Rihlah fi talab al-ilm",
          "Effort is made to reach a teacher.",
          "Expecting knowledge without sacrifice.",
        ],
      ],
    },
    workedCase: {
      title: "Skipping foundations",
      prompt:
        "A beginner ignores terminology but debates subtle narrator defects online. Which lesson from Musa's journey applies?",
      analysis:
        "Build methodological foundations under qualified guidance, accept an ordered curriculum, and recognize that effort and patience precede sound advanced judgment.",
      principle: "Pursue knowledge in a disciplined sequence.",
    },
    keywords: [
      "humility",
      "before",
      "greater",
      "knowledge",
      "rihlah",
      "talab",
      "patience",
      "depends",
    ],
    cards: [
      {
        id: "had-29-card-1",
        front: "What should you remember about “Humility before greater knowledge”?",
        back: "When Musa is asked who is most knowledgeable, Allah teaches him that another servant possesses knowledge he has not been given. Even a great prophet responds by asking how to reach that teacher rather than treating his own rank as sufficient.",
        source: "HAD transcript · Unit 29",
        tags: ["humility", "before", "greater", "knowledge"],
      },
      {
        id: "had-29-card-2",
        front: "What should you remember about “Rihlah fi talab al-ilm”?",
        back: "Musa travels with his young companion to the meeting place of the two seas, using the fish as the appointed sign. This rihlah fi talab al-ilm demonstrates that valuable knowledge may require distance, fatigue, preparation, and service.",
        source: "HAD transcript · Unit 29",
        tags: ["rihlah", "fi", "talab", "al"],
      },
      {
        id: "had-29-card-3",
        front: "What should you remember about “Patience depends on understanding”?",
        back: "Al-Khidr warns that Musa will struggle to remain patient with actions whose reasons he does not know. The lecture connects this with patience in obedience, avoiding sin, enduring hardship, and dealing wisely with people.",
        source: "HAD transcript · Unit 29",
        tags: ["patience", "depends", "on", "understanding"],
      },
      {
        id: "had-29-card-4",
        front: "What should you remember about “Promises and human will”?",
        back: "Musa says that al-Khidr will find him patient, if Allah wills. The lecture explains correct use of inshallah: human beings possess a real will and responsibility, but their will remains under Allah's will and cannot be used as an excuse for neglect.",
        source: "HAD transcript · Unit 29",
        tags: ["promises", "and", "human", "will"],
      },
    ],
    quiz: [
      {
        id: "had-29-q1",
        question:
          "Which Module 29 concept is best described here: When Musa is asked who is most knowledgeable, Allah teaches him that another servant possesses knowledge he has not been given.",
        options: [
          "Rihlah fi talab al-ilm",
          "Patience depends on understanding",
          "Promises and human will",
          "Humility before greater knowledge",
        ],
        correct: 3,
        explanation:
          "This describes “Humility before greater knowledge.” When Musa is asked who is most knowledgeable, Allah teaches him that another servant possesses knowledge he has not been given. Even a great prophet responds by asking how to reach that teacher rather than treating his own rank as sufficient.",
      },
      {
        id: "had-29-q2",
        question:
          "Which Module 29 concept is best described here: Musa travels with his young companion to the meeting place of the two seas, using the fish as the appointed sign.",
        options: [
          "Patience depends on understanding",
          "Promises and human will",
          "Humility before greater knowledge",
          "Rihlah fi talab al-ilm",
        ],
        correct: 3,
        explanation:
          "This describes “Rihlah fi talab al-ilm.” Musa travels with his young companion to the meeting place of the two seas, using the fish as the appointed sign. This rihlah fi talab al-ilm demonstrates that valuable knowledge may require distance, fatigue, preparation, and service.",
      },
      {
        id: "had-29-q3",
        question:
          "Which Module 29 concept is best described here: Al-Khidr warns that Musa will struggle to remain patient with actions whose reasons he does not know.",
        options: [
          "Promises and human will",
          "Humility before greater knowledge",
          "Rihlah fi talab al-ilm",
          "Patience depends on understanding",
        ],
        correct: 3,
        explanation:
          "This describes “Patience depends on understanding.” Al-Khidr warns that Musa will struggle to remain patient with actions whose reasons he does not know. The lecture connects this with patience in obedience, avoiding sin, enduring hardship, and dealing wisely with people.",
      },
      {
        id: "had-29-q4",
        question:
          "Which Module 29 concept is best described here: Musa says that al-Khidr will find him patient, if Allah wills.",
        options: [
          "Humility before greater knowledge",
          "Rihlah fi talab al-ilm",
          "Patience depends on understanding",
          "Promises and human will",
        ],
        correct: 3,
        explanation:
          "This describes “Promises and human will.” Musa says that al-Khidr will find him patient, if Allah wills. The lecture explains correct use of inshallah: human beings possess a real will and responsibility, but their will remains under Allah's will and cannot be used as an excuse for neglect.",
      },
    ],
    keyTakeaway:
      "True scholarship requires humility, effort, patience, foundational learning, and recognition that Allah distributes knowledge as He wills.",
    sourceTranscript: "../../../../HAD/U29.md",
  },
  {
    id: 30,
    lessonId: 30,
    title: "The Lessons of Musa and al-Khidr",
    slug: "lecture-30",
    url: "",
    summary:
      "The final lecture completes the journey of Musa and al-Khidr through the incidents of the ship, the boy, and the wall. Their explanations reveal the limits of immediate judgment and lead into closing advice about humility, sincerity, revision, and using knowledge to remove ignorance.",
    learningSections: [
      {
        title: "The condition of companionship",
        body: "Al-Khidr permits Musa to accompany him on the condition that Musa not question an action until its explanation is given. The agreement teaches respect for a teacher's method while preserving the learner's eventual right to understand.",
      },
      {
        title: "The ship, the boy, and the wall",
        body: "Al-Khidr damages a poor family's ship, kills a boy, and repairs a wall without payment. Judged only by outward appearance, each act troubles Musa; the sequence demonstrates how incomplete information shapes immediate conclusions.",
      },
      {
        title: "The hidden wisdom explained",
        body: "The damaged ship is protected from a ruler who seizes sound vessels. The boy's believing parents are protected from future grief and given a better replacement. The wall preserves the treasure of two orphans because of their father's righteousness.",
      },
      {
        title: "Closing counsel for students",
        body: "Human knowledge is tiny beside Allah's knowledge. Students should be humble, sincere, punctual, disciplined in revision, and committed to practice. Certificates have value, but the greater purpose is removing ignorance from oneself and benefiting one's community.",
      },
    ],
    objectives: [
      "Explain condition of companionship.",
      "Explain ship, the boy, and the wall.",
      "Explain hidden wisdom explained.",
    ],
    coreTerms: ["Musa", "al-Khidr", "scholarly restraint", "sincerity"],
    misconception:
      "Suspending judgment while evidence is incomplete is not blind obedience; it is restraint until the learner understands the evidence and full event.",
    comparison: {
      title: "Three events and hidden wisdom",
      columns: ["Event", "Appearance", "Wisdom disclosed"],
      rows: [
        ["Damaged boat", "Harm to poor owners.", "A defect protected it from confiscation."],
        [
          "Death of the boy",
          "An unbearable loss.",
          "Revelation disclosed future harm and replacement.",
        ],
        [
          "Repaired wall",
          "Unpaid work for an inhospitable town.",
          "It preserved an orphaned treasure.",
        ],
      ],
    },
    workedCase: {
      title: "Judging before explanation",
      prompt:
        "A learner meets a sound text that conflicts with an assumption and immediately calls it unreasonable. What does Musa's story teach?",
      analysis:
        "Verify the text, acknowledge limited understanding, gather context, and seek qualified explanation. This teaches restraint, not acceptance of false evidence or imitation of al-Khidr's revealed actions.",
      principle: "Verify first, understand patiently, and separate revelation from speculation.",
    },
    keywords: [
      "condition",
      "companionship",
      "ship",
      "wall",
      "hidden",
      "wisdom",
      "explained",
      "closing",
    ],
    cards: [
      {
        id: "had-30-card-1",
        front: "What should you remember about “The condition of companionship”?",
        back: "Al-Khidr permits Musa to accompany him on the condition that Musa not question an action until its explanation is given. The agreement teaches respect for a teacher's method while preserving the learner's eventual right to understand.",
        source: "HAD transcript · Unit 30",
        tags: ["the", "condition", "of", "companionship"],
      },
      {
        id: "had-30-card-2",
        front: "What should you remember about “The ship, the boy, and the wall”?",
        back: "Al-Khidr damages a poor family's ship, kills a boy, and repairs a wall without payment. Judged only by outward appearance, each act troubles Musa; the sequence demonstrates how incomplete information shapes immediate conclusions.",
        source: "HAD transcript · Unit 30",
        tags: ["the", "ship", "the", "boy"],
      },
      {
        id: "had-30-card-3",
        front: "What should you remember about “The hidden wisdom explained”?",
        back: "The damaged ship is protected from a ruler who seizes sound vessels. The boy's believing parents are protected from future grief and given a better replacement. The wall preserves the treasure of two orphans because of their father's righteousness.",
        source: "HAD transcript · Unit 30",
        tags: ["the", "hidden", "wisdom", "explained"],
      },
      {
        id: "had-30-card-4",
        front: "What should you remember about “Closing counsel for students”?",
        back: "Human knowledge is tiny beside Allah's knowledge. Students should be humble, sincere, punctual, disciplined in revision, and committed to practice. Certificates have value, but the greater purpose is removing ignorance from oneself and benefiting one's community.",
        source: "HAD transcript · Unit 30",
        tags: ["closing", "counsel", "for", "students"],
      },
    ],
    quiz: [
      {
        id: "had-30-q1",
        question:
          "Which Module 30 concept is best described here: Al-Khidr permits Musa to accompany him on the condition that Musa not question an action until its explanation is given.",
        options: [
          "The hidden wisdom explained",
          "Closing counsel for students",
          "The condition of companionship",
          "The ship, the boy, and the wall",
        ],
        correct: 2,
        explanation:
          "This describes “The condition of companionship.” Al-Khidr permits Musa to accompany him on the condition that Musa not question an action until its explanation is given. The agreement teaches respect for a teacher's method while preserving the learner's eventual right to understand.",
      },
      {
        id: "had-30-q2",
        question:
          "Which Module 30 concept is best described here: Al-Khidr damages a poor family's ship, kills a boy, and repairs a wall without payment.",
        options: [
          "Closing counsel for students",
          "The condition of companionship",
          "The ship, the boy, and the wall",
          "The hidden wisdom explained",
        ],
        correct: 2,
        explanation:
          "This describes “The ship, the boy, and the wall.” Al-Khidr damages a poor family's ship, kills a boy, and repairs a wall without payment. Judged only by outward appearance, each act troubles Musa; the sequence demonstrates how incomplete information shapes immediate conclusions.",
      },
      {
        id: "had-30-q3",
        question:
          "Which Module 30 concept is best described here: The damaged ship is protected from a ruler who seizes sound vessels.",
        options: [
          "The condition of companionship",
          "The ship, the boy, and the wall",
          "The hidden wisdom explained",
          "Closing counsel for students",
        ],
        correct: 2,
        explanation:
          "This describes “The hidden wisdom explained.” The damaged ship is protected from a ruler who seizes sound vessels. The boy's believing parents are protected from future grief and given a better replacement. The wall preserves the treasure of two orphans because of their father's righteousness.",
      },
      {
        id: "had-30-q4",
        question:
          "Which Module 30 concept is best described here: Human knowledge is tiny beside Allah's knowledge.",
        options: [
          "The ship, the boy, and the wall",
          "The hidden wisdom explained",
          "Closing counsel for students",
          "The condition of companionship",
        ],
        correct: 2,
        explanation:
          "This describes “Closing counsel for students.” Human knowledge is tiny beside Allah's knowledge. Students should be humble, sincere, punctual, disciplined in revision, and committed to practice. Certificates have value, but the greater purpose is removing ignorance from oneself and benefiting one's community.",
      },
    ],
    keyTakeaway:
      "Scholarly restraint means suspending hasty judgment while evidence is incomplete, then pursuing knowledge sincerely enough to practice and teach it.",
    sourceTranscript: "../../../../HAD/U30.md",
  },
];

export const glossary: GlossaryEntry[] = [
  {
    term: "Hadith",
    arabic: "",
    definition: "A transmitted report preserving what is attributed to the Prophet ﷺ.",
    relatedLessons: [1, 2],
  },
  {
    term: "Sunnah",
    arabic: "",
    definition:
      "The Prophet's way, including his statements, actions, approvals, qualities, and example.",
    relatedLessons: [1, 2],
  },
  {
    term: "Sahifah",
    arabic: "",
    definition: "An early personal written sheet or collection of hadith.",
    relatedLessons: [2, 3],
  },
  {
    term: "Tahammul",
    arabic: "",
    definition: "The recognized methods by which a student receives hadith from a teacher.",
    relatedLessons: [4],
  },
  {
    term: "Sama",
    arabic: "",
    definition: "Directly hearing a teacher recite hadith.",
    relatedLessons: [4],
  },
  {
    term: "Ijazah",
    arabic: "",
    definition: "A teacher's authorization for a student to transmit specified material.",
    relatedLessons: [4, 28],
  },
  {
    term: "Isnad",
    arabic: "",
    definition: "The chain or act of attributing a report through its transmitters.",
    relatedLessons: [5],
  },
  {
    term: "Matn",
    arabic: "",
    definition: "The wording or content of a hadith after its chain.",
    relatedLessons: [5],
  },
  {
    term: "Sahih",
    arabic: "",
    definition:
      "A report with a continuous chain of upright, precise narrators, free from contradiction and hidden defects.",
    relatedLessons: [6],
  },
  {
    term: "Hasan",
    arabic: "",
    definition: "An acceptable report whose narrator precision is below the level of sahih.",
    relatedLessons: [7],
  },
  {
    term: "Da'if",
    arabic: "",
    definition: "A weak report that fails one or more conditions of acceptance.",
    relatedLessons: [8],
  },
  {
    term: "Muallaq",
    arabic: "",
    definition: "A report missing one or more narrators from the compiler's end of the chain.",
    relatedLessons: [8, 9],
  },
  {
    term: "Mursal",
    arabic: "",
    definition:
      "A Successor's direct attribution of a report to the Prophet ﷺ without naming the intermediary.",
    relatedLessons: [9, 10],
  },
  {
    term: "Munqati",
    arabic: "",
    definition: "A report with a break somewhere in its chain.",
    relatedLessons: [10],
  },
  {
    term: "Mu'dal",
    arabic: "",
    definition: "A report missing two or more consecutive narrators.",
    relatedLessons: [10],
  },
  {
    term: "Tadlis",
    arabic: "",
    definition: "Concealing a transmission defect through ambiguous wording or omission.",
    relatedLessons: [10, 11],
  },
  {
    term: "Mawdu",
    arabic: "",
    definition: "A fabricated report falsely attributed to the Prophet ﷺ.",
    relatedLessons: [11, 12, 13],
  },
  {
    term: "Mutabaat",
    arabic: "",
    definition: "Supporting routes used to corroborate an existing report rather than stand alone.",
    relatedLessons: [13],
  },
  {
    term: "Mukhtalif al-Hadith",
    arabic: "",
    definition:
      "The study of hadith that appear to conflict and the methods used to reconcile them.",
    relatedLessons: [14],
  },
  {
    term: "Naskh",
    arabic: "",
    definition:
      "Abrogation established when reliable chronology shows that a later ruling replaced an earlier one.",
    relatedLessons: [14],
  },
  {
    term: "Jarh wa Ta'dil",
    arabic: "",
    definition: "Critical evaluation of narrators' reliability and precision.",
    relatedLessons: [15, 16],
  },
  {
    term: "Tabaqat",
    arabic: "",
    definition:
      "Generational groupings based on period, teachers, students, and scholarly contact.",
    relatedLessons: [16, 26, 27, 28],
  },
  {
    term: "Mutawatir",
    arabic: "",
    definition:
      "A report transmitted through sufficiently numerous independent routes to yield certainty.",
    relatedLessons: [16, 17],
  },
  {
    term: "Mutawatir lafzi",
    arabic: "",
    definition: "Mass transmission of substantially the same wording.",
    relatedLessons: [17],
  },
  {
    term: "Mutawatir ma'nawi",
    arabic: "",
    definition: "Numerous reports whose different wordings establish a shared meaning.",
    relatedLessons: [17],
  },
  {
    term: "Ahad",
    arabic: "",
    definition: "A report that does not reach the numerical level of mutawatir.",
    relatedLessons: [17, 18, 19, 20],
  },
  {
    term: "Mashhur",
    arabic: "",
    definition:
      "An ahad report transmitted through three or more routes at a relevant level without reaching mutawatir.",
    relatedLessons: [19],
  },
  {
    term: "Aziz",
    arabic: "",
    definition: "An ahad report with at least two narrators at a relevant level of the chain.",
    relatedLessons: [19],
  },
  {
    term: "Gharib",
    arabic: "",
    definition: "A report with only one narrator at some point in its chain.",
    relatedLessons: [19],
  },
  {
    term: "Gharib mutlaq",
    arabic: "",
    definition: "A gharib report whose singularity begins at the origin of the chain.",
    relatedLessons: [19],
  },
  {
    term: "Gharib nisbi",
    arabic: "",
    definition: "A report whose singularity is relative to a place, teacher, or narrator quality.",
    relatedLessons: [19],
  },
  {
    term: "Musnad",
    arabic: "",
    definition: "A collection arranged by Companion narrator.",
    relatedLessons: [21],
  },
  {
    term: "Musnad Ahmad",
    arabic: "",
    definition:
      "Ahmad ibn Hanbal's large collection arranged primarily by Companion narrator; inclusion is not a blanket sahih grade.",
    relatedLessons: [21],
  },
  {
    term: "Musannaf",
    arabic: "",
    definition:
      "A topical collection often containing Prophetic reports and statements of early Muslims.",
    relatedLessons: [22],
  },
  {
    term: "Sahih al-Bukhari",
    arabic: "",
    definition:
      "Muhammad ibn Isma'il al-Bukhari's rigorously selected collection with juristic chapter headings.",
    relatedLessons: [22, 23, 24, 25],
  },
  {
    term: "Sahih Muslim",
    arabic: "",
    definition:
      "Muslim ibn al-Hajjaj's rigorously selected collection, noted for grouping a report's routes.",
    relatedLessons: [23, 24, 25],
  },
  {
    term: "Sahihayn",
    arabic: "",
    definition: "Sahih al-Bukhari and Sahih Muslim together.",
    relatedLessons: [22, 23, 25],
  },
  {
    term: "Sunan",
    arabic: "",
    definition: "A hadith collection usually arranged by legal chapters.",
    relatedLessons: [23, 24, 25, 26],
  },
  {
    term: "Sunan Abi Dawud",
    arabic: "",
    definition:
      "Abu Dawud al-Sijistani's legal hadith collection, whose reports have varied grades.",
    relatedLessons: [23, 24, 25, 26],
  },
  {
    term: "Jami al-Tirmidhi",
    arabic: "",
    definition:
      "Muhammad ibn Isa al-Tirmidhi's broad collection combining reports, grades, route notes, and juristic practice.",
    relatedLessons: [24, 25, 26],
  },
  {
    term: "Al-Sunan al-Kubra",
    arabic: "",
    definition: "Ahmad ibn Shu'ayb al-Nasa'i's larger Sunan collection.",
    relatedLessons: [24, 25, 26],
  },
  {
    term: "Al-Sunan al-Sughra",
    arabic: "",
    definition:
      "Al-Nasa'i's selected Sunan collection, also known as al-Mujtaba and commonly counted among the six books.",
    relatedLessons: [24, 25, 26],
  },
  {
    term: "Sunan Ibn Majah",
    arabic: "",
    definition:
      "Muhammad ibn Yazid Ibn Majah's legal collection, which includes reports of varied grades.",
    relatedLessons: [25, 26],
  },
  {
    term: "Kutub al-Sittah",
    arabic: "",
    definition: "The six major Sunni hadith collections.",
    relatedLessons: [25],
  },
  {
    term: "Tarikh",
    arabic: "",
    definition: "A biographical history, often organized around a city or region.",
    relatedLessons: [26, 27],
  },
  {
    term: "Biographical dictionary",
    arabic: "",
    definition:
      "A reference work recording narrator identities, teachers, students, dates, travel, and critical judgments.",
    relatedLessons: [26, 27, 28],
  },
  {
    term: "Narrator identification",
    arabic: "",
    definition:
      "Resolving a narrator's identity through teachers, students, dates, place, and nisbah before evaluation.",
    relatedLessons: [16, 26, 27, 28],
  },
  {
    term: "Report-level grading",
    arabic: "",
    definition:
      "Evaluating a particular chain and wording instead of assigning a blanket grade from its collection.",
    relatedLessons: [21, 22, 23, 24, 25, 26],
  },
  {
    term: "Rihlah fi talab al-ilm",
    arabic: "",
    definition: "Travel undertaken to hear, verify, and transmit knowledge.",
    relatedLessons: [3, 27, 28, 29],
  },
  {
    term: "Scholarly restraint",
    arabic: "",
    definition:
      "Withholding a premature conclusion while seeking evidence and qualified explanation.",
    relatedLessons: [29, 30],
  },
];
