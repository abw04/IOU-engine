// Generated from the HAD 102 learning guide (2026-2/HAD/learning-guides/had102-guide.json).
// Regenerate with: pnpm run content:had102

import type { GlossaryEntry, Lesson } from "../types";

export const courseMetadata = {
  id: "had102",
  title: "Hadeeth 102",
  subtitle: "15 modules · The Best of Islam",
  description:
    "A module-grounded revision path through Hadeeth 102: the hadiths in which the Prophet ﷺ named the best character, earnings, charity, days, deeds and worship.",
  totalLessons: 15,
  sourceUrl: "",
  arcs: [
    {
      label: "Character and wealth",
      range: "01–06",
      description:
        "Long life, earning, spending, charity, dyes and colours, companions and neighbours",
    },
    {
      label: "Days, debts and faith",
      range: "07–10",
      description: "Jumu'ah and the best days, repaying debts, faith in Allah, prayer and wudu",
    },
    {
      label: "Deeds and devotion",
      range: "11–15",
      description: "Consistent small deeds, the awliya', Islamic morality, and fasting with taqwa",
    },
  ],
} as const;

export const lessons: Lesson[] = [
  {
    id: 1,
    lessonId: 1,
    title: "Long Life with Good Deeds, and the Best Earnings",
    slug: "module-1",
    url: "",
    summary:
      "The course opens by introducing The Best in Islam, an authenticated collection of hadiths in which the Prophet ﷺ named something as best. Module 1 studies the hadiths on long life with good character and deeds, the four ways to build good character, and the best earnings: a blessed sale and the work of one's own hands.",
    learningSections: [
      {
        title: "The Best in Islam",
        body: "The series comments on Dr. Bilal Philips' compilation of hadiths in which the Prophet ﷺ described something as the best or better. Every hadith is authenticated, so it is offered as an alternative to Fada'il al-A'mal, which contains many weak and fabricated narrations.",
      },
      {
        title: "Long life and good character",
        body: "Abu Hurayrah narrated: the best of you are those who live longest and are best in character (Ahmad). Jabir's narration says best in deeds (Ahmad, al-Hakim). Abu Bakrah adds that the worst is the one whose life is long and deeds evil. Long life is a two-edged sword: a blessing with good deeds, a greater punishment with evil.",
      },
      {
        title: "Mercy, suffering and euthanasia",
        body: "Allah's mercy appears even in Hell: a disbeliever's shorter life limits his sins. Islam opposes euthanasia because every moment is time to do good. A suffering believer may only ask Allah to keep him alive if life is better and take him if death is better, and patience turns pain into expiation.",
      },
      {
        title: "Four ways to build character",
        body: "Build taqwa through meaningful dhikr and Prophetic du'as (not chanting the bare name 'Allah'); keep righteous company; study the Qur'an and the Seerah for lessons (Fiqh as-Seerah); and act out a trait such as patience for Allah's sake until He grants its reality. There are no short cuts in worship.",
      },
      {
        title: "The best earnings",
        body: "Abu Burdah ibn Niyar narrated that the best earnings are a blessed sale and the work of a man's own hands. A blessed sale is free of deception ('whoever cheats is not of us') and deals only in halal goods: no alcohol, pork, dead animals, dogs or idols. Manual labour is honoured; Prophet Dawud ate from his own work though he was a king.",
      },
    ],
    objectives: [
      "Explain the Best in Islam.",
      "Explain long life and good character.",
      "Explain mercy, suffering and euthanasia.",
    ],
    coreTerms: ["Taqwa", "Dhikr", "Fiqh as-Seerah", "Blessed sale", "Euthanasia"],
    misconception:
      "Long life is not good in itself, and good character is not a matter of feelings alone: the hadith links the best life to good deeds, and those deeds must be defined by Allah and done according to the Sunnah.",
    comparison: {
      title: "Two conditions of a blessed sale",
      columns: ["Condition", "What it rules out", "Example from the lecture"],
      rows: [
        [
          "Free from deception",
          "Hiding defects or faking quality",
          "Unmilked sheep, wet grain under dry, repainted cracks",
        ],
        [
          "Halal goods",
          "Selling what Allah forbade",
          "Alcohol, pork, dogs, dead animals, idols in a Chennai shop",
        ],
      ],
    },
    workedCase: {
      title: "A restaurant that wants to sell alcohol",
      prompt:
        "A Muslim restaurant owner says non-Muslims will not come unless he serves alcohol. How does the hadith on the best earnings apply?",
      analysis:
        "The Prophet ﷺ forbade selling alcohol, so the sale cannot be blessed whatever the business reason. The lecturer advises building a reputation through quality, and if the business still fails, selling it and finding other halal work.",
      principle:
        "Earnings are blessed only when the means are honest and halal; business pressure does not make the haram permissible.",
    },
    keywords: ["best", "islam", "long", "life", "good", "character", "mercy", "suffering"],
    cards: [
      {
        id: "had102-01-card-1",
        front: "What is 'The Best in Islam'?",
        back: "Dr. Bilal Philips' authenticated compilation of hadiths in which the Prophet ﷺ described something as the best or better.",
        source: "HAD 102 · Module 1 (2026-2/HAD)",
        tags: ["had102", "module-1"],
      },
      {
        id: "had102-01-card-2",
        front: "Why is it offered instead of Fada'il al-A'mal?",
        back: "Fada'il al-A'mal contains many weak and fabricated narrations; every hadith in The Best in Islam is authenticated.",
        source: "HAD 102 · Module 1 (2026-2/HAD)",
        tags: ["had102", "module-1"],
      },
      {
        id: "had102-01-card-3",
        front:
          "Who narrated 'the best of you are those who live longest and are best in character'?",
        back: "Abu Hurayrah (collected by Ahmad).",
        source: "HAD 102 · Module 1 (2026-2/HAD)",
        tags: ["had102", "module-1"],
      },
      {
        id: "had102-01-card-4",
        front: "Which narration says 'best in deeds' instead of 'best in character'?",
        back: "Jabir ibn 'Abdillah's narration (Ahmad and al-Hakim).",
        source: "HAD 102 · Module 1 (2026-2/HAD)",
        tags: ["had102", "module-1"],
      },
      {
        id: "had102-01-card-5",
        front: "Who is the worst of people according to Abu Bakrah's narration?",
        back: "The one whose life is long and whose deeds are evil.",
        source: "HAD 102 · Module 1 (2026-2/HAD)",
        tags: ["had102", "module-1"],
      },
      {
        id: "had102-01-card-6",
        front: "What is the most a suffering believer may ask regarding death?",
        back: "O Allah, keep me alive if life is better for me, and take me if death is better for me.",
        source: "HAD 102 · Module 1 (2026-2/HAD)",
        tags: ["had102", "module-1"],
      },
      {
        id: "had102-01-card-7",
        front: "Name the four ways to develop good character.",
        back: "Taqwa through meaningful dhikr and du'a; righteous company; the Qur'an and Fiqh as-Seerah; acting out a trait for Allah's sake until it becomes real.",
        source: "HAD 102 · Module 1 (2026-2/HAD)",
        tags: ["had102", "module-1"],
      },
      {
        id: "had102-01-card-8",
        front: "What are the two conditions of a blessed sale?",
        back: "Free from deception, and involving only halal goods.",
        source: "HAD 102 · Module 1 (2026-2/HAD)",
        tags: ["had102", "module-1"],
      },
      {
        id: "had102-01-card-9",
        front: "What did the Prophet ﷺ say to the man hiding wet grain?",
        back: "Whoever cheats is not of us.",
        source: "HAD 102 · Module 1 (2026-2/HAD)",
        tags: ["had102", "module-1"],
      },
      {
        id: "had102-01-card-10",
        front: "Which Prophet ate from his own labour though he was a king?",
        back: "Dawud (David), peace be upon him.",
        source: "HAD 102 · Module 1 (2026-2/HAD)",
        tags: ["had102", "module-1"],
      },
    ],
    quiz: [
      {
        id: "had102-01-q1",
        question:
          "According to Module 1, why is The Best in Islam preferred over Fada'il al-A'mal?",
        options: [
          "It is shorter",
          "It covers only fiqh",
          "Every hadith in it is authenticated",
          "It was written in English",
        ],
        correct: 2,
        explanation:
          "Fada'il al-A'mal contains many weak and fabricated narrations, while every hadith in The Best in Islam is authenticated.",
      },
      {
        id: "had102-01-q2",
        question:
          "Which narration describes the best people as those who live longest and are best in deeds?",
        options: ["Jabir ibn 'Abdillah", "Thawban", "Abu Burdah ibn Niyar", "Abu Bakrah"],
        correct: 0,
        explanation:
          "Jabir's narration (Ahmad, al-Hakim) uses 'best in deeds', showing that good character means good deeds.",
      },
      {
        id: "had102-01-q3",
        question: "How does the lecturer show Allah's mercy even in punishing disbelievers?",
        options: [
          "He accepts their good deeds equally",
          "He limits their lifespan so their sins and punishment are less",
          "He delays judgment indefinitely",
          "He removes Hell for most people",
        ],
        correct: 1,
        explanation:
          "Had they lived longer, they would have piled up more sins and a greater punishment.",
      },
      {
        id: "had102-01-q4",
        question: "Which is NOT one of the four means to develop good character in Module 1?",
        options: [
          "Acting patient for Allah's sake until patience comes",
          "Righteous company",
          "Studying the Seerah for lessons",
          "Repeating a divine name thousands of times",
        ],
        correct: 3,
        explanation:
          "The lecturer rejects invented short cuts such as repeating 'Ya Saboor' thousands of times.",
      },
      {
        id: "had102-01-q5",
        question: "What are the two conditions of a blessed sale?",
        options: [
          "Sold in a masjid and in cash",
          "Sold to Muslims and at a fixed price",
          "Profit above cost and written contract",
          "Free from deception and dealing in halal goods",
        ],
        correct: 3,
        explanation: "A blessed sale must be free of cheating and involve only halal goods.",
      },
      {
        id: "had102-01-q6",
        question: "Islam spread in which country through honest traders, according to the lecture?",
        options: ["Egypt", "Spain", "Indonesia", "Persia"],
        correct: 2,
        explanation: "Traders who dealt fairly without deception amazed the people of Indonesia.",
      },
    ],
    keyTakeaway:
      "A long life is a blessing only when it is filled with good deeds, and earnings are blessed only when they are honest and halal.",
    sourceTranscript: "HAD 102 · Module 1 (2026-2/HAD)",
  },
  {
    id: 2,
    lessonId: 2,
    title: "Labour over Begging, the Best Spending, and Good Character",
    slug: "module-2",
    url: "",
    summary:
      "Module 2 condemns begging and praises honest labour, then studies the best dinar: spent on family, on one's horse in Allah's path, and on companions in Allah's path. It stresses reading hadith in context, the true meaning of fi sabilillah, preparedness and sport, and opens the theme that the best believers are those with the best character.",
    learningSections: [
      {
        title: "Firewood rather than begging",
        body: "Abu Hurayrah narrated that cutting and selling firewood is better than begging (al-Bukhari, Muslim, Malik). Begging without just cause is haram, and the beggar comes on Judgment Day with no flesh on his face. Leaving a job for welfare in order to go out on da'wah tours is not acceptable.",
      },
      {
        title: "The means determine the ends",
        body: "An obligation is never fulfilled through haram means. A haram means makes the end haram for the person, with the exception of life-and-death necessity such as eating pork to survive. Abu Bakr even returned his caliph's stipend from his trading profits.",
      },
      {
        title: "The best dinar",
        body: "Thawban narrated (Muslim): the best dinar is spent on one's family, then on one's horse in Allah's path, then on one's companions in Allah's path. Family comes first, wealth must circulate rather than be hoarded, and spending must stay within one's means rather than relying on debt.",
      },
      {
        title: "Hadith must be read in context",
        body: "Abu Bakr gave all his wealth and 'Umar half, yet Sa'd ibn Abi Waqqas was allowed to bequeath only a third: 'and a third is a lot; better to leave heirs rich than begging.' Taking one hadith alone can ruin families, so all related narrations must be gathered.",
      },
      {
        title: "Fi sabilillah and preparedness",
        body: "For 1,400 years fi sabilillah meant jihad, not tours of three or forty days. Muslims had no standing army, so all adult men prepared (8:60; strength is throwing). Encouraged sport is archery, horse training and play with one's wife; the Prophet ﷺ wrestled and raced.",
      },
      {
        title: "The best in character",
        body: "'The best believers are those with the best character' (Ibn 'Umar; Ibn Majah) and 'the best of you are the best in character' (Ibn 'Amr; al-Bukhari, Muslim). The pillars have character goals: the shahadah builds openness, salah builds good speech and controlled limbs.",
      },
    ],
    objectives: [
      "Explain firewood rather than begging.",
      "Explain the means determine the ends.",
      "Explain the best dinar.",
    ],
    coreTerms: ["Fi sabilillah", "Hoarding", "Means and ends", "Khuluq", "Context"],
    misconception:
      "Fi sabilillah does not originally mean preaching tours, and Abu Bakr's gift of all his wealth is not a general rule for everyone: both must be read with the full body of narrations.",
    comparison: {
      title: "Giving away wealth in context",
      columns: ["Companion", "Amount", "Lesson"],
      rows: [
        ["Abu Bakr", "All his wealth", "Accepted in a time of great need"],
        ["'Umar", "Half his wealth", "Also accepted in that time"],
        [
          "Sa'd ibn Abi Waqqas",
          "Only a third allowed",
          "After the conquest, heirs must not be left begging",
        ],
      ],
    },
    workedCase: {
      title: "A brother leaves his family to go out for forty days",
      prompt:
        "A man quits his job, goes on welfare and leaves his family to go out 'fi sabilillah'. What do the hadiths of Module 2 say?",
      analysis:
        "Begging and living off welfare without need is haram, an obligation cannot be achieved through haram means, the family is the first priority in spending, and fi sabilillah originally refers to jihad.",
      principle: "Do good through halal means, and never at the cost of one's dependants.",
    },
    keywords: ["firewood", "rather", "than", "begging", "means", "determine", "ends", "best"],
    cards: [
      {
        id: "had102-02-card-1",
        front: "What will a person who begs without need look like on Judgment Day?",
        back: "He will come without flesh (skin) on his face.",
        source: "HAD 102 · Module 2 (2026-2/HAD)",
        tags: ["had102", "module-2"],
      },
      {
        id: "had102-02-card-2",
        front: "Which caliph organised professions into guilds with a common fund?",
        back: "'Umar ibn al-Khattab, an early form of insurance.",
        source: "HAD 102 · Module 2 (2026-2/HAD)",
        tags: ["had102", "module-2"],
      },
      {
        id: "had102-02-card-3",
        front: "State the principle about means and ends.",
        back: "The means determine the ends: an obligation cannot be achieved by haram means, except in life-and-death necessity.",
        source: "HAD 102 · Module 2 (2026-2/HAD)",
        tags: ["had102", "module-2"],
      },
      {
        id: "had102-02-card-4",
        front: "Who narrated the 'best dinar' hadith and in which collection?",
        back: "Thawban; Sahih Muslim (also at-Tirmidhi, an-Nasa'i, Ibn Majah, Ahmad).",
        source: "HAD 102 · Module 2 (2026-2/HAD)",
        tags: ["had102", "module-2"],
      },
      {
        id: "had102-02-card-5",
        front: "What are the three best ways to spend a dinar?",
        back: "On one's family, on one's horse in Allah's path, on one's companions in Allah's path.",
        source: "HAD 102 · Module 2 (2026-2/HAD)",
        tags: ["had102", "module-2"],
      },
      {
        id: "had102-02-card-6",
        front: "What did Asma' narrate about spending?",
        back: "Spend and do not count, do not hoard, and spend only what you are able.",
        source: "HAD 102 · Module 2 (2026-2/HAD)",
        tags: ["had102", "module-2"],
      },
      {
        id: "had102-02-card-7",
        front: "How much was Sa'd ibn Abi Waqqas allowed to bequeath?",
        back: "A third, 'and a third is a lot'.",
        source: "HAD 102 · Module 2 (2026-2/HAD)",
        tags: ["had102", "module-2"],
      },
      {
        id: "had102-02-card-8",
        front: "Which verse commands military preparedness?",
        back: "Surah al-Anfal 8:60.",
        source: "HAD 102 · Module 2 (2026-2/HAD)",
        tags: ["had102", "module-2"],
      },
      {
        id: "had102-02-card-9",
        front: "Which three amusements are not useless?",
        back: "Archery, training one's horse, and playing with one's wife.",
        source: "HAD 102 · Module 2 (2026-2/HAD)",
        tags: ["had102", "module-2"],
      },
      {
        id: "had102-02-card-10",
        front: "Who led the Muslim army as a teenager?",
        back: "Usamah ibn Zayd, appointed by the Prophet ﷺ and upheld by Abu Bakr.",
        source: "HAD 102 · Module 2 (2026-2/HAD)",
        tags: ["had102", "module-2"],
      },
    ],
    quiz: [
      {
        id: "had102-02-q1",
        question: "What does the lecturer say about begging without need?",
        options: [
          "It is disliked only",
          "It is haram",
          "It is better than manual labour",
          "It is allowed for students",
        ],
        correct: 1,
        explanation:
          "Begging without just cause is haram; the beggar comes on Judgment Day with no flesh on his face.",
      },
      {
        id: "had102-02-q2",
        question: "Which comes first in the 'best dinar' hadith?",
        options: [
          "Spending on one's family",
          "Spending on the masjid",
          "Spending on companions in Allah's path",
          "Spending on one's horse in Allah's path",
        ],
        correct: 0,
        explanation:
          "Family takes priority, then the horse in Allah's path, then companions in Allah's path.",
      },
      {
        id: "had102-02-q3",
        question: "What did the Prophet ﷺ allow Sa'd ibn Abi Waqqas to bequeath?",
        options: ["All of his wealth", "Half", "Nothing", "A third"],
        correct: 3,
        explanation: "He refused all and half, and allowed a third, saying a third is a lot.",
      },
      {
        id: "had102-02-q4",
        question: "According to the lecture, what has fi sabilillah meant for 1,400 years?",
        options: [
          "Travelling for trade",
          "Charity to the masjid",
          "Any preaching tour",
          "Jihad, fighting in Allah's path",
        ],
        correct: 3,
        explanation: "Redefining it as tours of 3 or 40 days is a recent negative twist.",
      },
      {
        id: "had102-02-q5",
        question: "Which statement reflects the principle taught in Module 2?",
        options: [
          "The ends justify the means",
          "Intentions alone matter",
          "The means determine the ends",
          "Necessity is never an excuse",
        ],
        correct: 2,
        explanation:
          "An obligation cannot be achieved by haram means; life-and-death necessity is the exception.",
      },
      {
        id: "had102-02-q6",
        question: "What did Abu Bakr do with the stipend he received as caliph?",
        options: [
          "Traded with it and repaid it from his profits",
          "Refused to receive anything",
          "Gave it all to the poor",
          "Saved it for his heirs",
        ],
        correct: 0,
        explanation:
          "He was eligible as a zakah collector but returned the amount from his trading profits.",
      },
    ],
    keyTakeaway:
      "Earn by halal labour, spend first on your family within your means, read hadith in context, and judge religion by character.",
    sourceTranscript: "HAD 102 · Module 2 (2026-2/HAD)",
  },
  {
    id: 3,
    lessonId: 3,
    title: "Character as the Goal of the Pillars of Islam and Iman",
    slug: "module-3",
    url: "",
    summary:
      "Module 3 develops the hadith 'the best of you are those with the best character'. It explains that righteousness is good character, discusses whether character is inborn or acquired, and shows how each pillar of Islam and each pillar of iman is designed to produce a particular moral trait.",
    learningSections: [
      {
        title: "Righteousness is good character",
        body: "An-Nawwas ibn Sam'an narrated in Sahih Muslim: 'Righteousness is good character.' Doing rituals does not by itself make someone righteous; the rituals are designed to produce righteous behaviour. Prayer restrains from evil (29:45) and is established for Allah's remembrance (20:14).",
      },
      {
        title: "Inborn and acquired character",
        body: "The Prophet ﷺ told al-Ashajj 'Abd al-Qays that he had two traits Allah loves, intelligence and deliberateness, which he had long possessed. Allah gives each person some traits others lack, so the playing field is level, and the rest must be earned.",
      },
      {
        title: "Pillars of Islam and character",
        body: "The shahadah builds openness (most secret meetings are evil, 4:114); salah builds good speech and conduct; zakah builds generosity and compassion; fasting builds self-control and moderation; Hajj builds a universal character and patience.",
      },
      {
        title: "Pillars of iman and character",
        body: "Belief in Allah builds God-consciousness; angels build deliberate action; jinn build caution against shirk; books build thankfulness; messengers build a critical, questioning character; the Last Day builds confidence and a calculating mind; qadr builds a stable personality.",
      },
      {
        title: "Why the Messenger is needed",
        body: "Qur'an-only groups, such as followers of Rashad Khalifa and the Parvezis, pray differently because the Qur'an does not describe prayer in detail. Allah sent the Messenger to demonstrate how to apply the Book.",
      },
      {
        title: "Islam's offer to the world",
        body: "Atheist goodness depends on benefit from others, while the believer does good for the Hereafter, so it is more consistent. Islam offers a solid, unchanging moral foundation.",
      },
    ],
    objectives: [
      "Explain righteousness is good character.",
      "Explain inborn and acquired character.",
      "Explain pillars of Islam and character.",
    ],
    coreTerms: ["Birr", "Khuluq", "Openness", "Critical character", "Stable personality"],
    misconception:
      "Being a 'namazi' who prays is not proof of righteousness; the Prophet ﷺ defined righteousness as good character, which the rituals are meant to produce.",
    comparison: {
      title: "Pillars and the traits they build",
      columns: ["Pillar", "Trait", "Example"],
      rows: [
        ["Shahadah", "Openness", "Faith declared aloud; secret meetings condemned"],
        ["Zakah", "Generosity, compassion", "Given to the poor, not to clergy"],
        ["Fasting", "Self-control, moderation", "Break the fast with three dates and water"],
        ["Belief in messengers", "Critical character", "Ask for proof from Qur'an and Sunnah"],
        ["Qadr", "Stable personality", "Grateful in ease, patient in hardship"],
      ],
    },
    workedCase: {
      title: "A suitor who prays but curses",
      prompt:
        "A family is told a suitor is a 'namazi', yet he is known for harsh, abusive speech. How does Module 3 evaluate him?",
      analysis:
        "Prayer is meant to restrain evil speech and deeds (29:45). If his character is offensive, the ritual has not achieved its purpose, and his prayer may discharge the duty without reward. Righteousness is good character.",
      principle:
        "Judge religiosity by the character the rituals are meant to produce, not by ritual alone.",
    },
    keywords: [
      "righteousness",
      "good",
      "character",
      "inborn",
      "acquired",
      "pillars",
      "islam",
      "iman",
    ],
    cards: [
      {
        id: "had102-03-card-1",
        front: "Who narrated 'Righteousness is good character' and where?",
        back: "An-Nawwas ibn Sam'an; Sahih Muslim.",
        source: "HAD 102 · Module 3 (2026-2/HAD)",
        tags: ["had102", "module-3"],
      },
      {
        id: "had102-03-card-2",
        front: "Which two traits did al-Ashajj 'Abd al-Qays have that Allah loves?",
        back: "Intelligence and deliberateness, which were inborn in him.",
        source: "HAD 102 · Module 3 (2026-2/HAD)",
        tags: ["had102", "module-3"],
      },
      {
        id: "had102-03-card-3",
        front: "What trait does the shahadah build?",
        back: "Openness and honesty: the believer is not secretive or two-faced.",
        source: "HAD 102 · Module 3 (2026-2/HAD)",
        tags: ["had102", "module-3"],
      },
      {
        id: "had102-03-card-4",
        front: "What trait does fasting build?",
        back: "An abstinent, controlled and moderate character.",
        source: "HAD 102 · Module 3 (2026-2/HAD)",
        tags: ["had102", "module-3"],
      },
      {
        id: "had102-03-card-5",
        front: "What trait does Hajj build?",
        back: "A universal character and patience.",
        source: "HAD 102 · Module 3 (2026-2/HAD)",
        tags: ["had102", "module-3"],
      },
      {
        id: "had102-03-card-6",
        front: "What trait does belief in the angels build?",
        back: "Deliberate, careful action, because deeds are recorded.",
        source: "HAD 102 · Module 3 (2026-2/HAD)",
        tags: ["had102", "module-3"],
      },
      {
        id: "had102-03-card-7",
        front: "What trait does belief in the jinn build?",
        back: "A cautious personality that avoids magic, fortune-telling and shirk.",
        source: "HAD 102 · Module 3 (2026-2/HAD)",
        tags: ["had102", "module-3"],
      },
      {
        id: "had102-03-card-8",
        front: "What trait does belief in the messengers build?",
        back: "A critical character that questions norms and asks for proof.",
        source: "HAD 102 · Module 3 (2026-2/HAD)",
        tags: ["had102", "module-3"],
      },
      {
        id: "had102-03-card-9",
        front: "What did 'Umar recommend teaching children?",
        back: "Archery, swimming and horse riding.",
        source: "HAD 102 · Module 3 (2026-2/HAD)",
        tags: ["had102", "module-3"],
      },
      {
        id: "had102-03-card-10",
        front: "Which Prophetic way of breaking the fast shows moderation?",
        back: "Three dates and water, then prayer.",
        source: "HAD 102 · Module 3 (2026-2/HAD)",
        tags: ["had102", "module-3"],
      },
    ],
    quiz: [
      {
        id: "had102-03-q1",
        question: "What does 'Righteousness is good character' teach about rituals?",
        options: [
          "Rituals are designed to produce righteous character",
          "Rituals alone make a person righteous",
          "Character matters only in business",
          "Rituals are unnecessary",
        ],
        correct: 0,
        explanation:
          "Doing rituals does not automatically make someone righteous; they are meant to build character.",
      },
      {
        id: "had102-03-q2",
        question: "Which trait is linked to belief in the messengers in Module 3?",
        options: [
          "Generosity",
          "A stable personality",
          "A critical, questioning character",
          "A cautious personality",
        ],
        correct: 2,
        explanation:
          "Following the Messenger means questioning societal norms and asking for proof from Qur'an and Sunnah.",
      },
      {
        id: "had102-03-q3",
        question: "Why is it not unfair that some people are born with good traits?",
        options: [
          "Everyone has the same traits",
          "Only the gifted are rewarded",
          "Traits do not affect reward",
          "Allah gives everyone some traits others lack",
        ],
        correct: 3,
        explanation:
          "Al-Ashajj had intelligence and deliberateness but had to earn other traits; Allah levels the playing field.",
      },
      {
        id: "had102-03-q4",
        question: "Which pillar of iman builds a stable personality?",
        options: ["Belief in the books", "Belief in the angels", "Belief in the jinn", "Qadr"],
        correct: 3,
        explanation:
          "Belief in qadr makes a person grateful in good times and patient in bad times.",
      },
      {
        id: "had102-03-q5",
        question: "Why do Qur'an-only groups differ in how they pray?",
        options: [
          "The Qur'an does not describe prayer in detail without the Sunnah",
          "They use different Arabic dialects",
          "They follow different madhhabs",
          "They pray only on Fridays",
        ],
        correct: 0,
        explanation: "The Messenger was sent to demonstrate how to apply the Qur'an.",
      },
      {
        id: "had102-03-q6",
        question: "What does the lecture say zakah develops?",
        options: ["Deliberateness", "Generosity and compassion", "Patience", "Openness"],
        correct: 1,
        explanation: "Zakah is given to the needy, developing generosity and compassion.",
      },
    ],
    keyTakeaway:
      "Rituals are means, not ends: each pillar of Islam and iman is meant to build a specific trait of good character.",
    sourceTranscript: "HAD 102 · Module 3 (2026-2/HAD)",
  },
  {
    id: 4,
    lessonId: 4,
    title: "The Best Charity",
    slug: "module-4",
    url: "",
    summary:
      "Module 4 gathers the hadiths that name the best charity: given from surplus wealth, given by the destitute with difficulty, given while healthy and covetous, given to a resentful relative, giving water, and charity for the dead. It lists the benefits of charity and answers questions on mortgages, haram work and necessity.",
    learningSections: [
      {
        title: "Charity from surplus wealth",
        body: "Hakim ibn Hizam narrated: the best charity is given from surplus wealth; the upper hand is better than the lower hand; begin with your dependants. Wealth breeds greed, so giving while rich overcomes greed, and the greater the effort, the greater the reward. The upper hand is the giver, not the taker as some Sufis claim.",
      },
      {
        title: "Charity with difficulty",
        body: "Another hadith names the best charity as that given with great effort by one who has little. The two hadiths agree because both involve hardship overcome: the rich overcome greed and the poor overcome need. Giving while healthy and covetous is also best.",
      },
      {
        title: "The best recipients and gifts",
        body: "Giving to a resentful relative is best because it defeats one's pride. Giving water is best: Sa'd dug a well for his late mother, and over a billion people still lack clean water. Ibn al-Qayyim said charity for the dead should be what benefits them most; ongoing charity is sadaqah jariyah.",
      },
      {
        title: "The benefits of charity",
        body: "Charity saves from the Fire, even half a date (the mother who split her date between her daughters). It cures depression (2:274: no fear nor grief), does not decrease wealth, is grown by Allah like a mountain, and extinguishes sins as water extinguishes fire. Give the best of what you love (3:92).",
      },
      {
        title: "Questions on interest and haram work",
        body: "Mortgages are not a necessity because renting is possible; a fatwa does not excuse you before Allah. Darurah permits the haram only when life or limb is threatened. Working for a haram institution makes earnings haram; purify the haram share of mixed income.",
      },
    ],
    objectives: [
      "Explain charity from surplus wealth.",
      "Explain charity with difficulty.",
      "Explain the best recipients and gifts.",
    ],
    coreTerms: ["Sadaqah", "Upper hand", "Sadaqah jariyah", "Darurah", "Riba"],
    misconception:
      "The upper hand is not the receiver: the giver is better than the one who receives, and begging is haram unless in real need.",
    comparison: {
      title: "Which charity is best?",
      columns: ["Situation", "What is overcome", "Evidence"],
      rows: [
        ["Giving from surplus", "Greed", "Hakim ibn Hizam"],
        ["Giving while destitute", "Need", "'Best charity is the effort of one who has little'"],
        ["Giving to a resentful relative", "Pride", "Humble yourself and Allah raises you"],
        ["Giving water", "A universal ongoing need", "Sa'd's well for Umm Sa'd"],
      ],
    },
    workedCase: {
      title: "A fatwa permitting a mortgage",
      prompt:
        "Someone says a well-known scholar allowed buying a house on a mortgage in North America. What is the lecturer's response?",
      analysis:
        "Allah has cursed riba. Necessity permits the haram only when life or limb is at stake, taking only what is needed; renting is an available option, so there is no necessity. A fatwa will not excuse a person before Allah, and sin is what troubles the heart even if people give fatwas.",
      principle:
        "Necessity (darurah) is narrow; where a halal option exists, the haram stays haram.",
    },
    keywords: ["charity", "from", "surplus", "wealth", "with", "difficulty", "best", "recipients"],
    cards: [
      {
        id: "had102-04-card-1",
        front: "Who narrated 'the best charity is from surplus wealth; the upper hand is better'?",
        back: "Hakim ibn Hizam.",
        source: "HAD 102 · Module 4 (2026-2/HAD)",
        tags: ["had102", "module-4"],
      },
      {
        id: "had102-04-card-2",
        front: "What is the upper hand?",
        back: "The giver, who is better than the receiver.",
        source: "HAD 102 · Module 4 (2026-2/HAD)",
        tags: ["had102", "module-4"],
      },
      {
        id: "had102-04-card-3",
        front: "How are the 'surplus' and 'destitute' charity hadiths reconciled?",
        back: "Both involve overcoming hardship: the rich overcome greed, the poor overcome need.",
        source: "HAD 102 · Module 4 (2026-2/HAD)",
        tags: ["had102", "module-4"],
      },
      {
        id: "had102-04-card-4",
        front: "Why is charity to a resentful relative the best?",
        back: "It forces you to overcome your pride.",
        source: "HAD 102 · Module 4 (2026-2/HAD)",
        tags: ["had102", "module-4"],
      },
      {
        id: "had102-04-card-5",
        front: "What did Sa'd do as charity for his late mother?",
        back: "He dug a well: 'This is for Umm Sa'd.'",
        source: "HAD 102 · Module 4 (2026-2/HAD)",
        tags: ["had102", "module-4"],
      },
      {
        id: "had102-04-card-6",
        front: "What is sadaqah jariyah?",
        back: "Ongoing charity that continuously meets the recipient's need.",
        source: "HAD 102 · Module 4 (2026-2/HAD)",
        tags: ["had102", "module-4"],
      },
      {
        id: "had102-04-card-7",
        front:
          "What did the Prophet ﷺ say about the mother who split her date between her daughters?",
        back: "Allah saved her from the Fire / granted her Paradise because of it.",
        source: "HAD 102 · Module 4 (2026-2/HAD)",
        tags: ["had102", "module-4"],
      },
      {
        id: "had102-04-card-8",
        front: "Which verse shows charity removes fear and grief?",
        back: "Al-Baqarah 2:274.",
        source: "HAD 102 · Module 4 (2026-2/HAD)",
        tags: ["had102", "module-4"],
      },
      {
        id: "had102-04-card-9",
        front: "Which verse says righteousness requires spending from what you love?",
        back: "Al 'Imran 3:92.",
        source: "HAD 102 · Module 4 (2026-2/HAD)",
        tags: ["had102", "module-4"],
      },
      {
        id: "had102-04-card-10",
        front: "What is darurah?",
        back: "Dire necessity where life or limb is threatened, permitting only what is needed of the haram.",
        source: "HAD 102 · Module 4 (2026-2/HAD)",
        tags: ["had102", "module-4"],
      },
    ],
    quiz: [
      {
        id: "had102-04-q1",
        question: "According to the lecture, why is charity from surplus wealth the best?",
        options: [
          "It is only for zakah",
          "It is always given in secret",
          "It overcomes the greed that wealth brings",
          "It is easy to give",
        ],
        correct: 2,
        explanation:
          "Wealth makes people greedy; giving while wealthy is a greater struggle and greater reward.",
      },
      {
        id: "had102-04-q2",
        question: "Who is meant by 'the upper hand'?",
        options: ["The zakah collector", "The receiver", "The ruler", "The giver"],
        correct: 3,
        explanation:
          "Mainstream scholarship: the giver is better than the receiver; the Sufi reversal is rejected.",
      },
      {
        id: "had102-04-q3",
        question: "What best charity did the Prophet ﷺ tell Sa'd to give for his mother?",
        options: [
          "Feeding orphans",
          "Freeing a slave",
          "Building a masjid",
          "Water, so he dug a well",
        ],
        correct: 3,
        explanation: "Sa'd dug a well and said, 'This is for Umm Sa'd.'",
      },
      {
        id: "had102-04-q4",
        question: "Which benefit of charity is drawn from 2:274?",
        options: [
          "It removes fear and grief, curing depression",
          "It guarantees wealth in this life",
          "It replaces prayer",
          "It removes the need for zakah",
        ],
        correct: 0,
        explanation: "Those who spend night and day, secretly and openly, have no fear nor grief.",
      },
      {
        id: "had102-04-q5",
        question: "Why does the lecturer say a mortgage is not covered by necessity?",
        options: [
          "Scholars allowed it",
          "Renting is an available option",
          "Interest is small",
          "Houses are always halal",
        ],
        correct: 1,
        explanation:
          "Darurah applies only when life or limb is threatened and no alternative exists.",
      },
      {
        id: "had102-04-q6",
        question: "What is the ruling on working as a guard for an alcohol shop or bank?",
        options: [
          "Disliked only",
          "Allowed, since you do not handle the money",
          "Haram, because the institution itself is haram",
          "Allowed if you pray regularly",
        ],
        correct: 2,
        explanation: "Working for a fundamentally haram institution makes the earnings haram.",
      },
    ],
    keyTakeaway:
      "The best charity is the one that costs the giver a real struggle against greed, need or pride, and it never decreases wealth.",
    sourceTranscript: "HAD 102 · Module 4 (2026-2/HAD)",
  },
  {
    id: 5,
    lessonId: 5,
    title: "Dyeing Hair, Colours, and the Two Legal Maxims",
    slug: "module-5",
    url: "",
    summary:
      "Module 5 studies Hadith 48 (henna and katam are best for grey hair) and Hadith 47 (Ibn 'Umar's yellow dye). It covers prohibited and disputed colours, the rulings on black dye, the two governing maxims for worldly affairs and worship, and why nail polish affects wudu while henna does not.",
    learningSections: [
      {
        title: "Henna and katam",
        body: "Abu Dharr al-Ghifari narrated: the best things to change grey hair are henna and katam. Henna gives an orange-red colour; katam, from a Yemeni tree, darkens it to deep red, almost black.",
      },
      {
        title: "Ibn 'Umar and yellow dye",
        body: "Zayd ibn Aslam reported that Ibn 'Umar dyed his beard, clothes and turban yellow because he saw the Prophet ﷺ do so. Ibn 'Umar imitated everything the Prophet did and was one of the four 'Abdullahs among the jurist Companions. Since Abu Bakr, 'Umar, 'Uthman and 'Ali did not do it, it was a personal preference, not an obligation.",
      },
      {
        title: "Prohibited and disputed colours",
        body: "Saffron and 'usfur (orange-red, the colour of disbelievers and Buddhist monks) are prohibited for men; Siddiqi's translation wrongly renders 'usfur as yellow. Ibn 'Amr burned his 'usfur garment and was told to give it to his wife. Red is disliked but the Prophet ﷺ wore a red cloak at Mina, so it is makruh.",
      },
      {
        title: "Black dye",
        body: "The Prophet ﷺ told Abu Bakr to change his father Abu Quhafah's white hair but avoid black, and warned that those dyeing black like pigeons' crops will not smell Paradise. Scholars allow it for mujahidin, forbid it for deception in marriage or employment, and many allow it for adornment between spouses.",
      },
      {
        title: "The two maxims",
        body: "In worldly affairs the original ruling is permissibility unless specifically forbidden: in Paradise only one tree was forbidden. In worship everything is forbidden unless prescribed: 'Whoever introduces something new into this affair of ours, it is rejected', and 5:3 declares the religion perfected. Allah forbids only what is harmful.",
      },
      {
        title: "Wudu, henna and nail polish",
        body: "Nail polish and paint form a layer that stops water reaching the skin, so wudu is invalid; henna and dye enter the skin. Wudu is primarily spiritual submission: sins fall with each drop, and the Prophet ﷺ warned 'woe to the heels from the Fire' over a dry spot.",
      },
    ],
    objectives: [
      "Explain henna and katam.",
      "Explain ibn 'Umar and yellow dye.",
      "Explain prohibited and disputed colours.",
    ],
    coreTerms: ["Henna", "Katam", "'Usfur", "Bid'ah", "Al-'Abadilah"],
    misconception:
      "'Everything is haram in Islam' is a gross exaggeration: haram things are few and each has countless halal alternatives.",
    comparison: {
      title: "Rulings on colours and dyes",
      columns: ["Colour or dye", "Ruling", "Evidence"],
      rows: [
        ["Henna and katam", "Best for grey hair", "Abu Dharr"],
        ["Yellow", "Permissible preference", "Ibn 'Umar's practice"],
        ["Saffron and 'usfur", "Prohibited for men", "Clothes of the disbelievers (Muslim)"],
        ["Plain red", "Disliked (makruh)", "Dislike to Ibn 'Amr; red cloak at Mina"],
        ["Black hair dye", "Generally prohibited, with exceptions", "Abu Quhafah; Ibn 'Abbas"],
      ],
    },
    workedCase: {
      title: "Dyeing hair black to get a job",
      prompt:
        "An older applicant dyes his hair black because the employer prefers young staff. Is this allowed?",
      analysis:
        "Scholars agree black dye used to deceive is haram, whether to marry or to be hired, because 'whoever deceives us is not of us'. It is distinct from adornment between spouses or use by mujahidin.",
      principle: "The ruling on black dye depends on purpose; deception makes it haram.",
    },
    keywords: ["henna", "katam", "umar", "yellow", "prohibited", "disputed", "colours", "black"],
    cards: [
      {
        id: "had102-05-card-1",
        front: "What are the best things to change grey hair with, and who narrated it?",
        back: "Henna and katam; Abu Dharr al-Ghifari (Hadith 48).",
        source: "HAD 102 · Module 5 (2026-2/HAD)",
        tags: ["had102", "module-5"],
      },
      {
        id: "had102-05-card-2",
        front: "Who dyed his beard and clothes yellow following the Prophet ﷺ?",
        back: "'Abdullah ibn 'Umar.",
        source: "HAD 102 · Module 5 (2026-2/HAD)",
        tags: ["had102", "module-5"],
      },
      {
        id: "had102-05-card-3",
        front: "Who are the four 'Abdullahs?",
        back: "Ibn 'Umar, Ibn 'Abbas, Ibn Mas'ud and Ibn 'Amr ibn al-'As, the jurist Companions.",
        source: "HAD 102 · Module 5 (2026-2/HAD)",
        tags: ["had102", "module-5"],
      },
      {
        id: "had102-05-card-4",
        front: "Why is 'usfur prohibited for men?",
        back: "It is the clothing of the disbelievers and the colour of Buddhist monks.",
        source: "HAD 102 · Module 5 (2026-2/HAD)",
        tags: ["had102", "module-5"],
      },
      {
        id: "had102-05-card-5",
        front: "Which translation error does the lecturer point out?",
        back: "Siddiqi's Sahih Muslim translates 'usfur as yellow, which is incorrect.",
        source: "HAD 102 · Module 5 (2026-2/HAD)",
        tags: ["had102", "module-5"],
      },
      {
        id: "had102-05-card-6",
        front: "How are the red-garment narrations reconciled?",
        back: "Disliked but worn by the Prophet ﷺ, so red is makruh, not haram.",
        source: "HAD 102 · Module 5 (2026-2/HAD)",
        tags: ["had102", "module-5"],
      },
      {
        id: "had102-05-card-7",
        front: "What did the Prophet ﷺ say about Abu Quhafah's white hair?",
        back: "Change it with something, but avoid black.",
        source: "HAD 102 · Module 5 (2026-2/HAD)",
        tags: ["had102", "module-5"],
      },
      {
        id: "had102-05-card-8",
        front: "State the maxim for worldly affairs.",
        back: "The original ruling of things is permissibility unless specifically prohibited.",
        source: "HAD 102 · Module 5 (2026-2/HAD)",
        tags: ["had102", "module-5"],
      },
      {
        id: "had102-05-card-9",
        front: "State the maxim for worship.",
        back: "All worship is prohibited except what is specifically prescribed.",
        source: "HAD 102 · Module 5 (2026-2/HAD)",
        tags: ["had102", "module-5"],
      },
      {
        id: "had102-05-card-10",
        front: "Why does nail polish invalidate wudu but henna does not?",
        back: "Polish forms a barrier on the skin; henna soaks into the skin.",
        source: "HAD 102 · Module 5 (2026-2/HAD)",
        tags: ["had102", "module-5"],
      },
    ],
    quiz: [
      {
        id: "had102-05-q1",
        question: "Which two substances are best for changing grey hair?",
        options: ["Yellow and red", "Henna and katam", "Black dye and henna", "Saffron and 'usfur"],
        correct: 1,
        explanation: "Abu Dharr's hadith names henna and katam.",
      },
      {
        id: "had102-05-q2",
        question: "Why is Ibn 'Umar's yellow dyeing not an obligation on us?",
        options: [
          "It was only for women",
          "It was only for Hajj",
          "It was abrogated",
          "Other senior Companions did not do it, so it was a personal preference",
        ],
        correct: 3,
        explanation: "Abu Bakr, 'Umar, 'Uthman and 'Ali did not do it.",
      },
      {
        id: "had102-05-q3",
        question: "What is the ruling on wearing plain red for men, per the lecture?",
        options: ["Haram", "Makruh (disliked)", "Obligatory on Eid", "Only allowed in battle"],
        correct: 1,
        explanation: "The Prophet ﷺ disliked it for Ibn 'Amr but wore a red cloak at Mina.",
      },
      {
        id: "had102-05-q4",
        question: "Which use of black hair dye is agreed to be haram?",
        options: [
          "Using it to deceive, e.g. for marriage or a job",
          "Adornment for one's spouse",
          "Use by mujahidin",
          "Dyeing a beard with henna",
        ],
        correct: 0,
        explanation: "'Whoever deceives us is not of us.'",
      },
      {
        id: "had102-05-q5",
        question: "Which maxim governs acts of worship?",
        options: [
          "Everything is allowed unless forbidden",
          "Whatever scholars agree on is obligatory",
          "Everything is forbidden unless prescribed",
          "Whatever is popular is allowed",
        ],
        correct: 2,
        explanation: "'Whoever introduces something new into this affair of ours, it is rejected.'",
      },
      {
        id: "had102-05-q6",
        question: "Why does nail polish affect wudu?",
        options: [
          "It forms a layer preventing water from reaching the skin",
          "It contains alcohol",
          "It is an innovation",
          "It is a colour of disbelievers",
        ],
        correct: 0,
        explanation: "Henna enters the skin; polish forms a barrier.",
      },
    ],
    keyTakeaway:
      "Worldly matters are permitted unless forbidden, worship is forbidden unless prescribed, and wudu is an act of submission, not mere washing.",
    sourceTranscript: "HAD 102 · Module 5 (2026-2/HAD)",
  },
  {
    id: 6,
    lessonId: 6,
    title: "Charity in Allah's Path, the Best Companions and Neighbours, and Travel Groups",
    slug: "module-6",
    url: "",
    summary:
      "Module 6 covers the best charity in Allah's path and the conditions of legitimate jihad, Hadith 29 on the best companions and neighbours, choosing friends, relations with non-Muslims, the rights of neighbours, and the best number of travel companions.",
    learningSections: [
      {
        title: "Charity in Allah's path",
        body: "Abu Umamah narrated that the best charities are the shade of a tent, a servant, or a stud camel given in Allah's path. Supporting legitimate jihad is the best charity when the Ummah needs it. Mirza Ghulam Ahmad, founder of the Qadiani movement, called for cancelling jihad and was backed by the British.",
      },
      {
        title: "Legitimate jihad",
        body: "Jihad is declared by the state and recognised by Muslim scholarship, not by a handful of individuals, which would cause chaos. Coming to the aid of suffering Muslims is required, since believers are like one building.",
      },
      {
        title: "The best companions",
        body: "'Abdullah ibn 'Amr narrated Hadith 29: the best companions with Allah are those best to their companions, and the best neighbours are those best to their neighbours. 'A man is on the religion of his friend.' The good friend is like a musk seller and the bad like a blacksmith's bellows.",
      },
      {
        title: "Friends and non-Muslims",
        body: "Two who love each other for Allah are among the seven shaded by the Throne. Spouses should be friends for Allah's sake. 58:22 forbids affection for open enemies of Islam, but ordinary non-Muslim colleagues should be treated kindly for da'wah; your best friend should be a believer.",
      },
      {
        title: "Neighbours",
        body: "4:36 commands goodness to the near and distant neighbour. Jibril stressed the neighbour until the Prophet ﷺ thought he would inherit; 'not a believer whose stomach is full while his neighbour is hungry'; give gifts to the nearest door. Abu Dharr: Allah loves the man who bears his bad neighbour patiently.",
      },
      {
        title: "Travel companions",
        body: "Ibn 'Abbas: the best number of companions is four, of expeditions 400, of armies 4,000 (Abu Dawud says it is mursal). 'One traveller is a devil, two are two devils, three are a convoy.' Al-Ghazali explains that four allows two to fetch needs while two guard.",
      },
    ],
    objectives: [
      "Explain charity in Allah's path.",
      "Explain legitimate jihad.",
      "Explain the best companions.",
    ],
    coreTerms: ["Wali", "Neighbour", "Mursal", "Legitimate jihad", "Musk seller"],
    misconception:
      "Verses forbidding alliance with those who oppose Allah do not mean hating every non-Muslim colleague; they apply to open enemies of Islam, while kindness to others is part of da'wah.",
    comparison: {
      title: "Good and bad company",
      columns: ["Image", "Effect on you", "Lesson"],
      rows: [
        [
          "Musk seller",
          "Gives you musk, sells it, or you enjoy its scent",
          "Righteous friends benefit you",
        ],
        [
          "Blacksmith",
          "Burns your clothes or leaves a bad smell",
          "Bad friends harm you either way",
        ],
      ],
    },
    workedCase: {
      title: "A group wants to declare jihad",
      prompt:
        "Five or six young men decide among themselves to start a 'jihad' against their government. How does Module 6 judge this?",
      analysis:
        "Legitimate jihad is ordained by the state and recognised by Muslim scholarship. A small group declaring it leads to chaos and gives Islam's critics a weapon. Supporting suffering Muslims is a duty, but through legitimate means.",
      principle:
        "Jihad has conditions and authority; labelling any struggle 'jihad' does not make it legitimate.",
    },
    keywords: ["charity", "allahs", "path", "legitimate", "jihad", "best", "companions", "friends"],
    cards: [
      {
        id: "had102-06-card-1",
        front: "Name the three best charities in Abu Umamah's hadith.",
        back: "Shade of a tent, a servant, and a stud camel given in Allah's path.",
        source: "HAD 102 · Module 6 (2026-2/HAD)",
        tags: ["had102", "module-6"],
      },
      {
        id: "had102-06-card-2",
        front: "Who founded the Qadiani movement and called for cancelling jihad?",
        back: "Mirza Ghulam Ahmad, backed by the British.",
        source: "HAD 102 · Module 6 (2026-2/HAD)",
        tags: ["had102", "module-6"],
      },
      {
        id: "had102-06-card-3",
        front: "Who may declare legitimate jihad?",
        back: "The state, recognised by Muslim scholarship, not individuals.",
        source: "HAD 102 · Module 6 (2026-2/HAD)",
        tags: ["had102", "module-6"],
      },
      {
        id: "had102-06-card-4",
        front: "State Hadith 29.",
        back: "The best companions with Allah are those best to their companions; the best neighbours are those best to their neighbours.",
        source: "HAD 102 · Module 6 (2026-2/HAD)",
        tags: ["had102", "module-6"],
      },
      {
        id: "had102-06-card-5",
        front: "What does 'a man is on the religion of his friend' warn about?",
        back: "Choose friends carefully because they shape your religion (Abu Dawud, hasan).",
        source: "HAD 102 · Module 6 (2026-2/HAD)",
        tags: ["had102", "module-6"],
      },
      {
        id: "had102-06-card-6",
        front: "What is the parable of good and bad company?",
        back: "The musk seller and the blacksmith (Abu Musa, Sahih Muslim).",
        source: "HAD 102 · Module 6 (2026-2/HAD)",
        tags: ["had102", "module-6"],
      },
      {
        id: "had102-06-card-7",
        front: "Who will be shaded with two who love each other for Allah?",
        back: "They are among the seven shaded by the Throne on Judgment Day.",
        source: "HAD 102 · Module 6 (2026-2/HAD)",
        tags: ["had102", "module-6"],
      },
      {
        id: "had102-06-card-8",
        front: "What did Jibril keep urging about neighbours?",
        back: "Their rights, until the Prophet ﷺ thought the neighbour would inherit.",
        source: "HAD 102 · Module 6 (2026-2/HAD)",
        tags: ["had102", "module-6"],
      },
      {
        id: "had102-06-card-9",
        front: "To which neighbour should gifts go first?",
        back: "The one whose door is nearest.",
        source: "HAD 102 · Module 6 (2026-2/HAD)",
        tags: ["had102", "module-6"],
      },
      {
        id: "had102-06-card-10",
        front: "What is the best number of travel companions and why, per al-Ghazali?",
        back: "Four: two can fetch needs while two stay to guard.",
        source: "HAD 102 · Module 6 (2026-2/HAD)",
        tags: ["had102", "module-6"],
      },
    ],
    quiz: [
      {
        id: "had102-06-q1",
        question: "What does Hadith 29 say about the best companions?",
        options: [
          "They are those who travel most",
          "They are the wealthiest",
          "They are the most knowledgeable",
          "They are those who are best to their companions",
        ],
        correct: 3,
        explanation: "The best companions and neighbours with Allah are those best to them.",
      },
      {
        id: "had102-06-q2",
        question: "Who called for the cancellation of jihad with British backing?",
        options: ["Tahir al-Qadri", "Rashad Khalifa", "Shaykh Nazim", "Mirza Ghulam Ahmad"],
        correct: 3,
        explanation: "He founded the Qadiani movement.",
      },
      {
        id: "had102-06-q3",
        question: "How does Module 6 apply 58:22 on friendship?",
        options: [
          "It applies to open enemies of Islam, not ordinary colleagues",
          "It allows taking non-Muslims as best friends",
          "It forbids any contact with non-Muslims",
          "It only applies to relatives",
        ],
        correct: 0,
        explanation:
          "Kindness to non-Muslim colleagues is part of da'wah, but one's best friend should be a believer.",
      },
      {
        id: "had102-06-q4",
        question: "Which of these is among the three people Allah hates, per Abu Dharr?",
        options: [
          "The man who bears a bad neighbour",
          "The man who fights on alone",
          "The trader who swears many oaths",
          "The man who prays at night while travelling",
        ],
        correct: 2,
        explanation:
          "Allah hates the oath-swearing trader, the miser who reminds of favours, and the proud destitute man.",
      },
      {
        id: "had102-06-q5",
        question: "What did Abu Dawud say about the 'best number of companions is four' hadith?",
        options: [
          "It is mursal",
          "It is mutawatir",
          "It is in Sahih al-Bukhari",
          "It is fabricated",
        ],
        correct: 0,
        explanation:
          "He said the correct view is that it is mursal: the Companion link is missing.",
      },
      {
        id: "had102-06-q6",
        question: "'One traveller is a devil, two are two devils, and three are…'",
        options: ["An army", "A convoy", "A jama'ah of prayer", "A family"],
        correct: 1,
        explanation: "Travel in groups of three or more; four is ideal.",
      },
    ],
    keyTakeaway:
      "The best companion and neighbour is the one who is best to others, and friends should be chosen for Allah's sake because they shape our religion.",
    sourceTranscript: "HAD 102 · Module 6 (2026-2/HAD)",
  },
  {
    id: 7,
    lessonId: 7,
    title: "The Best Days: Jumu'ah, the Day of Sacrifice, and the Ten Days",
    slug: "module-7",
    url: "",
    summary:
      "Module 7 studies Hadith 33 (Jumu'ah is the best day with Allah), the hour on Friday when du'a is answered, Friday rulings and the 'Friday Muslim', Hadith 34 on the Day of Sacrifice and Tashriq, and Hadith 32 on the best ten days, with encouragement to perform i'tikaf.",
    learningSections: [
      {
        title: "Hadith 33: the best day",
        body: "Abu Hurayrah narrated that the best day with Allah is Friday. On it Adam was created, sent down, forgiven and died, and on it the Hour will come; every creature waits fearfully until sunrise except humans. Adam's descent was not an evil: Allah planned for us to live on earth and earn our way back.",
      },
      {
        title: "Salawat and the Barelwi error",
        body: "Aws ibn Aws narrated: send abundant blessings on the Prophet ﷺ on Friday, for they are presented to him; the earth does not consume the bodies of the Prophets. From this the Barelwis built the belief that he is present and seeing everywhere (hadir wa nadhir) and created from light; their founder wrote 'The Shadowless Prophet'.",
      },
      {
        title: "The answered hour",
        body: "There is a time on Friday when du'a is answered. Abu Musa from Ibn 'Umar (Sahih Muslim): from when the imam sits until the prayer ends, the strongest view. 'Abdullah ibn Salam: the last hour before Maghrib, since waiting for prayer counts as prayer. Ka'b al-Ahbar first thought it was once a year, then confirmed it is weekly.",
      },
      {
        title: "Friday rulings",
        body: "Friday is a day of Eid, so do not single it out for fasting. Ghusl is recommended though wudu suffices. A 'Friday Muslim' has turned Islam into Sunday Christianity; 'whoever abandons prayer has disbelieved', and Allah commands establishing prayer.",
      },
      {
        title: "The greatest days and the ten days",
        body: "Hadith 34: the greatest days are the Day of Sacrifice and the Days of Tashriq. Hadith 32 (Jabir): the best days of this world are the ten days; the lecturer presents the majority view as the last ten of Ramadan, containing Laylat al-Qadr (better than 1,000 months). Seek it in all the odd nights and try i'tikaf.",
      },
    ],
    objectives: [
      "Explain hadith 33: the best day.",
      "Explain salawat and the Barelwi error.",
      "Explain the answered hour.",
    ],
    coreTerms: ["Jumu'ah", "Answered hour", "Tashriq", "Laylat al-Qadr", "I'tikaf"],
    misconception:
      "The hadith that salawat reach the Prophet ﷺ does not mean he is present and seeing everywhere; angels convey the greeting and his soul is returned to answer it.",
    comparison: {
      title: "Two views on the answered hour",
      columns: ["View", "Time", "Strength"],
      rows: [
        [
          "Abu Musa from Ibn 'Umar (Muslim)",
          "From the imam sitting until the prayer ends",
          "Strongest: attributed to the Prophet ﷺ",
        ],
        [
          "'Abdullah ibn Salam",
          "The last hour before Maghrib",
          "Authentic; waiting for prayer counts as prayer",
        ],
      ],
    },
    workedCase: {
      title: "Only praying on Fridays",
      prompt: "A friend attends Jumu'ah every week but prays nowhere else. What does Module 7 say?",
      analysis:
        "There is no such thing as a Friday Muslim. The Prophet ﷺ said that whoever abandons prayer has disbelieved, and Allah commands establishing prayer, which is five times daily. Friends have a duty to advise him.",
      principle: "Jumu'ah is the best day of worship, not a substitute for the daily prayers.",
    },
    keywords: ["hadith", "best", "salawat", "barelwi", "error", "answered", "hour", "friday"],
    cards: [
      {
        id: "had102-07-card-1",
        front: "Who narrated Hadith 33 that Friday is the best day?",
        back: "Abu Hurayrah.",
        source: "HAD 102 · Module 7 (2026-2/HAD)",
        tags: ["had102", "module-7"],
      },
      {
        id: "had102-07-card-2",
        front: "List the events of Friday.",
        back: "Adam created, sent down, forgiven and died; the Hour will be established.",
        source: "HAD 102 · Module 7 (2026-2/HAD)",
        tags: ["had102", "module-7"],
      },
      {
        id: "had102-07-card-3",
        front: "What did the Prophet ﷺ reply to 'When is the Hour?'",
        back: "What have you prepared for it?",
        source: "HAD 102 · Module 7 (2026-2/HAD)",
        tags: ["had102", "module-7"],
      },
      {
        id: "had102-07-card-4",
        front: "Why can salawat reach the Prophet ﷺ according to Aws ibn Aws?",
        back: "Allah has forbidden the earth from consuming the bodies of the Prophets.",
        source: "HAD 102 · Module 7 (2026-2/HAD)",
        tags: ["had102", "module-7"],
      },
      {
        id: "had102-07-card-5",
        front: "What is hadir wa nadhir?",
        back: "The Barelwi belief that the Prophet ﷺ is present and seeing everywhere.",
        source: "HAD 102 · Module 7 (2026-2/HAD)",
        tags: ["had102", "module-7"],
      },
      {
        id: "had102-07-card-6",
        front: "What is the strongest view on the answered hour?",
        back: "From when the imam sits until the prayer ends (Abu Musa from Ibn 'Umar, Sahih Muslim).",
        source: "HAD 102 · Module 7 (2026-2/HAD)",
        tags: ["had102", "module-7"],
      },
      {
        id: "had102-07-card-7",
        front: "What did 'Abdullah ibn Salam say about the hour?",
        back: "It is the last hour of Friday before Maghrib.",
        source: "HAD 102 · Module 7 (2026-2/HAD)",
        tags: ["had102", "module-7"],
      },
      {
        id: "had102-07-card-8",
        front: "Why may Friday not be singled out for fasting?",
        back: "It is a day of Eid.",
        source: "HAD 102 · Module 7 (2026-2/HAD)",
        tags: ["had102", "module-7"],
      },
      {
        id: "had102-07-card-9",
        front: "What are the Days of Tashriq?",
        back: "11th, 12th and 13th of Dhul-Hijjah, following the Day of Sacrifice.",
        source: "HAD 102 · Module 7 (2026-2/HAD)",
        tags: ["had102", "module-7"],
      },
      {
        id: "had102-07-card-10",
        front: "What are 'the ten days' in the majority view presented by the lecturer?",
        back: "The last ten nights of Ramadan, containing Laylat al-Qadr.",
        source: "HAD 102 · Module 7 (2026-2/HAD)",
        tags: ["had102", "module-7"],
      },
    ],
    quiz: [
      {
        id: "had102-07-q1",
        question: "What happened to Adam on Friday, according to Hadith 33?",
        options: [
          "He built the Ka'bah",
          "He received the Torah",
          "He met Ibrahim",
          "He was created, sent down, forgiven and died",
        ],
        correct: 3,
        explanation: "The Hour will also be established on Friday.",
      },
      {
        id: "had102-07-q2",
        question: "Which is the strongest view on the answered hour on Friday?",
        options: [
          "From the imam sitting until the prayer ends",
          "Between Fajr and sunrise",
          "The middle of the night",
          "Right after 'Asr",
        ],
        correct: 0,
        explanation:
          "Abu Musa from Ibn 'Umar in Sahih Muslim, attributed directly to the Prophet ﷺ.",
      },
      {
        id: "had102-07-q3",
        question: "Which group believes the Prophet ﷺ is hadir wa nadhir?",
        options: ["The Qur'aniyyun", "The Qadianis", "The Barelwis", "The Mu'tazilah"],
        correct: 2,
        explanation: "Their founder also wrote 'The Shadowless Prophet'.",
      },
      {
        id: "had102-07-q4",
        question: "Why is fasting Friday alone not allowed?",
        options: [
          "It is a day of Eid",
          "It is the day of Jumu'ah khutbah",
          "It is a day of travel",
          "It is the day Adam died",
        ],
        correct: 0,
        explanation: "Fasting it alone, without the day before or after, is not permissible.",
      },
      {
        id: "had102-07-q5",
        question: "Which days does Hadith 34 call the greatest?",
        options: [
          "The white days",
          "The Day of Sacrifice and the days after it",
          "The first ten days of Muharram",
          "Every Monday and Thursday",
        ],
        correct: 1,
        explanation: "Eid al-Adha and the Days of Tashriq (11–13 Dhul-Hijjah).",
      },
      {
        id: "had102-07-q6",
        question: "Why does the lecturer advise not relying on the 27th night alone?",
        options: [
          "Laylat al-Qadr is only in Sha'ban",
          "The masjid is too crowded",
          "The month's start may be off by a day, so seek all the odd nights",
          "The 27th is weak",
        ],
        correct: 2,
        explanation: "Laylat al-Qadr is in the odd nights of the last ten.",
      },
    ],
    keyTakeaway:
      "Friday is the best day, but it is a reminder to prepare for the Hour, not the only day to be Muslim.",
    sourceTranscript: "HAD 102 · Module 7 (2026-2/HAD)",
  },
  {
    id: 8,
    lessonId: 8,
    title: "The Best in Repaying Debts",
    slug: "module-8",
    url: "",
    summary:
      "Module 8 studies Hadith 35: the best of you are those best in repaying debts. It explains the seriousness of debt, the conditions for borrowing, the duties of creditors and employers, practical steps for debtors, rules for recording loans, the difference between riba and voluntary extra, and rulings on bankruptcy, credit cards and shares.",
    learningSections: [
      {
        title: "Hadith 35 and its context",
        body: "Abu Hurayrah narrated (al-Bukhari, Muslim) that the Prophet ﷺ owed a man a camel of a certain age; only a better, older camel could be found, so he gave it: 'The best of you are those best in repaying debts.'",
      },
      {
        title: "The seriousness of debt",
        body: "Dayn is linked to humiliation and the debtor is like a prisoner. A martyr killed three times would not enter Paradise until his debt was paid. The Prophet ﷺ refused the funeral prayer for a man owing two dinars until Abu Qatadah paid them, and sought refuge from heavy debt because the debtor lies and breaks promises.",
      },
      {
        title: "Conditions for borrowing",
        body: "Borrow only in necessity, with a genuine intention to repay, a realistic means to repay, and for a permissible purpose. Allah repays for the one who intends to repay; but one who had the means and delayed is still a non-payer. Debt also lets powerful nations control poorer ones.",
      },
      {
        title: "Creditors and employers",
        body: "Give respite to a debtor in hardship, and remitting it is better (2:280). A merchant who wrote off the debts of the poor was forgiven. Allah is the opponent of one who withholds a worker's wage: 'Give the worker his wage before his sweat dries.'",
      },
      {
        title: "Practical steps for debtors",
        body: "Be patient and see it as a test; cut spending and sell what you do not need, even at a loss; face your creditors honestly; trust Allah (65:2–3) and use the Prophetic du'as against worry and debt.",
      },
      {
        title: "Rules and modern questions",
        body: "Write debts down with witnesses and a fixed term (2:282). Extra repaid voluntarily is not riba; extra stipulated by the lender is. Bankruptcy does not clear debt before Allah; credit cards only in necessity; debit cards are fine; speculative trading is gambling; shares in companies with interest-based capital are haram.",
      },
    ],
    objectives: [
      "Explain hadith 35 and its context.",
      "Explain the seriousness of debt.",
      "Explain conditions for borrowing.",
    ],
    coreTerms: ["Dayn", "Riba", "Darurah", "Respite", "Fixed term"],
    misconception:
      "Paying back more than you borrowed is not automatically riba: riba is the extra stipulated in the contract, while an unstipulated better repayment is praised.",
    comparison: {
      title: "Riba versus generous repayment",
      columns: ["Case", "Stipulated?", "Ruling"],
      rows: [
        ["Lend $10, contract says return $15", "Yes", "Riba, haram"],
        ["Prophet ﷺ returns an older, better camel", "No", "Praiseworthy: best in repaying"],
        ["Delaying payment to force a discount", "Pressure tactic", "Evil and sinful"],
      ],
    },
    workedCase: {
      title: "A debtor who cannot pay",
      prompt: "A man borrowed with good intention, then lost his job. What should he do?",
      analysis:
        "He should be patient, cut his spending and sell luxuries even at a loss, go to his creditors honestly and ask for time, and turn to Allah with the du'as taught for debt. Allah repays for the one who sincerely intends to repay.",
      principle:
        "Honesty, reduced spending and reliance on Allah are the Prophetic path out of debt.",
    },
    keywords: [
      "hadith",
      "context",
      "seriousness",
      "debt",
      "conditions",
      "borrowing",
      "creditors",
      "employers",
    ],
    cards: [
      {
        id: "had102-08-card-1",
        front: "What was the context of 'the best of you are best in repaying debts'?",
        back: "The Prophet ﷺ repaid a camel with an older, more valuable one.",
        source: "HAD 102 · Module 8 (2026-2/HAD)",
        tags: ["had102", "module-8"],
      },
      {
        id: "had102-08-card-2",
        front: "Why is the debtor compared to a prisoner?",
        back: "Dayn is linked to humiliation; the debtor is detained by his debt.",
        source: "HAD 102 · Module 8 (2026-2/HAD)",
        tags: ["had102", "module-8"],
      },
      {
        id: "had102-08-card-3",
        front: "Who paid the two dinars so the Prophet ﷺ would pray the funeral?",
        back: "Abu Qatadah.",
        source: "HAD 102 · Module 8 (2026-2/HAD)",
        tags: ["had102", "module-8"],
      },
      {
        id: "had102-08-card-4",
        front: "Why did the Prophet ﷺ seek refuge from heavy debt?",
        back: "The indebted man lies when he speaks and breaks his promises.",
        source: "HAD 102 · Module 8 (2026-2/HAD)",
        tags: ["had102", "module-8"],
      },
      {
        id: "had102-08-card-5",
        front: "What did 'Umar say about debt?",
        back: "It begins with worry and ends with war.",
        source: "HAD 102 · Module 8 (2026-2/HAD)",
        tags: ["had102", "module-8"],
      },
      {
        id: "had102-08-card-6",
        front: "What are the three conditions for taking a loan?",
        back: "Intention to repay, ability to repay, and a permissible purpose.",
        source: "HAD 102 · Module 8 (2026-2/HAD)",
        tags: ["had102", "module-8"],
      },
      {
        id: "had102-08-card-7",
        front: "What does 2:280 instruct creditors?",
        back: "Give respite to one in hardship; remitting it as charity is better.",
        source: "HAD 102 · Module 8 (2026-2/HAD)",
        tags: ["had102", "module-8"],
      },
      {
        id: "had102-08-card-8",
        front: "How soon must a worker be paid?",
        back: "Before his sweat dries (Ibn Majah).",
        source: "HAD 102 · Module 8 (2026-2/HAD)",
        tags: ["had102", "module-8"],
      },
      {
        id: "had102-08-card-9",
        front: "What does 2:282 require for loans?",
        back: "Write them down with witnesses and a fixed term.",
        source: "HAD 102 · Module 8 (2026-2/HAD)",
        tags: ["had102", "module-8"],
      },
      {
        id: "had102-08-card-10",
        front: "Does bankruptcy clear a debt before Allah?",
        back: "No; it is legal but the debt remains owed before Allah.",
        source: "HAD 102 · Module 8 (2026-2/HAD)",
        tags: ["had102", "module-8"],
      },
    ],
    quiz: [
      {
        id: "had102-08-q1",
        question: "What did the Prophet ﷺ give when repaying the camel?",
        options: [
          "The exact same camel",
          "Nothing, he asked for respite",
          "Money instead of a camel",
          "An older, more valuable camel",
        ],
        correct: 3,
        explanation: "No camel of the same age was found, so he gave a better one.",
      },
      {
        id: "had102-08-q2",
        question: "Which is NOT one of the three conditions for borrowing?",
        options: [
          "The lender must be Muslim",
          "Ability to repay",
          "Intention to repay",
          "A permissible purpose",
        ],
        correct: 0,
        explanation: "The three conditions are intention, ability and permissible purpose.",
      },
      {
        id: "had102-08-q3",
        question: "When is extra repayment riba?",
        options: [
          "Whenever any extra is given",
          "When it is stipulated by the lender",
          "Never",
          "Only above 10%",
        ],
        correct: 1,
        explanation: "Unstipulated extra given voluntarily is allowed and praised.",
      },
      {
        id: "had102-08-q4",
        question: "What does the hadith qudsi say about withholding a worker's wage?",
        options: [
          "Allah will be his opponent on Judgment Day",
          "It voids his prayer",
          "It is a minor sin",
          "It is allowed for a month",
        ],
        correct: 0,
        explanation: "Allah opposes the one who hires a worker and withholds his wage.",
      },
      {
        id: "had102-08-q5",
        question: "What is the ruling on credit cards in the lecture?",
        options: [
          "Better than debit cards",
          "Allowed if paid automatically",
          "Only to the degree of necessity",
          "Always allowed",
        ],
        correct: 2,
        explanation: "Credit cards extend credit even when funds run out; debit cards are fine.",
      },
      {
        id: "had102-08-q6",
        question: "May someone with debts go to Hajj?",
        options: [
          "Yes if no instalment falls due before return, otherwise with the creditor's permission",
          "Yes, debts do not matter",
          "Only for 'Umrah",
          "Never",
        ],
        correct: 0,
        explanation: "Using money that is due to others destroys the reward of Hajj.",
      },
    ],
    keyTakeaway:
      "Avoid debt except in real need, borrow only with intention and ability to repay, and repay generously.",
    sourceTranscript: "HAD 102 · Module 8 (2026-2/HAD)",
  },
  {
    id: 9,
    lessonId: 9,
    title: "The Best Deed: Faith in Allah Alone",
    slug: "module-9",
    url: "",
    summary:
      "Module 9 studies Hadith 39: the best deed is faith in Allah alone, then jihad, then an accepted Hajj. It explains faith as a deed of the heart, defends the logic of belief in God through the design and first-cause arguments, rejects Freud's theory, and answers the problem of evil through the story of Musa and Khidr.",
    learningSections: [
      {
        title: "Hadith 39",
        body: "Ma'iz narrated (Ahmad): the best deed is faith in Allah alone, then jihad, then an accepted Hajj. In 'Amr ibn al-'As's narration the Prophet ﷺ added soft speech, generous feeding, tolerance and good manners, and when asked for one word said: 'Do not blame Allah for your plight.'",
      },
      {
        title: "Faith as a deed",
        body: "Deeds include actions of the heart such as love, hatred for Allah's sake, fear and trust. The greatest is belief in Allah's oneness, the one question asked at our creation: 'Am I not your Lord?' (7:172). Saying la ilaha illallah sincerely leads to Paradise.",
      },
      {
        title: "Belief in God is logical",
        body: "The founders of logic, Plato and Aristotle, argued for God. Plato argued from design (the Qur'an points to the camel, 88:17). Aristotle argued for a first cause, like the hand that pushes the first domino, so 'who created God?' misunderstands God. 52:35–36 asks whether people were created from nothing or created themselves.",
      },
      {
        title: "Chance cannot explain design",
        body: "If everything came by accident we would see mostly chaos with rare design, yet design is everywhere. Paint thrown at a wall never makes the Mona Lisa; monkeys will not type the Qur'an. Deniers know the truth within themselves (27:14).",
      },
      {
        title: "Belief is natural",
        body: "Every civilisation believed in a main God. Freud's Oedipus story of how belief began is imagination, and origins cannot be argued from structures (rhinoceros beetle, sea horse). V.S. Ramachandran's research found the brain is 'hard-wired' for belief (Sunday Times, 1997).",
      },
      {
        title: "The problem of evil",
        body: "Many atheists lost faith after a tragedy. Zoroastrians made two gods; Islam teaches that nothing Allah permits is purely evil (2:216). Khidr's boat shows good we later see; the boy shows good we see only in the Hereafter. Shaytan exists for the good he inadvertently causes: repentance.",
      },
    ],
    objectives: [
      "Explain hadith 39.",
      "Explain faith as a deed.",
      "Explain belief in God is logical.",
    ],
    coreTerms: [
      "Deeds of the heart",
      "Fitrah",
      "Design argument",
      "First cause",
      "Problem of evil",
    ],
    misconception:
      "Belief in God is not blind faith opposed to reason: the founders of logic argued for God, and it is the claim that design arises from pure chance that is illogical.",
    comparison: {
      title: "Arguments for God in Module 9",
      columns: ["Argument", "Who", "Qur'anic parallel"],
      rows: [
        ["Design implies a Designer", "Plato", "88:17, the camel"],
        ["A first, uncaused cause", "Aristotle", "52:35–36"],
        ["Belief is inborn", "Anthropologists; Ramachandran", "7:172, the covenant"],
      ],
    },
    workedCase: {
      title: "'God, why did you take my calf?'",
      prompt:
        "A girl's calf is culled during foot-and-mouth disease and her parents cannot explain why God allowed it. How would Module 9 answer?",
      analysis:
        "Allah created everything and nothing happens without His permission, but nothing He permits is purely evil. Like Khidr's acts, some harms reveal their good in this life and some only in the Hereafter. Believers extrapolate from the good they can see to trust the good they cannot.",
      principle:
        "The problem of evil is answered by Allah's wisdom, not by denying Allah or inventing a second god.",
    },
    keywords: ["hadith", "faith", "deed", "belief", "logical", "chance", "cannot", "explain"],
    cards: [
      {
        id: "had102-09-card-1",
        front: "What is the full text of Hadith 39?",
        back: "The best deed is faith in Allah alone, then jihad, then an accepted Hajj.",
        source: "HAD 102 · Module 9 (2026-2/HAD)",
        tags: ["had102", "module-9"],
      },
      {
        id: "had102-09-card-2",
        front:
          "What 'one word' advice did the Prophet ﷺ give the man in 'Amr ibn al-'As's narration?",
        back: "Do not blame Allah for your plight.",
        source: "HAD 102 · Module 9 (2026-2/HAD)",
        tags: ["had102", "module-9"],
      },
      {
        id: "had102-09-card-3",
        front: "What is meant by deeds of the heart?",
        back: "Love, hatred for Allah's sake, fear and trust; faith is the greatest of them.",
        source: "HAD 102 · Module 9 (2026-2/HAD)",
        tags: ["had102", "module-9"],
      },
      {
        id: "had102-09-card-4",
        front: "Which verse describes the covenant 'Am I not your Lord?'",
        back: "Al-A'raf 7:172.",
        source: "HAD 102 · Module 9 (2026-2/HAD)",
        tags: ["had102", "module-9"],
      },
      {
        id: "had102-09-card-5",
        front: "What was Plato's argument for God?",
        back: "Design implies a designer.",
        source: "HAD 102 · Module 9 (2026-2/HAD)",
        tags: ["had102", "module-9"],
      },
      {
        id: "had102-09-card-6",
        front: "What was Aristotle's argument for God?",
        back: "A first cause outside the chain, like whoever pushes the first domino.",
        source: "HAD 102 · Module 9 (2026-2/HAD)",
        tags: ["had102", "module-9"],
      },
      {
        id: "had102-09-card-7",
        front: "Which verse asks if people were created from nothing or created themselves?",
        back: "At-Tur 52:35–36.",
        source: "HAD 102 · Module 9 (2026-2/HAD)",
        tags: ["had102", "module-9"],
      },
      {
        id: "had102-09-card-8",
        front: "What did V.S. Ramachandran's research suggest?",
        back: "The human brain is hard-wired for belief in God.",
        source: "HAD 102 · Module 9 (2026-2/HAD)",
        tags: ["had102", "module-9"],
      },
      {
        id: "had102-09-card-9",
        front: "What did Zoroastrians believe about evil?",
        back: "Two gods: Ahura Mazda (good) and Angra Mainyu (evil).",
        source: "HAD 102 · Module 9 (2026-2/HAD)",
        tags: ["had102", "module-9"],
      },
      {
        id: "had102-09-card-10",
        front: "Why did Allah create Shaytan, according to the lecture?",
        back: "For the good he inadvertently causes, chiefly repentance.",
        source: "HAD 102 · Module 9 (2026-2/HAD)",
        tags: ["had102", "module-9"],
      },
    ],
    quiz: [
      {
        id: "had102-09-q1",
        question: "According to Hadith 39, what follows faith in Allah alone?",
        options: [
          "Jihad, then an accepted Hajj",
          "Fasting, then charity",
          "Prayer, then zakah",
          "Hajj, then jihad",
        ],
        correct: 0,
        explanation: "Hajj mabrur excels other deeds like the distance between sunrise and sunset.",
      },
      {
        id: "had102-09-q2",
        question: "Which philosopher argued from design?",
        options: ["Aristotle", "Freud", "Plato", "Ramachandran"],
        correct: 2,
        explanation:
          "The Qur'an echoes it: 'Have they not looked at the camel, how it was created?'",
      },
      {
        id: "had102-09-q3",
        question: "What is the lecturer's reply to 'Who created God?'",
        options: [
          "God by definition is uncreated, the first cause",
          "The question is forbidden",
          "God created Himself",
          "Nobody knows",
        ],
        correct: 0,
        explanation: "Like dominoes, the chain needs someone who is not a domino to start it.",
      },
      {
        id: "had102-09-q4",
        question: "How does the lecturer judge Freud's theory of the origin of belief?",
        options: [
          "Partly correct",
          "Compatible with Islam",
          "Wild imagination without basis",
          "Proven science",
        ],
        correct: 2,
        explanation: "Origins cannot be argued from structures or children's behaviour.",
      },
      {
        id: "had102-09-q5",
        question: "What does Khidr damaging the boat illustrate?",
        options: [
          "An apparent evil whose good is seen in this life",
          "An abrogated ruling",
          "A forbidden act",
          "An evil with no good",
        ],
        correct: 0,
        explanation: "It saved the boat from a king seizing every good boat.",
      },
      {
        id: "had102-09-q6",
        question: "Why, according to Module 9, was Shaytan created?",
        options: [
          "Because Allah could not prevent him",
          "To test angels",
          "To be a second god",
          "For the good he inadvertently causes, such as repentance",
        ],
        correct: 3,
        explanation:
          "Adam's repentance after Shaytan's trick is one of the greatest acts of worship.",
      },
    ],
    keyTakeaway:
      "Belief in God is the logical, natural and greatest deed, and nothing Allah permits is purely evil.",
    sourceTranscript: "HAD 102 · Module 9 (2026-2/HAD)",
  },
  {
    id: 10,
    lessonId: 10,
    title: "Prayer: The Best of Deeds after Faith, and Guarding Wudu",
    slug: "module-10",
    url: "",
    summary:
      "Module 10 studies the hadith 'Adhere to uprightness… the best of your deeds is prayer, and only a believer guards his wudu.' It explains the unique status of salah, prayer built on gratitude, guarding wudu spiritually, the farewell prayer, teaching children, and why the sunnah prayers matter.",
    learningSections: [
      {
        title: "Uprightness and prayer",
        body: "'Abdullah ibn 'Amr narrated (Ibn Majah, hasan): adhere to uprightness though you will not manage every virtue; the best of your deeds is prayer; only a believer guards his wudu. The hadith admits our limits so we do not lose heart when we falter.",
      },
      {
        title: "The unique status of salah",
        body: "'The covenant between us and them is prayer; whoever abandons it has disbelieved.' Missed fasts, zakah or Hajj can be made up without disbelief, but abandoning prayer is called disbelief because it is the daily link to Allah. If salah passes, all passes.",
      },
      {
        title: "Prayer built on gratitude",
        body: "Real prayer is not made only in desperation; even atheists cry 'Oh God' in calamity. Salah opens with al-hamdu lillah, recognising Allah's favours, and is established for His remembrance (20:14). Things that make us forget Allah, like gambling and alcohol, are forbidden.",
      },
      {
        title: "Guarding wudu",
        body: "'No prayer without wudu, and no wudu without mentioning Allah's name.' Sins fall from each limb with the water. The spiritual aspect is primary, which is why tayammum with dust replaces water. Bismillah is the key to wudu, and wudu the key to salah.",
      },
      {
        title: "Praying with focus",
        body: "Pray a farewell prayer, as if it were your last, and remember death. The Prophet ﷺ gave away a distracting garment, so a plain prayer rug is best. Revive tahajjud, and 'pray as you have seen me pray'; he prayed on the minbar so all could see.",
      },
      {
        title: "Children, converts and sunnah prayers",
        body: "Command children to pray at seven and discipline them at ten. Converts should pray immediately after the shahadah. 'Aqimu as-salah' means five daily prayers, not Friday or Ramadan only. Sunnah prayers guard the fard and make up its errors.",
      },
    ],
    objectives: [
      "Explain uprightness and prayer.",
      "Explain the unique status of salah.",
      "Explain prayer built on gratitude.",
    ],
    coreTerms: ["Istiqamah", "Wudu", "Tayammum", "Farewell prayer", "Tahajjud"],
    misconception:
      "Prayer is not a ritual for moments of need: it is a daily covenant built on gratitude, and abandoning it is described as disbelief.",
    comparison: {
      title: "Salah compared with other pillars",
      columns: ["Pillar", "If missed", "Status"],
      rows: [
        ["Fasting", "Make up the day", "Not disbelief to miss"],
        ["Zakah", "Pay it later", "Not disbelief to delay"],
        ["Hajj", "Perform it later", "Not disbelief to delay"],
        ["Salah", "Abandoning it", "Called disbelief by the Prophet ﷺ"],
      ],
    },
    workedCase: {
      title: "Straight from the football pitch into prayer",
      prompt:
        "A young man rushes from a game into the congregation and finds his mind replaying the match. What does Module 10 advise?",
      analysis:
        "Wudu is meant to prepare the heart: say Bismillah sincerely, wash as the Prophet ﷺ did while reflecting on each limb's sins, and enter prayer as if it were a farewell prayer. Sunnah prayers before the fard also settle the mind.",
      principle: "Guarding wudu and praying a farewell prayer turn salah into the best of deeds.",
    },
    keywords: [
      "uprightness",
      "prayer",
      "unique",
      "status",
      "salah",
      "built",
      "gratitude",
      "guarding",
    ],
    cards: [
      {
        id: "had102-10-card-1",
        front: "Who narrated 'the best of your deeds is prayer; only a believer guards his wudu'?",
        back: "'Abdullah ibn 'Amr (Ibn Majah 278, hasan).",
        source: "HAD 102 · Module 10 (2026-2/HAD)",
        tags: ["had102", "module-10"],
      },
      {
        id: "had102-10-card-2",
        front: "What is 'the covenant between us and them'?",
        back: "The prayer; whoever abandons it has disbelieved (at-Tirmidhi 2621).",
        source: "HAD 102 · Module 10 (2026-2/HAD)",
        tags: ["had102", "module-10"],
      },
      {
        id: "had102-10-card-3",
        front: "How is a forgotten prayer expiated?",
        back: "Pray it when you remember; there is no other expiation.",
        source: "HAD 102 · Module 10 (2026-2/HAD)",
        tags: ["had102", "module-10"],
      },
      {
        id: "had102-10-card-4",
        front: "What is required before wudu according to Sa'id ibn Zayd's narration?",
        back: "Mentioning Allah's name (Bismillah).",
        source: "HAD 102 · Module 10 (2026-2/HAD)",
        tags: ["had102", "module-10"],
      },
      {
        id: "had102-10-card-5",
        front: "How does tayammum show wudu is primarily spiritual?",
        back: "Wiping with dust would be illogical if physical cleaning were the main point.",
        source: "HAD 102 · Module 10 (2026-2/HAD)",
        tags: ["had102", "module-10"],
      },
      {
        id: "had102-10-card-6",
        front: "What three pieces of advice were given to the man who asked for something concise?",
        back: "Pray a farewell prayer, say nothing you must apologise for, and give up hope in what people have.",
        source: "HAD 102 · Module 10 (2026-2/HAD)",
        tags: ["had102", "module-10"],
      },
      {
        id: "had102-10-card-7",
        front: "What did the Prophet ﷺ do with a garment that distracted him?",
        back: "He gave it away after the prayer.",
        source: "HAD 102 · Module 10 (2026-2/HAD)",
        tags: ["had102", "module-10"],
      },
      {
        id: "had102-10-card-8",
        front: "At what ages are children commanded and disciplined for prayer?",
        back: "Command at seven, discipline at ten, and separate their beds.",
        source: "HAD 102 · Module 10 (2026-2/HAD)",
        tags: ["had102", "module-10"],
      },
      {
        id: "had102-10-card-9",
        front: "What does 'aqimu as-salah' require?",
        back: "Establishing all five daily prayers, not just praying sometimes.",
        source: "HAD 102 · Module 10 (2026-2/HAD)",
        tags: ["had102", "module-10"],
      },
      {
        id: "had102-10-card-10",
        front: "What is the function of sunnah prayers?",
        back: "They guard the fard and make up for its deficiencies.",
        source: "HAD 102 · Module 10 (2026-2/HAD)",
        tags: ["had102", "module-10"],
      },
    ],
    quiz: [
      {
        id: "had102-10-q1",
        question: "Why does the hadith admit 'you will not be able to do every virtue'?",
        options: [
          "So we can skip deeds",
          "To excuse missing prayer",
          "So we are not disheartened when we falter",
          "To reduce the number of prayers",
        ],
        correct: 2,
        explanation: "Knowing our limits keeps us striving.",
      },
      {
        id: "had102-10-q2",
        question: "Which pillar's abandonment did the Prophet ﷺ call disbelief?",
        options: ["Salah", "Fasting", "Hajj", "Zakah"],
        correct: 0,
        explanation: "'The covenant between us and them is the prayer.'",
      },
      {
        id: "had102-10-q3",
        question: "What is the key to wudu, per Module 10?",
        options: [
          "Using warm water",
          "Washing three times",
          "Saying Bismillah",
          "Facing the qiblah",
        ],
        correct: 2,
        explanation: "Bismillah is the key to wudu; wudu is the key to salah.",
      },
      {
        id: "had102-10-q4",
        question: "Why does tayammum use dust?",
        options: [
          "It is available everywhere and the cleansing is symbolic",
          "It is only for travellers",
          "It was a pre-Islamic custom",
          "Dust is cleaner than water",
        ],
        correct: 0,
        explanation: "The spiritual aspect of purification is primary.",
      },
      {
        id: "had102-10-q5",
        question: "What is the best prayer rug, according to the lecture?",
        options: [
          "One from Makkah",
          "A silk one",
          "One with the Ka'bah on it",
          "A plain one with no design",
        ],
        correct: 3,
        explanation: "Designs distract the mind during prayer.",
      },
      {
        id: "had102-10-q6",
        question: "When should a new Muslim start praying?",
        options: [
          "After one year",
          "After learning Arabic",
          "After memorising the Qur'an",
          "Immediately after the shahadah",
        ],
        correct: 3,
        explanation: "Salah comes right after the shahadah.",
      },
    ],
    keyTakeaway:
      "Salah is the deciding deed, and it starts with a wudu performed consciously as the Prophet ﷺ did it.",
    sourceTranscript: "HAD 102 · Module 10 (2026-2/HAD)",
  },
  {
    id: 11,
    lessonId: 11,
    title: "The Most Beloved Deeds: Consistency, Even if Small",
    slug: "module-11",
    url: "",
    summary:
      "Module 11 studies 'A'ishah's report that the most beloved deed was the one done consistently. It explains why the Prophet's statement takes precedence over his practice, the priority of fard, the value of sunnah prayers and voluntary fasts, Qur'an reading, adhkar, istighfar, charity, secret deeds, and the signs that a deed is accepted.",
    learningSections: [
      {
        title: "Consistency",
        body: "'A'ishah narrated (al-Bukhari 6462) that the most beloved deed to the Prophet ﷺ was the one done continuously and regularly. 'Do not be like so-and-so who prayed at night and then stopped.' 'A'ishah narrated almost a quarter of the Shari'ah.",
      },
      {
        title: "Statement over practice",
        body: "When the Prophet's word and deed seem to conflict, follow his word, because his deed may be a dispensation or special to him. He prayed after 'Asr to make up a missed sunnah, yet told us not to; he allowed only four wives though he had more.",
      },
      {
        title: "Fard first, then extras",
        body: "Establish neglected obligations before voluntary acts. The sunnah prayers around the fard prepare focus and make up its deficiencies. Twelve sunnah rak'ahs a day earn a house in Paradise (Umm Habibah).",
      },
      {
        title: "Voluntary fasting and Qur'an",
        body: "Fast Mondays and Thursdays, the white days (13th–15th), and six days of Shawwal, which with Ramadan equals a year. The Companions finished the Qur'an weekly; four pages after each prayer completes it monthly. Read with reflection and pronounce adhkar correctly.",
      },
      {
        title: "Praise and forgiveness",
        body: "Ibn Taymiyyah: if the garment is clean, perfume is better; if dirty, soap. Tasbih is the perfume of the righteous; istighfar is the soap of sinners. Allah descends in the last third of the night offering to answer, give and forgive.",
      },
      {
        title: "Charity, secret deeds and acceptance",
        body: "A smile, enjoining good, guiding the lost and removing harm are charity. Keep a secret store of good deeds for legitimate tawassul. Signs of acceptance: more good deeds follow (94:5–7), joy in good and regret for sin, and fear that it was not accepted.",
      },
    ],
    objectives: [
      "Explain consistency.",
      "Explain statement over practice.",
      "Explain fard first, then extras.",
    ],
    coreTerms: ["Consistency", "Fard", "Nafl", "Istighfar", "Tawassul"],
    misconception:
      "The Prophet's practice does not override his explicit statement: his practice may be a special dispensation, so his command is followed.",
    comparison: {
      title: "Legitimate and illegitimate tawassul",
      columns: ["Type", "Example", "Ruling"],
      rows: [
        [
          "By one's own sincere deed",
          "O Allah, by the deed I did only for You, help me",
          "Legitimate",
        ],
        [
          "By the Prophet's status",
          "By the status of the Prophet, grant me…",
          "Rejected in the lecture",
        ],
      ],
    },
    workedCase: {
      title: "Busy with nafl, neglecting fard",
      prompt:
        "Someone fasts every Monday and Thursday but often misses Fajr. How does Module 11 advise them?",
      analysis:
        "The fard has priority: neglecting it is sinful, while nafl is extra. They should first establish Fajr and the other obligations, then build voluntary deeds on that base, keeping them consistent even if small.",
      principle: "Build on the fard; consistency in small extras comes after.",
    },
    keywords: ["consistency", "statement", "over", "practice", "fard", "first", "then", "extras"],
    cards: [
      {
        id: "had102-11-card-1",
        front: "What deed was most beloved to the Prophet ﷺ according to 'A'ishah?",
        back: "The one done continuously and regularly, even if small.",
        source: "HAD 102 · Module 11 (2026-2/HAD)",
        tags: ["had102", "module-11"],
      },
      {
        id: "had102-11-card-2",
        front: "How much of the Shari'ah did 'A'ishah narrate, per the lecture?",
        back: "Almost a quarter.",
        source: "HAD 102 · Module 11 (2026-2/HAD)",
        tags: ["had102", "module-11"],
      },
      {
        id: "had102-11-card-3",
        front: "When word and practice conflict, which do we follow?",
        back: "His statement, because his practice may be a dispensation or special to him.",
        source: "HAD 102 · Module 11 (2026-2/HAD)",
        tags: ["had102", "module-11"],
      },
      {
        id: "had102-11-card-4",
        front: "What is promised for twelve voluntary rak'ahs a day?",
        back: "A house in Paradise (Umm Habibah).",
        source: "HAD 102 · Module 11 (2026-2/HAD)",
        tags: ["had102", "module-11"],
      },
      {
        id: "had102-11-card-5",
        front: "What does fasting six days of Shawwal after Ramadan equal?",
        back: "Fasting the whole year.",
        source: "HAD 102 · Module 11 (2026-2/HAD)",
        tags: ["had102", "module-11"],
      },
      {
        id: "had102-11-card-6",
        front: "What are the white days?",
        back: "The 13th, 14th and 15th of the lunar month.",
        source: "HAD 102 · Module 11 (2026-2/HAD)",
        tags: ["had102", "module-11"],
      },
      {
        id: "had102-11-card-7",
        front: "What was Ibn Taymiyyah's answer on tasbih versus istighfar?",
        back: "Clean garment: perfume (tasbih); dirty garment: soap (istighfar).",
        source: "HAD 102 · Module 11 (2026-2/HAD)",
        tags: ["had102", "module-11"],
      },
      {
        id: "had102-11-card-8",
        front: "When does Allah descend to the lowest heaven?",
        back: "In the last third of the night.",
        source: "HAD 102 · Module 11 (2026-2/HAD)",
        tags: ["had102", "module-11"],
      },
      {
        id: "had102-11-card-9",
        front: "Name three forms of charity in Abu Dharr's hadith.",
        back: "Smiling, guiding the lost, removing a rock or thorn from the road (also enjoining good, helping the poorly sighted, sharing water).",
        source: "HAD 102 · Module 11 (2026-2/HAD)",
        tags: ["had102", "module-11"],
      },
      {
        id: "had102-11-card-10",
        front: "Give two signs that a deed has been accepted.",
        back: "More good deeds follow it, and the doer fears it may not be accepted.",
        source: "HAD 102 · Module 11 (2026-2/HAD)",
        tags: ["had102", "module-11"],
      },
    ],
    quiz: [
      {
        id: "had102-11-q1",
        question: "Which deed was most beloved to the Prophet ﷺ?",
        options: [
          "The longest deed",
          "One done regularly, even if small",
          "A deed done once in Ramadan",
          "A deed seen by many",
        ],
        correct: 1,
        explanation: "Consistency is what Allah loves most.",
      },
      {
        id: "had102-11-q2",
        question: "Why do we follow the Prophet's statement over his practice when they conflict?",
        options: [
          "His practice may be a dispensation special to him",
          "Practice was abrogated by the Companions",
          "His practice was always weak",
          "Statements are easier",
        ],
        correct: 0,
        explanation: "For example, praying after 'Asr and marrying more than four.",
      },
      {
        id: "had102-11-q3",
        question: "What is the reward for twelve voluntary rak'ahs a day?",
        options: [
          "Exemption from zakah",
          "A house in Paradise",
          "A palace in this world",
          "Forgiveness of a year",
        ],
        correct: 1,
        explanation: "Narrated by Umm Habibah.",
      },
      {
        id: "had102-11-q4",
        question: "According to Ibn Taymiyyah, which is better for a person with many sins?",
        options: [
          "Seeking forgiveness (istighfar)",
          "Silence",
          "Fasting",
          "Glorification (tasbih)",
        ],
        correct: 0,
        explanation: "Istighfar is the soap for a dirty garment.",
      },
      {
        id: "had102-11-q5",
        question: "Which is a sign that a good deed has been accepted?",
        options: [
          "It is followed by a major sin",
          "The doer feels certain it was accepted",
          "People praise it",
          "It is followed by more good deeds",
        ],
        correct: 3,
        explanation: "94:5–7 and the lecturer's list of signs.",
      },
      {
        id: "had102-11-q6",
        question: "Which tawassul does the lecturer describe as legitimate?",
        options: [
          "Asking by the Ka'bah",
          "Asking a saint to intercede",
          "Asking by the status of the Prophet ﷺ",
          "Asking Allah by a sincere deed you did for Him",
        ],
        correct: 3,
        explanation: "Like the three men in the cave.",
      },
    ],
    keyTakeaway:
      "Small deeds done consistently, starting from the fard, build iman and show that a deed has been accepted.",
    sourceTranscript: "HAD 102 · Module 11 (2026-2/HAD)",
  },
  {
    id: 12,
    lessonId: 12,
    title: "Hadith 41: Regular Small Deeds, and Beware of Small Sins",
    slug: "module-12",
    url: "",
    summary:
      "Module 12 develops Hadith 41, 'The deeds Allah loves most are those done regularly even if small', into a method: avoid extremes and burnout, plan small consistent deeds built on the fard, use voluntary prayers and fasts, read the Qur'an with reflection, seek forgiveness, give secret charity, and beware of scorned small sins.",
    learningSections: [
      {
        title: "A method of consistency",
        body: "Hadith 41 ('A'ishah): the deeds Allah loves most are those done regularly even if small. Doing a lot then nothing is useless. The Prophet ﷺ led night prayer in Ramadan for three nights and stopped on the fourth lest it become obligatory.",
      },
      {
        title: "Against extremes",
        body: "Three men vowed to fast every day, pray all night and never marry. The Prophet ﷺ said he fasts and breaks his fast, prays and sleeps, and marries, and 'whoever turns away from my Sunnah is not of me.' New Muslims should start with the basics, and good intentions need a plan.",
      },
      {
        title: "Voluntary prayers",
        body: "On Judgment Day the obligatory is weighed first and voluntary acts fill its gaps; sunnah before the fard also helps focus. Pray two rak'ahs on entering the masjid; the Prophet ﷺ stopped the khutbah to order this. Begin with the two before Fajr, which he never abandoned.",
      },
      {
        title: "Voluntary fasting",
        body: "Fasting is a way of life: Ramadan plus six of Shawwal equals 360 days. Fast Mondays (he was born on a Monday: honour it his way rather than through mawlid) and Thursdays, the white days, 'Arafah and 'Ashura'.",
      },
      {
        title: "Qur'an, tasbih and istighfar",
        body: "Read with reflection (47:24) beyond Ramadan. Glorify and seek forgiveness (110:3; 71:10–12), say astaghfirullah between the prostrations, and seek forgiveness in tahajjud, which is free of showing off.",
      },
      {
        title: "Secret deeds and small sins",
        body: "Secret charity cures riya' (2:271); az-Zubayr advised secret good deeds to balance secret sins; 'Ali ibn al-Husayn secretly supported families of Madinah. 'Beware of scorned sins': like twigs gathered into a bonfire, small sins accumulate.",
      },
    ],
    objectives: [
      "Explain a method of consistency.",
      "Explain against extremes.",
      "Explain voluntary prayers.",
    ],
    coreTerms: ["Hadith 41", "Tahiyyat al-masjid", "Riya'", "Secret charity", "Scorned sins"],
    misconception:
      "Small sins are not harmless: the Prophet ﷺ compared them to twigs that together make a bonfire, just as small good deeds build a foundation.",
    comparison: {
      title: "Small deeds and small sins",
      columns: ["Type", "How it grows", "Evidence"],
      rows: [
        ["Small regular good deed", "Builds a solid foundation", "Hadith 41"],
        ["Small scorned sin", "Twigs gathered into a bonfire", "'Beware of scorned sins'"],
      ],
    },
    workedCase: {
      title: "The new Muslim who burns out",
      prompt:
        "A new Muslim is given a full schedule of sunnah prayers, night prayer and Arabic lessons, and within months stops praying. What does Module 12 recommend?",
      analysis:
        "Teach the basics first, establish the five prayers, and build gradually with a plan. Overloading leads to burnout and abandonment, while consistency is easier from small beginnings.",
      principle: "Start small, stay consistent, then build.",
    },
    keywords: [
      "method",
      "consistency",
      "against",
      "extremes",
      "voluntary",
      "prayers",
      "fasting",
      "quran",
    ],
    cards: [
      {
        id: "had102-12-card-1",
        front: "State Hadith 41.",
        back: "The deeds Allah loves most are those done regularly, even if small ('A'ishah).",
        source: "HAD 102 · Module 12 (2026-2/HAD)",
        tags: ["had102", "module-12"],
      },
      {
        id: "had102-12-card-2",
        front: "Why did the Prophet ﷺ stop leading Ramadan night prayer after three nights?",
        back: "So that it would not become obligatory on the people.",
        source: "HAD 102 · Module 12 (2026-2/HAD)",
        tags: ["had102", "module-12"],
      },
      {
        id: "had102-12-card-3",
        front: "What did the Prophet ﷺ say to the three men who vowed extremes?",
        back: "I fast and break my fast, pray and sleep, and marry; whoever turns from my Sunnah is not of me.",
        source: "HAD 102 · Module 12 (2026-2/HAD)",
        tags: ["had102", "module-12"],
      },
      {
        id: "had102-12-card-4",
        front: "What should a person do on entering the masjid?",
        back: "Pray two rak'ahs before sitting (tahiyyat al-masjid).",
        source: "HAD 102 · Module 12 (2026-2/HAD)",
        tags: ["had102", "module-12"],
      },
      {
        id: "had102-12-card-5",
        front: "Which two rak'ahs did the Prophet ﷺ never abandon?",
        back: "The two before Fajr, whether travelling or resident.",
        source: "HAD 102 · Module 12 (2026-2/HAD)",
        tags: ["had102", "module-12"],
      },
      {
        id: "had102-12-card-6",
        front: "How does the lecturer suggest honouring the Prophet's birth?",
        back: "By fasting every Monday, as he did.",
        source: "HAD 102 · Module 12 (2026-2/HAD)",
        tags: ["had102", "module-12"],
      },
      {
        id: "had102-12-card-7",
        front: "What is the reward for fasting 'Ashura'?",
        back: "A day of special reward; fast it with the day before or after (10 Muharram).",
        source: "HAD 102 · Module 12 (2026-2/HAD)",
        tags: ["had102", "module-12"],
      },
      {
        id: "had102-12-card-8",
        front: "What did az-Zubayr ibn al-'Awwam advise?",
        back: "Create secret righteous deeds to balance your secret sins.",
        source: "HAD 102 · Module 12 (2026-2/HAD)",
        tags: ["had102", "module-12"],
      },
      {
        id: "had102-12-card-9",
        front: "Who secretly supported families in Madinah until his death?",
        back: "'Ali ibn al-Husayn.",
        source: "HAD 102 · Module 12 (2026-2/HAD)",
        tags: ["had102", "module-12"],
      },
      {
        id: "had102-12-card-10",
        front: "Explain the parable of scorned sins.",
        back: "Each person brings a twig, and together they make a bonfire: small sins accumulate.",
        source: "HAD 102 · Module 12 (2026-2/HAD)",
        tags: ["had102", "module-12"],
      },
    ],
    quiz: [
      {
        id: "had102-12-q1",
        question: "Why did the Prophet ﷺ not continue leading Ramadan night prayer every night?",
        options: [
          "He did not want it to become obligatory",
          "The masjid was too small",
          "He was travelling",
          "It was abrogated",
        ],
        correct: 0,
        explanation: "He feared it would become an obligation people could not fulfil.",
      },
      {
        id: "had102-12-q2",
        question: "What was the Prophet's response to the three men who vowed extremes?",
        options: [
          "They will be rewarded double",
          "Fasting daily is best",
          "Whoever turns away from my Sunnah is not of me",
          "Only celibacy is extreme",
        ],
        correct: 2,
        explanation:
          "He followed a moderate path of fasting and eating, praying and sleeping, and marriage.",
      },
      {
        id: "had102-12-q3",
        question: "Which sunnah prayer is the best to start with, per the lecture?",
        options: ["The two rak'ahs before Fajr", "Duha", "Tahajjud", "The four after 'Isha'"],
        correct: 0,
        explanation: "He never abandoned them, travelling or resident.",
      },
      {
        id: "had102-12-q4",
        question: "How does Ramadan plus six of Shawwal equal a year?",
        options: [
          "It is 36 days in total",
          "Shawwal is double reward",
          "It is a symbolic number",
          "Each deed is multiplied by ten: 300 + 60 = 360",
        ],
        correct: 3,
        explanation: "Thirty days times ten plus six days times ten.",
      },
      {
        id: "had102-12-q5",
        question: "What does secret charity help to cure, according to Module 12?",
        options: ["Anger", "Laziness", "Debt", "Riya' (showing off)"],
        correct: 3,
        explanation: "Deeds done to impress others lose their value.",
      },
      {
        id: "had102-12-q6",
        question: "What does the 'twigs' parable warn against?",
        options: [
          "Collecting firewood",
          "Travelling in caravans",
          "Belittling small sins",
          "Cooking without fire",
        ],
        correct: 2,
        explanation: "'Beware of scorned sins.'",
      },
    ],
    keyTakeaway:
      "Build a foundation of regular small deeds, and do not belittle small sins, because both accumulate.",
    sourceTranscript: "HAD 102 · Module 12 (2026-2/HAD)",
  },
  {
    id: 13,
    lessonId: 13,
    title: "The Hadith of the Awliya': Becoming Beloved to Allah",
    slug: "module-13",
    url: "",
    summary:
      "Module 13 explains the hadith qudsi of the awliya': Allah declares war on those hostile to His close friends, who draw near first by the obligatory and then by voluntary deeds until He loves them. It defines the wali by iman and taqwa, stresses fard before sunnah, and refutes Sufi readings: miracle-working saints, a saint hierarchy, and the soul's union with God.",
    learningSections: [
      {
        title: "The hadith qudsi",
        body: "Abu Hurayrah narrated (al-Bukhari): Allah declares war on whoever is hostile to His wali. Nothing brings His servant nearer than what He made obligatory, and he keeps drawing near through voluntary deeds until Allah loves him; then He becomes his hearing, sight, hand and foot, answers his request and protects him.",
      },
      {
        title: "Who is a wali?",
        body: "Wali means close friend or ally; it is used for Allah, Shaytan, an heir and a marriage guardian. 10:62–63 defines the awliya' as those who believe and have taqwa. They are not overcome by fear or grief (3:173), though they may feel them.",
      },
      {
        title: "How Allah's love is earned",
        body: "There are no short cuts: first the fard, then consistent nafl, which also repairs the fard's deficiencies. 'I become his hearing…' means he hears, sees, takes and walks only toward what pleases Allah: he turns from vain talk (25:63) and lowers his gaze.",
      },
      {
        title: "Death and fard before sunnah",
        body: "The believer's soul leaves like water from a waterskin, the disbeliever's like silk torn from thorns. 'When the iqamah is called there is no prayer but the obligatory' (Muslim 710). Do not put taraweeh before Fajr or 'Umrah before an affordable Hajj.",
      },
      {
        title: "The Sufi reading",
        body: "Sufis read wali as a saint marked by miracles, with fables like the infant 'Abd al-Qadir al-Jilani refusing milk in Ramadan. They hold a hierarchy from 300 Akhyar up to the Qutb and the Ghawth, call on 'Abd al-Qadir for help, and Shaykh Nazim claimed his followers' books are closed. Rosaries and mawlid were borrowed from Christianity.",
      },
      {
        title: "The soul is created, not divine",
        body: "Al-Hallaj claimed 'I am the Truth'. But the soul is created by Allah's command (17:85). 'My spirit' honours Adam's soul as 'Allah's camel' and 'Allah's house' honour theirs, and as Allah called the Prophet's throw at Badr His own (8:17). Only Allah is without beginning. Love of Allah requires following the Prophet ﷺ (3:31).",
      },
    ],
    objectives: [
      "Explain the hadith qudsi.",
      "Explain who is a wali?.",
      "Explain how Allah's love is earned.",
    ],
    coreTerms: ["Wali", "Awliya'", "Taqwa", "Karamat", "Hulul / union"],
    misconception:
      "'I become his hearing and sight' does not mean the servant unites with God; it means he uses his faculties only in what pleases Allah.",
    comparison: {
      title: "Wali: Qur'anic and Sufi understanding",
      columns: ["Aspect", "Qur'an and Sunnah", "Sufi claim"],
      rows: [
        ["Definition", "Believer with taqwa (10:62–63)", "Saint who performs miracles"],
        ["Path", "Fard, then consistent nafl", "Special states, chanting, hierarchy"],
        ["'His hearing and sight'", "Uses senses only for Allah", "Union with God"],
        ["Help in need", "Call on Allah alone", "'Ya 'Abd al-Qadir, save me'"],
      ],
    },
    workedCase: {
      title: "Praying the Fajr sunnah after the iqamah",
      prompt:
        "At Fajr, some worshippers enter after the iqamah and pray the two sunnah rak'ahs at the side while the congregation prays the fard. Is this correct?",
      analysis:
        "The Prophet ﷺ said that once the iqamah is given there is no prayer except the obligatory one (Muslim 710). The fard takes precedence; the missed sunnah can be prayed after Fajr, as the Prophet ﷺ approved by silence.",
      principle: "Never put a sunnah before the fard it is meant to serve.",
    },
    keywords: ["hadith", "qudsi", "wali", "allahs", "love", "earned", "death", "fard"],
    cards: [
      {
        id: "had102-13-card-1",
        front: "What type of hadith is the hadith of the awliya'?",
        back: "A hadith qudsi, narrated by Abu Hurayrah in al-Bukhari.",
        source: "HAD 102 · Module 13 (2026-2/HAD)",
        tags: ["had102", "module-13"],
      },
      {
        id: "had102-13-card-2",
        front: "What is the most beloved way to draw near to Allah in this hadith?",
        back: "What He has made obligatory.",
        source: "HAD 102 · Module 13 (2026-2/HAD)",
        tags: ["had102", "module-13"],
      },
      {
        id: "had102-13-card-3",
        front: "Which verse defines the awliya'?",
        back: "Yunus 10:62–63: those who believe and have taqwa.",
        source: "HAD 102 · Module 13 (2026-2/HAD)",
        tags: ["had102", "module-13"],
      },
      {
        id: "had102-13-card-4",
        front: "What does 'I become his hearing, sight, hand and foot' mean?",
        back: "He hears, sees, takes and walks only toward what pleases Allah.",
        source: "HAD 102 · Module 13 (2026-2/HAD)",
        tags: ["had102", "module-13"],
      },
      {
        id: "had102-13-card-5",
        front: "How does the believer's soul leave the body?",
        back: "Like water flowing from a waterskin.",
        source: "HAD 102 · Module 13 (2026-2/HAD)",
        tags: ["had102", "module-13"],
      },
      {
        id: "had102-13-card-6",
        front: "What does Muslim 710 say about prayer after the iqamah?",
        back: "There is no prayer except the obligatory one.",
        source: "HAD 102 · Module 13 (2026-2/HAD)",
        tags: ["had102", "module-13"],
      },
      {
        id: "had102-13-card-7",
        front: "Name the top two ranks of the Sufi saint hierarchy.",
        back: "The Qutb (pole) and the Ghawth (greatest helper).",
        source: "HAD 102 · Module 13 (2026-2/HAD)",
        tags: ["had102", "module-13"],
      },
      {
        id: "had102-13-card-8",
        front: "Who said 'Ana al-Haqq'?",
        back: "Al-Hallaj.",
        source: "HAD 102 · Module 13 (2026-2/HAD)",
        tags: ["had102", "module-13"],
      },
      {
        id: "had102-13-card-9",
        front: "What does 17:85 say about the soul?",
        back: "It is from my Lord's command: created, not divine.",
        source: "HAD 102 · Module 13 (2026-2/HAD)",
        tags: ["had102", "module-13"],
      },
      {
        id: "had102-13-card-10",
        front: "Which verse ties Allah's love to following the Prophet ﷺ?",
        back: "Al 'Imran 3:31.",
        source: "HAD 102 · Module 13 (2026-2/HAD)",
        tags: ["had102", "module-13"],
      },
    ],
    quiz: [
      {
        id: "had102-13-q1",
        question:
          "According to the hadith qudsi, what is the most beloved means of nearness to Allah?",
        options: [
          "Voluntary night prayer",
          "Chanting His name",
          "What He has made obligatory",
          "Miracles",
        ],
        correct: 2,
        explanation: "The fard comes first; voluntary deeds then bring His love.",
      },
      {
        id: "had102-13-q2",
        question: "Which two qualities define the awliya' in 10:62–63?",
        options: [
          "Iman and taqwa",
          "Lineage and piety",
          "Knowledge and wealth",
          "Miracles and asceticism",
        ],
        correct: 0,
        explanation: "Not walking on water or performing karamat.",
      },
      {
        id: "had102-13-q3",
        question: "What is the correct meaning of 'I become his hearing…'?",
        options: [
          "He no longer needs to pray",
          "He can hear the unseen",
          "He uses his senses only in what pleases Allah",
          "He becomes one with Allah",
        ],
        correct: 2,
        explanation: "The Sufi reading of union with God is rejected.",
      },
      {
        id: "had102-13-q4",
        question: "What does the lecturer say about praying the Fajr sunnah after the iqamah?",
        options: [
          "It is allowed for Hanafis only",
          "It is required",
          "It is better than joining",
          "It is incorrect; only the obligatory prayer is then valid",
        ],
        correct: 3,
        explanation: "Muslim 710: no prayer but the obligatory after the iqamah.",
      },
      {
        id: "had102-13-q5",
        question: "Who occupies the rank of 'Ghawth' for many Sufi orders?",
        options: ["Shaykh Nazim", "'Abd al-Qadir al-Jilani", "Al-Hallaj", "Rashad Khalifa"],
        correct: 1,
        explanation: "Called 'Ghaus-e-Azam' in Urdu.",
      },
      {
        id: "had102-13-q6",
        question: "How does the lecturer explain 'I breathed into him of My spirit'?",
        options: [
          "A possessive of honour for a created soul, like 'Allah's camel'",
          "Part of Allah entered Adam",
          "The soul is eternal like Allah",
          "It refers to Jibril only",
        ],
        correct: 0,
        explanation: "The soul is created by Allah's command (17:85).",
      },
    ],
    keyTakeaway:
      "The friends of Allah are the believers with taqwa who do the fard and then the nafl, following the Prophet ﷺ, not miracle-workers.",
    sourceTranscript: "HAD 102 · Module 13 (2026-2/HAD)",
  },
  {
    id: 14,
    lessonId: 14,
    title: "Faith and Character: The Foundations of Islamic Morality",
    slug: "module-14",
    url: "",
    summary:
      "Module 14 studies the hadith 'The best believers in faith are those with the best character' and uses it to contrast shifting human morality with fixed Islamic morality. It sets out the two foundations of Islamic morality, four principles for applying it, and the moral message behind each pillar.",
    learningSections: [
      {
        title: "Faith and character",
        body: "'Uqbah ibn 'Amir narrated (at-Tabarani): the best believers in faith are those with the best character. Faith is not only a belief in one God but has a practical expression in behaviour; poor character signals weak faith.",
      },
      {
        title: "Shifting human morality",
        body: "Human morality shifts with philosophy (capitalism and communism), culture (an Australian principal attacked for refusing a topless troupe), social need (China's one-child policy, sex-selective abortion), politics (nuclear testing), profession (confidentiality even about murder), and majority opinion (homosexuality reclassified in the 1970s).",
      },
      {
        title: "Fixed Islamic morality",
        body: "God defines right and wrong, and human nature has not changed since Adam, so morality need not change. Worshipping God alone is always right; Paul turned Jesus' religion into worship of a man. Preserving life, charity and killing animals only for need are fixed rules.",
      },
      {
        title: "Two foundations",
        body: "Good and evil are defined by revelation, and whatever God forbids has a rational basis because its harm outweighs its benefit. Wine's supposed heart benefit is dwarfed by the murders and accidents it causes; the US itself banned alcohol for 11 years.",
      },
      {
        title: "Four principles of application",
        body: "Knowledge ('seeking knowledge is obligatory'; the pen is lifted from the child, the insane and the sleeper; divorce in ighlaq is not counted); freedom from compulsion (mistakes, forgetfulness and duress are pardoned); intention; and taqwa or ihsan.",
      },
      {
        title: "The moral message of the pillars",
        body: "'I was sent to perfect noble character'; Ibn 'Abbas read 68:4's khuluq as religion. The shahadah teaches openness, fasting controls the tongue ('Allah has no need of one who does not leave lying'), zakah teaches generosity, and Hajj teaches patience.",
      },
    ],
    objectives: [
      "Explain faith and character.",
      "Explain shifting human morality.",
      "Explain fixed Islamic morality.",
    ],
    coreTerms: ["Morality", "Ighlaq", "Duress", "Intention", "Ihsan"],
    misconception:
      "Morality is not whatever the majority or a profession currently approves; Islam's morality is fixed by God because human nature does not change.",
    comparison: {
      title: "Human and Islamic morality",
      columns: ["Feature", "Human-made morality", "Islamic morality"],
      rows: [
        ["Source", "Philosophy, culture, majority, profession", "Revelation from God"],
        ["Stability", "Changes with time and pressure", "Fixed until the Last Day"],
        ["Basis", "Shifting knowledge and whims", "Rational: forbidden things cause greater harm"],
      ],
    },
    workedCase: {
      title: "Divorce spoken in anger",
      prompt:
        "A husband pronounces divorce during a furious argument and later says he did not know what he was saying. Does the divorce count?",
      analysis:
        "Divorce normally counts once pronounced, but the Prophet ﷺ excluded a state of ighlaq, where extreme anger closes the mind so the person does not know what he says. Saying that any divorce in anger does not count makes no sense.",
      principle:
        "Accountability depends on knowledge and awareness: ighlaq removes responsibility, ordinary anger does not.",
    },
    keywords: [
      "faith",
      "character",
      "shifting",
      "human",
      "morality",
      "fixed",
      "islamic",
      "foundations",
    ],
    cards: [
      {
        id: "had102-14-card-1",
        front: "Who narrated 'the best believers in faith are those with the best character'?",
        back: "'Uqbah ibn 'Amir; at-Tabarani in al-Kabir.",
        source: "HAD 102 · Module 14 (2026-2/HAD)",
        tags: ["had102", "module-14"],
      },
      {
        id: "had102-14-card-2",
        front: "Give two examples of morality shifting with social need.",
        back: "China's one-child policy leading to infanticide; sex-selective abortion in India to avoid dowry.",
        source: "HAD 102 · Module 14 (2026-2/HAD)",
        tags: ["had102", "module-14"],
      },
      {
        id: "had102-14-card-3",
        front: "Why does Islamic morality not need to change?",
        back: "God defines it, and human nature has not changed since Adam.",
        source: "HAD 102 · Module 14 (2026-2/HAD)",
        tags: ["had102", "module-14"],
      },
      {
        id: "had102-14-card-4",
        front: "Who, according to the lecture, turned Jesus' religion into worship of a man?",
        back: "Paul.",
        source: "HAD 102 · Module 14 (2026-2/HAD)",
        tags: ["had102", "module-14"],
      },
      {
        id: "had102-14-card-5",
        front: "What are the two foundations of Islamic morality?",
        back: "Good and evil are defined by revelation; what God forbids has a rational basis (greater harm).",
        source: "HAD 102 · Module 14 (2026-2/HAD)",
        tags: ["had102", "module-14"],
      },
      {
        id: "had102-14-card-6",
        front: "From whom is the pen lifted?",
        back: "The child until maturity, the insane until sane, and the sleeper until he wakes.",
        source: "HAD 102 · Module 14 (2026-2/HAD)",
        tags: ["had102", "module-14"],
      },
      {
        id: "had102-14-card-7",
        front: "What is ighlaq?",
        back: "Extreme anger that closes the mind, so a divorce spoken in it does not count.",
        source: "HAD 102 · Module 14 (2026-2/HAD)",
        tags: ["had102", "module-14"],
      },
      {
        id: "had102-14-card-8",
        front: "What three things are pardoned for the Ummah (Ibn 'Abbas)?",
        back: "Mistakes, forgetfulness and what is done under duress.",
        source: "HAD 102 · Module 14 (2026-2/HAD)",
        tags: ["had102", "module-14"],
      },
      {
        id: "had102-14-card-9",
        front: "How did Ibn 'Abbas explain khuluq in 68:4?",
        back: "As religion.",
        source: "HAD 102 · Module 14 (2026-2/HAD)",
        tags: ["had102", "module-14"],
      },
      {
        id: "had102-14-card-10",
        front: "What moral message does Hajj teach?",
        back: "Patience: no patience, no Hajj.",
        source: "HAD 102 · Module 14 (2026-2/HAD)",
        tags: ["had102", "module-14"],
      },
    ],
    quiz: [
      {
        id: "had102-14-q1",
        question: "What does 'the best believers in faith are those with the best character' show?",
        options: [
          "Character matters only for scholars",
          "Faith has a practical expression in behaviour",
          "Faith is only belief",
          "Character is separate from faith",
        ],
        correct: 1,
        explanation: "Bad character indicates deficient faith.",
      },
      {
        id: "had102-14-q2",
        question: "Which example shows morality changing with the majority, per the lecture?",
        options: [
          "Homosexuality reclassified in the 1970s",
          "Nuclear testing",
          "Capitalism",
          "Doctor–patient confidentiality",
        ],
        correct: 0,
        explanation: "What was a disorder became accepted, and opposition was labelled homophobia.",
      },
      {
        id: "had102-14-q3",
        question: "What are the two foundations of Islamic morality?",
        options: [
          "Culture and custom",
          "Science and philosophy",
          "Majority vote and law",
          "Revelation defines good and evil, and prohibitions have a rational basis",
        ],
        correct: 3,
        explanation: "Whatever God forbids has more harm than benefit.",
      },
      {
        id: "had102-14-q4",
        question: "Which is one of the four principles for applying morality?",
        options: ["Popularity", "Lineage", "Wealth", "Freedom from compulsion"],
        correct: 3,
        explanation: "Knowledge, freedom from compulsion, intention, and taqwa/ihsan.",
      },
      {
        id: "had102-14-q5",
        question: "Why is a divorce pronounced in ighlaq not counted?",
        options: [
          "Any angry divorce is void",
          "It must be written",
          "Extreme anger closes the mind so the person is unaware",
          "It needs a judge",
        ],
        correct: 2,
        explanation: "The lecturer rejects the claim that all angry divorces are void.",
      },
      {
        id: "had102-14-q6",
        question: "What moral message is tied to fasting in Module 14?",
        options: [
          "Controlling the tongue: leaving lies",
          "Openness",
          "Generosity",
          "Patience with crowds",
        ],
        correct: 0,
        explanation: "'Allah has no need of one who does not leave false speech.'",
      },
    ],
    keyTakeaway:
      "Faith shows itself in character, and Islamic morality is fixed because it is defined by God, who knows unchanging human nature.",
    sourceTranscript: "HAD 102 · Module 14 (2026-2/HAD)",
  },
  {
    id: 15,
    lessonId: 15,
    title: "'Fast, for There Is Nothing Like It': Fasting and Taqwa",
    slug: "module-15",
    url: "",
    summary:
      "Module 15 studies Abu Umamah's hadith in which the Prophet ﷺ answered 'Fast, for there is nothing like it.' It explains why the Prophet ﷺ gave different people different 'best deeds', why fasting is unique, how taqwa is its soul, how the heart and limbs fast, and answers practical questions.",
    learningSections: [
      {
        title: "Abu Umamah's question",
        body: "Abu Umamah asked for a deed that would benefit him and lead to Paradise. The Prophet ﷺ said, 'Fast, for there is nothing like it' (Ahmad 22140), repeating it three times.",
      },
      {
        title: "Different answers for different people",
        body: "To others he said: worship Allah without partners, give charity and keep ties; free a soul or captive; do not get angry; remove harm from the path; renounce the world and what people have; prostrate often. He answered each person's need, a lesson for da'wah and teaching.",
      },
      {
        title: "Why fasting has no equal",
        body: "2:183 prescribes fasting, as for earlier nations, so that you may attain taqwa. Other acts are visible, but only Allah knows who fasts: 'Fasting is Mine and I reward it… it is a shield… two joys… the faster's breath is better to Allah than musk.'",
      },
      {
        title: "Keeping the fast conscious",
        body: "The intention is renewed every night in Ramadan so the fast does not become routine. The best voluntary fast is that of Dawud, a day on and a day off, because daily fasting becomes habit. Like the farewell prayer, it is about ihsan.",
      },
      {
        title: "The fast of the heart",
        body: "Iman begins in the heart. Iblis's real sin was pride rooted in envy, which stopped him repenting, while Adam repented (7:23). The heart fasts from pride and envy, looking at those below rather than above.",
      },
      {
        title: "The fast of the limbs",
        body: "The tongue fasts ('I am fasting'; Mu'adh: 'hold your tongue'); the eyes lower the gaze; the ears leave gossip (28:55); the hands avoid haram earnings; the feet avoid haram places. Otherwise the faster gets only hunger. Continue fasting after Ramadan with six of Shawwal.",
      },
    ],
    objectives: [
      "Explain abu Umamah's question.",
      "Explain different answers for different people.",
      "Explain why fasting has no equal.",
    ],
    coreTerms: ["Sawm", "Taqwa", "Niyyah", "Fast of Dawud", "Pride and envy"],
    misconception:
      "Fasting is not just going hungry: without taqwa and the fast of the tongue, eyes, ears, hands and feet, a person may get nothing from it but hunger and thirst.",
    comparison: {
      title: "How each part of the person fasts",
      columns: ["Part", "Abstains from", "Evidence"],
      rows: [
        ["Heart", "Pride and envy", "Iblis vs Adam (7:23)"],
        ["Tongue", "Lies, cursing, abuse", "'I am fasting'; Mu'adh hadith"],
        ["Eyes", "Haram looks", "Go to your wife (Muslim 1403)"],
        ["Ears", "Gossip and slander", "28:55"],
        ["Hands and feet", "Haram earnings and places", "Riba; places of haram"],
      ],
    },
    workedCase: {
      title: "Fasting but cursing",
      prompt:
        "A man fasts every day of Ramadan but curses other drivers in traffic. Is his fast complete?",
      analysis:
        "The Prophet ﷺ said that Allah has no need of a person leaving food and drink if he does not give up false speech and evil actions, and a faster who is provoked should say 'I am fasting'. His tongue shows his heart has not fasted, so he risks gaining nothing but hunger.",
      principle: "The fast of the heart and tongue is the soul of the fast.",
    },
    keywords: [
      "umamahs",
      "question",
      "different",
      "answers",
      "people",
      "fasting",
      "equal",
      "keeping",
    ],
    cards: [
      {
        id: "had102-15-card-1",
        front: "What did the Prophet ﷺ tell Abu Umamah was the best deed?",
        back: "Fast, for there is nothing like it (Ahmad 22140).",
        source: "HAD 102 · Module 15 (2026-2/HAD)",
        tags: ["had102", "module-15"],
      },
      {
        id: "had102-15-card-2",
        front: "Why did the Prophet ﷺ give different answers to 'What is the best deed?'",
        back: "He answered according to each person's need; a lesson for da'wah.",
        source: "HAD 102 · Module 15 (2026-2/HAD)",
        tags: ["had102", "module-15"],
      },
      {
        id: "had102-15-card-3",
        front: "What advice did he give a man who needed to manage anger?",
        back: "Do not get angry.",
        source: "HAD 102 · Module 15 (2026-2/HAD)",
        tags: ["had102", "module-15"],
      },
      {
        id: "had102-15-card-4",
        front: "What does 2:183 give as the purpose of fasting?",
        back: "So that you may attain taqwa.",
        source: "HAD 102 · Module 15 (2026-2/HAD)",
        tags: ["had102", "module-15"],
      },
      {
        id: "had102-15-card-5",
        front: "Why is fasting unique among acts of worship?",
        back: "It is hidden: only Allah knows who is fasting.",
        source: "HAD 102 · Module 15 (2026-2/HAD)",
        tags: ["had102", "module-15"],
      },
      {
        id: "had102-15-card-6",
        front: "What are the faster's two joys?",
        back: "When breaking the fast and when meeting his Lord.",
        source: "HAD 102 · Module 15 (2026-2/HAD)",
        tags: ["had102", "module-15"],
      },
      {
        id: "had102-15-card-7",
        front: "Why must the intention be renewed every night in Ramadan?",
        back: "To keep the fast conscious and stop it becoming automatic.",
        source: "HAD 102 · Module 15 (2026-2/HAD)",
        tags: ["had102", "module-15"],
      },
      {
        id: "had102-15-card-8",
        front: "What is the fast of Dawud?",
        back: "Fasting one day and not the next; the best voluntary fast.",
        source: "HAD 102 · Module 15 (2026-2/HAD)",
        tags: ["had102", "module-15"],
      },
      {
        id: "had102-15-card-9",
        front: "What was Iblis's real sin?",
        back: "Pride rooted in envy, which stopped him repenting.",
        source: "HAD 102 · Module 15 (2026-2/HAD)",
        tags: ["had102", "module-15"],
      },
      {
        id: "had102-15-card-10",
        front: "What should a fasting person say when provoked?",
        back: "'I am fasting', twice.",
        source: "HAD 102 · Module 15 (2026-2/HAD)",
        tags: ["had102", "module-15"],
      },
    ],
    quiz: [
      {
        id: "had102-15-q1",
        question: "What answer did Abu Umamah receive three times?",
        options: [
          "Fast, for there is nothing like it",
          "Give charity",
          "Perform Hajj",
          "Pray at night",
        ],
        correct: 0,
        explanation: "Musnad Ahmad 22140.",
      },
      {
        id: "had102-15-q2",
        question: "What lesson does the lecturer draw from the varied 'best deed' answers?",
        options: [
          "Fasting is the only best deed",
          "The narrations contradict each other",
          "Teach and give da'wah according to each person's need",
          "Only one answer is correct",
        ],
        correct: 2,
        explanation: "For example, 'do not get angry' for a person with anger problems.",
      },
      {
        id: "had102-15-q3",
        question: "According to 2:183, what is prescribed?",
        options: ["Taraweeh", "Eating suhur", "Ramadan only", "Fasting, so that you attain taqwa"],
        correct: 3,
        explanation: "Ramadan was chosen because the Qur'an was revealed in it.",
      },
      {
        id: "had102-15-q4",
        question: "Why is the fast of Dawud the best voluntary fast?",
        options: [
          "It is the longest",
          "It was for Prophets only",
          "Daily fasting becomes routine; alternating keeps it conscious",
          "It replaces Ramadan",
        ],
        correct: 2,
        explanation: "Fasting every day is forbidden.",
      },
      {
        id: "had102-15-q5",
        question: "What was Iblis's real sin, according to the lecture?",
        options: [
          "Pride rooted in envy that stopped him repenting",
          "Eating from the tree",
          "Missing a prayer",
          "Lying to Adam",
        ],
        correct: 0,
        explanation: "Adam also disobeyed but repented.",
      },
      {
        id: "had102-15-q6",
        question: "Which verse does the lecturer cite for the fast of the ears?",
        options: ["2:183", "20:14", "28:55, turning away from vain talk", "7:23"],
        correct: 2,
        explanation: "Listening to gossip makes you a participant.",
      },
    ],
    keyTakeaway:
      "Fasting is unmatched because it is hidden between the servant and Allah, and its soul is taqwa: the heart and every limb must fast.",
    sourceTranscript: "HAD 102 · Module 15 (2026-2/HAD)",
  },
];

