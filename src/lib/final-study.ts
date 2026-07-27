import { tafseerFinalStudyAnswers } from "@/lib/tafseer-final-study-answers";

export type ReviewStatus = "forgot" | "partial" | "known";

export type FinalStudyQuestion = {
  id: number;
  prompt: string;
  answer?: string[];
};

export type FinalStudyConcept = {
  title: string;
  eyebrow: string;
  essential: string;
  whyItMatters: string;
  details: string[];
  remember?: string[];
  confusion?: string;
};

export type FinalStudyTopic = {
  slug: string;
  title: string;
  shortTitle: string;
  number: string;
  overview: string;
  questionRange: string;
  questions: FinalStudyQuestion[];
  concepts: FinalStudyConcept[];
};

const finalStudyTopicDefinitions: FinalStudyTopic[] = [
  {
    slug: "tafsir-bil-riwayah",
    title: "Tafsir bil-Riwayah",
    shortTitle: "Bil-Riwayah",
    number: "01",
    questionRange: "Questions 1–10",
    overview:
      "Transmitted tafsir begins with the Qur'an, Prophetic explanation, and reports from the earliest generations. Its authority comes from proximity to revelation, but using it well still requires judgment about coverage, authenticity, relevance, and editorial method.",
    questions: [
      { id: 1, prompt: "What are the limitations of Tafseer Bir Riwaayah?" },
      { id: 2, prompt: "What is the ruling regarding the usage of Israa'iliyaat?" },
      {
        id: 3,
        prompt:
          "Why are there more fabricated narrations than authentic narrations in the field of Tafseer?",
      },
      {
        id: 4,
        prompt:
          "How would you describe the Tafseer of Abdur Razzaaq and the Tafseer of Sufyan Ath-Thawree?",
      },
      {
        id: 5,
        prompt: "Who compiled the Marwiyaat of Imam Ahmad and what resources did he use?",
      },
      { id: 6, prompt: "Explain the strengths and limitations of Tafseer At-Tabari." },
      { id: 7, prompt: "Explain the referencing system used by Tafseer As-Suyuti." },
      { id: 8, prompt: "How does Al-Jawzi address fiqh issues?" },
      {
        id: 9,
        prompt:
          "Why are the Tafseer compilations of Ibn Kathir, Al-Baghawi, and Ibn Attiyah so similar?",
      },
      {
        id: 10,
        prompt: "Why is Tafseer Ibn Kathir more popular than other tafseers by narration?",
      },
    ],
    concepts: [
      {
        eyebrow: "Method",
        title: "What transmitted tafsir can—and cannot—do",
        essential:
          "Tafsir bil-riwayah explains the Qur'an through the Qur'an, the Sunnah, the Companions, and early authorities. It preserves the closest interpretive inheritance, but transmitted reports do not cover every verse and are not equally reliable or equally relevant.",
        whyItMatters:
          "A chain of transmission is evidence to assess, not a guarantee that everything copied into a tafsir is authentic. The method requires both preservation and evaluation.",
        details: [
          "Coverage is incomplete: only part of the Qur'an has specific transmitted explanation.",
          "Some reports repeat an obvious meaning or are only loosely connected to the verse.",
          "Later collections can include weak reports, fabrications, and Israa'iliyyat.",
          "A reader must distinguish the source of a report, its strength, and its interpretive value.",
        ],
        confusion:
          "“Based on narration” does not mean “every narration in the book is sound.” Early compilers often preserved material with its chain so trained readers could investigate it.",
      },
      {
        eyebrow: "Discernment",
        title: "The three-way rule for Israa'iliyyat",
        essential:
          "Reports inherited from earlier communities may be narrated in principle. Accept what agrees with the Qur'an and authentic Sunnah, reject what conflicts with them, and suspend judgment about what revelation neither confirms nor denies.",
        whyItMatters:
          "Many such reports fill in people, places, numbers, or incidents the Qur'an deliberately leaves unspecified. Treating those details as the point of a passage can distract from its guidance.",
        details: [
          "Do not affirm every report merely because it appears in a classical collection.",
          "Do not reject every report automatically; judge it by revealed evidence.",
          "Material with no confirmation or contradiction may be mentioned without declaring it true.",
          "Sectarian, political, polemical, and careless transmission all contributed to fabrication.",
        ],
      },
      {
        eyebrow: "Early works",
        title: "Brief collections close to the Salaf",
        essential:
          "The tafsirs of Abd al-Razzaq and Sufyan al-Thawri preserve concise reports from early authorities. Their value is proximity to early interpretation; their limitation is that they offer fragments rather than a continuous explanation of the whole Qur'an.",
        whyItMatters:
          "These works show what early transmitted tafsir looked like before later authors combined narration with language, law, comparison, and editorial selection.",
        details: [
          "Abd al-Razzaq commonly preserves short reports with chains.",
          "Sufyan al-Thawri's material often explains a word or short phrase.",
          "Hikmat Bashir compiled the marwiyyat attributed to Imam Ahmad from available hadith and tafsir resources.",
          "A modern compilation of marwiyyat gathers dispersed reports; it is not a newly authored continuous tafsir.",
        ],
        remember: ["Abd al-Razzaq", "Sufyan al-Thawri", "Hikmat Bashir"],
      },
      {
        eyebrow: "Editorial method",
        title: "Al-Tabari, al-Suyuti, and al-Jawzi",
        essential:
          "Al-Tabari preserves extensive reports, variant readings, language, and competing views with chains. Al-Suyuti shortens the record by omitting full chains while naming source books. Al-Jawzi condenses early and legal material for accessible study, often without full chains or consistent source identification.",
        whyItMatters:
          "The way an author cites, selects, and weighs material determines what a later reader can verify and how easily the work can be used.",
        details: [
          "Al-Tabari is foundational and comprehensive, but lengthy, repetitive, and inclusive of weak reports and Israa'iliyyat.",
          "Al-Suyuti assumes the hadith and athar are already documented and makes reports traceable through named books.",
          "Al-Jawzi briefly presents early opinions and legal disagreements in a form suitable for students.",
          "Removing chains improves readability but reduces the evidence visible on the page.",
        ],
        confusion:
          "An author's inclusion of a report is not always endorsement. Editorial method must be studied before judging the status of every item in a compilation.",
      },
      {
        eyebrow: "Inheritance",
        title: "Why later narrative tafsirs overlap",
        essential:
          "Ibn Kathir, al-Baghawi, and Ibn Attiyah draw on much of the same inherited body of Qur'anic cross-reference, hadith, Companion statements, and early tafsir. Their overlap follows from shared sources, while their selection, arrangement, and criticism remain distinct.",
        whyItMatters:
          "Similarity does not make the books interchangeable. Their editorial decisions shape readability and reliability.",
        details: [
          "Ibn Kathir emphasizes Qur'an explaining Qur'an, hadith, and the Salaf.",
          "It is more manageable than very large earlier collections.",
          "Wide availability and an influential English abridgment helped its popularity.",
          "Its reputation for filtering some weak reports and Israa'iliyyat also made it attractive, though abridgments involve further editorial selection.",
        ],
        remember: ["Ibn Kathir", "Al-Baghawi", "Ibn Attiyah"],
      },
    ],
  },
  {
    slug: "tafsir-bil-ray",
    title: "Tafsir bil-Ra'y",
    shortTitle: "Bil-Ra'y",
    number: "02",
    questionRange: "Questions 11–15",
    overview:
      "Reasoned tafsir uses language, context, theology, and intellectual judgment. Its value depends on the interpreter's qualifications and whether reasoning serves the text or forces a prior doctrine onto it.",
    questions: [
      {
        id: 11,
        prompt: "Name a Tafseer Bir Ray written by a Mu'tazilite scholar and name its author.",
      },
      { id: 12, prompt: "Which recent Tafseer Bir Ray and author are discussed?" },
      {
        id: 13,
        prompt: "What did Ibn Taymiyyah say about the tafsir of Fakhr al-Din al-Razi, and why?",
      },
      { id: 14, prompt: "Why is al-Zamakhshari's tafsir popular among scholars?" },
      { id: 15, prompt: "Besides tafsir, what field did Ibn Ashur greatly contribute to?" },
    ],
    concepts: [
      {
        eyebrow: "Landmark work",
        title: "Al-Kashshaf: linguistic brilliance with a theological lens",
        essential:
          "Al-Kashshaf was written by Abu al-Qasim al-Zamakhshari, a Mu'tazilite scholar. It remains influential because of its exceptional analysis of Arabic syntax, rhetoric, eloquence, and unusual word order.",
        whyItMatters:
          "A work can be highly valuable in one discipline while requiring correction in another. Scholars benefit from al-Zamakhshari's language work without adopting Mu'tazilite conclusions.",
        details: [
          "Its strength is close attention to the expressive force of Qur'anic Arabic.",
          "Its doctrinal assumptions can shape how verses are interpreted.",
          "Qualified readers separate linguistic insight from theological bias.",
        ],
        remember: ["Al-Kashshaf", "Abu al-Qasim al-Zamakhshari", "Mu'tazilite"],
      },
      {
        eyebrow: "Range",
        title: "Reasoned tafsir can become encyclopedic",
        essential:
          "Fakhr al-Din al-Razi's tafsir ranges far into philosophy, theology, natural science, and extended debate. Ibn Taymiyyah's famous criticism was that it contains everything except tafsir.",
        whyItMatters:
          "The criticism identifies a real problem of focus, but the same breadth also explains the work's importance for difficult arguments and relationships between passages.",
        details: [
          "Reasoned interpretation may illuminate questions transmitted reports do not directly settle.",
          "Intellectual range can enrich tafsir or allow other disciplines to eclipse it.",
          "The quality of the method matters more than the mere presence of reasoning.",
        ],
        confusion:
          "The famous remark is a criticism of proportion and method, not proof that the work contains no useful tafsir.",
      },
      {
        eyebrow: "Modern expressions",
        title: "Reform, reason, and objectives",
        essential:
          "Tafsir al-Manar began with Muhammad Abduh and was continued by Muhammad Rashid Rida. It applies reason and reformist concerns to modern Muslim circumstances. Ibn Ashur, another major modern exegete, also made a lasting contribution to maqasid al-shariah—the objectives of Islamic law.",
        whyItMatters:
          "Modern reasoned tafsir often asks how Qur'anic guidance addresses social change. Maqasid connects detailed rulings to wider purposes without treating the text as incidental.",
        details: [
          "Al-Manar responds to intellectual and social conditions facing modern Muslims.",
          "Muhammad Abduh supplied the formative lessons and ideas.",
          "Rashid Rida continued and developed the published work.",
          "Ibn Ashur's work on maqasid shaped thought beyond tafsir.",
        ],
        remember: [
          "Tafsir al-Manar",
          "Muhammad Abduh",
          "Muhammad Rashid Rida",
          "Maqasid al-shariah",
        ],
      },
    ],
  },
  {
    slug: "fiqhi-tafsir",
    title: "Fiqhi Tafsir",
    shortTitle: "Fiqhi",
    number: "03",
    questionRange: "Questions 16–20",
    overview:
      "Fiqhi tafsir concentrates on Qur'anic legal evidence: the wording of rulings, the methods used to derive them, and the reasons jurists and legal schools may disagree.",
    questions: [
      { id: 16, prompt: "What are the distinguishing features of a Fiqhee Tafseer?" },
      { id: 17, prompt: "What is the common title for a book of Fiqh Tafseer?" },
      {
        id: 18,
        prompt: "Name authors of Fiqh Tafseer from the Hanafi, Shafi'i, and Maliki madhhabs.",
      },
      {
        id: 19,
        prompt: "Why is al-Qurtubi's tafsir classified as both Fiqhee Tafseer and Tafseer Bir Ray?",
      },
      { id: 20, prompt: "What is the name of al-Sabuni's Fiqhee Tafseer?" },
    ],
    concepts: [
      {
        eyebrow: "Focus",
        title: "Reading the Qur'an for legal rulings",
        essential:
          "Fiqhi tafsir identifies verses with legal implications and derives rulings through language, context, evidence, and legal principles. It commonly compares madhhab positions and explains why jurists prefer different conclusions.",
        whyItMatters:
          "A legal verse does not yield a ruling through translation alone. Its generality, qualification, context, Prophetic explanation, and relationship to other evidence all matter.",
        details: [
          "Many legal tafsirs are selective because only a portion of Qur'anic verses directly address legal rulings.",
          "The common title is Ahkam al-Qur'an—“The Rulings of the Qur'an.”",
          "The works may discuss vocabulary, grammar, revelation context, evidence, disagreement, and preference.",
        ],
        remember: ["Ahkam al-Qur'an"],
      },
      {
        eyebrow: "Schools",
        title: "Representative authors across madhhabs",
        essential:
          "Abu Bakr al-Jassas represents the Hanafi tradition, al-Kiya al-Harrasi the Shafi'i tradition, and al-Qurtubi the Maliki tradition. Each brings a school of legal reasoning to Qur'anic evidence.",
        whyItMatters:
          "The category is united by legal focus, not by one legal conclusion. Comparing authors shows how shared revelation is interpreted through developed juristic methods.",
        details: [
          "Hanafi: Abu Bakr al-Jassas, author of Ahkam al-Qur'an.",
          "Shafi'i: al-Kiya al-Harrasi, author of a Shafi'i legal tafsir.",
          "Maliki: al-Qurtubi, author of Al-Jami' li-Ahkam al-Qur'an.",
        ],
        remember: ["Al-Jassas — Hanafi", "Al-Harrasi — Shafi'i", "Al-Qurtubi — Maliki"],
      },
      {
        eyebrow: "Classification",
        title: "Why al-Qurtubi belongs in more than one category",
        essential:
          "Al-Qurtubi is a legal mufassir because of his sustained extraction and discussion of rulings. He is also classified under tafsir bil-ra'y because he reasons through language, context, principles, evidence, and competing opinions rather than only collecting reports.",
        whyItMatters:
          "Tafsir categories describe a dominant emphasis. They are analytical tools, not mutually exclusive boxes.",
        details: [
          "Unlike many selective legal works, al-Qurtubi comments across the Qur'an.",
          "His legal attention is distinctive but does not exhaust his method.",
          "A single tafsir may combine transmitted, rational, linguistic, and legal approaches.",
        ],
        confusion:
          "Calling a work “bil-ra'y” does not automatically mean arbitrary opinion. Qualified reasoning is integral to many respected tafsirs.",
      },
      {
        eyebrow: "Modern manual",
        title: "Al-Sabuni's structured legal tafsir",
        essential:
          "Muhammad Ali al-Sabuni wrote Rawa'i al-Bayan fi Tafsir Ayat al-Ahkam min al-Qur'an. Its method moves from vocabulary and overall meaning through revelation context, grammar, subtle meanings, legal rulings, madhhab evidence, and a preferred view.",
        whyItMatters:
          "Its ordered method provides a practical map of the disciplines that connect a Qur'anic passage to legal understanding.",
        details: [
          "The title identifies it as a study of verses of legal rulings.",
          "It combines explanation, comparison, and juristic preference.",
          "Its structure makes the reasoning process visible to a student.",
        ],
        remember: ["Rawa'i al-Bayan", "Muhammad Ali al-Sabuni"],
      },
    ],
  },
  {
    slug: "sufi-tafsir",
    title: "Sufi Tafsir",
    shortTitle: "Sufi",
    number: "04",
    questionRange: "Questions 21–25",
    overview:
      "The course distinguishes metaphysical interpretation that imposes a theory on the text from restrained ishari interpretation that keeps the apparent meaning primary while proposing an additional spiritual indication.",
    questions: [
      {
        id: 21,
        prompt: "What are the two types of Soofee Tafseer, and what distinguishes them?",
      },
      { id: 22, prompt: "What are the conditions for accepting Ishaaree Tafseer?" },
      {
        id: 23,
        prompt:
          "Name authors of partial Ishaaree tafsirs and an author of an entirely Ishaaree work.",
      },
      { id: 24, prompt: "Who was Ibn al-Arabi, and what kind of tafsir did he do?" },
      {
        id: 25,
        prompt: "What is the truth about the book circulated as the Tafseer of Ibn Arabi?",
      },
    ],
    concepts: [
      {
        eyebrow: "Two approaches",
        title: "Metaphysical theory and spiritual indication",
        essential:
          "Metaphysical or philosophical Sufi tafsir begins with a theory of reality and reads the Qur'an through it. Ishari tafsir keeps the apparent Arabic meaning primary and proposes a spiritual indication as an additional, not replacement, layer.",
        whyItMatters:
          "The key boundary is accountability to the text. Spiritual reflection is not accepted when it displaces clear meaning or makes the wording serve an unrelated system.",
        details: [
          "Ibn al-Arabi is the course's prominent example of metaphysical interpretation.",
          "Ishari interpretation claims an allusive meaning reached through reflection and spiritual discipline.",
          "The two approaches differ in whether the proposed inner meaning remains subordinate to the apparent meaning.",
        ],
      },
      {
        eyebrow: "Acceptance test",
        title: "Six restraints on ishari interpretation",
        essential:
          "An ishari meaning must not contradict the clear meaning, must be valid in itself, must have some linguistic indication, must not conflict with Sharia or sound reason, must not be claimed as the only intended meaning, and should have corroboration elsewhere.",
        whyItMatters:
          "These conditions distinguish a possible spiritual benefit from an interpretation that is detached from the Qur'anic wording.",
        details: [
          "The apparent meaning remains true and primary.",
          "The proposed indication needs a relationship to the wording.",
          "Other revealed texts and established principles constrain it.",
          "A personal insight does not become the exclusive meaning of a verse.",
        ],
        confusion:
          "An emotionally powerful reflection is not automatically tafsir. Acceptance depends on its relationship to language and revelation.",
      },
      {
        eyebrow: "Examples",
        title: "Partial works, complete works, and attribution",
        essential:
          "Al-Naysaburi and al-Alusi include occasional ishari material. The lecture attributes a work devoted to this approach to Abd al-Rahman al-Sulami. These examples must be distinguished from metaphysical tafsir associated with Ibn al-Arabi.",
        whyItMatters:
          "Remembering whether a work contains some ishari passages or is organized around them prevents overgeneralizing an author's entire method.",
        details: [
          "Al-Naysaburi and al-Alusi are examples of partial or occasional use.",
          "Abd al-Rahman al-Sulami is associated with an entirely ishari work in the course.",
          "Authorship and attribution should be checked rather than inferred from a familiar name.",
        ],
        remember: ["Al-Naysaburi", "Al-Alusi", "Abd al-Rahman al-Sulami"],
      },
      {
        eyebrow: "Identity",
        title: "Do not confuse the two Ibn al-Arabis",
        essential:
          "The Sufi Ibn al-Arabi was an Andalusian scholar called al-Shaykh al-Akbar and is associated with metaphysical interpretation and wahdat al-wujud. A circulated “Tafseer of Ibn Arabi” is not reliably his work and is entangled with attribution to another Ibn Arabi or a later compilation.",
        whyItMatters:
          "Similar names conceal different scholarly identities and methods. An attribution cannot be treated as settled simply because it appears on a cover.",
        details: [
          "The Sufi Ibn al-Arabi is the metaphysical figure discussed in this topic.",
          "Abu Bakr Ibn al-Arabi was a Maliki jurist and a different scholar.",
          "The circulated tafsir should not be casually used as direct evidence of the Sufi Ibn al-Arabi's method.",
        ],
        confusion:
          "Ibn al-Arabi and Ibn Arabi may be rendered similarly in English. Always identify the scholar by discipline, biography, and work.",
      },
    ],
  },
  {
    slug: "shia-tafsir",
    title: "Shia Tafsir",
    shortTitle: "Shia",
    number: "05",
    questionRange: "Questions 26–28",
    overview:
      "The course presents Shia tafsir through the doctrinal authority given to the Imams, the hidden-meaning tendencies of early groups, and interpretations shaped by disputes over the Companions and succession.",
    questions: [
      { id: 26, prompt: "What is the Shia belief regarding their Imams and tafsir?" },
      { id: 27, prompt: "What are distinguishing features of early Shia tafsir?" },
      {
        id: 28,
        prompt: "How did Shia tafsirs approach the Sahabah and verses that praise them?",
      },
    ],
    concepts: [
      {
        eyebrow: "Authority",
        title: "The Imams as privileged interpreters",
        essential:
          "In the doctrine discussed, the Imams possess special authority to explain the Qur'an. Some early groups claimed hidden meanings accessible through the Imams and treated the outward sense as secondary.",
        whyItMatters:
          "An interpreter's doctrine of authority shapes which reports count, who may settle meaning, and how apparent wording relates to claimed inner knowledge.",
        details: [
          "Interpretive authority is connected to the doctrine of the Imamate.",
          "Reports are used to establish the virtues and authority of Ali and the Imams.",
          "Later Twelver approaches may be more restrained in politics while retaining strong authority claims.",
        ],
      },
      {
        eyebrow: "Early tendencies",
        title: "Esoteric and polemical readings",
        essential:
          "Early Shia tafsir is characterized in the course by hidden-meaning claims, reports identifying references to the Imams and their opponents, and polemical use of unusual or weak material.",
        whyItMatters:
          "The method cannot be understood apart from early communal disputes. Interpretations may function as arguments about legitimate leadership as much as explanations of wording.",
        details: [
          "Verses may be read as coded references to Ali, the Imams, or their opponents.",
          "Outward wording can be subordinated to an esoteric claim.",
          "Narrations supporting partisan conclusions require careful authentication.",
        ],
        confusion:
          "“Shia tafsir” covers historical diversity. The course highlights recurring doctrinal tendencies rather than claiming every author uses each tendency equally.",
      },
      {
        eyebrow: "The Companions",
        title: "Praise, restriction, and redirection",
        essential:
          "Verses understood in Sunni tafsir as praising the Companions may be restricted to Ali and those loyal to him, reinterpreted, or redirected toward the Imams. This reflects the belief that authority was wrongly taken from Ali.",
        whyItMatters:
          "The same passage can be read differently when the interpreter begins with a different account of the earliest Muslim community.",
        details: [
          "Praise of the Sahabah may be applied selectively.",
          "Critical doctrinal views of particular Companions influence interpretation.",
          "Interpretive choices reinforce a broader narrative of rightful authority.",
        ],
      },
    ],
  },
  {
    slug: "thematic-tafsir",
    title: "Thematic Tafsir",
    shortTitle: "Thematic",
    number: "06",
    questionRange: "Questions 29–32",
    overview:
      "Thematic tafsir studies either the coherence of a passage or surah as a whole, or gathers verses from across the Qur'an to understand one subject comprehensively.",
    questions: [
      { id: 29, prompt: "Explain the two types of Thematic Tafseer." },
      { id: 30, prompt: "Why do scholars focus on the thematic unity of the Qur'an?" },
      { id: 31, prompt: "What was Fazlur Rahman's role in Thematic Tafseer?" },
      { id: 32, prompt: "Name three authors who focused on thematic unity." },
    ],
    concepts: [
      {
        eyebrow: "Two scales",
        title: "Unity within a text; a topic across the Qur'an",
        essential:
          "Thematic unity asks how verses, passages, or surahs form a coherent whole. Topical tafsir gathers every relevant passage about one subject, then arranges and explains the combined guidance.",
        whyItMatters:
          "One approach protects the integrity of a surah's structure; the other protects a subject from being defined by an isolated verse.",
        details: [
          "Thematic unity looks for a central concern, ordered movement, and relationships between parts.",
          "Topical tafsir begins with a subject and studies relevant verses across the Qur'an.",
          "Both methods connect details to a larger whole.",
        ],
        confusion:
          "Thematic unity and topical tafsir are related but not identical: one begins with the bounded text, the other with a subject.",
      },
      {
        eyebrow: "Purpose",
        title: "Why coherence matters",
        essential:
          "Studying unity restores the relationship between parts and whole, explains the placement of passages, identifies recurring themes and complementary structures, and keeps isolated details from obscuring central guidance.",
        whyItMatters:
          "A long surah may move across many subjects yet still pursue a unified purpose. Coherence makes that purpose easier to see and teach.",
        details: [
          "Neighboring verses often clarify why a statement appears where it does.",
          "Surah pairs and recurring motifs can reveal deliberate structure.",
          "A coherent reading answers the claim that the Qur'an is merely scattered material.",
        ],
      },
      {
        eyebrow: "Major contribution",
        title: "Fazlur Rahman and major themes",
        essential:
          "Fazlur Rahman wrote Major Themes of the Qur'an to present the Qur'an's central ideas for modern, especially English-speaking, readers. He organized discussion around themes such as God, humanity, society, nature, revelation, eschatology, and evil.",
        whyItMatters:
          "His work is a major English-language example of presenting the Qur'an through connected themes, even as the course criticizes his modernist view of Sunnah and early transmitted interpretation.",
        details: [
          "The book is organized by ideas rather than verse-by-verse sequence.",
          "It aims to make the Qur'an's worldview legible as a whole.",
          "Its thematic contribution can be studied separately from disagreements with its modernist assumptions.",
        ],
        remember: ["Fazlur Rahman", "Major Themes of the Qur'an"],
      },
      {
        eyebrow: "Genealogy",
        title: "Scholars of relationship and unity",
        essential:
          "Fakhr al-Din al-Razi studied relationships between verses and surahs. Hamiduddin al-Farahi and Amin Ahsan Islahi developed systematic theories of coherence and surah pairing. Muhammad Draz emphasized internal unity and purpose.",
        whyItMatters:
          "Thematic study is not a single modern invention. It gathers several lines of scholarship concerned with order, relationship, and the Qur'an's integrated message.",
        details: [
          "Al-Razi: relationships among verses and surahs.",
          "Al-Farahi and Islahi: systematic coherence and paired surahs.",
          "Muhammad Draz: unity of purpose and internal coherence.",
          "Fazlur Rahman: a topic-based presentation of major Qur'anic themes.",
        ],
        remember: ["Al-Razi", "Al-Farahi", "Amin Ahsan Islahi", "Muhammad Draz"],
      },
    ],
  },
  {
    slug: "activist-tafsir",
    title: "Activist Tafsir",
    shortTitle: "Activist",
    number: "07",
    questionRange: "Questions 33–36",
    overview:
      "Activist tafsir reads the Qur'an as guidance for organized transformation of the individual, community, and society. Its urgency and accessibility made it influential, while its ideological and political framing also drew criticism.",
    questions: [
      { id: 33, prompt: "Name Sayyid Qutb's tafsir and explain who he was." },
      { id: 34, prompt: "Name Abul A'la Maududi's tafsir and explain who he was." },
      {
        id: 35,
        prompt: "What criticisms were made of their tafsirs, and to what extent are they valid?",
      },
      {
        id: 36,
        prompt: "What is the link between Sayyid Qutb and contemporary extremist movements?",
      },
    ],
    concepts: [
      {
        eyebrow: "Sayyid Qutb",
        title: "The Qur'an in the life of a movement",
        essential:
          "Sayyid Qutb was an Egyptian writer and activist associated with the Muslim Brotherhood. His Fi Zilal al-Qur'an—In the Shade of the Qur'an—presents revelation as a living guide for an organized movement transforming people and society.",
        whyItMatters:
          "The work's literary force and direct engagement with modern life helped it reach readers beyond specialist scholarly circles.",
        details: [
          "Its concern is formation and action, not only detached commentary.",
          "Political repression and postcolonial crisis shape its tone.",
          "Ideas such as jahiliyyah and divine sovereignty became especially influential.",
        ],
        remember: ["Sayyid Qutb", "Fi Zilal al-Qur'an", "Muslim Brotherhood"],
      },
      {
        eyebrow: "Abul A'la Maududi",
        title: "Islam as a comprehensive order",
        essential:
          "Abul A'la Maududi was an Indian-Pakistani journalist, thinker, and founder of Jamaat-e-Islami. His Tafhim al-Qur'an—Towards Understanding the Qur'an—emphasizes divine sovereignty and Islam as a comprehensive social and political order.",
        whyItMatters:
          "Maududi helped create a modern vocabulary for reading Qur'anic guidance as a program of individual and collective reform.",
        details: [
          "The tafsir was written for educated modern readers.",
          "It connects worship, ethics, society, law, and government.",
          "Its movement orientation parallels Qutb while arising in a different setting.",
        ],
        remember: ["Abul A'la Maududi", "Tafhim al-Qur'an", "Jamaat-e-Islami"],
      },
      {
        eyebrow: "Assessment",
        title: "Usefulness and limitations",
        essential:
          "Critics point to limited traditional madrasa formation, modern ideological categories, political readings, selectivity, and departures from inherited conventions. A balanced assessment recognizes their accessible, motivating insights while checking their claims against established tafsir, Sunnah, language, and scholarly method.",
        whyItMatters:
          "A criticism may identify a methodological weakness without cancelling everything useful in a work. Evaluation must be specific rather than partisan.",
        details: [
          "Their historical crises shape what they emphasize.",
          "Movement language can sharpen the call to action while narrowing other dimensions.",
          "Traditional sources remain a necessary control on novel political readings.",
        ],
        confusion:
          "Influence and authority are different. A widely influential explanation is not automatically the strongest interpretation.",
      },
      {
        eyebrow: "Historical influence",
        title: "Qutb and later extremism",
        essential:
          "Qutb's language about jahiliyyah, sovereignty, and struggle influenced later Islamist and extremist thinkers. Intellectual influence, however, is not identical to direct authorship of their doctrines or responsibility for every later movement.",
        whyItMatters:
          "Historical explanation requires a chain of transmission and transformation. Later readers select, extend, and sometimes radicalize ideas.",
        details: [
          "Later extremists drew on particular concepts in Qutb's writing.",
          "Those movements developed in political contexts after his death.",
          "A precise answer distinguishes influence from the claim that Qutb created every later position.",
        ],
      },
    ],
  },
  {
    slug: "scientific-tafsir",
    title: "Scientific Tafsir",
    shortTitle: "Scientific",
    number: "08",
    questionRange: "Questions 37–40",
    overview:
      "Modern encounters with science produced both a rational-enlightenment response defending Islam's reasonableness and scientific tafsir that identifies modern scientific knowledge within Qur'anic verses.",
    questions: [
      { id: 37, prompt: "Explain rational-enlightenment-based Tafseer." },
      {
        id: 38,
        prompt: "Name the two scholars famous for rational-enlightenment-based Tafseer.",
      },
      {
        id: 39,
        prompt: "What is Scientific Tafseer, and what criticisms are made of it?",
      },
      { id: 40, prompt: "Name scholars who wrote scientific tafsirs." },
    ],
    concepts: [
      {
        eyebrow: "Response to modernity",
        title: "The rational-enlightenment approach",
        essential:
          "This approach seeks to demonstrate that Islam and Qur'anic teaching are rational and compatible with accepted knowledge. It may reinterpret indeterminate matters or reports that appear irrational to modern readers.",
        whyItMatters:
          "It emerged under the intellectual pressure of Western scientific dominance and often serves an apologetic or reformist purpose.",
        details: [
          "Sir Sayyid Ahmad Khan is a major figure in this response.",
          "Muhammad Abduh is the second central figure discussed.",
          "The approach prioritizes rational defensibility in its engagement with inherited explanation.",
        ],
        remember: ["Sir Sayyid Ahmad Khan", "Muhammad Abduh"],
      },
      {
        eyebrow: "Stronger claim",
        title: "What scientific tafsir attempts",
        essential:
          "Scientific tafsir reads modern scientific facts or theories into Qur'anic passages, especially verses directing attention to the natural world. It goes beyond saying revelation encourages reflection by claiming a particular scientific discovery is encoded in the verse.",
        whyItMatters:
          "The distinction between reflection and concordism determines whether science illustrates a verse or controls its meaning.",
        details: [
          "Observation of creation can deepen recognition of Allah's power.",
          "A verse may be compatible with a scientific finding without having been revealed to teach that finding.",
          "The interpreter must not make guidance depend on a speculative scientific theory.",
        ],
        confusion:
          "“The Qur'an invites study of nature” is a safer claim than “this verse predicts this precise modern theory.”",
      },
      {
        eyebrow: "Critique",
        title: "The instability of forced concordism",
        essential:
          "Scientific knowledge changes. When an interpretation ties the Qur'an to a provisional theory, the reading can appear false when the theory changes. It may also force wording beyond its context and distract from the passage's guidance.",
        whyItMatters:
          "Revelation should not inherit the uncertainty of every current model. Interpretive confidence must match the strength of both linguistic and scientific evidence.",
        details: [
          "Theories are revised, refined, and sometimes replaced.",
          "Broad Arabic wording may be made artificially precise.",
          "Incidental natural description can eclipse moral and theological purpose.",
          "Limited use remains possible when it does not make the verse dependent on speculation.",
        ],
      },
      {
        eyebrow: "Writers",
        title: "A spectrum of scientific engagement",
        essential:
          "Al-Razi and al-Alusi include substantial discussion of natural phenomena. Muhammad Ahmad al-Iskandarani is an early scientific exegete, and Tantawi Jawhari is the prominent twentieth-century example discussed.",
        whyItMatters:
          "Scientific engagement appears in different degrees. Not every author who discusses nature makes modern science the governing method of the whole tafsir.",
        details: [
          "Al-Razi and al-Alusi: extensive engagement with natural questions inside broader tafsirs.",
          "Muhammad Ahmad al-Iskandarani: an early author identified with scientific tafsir.",
          "Tantawi Jawhari: a prominent scientific exegete whose tafsir appeared in the 1920s.",
          "The lecture also mentions later examples, including Hanafi Ahmad, Abdessalam Yassin, and Nasir Makarim Shirazi.",
        ],
        remember: ["Al-Iskandarani", "Tantawi Jawhari", "Al-Razi", "Al-Alusi"],
      },
    ],
  },
  {
    slug: "modernist-tafsir",
    title: "Modernist Tafsir",
    shortTitle: "Modernist",
    number: "09",
    questionRange: "Questions 41–43",
    overview:
      "Modernist interpreters reconsider inherited applications in light of modern intellectual, political, and social conditions. Their methods often distinguish universal purposes from historical forms and relocate interpretive authority toward context and contemporary reason.",
    questions: [
      { id: 41, prompt: "What is a modernist, and what are some modernist beliefs?" },
      {
        id: 42,
        prompt: "Give examples of how modernist beliefs affected their tafsirs.",
      },
      { id: 43, prompt: "Name modernist scholars who engaged in tafsir." },
    ],
    concepts: [
      {
        eyebrow: "Definition",
        title: "Re-reading Islam under modern conditions",
        essential:
          "Modernists seek to reinterpret Islam in response to modern intellectual, political, and social realities. They commonly distinguish universal principles from historically particular applications and ask how the rationale of a ruling should operate in changed circumstances.",
        whyItMatters:
          "This method changes the central interpretive question from “How is this ruling applied?” to “What purpose did this ruling serve, and what form serves that purpose now?”",
        details: [
          "Modern historical assumptions and hermeneutics may become interpretive tools.",
          "The authority or reliability of Sunnah may be reduced.",
          "Reader perspective and social context receive greater emphasis.",
          "Specific legal forms may be treated as historical rather than permanently normative.",
        ],
      },
      {
        eyebrow: "Consequences",
        title: "How assumptions alter conclusions",
        essential:
          "When the Sunnah is treated as secondary and legal forms as historical, verses on interest, polygyny, revelation, and social law can be reinterpreted through their proposed objectives rather than their inherited rulings.",
        whyItMatters:
          "Interpretation follows from prior commitments about revelation, history, and authority. Two readers may agree on vocabulary yet disagree because they assign different weight to Sunnah and historical application.",
        details: [
          "A legal verse may be treated as a seventh-century solution rather than a continuing form.",
          "Contemporary ethical judgments can become the lens for selecting an underlying principle.",
          "Modern hermeneutics can relocate meaning toward the reader and changing context.",
          "The course criticizes approaches that detach general objectives from the revealed forms that establish them.",
        ],
        confusion:
          "Attending to context is not uniquely modernist. The dispute concerns how context affects the continuing authority and form of a ruling.",
      },
      {
        eyebrow: "Figures",
        title: "From apologetic reform to postmodern influence",
        essential:
          "Sir Sayyid Ahmad Khan and Muhammad Abduh are early reformist figures. Fazlur Rahman represents a major renewed modernist project. Azizah al-Hibri, Khaled Abou El Fadl, Mohammed Arkoun, and Nasr Hamid Abu Zayd are among later thinkers mentioned.",
        whyItMatters:
          "The label spans different generations and methods. The shared thread is not one conclusion but a reworking of interpretive authority under modern conditions.",
        details: [
          "Sir Sayyid Ahmad Khan and Muhammad Abduh: apologetic and rational reform.",
          "Fazlur Rahman: movement from historical context to general principle and modern application.",
          "Arkoun and Abu Zayd: stronger influence from modern and postmodern theories of text.",
          "Al-Hibri and Abou El Fadl: contemporary legal and ethical reinterpretation.",
        ],
        remember: [
          "Sir Sayyid Ahmad Khan",
          "Muhammad Abduh",
          "Fazlur Rahman",
          "Mohammed Arkoun",
          "Nasr Hamid Abu Zayd",
        ],
      },
    ],
  },
  {
    slug: "quran-translations",
    title: "Translations of the Qur'an",
    shortTitle: "Translations",
    number: "10",
    questionRange: "Questions 44–47",
    overview:
      "Translation communicates Qur'anic meanings to readers of another language, but it cannot reproduce the Arabic wording, recitation, rhetoric, and full semantic range. Every rendering is therefore both access and interpretation.",
    questions: [
      { id: 44, prompt: "What is the ruling on translating the Qur'an?" },
      { id: 45, prompt: "What was the earliest European-language Qur'an translation?" },
      {
        id: 46,
        prompt: "What was the earliest English Qur'an translation by a Muslim author?",
      },
      {
        id: 47,
        prompt: "Name English translations by Muslim authors and evaluate their reliability.",
      },
    ],
    concepts: [
      {
        eyebrow: "Principle",
        title: "A translation of meanings",
        essential:
          "Translating Qur'anic meanings for communication and understanding is permitted in principle, but the translation is not itself the Arabic Qur'an. It necessarily loses or selects among linguistic, rhetorical, grammatical, and cultural dimensions.",
        whyItMatters:
          "Calling it a translation of meanings preserves the distinction between revelation's Arabic form and a human interpreter's rendering.",
        details: [
          "The Prophet's communication with non-Arab rulers supports conveying revelation across language.",
          "Practical access to guidance requires translation for many readers.",
          "Ritual use has a stricter classical debate than explanatory reading.",
          "The Hanafi discussion cited in the course favors retaining Arabic alongside written translation as a safeguard.",
        ],
        confusion:
          "A fluent translation may be trustworthy and useful without becoming equivalent to the Arabic Qur'an.",
      },
      {
        eyebrow: "European history",
        title: "Latin, polemic, and Robert of Ketton",
        essential:
          "The earliest European-language translation discussed was Latin. Robert of Ketton completed it in 1143, apparently with help from an Arabic speaker named Muhammad; it was later printed in 1543.",
        whyItMatters:
          "Translation history includes hostile as well as devotional purposes. A rendering's audience and purpose affect its choices.",
        details: [
          "The translation was produced largely for Christian polemical use.",
          "Its completion predates its printed distribution by several centuries.",
          "Early availability in Europe did not imply sympathetic or accurate representation.",
        ],
        remember: ["Latin", "Robert of Ketton", "1143", "Printed in 1543"],
      },
      {
        eyebrow: "English history",
        title: "Marmaduke Pickthall",
        essential:
          "Muhammad Marmaduke Pickthall is identified in the course as the first native English-speaking Muslim translator of the Qur'an. He completed his rendering in 1930; the first printed edition appeared in 1938.",
        whyItMatters:
          "Pickthall marks a transition from English renderings produced outside Islam to a major literary translation by a Muslim native speaker.",
        details: [
          "He wanted the Arabic printed alongside the English.",
          "The first publisher would not accept that format.",
          "His English is influential and literary, though now archaic for some readers.",
        ],
        remember: ["Muhammad Marmaduke Pickthall", "1930", "First printed edition: 1938"],
      },
      {
        eyebrow: "Evaluation",
        title: "No English rendering is interpretation-free",
        essential:
          "Muslim-authored English translations differ in style, notes, doctrine, and how visibly they separate translation from commentary. Responsible study compares renderings and checks important passages against Arabic and reliable tafsir.",
        whyItMatters:
          "“Authentic” cannot mean that an English rendering is revelation. It means judging the translator's method, beliefs, accuracy, notes, and transparency.",
        details: [
          "Muhammad Ali: early Ahmadi translation with rationalist notes and doctrinal reinterpretations.",
          "Pickthall: faithful and literary, but uses archaic English.",
          "Abdullah Yusuf Ali: widely used with extensive notes; some explanations and later editorial changes require caution.",
          "Hilali-Khan: accessible and widespread, but commentary is mixed directly into the translated text.",
          "Muhammad Asad: strong English and substantial notes, with rationalist interpretations that need checking.",
          "M. A. S. Abdel Haleem: fluent modern English attentive to context; still a human rendering to compare with Arabic.",
        ],
        remember: [
          "Muhammad Ali",
          "Marmaduke Pickthall",
          "Abdullah Yusuf Ali",
          "Hilali-Khan",
          "Muhammad Asad",
          "M. A. S. Abdel Haleem",
        ],
      },
    ],
  },
];

export const finalStudyTopics: FinalStudyTopic[] = finalStudyTopicDefinitions.map((topic) => ({
  ...topic,
  questions: topic.questions.map((question) => ({
    ...question,
    answer: tafseerFinalStudyAnswers[question.id],
  })),
}));

export const finalStudyQuestionCount = finalStudyTopics.reduce(
  (count, topic) => count + topic.questions.length,
  0,
);

export function getFinalStudyTopic(slug: string | undefined) {
  return finalStudyTopics.find((topic) => topic.slug === slug);
}
