// Generated from the AQD 202 learning guide (2026-2/AQD/learning-guides/aqd202-guide.json).
// Regenerate with: pnpm run content:aqd202

import type { GlossaryEntry, Lesson } from "../types";

export const courseMetadata = {
  id: "aqd202",
  title: "Aqeedah 202",
  subtitle: "10 lectures · Mislamic Sects",
  description:
    "A lecture-grounded revision path through Aqeedah 202: how the Khawarij and the Shia broke away, what they believe, and the sects that grew out of them.",
  totalLessons: 10,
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
      description:
        "Karbala, Ibn Saba, the Zaydis, Iran, imamology and the divine attributes given to the imams",
    },
    {
      label: "Ismailis and review",
      range: "08–10",
      description:
        "Usulis and Akhbaris, the Batiniyyah, Ismaili branches, the Druze, Assassins and Qaramitah, and a review",
    },
  ],
} as const;

export const lessons: Lesson[] = [
  {
    id: 1,
    lessonId: 1,
    title: "Heresiology, the Sunnah and Bid'ah",
    slug: "lecture-1",
    url: "",
    summary:
      "The course opens with heresiology, the study of the sects that broke away from Islam. The lecturer sorts the sects into three groups, introduces Ibn al-Jawzi's Talbees Iblees (The Devil's Deception) as the base text, and sets out the two sides of the coin: holding to the Sunnah and the Jama'ah, and avoiding bid'ah.",
    learningSections: [
      {
        title: "Three kinds of sect",
        body: "Heresiology comes from heresy: changing the religion so much that its own followers no longer accept the change as part of it. The lecturer sorts sects into three groups: (1) those considered part of Islam though deviant, such as the Shia (with qualification); (2) those who call themselves Muslims but whom the main body does not accept, such as the Ahmadis, the Nation of Islam, the Aga Khanis and the Bohras; and (3) those who grew out of Islam but no longer call themselves Muslims, such as the Baha'is. Sikhism is not counted, because Guru Nanak was not a Muslim. This is not a history class: the focus is each sect's ideas and where it went wrong.",
      },
      {
        title: "Why study the sects: Ibn al-Jawzi",
        body: "Ibn al-Jawzi, a 12th-century Hanbali hadith scholar of the Abbasid era with some 378 works, cited Hudhayfah ibn al-Yaman: people asked the Prophet ﷺ about the good, but he asked about the evil for fear it would catch him (al-Bukhari and Muslim). Ibn 'Abbas said no one on earth was more hated by the devil, because whenever an innovation reached him he countered it with a Sunnah. Ibn al-Jawzi wrote Talbees Iblees to warn people by removing the devil's mask and exposing his tactics.",
      },
      {
        title: "The chart of sects",
        body: "The main body is Sunni Islam, people who trace themselves to the Sunnah as conveyed by the Companions. The Khawarij were the first group to break away; the Ibadis who rule Oman are their main representatives today. Shiism was the second break, with Twelvers, Seveners and Fivers. The Baha'is came from the Shaykhi branch of the Twelvers. The Ahmadis (Qadianis) split into two groups early in the 20th century. Subud (1933, Indonesia) began with a Muslim but has nothing to do with Islam. The Rabitah declared the Ahmadis a non-Islamic sect, and Muslim-run countries applied that ruling.",
      },
      {
        title: "Holding to the Sunnah and the Jama'ah",
        body: "Hadiths quoted: keep to the Jama'ah, for the devil accompanies the one who is alone ('Umar); the Prophet ﷺ drew a straight line with paths branching off it, each with a devil calling to it, and recited al-An'am 6:153 (Ibn Mas'ud); the Israelites split into 72 sects and this nation into 73, all in the Fire except one, the way of 'my Companions and myself'; whoever does something not approved by us has it rejected ('A'ishah); whoever dislikes my Sunnah is not of me (Anas). In the farewell-style sermon he told them to hold to his Sunnah and that of the rightly guided caliphs, biting on it with their molars, and to obey the ruler even if he is an Abyssinian slave. The number 73 is not meant literally: in Arabic, seventy means 'many'.",
      },
      {
        title: "Sunnah and bid'ah",
        body: "Every deviant claims to follow the Sunnah; sunnipath.com, for example, promotes Sufi innovations. Ibn al-Jawzi's reply: Sunnah literally means a path, and the Companions and those who followed them were on the path where no innovations had occurred. Bid'ah is something that did not exist and was invented; most innovations conflict with divine law by implying it needed human additions or deletions, although Allah completed the religion (al-Ma'idah 5:3). Even permissible new practices were disliked: Zaid ibn Thabit asked Abu Bakr and 'Umar how they could do what the Prophet ﷺ had not done, Sa'd ibn Malik objected to a new talbiyah, and Ibn Mas'ud rebuked a group making dhikr in unison.",
      },
    ],
    objectives: [
      "Explain three kinds of sect.",
      "Explain why study the sects: Ibn al-Jawzi.",
      "Explain the chart of sects.",
    ],
    coreTerms: ["Heresiology", "Talbees Iblees", "Sunnah", "Jama'ah", "Bid'ah"],
    misconception:
      "Calling to the Qur'an and Sunnah does not by itself prove a group is on the right path, since every deviant makes that call. The test is following the Sunnah as the Companions and the early generations understood it.",
    comparison: {
      title: "The lecturer's three kinds of sect",
      columns: ["Group", "How Muslims view it", "Examples from the lecture"],
      rows: [
        ["Part of Islam but deviant", "Deviant, still Muslim", "The Shia (with qualification)"],
        [
          "Claim Islam, rejected by the main body",
          "Not Muslim, though they call themselves Muslim",
          "Ahmadis, Nation of Islam, Aga Khanis, Bohras",
        ],
        ["Grew out of Islam, no longer claim it", "A separate religion", "Baha'is"],
      ],
    },
    workedCase: {
      title: "A website that 'follows the Sunnah'",
      prompt:
        "A website says it teaches only the Qur'an and Sunnah, yet it promotes practices the Companions never did. How would Ibn al-Jawzi answer its claim?",
      analysis:
        "Ibn al-Jawzi says the word Sunnah means a path. The Companions and those who followed them were on the path before any innovations appeared, so following the Sunnah means following it as they understood it. A practice they never knew is bid'ah, however the website labels it.",
      principle:
        "The Sunnah is the Prophet's way as understood by the Companions, not whatever a group calls Sunnah.",
    },
    keywords: ["three", "kinds", "sect", "study", "sects", "jawzi", "chart", "holding"],
    cards: [
      {
        id: "aqd202-01-card-1",
        front: "What does heresiology study?",
        back: "The sects that broke away from Islam or changed it so much that the main body no longer accepts their beliefs as Islam.",
        source: "AQD 202 · Lecture 1 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-1"],
      },
      {
        id: "aqd202-01-card-2",
        front: "Give an example of each of the lecturer's three kinds of sect.",
        back: "Deviant but Muslim: the Shia (with qualification). Claim Islam but rejected: Ahmadis, Nation of Islam, Aga Khanis. Grew out of Islam but no longer claim it: Baha'is.",
        source: "AQD 202 · Lecture 1 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-1"],
      },
      {
        id: "aqd202-01-card-3",
        front: "Who wrote Talbees Iblees (The Devil's Deception)?",
        back: "Ibn al-Jawzi, a 12th-century Hanbali hadith scholar of the Abbasid era.",
        source: "AQD 202 · Lecture 1 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-1"],
      },
      {
        id: "aqd202-01-card-4",
        front: "Which Companion asked the Prophet ﷺ about evil for fear it would catch him?",
        back: "Hudhayfah ibn al-Yaman (al-Bukhari and Muslim).",
        source: "AQD 202 · Lecture 1 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-1"],
      },
      {
        id: "aqd202-01-card-5",
        front: "Why did Ibn 'Abbas say the devil hated him most?",
        back: "Whenever an innovation reached him, he countered it with a Sunnah.",
        source: "AQD 202 · Lecture 1 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-1"],
      },
      {
        id: "aqd202-01-card-6",
        front: "Which sect is 'the one' of the 73 that is saved?",
        back: "The one following what the Prophet ﷺ and his Companions followed.",
        source: "AQD 202 · Lecture 1 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-1"],
      },
      {
        id: "aqd202-01-card-7",
        front: "Is the number 73 meant literally?",
        back: "No. In Arabic, seventy-something means 'many'; the point is that there is only one saved way.",
        source: "AQD 202 · Lecture 1 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-1"],
      },
      {
        id: "aqd202-01-card-8",
        front: "What did Ibn al-Jawzi reply to 'every deviant claims the Sunnah'?",
        back: "Sunnah means path; the Companions and their followers were on the path where no innovations had occurred, so the Sunnah is followed as they understood it.",
        source: "AQD 202 · Lecture 1 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-1"],
      },
      {
        id: "aqd202-01-card-9",
        front: "Why does bid'ah conflict with divine law?",
        back: "It implies the religion needed human additions or deletions, though Allah perfected it (5:3).",
        source: "AQD 202 · Lecture 1 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-1"],
      },
      {
        id: "aqd202-01-card-10",
        front: "What did Ibn Mas'ud tell the group making dhikr in unison?",
        back: "They had brought an innovation and considered themselves more knowledgeable than the Companions of Muhammad ﷺ.",
        source: "AQD 202 · Lecture 1 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-1"],
      },
    ],
    quiz: [
      {
        id: "aqd202-01-q1",
        question:
          "According to Ibn al-Jawzi, how can true followers of the Sunnah be told apart when every sect claims the Sunnah?",
        options: [
          "They quote the most hadiths",
          "They reject all scholarly opinion",
          "They follow it as the Companions understood it",
          "They belong to the largest group",
        ],
        correct: 2,
        explanation:
          "Sunnah means path; the Companions were on the path where no innovations had occurred.",
      },
      {
        id: "aqd202-01-q2",
        question:
          "Which Companion's example did Ibn al-Jawzi cite for learning about evil in order to avoid it?",
        options: [
          "Hudhayfah ibn al-Yaman",
          "Mu'adh ibn Jabal",
          "Abdullah ibn Mas'ud",
          "Abdullah ibn 'Abbas",
        ],
        correct: 0,
        explanation: "Hudhayfah asked the Prophet ﷺ about evil for fear it would catch him.",
      },
      {
        id: "aqd202-01-q3",
        question: "What will be said when people are held back from the Prophet's Pond?",
        options: [
          "Your true followers are with you",
          "You do not know what they invented after you",
          "They will be admitted later",
          "They were never your followers",
        ],
        correct: 1,
        explanation:
          "In this context the hadith shows the result of leaving the Sunnah for innovation.",
      },
      {
        id: "aqd202-01-q4",
        question:
          "Which group does the lecturer give as one that grew out of Islam but no longer calls itself Muslim?",
        options: ["The Ahmadis", "The Ibadis", "The Zaydis", "The Baha'is"],
        correct: 3,
        explanation: "The Ahmadis still call themselves Muslims; the Baha'is do not.",
      },
      {
        id: "aqd202-01-q5",
        question: "Why is the number 73 sects not taken literally?",
        options: [
          "Only 72 sects exist",
          "The Companions counted them",
          "The hadith is weak",
          "In Arabic, numbers around seventy express 'many'",
        ],
        correct: 3,
        explanation: "The point is that there is only one saved way, the way of the Prophets.",
      },
      {
        id: "aqd202-01-q6",
        question:
          "How did Zaid ibn Thabit first respond when asked to collect the Qur'an in one book?",
        options: [
          "He asked 'Ali to do it",
          "He agreed at once",
          "How can you two do something the Prophet ﷺ did not do?",
          "He said it was a good bid'ah",
        ],
        correct: 2,
        explanation: "Even permissible new practices were approached with great caution.",
      },
    ],
    keyTakeaway:
      "Every sect claims to follow the Sunnah; the criterion is the Sunnah as the Prophet ﷺ and his Companions understood and practised it.",
    sourceTranscript: "AQD 202 · Lecture 1 (2026-2/AQD/transcript)",
  },
  {
    id: 2,
    lessonId: 2,
    title: "The Khawarij: Origins, Arbitration and Nahrawan",
    slug: "lecture-2",
    url: "",
    summary:
      "The Khawarij were the first sect to break away. The lecture traces their roots to Thul-Khuwaisarah, who accused the Prophet ﷺ of injustice, then follows the arbitration between 'Ali and Mu'awiyah, the camp at Harura, Ibn 'Abbas's debate on their three objections, the murder of 'Abdullah ibn Khabbab, the Battle of Nahrawan and the assassination of 'Ali.",
    learningSections: [
      {
        title: "The name and the first Khariji",
        body: "Khawarij comes from kharaja, to go out: those who leave, the 'seceders'. 'Ali sent gold ore from Yemen, which the Prophet ﷺ divided among four men. A man with sunken eyes and a shaven head said, 'Muhammad, fear Allah.' Khalid asked to kill him, but the Prophet ﷺ said perhaps he prays, and that he was not commanded to open people's hearts. He then foretold that from this man's progeny would come people who recite the Qur'an but it goes no further than their throats, passing through the religion as an arrow passes through its target. The man, Thul-Khuwaisarah at-Tamimi, is considered the first Khariji. Ibn al-Jawzi: the root of his sickness was preferring his own opinion over the Prophet's.",
      },
      {
        title: "Earlier roots in Tamim",
        body: "The lecturer notes that the first signs of the breakaway appeared earlier, in Abu Bakr's time, when the Tamim tribe rallied behind the false prophetess Sajah and then joined Musaylimah. Thul-Khuwaisarah's tribesmen later rose against 'Ali.",
      },
      {
        title: "From Uthman's murder to the arbitration",
        body: "After 'Uthman was murdered, 'Ali became caliph, clashed with 'A'ishah, Talhah and az-Zubayr at the Battle of the Camel, and moved his capital to Kufa. Mu'awiyah, governor of Syria and 'Uthman's cousin, wanted the killers punished first and did not consider 'Ali's appointment complete. At Siffin neither side wanted full bloodshed. Mu'awiyah's side raised copies of the Qur'an on their spears and called for arbitration. Mu'awiyah chose 'Amr ibn al-'As; 'Ali's followers chose Abu Musa, though 'Ali wanted Ibn 'Abbas. The arbitrators decided 'Ali should step down.",
      },
      {
        title: "Harura: the first appearance of the sect",
        body: "'Urwah ibn Udayyah (Udayyah was his mother) objected with the phrase 'Judgement belongs only to Allah' (al-An'am 6:57; Yusuf 12:40, 67). About 12,000 (some say 6,000) of 'Ali's army camped at Harura instead of entering Kufa, so they were first called the Haruriyyah. They appointed one amir for battle and another for prayer. They were very devout: their camp hummed like bees with Qur'an recitation and their foreheads bore prostration marks. Their fault was believing they knew better than 'Ali and breaking away instead of advising him.",
      },
      {
        title: "Ibn 'Abbas's debate",
        body: "Ibn 'Abbas told them he came from the Muhajirun, the Ansar and the Prophet's son-in-law, who knew the Qur'an's interpretation best, and that not one of them was in their camp. Their three objections: 'Ali made men judges in Allah's affair; he fought but took no captives or spoils; and he erased the title Amir al-Mu'minin. His answers: Allah gave men judgement over a rabbit killed in ihram (5:95) and over a marriage dispute (4:35), so arbitration to stop bloodshed is more worthy; would they take 'A'ishah, mother of the believers (33:6), as a captive?; and the Prophet ﷺ himself erased 'Messenger of Allah' at Hudaybiyyah. Many returned; the rest stood firm.",
      },
      {
        title: "Murder, Nahrawan and 'Ali's assassination",
        body: "They killed 'Abdullah ibn Khabbab after he narrated the hadith about the time of fitnah, and cut open his pregnant wife, yet one spat out a date he had not paid for and another paid a Christian for a pig he had killed. When 'Ali asked for the killer, they said 'We all killed him.' 'Ali wiped them out at Nahrawan. Survivors plotted to kill 'Ali, Mu'awiyah and 'Amr; 'Abdur-Rahman ibn Muljam struck 'Ali with a poisoned blade on his way to Fajr. When his tongue was burned he cried out, not wanting to die without Allah's remembrance on it. The Khawarij kept revolting under the Umayyads and Abbasids.",
      },
    ],
    objectives: [
      "Explain the name and the first Khariji.",
      "Explain earlier roots in Tamim.",
      "Explain from Uthman's murder to the arbitration.",
    ],
    coreTerms: ["Khawarij", "Thul-Khuwaisarah", "Tahkeem (arbitration)", "Harura", "Nahrawan"],
    misconception:
      "The Khawarij were not irreligious rebels: they were known for prayer and recitation. Their error was preferring their own understanding to that of the Companions, which led them to declare Muslims disbelievers and kill them.",
    comparison: {
      title: "The three objections and Ibn 'Abbas's answers",
      columns: ["Khawarij objection", "Ibn 'Abbas's answer", "Evidence"],
      rows: [
        [
          "'Ali made men judges in Allah's affair",
          "Allah gave men judgement over a rabbit and a marriage; stopping bloodshed is more worthy",
          "5:95; 4:35",
        ],
        [
          "He took no captives or spoils",
          "Would you take 'A'ishah, your mother, as a captive?",
          "33:6",
        ],
        [
          "He erased 'Amir al-Mu'minin'",
          "The Prophet ﷺ erased 'Messenger of Allah' at Hudaybiyyah",
          "Treaty of Hudaybiyyah",
        ],
      ],
    },
    workedCase: {
      title: "A pious group that rejects the scholars",
      prompt:
        "A group of very devout young men says the leading scholars have betrayed Islam and refuses to sit with them. What does Ibn 'Abbas's approach teach?",
      analysis:
        "Ibn 'Abbas first pointed to the root: none of the Companions were among them, though the Qur'an was revealed among the Companions. He then let them state every objection and answered each from the Qur'an. Devotion in worship did not make the Khawarij right; their error was trusting their own reading over those who knew the revelation best.",
      principle:
        "Understand the Qur'an through those who lived the revelation, and answer opponents with evidence after hearing them out.",
    },
    keywords: ["name", "first", "khariji", "earlier", "roots", "tamim", "from", "uthmans"],
    cards: [
      {
        id: "aqd202-02-card-1",
        front: "What does the word Khawarij mean?",
        back: "Those who go out or leave (from kharaja); the 'seceders'.",
        source: "AQD 202 · Lecture 2 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-2"],
      },
      {
        id: "aqd202-02-card-2",
        front: "Who is considered the first Khariji?",
        back: "Thul-Khuwaisarah at-Tamimi, who told the Prophet ﷺ to fear Allah over the division of the gold.",
        source: "AQD 202 · Lecture 2 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-2"],
      },
      {
        id: "aqd202-02-card-3",
        front: "What was the root of Thul-Khuwaisarah's sickness, per Ibn al-Jawzi?",
        back: "He preferred his own opinion over that of the Prophet ﷺ.",
        source: "AQD 202 · Lecture 2 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-2"],
      },
      {
        id: "aqd202-02-card-4",
        front: "What did the Prophet ﷺ foretell about this man's progeny?",
        back: "They would recite the Qur'an but it would not pass their throats, and pass through the religion as an arrow through its target.",
        source: "AQD 202 · Lecture 2 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-2"],
      },
      {
        id: "aqd202-02-card-5",
        front: "Who represented each side in the arbitration?",
        back: "'Amr ibn al-'As for Mu'awiyah; Abu Musa for 'Ali (who had wanted Ibn 'Abbas).",
        source: "AQD 202 · Lecture 2 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-2"],
      },
      {
        id: "aqd202-02-card-6",
        front: "What slogan did the Khawarij raise?",
        back: "'Judgement belongs only to Allah' (6:57; 12:40, 67).",
        source: "AQD 202 · Lecture 2 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-2"],
      },
      {
        id: "aqd202-02-card-7",
        front: "Where did the Khawarij first gather, and what were they first called?",
        back: "Harura, near Kufa; they were called the Haruriyyah.",
        source: "AQD 202 · Lecture 2 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-2"],
      },
      {
        id: "aqd202-02-card-8",
        front: "What were the Khawarij's three issues against 'Ali?",
        back: "He made men judges in Allah's affair; he took no captives or spoils; he erased the title Amir al-Mu'minin.",
        source: "AQD 202 · Lecture 2 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-2"],
      },
      {
        id: "aqd202-02-card-9",
        front: "Which Companion did the Khawarij murder by a river?",
        back: "'Abdullah ibn Khabbab, after he narrated the hadith on the time of fitnah.",
        source: "AQD 202 · Lecture 2 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-2"],
      },
      {
        id: "aqd202-02-card-10",
        front: "Who assassinated 'Ali?",
        back: "'Abdur-Rahman ibn Muljam, with a poisoned blade, as 'Ali went to lead Fajr.",
        source: "AQD 202 · Lecture 2 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-2"],
      },
    ],
    quiz: [
      {
        id: "aqd202-02-q1",
        question:
          "Who is the man referred to in the hadith 'There will arise a people from among the progeny of this man who will recite the Qur'an but it will not go beyond their throats'?",
        options: ["'Abdur-Rahman ibn Muljam", "Thul-Khuwaisarah", "Mu'awiyah", "Hasan ibn 'Ali"],
        correct: 1,
        explanation:
          "Thul-Khuwaisarah at-Tamimi told the Prophet ﷺ to fear Allah and is counted the first Khariji.",
      },
      {
        id: "aqd202-02-q2",
        question: "Which Companion debated the Khawarij over their three issues?",
        options: ["Ibn 'Abbas", "Ibn 'Umar", "Ibn Mas'ud", "Abu Musa"],
        correct: 0,
        explanation:
          "'Ali allowed Ibn 'Abbas to go to their camp; he answered each objection from the Qur'an.",
      },
      {
        id: "aqd202-02-q3",
        question: "What were the three issues between the Khawarij and 'Ali?",
        options: [
          "Zakah, prayer and fasting",
          "The Qur'an, the Sunnah and ijma'",
          "Inheritance of Fadak, mut'ah and taqiyyah",
          "Arbitration by men, no captives or spoils, and erasing the title Amir al-Mu'minin",
        ],
        correct: 3,
        explanation: "These were the three points the Khawarij raised with Ibn 'Abbas.",
      },
      {
        id: "aqd202-02-q4",
        question: "What did the Khawarij call themselves, according to the lecturer?",
        options: [
          "Al-Mu'tazilah",
          "Shi'at 'Ali",
          "Ahl as-Sunnah",
          "Ash-Shurat, those who sold their souls for Paradise",
        ],
        correct: 3,
        explanation:
          "From a verse praising those who sell their souls for Allah's pleasure (covered at the start of Lecture 3).",
      },
      {
        id: "aqd202-02-q5",
        question: "What answer did Ibn 'Abbas give to the objection that 'Ali took no captives?",
        options: [
          "Captives are forbidden in all wars",
          "'Ali was not yet caliph",
          "Would you take 'A'ishah, mother of the believers, as a captive?",
          "The Prophet ﷺ never took captives",
        ],
        correct: 2,
        explanation:
          "Denying she is their mother, or making her lawful as a captive, would both take them out of Islam (33:6).",
      },
      {
        id: "aqd202-02-q6",
        question:
          "What was the ruling on the Khawarij who revolted against 'Ali, as given in the course?",
        options: [
          "They were Muslims",
          "They were apostates",
          "They were hypocrites",
          "They were disbelievers",
        ],
        correct: 0,
        explanation:
          "The campus key gives 'Muslims'; the lecturer stresses their sin was not taken as kufr.",
      },
    ],
    keyTakeaway:
      "The Khawarij were pious worshippers who left the Companions' understanding, preferred their own opinion and ended up spilling Muslim blood.",
    sourceTranscript: "AQD 202 · Lecture 2 (2026-2/AQD/transcript)",
  },
  {
    id: 3,
    lessonId: 3,
    title: "Khawarij Beliefs, Their Sects and Modern Echoes",
    slug: "lecture-3",
    url: "",
    summary:
      "This lecture sets out what the Khawarij believed: anyone may lead the Muslims, revolt against a sinning ruler is obligatory, and faith without works cannot save. It describes the extreme Azariqah and the moderate Ibadiyyah who survive in Oman, and shows how the same reasoning drives modern takfir groups.",
    learningSections: [
      {
        title: "Ash-Shurat: extremism in word and deed",
        body: "The Khawarij called themselves ash-Shurat, 'the vendors', after the verse praising those who sell their souls for Allah. They were known for extreme proclamations and what would now be called terrorism in Islam's name. They declared 'Ali and Mu'awiyah disbelievers, condemned 'Uthman for the later part of his rule and rejected the call to avenge him. Everyone who did not support them was a disbeliever, and their women and children could be killed.",
      },
      {
        title: "Anyone can be the caliph",
        body: "Sunnis held that the imam should be from Quraysh, the most respected tribe as keepers of Makkah, which made his leadership easier to accept. To win non-Arab and other tribal support, the Khawarij declared that anyone could lead, and chose obscure men as their leaders. They used the hadith 'obey even an Abyssinian slave', but it has to be read with 'the imams are from Quraysh' and with how the Companions applied it: it means obeying whoever is placed over you.",
      },
      {
        title: "The Azariqah and isti'rad",
        body: "Named after Nafi' ibn al-Azraq, son of a freed blacksmith of Greek origin. They developed guerrilla warfare: fast cavalry raids that massacred whole towns. Based in the marshes outside Basra, they were the only group that kept a revolt going through Mu'awiyah's twenty years. They practised isti'rad, political or religious murder: non-Kharijites were apostates, so they and their families could be killed and their wealth taken. Once out of the faith, a person could never come back.",
      },
      {
        title: "The Ibadiyyah of Oman",
        body: "The Ibadis are the moderate branch that survives today, mainly in Oman (whose ruling family and mosque imams follow it), Zanzibar in Tanzania, pockets in Persia, and Tunisia, where they once had a state. They did not consider non-Kharijites disbelievers and rejected isti'rad. Their fiqh is almost the same as the Maliki school (they pray with hands at their sides); they differ in Mu'tazili-like points such as the Qur'an being created and the major sinner staying in Hell forever. The lecturer counts them as an acceptable branch among Muslims.",
      },
      {
        title: "The three principles and the doctrine of sin",
        body: "The core beliefs: anyone can lead; revolt against an imam who sins is obligatory; faith without works does not save. They saw being a Muslim as a perfect state of soul, so sin was a contradiction showing inner apostasy, punishable by death. Al-Fiqh al-Akbar (attributed to Abu Hanifah) answers that a major sin does not take a believer out of Islam. Odd offshoots: Yazid ibn Abi Unaysah expected a new prophet among the Persians; one sect removed Surah Yusuf; some accepted Jews and Christians who said Muhammad was a messenger to the Arabs only; they rejected stoning; some flogged a drinker, then killed him for apostasy.",
      },
      {
        title: "Modern Khawarij",
        body: "The same principles drive modern takfir groups: whoever has not given bay'ah to their leader is a disbeliever whose blood is lawful, based on 'whoever dies without a bay'ah dies the death of jahiliyyah'. That hadith describes an act like that of the people of ignorance (kufr in action), not kufr of the heart. Examples given: groups in Egypt, the seizure of the Haram, the Taliban after their defeat, Algeria (where al-Albani advised against fighting), contrasted with Turkey's regrouping. Revolt is only for those strong enough to change things with little or no bloodshed.",
      },
    ],
    objectives: [
      "Explain ash-Shurat: extremism in word and deed.",
      "Explain anyone can be the caliph.",
      "Explain the Azariqah and isti'rad.",
    ],
    coreTerms: ["Ash-Shurat", "Azariqah", "Isti'rad", "Ibadiyyah", "Takfir"],
    misconception:
      "Not everyone who criticises a government is a Khariji. The label belongs to a belief system: takfir of Muslims for sin and violent revolt against a Muslim ruler because of his errors.",
    comparison: {
      title: "Azariqah and Ibadiyyah",
      columns: ["Point", "Azariqah", "Ibadiyyah"],
      rows: [
        ["Non-Kharijite Muslims", "Apostates and polytheists", "Not disbelievers"],
        ["Killing them and their families", "Lawful (isti'rad)", "Rejected"],
        ["Today", "Extinct", "Oman, Zanzibar, North Africa"],
        ["Lecturer's view", "Extreme", "An acceptable branch among Muslims"],
      ],
    },
    workedCase: {
      title: "'Whoever dies without a bay'ah'",
      prompt:
        "A group tells you that anyone who has not pledged allegiance to its amir dies a disbeliever and may be killed. How do you answer from this lecture?",
      analysis:
        "The hadith refers to a situation where a Muslim imam exists and someone refuses him. It says he dies like the people of jahiliyyah, meaning he did an act like theirs: kufr in action, not kufr of the heart. It does not make him an apostate, and it gives no group the right to make his blood lawful. That reasoning is the Khawarij's.",
      principle:
        "Distinguish kufr in action from kufr in belief; takfir for sin is the Khawarij's error.",
    },
    keywords: ["shurat", "extremism", "word", "deed", "anyone", "caliph", "azariqah", "istirad"],
    cards: [
      {
        id: "aqd202-03-card-1",
        front: "What did the Khawarij call themselves, and why?",
        back: "Ash-Shurat ('the vendors'), after the verse praising those who sell their souls for Allah's sake.",
        source: "AQD 202 · Lecture 3 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-3"],
      },
      {
        id: "aqd202-03-card-2",
        front: "What was the Khawarij's political innovation about the caliph?",
        back: "Anyone could be caliph; it was not restricted to Quraysh.",
        source: "AQD 202 · Lecture 3 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-3"],
      },
      {
        id: "aqd202-03-card-3",
        front: "Who were the Azariqah named after?",
        back: "Nafi' ibn al-Azraq, son of a freed blacksmith of Greek origin.",
        source: "AQD 202 · Lecture 3 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-3"],
      },
      {
        id: "aqd202-03-card-4",
        front: "What military tactic did the Azariqah develop?",
        back: "Guerrilla warfare: lightning cavalry raids on towns.",
        source: "AQD 202 · Lecture 3 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-3"],
      },
      {
        id: "aqd202-03-card-5",
        front: "What is isti'rad?",
        back: "Political or religious murder: killing non-Kharijite Muslims and their families as apostates.",
        source: "AQD 202 · Lecture 3 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-3"],
      },
      {
        id: "aqd202-03-card-6",
        front: "Where are the Ibadis mainly found today?",
        back: "Oman and Zanzibar (Tanzania), with pockets in Persia and North Africa.",
        source: "AQD 202 · Lecture 3 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-3"],
      },
      {
        id: "aqd202-03-card-7",
        front: "Which Sunni school does Ibadi fiqh most resemble?",
        back: "The Maliki school; they pray with hands at their sides.",
        source: "AQD 202 · Lecture 3 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-3"],
      },
      {
        id: "aqd202-03-card-8",
        front: "What are the three main Kharijite principles?",
        back: "Anyone can lead; revolt against a sinning imam is obligatory; faith without works does not save.",
        source: "AQD 202 · Lecture 3 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-3"],
      },
      {
        id: "aqd202-03-card-9",
        front: "Which creed states that a major sin does not take a believer out of Islam?",
        back: "Al-Fiqh al-Akbar, attributed to Abu Hanifah.",
        source: "AQD 202 · Lecture 3 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-3"],
      },
      {
        id: "aqd202-03-card-10",
        front:
          "What kind of kufr is meant by 'dies the death of jahiliyyah' for one without a bay'ah?",
        back: "Kufr in action (an act like the people of ignorance), not kufr of the heart.",
        source: "AQD 202 · Lecture 3 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-3"],
      },
    ],
    quiz: [
      {
        id: "aqd202-03-q1",
        question: "What was the main point of the political ideology of the Kharijites?",
        options: [
          "Anyone could be caliph; it was not restricted to Quraysh",
          "The caliph must be appointed by his predecessor",
          "Democratic elections for all offices",
          "The caliph must be from 'Ali's family",
        ],
        correct: 0,
        explanation: "This appealed to non-Arabs and other tribes.",
      },
      {
        id: "aqd202-03-q2",
        question: "In which two countries are the largest Ibadi communities found today?",
        options: [
          "Somalia and Sudan",
          "Morocco and Oman",
          "Oman and Zanzibar (Tanzania)",
          "Oman and Iran",
        ],
        correct: 2,
        explanation: "The lecturer names Oman, where the rulers follow it, and Zanzibar.",
      },
      {
        id: "aqd202-03-q3",
        question: "For the extreme Khawarij, what followed once someone was judged an apostate?",
        options: [
          "He was shunned for 40 days",
          "He was barred from jihad",
          "He was banished from Makkah and Madinah",
          "His blood and wealth became lawful, and his women and children could be killed",
        ],
        correct: 3,
        explanation:
          "This is isti'rad; the Azariqah said such a person could never return to the faith.",
      },
      {
        id: "aqd202-03-q4",
        question: "Which group kept a Kharijite revolt going through Mu'awiyah's reign?",
        options: ["The Ibadiyyah", "The Zaydiyyah", "The Qaramitah", "The Azariqah"],
        correct: 3,
        explanation:
          "Mu'awiyah put down the other uprisings quickly; the Azariqah survived in the marshes near Basra.",
      },
      {
        id: "aqd202-03-q5",
        question: "Which statement about the Ibadis matches the lecture?",
        options: [
          "They rejected isti'rad and did not declare other Muslims disbelievers",
          "They are the most extreme Kharijite sect",
          "They follow Hanafi fiqh exactly",
          "They died out under the Abbasids",
        ],
        correct: 0,
        explanation: "They are the moderate, surviving branch, close to Maliki fiqh.",
      },
      {
        id: "aqd202-03-q6",
        question: "How did the Khawarij view a Muslim who committed a sin?",
        options: [
          "As unaffected in his faith",
          "As an apostate whose sin showed inner disbelief",
          "As a believer with weak faith",
          "As in a state between Islam and kufr",
        ],
        correct: 1,
        explanation:
          "They held that being Muslim was a perfect state, so sin proved inward apostasy.",
      },
    ],
    keyTakeaway:
      "Takfir for sin and armed revolt over a ruler's errors are the hallmarks of the Khawarij, whether in the 7th century or today.",
    sourceTranscript: "AQD 202 · Lecture 3 (2026-2/AQD/transcript)",
  },
  {
    id: 4,
    lessonId: 4,
    title: "The Rise of the Shia: Karbala, Ibn Saba and the Imams",
    slug: "lecture-4",
    url: "",
    summary:
      "The Shia began as the opposite extreme to the Khawarij: excessive love for 'Ali instead of hatred. The lecture explains the word Shi'ah, al-Hasan's abdication, the tragedy of Karbala and how it shaped Shiite practice, the role of 'Abdullah ibn Saba, the line of twelve imams and the splits along it, and why the real difference with Sunnis is the imamate.",
    learningSections: [
      {
        title: "Opposite of the Khawarij",
        body: "The Khawarij declared 'Ali a disbeliever; the Shia made him the ultimate believer. Loving 'Ali is part of faith, but Ibn al-Jawzi focuses on the extremes: some said 'Ali was Allah or better than the prophets, some made cursing Abu Bakr and 'Umar a duty, others called them disbelievers. Most Shiites today do not hold the wildest views, which even the Shia call extreme.",
      },
      {
        title: "The word Shi'ah",
        body: "Shi'ah comes from sha'a, to spread or become common, and means a faction or sect. The Qur'an uses it in a negative context (Maryam 19:69; al-An'am 6:159), but the word itself is neutral. In the conflict between 'Ali and Mu'awiyah, both sides' supporters were called Shi'ah: Shi'at 'Ali and Shi'at Mu'awiyah.",
      },
      {
        title: "Al-Hasan's abdication",
        body: "After 'Ali was killed and secretly buried at Najaf, the people of Iraq declared al-Hasan caliph. After about six months he gave the caliphate to Mu'awiyah in return for a pension he fixed himself, accepting that Mu'awiyah could unite the realm. The Prophet ﷺ had foretold the period of righteous caliphate; al-Hasan's six months complete it, so he is technically the fifth rightly guided caliph. He died at 45; the record shows natural causes, though the Shia claim he was poisoned.",
      },
      {
        title: "Karbala",
        body: "Mu'awiyah named his son Yazid as successor. Al-Husayn refused to pledge allegiance and was invited by the Kufans to lead a revolt. He sent his cousin Muslim ibn 'Aqil, whom the Kufans welcomed. His relatives and the Companions advised him not to go. Yazid's new governor, Ibn Ziyad, took Kufa without resistance and executed Muslim. Al-Husayn kept going with about 200 people and was surrounded by 4,000 troops under 'Umar ibn Sa'd at Karbala, where they were killed on 10 Muharram. Yazid was sickened when the head was brought; he had only ordered that al-Husayn be stopped. He returned the head to al-Husayn's sister Fatimah and son 'Ali Zayn al-'Abidin, honoured the family and escorted them to Madinah.",
      },
      {
        title: "Karbala in Shiite practice",
        body: "For the Shia, Karbala became the holiest place: they prostrate on clay tablets (turbah) made from its earth, and visiting al-Husayn's grave counts for more than Hajj. Martyrdom became a driving theme. Every 10 Muharram a procession carries a model of al-Husayn's tomb (ta'ziyah) while people beat themselves with chains and blades. It grew from the Kufans' guilt at betraying al-Husayn and works as penance, as in some Christian practice.",
      },
      {
        title: "'Abdullah ibn Saba",
        body: "A Yemeni Jew in 'Uthman's time, whose role the lecturer compares to Paul's in Christianity. Shiite historians mention him, so he is not fictitious. He was involved in the turmoil that led to 'Uthman's murder and in provoking the Battle of the Camel by attacking both armies at night. He and his group claimed 'Ali was Allah; 'Ali had the followers burned, and Ibn Saba was banished from Iraq. After 'Ali's death he revived the claim.",
      },
      {
        title: "The line of imams and the real difference",
        body: "The Shia claim the Prophet ﷺ made the people pledge to 'Ali at Ghadir Khumm, so the Companions apostatised by choosing Abu Bakr (all but three or five). The imams were given infallibility and other divine qualities. After 'Ali, al-Hasan and al-Husayn, the line runs through al-Husayn: Zayn al-'Abidin, al-Baqir (Zayd's followers became the Fivers), Ja'far as-Sadiq (whose name the Ja'fari madhhab bears; his son Isma'il's followers became the Ismailis), Musa al-Kazim and others, to the 12th, Muhammad al-Mahdi, said to be in occultation. Fiqh differences (hands at sides, taqiyyah, wiping the feet, mut'ah) are secondary. The real issue is the imamate: Sunnis may be Muslims to them, but not mu'mins, so they end in Hell.",
      },
    ],
    objectives: [
      "Explain opposite of the Khawarij.",
      "Explain the word Shi'ah.",
      "Explain al-Hasan's abdication.",
    ],
    coreTerms: ["Shi'ah", "Karbala", "Ta'ziyah", "'Abdullah ibn Saba", "Imamate"],
    misconception:
      "The main difference between Sunnis and Shiites is not fiqh details such as how they pray. It is the imamate, which decides, in Shiite teaching, who is a believer and who enters Paradise.",
    comparison: {
      title: "Two opposite extremes about 'Ali",
      columns: ["Position", "Khawarij", "Sunnis", "Shia"],
      rows: [
        [
          "View of 'Ali",
          "A disbeliever for accepting arbitration",
          "A rightly guided caliph, loved and honoured",
          "The ultimate believer; for extremists, divine",
        ],
        ["Root error", "Extreme hatred", "Middle way", "Extreme love"],
      ],
    },
    workedCase: {
      title: "Was al-Husayn's revolt right?",
      prompt:
        "A friend says al-Husayn was right to revolt because Yazid's rule was kingship. What does the lecture say?",
      analysis:
        "The lecturer notes that al-Husayn's relatives and the Companions in Madinah advised him against it: the Kufans could not be trusted, Yazid was already in power and accepted by the majority, and accepting him matched the Prophet's instruction on obeying rulers. The Kufans then abandoned him. The course key treats the revolt as wrong, while honouring al-Husayn as a martyr.",
      principle:
        "Revolt against an established Muslim ruler is not justified by disagreement, and those who advised al-Husayn reflected the Sunnah.",
    },
    keywords: [
      "opposite",
      "khawarij",
      "word",
      "shiah",
      "hasans",
      "abdication",
      "karbala",
      "shiite",
    ],
    cards: [
      {
        id: "aqd202-04-card-1",
        front: "From which verb does Shi'ah come, and what does it mean?",
        back: "From sha'a, to spread; Shi'ah means a faction or sect.",
        source: "AQD 202 · Lecture 4 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-4"],
      },
      {
        id: "aqd202-04-card-2",
        front: "Who were called Shi'ah in the conflict between 'Ali and Mu'awiyah?",
        back: "Both sides: Shi'at 'Ali and Shi'at Mu'awiyah.",
        source: "AQD 202 · Lecture 4 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-4"],
      },
      {
        id: "aqd202-04-card-3",
        front: "Why is al-Hasan technically the fifth rightly guided caliph?",
        back: "His six months complete the period of righteous caliphate the Prophet ﷺ foretold.",
        source: "AQD 202 · Lecture 4 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-4"],
      },
      {
        id: "aqd202-04-card-4",
        front: "Whom did al-Husayn send to Kufa first?",
        back: "His cousin Muslim ibn 'Aqil, who was later executed by Ibn Ziyad.",
        source: "AQD 202 · Lecture 4 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-4"],
      },
      {
        id: "aqd202-04-card-5",
        front: "Who commanded the troops at Karbala, and on what date did it happen?",
        back: "'Umar ibn Sa'd (son of Sa'd ibn Abi Waqqas); 10 Muharram.",
        source: "AQD 202 · Lecture 4 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-4"],
      },
      {
        id: "aqd202-04-card-6",
        front: "How did Yazid react when al-Husayn's head was brought to him?",
        back: "He was sickened; he had not ordered it, returned the head, honoured the family and sent them to Madinah.",
        source: "AQD 202 · Lecture 4 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-4"],
      },
      {
        id: "aqd202-04-card-7",
        front: "What is the ta'ziyah procession?",
        back: "A procession on 10 Muharram carrying a model of al-Husayn's tomb, with self-flagellation as penance.",
        source: "AQD 202 · Lecture 4 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-4"],
      },
      {
        id: "aqd202-04-card-8",
        front: "Who was 'Abdullah ibn Saba?",
        back: "A Yemeni Jew of 'Uthman's time who deified 'Ali and helped stir the fitnah; 'Ali banished him.",
        source: "AQD 202 · Lecture 4 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-4"],
      },
      {
        id: "aqd202-04-card-9",
        front: "From which son of 'Ali do the later imams descend?",
        back: "Al-Husayn, not al-Hasan.",
        source: "AQD 202 · Lecture 4 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-4"],
      },
      {
        id: "aqd202-04-card-10",
        front: "What is the real issue between Sunnis and Shiites?",
        back: "The imamate: to the Shia, those who deny it are Muslims but not mu'mins, and will not enter Paradise.",
        source: "AQD 202 · Lecture 4 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-4"],
      },
    ],
    quiz: [
      {
        id: "aqd202-04-q1",
        question: "What did the term Shi'ah originally mean?",
        options: [
          "A word never used in the Qur'an",
          "A term the Prophet ﷺ used for 'Ali's friends",
          "A sect or faction, used at first for followers of both Mu'awiyah and 'Ali",
          "Believers in 'Ali's caliphate only",
        ],
        correct: 2,
        explanation: "There was Shi'at 'Ali and Shi'at Mu'awiyah.",
      },
      {
        id: "aqd202-04-q2",
        question: "Who played a significant role in the formation of the Shia sect?",
        options: [
          "'Ali ibn Abi Talib",
          "Muhammad ibn Ishaq",
          "Imam Musa al-Kazim",
          "'Abdullah ibn Saba, the Yemeni Jew",
        ],
        correct: 3,
        explanation: "He deified 'Ali and stirred the fitnah; 'Ali banished him.",
      },
      {
        id: "aqd202-04-q3",
        question: "How does the course key judge al-Husayn's decision to revolt against Yazid?",
        options: [
          "Correct, because the caliphate had become kingship",
          "Allowed, because Yazid had become a disbeliever",
          "Permissible, because the Shari'ah had been cancelled",
          "Wrong: his relatives advised against it and the Prophet ﷺ prohibited it",
        ],
        correct: 3,
        explanation:
          "The lecturer notes the advice of his relatives and the Companions, and the Prophet's instruction on obeying rulers.",
      },
      {
        id: "aqd202-04-q4",
        question: "What does Ghulah (ghulat) mean?",
        options: [
          "Extremists",
          "Supporters of both 'Ali and Mu'awiyah",
          "Shia settled only in Iraq",
          "Utilitarians",
        ],
        correct: 0,
        explanation: "The Shia themselves call the wildest sects ghulat.",
      },
      {
        id: "aqd202-04-q5",
        question: "How did the Shia emerge in relation to the Khawarij?",
        options: [
          "At the same time and for the same reasons",
          "As the opposite extreme: the Khawarij hated 'Ali, the Shia exalted him",
          "As a branch of the Khawarij",
          "As a reaction to the Mu'tazilah",
        ],
        correct: 1,
        explanation: "The lecturer says the Shia were 'precipitated' by the Khawarij.",
      },
      {
        id: "aqd202-04-q6",
        question:
          "What is the clay tablet the Shia prostrate on called, and where does its earth come from?",
        options: [
          "Ta'ziyah, from Kufa",
          "Mohr, from Najaf",
          "Turbah, from Karbala",
          "Shifa', from Madinah",
        ],
        correct: 2,
        explanation: "They hold that al-Husayn's blood made the earth of Karbala holy.",
      },
    ],
    keyTakeaway:
      "Political loss at Karbala became religious doctrine: the imams were raised above other people, and the imamate became the real dividing line.",
    sourceTranscript: "AQD 202 · Lecture 4 (2026-2/AQD/transcript)",
  },
  {
    id: 5,
    lessonId: 5,
    title: "Shiite Claims, the Zaydis and Shiism in Iran",
    slug: "lecture-5",
    url: "",
    summary:
      "This lecture explains how a failed political struggle became the religious doctrine of the imamate. It covers why the imams come through al-Husayn, why the Shia are called Rafidah, extreme sects such as the Thammamiyyah, the claims about Fadak and other fabrications, the Zaydis of Yemen, how Iran became Shiite, and Shiite views on the Qur'an and congregational prayer.",
    learningSections: [
      {
        title: "From politics to religion",
        body: "The Shia wanted the caliphate for 'Ali, then al-Hasan, then al-Husayn. When those political goals failed, the movement kept its hopes alive in religious form: the caliphate became the doctrine of the imamate, which still distinguishes the Shia today.",
      },
      {
        title: "Why al-Husayn's line",
        body: "Al-Husayn married the daughter of Yazdegird, the last Persian ruler, whom his subjects regarded as a god. For people from that region, their son Zayn al-'Abidin united a divine royal line with the Prophet's line. Al-Hasan's descendants, though far more numerous, did not have this quality.",
      },
      {
        title: "Rafidah and the extremists",
        body: "Zayd ibn 'Ali led a revolt against the Umayyads, so the Shia wanted him as imam, but he refused to speak ill of Abu Bakr and 'Umar. They rejected him, and so were called the Rafidah, the rejectors. The Thammamiyyah ('the criticisers') claimed Jibril made a mistake and brought the message to Muhammad ﷺ instead of 'Ali; the Shia themselves call them extremists, so do not present this as a general Shiite belief. The main body does hold that the Companions apostatised after the Prophet's death, which makes reconciliation very hard.",
      },
      {
        title: "Fadak and other claims",
        body: "Fadak was an oasis the Prophet ﷺ received as fay'. 'Ali said it was given to Fatimah and al-'Abbas; Abu Bakr ruled that it was not inherited, quoting: 'What we prophets leave behind is charity, not inheritance.' When a descendant of 'Ali complained to the Abbasid caliph as-Saffah that Abu Bakr wronged him over Fadak, as-Saffah asked who ruled after Abu Bakr, 'Umar and 'Uthman; the answer was 'Ali, who also did not change it, so the claim fell. Fabrications: the sun rose again so 'Ali could pray 'Asr (it would be a new day); Fatimah bathed before death so she need not be washed (ghusl for the dead comes after death); praying only on earth or its products.",
      },
      {
        title: "The Zaydis",
        body: "Zayd ibn 'Ali led the first armed revolt against the Umayyads after Karbala and was killed. Al-Hasan ibn Zayd founded a Zaydi state south of the Caspian Sea, and a grandson of al-Qasim ar-Rassi founded the Zaydi state in Yemen, which lasts as a madhhab there. Like other Shia they add 'Come to the best of works' to the adhan, forbid meat slaughtered by non-Muslims and marriage to Jews and Christians. But they reject mut'ah, their fiqh is close to the Hanafi school, they accept Abu Bakr, 'Umar and 'Uthman as legitimate (holding 'Ali was the better choice), and do not declare the Companions apostates.",
      },
      {
        title: "Iran, the Qur'an and Jumu'ah",
        body: "Iran was Sunni until the 16th century, when the Safavids, who claimed descent from Musa al-Kazim, took power. Shah Isma'il declared Shiism the state religion, ordered khutbahs in the name of the twelve imams and 'Ali is the wali of Allah' in the adhan, and sent troops to kill objectors. A 19th-century Najaf scholar wrote a book (1865) collecting Shiite texts claiming the Qur'an was altered, and the Mahdi is said to bring Mushaf Fatimah. After the last deputy of the hidden imam died, the Twelvers stopped congregational and Jumu'ah prayer, since only an infallible imam could lead, until Khomeini's wilayat al-faqih (rule of the jurist) restored it.",
      },
    ],
    objectives: [
      "Explain from politics to religion.",
      "Explain why al-Husayn's line.",
      "Explain rafidah and the extremists.",
    ],
    coreTerms: ["Rafidah", "Fadak", "Zaydiyyah", "Safavids", "Wilayat al-faqih"],
    misconception:
      "Do not tell people that all Shiites believe Jibril made a mistake. That was the belief of one extreme sect, the Thammamiyyah, which the Shia themselves reject; the main issue is the imamate.",
    comparison: {
      title: "Zaydis compared with Twelvers",
      columns: ["Point", "Zaydis", "Twelvers"],
      rows: [
        ["First three caliphs", "Legitimate; 'Ali was the better choice", "Usurpers"],
        ["Companions", "Not apostates", "Apostates except a few"],
        ["Mut'ah", "Rejected", "Allowed"],
        ["Fiqh", "Close to the Hanafi school", "Ja'fari"],
      ],
    },
    workedCase: {
      title: "The claim over Fadak",
      prompt:
        "Someone says Abu Bakr robbed Fatimah of her inheritance at Fadak. How did the Abbasid caliph as-Saffah expose the claim?",
      analysis:
        "He asked who ruled after Abu Bakr: 'Umar, then 'Uthman, and each kept the ruling. Then 'Ali ruled, and he did not change it either. If 'Ali himself left it as it was, the accusation against Abu Bakr falls. Abu Bakr had followed the hadith that prophets leave charity, not inheritance, and 'Ali praised him for it.",
      principle: "Test a claim against what the people closest to it actually did.",
    },
    keywords: ["from", "politics", "religion", "husayns", "line", "rafidah", "extremists", "fadak"],
    cards: [
      {
        id: "aqd202-05-card-1",
        front: "How did the Shiite movement change after its political failures?",
        back: "The political goal of the caliphate became the religious doctrine of the imamate.",
        source: "AQD 202 · Lecture 5 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-5"],
      },
      {
        id: "aqd202-05-card-2",
        front: "Why do the imams come through al-Husayn and not al-Hasan?",
        back: "Al-Husayn married the daughter of the Persian ruler Yazdegird, seen as divine, so their son joined two 'divine' lines.",
        source: "AQD 202 · Lecture 5 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-5"],
      },
      {
        id: "aqd202-05-card-3",
        front: "Why are the Shia called the Rafidah?",
        back: "They rejected Zayd ibn 'Ali because he refused to speak ill of Abu Bakr and 'Umar.",
        source: "AQD 202 · Lecture 5 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-5"],
      },
      {
        id: "aqd202-05-card-4",
        front: "Who were the Thammamiyyah?",
        back: "An extreme sect ('criticisers') who said Jibril mistakenly brought the revelation to Muhammad ﷺ instead of 'Ali.",
        source: "AQD 202 · Lecture 5 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-5"],
      },
      {
        id: "aqd202-05-card-5",
        front: "What was Fadak?",
        back: "An oasis near Khaybar the Prophet ﷺ received as fay', which Abu Bakr ruled was charity, not inheritance.",
        source: "AQD 202 · Lecture 5 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-5"],
      },
      {
        id: "aqd202-05-card-6",
        front: "How did as-Saffah answer the complaint about Fadak?",
        back: "Every caliph after Abu Bakr, including 'Ali, kept the ruling, which proves the claim false.",
        source: "AQD 202 · Lecture 5 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-5"],
      },
      {
        id: "aqd202-05-card-7",
        front: "What did the Zaydis add to the adhan?",
        back: "'Hayya 'ala khayr al-'amal' (Come to the best of works).",
        source: "AQD 202 · Lecture 5 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-5"],
      },
      {
        id: "aqd202-05-card-8",
        front: "Which Sunni school is Zaydi fiqh closest to?",
        back: "The Hanafi school.",
        source: "AQD 202 · Lecture 5 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-5"],
      },
      {
        id: "aqd202-05-card-9",
        front: "When and how did Iran become Shiite?",
        back: "In the 16th century under the Safavids; Shah Isma'il imposed Shiism by force.",
        source: "AQD 202 · Lecture 5 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-5"],
      },
      {
        id: "aqd202-05-card-10",
        front: "What is wilayat al-faqih?",
        back: "Khomeini's 'rule of the jurist', which let the scholars take the hidden imam's role and restored congregational prayer.",
        source: "AQD 202 · Lecture 5 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-5"],
      },
    ],
    quiz: [
      {
        id: "aqd202-05-q1",
        question: "What issue led to the emergence of the Zaydi sect?",
        options: [
          "An Ismaili state in Yemen",
          "Zayd ibn 'Ali's refusal to condemn Abu Bakr and 'Umar",
          "The assassination of the fourth imam",
          "A split under the Safavids",
        ],
        correct: 1,
        explanation: "Many Shia rejected him for it; his followers became the Zaydis.",
      },
      {
        id: "aqd202-05-q2",
        question: "Why do most Shiites recognise only al-Husayn's descendants as imams?",
        options: [
          "Because al-Hasan gave the caliphate to Mu'awiyah",
          "Because al-Husayn was martyred",
          "Because al-Hasan had no children",
          "Because of his marriage to the daughter of the Persian ruler, seen as a god by his subjects",
        ],
        correct: 3,
        explanation: "Their son joined the Persian royal line to the Prophet's line.",
      },
      {
        id: "aqd202-05-q3",
        question: "Who was accused by the Shia of wronging them by taking the oasis of Fadak?",
        options: ["'Umar", "Abu Bakr", "'Uthman", "Mu'awiyah"],
        correct: 1,
        explanation: "Abu Bakr ruled that what the prophets leave is charity, not inheritance.",
      },
      {
        id: "aqd202-05-q4",
        question: "According to the Shia, how many of the Companions did not leave the faith?",
        options: [
          "Only a few, so nothing can be accepted from the rest",
          "All except the Umayyads",
          "About half",
          "All of them",
        ],
        correct: 0,
        explanation:
          "They say all but three (or five) apostatised by not giving the caliphate to 'Ali.",
      },
      {
        id: "aqd202-05-q5",
        question:
          "Who believed that Jibril was sent to 'Ali but brought the message to Muhammad ﷺ?",
        options: ["The Zaydiyyah", "The Ibadiyyah", "The Thammamiyyah", "The Imamiyyah"],
        correct: 2,
        explanation: "An extreme sect; the main body of Shiites does not hold this.",
      },
      {
        id: "aqd202-05-q6",
        question: "When did Iran change from a Sunni to a Shiite land?",
        options: [
          "In the 16th century, under the Safavids",
          "In the 7th century, after Karbala",
          "In 1979, under Khomeini",
          "In the 10th century, under the Buyids",
        ],
        correct: 0,
        explanation: "Shah Isma'il declared Shiism the state religion and imposed it by force.",
      },
    ],
    keyTakeaway:
      "The imamate turned the caliphate dispute into doctrine; the Zaydis stayed close to Sunnis, while Iran was made Shiite by force in the 16th century.",
    sourceTranscript: "AQD 202 · Lecture 5 (2026-2/AQD/transcript)",
  },
  {
    id: 6,
    lessonId: 6,
    title: "Imamology: The Imamate as the Core Distinction",
    slug: "lecture-6",
    url: "",
    summary:
      "Using the Shia's own sources, this lecture shows that the imamate is the real line between Shiite and Sunni belief. It covers the imam as a continuation of prophethood, wilayah as a pillar, the Muslim/mu'min distinction, grave visits, the light and birth narrations, the imams' special sources of knowledge, and the claim that the imams rank above the prophets.",
    learningSections: [
      {
        title: "One Islam, and the main distinction",
        body: "There is only one Islam, the one completed when 5:3 was revealed; whatever was not Islam that day cannot become Islam. Leading Shiite scholars themselves say the imamate is the main thing separating the Twelvers from other Muslims, and that all other differences are secondary, like those among the four Sunni schools. The imamate also violates the essence of tawhid: Allah is not merely one but uniquely one (al-Ahad) in His attributes, powers and worship.",
      },
      {
        title: "The imam as a continuation of prophethood",
        body: "Sunnis chose the caliph by consensus or appointment. The Shia treat succession like prophethood: Allah appoints the imam through the previous imam. Kashif al-Ghita: the imam performs the same functions as the Prophet, and the imamate is the fifth fundamental of Islam. Al-Muzaffar: faith is never complete without belief in it, and there must always be an imam. They attribute to an imam: 'He who dies without knowing the imam of his time dies as if in jahiliyyah.' Allah keeps the world going through the imam's presence.",
      },
      {
        title: "Wilayah as a pillar; Muslim versus mu'min",
        body: "In al-Kafi of al-Kulayni (their 'Bukhari', said to be approved by the hidden imam), Abu Ja'far says Islam is built on five: salah, zakah, sawm, hajj and wilayah, and wilayah is the most important. The shahadah is left off the list. An imam says whoever recognises them is a believer and whoever denies them is a disbeliever. Ibn Babawayh explains that the shahadah makes one a Muslim and protects life and wealth, but the reward is for iman. So Sunnis are Muslims, not mu'mins, and only mu'mins enter Paradise; nobody crosses the Sirat without a writ of loyalty to 'Ali.",
      },
      {
        title: "Ascension, grave visits and turbah",
        body: "Al-Kafi says that on Friday nights the souls of dead prophets and imams rise to the Throne and circle it, and the living imam wakes with more knowledge; Sufis have a similar Thursday-night story. Visiting al-Husayn's grave is said to equal 100 accepted Hajj and 100 'Umrah. Grave visits are in their classical books and involve the whole community, whereas among Sunnis such practices are folk custom among some Sufis. They prostrate on clay tablets (turbah, mohr) from the shrines.",
      },
      {
        title: "Light and birth narrations",
        body: "Fabricated narrations say Allah created Muhammad and 'Ali from one light before Adam, and created everything from that light (in al-Majlisi's Bihar al-Anwar; al-Majlisi is like their Muslim). 'Ali is quoted saying Allah spoke a word that became light, from which He created Muhammad, 'Ali and his descendants: 'we are the spirit of Allah and His word.' This effectively makes the imams divine. Birth stories: Fatimah's essence came from a fruit of a heavenly tree; 'Ali recited the Qur'an at birth before it was revealed and was born inside the Ka'bah.",
      },
      {
        title: "Special knowledge and rank above the prophets",
        body: "Their sources say the imams have the Sahifah, the Jafr (a skin pouch with the prophets' knowledge), the Jami'ah and Mushaf Fatimah, said in al-Kafi to be three times your mushaf with not one letter of your Qur'an. They are aided by the Holy Spirit. Tabataba'i: a prophet need not always be present, but the imam is a continuous necessity. Khomeini: no one, not even the closest angels or the prophets, can reach the spiritual status of the imams. Ja'far is quoted saying he knew more than Musa and al-Khidr. They claim the imams receive ilham, and that the Prophet ﷺ, 'Ali, Fatimah, al-Hasan and al-Husayn meet each dying believer.",
      },
    ],
    objectives: [
      "Explain one Islam, and the main distinction.",
      "Explain the imam as a continuation of prophethood.",
      "Explain wilayah as a pillar; Muslim versus mu'min.",
    ],
    coreTerms: ["Imamah", "Wilayah", "Mu'min", "Al-Kafi", "Mushaf Fatimah"],
    misconception:
      "The Shia do not reject the six pillars of iman or the shahadah. They believe in all six and still require the shahadah; the problem is that they add wilayah as a pillar and make it the dividing line between faith and disbelief.",
    comparison: {
      title: "Leadership after the Prophet ﷺ",
      columns: ["Point", "Sunni caliphate", "Shiite imamate"],
      rows: [
        [
          "How chosen",
          "Consensus, or appointment by the previous caliph",
          "Appointed by Allah through the previous imam",
        ],
        ["Status", "A leader, fallible", "A continuation of prophethood, infallible"],
        ["Place in faith", "Not a pillar", "A pillar (wilayah); denying it is disbelief"],
        ["Need", "The community chooses one", "The world cannot exist without one"],
      ],
    },
    workedCase: {
      title: "'We are all Muslims'",
      prompt:
        "A Shiite speaker says Sunnis and Shiites are all Muslims, so there is no real difference. How would you use the lecture's sources?",
      analysis:
        "Their recognised scholars, such as Ibn Babawayh, distinguish Islam from iman: the shahadah makes a person a Muslim in this life, but reward is only for iman, which requires the imamate. So the person who does not accept the imams is a Muslim but not a mu'min, and only mu'mins enter Paradise. In the end, that treats Sunnis like disbelievers.",
      principle: "Look at a group's own authoritative texts, not only its public statements.",
    },
    keywords: [
      "islam",
      "main",
      "distinction",
      "imam",
      "continuation",
      "prophethood",
      "wilayah",
      "pillar",
    ],
    cards: [
      {
        id: "aqd202-06-card-1",
        front: "Which leading Shiite claim makes the imamate the main distinction?",
        back: "Their own scholars say it is the real difference and all others are secondary, like differences among the four Sunni schools.",
        source: "AQD 202 · Lecture 6 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-6"],
      },
      {
        id: "aqd202-06-card-2",
        front: "Why does the imamate violate tawhid, per the lecturer?",
        back: "Islam's message is that Allah is uniquely one (al-Ahad) in His attributes, powers and worship; the imams are given what is His.",
        source: "AQD 202 · Lecture 6 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-6"],
      },
      {
        id: "aqd202-06-card-3",
        front: "What does Kashif al-Ghita say about the imamate?",
        back: "The imam performs the Prophet's functions, and the imamate is the fifth fundamental of Islam.",
        source: "AQD 202 · Lecture 6 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-6"],
      },
      {
        id: "aqd202-06-card-4",
        front: "What are the five things Islam is built on, in al-Kafi?",
        back: "Salah, zakah, sawm, hajj and wilayah, with wilayah the most important.",
        source: "AQD 202 · Lecture 6 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-6"],
      },
      {
        id: "aqd202-06-card-5",
        front: "Who is called the 'Bukhari' of the Shiites?",
        back: "Al-Kulayni, author of al-Kafi.",
        source: "AQD 202 · Lecture 6 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-6"],
      },
      {
        id: "aqd202-06-card-6",
        front: "How does Ibn Babawayh distinguish a Muslim from a mu'min?",
        back: "The shahadah makes one a Muslim and protects life and wealth; reward is for iman, which needs the imamate.",
        source: "AQD 202 · Lecture 6 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-6"],
      },
      {
        id: "aqd202-06-card-7",
        front: "What reward do Shiite texts give for visiting al-Husayn's grave?",
        back: "Equal to 100 accepted Hajj and 100 'Umrah.",
        source: "AQD 202 · Lecture 6 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-6"],
      },
      {
        id: "aqd202-06-card-8",
        front: "What is Bihar al-Anwar, and who wrote it?",
        back: "A Shiite hadith collection by al-Majlisi, who is compared to Muslim; it contains the light narration.",
        source: "AQD 202 · Lecture 6 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-6"],
      },
      {
        id: "aqd202-06-card-9",
        front: "What is said of Mushaf Fatimah in al-Kafi?",
        back: "Three times the size of the Qur'an, with not one letter of the Qur'an in it.",
        source: "AQD 202 · Lecture 6 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-6"],
      },
      {
        id: "aqd202-06-card-10",
        front: "What did Khomeini write about the imams' status?",
        back: "No one, not even the closest angels or the prophets, can attain their spiritual status.",
        source: "AQD 202 · Lecture 6 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-6"],
      },
    ],
    quiz: [
      {
        id: "aqd202-06-q1",
        question: "Who is the leading Shiite hadith scholar, and what is his work?",
        options: [
          "An-Nawbakhti and Firaq ash-Shi'ah",
          "Ja'far al-Hilli and Shara'i' al-Islam",
          "Al-Majlisi and Bihar al-Anwar",
          "Muhammad ibn Ya'qub al-Kulayni and al-Kafi",
        ],
        correct: 3,
        explanation:
          "Al-Kulayni is called the Bukhari of the Shiites; al-Majlisi is compared to Muslim.",
      },
      {
        id: "aqd202-06-q2",
        question: "What is the significance of the imamate among the Shia?",
        options: [
          "It is the sixth article of faith after taqiyyah",
          "The imam decides who enters Paradise",
          "All Shiite sects agree only on this",
          "It is the fifth fundamental of Islam with the same status as prophethood",
        ],
        correct: 3,
        explanation:
          "Kashif al-Ghita calls it the fifth fundamental; the imam performs the Prophet's functions.",
      },
      {
        id: "aqd202-06-q3",
        question: "According to Shiite belief, who dies the death of jahiliyyah?",
        options: [
          "One who dies without an imam from among the Prophet's successors",
          "One who denies Ghadir Khumm",
          "One who doubts 'Ali's imamate",
          "One who does not know the imam's lineage",
        ],
        correct: 0,
        explanation:
          "Ibn Babawayh quotes this; the lecture gives 'without knowing the imam of his time'.",
      },
      {
        id: "aqd202-06-q4",
        question: "What is the major difference between Sunnis and Shia?",
        options: [
          "Belief in taqiyyah",
          "Whether 'Ali was a rightful caliph",
          "The concept of the imam, which Sunnis do not share",
          "The permissibility of mut'ah",
        ],
        correct: 2,
        explanation: "Shiite scholars themselves say all other differences are secondary.",
      },
      {
        id: "aqd202-06-q5",
        question: "According to the Imamiyyah, the Prophet's appointment of 'Ali as caliph was:",
        options: [
          "A divine order; no one besides 'Ali had the right to the caliphate",
          "Accepted by half the Companions",
          "Made after they left Ghadir Khumm",
          "Known only to those at the Farewell Hajj",
        ],
        correct: 0,
        explanation: "For them the imam is appointed by Allah, as a prophet is.",
      },
      {
        id: "aqd202-06-q6",
        question: "What does al-Kafi say Mushaf Fatimah contains?",
        options: [
          "Only 'Ali's sermons",
          "Three times the Qur'an, with not one letter of the Qur'an",
          "The Torah and the Gospel",
          "The same text as the Qur'an",
        ],
        correct: 1,
        explanation:
          "Modern Shiite scholars often deny it, but it is in their most authoritative book.",
      },
    ],
    keyTakeaway:
      "In Shiite theology the imams are appointed like prophets, made a pillar of faith and raised above the prophets, which violates the unique oneness of Allah.",
    sourceTranscript: "AQD 202 · Lecture 6 (2026-2/AQD/transcript)",
  },
  {
    id: 7,
    lessonId: 7,
    title: "Attributes of Allah Ascribed to the Imams",
    slug: "lecture-7",
    url: "",
    summary:
      "Quoting only Shiite sources, the lecture shows six attributes of Allah given to the imams: the First, Last, Manifest and Hidden; infallibility; complete knowledge including the unseen; omnipotence (wilayah takwiniyyah); creation's dependence on the imam; and worship and supplication directed to them.",
    learningSections: [
      {
        title: "The First, the Last, the Manifest and the Hidden",
        body: "Allah describes Himself as the First and the Last, the Manifest and the Hidden (al-Hadid 57:3). A Shiite text quotes 'Ali: 'I am the First and I am the Last, I am the Hidden and I am the Manifest... I am the Lord of predestination.' These are attributes Allah uses for Himself alone.",
      },
      {
        title: "Infallibility ('ismah)",
        body: "Islamic creed: all humans make mistakes; infallibility belongs to Allah. Ibn Babawayh (as-Saduq) in his creed: prophets, imams and angels commit no sin, minor or major, and whoever denies this is a disbeliever. Al-Muzaffar: the imam is incapable of error, inwardly or outwardly, intentionally or not, from birth to death. Rizvi's school textbook: infallible in thought, words and deeds. Tabataba'i applies al-Anbiya 21:73 ('We made them imams') to the twelve imams, though the verse is about Ibrahim, Ishaq and Ya'qub. Infallibility matters to their case: an infallible leader beats any fallible one.",
      },
      {
        title: "Complete knowledge and the unseen",
        body: "Allah alone knows the unseen (6:59), and the Prophet ﷺ was told to say he did not know it (6:50; 7:188). Al-Muzaffar: the imam can know anything, anywhere, at any time by divinely given power. Al-Kafi: the imams know when they will die and die only by choice (against Luqman 31:34), can tell a believer from a hypocrite at a glance, and Ja'far said he knew more than Musa and al-Khidr, who knew only the past: 'I know the past and the future.'",
      },
      {
        title: "Omnipotence (wilayah takwiniyyah)",
        body: "Omnipotence belongs only to Allah. Khomeini in Islamic Government: the imam holds a universal divine vicegerency by which all the atoms of the universe humble themselves before him. Al-Kafi: this world and the next belong to the imam, to give to whom he likes. Mutahhari admitted modernist Shia find this hard and call it making demigods, but defended it. Wilayah takwiniyyah means 'creative authority': by willing a thing, the imam brings it into existence.",
      },
      {
        title: "Creation depends on the imam",
        body: "All creation needs Allah. For the Shia, the world exists only because an imam is in it; without him it would fall apart, which is why the hidden twelfth imam must still be present. Al-Baqir: Allah has not left the earth without an imam since Adam; he is Allah's proof (hujjah). Ja'far: if only two men were left, one would be the proof. Every prophet left imams until the next prophet.",
      },
      {
        title: "Worship and supplication to the imams",
        body: "Only Allah deserves worship. Ali Shari'ati admitted the imam has become 'a sacred and invisible essence... to be praised, loved, worshipped'. Mafatih al-Jinan has prayers addressed to Fatimah; Du'a al-Tawassul (from Ibn Babawayh) calls on each imam: 'O 'Ali... we turn to you, ask your intercession.' Shari'ati ends a book with a prayer to Zaynab. Iran spreads these teachings through scholarships, for example to the southern Philippines and Nigeria. Khomeini's 'neither Sunni nor Shi'i' slogan blurred the lines.",
      },
    ],
    objectives: [
      "Explain the First, the Last, the Manifest and the Hidden.",
      "Explain infallibility ('ismah).",
      "Explain complete knowledge and the unseen.",
    ],
    coreTerms: ["'Ismah", "Ghayb", "Wilayah takwiniyyah", "Hujjah", "Du'a al-Tawassul"],
    misconception:
      "The word imam has several meanings. Khomeini was called 'Imam' as a senior scholar, and anyone leading prayer is an imam; only the Twelve Imams are said to be appointed by nass and given divine attributes.",
    comparison: {
      title: "Islamic creed and the Shiite claim",
      columns: ["Attribute", "Islamic creed", "Shiite claim", "Main sources cited"],
      rows: [
        [
          "First, Last, Manifest, Hidden",
          "Allah's attributes (57:3)",
          "'Ali says them of himself",
          "Saying attributed to 'Ali",
        ],
        [
          "Infallibility",
          "All humans err",
          "Imams sinless from birth to death",
          "Ibn Babawayh, al-Muzaffar, Rizvi, Tabataba'i",
        ],
        [
          "Knowledge of the unseen",
          "Allah alone (6:59; 7:188)",
          "Anything, anywhere, any time",
          "Al-Muzaffar, al-Kafi",
        ],
        [
          "Omnipotence",
          "Allah has power over all things",
          "Atoms of the universe submit to the imam",
          "Khomeini, al-Kafi, Mutahhari",
        ],
        [
          "Dependence",
          "All creation needs Allah",
          "The earth cannot exist without an imam",
          "Al-Baqir and as-Sadiq in al-Kafi",
        ],
        [
          "Worship",
          "Only Allah",
          "Supplication and intercession requests to imams",
          "Shari'ati, Mafatih al-Jinan, Du'a al-Tawassul",
        ],
      ],
    },
    workedCase: {
      title: "'They only ask the imams to intercede'",
      prompt:
        "Someone says calling on 'Ali in Du'a al-Tawassul is just asking for intercession, not worship. What does the lecture show?",
      analysis:
        "The prayer is addressed to the imam himself: 'O 'Ali... we turn to you, ask your intercession and seek access through you.' Supplication is worship, and it is directed to someone believed to know everything and control creation. Shari'ati, one of their own writers, admits the imams have become objects of worship. The same pattern raised Jesus to divinity.",
      principle:
        "Directing du'a to anyone other than Allah, and giving him Allah's attributes, is worshipping him.",
    },
    keywords: [
      "first",
      "last",
      "manifest",
      "hidden",
      "infallibility",
      "ismah",
      "complete",
      "knowledge",
    ],
    cards: [
      {
        id: "aqd202-07-card-1",
        front: "Which verse says Allah is the First, the Last, the Manifest and the Hidden?",
        back: "Al-Hadid 57:3.",
        source: "AQD 202 · Lecture 7 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-7"],
      },
      {
        id: "aqd202-07-card-2",
        front: "What does Ibn Babawayh say about one who denies the imams' infallibility?",
        back: "He is ignorant of them and is a disbeliever.",
        source: "AQD 202 · Lecture 7 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-7"],
      },
      {
        id: "aqd202-07-card-3",
        front: "In what three things is the imam infallible, per Rizvi?",
        back: "Thought, words and deeds.",
        source: "AQD 202 · Lecture 7 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-7"],
      },
      {
        id: "aqd202-07-card-4",
        front: "Which verse does Tabataba'i misuse for the imams' infallibility?",
        back: "Al-Anbiya 21:73 ('We made them imams'), which is about Ibrahim, Ishaq and Ya'qub.",
        source: "AQD 202 · Lecture 7 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-7"],
      },
      {
        id: "aqd202-07-card-5",
        front: "What does al-Muzaffar claim about the imam's knowledge?",
        back: "He can know anything, anywhere, at any time, by divinely given power.",
        source: "AQD 202 · Lecture 7 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-7"],
      },
      {
        id: "aqd202-07-card-6",
        front: "Which verse refutes the claim that the imams know where they will die?",
        back: "Luqman 31:34: no soul knows in what land it will die.",
        source: "AQD 202 · Lecture 7 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-7"],
      },
      {
        id: "aqd202-07-card-7",
        front: "What is wilayah takwiniyyah?",
        back: "'Creative' authority: the claim that the imam controls the universe and his will brings things into existence.",
        source: "AQD 202 · Lecture 7 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-7"],
      },
      {
        id: "aqd202-07-card-8",
        front: "What did Khomeini say the atoms of the universe do?",
        back: "Humble themselves before the holder of the imam's universal divine vicegerency.",
        source: "AQD 202 · Lecture 7 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-7"],
      },
      {
        id: "aqd202-07-card-9",
        front: "What did al-Baqir say about the earth and the imam?",
        back: "Since Adam, Allah has never left the earth without an imam, His proof (hujjah) to His servants.",
        source: "AQD 202 · Lecture 7 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-7"],
      },
      {
        id: "aqd202-07-card-10",
        front: "Which Shiite writer admitted the imams are worshipped?",
        back: "Ali Shari'ati.",
        source: "AQD 202 · Lecture 7 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-7"],
      },
    ],
    quiz: [
      {
        id: "aqd202-07-q1",
        question: "How do Shiites deify the twelve imams, according to the course key?",
        options: [
          "By declaring them incarnations of God",
          "By making tawassul through their rank",
          "By calling them creators without beginning or end",
          "By giving them omniscience, omnipotence and absolute infallibility",
        ],
        correct: 3,
        explanation:
          "The review lecture names these three as the main divine attributes given to the imams.",
      },
      {
        id: "aqd202-07-q2",
        question: "In Shiite belief, the imam's infallibility covers which three things?",
        options: [
          "Thoughts, words and deeds",
          "Words, actions and love",
          "Lineage, knowledge and patience",
          "Birth, life and death",
        ],
        correct: 0,
        explanation:
          "Rizvi's Elements of Islamic Studies says the imam is infallible in thought, words and deeds.",
      },
      {
        id: "aqd202-07-q3",
        question: "In Shiism, what is the difference between an imam and a prophet?",
        options: [
          "Every imam is a prophet",
          "An imam can appoint a prophet",
          "The world can never be without an imam, but it can be without a prophet",
          "Only prophets are divinely appointed",
        ],
        correct: 2,
        explanation: "Tabataba'i says the imam is a continuous necessity, unlike the prophet.",
      },
      {
        id: "aqd202-07-q4",
        question:
          "According to Shiite belief, 'those who believe' in 'Your walis are Allah, His Messenger and those who believe' refers to:",
        options: [
          "'Ali and his descendants",
          "The Ahl al-Bayt in general",
          "Fatimah and her offspring",
          "The Shia and their sympathisers",
        ],
        correct: 0,
        explanation:
          "The Shi'ite Creed reader says the author explained 'those who believe' as Imam 'Ali and his descendants.",
      },
      {
        id: "aqd202-07-q5",
        question: "What does wilayah takwiniyyah claim for the imams?",
        options: [
          "Guardianship of orphans",
          "Control over creation: the imam's will brings things into existence",
          "The right to lead prayer",
          "Authority to issue fatwas",
        ],
        correct: 1,
        explanation: "It is 'creative' authority, which belongs to Allah alone.",
      },
      {
        id: "aqd202-07-q6",
        question:
          "Which Shiite writer described the imam as having become 'a superhuman entity to be praised, loved, worshipped'?",
        options: ["Al-Muzaffar", "Ibn Babawayh", "Ali Shari'ati", "Khomeini"],
        correct: 2,
        explanation: "In On the Sociology of Islam he admits the imams are worshipped.",
      },
    ],
    keyTakeaway:
      "Giving the imams Allah's attributes makes them intermediaries and objects of worship, the same error made with Jesus and with Sufi saints.",
    sourceTranscript: "AQD 202 · Lecture 7 (2026-2/AQD/transcript)",
  },
  {
    id: 8,
    lessonId: 8,
    title: "Usulis, Akhbaris and the Ismaili Split",
    slug: "lecture-8",
    url: "",
    summary:
      "After recapping the Twelvers' worship of the imams, the lecture introduces the Batiniyyah and their inner meanings, the Usuli and Akhbari schools among the Twelvers, how the Usuli idea of the imam's representative led to the Bab and the Baha'is, and the history of the Ismailis: the split after Ja'far as-Sadiq, the Fatimids, the Druze, the Nizaris and Musta'lians, the Assassins, and the groups that remain.",
    learningSections: [
      {
        title: "The Batiniyyah: outer and inner meanings",
        body: "Batin means inner. These sects say everything has an outer meaning for the ignorant masses and an inner one taught through special channels, their imams, and use this to cancel the outward obligations. Examples from The Devil's Deception: janabah means revealing secrets too early; ghusl means renewing the covenant; fasting means keeping the group's secrets; the Ka'bah is the Prophet ﷺ and its door is 'Ali. The Twelvers use the method too, reading 'Ali, Fatimah, al-Hasan and al-Husayn into ar-Rahman 55:19-22, but keep the basic prayers. The Aga Khanis have no masjid: they pray in a jamatkhana, prostrating before pictures of the Aga Khan.",
      },
      {
        title: "Usulis and Akhbaris",
        body: "Like the Hijazi (narration) and Iraqi (reasoning) schools in fiqh, the Twelvers have Akhbaris, their Ahl al-Hadith who only apply narrated reports, and Usulis, who allow new interpretation of the law. When the Safavid state needed new rulings, Usuli ideas grew. At the end of the 18th century Mulla Bihbahani led a coup with armed guards, drove the Akhbaris out of Karbala and Najaf and made takfir of them. Akhbaris remain in India, Bahrain, southern Iraq and parts of Iran. Usulis follow living authorities (marja' at-taqlid) as general representatives of the imam, pay them khums and zakah, and took titles such as Hujjat al-Islam and Ayatullah, forming a wealthy priestly class.",
      },
      {
        title: "From special representative to the Baha'is",
        body: "Once the scholars were the imam's general representatives, someone would claim to be the special one. Ahmad ibn Zayn (ad-Din al-Ahsa'i) claimed to be the Bab, the door to the hidden imam. Mirza 'Ali Muhammad ash-Shirazi then claimed to be the door and later the hidden imam himself, and was executed by firing squad. The Baha'is came from his followers.",
      },
      {
        title: "The Ismaili split after Ja'far as-Sadiq",
        body: "Ja'far as-Sadiq, teacher of Abu Hanifah and Malik, first designated his eldest son Isma'il, then shifted to Musa al-Kazim. One explanation: Isma'il died (760) before his father (765), so they invented bada', that Allah can change His mind. The other: Isma'il was an alcoholic. His followers said an infallible imam's drinking did not matter. One group made Isma'il the last imam in occultation (the Seveners, built on cycles of seven); the other continued through his son, worked secretly through da'is, and taught a Greek-style emanation theology.",
      },
      {
        title: "The Fatimids and their offshoots",
        body: "They took over North Africa from the Aghlabids under 'Ubaydullah al-Mahdi, then Egypt as the Fatimids, founding al-Azhar and the celebration of the Prophet's birthday. When the sixth Fatimid caliph, al-Hakim, died, a missionary claimed he would return: the Druze. When the eighth caliph, al-Mustansir, died, his son Nizar was deposed and jailed by his brother al-Musta'li, splitting the Ismailis into Nizaris and Musta'lians. Hasan as-Sabbah backed Nizar, took Alamut and sent out the Assassins, named by the Crusaders from hashshashin (hashish users). The Nizaris led to the Aga Khanis; the Musta'lians moved to Yemen and then Gujarat in India, becoming the Bohras.",
      },
      {
        title: "Groups that remain",
        body: "The Nusayris ('Alawites) of Syria, the Assads' sect, hold a trinity of 'Ali, Muhammad ﷺ and Salman al-Farisi. The Yazidis of northern Iraq are dualists called Satan worshippers. The five groups from the Ismaili branch: Aga Khanis, Bohras, Druze, Nusayris and Yazidis. The Bohras pray like Sunnis (the Fatimid rulers kept outward practice because Egypt was Sunni) but keep secret books. The Druze live as chameleons, following whatever community they live in, and may not read their books until 40 (women never).",
      },
    ],
    objectives: [
      "Explain the Batiniyyah: outer and inner meanings.",
      "Explain usulis and Akhbaris.",
      "Explain from special representative to the Baha'is.",
    ],
    coreTerms: ["Batiniyyah", "Usuli", "Akhbari", "Marja' at-taqlid", "Nizari / Musta'li"],
    misconception:
      "Looking like Sunnis in prayer does not mean a group shares Sunni belief. The Bohras and many Druze keep the outward practices while holding secret Batinite teachings.",
    comparison: {
      title: "Usulis and Akhbaris",
      columns: ["Point", "Usulis", "Akhbaris"],
      rows: [
        ["Method", "New interpretation of the law from principles", "Apply narrated reports only"],
        ["Comparable to", "The Iraqi school of reasoning", "Ahl al-Hadith"],
        ["Authority", "Living marja' at-taqlid, paid khums and zakah", "Limits the scholars' role"],
        [
          "Today",
          "Dominant since the late 18th century",
          "India, Bahrain, southern Iraq, parts of Iran",
        ],
      ],
    },
    workedCase: {
      title: "A Bohra praying in the back row",
      prompt:
        "A Bohra prays the five prayers in the same form as Sunnis but always behind the congregation. Does this mean his belief matches Sunni belief?",
      analysis:
        "The Bohras come from the Musta'lian branch, which ruled Sunni Egypt as the Fatimids and kept outward practices so the population would not revolt. Their inner teachings stay in secret books that most members cannot read. The outward form survived, but the Batinite belief system did too.",
      principle: "Judge a sect by its teachings, not only by its outward practice.",
    },
    keywords: ["batiniyyah", "outer", "inner", "meanings", "usulis", "akhbaris", "from", "special"],
    cards: [
      {
        id: "aqd202-08-card-1",
        front: "What does batin mean, and how do the Batiniyyah use it?",
        back: "Inner; they give texts hidden meanings taught by their imams to cancel the outward obligations.",
        source: "AQD 202 · Lecture 8 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-8"],
      },
      {
        id: "aqd202-08-card-2",
        front: "Give two Batinite reinterpretations from The Devil's Deception.",
        back: "Fasting = keeping the group's secrets; the Ka'bah = the Prophet ﷺ (and its door = 'Ali).",
        source: "AQD 202 · Lecture 8 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-8"],
      },
      {
        id: "aqd202-08-card-3",
        front: "Who are the Akhbaris comparable to among Sunnis?",
        back: "Ahl al-Hadith: they apply only the narrated reports.",
        source: "AQD 202 · Lecture 8 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-8"],
      },
      {
        id: "aqd202-08-card-4",
        front: "How did the Usulis come to dominate?",
        back: "At the end of the 18th century Mulla Bihbahani drove the Akhbaris out of Karbala and Najaf by force and made takfir of them.",
        source: "AQD 202 · Lecture 8 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-8"],
      },
      {
        id: "aqd202-08-card-5",
        front: "What titles did Usuli scholars take?",
        back: "Hujjat al-Islam ('proof of Islam'), then Ayatullah ('sign of Allah').",
        source: "AQD 202 · Lecture 8 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-8"],
      },
      {
        id: "aqd202-08-card-6",
        front: "Which sect came from followers of the man who claimed to be the Bab?",
        back: "The Baha'is.",
        source: "AQD 202 · Lecture 8 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-8"],
      },
      {
        id: "aqd202-08-card-7",
        front: "Give the two explanations for moving the imamate from Isma'il to Musa.",
        back: "Isma'il died before his father; or Isma'il was an alcoholic.",
        source: "AQD 202 · Lecture 8 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-8"],
      },
      {
        id: "aqd202-08-card-8",
        front: "What is bada'?",
        back: "The Shiite idea that Allah can change His mind, used to explain the change of imam.",
        source: "AQD 202 · Lecture 8 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-8"],
      },
      {
        id: "aqd202-08-card-9",
        front: "What split the Ismailis into Nizaris and Musta'lians?",
        back: "After al-Mustansir (8th Fatimid caliph) died, al-Musta'li deposed and jailed his brother Nizar.",
        source: "AQD 202 · Lecture 8 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-8"],
      },
      {
        id: "aqd202-08-card-10",
        front: "Name the five groups from the Ismaili branch listed in the lecture.",
        back: "Aga Khanis, Bohras, Druze, Nusayris and Yazidis.",
        source: "AQD 202 · Lecture 8 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-8"],
      },
    ],
    quiz: [
      {
        id: "aqd202-08-q1",
        question: "How did the struggle between the Usuli and Akhbari madhhabs end?",
        options: [
          "The Akhbaris died out a generation ago",
          "The Usulis died out",
          "It continues, splitting Shiites down the middle",
          "The Usulis dominated and forced the Akhbaris out of the main centres",
        ],
        correct: 3,
        explanation:
          "Mulla Bihbahani drove them out of Karbala and Najaf; Akhbaris survive in India, Bahrain and southern Iraq.",
      },
      {
        id: "aqd202-08-q2",
        question: "What happened during the Fatimid caliphate that split the Ismailis?",
        options: [
          "After the 8th caliph died, al-Musta'li deposed his brother Nizar",
          "Nizar declared his father God",
          "The 9th imam Nizar died without a successor",
          "Ismaili belief became Egypt's majority faith",
        ],
        correct: 0,
        explanation: "This produced the Nizari and Musta'lian branches.",
      },
      {
        id: "aqd202-08-q3",
        question: "What are the Nizaris also known as today?",
        options: ["Musta'lians", "Aga Khanis", "Shaykhis", "Bohras"],
        correct: 1,
        explanation: "The Aga Khan heads the Nizari branch; the Bohras are Musta'lians.",
      },
      {
        id: "aqd202-08-q4",
        question: "What is the significance of Muhammad ibn al-Hasan in some Shiite sects?",
        options: [
          "He is considered the long-awaited Mahdi",
          "'Ali prophesied his coming",
          "He founded the Shia sect",
          "His father founded the Shia sect",
        ],
        correct: 0,
        explanation: "He is the hidden twelfth imam of the Twelvers.",
      },
      {
        id: "aqd202-08-q5",
        question: "According to Ibn al-Jawzi, what did the Batiniyyah say fasting means?",
        options: [
          "Remembering al-Husayn",
          "Obedience to the imam",
          "Abstaining from revealing the group's secrets",
          "Abstaining from food only",
        ],
        correct: 2,
        explanation: "They gave every obligation an inner meaning to cancel the outer one.",
      },
      {
        id: "aqd202-08-q6",
        question: "Which group came from followers of Mirza 'Ali Muhammad ash-Shirazi?",
        options: ["The Baha'is", "The Nusayris", "The Bohras", "The Druze"],
        correct: 0,
        explanation: "He claimed to be the Bab, then the hidden imam, and was executed.",
      },
    ],
    keyTakeaway:
      "Batinite interpretation empties the outward law of meaning; the Ismaili branches that use it are, for the most part, outside Islam.",
    sourceTranscript: "AQD 202 · Lecture 8 (2026-2/AQD/transcript)",
  },
  {
    id: 9,
    lessonId: 9,
    title: "The Ismailis and Their Offshoots",
    slug: "lecture-9",
    url: "",
    summary:
      "This lecture completes the Ismailis: the Nizari and Musta'lian branches and their remnants (Aga Khanis; Dawudi and Sulaymani Bohras), the Druze, the Assassins of Alamut, the Ismaili belief system of cycles and imams above the prophets, the Brethren of Purity, the Qaramitah's attack on the Ka'bah, and the Aga Khanis' deification of their leader.",
    learningSections: [
      {
        title: "Two branches and their remnants",
        body: "Nizar, the eldest son of al-Mustansir, was deposed by his younger brother al-Musta'li and died in prison; Ismailis in the east kept supporting him. From the Nizaris come the Aga Khanis. From the Musta'lians come the Bohras, based first in Yemen and then India, in two groups: the Sulaymani Bohras (those who stayed in Yemen; their leader is now in Bombay) and the Dawudi Bohras of Gujarat, named after a da'i called Dawud. Ismailis are initiated through secret grades, like the Masons, so for the most part they are outside Islam.",
      },
      {
        title: "The Druze",
        body: "When the sixth Fatimid caliph al-Hakim died, a missionary (ad-Darazi) claimed he had not died; the sect was first called the Hakimiyyah, then Druze after ad-Darazi. They are strong in Lebanon. Only the learned attend their Thursday-night meetings in the khalwah; the masses (juhhal) follow whatever community they live in until initiated, and women are never initiated. They believe in reincarnation: good people are reborn as infants, the wicked as dogs. They say al-Hakim is God incarnate, 'our Lord', in occultation. They do not call themselves Muslims.",
      },
      {
        title: "The Assassins",
        body: "Hasan ibn as-Sabbah, a da'i who backed Nizar, took the mountain fortress of Alamut northwest of Qazvin near the Caspian and attacked the Abbasid state for about 200 years. When Malik Shah's envoy demanded submission, he ordered one young man to stab himself and another to leap from the walls, then said he had 20,000 as obedient; Malik Shah left them alone. The Crusaders named them from hashshashin, because they smoked hashish before missions; recruits were shown a 'paradise' garden. Hulagu's Mongols ended them at Alamut.",
      },
      {
        title: "The Ismaili belief system",
        body: "The universe runs in cycles. Each has seven speakers (natiq), messengers with scriptures, each followed by seven silent ones without scriptures. Muhammad ﷺ was the last speaker, followed by seven imams who interpret Allah's will. The imams are above the prophets, because the prophets got knowledge through Jibril and the imams directly from Allah. Ismaili intellectuals, the Brethren of Purity (Ikhwan as-Safa), wrote The Epistles of the Brethren of Purity, aiming at a universal religion. The Qur'an has an outer and inner meaning; the secret knowledge comes only through the imam and his da'is. They hardly use the Qur'an and pray in the jamatkhana or the da'i's home.",
      },
      {
        title: "The Qaramitah",
        body: "Because the imams after Isma'il were hidden and unknown, many groups could claim descent. Hamdan Qarmat founded the Qaramitah in Bahrain and al-Ahsa. Where the Assassins targeted individuals, they raided towns. Under Abu Tahir they attacked Makkah, tore off the Ka'bah's door, took the relics, massacred pilgrims and threw them into Zamzam, and carried the Black Stone to al-Ahsa for about 23 years until the Fatimid caliph al-Mansur ordered it returned. Their remnants were absorbed by the Aga Khanis.",
      },
      {
        title: "The Aga Khanis",
        body: "Akbarally Meherally, a leader among them, wrote History of Ismailism and Understanding Ismailism. Mihir Bose's biography The Aga Khans, which they had pulled from the market, quotes an Aga Khan asked how he let followers call him God: if Indians take a cow as God, 'am I not better than a cow?' They pray before his picture, pay him at births, marriages, deaths and for every step he takes into a home, and some sell 'keys to Paradise'. Anyone doing that cannot be considered a Muslim. You may not eat Druze meat or marry their women: they are not People of the Book.",
      },
    ],
    objectives: [
      "Explain two branches and their remnants.",
      "Explain the Druze.",
      "Explain the Assassins.",
    ],
    coreTerms: ["Nizari", "Musta'li", "Druze", "Assassins (Hashshashin)", "Qaramitah"],
    misconception:
      "'Ismaili' and 'Aga Khani' are not always the same thing. All Aga Khanis are Ismailis, but in India 'Ismaili' usually means the Bohras.",
    comparison: {
      title: "Branches of the Fatimid Ismailis",
      columns: ["Split from", "Branch", "Remnant today"],
      rows: [
        ["Al-Hakim (6th caliph)", "Druze (Hakimiyyah)", "Lebanon, Syria, Israel"],
        ["Al-Mustansir (8th): Nizar", "Nizaris, with the Assassins and Qaramitah", "Aga Khanis"],
        ["Al-Mustansir (8th): al-Musta'li", "Musta'lians", "Dawudi and Sulaymani Bohras"],
      ],
    },
    workedCase: {
      title: "Is the Druze neighbour a Muslim?",
      prompt:
        "A Druze neighbour prays like the Sunnis around him and says he is Muslim. How does the lecture explain this?",
      analysis:
        "The Druze masses (juhhal) follow whatever community they live in until they are initiated, and many never read the sect's books. Their doctrine deifies al-Hakim and teaches reincarnation, and the sect does not regard itself as Muslim. A person who actually lives as a Sunni and does not hold these beliefs is a different matter, like the student in the lecture who did not know what the books contained.",
      principle:
        "Separate the sect's doctrine from what an individual actually believes, and judge the doctrine by its texts.",
    },
    keywords: [
      "branches",
      "their",
      "remnants",
      "druze",
      "assassins",
      "ismaili",
      "belief",
      "system",
    ],
    cards: [
      {
        id: "aqd202-09-card-1",
        front: "Which two Bohra groups come from the Musta'lians?",
        back: "The Dawudi Bohras (Gujarat) and the Sulaymani Bohras (from Yemen, now led from Bombay).",
        source: "AQD 202 · Lecture 9 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-9"],
      },
      {
        id: "aqd202-09-card-2",
        front: "Where does the name Druze come from?",
        back: "From ad-Darazi, the missionary who claimed al-Hakim did not die; they were first called the Hakimiyyah.",
        source: "AQD 202 · Lecture 9 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-9"],
      },
      {
        id: "aqd202-09-card-3",
        front: "What do the Druze believe about reincarnation?",
        back: "Good people are reborn as human infants; the wicked return as dogs.",
        source: "AQD 202 · Lecture 9 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-9"],
      },
      {
        id: "aqd202-09-card-4",
        front: "Which fortress did Hasan ibn as-Sabbah take?",
        back: "Alamut, northwest of Qazvin, near the Caspian Sea.",
        source: "AQD 202 · Lecture 9 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-9"],
      },
      {
        id: "aqd202-09-card-5",
        front: "Where does the name 'Assassins' come from?",
        back: "The Crusaders' rendering of hashshashin, hashish users.",
        source: "AQD 202 · Lecture 9 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-9"],
      },
      {
        id: "aqd202-09-card-6",
        front: "What are natiq and silent messengers in Ismaili belief?",
        back: "Natiq are seven speaking messengers with scriptures in each cycle; each is followed by seven silent ones without scriptures.",
        source: "AQD 202 · Lecture 9 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-9"],
      },
      {
        id: "aqd202-09-card-7",
        front: "Why do Ismailis place the imams above the prophets?",
        back: "Prophets received knowledge through Jibril, but the imams receive it directly from Allah.",
        source: "AQD 202 · Lecture 9 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-9"],
      },
      {
        id: "aqd202-09-card-8",
        front: "Who were the Brethren of Purity?",
        back: "Ismaili intellectuals (Ikhwan as-Safa) who wrote the Epistles, aiming at a universal religion.",
        source: "AQD 202 · Lecture 9 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-9"],
      },
      {
        id: "aqd202-09-card-9",
        front: "What did the Qaramitah under Abu Tahir do to the Ka'bah?",
        back: "Tore off its door, took the relics, killed pilgrims and threw them into Zamzam, and took the Black Stone to al-Ahsa for about 23 years.",
        source: "AQD 202 · Lecture 9 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-9"],
      },
      {
        id: "aqd202-09-card-10",
        front: "What did the Aga Khan reply when asked how he allowed followers to call him God?",
        back: "If Indians take a cow as God, 'am I not better than a cow?' (quoted by Mihir Bose).",
        source: "AQD 202 · Lecture 9 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-9"],
      },
    ],
    quiz: [
      {
        id: "aqd202-09-q1",
        question: "What is the origin of the name 'Assassins'?",
        options: [
          "The Crusaders' rendering of hashshashin, hashish users",
          "A name for a Kharijite branch",
          "A title the Ismailis chose to frighten people",
          "A name given by the Prophet ﷺ",
        ],
        correct: 0,
        explanation: "They smoked hashish before being sent out.",
      },
      {
        id: "aqd202-09-q2",
        question: "What is the relationship between the Aga Khanis and Fatimid Ismailism?",
        options: [
          "The Aga Khanis are today's Musta'lians",
          "An Aga Khan deposed the caliph Nizar",
          "The Aga Khanis descend from the Nizari branch",
          "Fatimid belief came from the Aga Khans",
        ],
        correct: 2,
        explanation:
          "The Nizaris produced the Assassins, the Qaramitah and, later, the Aga Khanis.",
      },
      {
        id: "aqd202-09-q3",
        question: "What did the coming together of Ismaili intellectuals first lead to?",
        options: [
          "A secret society called the Brethren of Purity",
          "The fall of the Umayyads",
          "The collapse of the Ismaili sect",
          "The rebirth of the Twelvers",
        ],
        correct: 0,
        explanation: "They wrote The Epistles of the Brethren of Purity.",
      },
      {
        id: "aqd202-09-q4",
        question: "In Druze belief, who is al-Hakim?",
        options: [
          "A rebel the Druze reject",
          "The first Ismaili imam",
          "God incarnate, in occultation, who will reappear",
          "The last prophet",
        ],
        correct: 2,
        explanation: "They call him 'our Lord'.",
      },
      {
        id: "aqd202-09-q5",
        question: "Where did the Qaramitah keep the Black Stone, and for how long?",
        options: [
          "In al-Ahsa, for about 23 years",
          "In Kufa, for 5 years",
          "In Alamut, for 40 years",
          "In Cairo, for 10 years",
        ],
        correct: 0,
        explanation: "The Fatimid caliph al-Mansur ordered it returned to Makkah.",
      },
      {
        id: "aqd202-09-q6",
        question: "Why do Ismailis say their imams are above the prophets?",
        options: [
          "The imams have scriptures",
          "The prophets chose the imams",
          "The imams came first in time",
          "The imams receive knowledge directly from Allah, the prophets through Jibril",
        ],
        correct: 3,
        explanation: "This is part of their cyclical theology of speakers and imams.",
      },
    ],
    keyTakeaway:
      "The Ismailis use Muslim names but their secret teachings, deified leaders and abandoned worship place most of them outside Islam.",
    sourceTranscript: "AQD 202 · Lecture 9 (2026-2/AQD/transcript)",
  },
  {
    id: 10,
    lessonId: 10,
    title: "Review: The Khawarij and the Shiites",
    slug: "lecture-10",
    url: "",
    summary:
      "A question-and-answer review of the first half of the course. It traces the roots of revolt to the time of 'Uthman, sets out the political and religious positions of the Khawarij and the Shiites against the Sunni middle path, defines the Murji'ah as the opposite extreme on sin, explains ta'ziyah and the name Rafidah, and names the three main divine attributes the Shia give the imams.",
    learningSections: [
      {
        title: "Roots of the split",
        body: "Revolt against the ruler began with the movement against 'Uthman, accused of nepotism and taking money, claims that were untrue. 'Umar's assassination by Abu Lu'lu'ah (whom the Shia honour and call al-Majusi) was an individual act, not a movement. 'Abdullah ibn Saba played a role in forming both the Khawarij and the Shia, though mostly the Shia. Justice is a pillar shared by the Shia and Khawarij, and the Mu'tazilah inherited it.",
      },
      {
        title: "Khawarij: political positions",
        body: "The origin was mainly political, cloaked in the religious slogan 'judgement belongs only to Allah'. On leadership: the Shia say it is only for 'Ali's family, Sunnis that it is from Quraysh, the Khawarij that anyone can lead. Their second position: revolt against a leader who sins is obligatory. Scholars call modern groups that justify violent revolt over a ruler's errors 'modern Khawarij'.",
      },
      {
        title: "Khawarij: takfir for sin",
        body: "Their central religious principle is takfir for sin: any sin, major or minor, makes a person an apostate. The main body allowed return to Islam; the Azariqah said there is no return and made Muslims' blood lawful. The Mu'tazilah said the major sinner is between Islam and kufr and in Hell forever. Sunnis: sin does not make a believer a disbeliever or keep him in Hell forever. The Murji'ah are the opposite extreme: no sin affects iman, as some Christians and common Muslims believe. Allah forgives what He wills (4:48), and even shirk is forgiven if one repents before death.",
      },
      {
        title: "The origin of Shiism and ta'ziyah",
        body: "Ibn Saba's role was ideological: deifying 'Ali. The political birth of the Shia was Karbala; before that, 'Ali's and al-Hasan's followers were just supporters, like Shi'at Mu'awiyah. Kufa is the birthplace of Shiism: the Kufans invited al-Husayn and then abandoned him. Ta'ziyah, originally condolence, became the passion play, the float of al-Husayn's tomb, and the march with blades and chains, a Christian-style penance. Many knowledgeable Shiites say it is the common people's practice, not their teaching.",
      },
      {
        title: "Rafidah and the central Shiite belief",
        body: "The Shia are called Rafidah because they rejected Zayd ibn 'Ali when he refused to curse Abu Bakr and 'Umar, and chose his brother instead. Their central religious belief is the imamate, expressed as wilayah. What makes it different from Sunni respect for 'Ali is deification: giving the imams Allah's attributes. The three main ones are absolute knowledge (anything, anywhere, any time; they know when and where they will die, against 31:34), absolute infallibility (no wrong in thought, word or deed) and omnipotence (power over the atoms of the universe, al-wilayah at-takwiniyyah). A further one is the right to be worshipped.",
      },
      {
        title: "Assignments and exam pointers",
        body: "Term assignment: compare and contrast the positions of the Khawarij, Sunnis and Shiites on political leadership and takfir. Class assignment: bring Qur'an and Sunnah evidence against the Shiite claims about the imams. Know the Shiite pillars of faith; there are five, with different versions, and you should be able to give at least one correctly.",
      },
    ],
    objectives: [
      "Explain roots of the split.",
      "Explain khawarij: political positions.",
      "Explain khawarij: takfir for sin.",
    ],
    coreTerms: ["Takfir for sin", "Murji'ah", "Ta'ziyah", "Rafidah", "Deification of the imam"],
    misconception:
      "A higher status than the prophets is an error in Shiite belief, but it is not one of the three attributes of deification. Those are absolute knowledge, absolute infallibility and omnipotence.",
    comparison: {
      title: "Three positions on leadership and sin",
      columns: ["Issue", "Khawarij", "Sunnis", "Shiites"],
      rows: [
        ["Who may lead", "Anyone", "From Quraysh", "Only from 'Ali's family"],
        [
          "Ruler who sins",
          "Revolt is obligatory",
          "Obey unless open kufr",
          "Only the infallible imam is legitimate",
        ],
        [
          "Sinning Muslim",
          "An apostate (takfir for sin)",
          "Still a believer; not in Hell forever",
          "Faith hinges on the imamate",
        ],
      ],
    },
    workedCase: {
      title: "The term assignment",
      prompt: "Compare the Khawarij, Sunnis and Shiites on political leadership and takfir.",
      analysis:
        "Leadership: the Khawarij say anyone may lead and must be removed if he sins; Sunnis say the leader is from Quraysh and is obeyed unless he shows open kufr; the Shia restrict it to 'Ali's descendants as divinely appointed, infallible imams. Takfir: the Khawarij declare any sinner an apostate; Sunnis hold that sin does not cancel faith; the Shia declare the Companions apostates for not giving the caliphate to 'Ali, and count non-Shiites as Muslims but not believers.",
      principle: "The Sunni position is the middle path between two extremes on both questions.",
    },
    keywords: [
      "roots",
      "split",
      "khawarij",
      "political",
      "positions",
      "takfir",
      "origin",
      "shiism",
    ],
    cards: [
      {
        id: "aqd202-10-card-1",
        front: "When did the process of revolt against the caliph really begin?",
        back: "In the time of 'Uthman, with the movement accusing him of injustice.",
        source: "AQD 202 · Lecture 10 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-10"],
      },
      {
        id: "aqd202-10-card-2",
        front: "Who killed 'Umar, and how do the Shia regard him?",
        back: "Abu Lu'lu'ah, a Persian; the Shia honour him and celebrate the day, while calling him al-Majusi.",
        source: "AQD 202 · Lecture 10 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-10"],
      },
      {
        id: "aqd202-10-card-3",
        front: "Which pillar do the Shia and the Khawarij share?",
        back: "Justice ('adl), later taken to an extreme by the Mu'tazilah.",
        source: "AQD 202 · Lecture 10 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-10"],
      },
      {
        id: "aqd202-10-card-4",
        front: "What is the central religious principle of the Khawarij?",
        back: "Takfir for sin: any sin, major or minor, makes a person an apostate.",
        source: "AQD 202 · Lecture 10 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-10"],
      },
      {
        id: "aqd202-10-card-5",
        front: "How does the Mu'tazili view of the major sinner differ from the Khawarij's?",
        back: "Mu'tazilah: between Islam and kufr in this life, in Hell forever; Khawarij: any sinner is an apostate.",
        source: "AQD 202 · Lecture 10 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-10"],
      },
      {
        id: "aqd202-10-card-6",
        front: "Who are the Murji'ah?",
        back: "The opposite extreme: no sin affects iman at all.",
        source: "AQD 202 · Lecture 10 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-10"],
      },
      {
        id: "aqd202-10-card-7",
        front: "What was the political birth of the Shia?",
        back: "The killing of al-Husayn at Karbala.",
        source: "AQD 202 · Lecture 10 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-10"],
      },
      {
        id: "aqd202-10-card-8",
        front: "What does ta'ziyah originally mean, and what is it for the Shia?",
        back: "Condolence; for the Shia, the passion play and procession commemorating al-Husayn, with self-flagellation.",
        source: "AQD 202 · Lecture 10 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-10"],
      },
      {
        id: "aqd202-10-card-9",
        front: "What are the three main divine attributes the Shia give the imams?",
        back: "Absolute knowledge, absolute infallibility and omnipotence.",
        source: "AQD 202 · Lecture 10 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-10"],
      },
      {
        id: "aqd202-10-card-10",
        front: "What is the term assignment question?",
        back: "Compare and contrast the Khawarij, Sunnis and Shiites on political leadership and takfir.",
        source: "AQD 202 · Lecture 10 (2026-2/AQD/transcript)",
        tags: ["aqd202", "lecture-10"],
      },
    ],
    quiz: [
      {
        id: "aqd202-10-q1",
        question:
          "Lies and false sincerity (taqiyyah) are regarded as a fundamental belief by which group?",
        options: ["The Kharijites", "The Sunnis", "The Shiites", "The Ibadis"],
        correct: 2,
        explanation: "They attribute to the imams that whoever has no taqiyyah is not one of them.",
      },
      {
        id: "aqd202-10-q2",
        question: "What are the Rafidah?",
        options: [
          "A Shiite sect known for rejecting Zayd",
          "A Shiite sect that supported Zayd",
          "A sect opposing the Aga Khanis",
          "A Kharijite sect that supported Zayd",
        ],
        correct: 0,
        explanation: "They rejected Zayd ibn 'Ali because he would not curse Abu Bakr and 'Umar.",
      },
      {
        id: "aqd202-10-q3",
        question: "What is anyone who openly rebels against a rightful Muslim leader called?",
        options: ["Usuli", "Assassin", "Khariji", "Revolter"],
        correct: 2,
        explanation: "The Devil's Deception footnote defines Khawarij this way.",
      },
      {
        id: "aqd202-10-q4",
        question: "What did the arbitration between the two opposing parties mark?",
        options: [
          "The formation of the Kharijite sect",
          "The start of the Umayyad state",
          "The end of the Shia in Syria",
          "The collapse of the Kharijites",
        ],
        correct: 0,
        explanation: "Those who rejected the arbitration camped at Harura.",
      },
      {
        id: "aqd202-10-q5",
        question: "Which of these is a chief cause of the Khawarij's deviation?",
        options: [
          "They followed weak hadiths",
          "They were too lenient with sinners",
          "They had no weapons",
          "They distanced themselves from the Companions, claiming better knowledge of the Qur'an",
        ],
        correct: 3,
        explanation:
          "Ibn al-Jawzi: their belief that they knew better than 'Ali became the basis of their sickness.",
      },
      {
        id: "aqd202-10-q6",
        question:
          "Which three attributes are the main elements of the Shiite deification of the imams?",
        options: [
          "Mushaf Fatimah, the Jafr and the Jami'ah",
          "Higher status than prophets, light and birth",
          "Taqiyyah, mut'ah and raj'ah",
          "Absolute knowledge, absolute infallibility and omnipotence",
        ],
        correct: 3,
        explanation:
          "The lecturer says a higher status than the prophets is an error but not deification.",
      },
    ],
    keyTakeaway:
      "Know each sect's political position on leadership and its central religious principle: takfir for sin for the Khawarij, deification of the imam for the Shia.",
    sourceTranscript: "AQD 202 · Lecture 10 (2026-2/AQD/transcript)",
  },
];