export const glossary: GlossaryEntry[] = [
  {
    term: "The Best in Islam",
    arabic: "",
    definition:
      "Dr. Bilal Philips' authenticated compilation of hadiths in which the Prophet ﷺ called something the best or better.",
    relatedLessons: [1],
  },
  {
    term: "Taqwa",
    arabic: "",
    definition:
      "Consciousness of Allah; the core of good character and the purpose of fasting (2:183).",
    relatedLessons: [1, 13, 15],
  },
  {
    term: "Blessed sale",
    arabic: "",
    definition: "A sale free from deception and dealing only in halal goods.",
    relatedLessons: [1],
  },
  {
    term: "Fi sabilillah",
    arabic: "",
    definition: "In Allah's path; historically understood as jihad, not preaching tours.",
    relatedLessons: [2, 6],
  },
  {
    term: "Khuluq",
    arabic: "",
    definition: "Character; Ibn 'Abbas explained it in 68:4 as the religion itself.",
    relatedLessons: [2, 3, 14],
  },
  {
    term: "Birr",
    arabic: "",
    definition: "Righteousness, defined by the Prophet ﷺ as good character.",
    relatedLessons: [3],
  },
  {
    term: "Sadaqah",
    arabic: "",
    definition: "Voluntary charity beyond the obligatory zakah.",
    relatedLessons: [4, 11, 12],
  },
  {
    term: "Sadaqah jariyah",
    arabic: "",
    definition: "Ongoing charity that keeps benefiting, such as a well.",
    relatedLessons: [4],
  },
  {
    term: "Upper hand",
    arabic: "",
    definition: "The giver, who is better than the receiver.",
    relatedLessons: [4],
  },
  {
    term: "Darurah",
    arabic: "",
    definition:
      "Dire necessity where life or limb is threatened, permitting only what is needed of the haram.",
    relatedLessons: [2, 4, 8],
  },
  {
    term: "Riba",
    arabic: "",
    definition: "Interest: an extra stipulated on a loan; cursed by Allah.",
    relatedLessons: [4, 8],
  },
  {
    term: "Katam",
    arabic: "",
    definition: "A Yemeni plant added to henna to darken it.",
    relatedLessons: [5],
  },
  {
    term: "'Usfur",
    arabic: "",
    definition: "A red-orange dye; garments dyed with it are prohibited for men.",
    relatedLessons: [5],
  },
  {
    term: "Al-'Abadilah al-Arba'ah",
    arabic: "",
    definition: "The four 'Abdullahs: Ibn 'Umar, Ibn 'Abbas, Ibn Mas'ud and Ibn 'Amr ibn al-'As.",
    relatedLessons: [5],
  },
  {
    term: "Bid'ah",
    arabic: "",
    definition: "Innovation in religion; rejected because worship is only what is prescribed.",
    relatedLessons: [5, 13],
  },
  {
    term: "Wali",
    arabic: "",
    definition:
      "Close friend or ally; the awliya' of Allah are the believers with taqwa (10:62–63).",
    relatedLessons: [6, 13],
  },
  {
    term: "Mursal",
    arabic: "",
    definition: "A report whose Companion link is missing.",
    relatedLessons: [6],
  },
  {
    term: "Hadir wa nadhir",
    arabic: "",
    definition: "The Barelwi belief that the Prophet ﷺ is present and seeing everywhere; rejected.",
    relatedLessons: [7],
  },
  {
    term: "Days of Tashriq",
    arabic: "",
    definition: "The 11th, 12th and 13th of Dhul-Hijjah after the Day of Sacrifice.",
    relatedLessons: [7],
  },
  {
    term: "I'tikaf",
    arabic: "",
    definition:
      "Secluding oneself in the masjid for worship, especially in the last ten nights of Ramadan.",
    relatedLessons: [7],
  },
  {
    term: "Dayn",
    arabic: "",
    definition: "Debt; linked linguistically to submission and humiliation.",
    relatedLessons: [8],
  },
  {
    term: "Fitrah",
    arabic: "",
    definition: "The inborn disposition to recognise God.",
    relatedLessons: [9],
  },
  {
    term: "Tayammum",
    arabic: "",
    definition: "Dry purification with dust when water is unavailable.",
    relatedLessons: [10],
  },
  {
    term: "Salat al-muwaddi'",
    arabic: "",
    definition: "The farewell prayer: praying as if it were one's last.",
    relatedLessons: [10, 11, 15],
  },
  {
    term: "Tahajjud",
    arabic: "",
    definition: "Voluntary night prayer after sleep.",
    relatedLessons: [10, 12],
  },
  {
    term: "Istighfar",
    arabic: "",
    definition: "Seeking Allah's forgiveness; 'the soap of sinners'.",
    relatedLessons: [11, 12],
  },
  {
    term: "Tawassul",
    arabic: "",
    definition: "Seeking nearness in du'a; legitimate by one's own sincere deeds.",
    relatedLessons: [11, 12],
  },
  {
    term: "Riya'",
    arabic: "",
    definition: "Showing off in worship, which cancels a deed's value.",
    relatedLessons: [12],
  },
  {
    term: "Karamat",
    arabic: "",
    definition: "Miracles attributed to saints; not the definition of a wali.",
    relatedLessons: [13],
  },
  {
    term: "Ighlaq",
    arabic: "",
    definition: "Extreme anger that closes the mind; divorce in this state is not counted.",
    relatedLessons: [14],
  },
  {
    term: "Ihsan",
    arabic: "",
    definition: "Worshipping Allah as if you see Him, knowing that He sees you.",
    relatedLessons: [13, 14, 15],
  },
];
