// Generated from the SER transcripts and official course outline.
// Regenerate with: pnpm run content:ser

import type { GlossaryEntry, Lesson } from "../types";

export const courseMetadata = {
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
} as const;

export const lessons: Lesson[] = [
  {
    id: 1,
    lessonId: 1,
    title: "Course Introduction & Overview",
    slug: "session-1",
    url: "",
    summary:
      "Seerah is the disciplined study of the Prophet Muhammad's life, not simply a collection of inspiring stories. This opening session explains the scope of Seerah 201, which follows the Madinan period from the Hijrah to the Prophet's death and closes with his household, character, virtues, and distinctive qualities.",
    learningSections: [
      {
        title: "The ten components of prophetic biography",
        body: "A complete study of Seerah brings together chronology, people, places, events, causes, evidence, outcomes, rulings, character, and practical lessons. These components prevent the biography from becoming either a bare timeline or a collection of lessons detached from what actually happened.",
      },
      {
        title: "Course scope, objectives, and learning outcomes",
        body: "Seerah 201 continues from the Prophet's migration to Madinah and follows the major developments of the Madinan period until his death. Students are expected to explain the sequence of events, distinguish historical report from later interpretation, and connect each episode to the growth of the Muslim community.",
      },
    ],
    objectives: [
      "Explain the ten components of prophetic biography.",
      "Explain course scope, objectives, and learning outcomes.",
    ],
    coreTerms: [
      "course",
      "introduction",
      "overview",
      "components",
      "prophetic",
      "biography",
      "scope",
    ],
    misconception:
      "Seerah is not established merely because a story is famous; reports differ in strength and must be read with attention to evidence and context.",
    keywords: [
      "components",
      "prophetic",
      "biography",
      "course",
      "scope",
      "objectives",
      "learning",
      "outcomes",
    ],
    cards: [
      {
        id: "ser-01-card-1",
        front: "What should you remember about “The ten components of prophetic biography”?",
        back: "A complete study of Seerah brings together chronology, people, places, events, causes, evidence, outcomes, rulings, character, and practical lessons. These components prevent the biography from becoming either a bare timeline or a collection of lessons detached from what actually happened.",
        source: "SER transcript · Session 01",
        tags: ["the", "ten", "components", "of"],
      },
      {
        id: "ser-01-card-2",
        front: "What should you remember about “Course scope, objectives, and learning outcomes”?",
        back: "Seerah 201 continues from the Prophet's migration to Madinah and follows the major developments of the Madinan period until his death. Students are expected to explain the sequence of events, distinguish historical report from later interpretation, and connect each episode to the growth of the Muslim community.",
        source: "SER transcript · Session 01",
        tags: ["course", "scope", "objectives", "and"],
      },
    ],
    quiz: [
      {
        id: "ser-01-q1",
        question:
          "Which Session 1 topic is best described here: A complete study of Seerah brings together chronology, people, places, events, causes, evidence, outcomes, rulings, character, and practical lessons.",
        options: [
          "Course scope, objectives, and learning outcomes",
          "The Hijrah calendar and Seerah chronology",
          "Events of the first Hijri year",
          "The ten components of prophetic biography",
        ],
        correct: 3,
        explanation:
          "This describes “The ten components of prophetic biography.” A complete study of Seerah brings together chronology, people, places, events, causes, evidence, outcomes, rulings, character, and practical lessons. These components prevent the biography from becoming either a bare timeline or a collection of lessons detached from what actually happened.",
      },
      {
        id: "ser-01-q2",
        question:
          "Which Session 1 topic is best described here: Seerah 201 continues from the Prophet's migration to Madinah and follows the major developments of the Madinan period until his death.",
        options: [
          "Events of the first Hijri year",
          "The background to jihad",
          "Course scope, objectives, and learning outcomes",
          "The ten components of prophetic biography",
        ],
        correct: 2,
        explanation:
          "This describes “Course scope, objectives, and learning outcomes.” Seerah 201 continues from the Prophet's migration to Madinah and follows the major developments of the Madinan period until his death. Students are expected to explain the sequence of events, distinguish historical report from later interpretation, and connect each episode to the growth of the Muslim community.",
      },
    ],
    keyTakeaway:
      "Study the Madinan Seerah as a connected chronology whose reports, context, outcomes, and lessons must be examined together.",
    sourceTranscript: "../../../../SER/transcript/01.md",
  },
  {
    id: 2,
    lessonId: 2,
    title: "The First Year of Hijrah",
    slug: "session-2",
    url: "",
    summary:
      "This session establishes the relationship between the Hijri calendar and the chronology of the Seerah, then surveys the first year after the migration. The Prophet's arrival in Madinah began a new communal phase marked by worship, social solidarity, agreements, and the organization of a Muslim society.",
    learningSections: [
      {
        title: "The Hijrah calendar and Seerah chronology",
        body: "The Companions later adopted the Hijrah as the starting point of the Muslim calendar because it marked a decisive transition in the life of the community. Dates in the Madinan Seerah should therefore be read as part of a sequence, while recognizing that historical reports sometimes differ over the precise month or day.",
      },
      {
        title: "Events of the first Hijri year",
        body: "The first year centered on settling the emigrants, establishing the mosque, strengthening bonds between the Muhajirun and Ansar, and regulating relations within Madinah. These measures show that the Hijrah was not an escape from persecution alone; it created the setting in which worship, law, leadership, and communal responsibility could develop together.",
      },
    ],
    objectives: [
      "Explain the hijrah calendar and seerah chronology.",
      "Explain events of the first hijri year.",
    ],
    coreTerms: ["first", "year", "hijrah", "calendar", "seerah", "chronology", "hijri"],
    misconception:
      "The Hijri calendar begins with the era of the Hijrah, not with the exact day on which the Prophet entered Madinah.",
    keywords: ["hijrah", "calendar", "seerah", "chronology", "events", "first", "hijri", "year"],
    cards: [
      {
        id: "ser-02-card-1",
        front: "What should you remember about “The Hijrah calendar and Seerah chronology”?",
        back: "The Companions later adopted the Hijrah as the starting point of the Muslim calendar because it marked a decisive transition in the life of the community. Dates in the Madinan Seerah should therefore be read as part of a sequence, while recognizing that historical reports sometimes differ over the precise month or day.",
        source: "SER transcript · Session 02",
        tags: ["the", "hijrah", "calendar", "and"],
      },
      {
        id: "ser-02-card-2",
        front: "What should you remember about “Events of the first Hijri year”?",
        back: "The first year centered on settling the emigrants, establishing the mosque, strengthening bonds between the Muhajirun and Ansar, and regulating relations within Madinah. These measures show that the Hijrah was not an escape from persecution alone; it created the setting in which worship, law, leadership, and communal responsibility could develop together.",
        source: "SER transcript · Session 02",
        tags: ["events", "of", "the", "first"],
      },
    ],
    quiz: [
      {
        id: "ser-02-q1",
        question:
          "Which Session 2 topic is best described here: The Companions later adopted the Hijrah as the starting point of the Muslim calendar because it marked a decisive transition in the life of the community.",
        options: [
          "The background to jihad",
          "Pre-Badr military operations",
          "The Hijrah calendar and Seerah chronology",
          "Events of the first Hijri year",
        ],
        correct: 2,
        explanation:
          "This describes “The Hijrah calendar and Seerah chronology.” The Companions later adopted the Hijrah as the starting point of the Muslim calendar because it marked a decisive transition in the life of the community. Dates in the Madinan Seerah should therefore be read as part of a sequence, while recognizing that historical reports sometimes differ over the precise month or day.",
      },
      {
        id: "ser-02-q2",
        question:
          "Which Session 2 topic is best described here: The first year centered on settling the emigrants, establishing the mosque, strengthening bonds between the Muhajirun and Ansar, and regulating relations within Madinah.",
        options: [
          "Pre-Badr nonmilitary events",
          "Events of the first Hijri year",
          "The Hijrah calendar and Seerah chronology",
          "Pre-Badr military operations",
        ],
        correct: 1,
        explanation:
          "This describes “Events of the first Hijri year.” The first year centered on settling the emigrants, establishing the mosque, strengthening bonds between the Muhajirun and Ansar, and regulating relations within Madinah. These measures show that the Hijrah was not an escape from persecution alone; it created the setting in which worship, law, leadership, and communal responsibility could develop together.",
      },
    ],
    keyTakeaway:
      "The Hijrah is both a historical migration and the reference point for understanding the Madinan phase of the Prophet's mission.",
    sourceTranscript: "../../../../SER/transcript/02.md",
  },
  {
    id: 3,
    lessonId: 3,
    title: "Pre-Badr Events",
    slug: "session-3",
    url: "",
    summary:
      "Before Badr, the Muslim community moved from endurance under persecution to limited armed operations under Prophetic authority. The session defines jihad carefully, explains the conditions and ethical limits attached to fighting, and places the early patrols and expeditions within the security situation between Madinah and Quraysh.",
    learningSections: [
      {
        title: "The background to jihad",
        body: "The lecture presents jihad as strenuous effort for a legitimate religious aim, with armed jihad governed by capability, authority, benefit, and revealed limits. The change in circumstances after the Hijrah explains why permission to fight emerged in Madinah after years of restraint in Makkah.",
      },
      {
        title: "Pre-Badr military operations",
        body: "Early sariyyahs and ghazwahs monitored routes, built alliances, and placed pressure on Quraysh's commercial and military interests. Most did not produce a major battle, but they tested readiness and revealed the changing balance between the Makkan and Madinan communities.",
      },
      {
        title: "Pre-Badr nonmilitary events",
        body: "Community formation continued alongside security operations through worship, social rules, and relations with surrounding groups. Reading these developments together prevents the Madinan period from being portrayed as a sequence of battles with no religious or social growth.",
      },
    ],
    objectives: [
      "Explain the background to jihad.",
      "Explain pre-badr military operations.",
      "Explain pre-badr nonmilitary events.",
    ],
    coreTerms: ["pre-badr", "background", "jihad", "military", "operations", "nonmilitary"],
    misconception:
      "Jihad is broader than uncontrolled violence and cannot be reduced to private action without authority, conditions, aims, or ethical restraint.",
    keywords: ["background", "jihad", "badr", "military", "operations", "nonmilitary", "events"],
    cards: [
      {
        id: "ser-03-card-1",
        front: "What should you remember about “The background to jihad”?",
        back: "The lecture presents jihad as strenuous effort for a legitimate religious aim, with armed jihad governed by capability, authority, benefit, and revealed limits. The change in circumstances after the Hijrah explains why permission to fight emerged in Madinah after years of restraint in Makkah.",
        source: "SER transcript · Session 03",
        tags: ["the", "background", "to", "jihad"],
      },
      {
        id: "ser-03-card-2",
        front: "What should you remember about “Pre-Badr military operations”?",
        back: "Early sariyyahs and ghazwahs monitored routes, built alliances, and placed pressure on Quraysh's commercial and military interests. Most did not produce a major battle, but they tested readiness and revealed the changing balance between the Makkan and Madinan communities.",
        source: "SER transcript · Session 03",
        tags: ["pre", "badr", "military", "operations"],
      },
      {
        id: "ser-03-card-3",
        front: "What should you remember about “Pre-Badr nonmilitary events”?",
        back: "Community formation continued alongside security operations through worship, social rules, and relations with surrounding groups. Reading these developments together prevents the Madinan period from being portrayed as a sequence of battles with no religious or social growth.",
        source: "SER transcript · Session 03",
        tags: ["pre", "badr", "nonmilitary", "events"],
      },
    ],
    quiz: [
      {
        id: "ser-03-q1",
        question:
          "Which Session 3 topic is best described here: The lecture presents jihad as strenuous effort for a legitimate religious aim, with armed jihad governed by capability, authority, benefit, and revealed limits.",
        options: [
          "The road to Badr",
          "The background to jihad",
          "Pre-Badr military operations",
          "Pre-Badr nonmilitary events",
        ],
        correct: 1,
        explanation:
          "This describes “The background to jihad.” The lecture presents jihad as strenuous effort for a legitimate religious aim, with armed jihad governed by capability, authority, benefit, and revealed limits. The change in circumstances after the Hijrah explains why permission to fight emerged in Madinah after years of restraint in Makkah.",
      },
      {
        id: "ser-03-q2",
        question:
          "Which Session 3 topic is best described here: Early sariyyahs and ghazwahs monitored routes, built alliances, and placed pressure on Quraysh's commercial and military interests.",
        options: [
          "Pre-Badr military operations",
          "The background to jihad",
          "Pre-Badr nonmilitary events",
          "The decisive engagement",
        ],
        correct: 0,
        explanation:
          "This describes “Pre-Badr military operations.” Early sariyyahs and ghazwahs monitored routes, built alliances, and placed pressure on Quraysh's commercial and military interests. Most did not produce a major battle, but they tested readiness and revealed the changing balance between the Makkan and Madinan communities.",
      },
      {
        id: "ser-03-q3",
        question:
          "Which Session 3 topic is best described here: Community formation continued alongside security operations through worship, social rules, and relations with surrounding groups.",
        options: [
          "The background to jihad",
          "Pre-Badr military operations",
          "Why Badr became the Criterion",
          "Pre-Badr nonmilitary events",
        ],
        correct: 3,
        explanation:
          "This describes “Pre-Badr nonmilitary events.” Community formation continued alongside security operations through worship, social rules, and relations with surrounding groups. Reading these developments together prevents the Madinan period from being portrayed as a sequence of battles with no religious or social growth.",
      },
    ],
    keyTakeaway:
      "Pre-Badr operations must be understood through lawful authority, concrete security conditions, and the ethical limits imposed by revelation.",
    sourceTranscript: "../../../../SER/transcript/03.md",
  },
  {
    id: 4,
    lessonId: 4,
    title: "The Battle of Badr: The Criterion",
    slug: "session-4",
    url: "",
    summary:
      "The Battle of Badr began around a Qurayshi caravan but developed into the first major confrontation between the Muslims and Quraysh. Despite inferior numbers and equipment, the Muslims prevailed after consultation, preparation, steadfastness, and divine assistance, making Badr a decisive turning point in the Seerah.",
    learningSections: [
      {
        title: "The road to Badr",
        body: "The Prophet set out in response to a returning Qurayshi caravan, while Quraysh mobilized a larger force to protect its interests and assert its power. Once a battle became likely, the Prophet consulted the Companions and received clear support from both the emigrants and the Helpers.",
      },
      {
        title: "The decisive engagement",
        body: "The Muslims organized their position, sought Allah's help, and faced a force far larger and better equipped than their own. Key Qurayshi leaders were killed, others were captured, and the Qurayshi army withdrew, while the Qur'an directed attention away from self-congratulation and toward divine support.",
      },
      {
        title: "Why Badr became the Criterion",
        body: "Badr publicly established the Muslim community as a serious power and weakened the prestige of Quraysh. It also exposed different responses within Madinah and supplied enduring lessons about consultation, discipline, courage, prayer, and dependence on Allah.",
      },
    ],
    objectives: [
      "Explain the road to badr.",
      "Explain the decisive engagement.",
      "Explain why badr became the criterion.",
    ],
    coreTerms: ["badr", "criterion", "road", "decisive", "engagement", "became"],
    misconception:
      "The victory at Badr was not presented as the product of numbers or equipment alone; human preparation and reliance upon Allah operated together.",
    keywords: ["road", "badr", "decisive", "engagement", "became", "criterion"],
    cards: [
      {
        id: "ser-04-card-1",
        front: "What should you remember about “The road to Badr”?",
        back: "The Prophet set out in response to a returning Qurayshi caravan, while Quraysh mobilized a larger force to protect its interests and assert its power. Once a battle became likely, the Prophet consulted the Companions and received clear support from both the emigrants and the Helpers.",
        source: "SER transcript · Session 04",
        tags: ["the", "road", "to", "badr"],
      },
      {
        id: "ser-04-card-2",
        front: "What should you remember about “The decisive engagement”?",
        back: "The Muslims organized their position, sought Allah's help, and faced a force far larger and better equipped than their own. Key Qurayshi leaders were killed, others were captured, and the Qurayshi army withdrew, while the Qur'an directed attention away from self-congratulation and toward divine support.",
        source: "SER transcript · Session 04",
        tags: ["the", "decisive", "engagement"],
      },
      {
        id: "ser-04-card-3",
        front: "What should you remember about “Why Badr became the Criterion”?",
        back: "Badr publicly established the Muslim community as a serious power and weakened the prestige of Quraysh. It also exposed different responses within Madinah and supplied enduring lessons about consultation, discipline, courage, prayer, and dependence on Allah.",
        source: "SER transcript · Session 04",
        tags: ["why", "badr", "became", "the"],
      },
    ],
    quiz: [
      {
        id: "ser-04-q1",
        question:
          "Which Session 4 topic is best described here: The Prophet set out in response to a returning Qurayshi caravan, while Quraysh mobilized a larger force to protect its interests and assert its power.",
        options: [
          "The road to Badr",
          "The decisive engagement",
          "Why Badr became the Criterion",
          "The immediate aftermath of Badr",
        ],
        correct: 0,
        explanation:
          "This describes “The road to Badr.” The Prophet set out in response to a returning Qurayshi caravan, while Quraysh mobilized a larger force to protect its interests and assert its power. Once a battle became likely, the Prophet consulted the Companions and received clear support from both the emigrants and the Helpers.",
      },
      {
        id: "ser-04-q2",
        question:
          "Which Session 4 topic is best described here: The Muslims organized their position, sought Allah's help, and faced a force far larger and better equipped than their own.",
        options: [
          "The road to Badr",
          "Why Badr became the Criterion",
          "Strategic and spiritual lessons from Badr",
          "The decisive engagement",
        ],
        correct: 3,
        explanation:
          "This describes “The decisive engagement.” The Muslims organized their position, sought Allah's help, and faced a force far larger and better equipped than their own. Key Qurayshi leaders were killed, others were captured, and the Qurayshi army withdrew, while the Qur'an directed attention away from self-congratulation and toward divine support.",
      },
      {
        id: "ser-04-q3",
        question:
          "Which Session 4 topic is best described here: Badr publicly established the Muslim community as a serious power and weakened the prestige of Quraysh.",
        options: [
          "The decisive engagement",
          "Threats within Madinah",
          "Why Badr became the Criterion",
          "The road to Badr",
        ],
        correct: 2,
        explanation:
          "This describes “Why Badr became the Criterion.” Badr publicly established the Muslim community as a serious power and weakened the prestige of Quraysh. It also exposed different responses within Madinah and supplied enduring lessons about consultation, discipline, courage, prayer, and dependence on Allah.",
      },
    ],
    keyTakeaway:
      "Badr became the Criterion because it distinguished truth from falsehood and transformed the standing of the Muslim community.",
    sourceTranscript: "../../../../SER/transcript/04.md",
  },
  {
    id: 5,
    lessonId: 5,
    title: "The Aftermaths & Lessons of Badr",
    slug: "session-5",
    url: "",
    summary:
      "The aftermath of Badr required decisions about prisoners, spoils, losses, and the new political reality created by victory. Revelation corrected errors, regulated conduct, and taught the community that success brings responsibility as well as relief.",
    learningSections: [
      {
        title: "The immediate aftermath of Badr",
        body: "The Muslims dealt with the dead, the captives, and the distribution of property after returning from the battlefield. Consultation occurred over the prisoners, and Qur'anic guidance shaped how the community understood both mercy and firmness at this early stage.",
      },
      {
        title: "Strategic and spiritual lessons from Badr",
        body: "Badr joined careful planning and consultation with sincere reliance on Allah. Its lessons include unity under legitimate leadership, restraint in victory, fair treatment, awareness of internal threats, and the danger of attributing success to material strength alone.",
      },
    ],
    objectives: [
      "Explain the immediate aftermath of badr.",
      "Explain strategic and spiritual lessons from badr.",
    ],
    coreTerms: [
      "aftermaths",
      "lessons",
      "badr",
      "immediate",
      "aftermath",
      "strategic",
      "spiritual",
    ],
    misconception:
      "A righteous outcome does not make every human judgment within an event equally correct; revelation may affirm some choices and correct others.",
    keywords: ["immediate", "aftermath", "badr", "strategic", "spiritual", "lessons", "from"],
    cards: [
      {
        id: "ser-05-card-1",
        front: "What should you remember about “The immediate aftermath of Badr”?",
        back: "The Muslims dealt with the dead, the captives, and the distribution of property after returning from the battlefield. Consultation occurred over the prisoners, and Qur'anic guidance shaped how the community understood both mercy and firmness at this early stage.",
        source: "SER transcript · Session 05",
        tags: ["the", "immediate", "aftermath", "of"],
      },
      {
        id: "ser-05-card-2",
        front: "What should you remember about “Strategic and spiritual lessons from Badr”?",
        back: "Badr joined careful planning and consultation with sincere reliance on Allah. Its lessons include unity under legitimate leadership, restraint in victory, fair treatment, awareness of internal threats, and the danger of attributing success to material strength alone.",
        source: "SER transcript · Session 05",
        tags: ["strategic", "and", "spiritual", "lessons"],
      },
    ],
    quiz: [
      {
        id: "ser-05-q1",
        question:
          "Which Session 5 topic is best described here: The Muslims dealt with the dead, the captives, and the distribution of property after returning from the battlefield.",
        options: [
          "Strategic and spiritual lessons from Badr",
          "Threats within Madinah",
          "Banu Qaynuqa and Ka'b ibn al-Ashraf",
          "The immediate aftermath of Badr",
        ],
        correct: 3,
        explanation:
          "This describes “The immediate aftermath of Badr.” The Muslims dealt with the dead, the captives, and the distribution of property after returning from the battlefield. Consultation occurred over the prisoners, and Qur'anic guidance shaped how the community understood both mercy and firmness at this early stage.",
      },
      {
        id: "ser-05-q2",
        question:
          "Which Session 5 topic is best described here: Badr joined careful planning and consultation with sincere reliance on Allah.",
        options: [
          "Banu Qaynuqa and Ka'b ibn al-Ashraf",
          "Operations between Badr and Uhud",
          "Strategic and spiritual lessons from Badr",
          "The immediate aftermath of Badr",
        ],
        correct: 2,
        explanation:
          "This describes “Strategic and spiritual lessons from Badr.” Badr joined careful planning and consultation with sincere reliance on Allah. Its lessons include unity under legitimate leadership, restraint in victory, fair treatment, awareness of internal threats, and the danger of attributing success to material strength alone.",
      },
    ],
    keyTakeaway:
      "The lasting lesson of Badr is disciplined gratitude: victory must lead to obedience, justice, humility, and better preparation.",
    sourceTranscript: "../../../../SER/transcript/05.md",
  },
  {
    id: 6,
    lessonId: 6,
    title: "Internal Threats: Jews & Hypocrites",
    slug: "session-6",
    url: "",
    summary:
      "Badr changed the security environment inside and around Madinah. This session examines opposition from groups that broke agreements or actively threatened the community, including Banu Qaynuqa and Ka'b ibn al-Ashraf, and connects those cases to the operations conducted before Uhud.",
    learningSections: [
      {
        title: "Threats within Madinah",
        body: "The victory at Badr strengthened the Muslims but also sharpened hostility among opponents who feared the community's growing influence. Open enemies, treaty partners, and hypocrites did not occupy the same legal or political position, so their conduct must be assessed separately.",
      },
      {
        title: "Banu Qaynuqa and Ka'b ibn al-Ashraf",
        body: "The campaign against Banu Qaynuqa followed a breakdown in relations and an escalating security dispute, while Ka'b ibn al-Ashraf was treated as an active instigator allied with the enemy. Both episodes should be studied within their reported causes and not as permission to ignore covenants or collective rights.",
      },
      {
        title: "Operations between Badr and Uhud",
        body: "Further expeditions responded to raids, threats, and movements around Madinah while Quraysh prepared to recover from Badr. These operations form the bridge between the first major victory and the far more difficult test at Uhud.",
      },
    ],
    objectives: [
      "Explain threats within madinah.",
      "Explain banu qaynuqa and ka'b ibn al-ashraf.",
      "Explain operations between badr and uhud.",
    ],
    coreTerms: ["internal", "threats", "jews", "hypocrites", "within", "madinah", "banu"],
    misconception:
      "The conflicts discussed were not based on ethnicity alone; the lecture treats covenant, hostility, incitement, and security conduct as the relevant causes.",
    keywords: [
      "threats",
      "within",
      "madinah",
      "banu",
      "qaynuqa",
      "ashraf",
      "operations",
      "between",
    ],
    cards: [
      {
        id: "ser-06-card-1",
        front: "What should you remember about “Threats within Madinah”?",
        back: "The victory at Badr strengthened the Muslims but also sharpened hostility among opponents who feared the community's growing influence. Open enemies, treaty partners, and hypocrites did not occupy the same legal or political position, so their conduct must be assessed separately.",
        source: "SER transcript · Session 06",
        tags: ["threats", "within", "madinah"],
      },
      {
        id: "ser-06-card-2",
        front: "What should you remember about “Banu Qaynuqa and Ka'b ibn al-Ashraf”?",
        back: "The campaign against Banu Qaynuqa followed a breakdown in relations and an escalating security dispute, while Ka'b ibn al-Ashraf was treated as an active instigator allied with the enemy. Both episodes should be studied within their reported causes and not as permission to ignore covenants or collective rights.",
        source: "SER transcript · Session 06",
        tags: ["banu", "qaynuqa", "and", "kab"],
      },
      {
        id: "ser-06-card-3",
        front: "What should you remember about “Operations between Badr and Uhud”?",
        back: "Further expeditions responded to raids, threats, and movements around Madinah while Quraysh prepared to recover from Badr. These operations form the bridge between the first major victory and the far more difficult test at Uhud.",
        source: "SER transcript · Session 06",
        tags: ["operations", "between", "badr", "and"],
      },
    ],
    quiz: [
      {
        id: "ser-06-q1",
        question:
          "Which Session 6 topic is best described here: The victory at Badr strengthened the Muslims but also sharpened hostility among opponents who feared the community's growing influence.",
        options: [
          "Operations between Badr and Uhud",
          "The pre-engagement phase of Uhud",
          "Threats within Madinah",
          "Banu Qaynuqa and Ka'b ibn al-Ashraf",
        ],
        correct: 2,
        explanation:
          "This describes “Threats within Madinah.” The victory at Badr strengthened the Muslims but also sharpened hostility among opponents who feared the community's growing influence. Open enemies, treaty partners, and hypocrites did not occupy the same legal or political position, so their conduct must be assessed separately.",
      },
      {
        id: "ser-06-q2",
        question:
          "Which Session 6 topic is best described here: The campaign against Banu Qaynuqa followed a breakdown in relations and an escalating security dispute, while Ka'b ibn al-Ashraf was treated as an active instigator allied with the enemy.",
        options: [
          "The engagement phase of Uhud",
          "Banu Qaynuqa and Ka'b ibn al-Ashraf",
          "Threats within Madinah",
          "Operations between Badr and Uhud",
        ],
        correct: 1,
        explanation:
          "This describes “Banu Qaynuqa and Ka'b ibn al-Ashraf.” The campaign against Banu Qaynuqa followed a breakdown in relations and an escalating security dispute, while Ka'b ibn al-Ashraf was treated as an active instigator allied with the enemy. Both episodes should be studied within their reported causes and not as permission to ignore covenants or collective rights.",
      },
      {
        id: "ser-06-q3",
        question:
          "Which Session 6 topic is best described here: Further expeditions responded to raids, threats, and movements around Madinah while Quraysh prepared to recover from Badr.",
        options: [
          "Operations between Badr and Uhud",
          "Threats within Madinah",
          "Banu Qaynuqa and Ka'b ibn al-Ashraf",
          "The archers and the reversal",
        ],
        correct: 0,
        explanation:
          "This describes “Operations between Badr and Uhud.” Further expeditions responded to raids, threats, and movements around Madinah while Quraysh prepared to recover from Badr. These operations form the bridge between the first major victory and the far more difficult test at Uhud.",
      },
    ],
    keyTakeaway:
      "Internal security cases in the Seerah must be tied to particular agreements, actions, and wartime circumstances rather than generalized to entire peoples.",
    sourceTranscript: "../../../../SER/transcript/06.md",
  },
  {
    id: 7,
    lessonId: 7,
    title: "The Battle of Uhud",
    slug: "session-7",
    url: "",
    summary:
      "At Uhud, the Muslims initially pushed back the Qurayshi army, but the battlefield changed when many archers left the position assigned to them. The reversal brought severe losses, including the death of Hamzah, and tested the community's obedience, composure, and confidence after Badr.",
    learningSections: [
      {
        title: "The pre-engagement phase of Uhud",
        body: "Quraysh marched toward Madinah seeking revenge for Badr. The Prophet consulted the community, organized the Muslim force near Mount Uhud, and assigned archers to protect a strategically vital passage with instructions not to abandon it.",
      },
      {
        title: "The engagement phase of Uhud",
        body: "The first phase favored the Muslims, but the battle became confused after the defensive position weakened and the Makkan cavalry exploited the opening. The Prophet was injured, rumors spread that he had been killed, and the Companions had to regroup around him.",
      },
      {
        title: "The archers and the reversal",
        body: "Many archers interpreted the apparent victory as the end of their assignment and moved toward the spoils, despite their commander's warning. Their mistake did not explain every feature of the battle, but it became the clearest lesson about obedience, worldly temptation, and the consequences of abandoning a shared duty.",
      },
    ],
    objectives: [
      "Explain the pre-engagement phase of uhud.",
      "Explain the engagement phase of uhud.",
      "Explain the archers and the reversal.",
    ],
    coreTerms: ["uhud", "pre-engagement", "engagement", "archers", "reversal"],
    misconception:
      "Uhud was neither a simple Qurayshi victory nor proof that the Muslim mission had failed; it was a reversal with military, moral, and spiritual dimensions.",
    keywords: ["engagement", "phase", "uhud", "archers", "reversal"],
    cards: [
      {
        id: "ser-07-card-1",
        front: "What should you remember about “The pre-engagement phase of Uhud”?",
        back: "Quraysh marched toward Madinah seeking revenge for Badr. The Prophet consulted the community, organized the Muslim force near Mount Uhud, and assigned archers to protect a strategically vital passage with instructions not to abandon it.",
        source: "SER transcript · Session 07",
        tags: ["the", "pre", "engagement", "phase"],
      },
      {
        id: "ser-07-card-2",
        front: "What should you remember about “The engagement phase of Uhud”?",
        back: "The first phase favored the Muslims, but the battle became confused after the defensive position weakened and the Makkan cavalry exploited the opening. The Prophet was injured, rumors spread that he had been killed, and the Companions had to regroup around him.",
        source: "SER transcript · Session 07",
        tags: ["the", "engagement", "phase", "of"],
      },
      {
        id: "ser-07-card-3",
        front: "What should you remember about “The archers and the reversal”?",
        back: "Many archers interpreted the apparent victory as the end of their assignment and moved toward the spoils, despite their commander's warning. Their mistake did not explain every feature of the battle, but it became the clearest lesson about obedience, worldly temptation, and the consequences of abandoning a shared duty.",
        source: "SER transcript · Session 07",
        tags: ["the", "archers", "and", "the"],
      },
    ],
    quiz: [
      {
        id: "ser-07-q1",
        question:
          "Which Session 7 topic is best described here: Quraysh marched toward Madinah seeking revenge for Badr.",
        options: [
          "The aftermath of Uhud",
          "The pre-engagement phase of Uhud",
          "The engagement phase of Uhud",
          "The archers and the reversal",
        ],
        correct: 1,
        explanation:
          "This describes “The pre-engagement phase of Uhud.” Quraysh marched toward Madinah seeking revenge for Badr. The Prophet consulted the community, organized the Muslim force near Mount Uhud, and assigned archers to protect a strategically vital passage with instructions not to abandon it.",
      },
      {
        id: "ser-07-q2",
        question:
          "Which Session 7 topic is best described here: The first phase favored the Muslims, but the battle became confused after the defensive position weakened and the Makkan cavalry exploited the opening.",
        options: [
          "The engagement phase of Uhud",
          "The pre-engagement phase of Uhud",
          "The archers and the reversal",
          "Lessons in obedience, patience, and recovery",
        ],
        correct: 0,
        explanation:
          "This describes “The engagement phase of Uhud.” The first phase favored the Muslims, but the battle became confused after the defensive position weakened and the Makkan cavalry exploited the opening. The Prophet was injured, rumors spread that he had been killed, and the Companions had to regroup around him.",
      },
      {
        id: "ser-07-q3",
        question:
          "Which Session 7 topic is best described here: Many archers interpreted the apparent victory as the end of their assignment and moved toward the spoils, despite their commander's warning.",
        options: [
          "The pre-engagement phase of Uhud",
          "The engagement phase of Uhud",
          "Security challenges after Uhud",
          "The archers and the reversal",
        ],
        correct: 3,
        explanation:
          "This describes “The archers and the reversal.” Many archers interpreted the apparent victory as the end of their assignment and moved toward the spoils, despite their commander's warning. Their mistake did not explain every feature of the battle, but it became the clearest lesson about obedience, worldly temptation, and the consequences of abandoning a shared duty.",
      },
    ],
    keyTakeaway:
      "Uhud teaches that a community can recover from painful consequences when it confronts error honestly and returns to disciplined obedience.",
    sourceTranscript: "../../../../SER/transcript/07.md",
  },
  {
    id: 8,
    lessonId: 8,
    title: "The Aftermaths & Lessons of Uhud",
    slug: "session-8",
    url: "",
    summary:
      "The aftermath of Uhud combined grief, criticism, reassurance, and rapid recovery. Qur'anic guidance corrected the believers without destroying their morale, while the Prophet's leadership restored confidence and showed surrounding groups that Madinah remained capable of action.",
    learningSections: [
      {
        title: "The aftermath of Uhud",
        body: "The Muslims buried their martyrs, mourned painful losses, and confronted the human causes of the reversal. The pursuit toward Hamra al-Asad signaled that the community had not collapsed and discouraged the enemy from immediately returning to Madinah.",
      },
      {
        title: "Lessons in obedience, patience, and recovery",
        body: "Uhud teaches that disobedience can carry collective consequences, while leadership must still preserve unity and hope. The Qur'anic treatment of the event links patience, consultation, forgiveness, courage, and freedom from attachment to worldly gain.",
      },
    ],
    objectives: [
      "Explain the aftermath of uhud.",
      "Explain lessons in obedience, patience, and recovery.",
    ],
    coreTerms: ["aftermaths", "lessons", "uhud", "aftermath", "obedience", "patience", "recovery"],
    misconception:
      "Accountability after Uhud did not mean despair or permanent blame; correction was joined to forgiveness, consultation, and renewed resolve.",
    keywords: ["aftermath", "uhud", "lessons", "obedience", "patience", "recovery"],
    cards: [
      {
        id: "ser-08-card-1",
        front: "What should you remember about “The aftermath of Uhud”?",
        back: "The Muslims buried their martyrs, mourned painful losses, and confronted the human causes of the reversal. The pursuit toward Hamra al-Asad signaled that the community had not collapsed and discouraged the enemy from immediately returning to Madinah.",
        source: "SER transcript · Session 08",
        tags: ["the", "aftermath", "of", "uhud"],
      },
      {
        id: "ser-08-card-2",
        front: "What should you remember about “Lessons in obedience, patience, and recovery”?",
        back: "Uhud teaches that disobedience can carry collective consequences, while leadership must still preserve unity and hope. The Qur'anic treatment of the event links patience, consultation, forgiveness, courage, and freedom from attachment to worldly gain.",
        source: "SER transcript · Session 08",
        tags: ["lessons", "in", "obedience", "patience"],
      },
    ],
    quiz: [
      {
        id: "ser-08-q1",
        question:
          "Which Session 8 topic is best described here: The Muslims buried their martyrs, mourned painful losses, and confronted the human causes of the reversal.",
        options: [
          "The aftermath of Uhud",
          "Lessons in obedience, patience, and recovery",
          "Security challenges after Uhud",
          "Al-Raji and Bi'r Ma'unah",
        ],
        correct: 0,
        explanation:
          "This describes “The aftermath of Uhud.” The Muslims buried their martyrs, mourned painful losses, and confronted the human causes of the reversal. The pursuit toward Hamra al-Asad signaled that the community had not collapsed and discouraged the enemy from immediately returning to Madinah.",
      },
      {
        id: "ser-08-q2",
        question:
          "Which Session 8 topic is best described here: Uhud teaches that disobedience can carry collective consequences, while leadership must still preserve unity and hope.",
        options: [
          "The aftermath of Uhud",
          "Al-Raji and Bi'r Ma'unah",
          "The campaign of Banu al-Nadir",
          "Lessons in obedience, patience, and recovery",
        ],
        correct: 3,
        explanation:
          "This describes “Lessons in obedience, patience, and recovery.” Uhud teaches that disobedience can carry collective consequences, while leadership must still preserve unity and hope. The Qur'anic treatment of the event links patience, consultation, forgiveness, courage, and freedom from attachment to worldly gain.",
      },
    ],
    keyTakeaway:
      "A setback becomes formative when its causes are faced truthfully, its wounded are cared for, and the community resumes its responsibilities.",
    sourceTranscript: "../../../../SER/transcript/08.md",
  },
  {
    id: 9,
    lessonId: 9,
    title: "Between Uhud and Al-Ahzab (1)",
    slug: "session-9",
    url: "",
    summary:
      "The period after Uhud included several severe security crises: the killings at al-Raji' and Bi'r Ma'unah and the conflict with Banu al-Nadir. These events exposed the risks faced by teachers and envoys, the fragility of alliances, and the continuing effort to protect Madinah.",
    learningSections: [
      {
        title: "Security challenges after Uhud",
        body: "Uhud encouraged hostile groups to test Madinah through raids, deception, and alliance-building. The Prophet responded with intelligence, limited expeditions, and measured action suited to each threat rather than a single undifferentiated policy.",
      },
      {
        title: "Al-Raji and Bi'r Ma'unah",
        body: "Muslim teachers were requested and then betrayed in two separate incidents, leading to the deaths or capture of several Companions. Their loss was especially painful because they had travelled to teach, and the reports preserve examples of courage, loyalty, and steadfastness under treachery.",
      },
      {
        title: "The campaign of Banu al-Nadir",
        body: "Banu al-Nadir were confronted after a reported plot against the Prophet and the collapse of their covenant relationship. Their strongholds were besieged and they departed from Madinah, while Qur'anic guidance drew attention to misplaced confidence in fortifications and alliances.",
      },
    ],
    objectives: [
      "Explain security challenges after uhud.",
      "Explain al-raji and bi'r ma'unah.",
      "Explain the campaign of banu al-nadir.",
    ],
    coreTerms: ["between", "uhud", "al-ahzab", "security", "challenges", "after", "al-raji"],
    misconception:
      "Al-Raji', Bi'r Ma'unah, and Banu al-Nadir are distinct episodes with different actors and causes; merging them obscures the chronology.",
    keywords: ["security", "challenges", "after", "uhud", "raji", "maunah", "campaign", "banu"],
    cards: [
      {
        id: "ser-09-card-1",
        front: "What should you remember about “Security challenges after Uhud”?",
        back: "Uhud encouraged hostile groups to test Madinah through raids, deception, and alliance-building. The Prophet responded with intelligence, limited expeditions, and measured action suited to each threat rather than a single undifferentiated policy.",
        source: "SER transcript · Session 09",
        tags: ["security", "challenges", "after", "uhud"],
      },
      {
        id: "ser-09-card-2",
        front: "What should you remember about “Al-Raji and Bi'r Ma'unah”?",
        back: "Muslim teachers were requested and then betrayed in two separate incidents, leading to the deaths or capture of several Companions. Their loss was especially painful because they had travelled to teach, and the reports preserve examples of courage, loyalty, and steadfastness under treachery.",
        source: "SER transcript · Session 09",
        tags: ["al", "raji", "and", "bir"],
      },
      {
        id: "ser-09-card-3",
        front: "What should you remember about “The campaign of Banu al-Nadir”?",
        back: "Banu al-Nadir were confronted after a reported plot against the Prophet and the collapse of their covenant relationship. Their strongholds were besieged and they departed from Madinah, while Qur'anic guidance drew attention to misplaced confidence in fortifications and alliances.",
        source: "SER transcript · Session 09",
        tags: ["the", "campaign", "of", "banu"],
      },
    ],
    quiz: [
      {
        id: "ser-09-q1",
        question:
          "Which Session 9 topic is best described here: Uhud encouraged hostile groups to test Madinah through raids, deception, and alliance-building.",
        options: [
          "Al-Raji and Bi'r Ma'unah",
          "The campaign of Banu al-Nadir",
          "Military events before Al-Ahzab",
          "Security challenges after Uhud",
        ],
        correct: 3,
        explanation:
          "This describes “Security challenges after Uhud.” Uhud encouraged hostile groups to test Madinah through raids, deception, and alliance-building. The Prophet responded with intelligence, limited expeditions, and measured action suited to each threat rather than a single undifferentiated policy.",
      },
      {
        id: "ser-09-q2",
        question:
          "Which Session 9 topic is best described here: Muslim teachers were requested and then betrayed in two separate incidents, leading to the deaths or capture of several Companions.",
        options: [
          "The campaign of Banu al-Nadir",
          "Nonmilitary events and community development",
          "Al-Raji and Bi'r Ma'unah",
          "Security challenges after Uhud",
        ],
        correct: 2,
        explanation:
          "This describes “Al-Raji and Bi'r Ma'unah.” Muslim teachers were requested and then betrayed in two separate incidents, leading to the deaths or capture of several Companions. Their loss was especially painful because they had travelled to teach, and the reports preserve examples of courage, loyalty, and steadfastness under treachery.",
      },
      {
        id: "ser-09-q3",
        question:
          "Which Session 9 topic is best described here: Banu al-Nadir were confronted after a reported plot against the Prophet and the collapse of their covenant relationship.",
        options: [
          "The confederate threat and preparations",
          "The campaign of Banu al-Nadir",
          "Security challenges after Uhud",
          "Al-Raji and Bi'r Ma'unah",
        ],
        correct: 1,
        explanation:
          "This describes “The campaign of Banu al-Nadir.” Banu al-Nadir were confronted after a reported plot against the Prophet and the collapse of their covenant relationship. Their strongholds were besieged and they departed from Madinah, while Qur'anic guidance drew attention to misplaced confidence in fortifications and alliances.",
      },
    ],
    keyTakeaway:
      "The tragedies after Uhud show why invitations, alliances, and security guarantees must be evaluated carefully without abandoning the duty to teach.",
    sourceTranscript: "../../../../SER/transcript/09.md",
  },
  {
    id: 10,
    lessonId: 10,
    title: "Between Uhud and Al-Ahzab (2)",
    slug: "session-10",
    url: "",
    summary:
      "Between Uhud and the Battle of the Confederates, military readiness continued alongside the development of family, worship, and community law. The period shows how the Prophet managed deterrence and local threats without allowing conflict to suspend the ordinary work of building society.",
    learningSections: [
      {
        title: "Military events before Al-Ahzab",
        body: "The Muslims answered threats, maintained patrols, and demonstrated readiness after Uhud, including the promised return toward Badr. Some reports differ over the dating of individual expeditions, so the broad sequence is firmer than every proposed date.",
      },
      {
        title: "Nonmilitary events and community development",
        body: "Revelation and Prophetic guidance continued to shape worship, family relations, social conduct, and communal identity. These developments explain the resilience later displayed during the siege of Madinah: the community under pressure was also a community being educated and organized.",
      },
    ],
    objectives: [
      "Explain military events before al-ahzab.",
      "Explain nonmilitary events and community development.",
    ],
    coreTerms: ["between", "uhud", "al-ahzab", "military", "before", "nonmilitary", "community"],
    misconception:
      "Periods named between major battles were not empty intervals: law, worship, family life, diplomacy, and security continued to develop.",
    keywords: ["military", "events", "before", "ahzab", "nonmilitary", "community", "development"],
    cards: [
      {
        id: "ser-10-card-1",
        front: "What should you remember about “Military events before Al-Ahzab”?",
        back: "The Muslims answered threats, maintained patrols, and demonstrated readiness after Uhud, including the promised return toward Badr. Some reports differ over the dating of individual expeditions, so the broad sequence is firmer than every proposed date.",
        source: "SER transcript · Session 10",
        tags: ["military", "events", "before", "al"],
      },
      {
        id: "ser-10-card-2",
        front: "What should you remember about “Nonmilitary events and community development”?",
        back: "Revelation and Prophetic guidance continued to shape worship, family relations, social conduct, and communal identity. These developments explain the resilience later displayed during the siege of Madinah: the community under pressure was also a community being educated and organized.",
        source: "SER transcript · Session 10",
        tags: ["nonmilitary", "events", "and", "community"],
      },
    ],
    quiz: [
      {
        id: "ser-10-q1",
        question:
          "Which Session 10 topic is best described here: The Muslims answered threats, maintained patrols, and demonstrated readiness after Uhud, including the promised return toward Badr.",
        options: [
          "The confederate threat and preparations",
          "The trench and the siege",
          "Military events before Al-Ahzab",
          "Nonmilitary events and community development",
        ],
        correct: 2,
        explanation:
          "This describes “Military events before Al-Ahzab.” The Muslims answered threats, maintained patrols, and demonstrated readiness after Uhud, including the promised return toward Badr. Some reports differ over the dating of individual expeditions, so the broad sequence is firmer than every proposed date.",
      },
      {
        id: "ser-10-q2",
        question:
          "Which Session 10 topic is best described here: Revelation and Prophetic guidance continued to shape worship, family relations, social conduct, and communal identity.",
        options: [
          "The collapse of the coalition",
          "Nonmilitary events and community development",
          "Military events before Al-Ahzab",
          "The trench and the siege",
        ],
        correct: 1,
        explanation:
          "This describes “Nonmilitary events and community development.” Revelation and Prophetic guidance continued to shape worship, family relations, social conduct, and communal identity. These developments explain the resilience later displayed during the siege of Madinah: the community under pressure was also a community being educated and organized.",
      },
    ],
    keyTakeaway:
      "Seerah chronology includes both campaigns and community formation; each helps explain the other.",
    sourceTranscript: "../../../../SER/transcript/10.md",
  },
  {
    id: 11,
    lessonId: 11,
    title: "The Battle of Al-Ahzab",
    slug: "session-11",
    url: "",
    summary:
      "At al-Ahzab, Quraysh and allied tribes assembled a confederate force to overwhelm Madinah. The Muslims adopted the unfamiliar defensive strategy of a trench, endured a prolonged siege, and survived a crisis intensified by fear, scarcity, and the breakdown of trust with Banu Qurayzah.",
    learningSections: [
      {
        title: "The confederate threat and preparations",
        body: "A broad coalition approached Madinah with the aim of ending the Muslim community's growing power. Salman al-Farisi's trench proposal was adopted through consultation, and the Muslims worked under severe pressure to block the most exposed approach to the city.",
      },
      {
        title: "The trench and the siege",
        body: "The trench prevented the confederates from using their numerical advantage in a normal assault. Hunger, cold, continuous watch, and fear tested the believers, while hypocritical responses revealed how differently people interpreted the same crisis.",
      },
      {
        title: "The collapse of the coalition",
        body: "The coalition failed to break the defenses or maintain unity. Failed negotiations, mistrust, worsening conditions, and a powerful wind contributed to its withdrawal, ending the immediate threat without a large open battle.",
      },
    ],
    objectives: [
      "Explain the confederate threat and preparations.",
      "Explain the trench and the siege.",
      "Explain the collapse of the coalition.",
    ],
    coreTerms: ["al-ahzab", "confederate", "threat", "preparations", "trench", "siege", "collapse"],
    misconception:
      "The trench was a practical means, not a substitute for faith; the session presents planning and reliance upon Allah as complementary.",
    keywords: ["confederate", "threat", "preparations", "trench", "siege", "collapse", "coalition"],
    cards: [
      {
        id: "ser-11-card-1",
        front: "What should you remember about “The confederate threat and preparations”?",
        back: "A broad coalition approached Madinah with the aim of ending the Muslim community's growing power. Salman al-Farisi's trench proposal was adopted through consultation, and the Muslims worked under severe pressure to block the most exposed approach to the city.",
        source: "SER transcript · Session 11",
        tags: ["the", "confederate", "threat", "and"],
      },
      {
        id: "ser-11-card-2",
        front: "What should you remember about “The trench and the siege”?",
        back: "The trench prevented the confederates from using their numerical advantage in a normal assault. Hunger, cold, continuous watch, and fear tested the believers, while hypocritical responses revealed how differently people interpreted the same crisis.",
        source: "SER transcript · Session 11",
        tags: ["the", "trench", "and", "the"],
      },
      {
        id: "ser-11-card-3",
        front: "What should you remember about “The collapse of the coalition”?",
        back: "The coalition failed to break the defenses or maintain unity. Failed negotiations, mistrust, worsening conditions, and a powerful wind contributed to its withdrawal, ending the immediate threat without a large open battle.",
        source: "SER transcript · Session 11",
        tags: ["the", "collapse", "of", "the"],
      },
    ],
    quiz: [
      {
        id: "ser-11-q1",
        question:
          "Which Session 11 topic is best described here: A broad coalition approached Madinah with the aim of ending the Muslim community's growing power.",
        options: [
          "Aftermath and lessons of Al-Ahzab",
          "The confederate threat and preparations",
          "The trench and the siege",
          "The collapse of the coalition",
        ],
        correct: 1,
        explanation:
          "This describes “The confederate threat and preparations.” A broad coalition approached Madinah with the aim of ending the Muslim community's growing power. Salman al-Farisi's trench proposal was adopted through consultation, and the Muslims worked under severe pressure to block the most exposed approach to the city.",
      },
      {
        id: "ser-11-q2",
        question:
          "Which Session 11 topic is best described here: The trench prevented the confederates from using their numerical advantage in a normal assault.",
        options: [
          "The trench and the siege",
          "The confederate threat and preparations",
          "The collapse of the coalition",
          "The campaign of Banu Qurayzah",
        ],
        correct: 0,
        explanation:
          "This describes “The trench and the siege.” The trench prevented the confederates from using their numerical advantage in a normal assault. Hunger, cold, continuous watch, and fear tested the believers, while hypocritical responses revealed how differently people interpreted the same crisis.",
      },
      {
        id: "ser-11-q3",
        question:
          "Which Session 11 topic is best described here: The coalition failed to break the defenses or maintain unity.",
        options: [
          "The confederate threat and preparations",
          "The trench and the siege",
          "Judgment and historical context",
          "The collapse of the coalition",
        ],
        correct: 3,
        explanation:
          "This describes “The collapse of the coalition.” The coalition failed to break the defenses or maintain unity. Failed negotiations, mistrust, worsening conditions, and a powerful wind contributed to its withdrawal, ending the immediate threat without a large open battle.",
      },
    ],
    keyTakeaway:
      "Al-Ahzab was won through consultation, defensive innovation, endurance, and Allah's disruption of a coalition that could not sustain its siege.",
    sourceTranscript: "../../../../SER/transcript/11.md",
  },
  {
    id: 12,
    lessonId: 12,
    title: "Al-Ahzab Outcome & Banu Qurayzah",
    slug: "session-12",
    url: "",
    summary:
      "After the confederates withdrew, the Prophet moved against Banu Qurayzah over their conduct during the siege. The resulting surrender and judgment are presented as a wartime covenant case, with Sa'd ibn Mu'adh chosen to arbitrate and the historical circumstances essential to understanding the outcome.",
    learningSections: [
      {
        title: "Aftermath and lessons of Al-Ahzab",
        body: "The failure of the confederates marked a strategic change: Quraysh had expended enormous effort without defeating Madinah. The episode taught vigilance, consultation, perseverance, and the danger posed when an internal covenant collapses during an external siege.",
      },
      {
        title: "The campaign of Banu Qurayzah",
        body: "The Muslims besieged Banu Qurayzah after the confederate withdrawal because of their reported wartime breach. They eventually surrendered and accepted arbitration connected to their former ally, Sa'd ibn Mu'adh.",
      },
      {
        title: "Judgment and historical context",
        body: "Sa'd's judgment dealt with the combatant and captive population according to the case presented after the siege. Responsible study preserves differences among transmitted details and does not detach the judgment from treason during an existential war.",
      },
    ],
    objectives: [
      "Explain aftermath and lessons of al-ahzab.",
      "Explain the campaign of banu qurayzah.",
      "Explain judgment and historical context.",
    ],
    coreTerms: ["al-ahzab", "outcome", "banu", "qurayzah", "aftermath", "lessons", "campaign"],
    misconception:
      "Removing the siege, covenant, arbitration, and seventh-century wartime setting turns a difficult historical case into a misleading slogan.",
    keywords: [
      "aftermath",
      "lessons",
      "ahzab",
      "campaign",
      "banu",
      "qurayzah",
      "judgment",
      "historical",
    ],
    cards: [
      {
        id: "ser-12-card-1",
        front: "What should you remember about “Aftermath and lessons of Al-Ahzab”?",
        back: "The failure of the confederates marked a strategic change: Quraysh had expended enormous effort without defeating Madinah. The episode taught vigilance, consultation, perseverance, and the danger posed when an internal covenant collapses during an external siege.",
        source: "SER transcript · Session 12",
        tags: ["aftermath", "and", "lessons", "of"],
      },
      {
        id: "ser-12-card-2",
        front: "What should you remember about “The campaign of Banu Qurayzah”?",
        back: "The Muslims besieged Banu Qurayzah after the confederate withdrawal because of their reported wartime breach. They eventually surrendered and accepted arbitration connected to their former ally, Sa'd ibn Mu'adh.",
        source: "SER transcript · Session 12",
        tags: ["the", "campaign", "of", "banu"],
      },
      {
        id: "ser-12-card-3",
        front: "What should you remember about “Judgment and historical context”?",
        back: "Sa'd's judgment dealt with the combatant and captive population according to the case presented after the siege. Responsible study preserves differences among transmitted details and does not detach the judgment from treason during an existential war.",
        source: "SER transcript · Session 12",
        tags: ["judgment", "and", "historical", "context"],
      },
    ],
    quiz: [
      {
        id: "ser-12-q1",
        question:
          "Which Session 12 topic is best described here: The failure of the confederates marked a strategic change: Quraysh had expended enormous effort without defeating Madinah.",
        options: [
          "Aftermath and lessons of Al-Ahzab",
          "The campaign of Banu Qurayzah",
          "Judgment and historical context",
          "The operation against Abu Rafi",
        ],
        correct: 0,
        explanation:
          "This describes “Aftermath and lessons of Al-Ahzab.” The failure of the confederates marked a strategic change: Quraysh had expended enormous effort without defeating Madinah. The episode taught vigilance, consultation, perseverance, and the danger posed when an internal covenant collapses during an external siege.",
      },
      {
        id: "ser-12-q2",
        question:
          "Which Session 12 topic is best described here: The Muslims besieged Banu Qurayzah after the confederate withdrawal because of their reported wartime breach.",
        options: [
          "Aftermath and lessons of Al-Ahzab",
          "Judgment and historical context",
          "The marriage to Umm Habibah",
          "The campaign of Banu Qurayzah",
        ],
        correct: 3,
        explanation:
          "This describes “The campaign of Banu Qurayzah.” The Muslims besieged Banu Qurayzah after the confederate withdrawal because of their reported wartime breach. They eventually surrendered and accepted arbitration connected to their former ally, Sa'd ibn Mu'adh.",
      },
      {
        id: "ser-12-q3",
        question:
          "Which Session 12 topic is best described here: Sa'd's judgment dealt with the combatant and captive population according to the case presented after the siege.",
        options: [
          "The campaign of Banu Qurayzah",
          "The marriage to Zaynab bint Jahsh",
          "Judgment and historical context",
          "Aftermath and lessons of Al-Ahzab",
        ],
        correct: 2,
        explanation:
          "This describes “Judgment and historical context.” Sa'd's judgment dealt with the combatant and captive population according to the case presented after the siege. Responsible study preserves differences among transmitted details and does not detach the judgment from treason during an existential war.",
      },
    ],
    keyTakeaway:
      "Banu Qurayzah must be studied as a specific wartime breach and legal judgment, not as a timeless judgment upon a religious or ethnic group.",
    sourceTranscript: "../../../../SER/transcript/12.md",
  },
  {
    id: 13,
    lessonId: 13,
    title: "Between Al-Ahzab & Al-Hudaybiyah (1)",
    slug: "session-13",
    url: "",
    summary:
      "This session surveys distinct events after al-Ahzab: the operation against Abu Rafi' and the Prophet's marriages to Umm Habibah and Zaynab bint Jahsh. Together they show the continuing interaction of security, alliance, family law, and revelation.",
    learningSections: [
      {
        title: "The operation against Abu Rafi",
        body: "Abu Rafi' is described in the sources as an active supporter and financier of forces hostile to Madinah. The operation against him belongs to the continuing struggle against organizers of war, not to a general policy toward people who merely criticized Islam.",
      },
      {
        title: "The marriage to Umm Habibah",
        body: "Umm Habibah had emigrated to Abyssinia and remained committed to Islam under difficult family circumstances. Her marriage to the Prophet honored and protected her and also carried social significance because she was the daughter of Abu Sufyan.",
      },
      {
        title: "The marriage to Zaynab bint Jahsh",
        body: "Zaynab had previously been married to Zayd ibn Harithah, who had been treated socially as an adopted son. Her later marriage to the Prophet demonstrated that an adopted son's former wife does not carry the same prohibition as a biological son's former wife, overturning an entrenched pre-Islamic assumption.",
      },
    ],
    objectives: [
      "Explain the operation against abu rafi.",
      "Explain the marriage to umm habibah.",
      "Explain the marriage to zaynab bint jahsh.",
    ],
    coreTerms: ["between", "al-ahzab", "al-hudaybiyah", "operation", "against", "rafi", "marriage"],
    misconception:
      "The Prophet's marriages cannot all be explained by one motive; each has its own chronology, legal setting, and social consequences.",
    keywords: ["operation", "against", "rafi", "marriage", "habibah", "zaynab", "bint", "jahsh"],
    cards: [
      {
        id: "ser-13-card-1",
        front: "What should you remember about “The operation against Abu Rafi”?",
        back: "Abu Rafi' is described in the sources as an active supporter and financier of forces hostile to Madinah. The operation against him belongs to the continuing struggle against organizers of war, not to a general policy toward people who merely criticized Islam.",
        source: "SER transcript · Session 13",
        tags: ["the", "operation", "against", "abu"],
      },
      {
        id: "ser-13-card-2",
        front: "What should you remember about “The marriage to Umm Habibah”?",
        back: "Umm Habibah had emigrated to Abyssinia and remained committed to Islam under difficult family circumstances. Her marriage to the Prophet honored and protected her and also carried social significance because she was the daughter of Abu Sufyan.",
        source: "SER transcript · Session 13",
        tags: ["the", "marriage", "to", "umm"],
      },
      {
        id: "ser-13-card-3",
        front: "What should you remember about “The marriage to Zaynab bint Jahsh”?",
        back: "Zaynab had previously been married to Zayd ibn Harithah, who had been treated socially as an adopted son. Her later marriage to the Prophet demonstrated that an adopted son's former wife does not carry the same prohibition as a biological son's former wife, overturning an entrenched pre-Islamic assumption.",
        source: "SER transcript · Session 13",
        tags: ["the", "marriage", "to", "zaynab"],
      },
    ],
    quiz: [
      {
        id: "ser-13-q1",
        question:
          "Which Session 13 topic is best described here: Abu Rafi' is described in the sources as an active supporter and financier of forces hostile to Madinah.",
        options: [
          "The marriage to Umm Habibah",
          "The marriage to Zaynab bint Jahsh",
          "Minor military operations",
          "The operation against Abu Rafi",
        ],
        correct: 3,
        explanation:
          "This describes “The operation against Abu Rafi.” Abu Rafi' is described in the sources as an active supporter and financier of forces hostile to Madinah. The operation against him belongs to the continuing struggle against organizers of war, not to a general policy toward people who merely criticized Islam.",
      },
      {
        id: "ser-13-q2",
        question:
          "Which Session 13 topic is best described here: Umm Habibah had emigrated to Abyssinia and remained committed to Islam under difficult family circumstances.",
        options: [
          "The marriage to Zaynab bint Jahsh",
          "Banu al-Mustaliq and Juwayriyah",
          "The marriage to Umm Habibah",
          "The operation against Abu Rafi",
        ],
        correct: 2,
        explanation:
          "This describes “The marriage to Umm Habibah.” Umm Habibah had emigrated to Abyssinia and remained committed to Islam under difficult family circumstances. Her marriage to the Prophet honored and protected her and also carried social significance because she was the daughter of Abu Sufyan.",
      },
      {
        id: "ser-13-q3",
        question:
          "Which Session 13 topic is best described here: Zaynab had previously been married to Zayd ibn Harithah, who had been treated socially as an adopted son.",
        options: [
          "The incident of the slander",
          "The marriage to Zaynab bint Jahsh",
          "The operation against Abu Rafi",
          "The marriage to Umm Habibah",
        ],
        correct: 1,
        explanation:
          "This describes “The marriage to Zaynab bint Jahsh.” Zaynab had previously been married to Zayd ibn Harithah, who had been treated socially as an adopted son. Her later marriage to the Prophet demonstrated that an adopted son's former wife does not carry the same prohibition as a biological son's former wife, overturning an entrenched pre-Islamic assumption.",
      },
    ],
    keyTakeaway:
      "Separate each event by its own cause and significance instead of forcing security operations and marriages into a single explanation.",
    sourceTranscript: "../../../../SER/transcript/13.md",
  },
  {
    id: 14,
    lessonId: 14,
    title: "Between Al-Ahzab & Al-Hudaybiyah (2)",
    slug: "session-14",
    url: "",
    summary:
      "The campaign of Banu al-Mustaliq produced major social consequences beyond its military result. The marriage to Juwayriyah encouraged the release of captives, while the slander against Aishah tested the community's standards of evidence, speech, loyalty, and repentance.",
    learningSections: [
      {
        title: "Minor military operations",
        body: "Several smaller expeditions addressed local threats and helped stabilize routes around Madinah. Their limited scale should not obscure their role in intelligence, deterrence, and the broader movement toward a more secure community.",
      },
      {
        title: "Banu al-Mustaliq and Juwayriyah",
        body: "The Muslims confronted Banu al-Mustaliq after reports of mobilization. Juwayriyah bint al-Harith later married the Prophet, and the Companions freed many related captives because they had become connected to the Prophet's family.",
      },
      {
        title: "The incident of the slander",
        body: "A rumor falsely accusing Aishah spread after the return journey and caused intense distress in the Prophet's household and the wider community. Revelation declared her innocence and established lasting guidance concerning proof, good opinion, restraint, and penalties for false accusation.",
      },
    ],
    objectives: [
      "Explain minor military operations.",
      "Explain banu al-mustaliq and juwayriyah.",
      "Explain the incident of the slander.",
    ],
    coreTerms: ["between", "al-ahzab", "al-hudaybiyah", "minor", "military", "operations", "banu"],
    misconception:
      "Repeating a rumor with disclaimers is not moral neutrality; the Qur'anic response treats circulation itself as a serious responsibility.",
    keywords: [
      "minor",
      "military",
      "operations",
      "banu",
      "mustaliq",
      "juwayriyah",
      "incident",
      "slander",
    ],
    cards: [
      {
        id: "ser-14-card-1",
        front: "What should you remember about “Minor military operations”?",
        back: "Several smaller expeditions addressed local threats and helped stabilize routes around Madinah. Their limited scale should not obscure their role in intelligence, deterrence, and the broader movement toward a more secure community.",
        source: "SER transcript · Session 14",
        tags: ["minor", "military", "operations"],
      },
      {
        id: "ser-14-card-2",
        front: "What should you remember about “Banu al-Mustaliq and Juwayriyah”?",
        back: "The Muslims confronted Banu al-Mustaliq after reports of mobilization. Juwayriyah bint al-Harith later married the Prophet, and the Companions freed many related captives because they had become connected to the Prophet's family.",
        source: "SER transcript · Session 14",
        tags: ["banu", "al", "mustaliq", "and"],
      },
      {
        id: "ser-14-card-3",
        front: "What should you remember about “The incident of the slander”?",
        back: "A rumor falsely accusing Aishah spread after the return journey and caused intense distress in the Prophet's household and the wider community. Revelation declared her innocence and established lasting guidance concerning proof, good opinion, restraint, and penalties for false accusation.",
        source: "SER transcript · Session 14",
        tags: ["the", "incident", "of", "the"],
      },
    ],
    quiz: [
      {
        id: "ser-14-q1",
        question:
          "Which Session 14 topic is best described here: Several smaller expeditions addressed local threats and helped stabilize routes around Madinah.",
        options: [
          "The incident of the slander",
          "Chronology from Hijrah to Badr",
          "Minor military operations",
          "Banu al-Mustaliq and Juwayriyah",
        ],
        correct: 2,
        explanation:
          "This describes “Minor military operations.” Several smaller expeditions addressed local threats and helped stabilize routes around Madinah. Their limited scale should not obscure their role in intelligence, deterrence, and the broader movement toward a more secure community.",
      },
      {
        id: "ser-14-q2",
        question:
          "Which Session 14 topic is best described here: The Muslims confronted Banu al-Mustaliq after reports of mobilization.",
        options: [
          "Uhud, internal threats, and Al-Ahzab",
          "Banu al-Mustaliq and Juwayriyah",
          "Minor military operations",
          "The incident of the slander",
        ],
        correct: 1,
        explanation:
          "This describes “Banu al-Mustaliq and Juwayriyah.” The Muslims confronted Banu al-Mustaliq after reports of mobilization. Juwayriyah bint al-Harith later married the Prophet, and the Companions freed many related captives because they had become connected to the Prophet's family.",
      },
      {
        id: "ser-14-q3",
        question:
          "Which Session 14 topic is best described here: A rumor falsely accusing Aishah spread after the return journey and caused intense distress in the Prophet's household and the wider community.",
        options: [
          "The incident of the slander",
          "Minor military operations",
          "Banu al-Mustaliq and Juwayriyah",
          "The road to Al-Hudaybiyah",
        ],
        correct: 0,
        explanation:
          "This describes “The incident of the slander.” A rumor falsely accusing Aishah spread after the return journey and caused intense distress in the Prophet's household and the wider community. Revelation declared her innocence and established lasting guidance concerning proof, good opinion, restraint, and penalties for false accusation.",
      },
    ],
    keyTakeaway:
      "The incident of the slander teaches believers to demand evidence, think well of others, and refuse to spread claims whose truth they do not know.",
    sourceTranscript: "../../../../SER/transcript/14.md",
  },
  {
    id: 15,
    lessonId: 15,
    title: "Midterm Revision",
    slug: "session-15",
    url: "",
    summary:
      "The midterm revision reconnects the first half of the Madinan Seerah: settlement after the Hijrah, Badr, Uhud, the internal security crises, and al-Ahzab. Its purpose is to make students explain causes and consequences across sessions instead of memorizing isolated names.",
    learningSections: [
      {
        title: "Chronology from Hijrah to Badr",
        body: "Review the transition from settlement and community formation to early expeditions and the confrontation at Badr. Pay attention to how Qurayshi hostility, commercial routes, alliances, consultation, and divine guidance fit the sequence.",
      },
      {
        title: "Uhud, internal threats, and Al-Ahzab",
        body: "Trace how the consequences of Badr led into Uhud and how the setback encouraged further threats around Madinah. The tragedies and covenant crises that followed culminated in the confederate siege and its failure.",
      },
      {
        title: "The road to Al-Hudaybiyah",
        body: "By the end of this period, Quraysh had failed to destroy Madinah and the strategic initiative was beginning to change. That background is necessary for understanding why a peaceful pilgrimage journey and negotiated treaty could become the next decisive opening.",
      },
    ],
    objectives: [
      "Explain chronology from hijrah to badr.",
      "Explain uhud, internal threats, and al-ahzab.",
      "Explain the road to al-hudaybiyah.",
    ],
    coreTerms: ["midterm", "revision", "chronology", "hijrah", "badr", "uhud", "internal"],
    misconception:
      "Knowing the order of battles is not enough if the political changes, covenant issues, and community lessons between them remain unclear.",
    keywords: ["chronology", "from", "hijrah", "badr", "uhud", "internal", "threats", "ahzab"],
    cards: [
      {
        id: "ser-15-card-1",
        front: "What should you remember about “Chronology from Hijrah to Badr”?",
        back: "Review the transition from settlement and community formation to early expeditions and the confrontation at Badr. Pay attention to how Qurayshi hostility, commercial routes, alliances, consultation, and divine guidance fit the sequence.",
        source: "SER transcript · Session 15",
        tags: ["chronology", "from", "hijrah", "to"],
      },
      {
        id: "ser-15-card-2",
        front: "What should you remember about “Uhud, internal threats, and Al-Ahzab”?",
        back: "Trace how the consequences of Badr led into Uhud and how the setback encouraged further threats around Madinah. The tragedies and covenant crises that followed culminated in the confederate siege and its failure.",
        source: "SER transcript · Session 15",
        tags: ["uhud", "internal", "threats", "and"],
      },
      {
        id: "ser-15-card-3",
        front: "What should you remember about “The road to Al-Hudaybiyah”?",
        back: "By the end of this period, Quraysh had failed to destroy Madinah and the strategic initiative was beginning to change. That background is necessary for understanding why a peaceful pilgrimage journey and negotiated treaty could become the next decisive opening.",
        source: "SER transcript · Session 15",
        tags: ["the", "road", "to", "al"],
      },
    ],
    quiz: [
      {
        id: "ser-15-q1",
        question:
          "Which Session 15 topic is best described here: Review the transition from settlement and community formation to early expeditions and the confrontation at Badr.",
        options: [
          "The journey toward Makkah",
          "Chronology from Hijrah to Badr",
          "Uhud, internal threats, and Al-Ahzab",
          "The road to Al-Hudaybiyah",
        ],
        correct: 1,
        explanation:
          "This describes “Chronology from Hijrah to Badr.” Review the transition from settlement and community formation to early expeditions and the confrontation at Badr. Pay attention to how Qurayshi hostility, commercial routes, alliances, consultation, and divine guidance fit the sequence.",
      },
      {
        id: "ser-15-q2",
        question:
          "Which Session 15 topic is best described here: Trace how the consequences of Badr led into Uhud and how the setback encouraged further threats around Madinah.",
        options: [
          "Uhud, internal threats, and Al-Ahzab",
          "Chronology from Hijrah to Badr",
          "The road to Al-Hudaybiyah",
          "Negotiations before the treaty",
        ],
        correct: 0,
        explanation:
          "This describes “Uhud, internal threats, and Al-Ahzab.” Trace how the consequences of Badr led into Uhud and how the setback encouraged further threats around Madinah. The tragedies and covenant crises that followed culminated in the confederate siege and its failure.",
      },
      {
        id: "ser-15-q3",
        question:
          "Which Session 15 topic is best described here: By the end of this period, Quraysh had failed to destroy Madinah and the strategic initiative was beginning to change.",
        options: [
          "Chronology from Hijrah to Badr",
          "Uhud, internal threats, and Al-Ahzab",
          "The pledge at Al-Hudaybiyah",
          "The road to Al-Hudaybiyah",
        ],
        correct: 3,
        explanation:
          "This describes “The road to Al-Hudaybiyah.” By the end of this period, Quraysh had failed to destroy Madinah and the strategic initiative was beginning to change. That background is necessary for understanding why a peaceful pilgrimage journey and negotiated treaty could become the next decisive opening.",
      },
    ],
    keyTakeaway:
      "A strong Seerah answer links chronology, cause, action, outcome, and lesson in that order.",
    sourceTranscript: "../../../../SER/transcript/15.md",
  },
  {
    id: 16,
    lessonId: 16,
    title: "Al-Hudaybiyah (1)",
    slug: "session-16",
    url: "",
    summary:
      "In the sixth year after Hijrah, the Prophet set out with his Companions intending Umrah rather than battle. Quraysh blocked their entry, negotiations followed, and the crisis over Uthman ibn Affan led to the pledge beneath the tree before a treaty was finally drafted.",
    learningSections: [
      {
        title: "The journey toward Makkah",
        body: "The Prophet travelled with pilgrims and sacrificial animals, signaling a peaceful religious purpose. When Quraysh prepared to block the route, the Muslims avoided a direct clash and camped at al-Hudaybiyah while envoys moved between the two sides.",
      },
      {
        title: "Negotiations before the treaty",
        body: "Different representatives visited the Muslim camp and saw both the pilgrims' intentions and their commitment to the Prophet. The discussions were tense because Quraysh feared the political meaning of allowing entry, while the Muslims did not want to violate the sanctuary.",
      },
      {
        title: "The pledge at Al-Hudaybiyah",
        body: "When a report spread that Uthman had been killed in Makkah, the Companions pledged steadfastness to the Prophet beneath a tree. The report proved false, but the pledge demonstrated unity and strengthened the Muslims' position before the final negotiation.",
      },
    ],
    objectives: [
      "Explain the journey toward makkah.",
      "Explain negotiations before the treaty.",
      "Explain the pledge at al-hudaybiyah.",
    ],
    coreTerms: ["al-hudaybiyah", "journey", "toward", "makkah", "negotiations", "before", "treaty"],
    misconception:
      "The expedition was not launched as an attempt to conquer Makkah; the pilgrims' state, route, and sacrifices demonstrated their declared intention of Umrah.",
    keywords: [
      "journey",
      "toward",
      "makkah",
      "negotiations",
      "before",
      "treaty",
      "pledge",
      "hudaybiyah",
    ],
    cards: [
      {
        id: "ser-16-card-1",
        front: "What should you remember about “The journey toward Makkah”?",
        back: "The Prophet travelled with pilgrims and sacrificial animals, signaling a peaceful religious purpose. When Quraysh prepared to block the route, the Muslims avoided a direct clash and camped at al-Hudaybiyah while envoys moved between the two sides.",
        source: "SER transcript · Session 16",
        tags: ["the", "journey", "toward", "makkah"],
      },
      {
        id: "ser-16-card-2",
        front: "What should you remember about “Negotiations before the treaty”?",
        back: "Different representatives visited the Muslim camp and saw both the pilgrims' intentions and their commitment to the Prophet. The discussions were tense because Quraysh feared the political meaning of allowing entry, while the Muslims did not want to violate the sanctuary.",
        source: "SER transcript · Session 16",
        tags: ["negotiations", "before", "the", "treaty"],
      },
      {
        id: "ser-16-card-3",
        front: "What should you remember about “The pledge at Al-Hudaybiyah”?",
        back: "When a report spread that Uthman had been killed in Makkah, the Companions pledged steadfastness to the Prophet beneath a tree. The report proved false, but the pledge demonstrated unity and strengthened the Muslims' position before the final negotiation.",
        source: "SER transcript · Session 16",
        tags: ["the", "pledge", "at", "al"],
      },
    ],
    quiz: [
      {
        id: "ser-16-q1",
        question:
          "Which Session 16 topic is best described here: The Prophet travelled with pilgrims and sacrificial animals, signaling a peaceful religious purpose.",
        options: [
          "The journey toward Makkah",
          "Negotiations before the treaty",
          "The pledge at Al-Hudaybiyah",
          "The treaty's complementary terms",
        ],
        correct: 0,
        explanation:
          "This describes “The journey toward Makkah.” The Prophet travelled with pilgrims and sacrificial animals, signaling a peaceful religious purpose. When Quraysh prepared to block the route, the Muslims avoided a direct clash and camped at al-Hudaybiyah while envoys moved between the two sides.",
      },
      {
        id: "ser-16-q2",
        question:
          "Which Session 16 topic is best described here: Different representatives visited the Muslim camp and saw both the pilgrims' intentions and their commitment to the Prophet.",
        options: [
          "The journey toward Makkah",
          "The pledge at Al-Hudaybiyah",
          "The aftermath of Al-Hudaybiyah",
          "Negotiations before the treaty",
        ],
        correct: 3,
        explanation:
          "This describes “Negotiations before the treaty.” Different representatives visited the Muslim camp and saw both the pilgrims' intentions and their commitment to the Prophet. The discussions were tense because Quraysh feared the political meaning of allowing entry, while the Muslims did not want to violate the sanctuary.",
      },
      {
        id: "ser-16-q3",
        question:
          "Which Session 16 topic is best described here: When a report spread that Uthman had been killed in Makkah, the Companions pledged steadfastness to the Prophet beneath a tree.",
        options: [
          "Negotiations before the treaty",
          "Why an apparent setback became victory",
          "The pledge at Al-Hudaybiyah",
          "The journey toward Makkah",
        ],
        correct: 2,
        explanation:
          "This describes “The pledge at Al-Hudaybiyah.” When a report spread that Uthman had been killed in Makkah, the Companions pledged steadfastness to the Prophet beneath a tree. The report proved false, but the pledge demonstrated unity and strengthened the Muslims' position before the final negotiation.",
      },
    ],
    keyTakeaway:
      "Al-Hudaybiyah shows how clarity of purpose, disciplined restraint, consultation, and loyalty can prevent a tense confrontation from becoming needless war.",
    sourceTranscript: "../../../../SER/transcript/16.md",
  },
  {
    id: 17,
    lessonId: 17,
    title: "Al-Hudaybiyah (2)",
    slug: "session-17",
    url: "",
    summary:
      "The Treaty of al-Hudaybiyah required the Muslims to postpone Umrah and accept terms that many Companions found painful. Yet the truce secured recognition, reduced immediate warfare, opened movement and conversation, and was identified in revelation as a clear victory.",
    learningSections: [
      {
        title: "The treaty's complementary terms",
        body: "The agreement established a truce, postponed the Muslims' pilgrimage until the following year, and allowed tribes to ally with either side. The return clause and the case of Abu Jandal were especially difficult, but the Prophet honored the completed agreement.",
      },
      {
        title: "The aftermath of Al-Hudaybiyah",
        body: "The Companions initially struggled to leave without performing Umrah, and the Prophet accepted Umm Salamah's wise counsel on how to move the group forward. On the return journey, revelation described the settlement as a clear opening and reframed the event beyond its immediate disappointment.",
      },
      {
        title: "Why an apparent setback became victory",
        body: "The treaty acknowledged the Muslims as a negotiating power and created space for safer travel, teaching, alliances, and da'wah. The rapid developments that followed show why strategic outcomes cannot be judged only by the emotional appearance of the signing moment.",
      },
    ],
    objectives: [
      "Explain the treaty's complementary terms.",
      "Explain the aftermath of al-hudaybiyah.",
      "Explain why an apparent setback became victory.",
    ],
    coreTerms: [
      "al-hudaybiyah",
      "treaty's",
      "complementary",
      "terms",
      "aftermath",
      "apparent",
      "setback",
    ],
    misconception:
      "Calling al-Hudaybiyah a victory does not mean every term felt favorable at the time; its value appeared through its wider and later effects.",
    keywords: [
      "treatys",
      "complementary",
      "terms",
      "aftermath",
      "hudaybiyah",
      "apparent",
      "setback",
      "became",
    ],
    cards: [
      {
        id: "ser-17-card-1",
        front: "What should you remember about “The treaty's complementary terms”?",
        back: "The agreement established a truce, postponed the Muslims' pilgrimage until the following year, and allowed tribes to ally with either side. The return clause and the case of Abu Jandal were especially difficult, but the Prophet honored the completed agreement.",
        source: "SER transcript · Session 17",
        tags: ["the", "treatys", "complementary", "terms"],
      },
      {
        id: "ser-17-card-2",
        front: "What should you remember about “The aftermath of Al-Hudaybiyah”?",
        back: "The Companions initially struggled to leave without performing Umrah, and the Prophet accepted Umm Salamah's wise counsel on how to move the group forward. On the return journey, revelation described the settlement as a clear opening and reframed the event beyond its immediate disappointment.",
        source: "SER transcript · Session 17",
        tags: ["the", "aftermath", "of", "al"],
      },
      {
        id: "ser-17-card-3",
        front: "What should you remember about “Why an apparent setback became victory”?",
        back: "The treaty acknowledged the Muslims as a negotiating power and created space for safer travel, teaching, alliances, and da'wah. The rapid developments that followed show why strategic outcomes cannot be judged only by the emotional appearance of the signing moment.",
        source: "SER transcript · Session 17",
        tags: ["why", "an", "apparent", "setback"],
      },
    ],
    quiz: [
      {
        id: "ser-17-q1",
        question:
          "Which Session 17 topic is best described here: The agreement established a truce, postponed the Muslims' pilgrimage until the following year, and allowed tribes to ally with either side.",
        options: [
          "The aftermath of Al-Hudaybiyah",
          "Why an apparent setback became victory",
          "Impact and lessons of Al-Hudaybiyah",
          "The treaty's complementary terms",
        ],
        correct: 3,
        explanation:
          "This describes “The treaty's complementary terms.” The agreement established a truce, postponed the Muslims' pilgrimage until the following year, and allowed tribes to ally with either side. The return clause and the case of Abu Jandal were especially difficult, but the Prophet honored the completed agreement.",
      },
      {
        id: "ser-17-q2",
        question:
          "Which Session 17 topic is best described here: The Companions initially struggled to leave without performing Umrah, and the Prophet accepted Umm Salamah's wise counsel on how to move the group forward.",
        options: [
          "Why an apparent setback became victory",
          "Expansion of da'wah after the treaty",
          "The aftermath of Al-Hudaybiyah",
          "The treaty's complementary terms",
        ],
        correct: 2,
        explanation:
          "This describes “The aftermath of Al-Hudaybiyah.” The Companions initially struggled to leave without performing Umrah, and the Prophet accepted Umm Salamah's wise counsel on how to move the group forward. On the return journey, revelation described the settlement as a clear opening and reframed the event beyond its immediate disappointment.",
      },
      {
        id: "ser-17-q3",
        question:
          "Which Session 17 topic is best described here: The treaty acknowledged the Muslims as a negotiating power and created space for safer travel, teaching, alliances, and da'wah.",
        options: [
          "Letters and outreach beyond Arabia",
          "Why an apparent setback became victory",
          "The treaty's complementary terms",
          "The aftermath of Al-Hudaybiyah",
        ],
        correct: 1,
        explanation:
          "This describes “Why an apparent setback became victory.” The treaty acknowledged the Muslims as a negotiating power and created space for safer travel, teaching, alliances, and da'wah. The rapid developments that followed show why strategic outcomes cannot be judged only by the emotional appearance of the signing moment.",
      },
    ],
    keyTakeaway:
      "A concession can serve a larger objective when it protects principle, creates peace, and opens opportunities that continued confrontation would close.",
    sourceTranscript: "../../../../SER/transcript/17.md",
  },
  {
    id: 18,
    lessonId: 18,
    title: "Post-Al-Hudaybiyah",
    slug: "session-18",
    url: "",
    summary:
      "Al-Hudaybiyah changed the environment in which Islam was communicated. With pressure from Quraysh reduced, the Prophet expanded outreach within Arabia and sent letters to rulers beyond it, presenting the message with confidence and diplomatic clarity.",
    learningSections: [
      {
        title: "Impact and lessons of Al-Hudaybiyah",
        body: "The treaty demonstrated patience, treaty-keeping, consultation, and attention to long-term benefit. It also separated temporary form from enduring principle: the Prophet accepted difficult wording and delay without surrendering the mission itself.",
      },
      {
        title: "Expansion of da'wah after the treaty",
        body: "Reduced warfare allowed more people to encounter Islam, visit Madinah, and speak with Muslims without the same level of tribal pressure. New alliances and conversions altered the balance so quickly that the period after the treaty became one of marked growth.",
      },
      {
        title: "Letters and outreach beyond Arabia",
        body: "The Prophet sent recognized envoys with letters to regional rulers, including the Byzantine and Persian emperors and other authorities. Their varied reactions illustrate that conveying a message faithfully is distinct from controlling how powerful recipients respond.",
      },
    ],
    objectives: [
      "Explain impact and lessons of al-hudaybiyah.",
      "Explain expansion of da'wah after the treaty.",
      "Explain letters and outreach beyond arabia.",
    ],
    coreTerms: [
      "post-al-hudaybiyah",
      "impact",
      "lessons",
      "al-hudaybiyah",
      "expansion",
      "da'wah",
      "after",
    ],
    misconception:
      "The letters to rulers were invitations and diplomatic communications, not proof that every recipient accepted Islam or understood the message in the same way.",
    keywords: [
      "impact",
      "lessons",
      "hudaybiyah",
      "expansion",
      "dawah",
      "after",
      "treaty",
      "letters",
    ],
    cards: [
      {
        id: "ser-18-card-1",
        front: "What should you remember about “Impact and lessons of Al-Hudaybiyah”?",
        back: "The treaty demonstrated patience, treaty-keeping, consultation, and attention to long-term benefit. It also separated temporary form from enduring principle: the Prophet accepted difficult wording and delay without surrendering the mission itself.",
        source: "SER transcript · Session 18",
        tags: ["impact", "and", "lessons", "of"],
      },
      {
        id: "ser-18-card-2",
        front: "What should you remember about “Expansion of da'wah after the treaty”?",
        back: "Reduced warfare allowed more people to encounter Islam, visit Madinah, and speak with Muslims without the same level of tribal pressure. New alliances and conversions altered the balance so quickly that the period after the treaty became one of marked growth.",
        source: "SER transcript · Session 18",
        tags: ["expansion", "of", "dawah", "after"],
      },
      {
        id: "ser-18-card-3",
        front: "What should you remember about “Letters and outreach beyond Arabia”?",
        back: "The Prophet sent recognized envoys with letters to regional rulers, including the Byzantine and Persian emperors and other authorities. Their varied reactions illustrate that conveying a message faithfully is distinct from controlling how powerful recipients respond.",
        source: "SER transcript · Session 18",
        tags: ["letters", "and", "outreach", "beyond"],
      },
    ],
    quiz: [
      {
        id: "ser-18-q1",
        question:
          "Which Session 18 topic is best described here: The treaty demonstrated patience, treaty-keeping, consultation, and attention to long-term benefit.",
        options: [
          "Letters and outreach beyond Arabia",
          "The pre-engagement phase of Khaybar",
          "Impact and lessons of Al-Hudaybiyah",
          "Expansion of da'wah after the treaty",
        ],
        correct: 2,
        explanation:
          "This describes “Impact and lessons of Al-Hudaybiyah.” The treaty demonstrated patience, treaty-keeping, consultation, and attention to long-term benefit. It also separated temporary form from enduring principle: the Prophet accepted difficult wording and delay without surrendering the mission itself.",
      },
      {
        id: "ser-18-q2",
        question:
          "Which Session 18 topic is best described here: Reduced warfare allowed more people to encounter Islam, visit Madinah, and speak with Muslims without the same level of tribal pressure.",
        options: [
          "The engagement phase of Khaybar",
          "Expansion of da'wah after the treaty",
          "Impact and lessons of Al-Hudaybiyah",
          "Letters and outreach beyond Arabia",
        ],
        correct: 1,
        explanation:
          "This describes “Expansion of da'wah after the treaty.” Reduced warfare allowed more people to encounter Islam, visit Madinah, and speak with Muslims without the same level of tribal pressure. New alliances and conversions altered the balance so quickly that the period after the treaty became one of marked growth.",
      },
      {
        id: "ser-18-q3",
        question:
          "Which Session 18 topic is best described here: The Prophet sent recognized envoys with letters to regional rulers, including the Byzantine and Persian emperors and other authorities.",
        options: [
          "Letters and outreach beyond Arabia",
          "Impact and lessons of Al-Hudaybiyah",
          "Expansion of da'wah after the treaty",
          "Outcomes and related rulings",
        ],
        correct: 0,
        explanation:
          "This describes “Letters and outreach beyond Arabia.” The Prophet sent recognized envoys with letters to regional rulers, including the Byzantine and Persian emperors and other authorities. Their varied reactions illustrate that conveying a message faithfully is distinct from controlling how powerful recipients respond.",
      },
    ],
    keyTakeaway:
      "Peaceful access and secure communication can advance da'wah more widely than permanent confrontation.",
    sourceTranscript: "../../../../SER/transcript/18.md",
  },
  {
    id: 19,
    lessonId: 19,
    title: "The Battle of Khaybar",
    slug: "session-19",
    url: "",
    summary:
      "The Khaybar campaign addressed a fortified center north of Madinah whose leaders were connected to continuing hostility after al-Ahzab. The Muslims took the strongholds in stages, and the settlement that followed reshaped security and agricultural arrangements in the region.",
    learningSections: [
      {
        title: "The pre-engagement phase of Khaybar",
        body: "The truce with Quraysh allowed the Muslims to address the northern threat without facing both fronts at once. The Prophet advanced with a prepared force and approached a settlement protected by multiple forts rather than one open battlefield.",
      },
      {
        title: "The engagement phase of Khaybar",
        body: "The strongholds were confronted in sequence, with resistance varying from place to place. The banner was entrusted to Ali ibn Abi Talib in a famous report, and the campaign ended as the principal fortifications came under Muslim control.",
      },
      {
        title: "Outcomes and related rulings",
        body: "The inhabitants were permitted to remain and cultivate the land under a crop-sharing arrangement subject to the Muslims' authority. The session also connects Khaybar to questions of spoils, land, food, treaties, and the attempted poisoning reported after the fighting.",
      },
    ],
    objectives: [
      "Explain the pre-engagement phase of khaybar.",
      "Explain the engagement phase of khaybar.",
      "Explain outcomes and related rulings.",
    ],
    coreTerms: ["khaybar", "pre-engagement", "engagement", "outcomes", "related", "rulings"],
    misconception:
      "Khaybar was not captured in a single assault; it involved several fortified positions, stages of fighting, and subsequent agreements.",
    keywords: ["engagement", "phase", "khaybar", "outcomes", "related", "rulings"],
    cards: [
      {
        id: "ser-19-card-1",
        front: "What should you remember about “The pre-engagement phase of Khaybar”?",
        back: "The truce with Quraysh allowed the Muslims to address the northern threat without facing both fronts at once. The Prophet advanced with a prepared force and approached a settlement protected by multiple forts rather than one open battlefield.",
        source: "SER transcript · Session 19",
        tags: ["the", "pre", "engagement", "phase"],
      },
      {
        id: "ser-19-card-2",
        front: "What should you remember about “The engagement phase of Khaybar”?",
        back: "The strongholds were confronted in sequence, with resistance varying from place to place. The banner was entrusted to Ali ibn Abi Talib in a famous report, and the campaign ended as the principal fortifications came under Muslim control.",
        source: "SER transcript · Session 19",
        tags: ["the", "engagement", "phase", "of"],
      },
      {
        id: "ser-19-card-3",
        front: "What should you remember about “Outcomes and related rulings”?",
        back: "The inhabitants were permitted to remain and cultivate the land under a crop-sharing arrangement subject to the Muslims' authority. The session also connects Khaybar to questions of spoils, land, food, treaties, and the attempted poisoning reported after the fighting.",
        source: "SER transcript · Session 19",
        tags: ["outcomes", "and", "related", "rulings"],
      },
    ],
    quiz: [
      {
        id: "ser-19-q1",
        question:
          "Which Session 19 topic is best described here: The truce with Quraysh allowed the Muslims to address the northern threat without facing both fronts at once.",
        options: [
          "Return of the Abyssinian emigrants",
          "The pre-engagement phase of Khaybar",
          "The engagement phase of Khaybar",
          "Outcomes and related rulings",
        ],
        correct: 1,
        explanation:
          "This describes “The pre-engagement phase of Khaybar.” The truce with Quraysh allowed the Muslims to address the northern threat without facing both fronts at once. The Prophet advanced with a prepared force and approached a settlement protected by multiple forts rather than one open battlefield.",
      },
      {
        id: "ser-19-q2",
        question:
          "Which Session 19 topic is best described here: The strongholds were confronted in sequence, with resistance varying from place to place.",
        options: [
          "The engagement phase of Khaybar",
          "The pre-engagement phase of Khaybar",
          "Outcomes and related rulings",
          "The compensatory Umrah",
        ],
        correct: 0,
        explanation:
          "This describes “The engagement phase of Khaybar.” The strongholds were confronted in sequence, with resistance varying from place to place. The banner was entrusted to Ali ibn Abi Talib in a famous report, and the campaign ended as the principal fortifications came under Muslim control.",
      },
      {
        id: "ser-19-q3",
        question:
          "Which Session 19 topic is best described here: The inhabitants were permitted to remain and cultivate the land under a crop-sharing arrangement subject to the Muslims' authority.",
        options: [
          "The pre-engagement phase of Khaybar",
          "The engagement phase of Khaybar",
          "Maymunah and the period's military operations",
          "Outcomes and related rulings",
        ],
        correct: 3,
        explanation:
          "This describes “Outcomes and related rulings.” The inhabitants were permitted to remain and cultivate the land under a crop-sharing arrangement subject to the Muslims' authority. The session also connects Khaybar to questions of spoils, land, food, treaties, and the attempted poisoning reported after the fighting.",
      },
    ],
    keyTakeaway:
      "Khaybar joined military success with negotiated postwar arrangements, showing that victory did not end the need for law, labor, and stable administration.",
    sourceTranscript: "../../../../SER/transcript/19.md",
  },
  {
    id: 20,
    lessonId: 20,
    title: "Between Khaybar & the Conquest",
    slug: "session-20",
    url: "",
    summary:
      "The period between Khaybar and the conquest of Makkah included the joyful return of the remaining Abyssinian emigrants, fulfillment of the postponed Umrah, the Prophet's marriage to Maymunah, and military operations that widened the community's reach.",
    learningSections: [
      {
        title: "Return of the Abyssinian emigrants",
        body: "Ja'far ibn Abi Talib and the remaining emigrants returned from Abyssinia around the time of Khaybar after years away from Makkah and Madinah. Their arrival reunited early believers whose migration had protected the community during its weakest years.",
      },
      {
        title: "The compensatory Umrah",
        body: "The Muslims entered Makkah the following year in fulfillment of al-Hudaybiyah and completed Umrah within the agreed time. Their order, strength, and devotion allowed Makkans to observe a community very different from the caricature promoted during years of war.",
      },
      {
        title: "Maymunah and the period's military operations",
        body: "The Prophet's marriage to Maymunah bint al-Harith strengthened family and tribal connections. Expeditions in this wider period addressed threats and extended contact beyond the Hijaz, preparing the setting for the major changes that followed.",
      },
    ],
    objectives: [
      "Explain return of the abyssinian emigrants.",
      "Explain the compensatory umrah.",
      "Explain maymunah and the period's military operations.",
    ],
    coreTerms: [
      "between",
      "khaybar",
      "conquest",
      "return",
      "abyssinian",
      "emigrants",
      "compensatory",
    ],
    misconception:
      "Umrat al-Qada was the agreed compensatory pilgrimage of the following year, not the conquest of Makkah.",
    keywords: [
      "return",
      "abyssinian",
      "emigrants",
      "compensatory",
      "umrah",
      "maymunah",
      "periods",
      "military",
    ],
    cards: [
      {
        id: "ser-20-card-1",
        front: "What should you remember about “Return of the Abyssinian emigrants”?",
        back: "Ja'far ibn Abi Talib and the remaining emigrants returned from Abyssinia around the time of Khaybar after years away from Makkah and Madinah. Their arrival reunited early believers whose migration had protected the community during its weakest years.",
        source: "SER transcript · Session 20",
        tags: ["return", "of", "the", "abyssinian"],
      },
      {
        id: "ser-20-card-2",
        front: "What should you remember about “The compensatory Umrah”?",
        back: "The Muslims entered Makkah the following year in fulfillment of al-Hudaybiyah and completed Umrah within the agreed time. Their order, strength, and devotion allowed Makkans to observe a community very different from the caricature promoted during years of war.",
        source: "SER transcript · Session 20",
        tags: ["the", "compensatory", "umrah"],
      },
      {
        id: "ser-20-card-3",
        front: "What should you remember about “Maymunah and the period's military operations”?",
        back: "The Prophet's marriage to Maymunah bint al-Harith strengthened family and tribal connections. Expeditions in this wider period addressed threats and extended contact beyond the Hijaz, preparing the setting for the major changes that followed.",
        source: "SER transcript · Session 20",
        tags: ["maymunah", "and", "the", "periods"],
      },
    ],
    quiz: [
      {
        id: "ser-20-q1",
        question:
          "Which Session 20 topic is best described here: Ja'far ibn Abi Talib and the remaining emigrants returned from Abyssinia around the time of Khaybar after years away from Makkah and Madinah.",
        options: [
          "Return of the Abyssinian emigrants",
          "The compensatory Umrah",
          "Maymunah and the period's military operations",
          "Events leading to the conquest",
        ],
        correct: 0,
        explanation:
          "This describes “Return of the Abyssinian emigrants.” Ja'far ibn Abi Talib and the remaining emigrants returned from Abyssinia around the time of Khaybar after years away from Makkah and Madinah. Their arrival reunited early believers whose migration had protected the community during its weakest years.",
      },
      {
        id: "ser-20-q2",
        question:
          "Which Session 20 topic is best described here: The Muslims entered Makkah the following year in fulfillment of al-Hudaybiyah and completed Umrah within the agreed time.",
        options: [
          "Return of the Abyssinian emigrants",
          "Maymunah and the period's military operations",
          "The entry into Makkah",
          "The compensatory Umrah",
        ],
        correct: 3,
        explanation:
          "This describes “The compensatory Umrah.” The Muslims entered Makkah the following year in fulfillment of al-Hudaybiyah and completed Umrah within the agreed time. Their order, strength, and devotion allowed Makkans to observe a community very different from the caricature promoted during years of war.",
      },
      {
        id: "ser-20-q3",
        question:
          "Which Session 20 topic is best described here: The Prophet's marriage to Maymunah bint al-Harith strengthened family and tribal connections.",
        options: [
          "The compensatory Umrah",
          "The conquest's religious and political impact",
          "Maymunah and the period's military operations",
          "Return of the Abyssinian emigrants",
        ],
        correct: 2,
        explanation:
          "This describes “Maymunah and the period's military operations.” The Prophet's marriage to Maymunah bint al-Harith strengthened family and tribal connections. Expeditions in this wider period addressed threats and extended contact beyond the Hijaz, preparing the setting for the major changes that followed.",
      },
    ],
    keyTakeaway:
      "This interval demonstrates how treaties create obligations to fulfill, opportunities to reconnect, and new conditions that still require vigilance.",
    sourceTranscript: "../../../../SER/transcript/20.md",
  },
  {
    id: 21,
    lessonId: 21,
    title: "The Great Conquest of Makkah",
    slug: "session-21",
    url: "",
    summary:
      "The conquest of Makkah followed a breach of the al-Hudaybiyah alliance system when Banu Bakr attacked Khuza'ah with Qurayshi support. The Prophet advanced with a large force, secured the city with limited fighting, announced broad amnesty, and cleansed the Ka'bah of idols.",
    learningSections: [
      {
        title: "Events leading to the conquest",
        body: "The attack on Khuza'ah violated the treaty framework and brought an appeal for help to the Prophet. Quraysh's attempt to repair the agreement failed, while the Muslims prepared in secrecy to reduce resistance and bloodshed.",
      },
      {
        title: "The entry into Makkah",
        body: "The Muslim army approached in several divisions and most of Makkah submitted without major fighting. The Prophet entered in humility, granted broad security, removed idols from the Ka'bah, and rejected the cycle of collective vengeance that many defeated enemies feared.",
      },
      {
        title: "The conquest's religious and political impact",
        body: "Quraysh's organized opposition ended and the sanctuary returned publicly to monotheistic worship. The change accelerated delegations and conversions across Arabia, but the events immediately after Makkah also showed that new strength would bring new tests.",
      },
    ],
    objectives: [
      "Explain events leading to the conquest.",
      "Explain the entry into makkah.",
      "Explain the conquest's religious and political impact.",
    ],
    coreTerms: ["great", "conquest", "makkah", "leading", "entry", "conquest's", "religious"],
    misconception:
      "The conquest was not entirely without resistance, but the strategy minimized fighting and prevented the city from becoming a scene of mass revenge.",
    keywords: [
      "events",
      "leading",
      "conquest",
      "entry",
      "into",
      "makkah",
      "conquests",
      "religious",
    ],
    cards: [
      {
        id: "ser-21-card-1",
        front: "What should you remember about “Events leading to the conquest”?",
        back: "The attack on Khuza'ah violated the treaty framework and brought an appeal for help to the Prophet. Quraysh's attempt to repair the agreement failed, while the Muslims prepared in secrecy to reduce resistance and bloodshed.",
        source: "SER transcript · Session 21",
        tags: ["events", "leading", "to", "the"],
      },
      {
        id: "ser-21-card-2",
        front: "What should you remember about “The entry into Makkah”?",
        back: "The Muslim army approached in several divisions and most of Makkah submitted without major fighting. The Prophet entered in humility, granted broad security, removed idols from the Ka'bah, and rejected the cycle of collective vengeance that many defeated enemies feared.",
        source: "SER transcript · Session 21",
        tags: ["the", "entry", "into", "makkah"],
      },
      {
        id: "ser-21-card-3",
        front: "What should you remember about “The conquest's religious and political impact”?",
        back: "Quraysh's organized opposition ended and the sanctuary returned publicly to monotheistic worship. The change accelerated delegations and conversions across Arabia, but the events immediately after Makkah also showed that new strength would bring new tests.",
        source: "SER transcript · Session 21",
        tags: ["the", "conquests", "religious", "and"],
      },
    ],
    quiz: [
      {
        id: "ser-21-q1",
        question:
          "Which Session 21 topic is best described here: The attack on Khuza'ah violated the treaty framework and brought an appeal for help to the Prophet.",
        options: [
          "The entry into Makkah",
          "The conquest's religious and political impact",
          "Operations before Hunayn",
          "Events leading to the conquest",
        ],
        correct: 3,
        explanation:
          "This describes “Events leading to the conquest.” The attack on Khuza'ah violated the treaty framework and brought an appeal for help to the Prophet. Quraysh's attempt to repair the agreement failed, while the Muslims prepared in secrecy to reduce resistance and bloodshed.",
      },
      {
        id: "ser-21-q2",
        question:
          "Which Session 21 topic is best described here: The Muslim army approached in several divisions and most of Makkah submitted without major fighting.",
        options: [
          "The conquest's religious and political impact",
          "The battles of Hunayn and Ta'if",
          "The entry into Makkah",
          "Events leading to the conquest",
        ],
        correct: 2,
        explanation:
          "This describes “The entry into Makkah.” The Muslim army approached in several divisions and most of Makkah submitted without major fighting. The Prophet entered in humility, granted broad security, removed idols from the Ka'bah, and rejected the cycle of collective vengeance that many defeated enemies feared.",
      },
      {
        id: "ser-21-q3",
        question:
          "Which Session 21 topic is best described here: Quraysh's organized opposition ended and the sanctuary returned publicly to monotheistic worship.",
        options: [
          "Distribution of gains and the Prophet's Umrah",
          "The conquest's religious and political impact",
          "Events leading to the conquest",
          "The entry into Makkah",
        ],
        correct: 1,
        explanation:
          "This describes “The conquest's religious and political impact.” Quraysh's organized opposition ended and the sanctuary returned publicly to monotheistic worship. The change accelerated delegations and conversions across Arabia, but the events immediately after Makkah also showed that new strength would bring new tests.",
      },
    ],
    keyTakeaway:
      "The conquest joined decisive strength with restraint, amnesty, and the restoration of the sanctuary to the worship of Allah alone.",
    sourceTranscript: "../../../../SER/transcript/21.md",
  },
  {
    id: 22,
    lessonId: 22,
    title: "The Battles of Hunayn & Ta'if",
    slug: "session-22",
    url: "",
    summary:
      "Soon after Makkah, Hawazin and Thaqif mobilized against the Muslims. At Hunayn, an initial surprise scattered part of the large Muslim force before the Prophet and steadfast Companions rallied it; the pursuit continued toward Ta'if, followed by a careful distribution of war gains.",
    learningSections: [
      {
        title: "Operations before Hunayn",
        body: "The rapid fall of Makkah alarmed tribes that expected to be targeted next, and Hawazin assembled a force with Thaqif and allied groups. The Muslims marched with an unusually large army that included both established believers and recent Makkans.",
      },
      {
        title: "The battles of Hunayn and Ta'if",
        body: "An ambush in the narrow valley caused confusion and retreat, but the Prophet remained firm and called the Muslims back until they regrouped and prevailed. Resistance then concentrated around fortified Ta'if, where a siege did not produce immediate surrender and was eventually lifted.",
      },
      {
        title: "Distribution of gains and the Prophet's Umrah",
        body: "The Prophet delayed and then distributed the large gains, giving generously to some recent converts whose hearts needed reconciliation. When some Ansar felt overlooked, he addressed them directly and restored unity before completing an Umrah and returning to Madinah.",
      },
    ],
    objectives: [
      "Explain operations before hunayn.",
      "Explain the battles of hunayn and ta'if.",
      "Explain distribution of gains and the prophet's umrah.",
    ],
    coreTerms: ["battles", "hunayn", "ta'if", "operations", "before", "distribution", "gains"],
    misconception:
      "The early Muslim retreat at Hunayn was not the end of the battle; the force regrouped and the outcome changed.",
    keywords: [
      "operations",
      "before",
      "hunayn",
      "battles",
      "taif",
      "distribution",
      "gains",
      "prophets",
    ],
    cards: [
      {
        id: "ser-22-card-1",
        front: "What should you remember about “Operations before Hunayn”?",
        back: "The rapid fall of Makkah alarmed tribes that expected to be targeted next, and Hawazin assembled a force with Thaqif and allied groups. The Muslims marched with an unusually large army that included both established believers and recent Makkans.",
        source: "SER transcript · Session 22",
        tags: ["operations", "before", "hunayn"],
      },
      {
        id: "ser-22-card-2",
        front: "What should you remember about “The battles of Hunayn and Ta'if”?",
        back: "An ambush in the narrow valley caused confusion and retreat, but the Prophet remained firm and called the Muslims back until they regrouped and prevailed. Resistance then concentrated around fortified Ta'if, where a siege did not produce immediate surrender and was eventually lifted.",
        source: "SER transcript · Session 22",
        tags: ["the", "battles", "of", "hunayn"],
      },
      {
        id: "ser-22-card-3",
        front: "What should you remember about “Distribution of gains and the Prophet's Umrah”?",
        back: "The Prophet delayed and then distributed the large gains, giving generously to some recent converts whose hearts needed reconciliation. When some Ansar felt overlooked, he addressed them directly and restored unity before completing an Umrah and returning to Madinah.",
        source: "SER transcript · Session 22",
        tags: ["distribution", "of", "gains", "and"],
      },
    ],
    quiz: [
      {
        id: "ser-22-q1",
        question:
          "Which Session 22 topic is best described here: The rapid fall of Makkah alarmed tribes that expected to be targeted next, and Hawazin assembled a force with Thaqif and allied groups.",
        options: [
          "Distribution of gains and the Prophet's Umrah",
          "Background to the Tabuk expedition",
          "Operations before Hunayn",
          "The battles of Hunayn and Ta'if",
        ],
        correct: 2,
        explanation:
          "This describes “Operations before Hunayn.” The rapid fall of Makkah alarmed tribes that expected to be targeted next, and Hawazin assembled a force with Thaqif and allied groups. The Muslims marched with an unusually large army that included both established believers and recent Makkans.",
      },
      {
        id: "ser-22-q2",
        question:
          "Which Session 22 topic is best described here: An ambush in the narrow valley caused confusion and retreat, but the Prophet remained firm and called the Muslims back until they regrouped and prevailed.",
        options: [
          "Mobilization and difficult preparations",
          "The battles of Hunayn and Ta'if",
          "Operations before Hunayn",
          "Distribution of gains and the Prophet's Umrah",
        ],
        correct: 1,
        explanation:
          "This describes “The battles of Hunayn and Ta'if.” An ambush in the narrow valley caused confusion and retreat, but the Prophet remained firm and called the Muslims back until they regrouped and prevailed. Resistance then concentrated around fortified Ta'if, where a siege did not produce immediate surrender and was eventually lifted.",
      },
      {
        id: "ser-22-q3",
        question:
          "Which Session 22 topic is best described here: The Prophet delayed and then distributed the large gains, giving generously to some recent converts whose hearts needed reconciliation.",
        options: [
          "Distribution of gains and the Prophet's Umrah",
          "Operations before Hunayn",
          "The battles of Hunayn and Ta'if",
          "The beginning of the northward journey",
        ],
        correct: 0,
        explanation:
          "This describes “Distribution of gains and the Prophet's Umrah.” The Prophet delayed and then distributed the large gains, giving generously to some recent converts whose hearts needed reconciliation. When some Ansar felt overlooked, he addressed them directly and restored unity before completing an Umrah and returning to Madinah.",
      },
    ],
    keyTakeaway:
      "Hunayn teaches that large numbers do not guarantee steadiness, while wise leadership can restore a shaken force and use material gains to reconcile hearts.",
    sourceTranscript: "../../../../SER/transcript/22.md",
  },
  {
    id: 23,
    lessonId: 23,
    title: "The Battle of Tabuk (1)",
    slug: "session-23",
    url: "",
    summary:
      "The Tabuk expedition was announced during intense heat, scarcity, and a demanding harvest season in response to a northern threat associated with Byzantine power. Preparing the 'army of hardship' exposed the difference between sacrifice, sincere inability, hesitation, and hypocrisy.",
    learningSections: [
      {
        title: "Background to the Tabuk expedition",
        body: "Reports of a northern military threat came when the Muslim state had recently expanded across much of Arabia. Unlike earlier campaigns, the Prophet made the distant destination clear so that people could prepare for exceptional heat, distance, and cost.",
      },
      {
        title: "Mobilization and difficult preparations",
        body: "Companions contributed wealth, transport, and supplies, while some sincere believers wept because no mounts were available for them. Hypocrites searched for excuses and discouraged others, making the mobilization a public measure of priorities and truthfulness.",
      },
      {
        title: "The beginning of the northward journey",
        body: "The army travelled through harsh conditions with limited water and provisions. Discipline, shared hardship, and warnings connected to places passed on the route prepared the believers for a campaign whose strategic effect would not depend on a major battle.",
      },
    ],
    objectives: [
      "Explain background to the tabuk expedition.",
      "Explain mobilization and difficult preparations.",
      "Explain the beginning of the northward journey.",
    ],
    coreTerms: [
      "tabuk",
      "background",
      "expedition",
      "mobilization",
      "difficult",
      "preparations",
      "beginning",
    ],
    misconception:
      "The absence of a pitched battle does not make Tabuk insignificant; mobilization changed alliances, deterrence, and the moral condition of the community.",
    keywords: [
      "background",
      "tabuk",
      "expedition",
      "mobilization",
      "difficult",
      "preparations",
      "beginning",
      "northward",
    ],
    cards: [
      {
        id: "ser-23-card-1",
        front: "What should you remember about “Background to the Tabuk expedition”?",
        back: "Reports of a northern military threat came when the Muslim state had recently expanded across much of Arabia. Unlike earlier campaigns, the Prophet made the distant destination clear so that people could prepare for exceptional heat, distance, and cost.",
        source: "SER transcript · Session 23",
        tags: ["background", "to", "the", "tabuk"],
      },
      {
        id: "ser-23-card-2",
        front: "What should you remember about “Mobilization and difficult preparations”?",
        back: "Companions contributed wealth, transport, and supplies, while some sincere believers wept because no mounts were available for them. Hypocrites searched for excuses and discouraged others, making the mobilization a public measure of priorities and truthfulness.",
        source: "SER transcript · Session 23",
        tags: ["mobilization", "and", "difficult", "preparations"],
      },
      {
        id: "ser-23-card-3",
        front: "What should you remember about “The beginning of the northward journey”?",
        back: "The army travelled through harsh conditions with limited water and provisions. Discipline, shared hardship, and warnings connected to places passed on the route prepared the believers for a campaign whose strategic effect would not depend on a major battle.",
        source: "SER transcript · Session 23",
        tags: ["the", "beginning", "of", "the"],
      },
    ],
    quiz: [
      {
        id: "ser-23-q1",
        question:
          "Which Session 23 topic is best described here: Reports of a northern military threat came when the Muslim state had recently expanded across much of Arabia.",
        options: [
          "Events on the way to Tabuk",
          "Background to the Tabuk expedition",
          "Mobilization and difficult preparations",
          "The beginning of the northward journey",
        ],
        correct: 1,
        explanation:
          "This describes “Background to the Tabuk expedition.” Reports of a northern military threat came when the Muslim state had recently expanded across much of Arabia. Unlike earlier campaigns, the Prophet made the distant destination clear so that people could prepare for exceptional heat, distance, and cost.",
      },
      {
        id: "ser-23-q2",
        question:
          "Which Session 23 topic is best described here: Companions contributed wealth, transport, and supplies, while some sincere believers wept because no mounts were available for them.",
        options: [
          "Mobilization and difficult preparations",
          "Background to the Tabuk expedition",
          "The beginning of the northward journey",
          "The encounter without battle",
        ],
        correct: 0,
        explanation:
          "This describes “Mobilization and difficult preparations.” Companions contributed wealth, transport, and supplies, while some sincere believers wept because no mounts were available for them. Hypocrites searched for excuses and discouraged others, making the mobilization a public measure of priorities and truthfulness.",
      },
      {
        id: "ser-23-q3",
        question:
          "Which Session 23 topic is best described here: The army travelled through harsh conditions with limited water and provisions.",
        options: [
          "Background to the Tabuk expedition",
          "Mobilization and difficult preparations",
          "Return and the three who stayed behind",
          "The beginning of the northward journey",
        ],
        correct: 3,
        explanation:
          "This describes “The beginning of the northward journey.” The army travelled through harsh conditions with limited water and provisions. Discipline, shared hardship, and warnings connected to places passed on the route prepared the believers for a campaign whose strategic effect would not depend on a major battle.",
      },
    ],
    keyTakeaway:
      "Tabuk tested commitment before any battlefield clash: preparation, giving, and truthful participation were themselves central parts of the expedition.",
    sourceTranscript: "../../../../SER/transcript/23.md",
  },
  {
    id: 24,
    lessonId: 24,
    title: "The Battle of Tabuk (2)",
    slug: "session-24",
    url: "",
    summary:
      "The Muslims reached Tabuk without fighting a Byzantine army, but the expedition established a northern presence and produced agreements with local authorities. On returning, the Prophet addressed hypocritical excuses, the case of three truthful believers who had stayed behind, and other threats to communal integrity.",
    learningSections: [
      {
        title: "Events on the way to Tabuk",
        body: "The route tested the army's endurance and dependence on Allah, while the Prophet used incidents along the journey to teach discipline and caution. Reports about water, wind, ancient settlements, and missing equipment should be kept within their transmitted wording rather than embellished.",
      },
      {
        title: "The encounter without battle",
        body: "No major opposing army met the Muslims at Tabuk. Even so, the expedition demonstrated reach, discouraged immediate attack, and enabled agreements with local communities that altered the political balance along the northern frontier.",
      },
      {
        title: "Return and the three who stayed behind",
        body: "Many people offered excuses upon the Prophet's return, but Ka'b ibn Malik and two other sincere believers admitted their failure without inventing a story. Their social isolation ended when revelation announced acceptance of their repentance, making truthfulness the central lesson of their case.",
      },
    ],
    objectives: [
      "Explain events on the way to tabuk.",
      "Explain the encounter without battle.",
      "Explain return and the three who stayed behind.",
    ],
    coreTerms: ["tabuk", "encounter", "without", "return", "three", "stayed", "behind"],
    misconception:
      "Tabuk's result should be measured by deterrence, treaties, exposed loyalties, and regional influence rather than battlefield casualties.",
    keywords: ["events", "tabuk", "encounter", "without", "battle", "return", "three", "stayed"],
    cards: [
      {
        id: "ser-24-card-1",
        front: "What should you remember about “Events on the way to Tabuk”?",
        back: "The route tested the army's endurance and dependence on Allah, while the Prophet used incidents along the journey to teach discipline and caution. Reports about water, wind, ancient settlements, and missing equipment should be kept within their transmitted wording rather than embellished.",
        source: "SER transcript · Session 24",
        tags: ["events", "on", "the", "way"],
      },
      {
        id: "ser-24-card-2",
        front: "What should you remember about “The encounter without battle”?",
        back: "No major opposing army met the Muslims at Tabuk. Even so, the expedition demonstrated reach, discouraged immediate attack, and enabled agreements with local communities that altered the political balance along the northern frontier.",
        source: "SER transcript · Session 24",
        tags: ["the", "encounter", "without", "battle"],
      },
      {
        id: "ser-24-card-3",
        front: "What should you remember about “Return and the three who stayed behind”?",
        back: "Many people offered excuses upon the Prophet's return, but Ka'b ibn Malik and two other sincere believers admitted their failure without inventing a story. Their social isolation ended when revelation announced acceptance of their repentance, making truthfulness the central lesson of their case.",
        source: "SER transcript · Session 24",
        tags: ["return", "and", "the", "three"],
      },
    ],
    quiz: [
      {
        id: "ser-24-q1",
        question:
          "Which Session 24 topic is best described here: The route tested the army's endurance and dependence on Allah, while the Prophet used incidents along the journey to teach discipline and caution.",
        options: [
          "Events on the way to Tabuk",
          "The encounter without battle",
          "Return and the three who stayed behind",
          "Abu Bakr's pilgrimage",
        ],
        correct: 0,
        explanation:
          "This describes “Events on the way to Tabuk.” The route tested the army's endurance and dependence on Allah, while the Prophet used incidents along the journey to teach discipline and caution. Reports about water, wind, ancient settlements, and missing equipment should be kept within their transmitted wording rather than embellished.",
      },
      {
        id: "ser-24-q2",
        question:
          "Which Session 24 topic is best described here: No major opposing army met the Muslims at Tabuk.",
        options: [
          "Events on the way to Tabuk",
          "Return and the three who stayed behind",
          "The declaration of disassociation",
          "The encounter without battle",
        ],
        correct: 3,
        explanation:
          "This describes “The encounter without battle.” No major opposing army met the Muslims at Tabuk. Even so, the expedition demonstrated reach, discouraged immediate attack, and enabled agreements with local communities that altered the political balance along the northern frontier.",
      },
      {
        id: "ser-24-q3",
        question:
          "Which Session 24 topic is best described here: Many people offered excuses upon the Prophet's return, but Ka'b ibn Malik and two other sincere believers admitted their failure without inventing a story.",
        options: [
          "The encounter without battle",
          "The year of delegations",
          "Return and the three who stayed behind",
          "Events on the way to Tabuk",
        ],
        correct: 2,
        explanation:
          "This describes “Return and the three who stayed behind.” Many people offered excuses upon the Prophet's return, but Ka'b ibn Malik and two other sincere believers admitted their failure without inventing a story. Their social isolation ended when revelation announced acceptance of their repentance, making truthfulness the central lesson of their case.",
      },
    ],
    keyTakeaway:
      "Truthful confession may be painful, but it leads to restoration; fabricated excuses may win immediate ease while deepening moral failure.",
    sourceTranscript: "../../../../SER/transcript/24.md",
  },
  {
    id: 25,
    lessonId: 25,
    title: "Between Tabuk & the Farewell Hajj",
    slug: "session-25",
    url: "",
    summary:
      "After Tabuk, Abu Bakr led the pilgrimage of the ninth year, Qur'anic declarations revised the remaining treaty and pilgrimage arrangements, and delegations arrived from across Arabia. These events marked the movement from regional conflict toward widespread recognition of the Muslim polity.",
    learningSections: [
      {
        title: "Abu Bakr's pilgrimage",
        body: "The Prophet appointed Abu Bakr to lead the Hajj before the Farewell Pilgrimage. The appointment displayed Abu Bakr's standing and ensured that the rites were administered under Muslim leadership.",
      },
      {
        title: "The declaration of disassociation",
        body: "Ali was sent to proclaim verses from Surat al-Tawbah concerning treaty obligations and the end of pagan control over pilgrimage practices. The declarations distinguished groups with valid agreements from those whose conduct had ended or invalidated their arrangements.",
      },
      {
        title: "The year of delegations",
        body: "Tribal representatives came to Madinah to accept Islam, negotiate, ask questions, and learn their duties. The Prophet received them with diplomacy, assigned teachers and officials, and adapted his communication to their different backgrounds.",
      },
    ],
    objectives: [
      "Explain abu bakr's pilgrimage.",
      "Explain the declaration of disassociation.",
      "Explain the year of delegations.",
    ],
    coreTerms: ["between", "tabuk", "farewell", "hajj", "bakr's", "pilgrimage", "declaration"],
    misconception:
      "The arrival of delegations did not mean every tribe had identical knowledge, sincerity, or political motives; each required teaching and appropriate agreements.",
    keywords: ["bakrs", "pilgrimage", "declaration", "disassociation", "year", "delegations"],
    cards: [
      {
        id: "ser-25-card-1",
        front: "What should you remember about “Abu Bakr's pilgrimage”?",
        back: "The Prophet appointed Abu Bakr to lead the Hajj before the Farewell Pilgrimage. The appointment displayed Abu Bakr's standing and ensured that the rites were administered under Muslim leadership.",
        source: "SER transcript · Session 25",
        tags: ["abu", "bakrs", "pilgrimage"],
      },
      {
        id: "ser-25-card-2",
        front: "What should you remember about “The declaration of disassociation”?",
        back: "Ali was sent to proclaim verses from Surat al-Tawbah concerning treaty obligations and the end of pagan control over pilgrimage practices. The declarations distinguished groups with valid agreements from those whose conduct had ended or invalidated their arrangements.",
        source: "SER transcript · Session 25",
        tags: ["the", "declaration", "of", "disassociation"],
      },
      {
        id: "ser-25-card-3",
        front: "What should you remember about “The year of delegations”?",
        back: "Tribal representatives came to Madinah to accept Islam, negotiate, ask questions, and learn their duties. The Prophet received them with diplomacy, assigned teachers and officials, and adapted his communication to their different backgrounds.",
        source: "SER transcript · Session 25",
        tags: ["the", "year", "of", "delegations"],
      },
    ],
    quiz: [
      {
        id: "ser-25-q1",
        question:
          "Which Session 25 topic is best described here: The Prophet appointed Abu Bakr to lead the Hajj before the Farewell Pilgrimage.",
        options: [
          "The declaration of disassociation",
          "The year of delegations",
          "The rites of the Farewell Hajj",
          "Abu Bakr's pilgrimage",
        ],
        correct: 3,
        explanation:
          "This describes “Abu Bakr's pilgrimage.” The Prophet appointed Abu Bakr to lead the Hajj before the Farewell Pilgrimage. The appointment displayed Abu Bakr's standing and ensured that the rites were administered under Muslim leadership.",
      },
      {
        id: "ser-25-q2",
        question:
          "Which Session 25 topic is best described here: Ali was sent to proclaim verses from Surat al-Tawbah concerning treaty obligations and the end of pagan control over pilgrimage practices.",
        options: [
          "The year of delegations",
          "The Farewell Sermon",
          "The declaration of disassociation",
          "Abu Bakr's pilgrimage",
        ],
        correct: 2,
        explanation:
          "This describes “The declaration of disassociation.” Ali was sent to proclaim verses from Surat al-Tawbah concerning treaty obligations and the end of pagan control over pilgrimage practices. The declarations distinguished groups with valid agreements from those whose conduct had ended or invalidated their arrangements.",
      },
      {
        id: "ser-25-q3",
        question:
          "Which Session 25 topic is best described here: Tribal representatives came to Madinah to accept Islam, negotiate, ask questions, and learn their duties.",
        options: [
          "Completion of the mission",
          "The year of delegations",
          "Abu Bakr's pilgrimage",
          "The declaration of disassociation",
        ],
        correct: 1,
        explanation:
          "This describes “The year of delegations.” Tribal representatives came to Madinah to accept Islam, negotiate, ask questions, and learn their duties. The Prophet received them with diplomacy, assigned teachers and officials, and adapted his communication to their different backgrounds.",
      },
    ],
    keyTakeaway:
      "The year of delegations reflects a mission consolidating through teaching, agreements, representation, and the removal of idolatrous pilgrimage practices.",
    sourceTranscript: "../../../../SER/transcript/25.md",
  },
  {
    id: 26,
    lessonId: 26,
    title: "The Farewell Hajj",
    slug: "session-26",
    url: "",
    summary:
      "During the Farewell Hajj, the Prophet taught the pilgrimage rites directly to a vast gathering and delivered public counsel on life, property, family rights, usury, brotherhood, and accountability before Allah. The pilgrimage signaled the completion of the mission and the duty to transmit its guidance.",
    learningSections: [
      {
        title: "The rites of the Farewell Hajj",
        body: "The Prophet performed and explained the rites while repeatedly instructing the Companions to learn from him. His movements between the sacred sites, rulings for pilgrims, and corrections of mistakes became a central practical source for later Hajj law.",
      },
      {
        title: "The Farewell Sermon",
        body: "The Prophet emphasized the sanctity of blood, property, and honor; abolished pre-Islamic claims of usury and vengeance; and taught mutual obligations within family and community life. He reminded the audience that they would meet Allah and be questioned about their conduct.",
      },
      {
        title: "Completion of the mission",
        body: "Revelation announced the completion and perfection of the religion during this final phase. The Prophet asked whether he had conveyed the message and instructed those present to carry it to those absent, transferring responsibility for faithful transmission to the community.",
      },
    ],
    objectives: [
      "Explain the rites of the farewell hajj.",
      "Explain the farewell sermon.",
      "Explain completion of the mission.",
    ],
    coreTerms: ["farewell", "hajj", "rites", "sermon", "completion", "mission"],
    misconception:
      "The Farewell Sermon is preserved through several reports and occasions; later composite versions should not automatically be treated as one verbatim speech.",
    keywords: ["rites", "farewell", "hajj", "sermon", "completion", "mission"],
    cards: [
      {
        id: "ser-26-card-1",
        front: "What should you remember about “The rites of the Farewell Hajj”?",
        back: "The Prophet performed and explained the rites while repeatedly instructing the Companions to learn from him. His movements between the sacred sites, rulings for pilgrims, and corrections of mistakes became a central practical source for later Hajj law.",
        source: "SER transcript · Session 26",
        tags: ["the", "rites", "of", "the"],
      },
      {
        id: "ser-26-card-2",
        front: "What should you remember about “The Farewell Sermon”?",
        back: "The Prophet emphasized the sanctity of blood, property, and honor; abolished pre-Islamic claims of usury and vengeance; and taught mutual obligations within family and community life. He reminded the audience that they would meet Allah and be questioned about their conduct.",
        source: "SER transcript · Session 26",
        tags: ["the", "farewell", "sermon"],
      },
      {
        id: "ser-26-card-3",
        front: "What should you remember about “Completion of the mission”?",
        back: "Revelation announced the completion and perfection of the religion during this final phase. The Prophet asked whether he had conveyed the message and instructed those present to carry it to those absent, transferring responsibility for faithful transmission to the community.",
        source: "SER transcript · Session 26",
        tags: ["completion", "of", "the", "mission"],
      },
    ],
    quiz: [
      {
        id: "ser-26-q1",
        question:
          "Which Session 26 topic is best described here: The Prophet performed and explained the rites while repeatedly instructing the Companions to learn from him.",
        options: [
          "Completion of the mission",
          "Events before the Prophet's death",
          "The rites of the Farewell Hajj",
          "The Farewell Sermon",
        ],
        correct: 2,
        explanation:
          "This describes “The rites of the Farewell Hajj.” The Prophet performed and explained the rites while repeatedly instructing the Companions to learn from him. His movements between the sacred sites, rulings for pilgrims, and corrections of mistakes became a central practical source for later Hajj law.",
      },
      {
        id: "ser-26-q2",
        question:
          "Which Session 26 topic is best described here: The Prophet emphasized the sanctity of blood, property, and honor; abolished pre-Islamic claims of usury and vengeance; and taught mutual obligations within family and community life.",
        options: [
          "The final illness",
          "The Farewell Sermon",
          "The rites of the Farewell Hajj",
          "Completion of the mission",
        ],
        correct: 1,
        explanation:
          "This describes “The Farewell Sermon.” The Prophet emphasized the sanctity of blood, property, and honor; abolished pre-Islamic claims of usury and vengeance; and taught mutual obligations within family and community life. He reminded the audience that they would meet Allah and be questioned about their conduct.",
      },
      {
        id: "ser-26-q3",
        question:
          "Which Session 26 topic is best described here: Revelation announced the completion and perfection of the religion during this final phase.",
        options: [
          "Completion of the mission",
          "The rites of the Farewell Hajj",
          "The Farewell Sermon",
          "Death, response, and burial",
        ],
        correct: 0,
        explanation:
          "This describes “Completion of the mission.” Revelation announced the completion and perfection of the religion during this final phase. The Prophet asked whether he had conveyed the message and instructed those present to carry it to those absent, transferring responsibility for faithful transmission to the community.",
      },
    ],
    keyTakeaway:
      "The Farewell Hajj joins correct worship with justice toward people: sacred rites cannot be separated from sacred rights.",
    sourceTranscript: "../../../../SER/transcript/26.md",
  },
  {
    id: 27,
    lessonId: 27,
    title: "The Final Departure",
    slug: "session-27",
    url: "",
    summary:
      "The Prophet's final days combined public responsibilities, family care, worsening illness, and preparation for leadership beyond his lifetime. Abu Bakr led the prayer during the illness, and after the Prophet died, his recitation of the Qur'an steadied a community overwhelmed by grief.",
    learningSections: [
      {
        title: "Events before the Prophet's death",
        body: "The Prophet continued advising the community and ordered preparations for Usamah ibn Zayd's expedition as his health declined. His final public guidance emphasized responsibilities that would remain after him rather than encouraging dependence on his physical presence.",
      },
      {
        title: "The final illness",
        body: "The Prophet experienced severe fever and was cared for in the apartment of Aishah with the consent of his other wives. He instructed Abu Bakr to lead the prayer, a highly visible responsibility during the final days of illness.",
      },
      {
        title: "Death, response, and burial",
        body: "The Prophet died in Madinah, leaving the Companions stunned and grieving. Abu Bakr declared that Muhammad had died while Allah lives eternally and recited the Qur'anic reminder that Muhammad is a messenger; the Prophet was later buried where he died.",
      },
    ],
    objectives: [
      "Explain events before the prophet's death.",
      "Explain the final illness.",
      "Explain death, response, and burial.",
    ],
    coreTerms: ["final", "departure", "before", "prophet's", "death", "illness", "response"],
    misconception:
      "The companions' initial shock should not be confused with lasting doubt; Abu Bakr restored perspective through clear Qur'anic evidence.",
    keywords: ["events", "before", "prophets", "death", "final", "illness", "response", "burial"],
    cards: [
      {
        id: "ser-27-card-1",
        front: "What should you remember about “Events before the Prophet's death”?",
        back: "The Prophet continued advising the community and ordered preparations for Usamah ibn Zayd's expedition as his health declined. His final public guidance emphasized responsibilities that would remain after him rather than encouraging dependence on his physical presence.",
        source: "SER transcript · Session 27",
        tags: ["events", "before", "the", "prophets"],
      },
      {
        id: "ser-27-card-2",
        front: "What should you remember about “The final illness”?",
        back: "The Prophet experienced severe fever and was cared for in the apartment of Aishah with the consent of his other wives. He instructed Abu Bakr to lead the prayer, a highly visible responsibility during the final days of illness.",
        source: "SER transcript · Session 27",
        tags: ["the", "final", "illness"],
      },
      {
        id: "ser-27-card-3",
        front: "What should you remember about “Death, response, and burial”?",
        back: "The Prophet died in Madinah, leaving the Companions stunned and grieving. Abu Bakr declared that Muhammad had died while Allah lives eternally and recited the Qur'anic reminder that Muhammad is a messenger; the Prophet was later buried where he died.",
        source: "SER transcript · Session 27",
        tags: ["death", "response", "and", "burial"],
      },
    ],
    quiz: [
      {
        id: "ser-27-q1",
        question:
          "Which Session 27 topic is best described here: The Prophet continued advising the community and ordered preparations for Usamah ibn Zayd's expedition as his health declined.",
        options: [
          "A human messenger",
          "Events before the Prophet's death",
          "The final illness",
          "Death, response, and burial",
        ],
        correct: 1,
        explanation:
          "This describes “Events before the Prophet's death.” The Prophet continued advising the community and ordered preparations for Usamah ibn Zayd's expedition as his health declined. His final public guidance emphasized responsibilities that would remain after him rather than encouraging dependence on his physical presence.",
      },
      {
        id: "ser-27-q2",
        question:
          "Which Session 27 topic is best described here: The Prophet experienced severe fever and was cared for in the apartment of Aishah with the consent of his other wives.",
        options: [
          "The final illness",
          "Events before the Prophet's death",
          "Death, response, and burial",
          "The Mothers of the Believers",
        ],
        correct: 0,
        explanation:
          "This describes “The final illness.” The Prophet experienced severe fever and was cared for in the apartment of Aishah with the consent of his other wives. He instructed Abu Bakr to lead the prayer, a highly visible responsibility during the final days of illness.",
      },
      {
        id: "ser-27-q3",
        question:
          "Which Session 27 topic is best described here: The Prophet died in Madinah, leaving the Companions stunned and grieving.",
        options: [
          "Events before the Prophet's death",
          "The final illness",
          "The Prophet's children and household",
          "Death, response, and burial",
        ],
        correct: 3,
        explanation:
          "This describes “Death, response, and burial.” The Prophet died in Madinah, leaving the Companions stunned and grieving. Abu Bakr declared that Muhammad had died while Allah lives eternally and recited the Qur'anic reminder that Muhammad is a messenger; the Prophet was later buried where he died.",
      },
    ],
    keyTakeaway:
      "The Prophet's death ended his earthly life but not the worship of Allah or the authority of the message he delivered.",
    sourceTranscript: "../../../../SER/27.md",
  },
  {
    id: 28,
    lessonId: 28,
    title: "The Prophet's Household",
    slug: "session-28",
    url: "",
    summary:
      "This session studies the Prophet as a human messenger and introduces his household: the Mothers of the Believers, those connected to his household, and his children. Their biographies illuminate revelation, family law, private worship, scholarship, sacrifice, and the human setting of Prophetic life.",
    learningSections: [
      {
        title: "A human messenger",
        body: "The Prophet was Allah's servant and messenger, not an angel or divine being. He ate, walked in the markets, married, raised a family, experienced joy and grief, and thereby provided a practical human example governed by revelation.",
      },
      {
        title: "The Mothers of the Believers",
        body: "The Prophet's wives hold the Qur'anic status of Mothers of the Believers, but each had an individual history and contribution. Khadijah supported the earliest mission; Aishah transmitted extensive knowledge; and the other wives contributed through migration, charity, counsel, family ties, and teaching.",
      },
      {
        title: "The Prophet's children and household",
        body: "The Prophet's sons died young, while his daughters lived through crucial stages of the mission; Fatimah survived him only briefly. Knowledge of the wider household should preserve sound distinctions among wives, children, relatives, and household members rather than blending their biographies.",
      },
    ],
    objectives: [
      "Explain a human messenger.",
      "Explain the mothers of the believers.",
      "Explain the prophet's children and household.",
    ],
    coreTerms: ["prophet's", "household", "human", "messenger", "mothers", "believers", "children"],
    misconception:
      "Affirming the Prophet's humanity does not diminish his rank; revelation and messengership are the distinction Allah granted to a human servant.",
    keywords: ["human", "messenger", "mothers", "believers", "prophets", "children", "household"],
    cards: [
      {
        id: "ser-28-card-1",
        front: "What should you remember about “A human messenger”?",
        back: "The Prophet was Allah's servant and messenger, not an angel or divine being. He ate, walked in the markets, married, raised a family, experienced joy and grief, and thereby provided a practical human example governed by revelation.",
        source: "SER transcript · Session 28",
        tags: ["a", "human", "messenger"],
      },
      {
        id: "ser-28-card-2",
        front: "What should you remember about “The Mothers of the Believers”?",
        back: "The Prophet's wives hold the Qur'anic status of Mothers of the Believers, but each had an individual history and contribution. Khadijah supported the earliest mission; Aishah transmitted extensive knowledge; and the other wives contributed through migration, charity, counsel, family ties, and teaching.",
        source: "SER transcript · Session 28",
        tags: ["the", "mothers", "of", "the"],
      },
      {
        id: "ser-28-card-3",
        front: "What should you remember about “The Prophet's children and household”?",
        back: "The Prophet's sons died young, while his daughters lived through crucial stages of the mission; Fatimah survived him only briefly. Knowledge of the wider household should preserve sound distinctions among wives, children, relatives, and household members rather than blending their biographies.",
        source: "SER transcript · Session 28",
        tags: ["the", "prophets", "children", "and"],
      },
    ],
    quiz: [
      {
        id: "ser-28-q1",
        question:
          "Which Session 28 topic is best described here: The Prophet was Allah's servant and messenger, not an angel or divine being.",
        options: [
          "A human messenger",
          "The Mothers of the Believers",
          "The Prophet's children and household",
          "The Prophet's ethics and character",
        ],
        correct: 0,
        explanation:
          "This describes “A human messenger.” The Prophet was Allah's servant and messenger, not an angel or divine being. He ate, walked in the markets, married, raised a family, experienced joy and grief, and thereby provided a practical human example governed by revelation.",
      },
      {
        id: "ser-28-q2",
        question:
          "Which Session 28 topic is best described here: The Prophet's wives hold the Qur'anic status of Mothers of the Believers, but each had an individual history and contribution.",
        options: [
          "A human messenger",
          "The Prophet's children and household",
          "Established virtues and peculiarities",
          "The Mothers of the Believers",
        ],
        correct: 3,
        explanation:
          "This describes “The Mothers of the Believers.” The Prophet's wives hold the Qur'anic status of Mothers of the Believers, but each had an individual history and contribution. Khadijah supported the earliest mission; Aishah transmitted extensive knowledge; and the other wives contributed through migration, charity, counsel, family ties, and teaching.",
      },
      {
        id: "ser-28-q3",
        question:
          "Which Session 28 topic is best described here: The Prophet's sons died young, while his daughters lived through crucial stages of the mission; Fatimah survived him only briefly.",
        options: [
          "The Mothers of the Believers",
          "A balanced position without exaggeration",
          "The Prophet's children and household",
          "A human messenger",
        ],
        correct: 2,
        explanation:
          "This describes “The Prophet's children and household.” The Prophet's sons died young, while his daughters lived through crucial stages of the mission; Fatimah survived him only briefly. Knowledge of the wider household should preserve sound distinctions among wives, children, relatives, and household members rather than blending their biographies.",
      },
    ],
    keyTakeaway:
      "Respect for the Prophet's household is grounded in accurate knowledge, recognition of individual virtues, and avoidance of both neglect and exaggeration.",
    sourceTranscript: "../../../../SER/28 study notes.md",
  },
  {
    id: 29,
    lessonId: 29,
    title: "Ethics & Virtues of Muhammad",
    slug: "session-29",
    url: "",
    summary:
      "The Prophet embodied Qur'anic guidance through gentleness, humility, courage, generosity, patience, justice, modesty, and wise correction. The session also distinguishes authentically established virtues and special qualities from exaggerated claims unsupported by reliable evidence.",
    learningSections: [
      {
        title: "The Prophet's ethics and character",
        body: "Aishah described the Prophet's character as the Qur'an: revelation appeared in his conduct toward family, companions, children, the weak, and even opponents. His gentleness did not cancel firmness, and his correction sought reform without humiliation or personal revenge.",
      },
      {
        title: "Established virtues and peculiarities",
        body: "Authentic texts establish distinctions such as his universal mission, final prophethood, intercession, praiseworthy station, and specific rulings unique to him. Each quality must remain within the scope supplied by its evidence rather than being generalized through emotion.",
      },
      {
        title: "A balanced position without exaggeration",
        body: "The balanced approach accepts every soundly established virtue and rejects claims built on weak or fabricated reports, such as assertions that contradict his human nature. It avoids both excess in praise and a rationalistic denial of genuine Prophetic distinctions.",
      },
    ],
    objectives: [
      "Explain the prophet's ethics and character.",
      "Explain established virtues and peculiarities.",
      "Explain a balanced position without exaggeration.",
    ],
    coreTerms: [
      "ethics",
      "virtues",
      "muhammad",
      "prophet's",
      "character",
      "established",
      "peculiarities",
    ],
    misconception:
      "Rejecting fabricated praise does not diminish the Prophet, just as accepting authentic virtues does not justify extending them beyond their evidence.",
    keywords: [
      "prophets",
      "ethics",
      "character",
      "established",
      "virtues",
      "peculiarities",
      "balanced",
      "position",
    ],
    cards: [
      {
        id: "ser-29-card-1",
        front: "What should you remember about “The Prophet's ethics and character”?",
        back: "Aishah described the Prophet's character as the Qur'an: revelation appeared in his conduct toward family, companions, children, the weak, and even opponents. His gentleness did not cancel firmness, and his correction sought reform without humiliation or personal revenge.",
        source: "SER transcript · Session 29",
        tags: ["the", "prophets", "ethics", "and"],
      },
      {
        id: "ser-29-card-2",
        front: "What should you remember about “Established virtues and peculiarities”?",
        back: "Authentic texts establish distinctions such as his universal mission, final prophethood, intercession, praiseworthy station, and specific rulings unique to him. Each quality must remain within the scope supplied by its evidence rather than being generalized through emotion.",
        source: "SER transcript · Session 29",
        tags: ["established", "virtues", "and", "peculiarities"],
      },
      {
        id: "ser-29-card-3",
        front: "What should you remember about “A balanced position without exaggeration”?",
        back: "The balanced approach accepts every soundly established virtue and rejects claims built on weak or fabricated reports, such as assertions that contradict his human nature. It avoids both excess in praise and a rationalistic denial of genuine Prophetic distinctions.",
        source: "SER transcript · Session 29",
        tags: ["a", "balanced", "position", "without"],
      },
    ],
    quiz: [
      {
        id: "ser-29-q1",
        question:
          "Which Session 29 topic is best described here: Aishah described the Prophet's character as the Qur'an: revelation appeared in his conduct toward family, companions, children, the weak, and even opponents.",
        options: [
          "Established virtues and peculiarities",
          "A balanced position without exaggeration",
          "Al-Hudaybiyah, Khaybar, and the conquest",
          "The Prophet's ethics and character",
        ],
        correct: 3,
        explanation:
          "This describes “The Prophet's ethics and character.” Aishah described the Prophet's character as the Qur'an: revelation appeared in his conduct toward family, companions, children, the weak, and even opponents. His gentleness did not cancel firmness, and his correction sought reform without humiliation or personal revenge.",
      },
      {
        id: "ser-29-q2",
        question:
          "Which Session 29 topic is best described here: Authentic texts establish distinctions such as his universal mission, final prophethood, intercession, praiseworthy station, and specific rulings unique to him.",
        options: [
          "A balanced position without exaggeration",
          "Hunayn, Tabuk, and the Farewell Hajj",
          "Established virtues and peculiarities",
          "The Prophet's ethics and character",
        ],
        correct: 2,
        explanation:
          "This describes “Established virtues and peculiarities.” Authentic texts establish distinctions such as his universal mission, final prophethood, intercession, praiseworthy station, and specific rulings unique to him. Each quality must remain within the scope supplied by its evidence rather than being generalized through emotion.",
      },
      {
        id: "ser-29-q3",
        question:
          "Which Session 29 topic is best described here: The balanced approach accepts every soundly established virtue and rejects claims built on weak or fabricated reports, such as assertions that contradict his human nature.",
        options: [
          "The final departure, household, and character",
          "A balanced position without exaggeration",
          "The Prophet's ethics and character",
          "Established virtues and peculiarities",
        ],
        correct: 1,
        explanation:
          "This describes “A balanced position without exaggeration.” The balanced approach accepts every soundly established virtue and rejects claims built on weak or fabricated reports, such as assertions that contradict his human nature. It avoids both excess in praise and a rationalistic denial of genuine Prophetic distinctions.",
      },
    ],
    keyTakeaway:
      "Love of the Prophet is expressed by following his verified character and guidance, not by inventing qualities that revelation did not establish.",
    sourceTranscript: "../../../../SER/29 study notes.md",
  },
  {
    id: 30,
    lessonId: 30,
    title: "Final Revision",
    slug: "session-30",
    url: "",
    summary:
      "The final revision connects the strategic opening at al-Hudaybiyah to Khaybar, the conquest of Makkah, Hunayn, Tabuk, the Farewell Hajj, and the Prophet's final departure. It closes by integrating public history with the household and character that made his guidance visible in ordinary human life.",
    learningSections: [
      {
        title: "Al-Hudaybiyah, Khaybar, and the conquest",
        body: "Trace how restraint at al-Hudaybiyah opened space for da'wah and Khaybar, and how a later treaty breach led to Makkah's conquest. Compare immediate appearances with long-term outcomes and identify where treaty-keeping shaped the sequence.",
      },
      {
        title: "Hunayn, Tabuk, and the Farewell Hajj",
        body: "Review the test of confidence at Hunayn, the test of sacrifice and truthfulness at Tabuk, and the public completion represented by the Farewell Hajj. These events show that expansion increased moral responsibility rather than removing the need for reliance upon Allah.",
      },
      {
        title: "The final departure, household, and character",
        body: "Connect the Prophet's death and the community's response with the family members who preserved knowledge of his private life. His legacy is not only a political chronology but a verified model of worship, family conduct, justice, mercy, and disciplined character.",
      },
    ],
    objectives: [
      "Explain al-hudaybiyah, khaybar, and the conquest.",
      "Explain hunayn, tabuk, and the farewell hajj.",
      "Explain the final departure, household, and character.",
    ],
    coreTerms: ["final", "revision", "al-hudaybiyah", "khaybar", "conquest", "hunayn", "tabuk"],
    misconception:
      "A final review should not flatten the Seerah into triumph after triumph; treaties, setbacks, repentance, grief, family life, and moral formation are essential to the story.",
    keywords: ["hudaybiyah", "khaybar", "conquest", "hunayn", "tabuk", "farewell", "hajj", "final"],
    cards: [
      {
        id: "ser-30-card-1",
        front: "What should you remember about “Al-Hudaybiyah, Khaybar, and the conquest”?",
        back: "Trace how restraint at al-Hudaybiyah opened space for da'wah and Khaybar, and how a later treaty breach led to Makkah's conquest. Compare immediate appearances with long-term outcomes and identify where treaty-keeping shaped the sequence.",
        source: "SER transcript · Session 30",
        tags: ["al", "hudaybiyah", "khaybar", "and"],
      },
      {
        id: "ser-30-card-2",
        front: "What should you remember about “Hunayn, Tabuk, and the Farewell Hajj”?",
        back: "Review the test of confidence at Hunayn, the test of sacrifice and truthfulness at Tabuk, and the public completion represented by the Farewell Hajj. These events show that expansion increased moral responsibility rather than removing the need for reliance upon Allah.",
        source: "SER transcript · Session 30",
        tags: ["hunayn", "tabuk", "and", "the"],
      },
      {
        id: "ser-30-card-3",
        front: "What should you remember about “The final departure, household, and character”?",
        back: "Connect the Prophet's death and the community's response with the family members who preserved knowledge of his private life. His legacy is not only a political chronology but a verified model of worship, family conduct, justice, mercy, and disciplined character.",
        source: "SER transcript · Session 30",
        tags: ["the", "final", "departure", "household"],
      },
    ],
    quiz: [
      {
        id: "ser-30-q1",
        question:
          "Which Session 30 topic is best described here: Trace how restraint at al-Hudaybiyah opened space for da'wah and Khaybar, and how a later treaty breach led to Makkah's conquest.",
        options: [
          "The final departure, household, and character",
          "The ten components of prophetic biography",
          "Al-Hudaybiyah, Khaybar, and the conquest",
          "Hunayn, Tabuk, and the Farewell Hajj",
        ],
        correct: 2,
        explanation:
          "This describes “Al-Hudaybiyah, Khaybar, and the conquest.” Trace how restraint at al-Hudaybiyah opened space for da'wah and Khaybar, and how a later treaty breach led to Makkah's conquest. Compare immediate appearances with long-term outcomes and identify where treaty-keeping shaped the sequence.",
      },
      {
        id: "ser-30-q2",
        question:
          "Which Session 30 topic is best described here: Review the test of confidence at Hunayn, the test of sacrifice and truthfulness at Tabuk, and the public completion represented by the Farewell Hajj.",
        options: [
          "Course scope, objectives, and learning outcomes",
          "Hunayn, Tabuk, and the Farewell Hajj",
          "Al-Hudaybiyah, Khaybar, and the conquest",
          "The final departure, household, and character",
        ],
        correct: 1,
        explanation:
          "This describes “Hunayn, Tabuk, and the Farewell Hajj.” Review the test of confidence at Hunayn, the test of sacrifice and truthfulness at Tabuk, and the public completion represented by the Farewell Hajj. These events show that expansion increased moral responsibility rather than removing the need for reliance upon Allah.",
      },
      {
        id: "ser-30-q3",
        question:
          "Which Session 30 topic is best described here: Connect the Prophet's death and the community's response with the family members who preserved knowledge of his private life.",
        options: [
          "The final departure, household, and character",
          "Al-Hudaybiyah, Khaybar, and the conquest",
          "Hunayn, Tabuk, and the Farewell Hajj",
          "The Hijrah calendar and Seerah chronology",
        ],
        correct: 0,
        explanation:
          "This describes “The final departure, household, and character.” Connect the Prophet's death and the community's response with the family members who preserved knowledge of his private life. His legacy is not only a political chronology but a verified model of worship, family conduct, justice, mercy, and disciplined character.",
      },
    ],
    keyTakeaway:
      "Revise the Madinan Seerah as one movement from vulnerable community to completed mission, then connect every public achievement to Prophetic worship and character.",
    sourceTranscript: "../../../../SER/ISER 201 U30.txt",
  },
];