export const glossary: GlossaryEntry[] = [
  {
    term: "Heresiology",
    arabic: "",
    definition:
      "The study of the sects that broke away from Islam or changed it so much that the main body no longer accepts them.",
    relatedLessons: [1],
  },
  {
    term: "Talbis Iblis",
    arabic: "",
    definition:
      "The Devil's Deception, Ibn al-Jawzi's book exposing the devil's tactics, the course's base text.",
    relatedLessons: [1, 2, 8],
  },
  {
    term: "Sunnah",
    arabic: "",
    definition:
      "Literally a path; the Prophet's way as the Companions understood and practised it.",
    relatedLessons: [1],
  },
  {
    term: "Jama'ah",
    arabic: "",
    definition:
      "The main body of Muslims on the Prophet's way; the devil accompanies the one who is alone.",
    relatedLessons: [1],
  },
  {
    term: "Bid'ah",
    arabic: "",
    definition:
      "Something invented in the religion that did not exist before; it implies the perfected religion was incomplete.",
    relatedLessons: [1],
  },
  {
    term: "Khawarij",
    arabic: "",
    definition:
      "'Those who go out': the first sect to break away, rejecting the arbitration between 'Ali and Mu'awiyah.",
    relatedLessons: [2, 3, 10],
  },
  {
    term: "Thul-Khuwaisarah",
    arabic: "",
    definition:
      "The man who told the Prophet ﷺ to fear Allah over the division of gold; considered the first Khariji.",
    relatedLessons: [2],
  },
  {
    term: "Tahkim",
    arabic: "",
    definition:
      "The arbitration between 'Ali and Mu'awiyah after Siffin, with Abu Musa and 'Amr ibn al-'As as arbitrators.",
    relatedLessons: [2, 10],
  },
  {
    term: "Haruriyyah",
    arabic: "",
    definition: "Early name of the Khawarij, from Harura near Kufa, where they first camped.",
    relatedLessons: [2],
  },
  {
    term: "Ash-Shurat",
    arabic: "",
    definition:
      "'The vendors': what the Khawarij called themselves, as those who sold their souls for Allah.",
    relatedLessons: [3],
  },
  {
    term: "Azariqah",
    arabic: "",
    definition:
      "The extreme Kharijite sect of Nafi' ibn al-Azraq, who made the killing of other Muslims and their families lawful.",
    relatedLessons: [3],
  },
  {
    term: "Isti'rad",
    arabic: "",
    definition:
      "Political or religious murder of non-Kharijite Muslims and their families as apostates.",
    relatedLessons: [3],
  },
  {
    term: "Ibadiyyah",
    arabic: "",
    definition: "The moderate surviving Kharijite branch, mainly in Oman and Zanzibar.",
    relatedLessons: [3],
  },
  {
    term: "Takfir",
    arabic: "",
    definition: "Declaring a Muslim a disbeliever; for the Khawarij, any sin was enough.",
    relatedLessons: [3, 10],
  },
  {
    term: "Shi'ah",
    arabic: "",
    definition:
      "From sha'a, to spread: a faction; first used for supporters of both 'Ali and Mu'awiyah.",
    relatedLessons: [4],
  },
  {
    term: "Ghulat",
    arabic: "",
    definition: "Extremists: the Shiite sects that the Shia themselves regard as extreme.",
    relatedLessons: [4, 5],
  },
  {
    term: "Ta'ziyah",
    arabic: "",
    definition:
      "Condolence; for the Shia, the 10 Muharram procession and passion play for al-Husayn.",
    relatedLessons: [4, 10],
  },
  {
    term: "Turbah",
    arabic: "",
    definition: "A clay tablet from Karbala on which the Shia prostrate.",
    relatedLessons: [4, 6],
  },
  {
    term: "Rafidah",
    arabic: "",
    definition:
      "'Rejectors': the Shia who rejected Zayd ibn 'Ali for refusing to curse Abu Bakr and 'Umar.",
    relatedLessons: [5, 10],
  },
  {
    term: "Zaydiyyah",
    arabic: "",
    definition: "The followers of Zayd ibn 'Ali, mainly in Yemen; close to Sunnis and Hanafi fiqh.",
    relatedLessons: [5],
  },
  {
    term: "Fadak",
    arabic: "",
    definition:
      "An oasis the Prophet ﷺ received as fay'; Abu Bakr ruled that prophets leave charity, not inheritance.",
    relatedLessons: [5],
  },
  {
    term: "Wilayat al-faqih",
    arabic: "",
    definition: "Khomeini's 'rule of the jurist', standing in for the hidden imam.",
    relatedLessons: [5, 8],
  },
  {
    term: "Imamah",
    arabic: "",
    definition:
      "The Shiite doctrine of divinely appointed, infallible imams; the core difference with Sunnis.",
    relatedLessons: [4, 6, 7, 10],
  },
  {
    term: "Wilayah",
    arabic: "",
    definition: "Loyalty to the imams, made a pillar of Islam in al-Kafi.",
    relatedLessons: [6, 10],
  },
  {
    term: "Al-Kafi",
    arabic: "",
    definition: "Al-Kulayni's hadith collection, the most authoritative book of the Twelvers.",
    relatedLessons: [6, 7],
  },
  {
    term: "Mushaf Fatimah",
    arabic: "",
    definition: "A book the Shia say is three times the Qur'an, with not one letter of it.",
    relatedLessons: [5, 6],
  },
  {
    term: "'Ismah",
    arabic: "",
    definition: "Infallibility; the Shia claim the imams are sinless in thought, word and deed.",
    relatedLessons: [7, 10],
  },
  {
    term: "Wilayah takwiniyyah",
    arabic: "",
    definition: "'Creative' authority: the claim that the imam controls the universe.",
    relatedLessons: [7, 10],
  },
  {
    term: "Taqiyyah",
    arabic: "",
    definition: "Concealing one's belief; a fundamental belief among the Shia.",
    relatedLessons: [4, 10],
  },
  {
    term: "Batiniyyah",
    arabic: "",
    definition: "Sects that give texts hidden inner meanings to cancel the outward law.",
    relatedLessons: [8, 9],
  },
  {
    term: "Usuli / Akhbari",
    arabic: "",
    definition:
      "The two Twelver schools: Usulis reason to new rulings; Akhbaris apply narrated reports only.",
    relatedLessons: [8],
  },
  {
    term: "Nizari / Musta'li",
    arabic: "",
    definition:
      "The two Ismaili branches after al-Mustansir: Nizaris (later Aga Khanis) and Musta'lians (Bohras).",
    relatedLessons: [8, 9],
  },
  {
    term: "Druze",
    arabic: "",
    definition: "Followers of the claim that the Fatimid caliph al-Hakim was God incarnate.",
    relatedLessons: [8, 9],
  },
  {
    term: "Hashshashin",
    arabic: "",
    definition: "The Assassins of Alamut; the Crusaders' name from hashish users.",
    relatedLessons: [8, 9],
  },
  {
    term: "Qaramitah",
    arabic: "",
    definition: "An Ismaili offshoot that raided Makkah and took the Black Stone to al-Ahsa.",
    relatedLessons: [9],
  },
];