export const glossary: GlossaryEntry[] = [
  {
    term: "Seerah",
    arabic: "السيرة",
    definition:
      "The studied biography and life-path of the Prophet Muhammad, including chronology, context, evidence, and lessons.",
    relatedLessons: [21],
  },
  {
    term: "Hijrah",
    arabic: "الهجرة",
    definition:
      "The migration from Makkah to Madinah and the chronological turning point of the Madinan period.",
    relatedLessons: [2],
  },
  {
    term: "Ghazwah",
    arabic: "غزوة",
    definition: "A military expedition in which the Prophet personally participated.",
    relatedLessons: [],
  },
  {
    term: "Sariyyah",
    arabic: "سرية",
    definition:
      "A military expedition dispatched by the Prophet under another commander's leadership.",
    relatedLessons: [],
  },
  {
    term: "Badr",
    arabic: "بدر",
    definition: "The decisive second-year battle known as the Criterion.",
    relatedLessons: [3, 4, 5],
  },
  {
    term: "Uhud",
    arabic: "أحد",
    definition: "The third-year battle that tested obedience, resilience, and recovery.",
    relatedLessons: [7, 8, 9, 10],
  },
  {
    term: "Al-Ahzab",
    arabic: "الأحزاب",
    definition: "The confederate coalition that besieged Madinah in the Battle of the Trench.",
    relatedLessons: [9, 10, 11, 12, 13, 14],
  },
  {
    term: "Al-Hudaybiyah",
    arabic: "الحديبية",
    definition:
      "The sixth-year treaty that opened a period of strategic peace and rapid da'wah expansion.",
    relatedLessons: [13, 14, 16, 17, 18, 30],
  },
  {
    term: "Bay'at al-Ridwan",
    arabic: "بيعة الرضوان",
    definition: "The pledge made beneath the tree during the Al-Hudaybiyah crisis.",
    relatedLessons: [],
  },
  {
    term: "Khaybar",
    arabic: "خيبر",
    definition: "The fortified oasis whose conquest changed the security balance north of Madinah.",
    relatedLessons: [19, 20],
  },
  {
    term: "Umrah al-Qada",
    arabic: "عمرة القضاء",
    definition: "The compensatory Umrah performed after Al-Hudaybiyah.",
    relatedLessons: [22],
  },
  {
    term: "Fath Makkah",
    arabic: "فتح مكة",
    definition: "The largely peaceful conquest that ended Quraysh's rule over Makkah.",
    relatedLessons: [],
  },
  {
    term: "Hunayn",
    arabic: "حنين",
    definition: "The post-conquest battle that taught reliance after early numerical confidence.",
    relatedLessons: [22],
  },
  {
    term: "Tabuk",
    arabic: "تبوك",
    definition:
      "The difficult ninth-year northern expedition that exposed commitment and hypocrisy.",
    relatedLessons: [23, 24, 25],
  },
  {
    term: "Farewell Hajj",
    arabic: "حجة الوداع",
    definition: "The Prophet's final pilgrimage and comprehensive public counsel.",
    relatedLessons: [25, 26],
  },
  {
    term: "Ahl al-Bayt",
    arabic: "أهل البيت",
    definition: "The Prophet's household and family.",
    relatedLessons: [],
  },
  {
    term: "Ummahat al-Mu'minin",
    arabic: "أمهات المؤمنين",
    definition: "The Mothers of the Believers: the Qur'anic status of the Prophet's wives.",
    relatedLessons: [],
  },
  {
    term: "Akhlaq",
    arabic: "الأخلاق",
    definition: "Character and ethical qualities expressed consistently through conduct.",
    relatedLessons: [],
  },
  {
    term: "Khasa'is",
    arabic: "الخصائص",
    definition:
      "Special qualities or rulings established uniquely for the Prophet by sound evidence.",
    relatedLessons: [],
  },
];
