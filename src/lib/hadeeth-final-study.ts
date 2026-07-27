import type { FinalStudyTopic } from "@/lib/final-study";

const hadeethFinalStudyTopicDefinitions: FinalStudyTopic[] = [
  {
    slug: "narrator-criticism",
    title: "Narrator Criticism",
    shortTitle: "Narrator criticism",
    number: "01",
    questionRange: "Questions 1–8",
    overview:
      "Hadith criticism tests both the people who carried a report and the route by which it reached later scholars. Biography, chronology, comparison, and disciplined reasoning work together to distinguish a plausible chain from a dependable one.",
    questions: [
      { id: 1, prompt: "What is meant by ilm al-jarh wa al-ta'dil?" },
      {
        id: 2,
        prompt: "How did the Sahabah validate the reliability of a hadith among one another?",
      },
      { id: 3, prompt: "Does rational criticism have a valid place in hadith science?" },
      {
        id: 4,
        prompt: "Discuss Ibn Hajar's levels of narrators in Taqrib al-Tahdhib.",
      },
      {
        id: 5,
        prompt: "Into how many reliability classes did scholars classify narrators?",
      },
      { id: 6, prompt: "Are the terms da'if and matruk synonyms?" },
      { id: 7, prompt: "What evidence supports al-jarh wa al-ta'dil?" },
      { id: 8, prompt: "Discuss the steps in hadith research methodology." },
    ],
    concepts: [
      {
        eyebrow: "Purpose",
        title: "Validation is evidence about transmitters",
        essential:
          "Ilm al-jarh wa al-ta'dil is the disciplined criticism and accreditation of narrators. Jarh records a relevant defect; ta'dil establishes uprightness and precision. The aim is to know whether a named person could and did carry a report reliably.",
        whyItMatters:
          "An isnad is not authenticated by its appearance. Each identity, teacher-student link, period of life, moral integrity, and accuracy must withstand investigation.",
        details: [
          "The Sahabah asked for confirmation, compared memories, requested witnesses, and checked a report against established revelation and known Prophetic practice.",
          "Later critics preserved dates, travel, teachers, students, books, memory changes, and comparative judgments.",
          "Qur'anic commands to verify reports and Prophetic warnings against false attribution support the work of criticism.",
          "A criticism must be relevant and evidence-based; personal dislike is not jarh.",
        ],
        remember: ["jarh — relevant criticism", "ta'dil — accreditation", "adalah", "dabt"],
      },
      {
        eyebrow: "Reason",
        title: "Rational criticism is necessary—but bounded",
        essential:
          "Hadith scholars reasoned about chronology, possible meetings, conflicting routes, wording, context, and contradiction with stronger evidence. Reason is therefore part of hadith criticism, but unaided preference cannot overrule an established report simply because it feels unfamiliar.",
        whyItMatters:
          "Sound criticism is historical and comparative. It asks what the evidence permits, not whether a modern reader happens to like the result.",
        details: [
          "Dates can expose an impossible teacher-student link.",
          "Parallel routes can reveal an insertion, omission, reversal, or mistaken wording.",
          "Matn criticism compares a report with the Qur'an, stronger Sunnah, known history, language, and established fact.",
          "The limits of reason prevent current assumptions from becoming an unspoken authenticity test.",
        ],
        confusion:
          "Rejecting pure rationalism does not mean abandoning reason. It means making reason answerable to transmitted and historical evidence.",
      },
      {
        eyebrow: "Classification",
        title: "Two different sets of twelve",
        essential:
          "In Taqrib al-Tahdhib, Ibn Hajar uses twelve generational levels to help test continuity, from the Sahabah through the major, middle, and minor narrators after the Tabi'un. The course also presents twelve descending reliability classes, from the Sahabah and the strongest trustworthy narrators to accused liars and fabricators.",
        whyItMatters:
          "Generation answers whether transmission was possible; reliability answers how confidently the narrator carried it. Neither question replaces the other.",
        details: [
          "Levels 1–6 move from the Sahabah through the major, middle, minor, and contemporary Tabi'un.",
          "Levels 7–9 cover major, middle, and minor followers of the Tabi'un.",
          "Levels 10–12 cover the later major, middle, and minor narrators, including figures such as Ahmad, al-Bukhari, and al-Tirmidhi.",
          "In the reliability scale, da'if is a general weak classification; matruk is a much more severe judgment for a narrator broadly abandoned as unreliable.",
        ],
        confusion:
          "Da'if and matruk are not synonyms. Every matruk narrator is weak, but not every weak narrator is matruk.",
      },
      {
        eyebrow: "Workflow",
        title: "A seven-step research sequence",
        essential:
          "List and identify every narrator; record the relevant biographical judgments; reject severe weakness; test dates and generational contact; grade an apparently continuous route by narrator quality; distinguish sahih from hasan; then seek parallel routes that confirm, expose, or strengthen it.",
        whyItMatters:
          "The sequence prevents a premature grade based on one attractive feature, such as a famous collector or a chain full of generally respected names.",
        details: [
          "Start with precise narrator identification, since shared names can refer to different people.",
          "Compare death dates, travel, teachers, students, and the wording used for transmission.",
          "Classes 1–3 support a sahih judgment when the other conditions hold; classes 4–6 may support hasan.",
          "Independent corroboration may raise repairable weakness, but it cannot rehabilitate fabrication or a severe defect.",
        ],
      },
    ],
  },
  {
    slug: "mutawatir-and-ahad",
    title: "Mutawatir & Ahad",
    shortTitle: "Mutawatir & Ahad",
    number: "02",
    questionRange: "Questions 9–18",
    overview:
      "Route count and authenticity answer different questions. Mutawatir and ahad describe how widely a report travels; sahih, hasan, and da'if describe whether its actual routes meet the conditions of acceptance.",
    questions: [
      { id: 9, prompt: "What are the two types of mutawatir?" },
      { id: 10, prompt: "Which type of mutawatir is more prevalent?" },
      { id: 11, prompt: "What is the opposite of hadith mutawatir?" },
      { id: 12, prompt: "Discuss the term ahad." },
      { id: 13, prompt: "Discuss the categories of ahad." },
      {
        id: 14,
        prompt: "How does Ahl al-Sunnah use authentic ahad reports in matters of aqidah?",
      },
      { id: 15, prompt: "Discuss the proofs for the validity of using ahad reports." },
      { id: 16, prompt: "Distinguish gharib nisbi from gharib mutlaq." },
      { id: 17, prompt: "How do the madhhabs of fiqh deal with ahad reports?" },
      { id: 18, prompt: "Why is the mursal hadith of a Sahabi acceptable?" },
    ],
    concepts: [
      {
        eyebrow: "Recurrence",
        title: "Wording and meaning can both be recurrent",
        essential:
          "Mutawatir lafzi has numerous independent routes transmitting substantially the same wording. Mutawatir ma'nawi has many reports with different wordings or incidents that converge on one meaning. Recurrence of meaning is far more common.",
        whyItMatters:
          "The classification requires sufficient independent plurality at every relevant level of the isnad, not merely many later copies of one early route.",
        details: [
          "Mutawatir transmission produces certainty because collusion upon a lie is inconceivable.",
          "Verbal recurrence is rare; the warning against deliberately lying about the Prophet is the standard example.",
          "Prayer, Hajj, fasting, zakah quantities, and other widely practiced teachings illustrate recurrence of meaning.",
          "The opposite broad category is ahad: any report whose route count does not reach mutawatir.",
        ],
        remember: ["mutawatir lafzi", "mutawatir ma'nawi", "ahad"],
      },
      {
        eyebrow: "Solitary reports",
        title: "Ahad does not mean weak",
        essential:
          "Ahad describes every report below the threshold of mutawatir. Its three route-count subtypes are mashhur, with at least three transmitters at each relevant level; aziz, with at least two; and gharib, with a single transmitter at some point.",
        whyItMatters:
          "A report can be ahad and sahih, or ahad and da'if. Multiplicity and authenticity must never be collapsed into one scale.",
        details: [
          "Gharib mutlaq is solitary at the beginning of the chain, usually with one Companion narrator.",
          "Gharib nisbi becomes solitary at a later point or relative to a particular teacher, place, or route.",
          "Rarity does not itself condemn a report; the chain and text still require grading.",
          "A mashhur report in ordinary speech may be popular without meeting the technical definition.",
        ],
        remember: ["mashhur — three or more", "aziz — at least two", "gharib — one"],
      },
      {
        eyebrow: "Authority",
        title: "Authentic ahad reports bind belief and practice",
        essential:
          "According to the Ahl al-Sunnah position taught in the course, an authentic ahad report is accepted in aqidah as well as law. The early community did not create a rule that reliable individual transmission could govern actions but never beliefs.",
        whyItMatters:
          "The question is whether the report is authentic and correctly understood, not whether its subject has been labeled belief or law.",
        details: [
          "The Qur'an commands obedience to the Messenger without restricting the command to mutawatir reports.",
          "The Prophet sent individual trustworthy Companions to teach distant communities matters of worship and belief.",
          "The people of Quba changed their prayer direction upon one reliable messenger's report.",
          "Ibn Abbas accepted Ubayy ibn Ka'b's individual report about Musa and al-Khidr in a matter of the unseen.",
        ],
      },
      {
        eyebrow: "Juristic method",
        title: "The madhhabs add different controls",
        essential:
          "The jurists accept reliable ahad evidence while differing over additional conditions. Hanafi jurists examine conflict with a narrator's practice, widespread need, and qiyas; Malik gives special weight to established Madinan practice; al-Shafi'i and Ahmad give authenticated Prophetic reports priority over analogy.",
        whyItMatters:
          "These are differences in legal method, not a simple division between schools that accept hadith and schools that do not.",
        details: [
          "The majority do not reject a report merely because its narrator acted differently; forgetfulness or another cause may explain the discrepancy.",
          "The majority also do not require every widely relevant ruling to have been reported by multitudes.",
          "A mursal report of a Sahabi is accepted because the omitted intermediary is presumed to be another Sahabi, whose uprightness is established collectively.",
          "A Tabi'i's mursal report remains a different category because the missing person is not identified.",
        ],
        confusion:
          "Mursal al-Sahabi should not be confused with the ordinary mursal of a Tabi'i who attributes a report directly to the Prophet.",
      },
    ],
  },
  {
    slug: "collection-architectures",
    title: "Collection Architectures",
    shortTitle: "Collection forms",
    number: "03",
    questionRange: "Questions 19–27",
    overview:
      "Hadith books are designed for different kinds of retrieval. A musnad follows Companion narrators, a musannaf and sunan follow subjects, a sahih follows a compiler's authenticity aim, and a mu'jam commonly follows teachers or names.",
    questions: [
      { id: 19, prompt: "Discuss the term musnad and give examples of musnad collections." },
      { id: 20, prompt: "Discuss the Musnad of Imam Ahmad." },
      { id: 21, prompt: "What is a musannaf, and what are examples of musannaf works?" },
      {
        id: 22,
        prompt: "Discuss Sahih al-Bukhari and its uniqueness among hadith works.",
      },
      { id: 23, prompt: "Discuss the sunan works." },
      { id: 24, prompt: "Discuss Sunan al-Darimi and its author." },
      { id: 25, prompt: "Discuss the Sunan of al-Daraqutni." },
      { id: 26, prompt: "What is a mu'jam work?" },
      { id: 27, prompt: "Discuss the Mu'jam works of al-Tabarani." },
    ],
    concepts: [
      {
        eyebrow: "By narrator",
        title: "The musnad gathers a Companion's corpus",
        essential:
          "A musnad is arranged primarily under the names of Companion narrators rather than legal topics. Examples include the musnads of Ahmad ibn Hanbal, al-Tayalisi, al-Humaydi, and others.",
        whyItMatters:
          "Its architecture helps trace a Companion's transmissions and compare routes, but it is less convenient for finding every report on one legal issue.",
        details: [
          "Musnad Ahmad is the largest major surviving work of this form and contains roughly thirty thousand reports with repetitions.",
          "Ahmad selected from a much larger body and transmitted the material over years.",
          "His son Abdullah edited, transmitted, and added material to the received collection.",
          "Inclusion is not a blanket sahih grade; the collection contains reports of varied strength.",
        ],
        remember: ["Musnad Ahmad", "Abdullah ibn Ahmad", "arranged by Companion"],
      },
      {
        eyebrow: "By subject",
        title: "Musannaf, sahih, and sunan serve different aims",
        essential:
          "A musannaf is arranged by subject and often includes Prophetic reports alongside statements of Companions and Successors. A sahih collection selects reports under an authenticity aim. A sunan normally organizes legal hadith by chapters of fiqh.",
        whyItMatters:
          "Collection form tells a reader how to search the book and what kinds of material to expect; it does not by itself grade every included report.",
        details: [
          "Major musannafs include those of Abd al-Razzaq and Ibn Abi Shaybah.",
          "Sahih al-Bukhari is distinctive for rigorous selection, juristic chapter headings, repetition for different deductions, and subtle relationships between headings and reports.",
          "The four canonical Sunan are Abu Dawud, al-Tirmidhi, al-Nasa'i, and Ibn Majah.",
          "Sunan books include reports of different grades and may record compiler comments or later critical judgments.",
        ],
      },
      {
        eyebrow: "Selected works",
        title: "Al-Darimi and al-Daraqutni",
        essential:
          "Abdullah ibn Abd al-Rahman al-Darimi compiled a work commonly called Sunan al-Darimi, though its broad arrangement and contents also resemble a musnad or jami. Al-Daraqutni's Sunan is a later critical legal collection that deliberately gathers variant and defective routes for expert comparison.",
        whyItMatters:
          "Neither title should tempt the reader to assume the same purpose or selection method as the four canonical Sunan.",
        details: [
          "Al-Darimi was a major third-century scholar and teacher of figures including Muslim and al-Tirmidhi.",
          "His collection includes introductory material on knowledge and transmission as well as legal chapters.",
          "Al-Daraqutni was a leading critic of hidden defects and narrator variation.",
          "His Sunan is especially useful for disputed legal evidence, not as a book claiming every report is sound.",
        ],
        remember: ["Abdullah al-Darimi", "Sunan al-Darimi", "Ali al-Daraqutni"],
      },
      {
        eyebrow: "By names",
        title: "The mu'jam maps a scholar's transmission network",
        essential:
          "A mu'jam commonly arranges reports alphabetically by the compiler's teachers, by Companion names, or by places. Al-Tabarani's three famous mu'jams are al-Kabir, al-Awsat, and al-Saghir.",
        whyItMatters:
          "Mu'jam architecture preserves who transmitted from whom and can expose rare routes that subject-arranged books make harder to see.",
        details: [
          "Al-Mu'jam al-Kabir is largely arranged by Companion narrators.",
          "Al-Mu'jam al-Awsat highlights unusual reports transmitted through al-Tabarani's teachers.",
          "Al-Mu'jam al-Saghir generally records a small selection, often one report from each teacher.",
          "The presence of a report in a mu'jam does not itself establish authenticity.",
        ],
        remember: ["al-Kabir", "al-Awsat", "al-Saghir", "Sulayman al-Tabarani"],
      },
    ],
  },
  {
    slug: "literature-and-biography",
    title: "Literature & Biography",
    shortTitle: "Literature & biography",
    number: "04",
    questionRange: "Questions 28–29, 36–37",
    overview:
      "Hadith literature is ranked by authority and purpose, while biographical works identify the people behind its chains. General narrator histories, Companion dictionaries, and city histories answer different research questions.",
    questions: [
      {
        id: 28,
        prompt:
          "What are the four rankings of hadith literature, and what is Kitab al-Tarikh by Imam al-Bukhari?",
      },
      {
        id: 29,
        prompt: "Who first compiled an independent biographical dictionary of the Companions?",
      },
      { id: 36, prompt: "Who is a Sahabi?" },
      { id: 37, prompt: "Discuss the book Tarikh Baghdad." },
    ],
    concepts: [
      {
        eyebrow: "Authority",
        title: "Four broad ranks of collections",
        essential:
          "The course ranks hadith literature in four classes: the most reliable early works; the four Sunan joined to the two Sahihs; earlier and later musnads and musannafs containing mixed material; and late collections whose otherwise untraced material often includes spurious reports.",
        whyItMatters:
          "A book's rank guides initial confidence and research priority, but a report still requires attention to the compiler's method and its particular route.",
        details: [
          "First: Malik's Muwatta, Sahih al-Bukhari, and Sahih Muslim.",
          "Second: the four Sunan which, with the two Sahihs, form the Kutub al-Sittah.",
          "Third: works such as the musnads of Abd ibn Humayd and al-Tayalisi and the musannafs of Abd al-Razzaq and Ibn Abi Shaybah.",
          "Fourth: later compilations of material absent from the early collections, much of which needs special caution.",
        ],
      },
      {
        eyebrow: "General biography",
        title: "Al-Bukhari's histories identify narrators at scale",
        essential:
          "Al-Bukhari compiled three general histories of narrators. His largest Kitab al-Tarikh contained notices for tens of thousands of transmitters and helped researchers distinguish identities, dates, teachers, students, and possible contact.",
        whyItMatters:
          "Authentication depends on knowing exactly which narrator a chain names. A biographical history turns an abbreviated name into testable historical evidence.",
        details: [
          "Ibn Sa'd's Tabaqat is the earliest major general biographical work preserved to us.",
          "Al-Bukhari's histories followed with an exceptionally large narrator record.",
          "General works differ from special dictionaries limited to one city, school, collection, or reliability class.",
          "The course identifies al-Bukhari as the first compiler of an independent dictionary devoted to the Companions.",
        ],
        remember: ["Ibn Sa'd — al-Tabaqat", "al-Bukhari — al-Tarikh"],
      },
      {
        eyebrow: "The Companions",
        title: "A Sahabi is defined by meeting, faith, and death upon faith",
        essential:
          "A Sahabi is a person who met the Prophet while believing in him and died as a Muslim. Length of companionship and number of reports affect biography, but are not part of the minimum definition.",
        whyItMatters:
          "The definition governs whether a report is treated as Companion transmission and whether an apparent omission is mursal al-Sahabi.",
        details: [
          "Seeing the Prophet is not required where another form of meeting is established.",
          "Someone who met him before believing but never met him afterward does not meet the definition on that encounter alone.",
          "A believer who later permanently left Islam is not counted among the Sahabah.",
        ],
      },
      {
        eyebrow: "City history",
        title: "Tarikh Baghdad is a map of scholarly Baghdad",
        essential:
          "Al-Khatib al-Baghdadi's Tarikh Baghdad combines a description of the city with 7,831 biographies of notable men and women—especially hadith scholars—who were born there, lived there, visited, or taught there.",
        whyItMatters:
          "City histories reconstruct travel, teaching networks, dates, and critical judgments that can confirm or challenge an isnad.",
        details: [
          "Entries include names, kunyahs, dates, biographical details, and scholars' reliability judgments.",
          "Companions appear first, followed by people named Muhammad, then a largely alphabetical arrangement.",
          "Kunyah entries and women are gathered in later sections.",
          "Al-Khatib normally names his sources and frequently evaluates the reports he transmits.",
        ],
        remember: ["al-Khatib al-Baghdadi", "Tarikh Baghdad", "7,831 biographies"],
      },
    ],
  },
  {
    slug: "sahih-and-sunan-compilers",
    title: "Sahih & Sunan Compilers",
    shortTitle: "Sahih & Sunan",
    number: "05",
    questionRange: "Questions 30–35",
    overview:
      "The great compilers were not passive collectors. Their selection rules, chapter architecture, route comparison, terminology, and introductions teach later readers how evidence should be evaluated.",
    questions: [
      { id: 30, prompt: "What prompted Imam al-Bukhari to write his Sahih?" },
      { id: 31, prompt: "How many years did it take Imam al-Bukhari to write his book?" },
      { id: 32, prompt: "What were Imam al-Bukhari's conditions for recording hadith?" },
      {
        id: 33,
        prompt:
          "How can scholars and students benefit from the methodology in the introduction to Sahih Muslim?",
      },
      { id: 34, prompt: "How are the Sahih and Sunan works relevant to contemporary life?" },
      {
        id: 35,
        prompt:
          "What new term did Imam al-Tirmidhi establish, and how did it influence hadith literature?",
      },
    ],
    concepts: [
      {
        eyebrow: "Al-Bukhari",
        title: "A concise authentic collection, built over sixteen years",
        essential:
          "Ishaq ibn Rahawayh's wish that someone compile a concise collection of authentic Prophetic reports prompted al-Bukhari's project. Al-Bukhari worked on it for sixteen years, selecting from an immense body of transmissions.",
        whyItMatters:
          "The book's authority comes from a sustained critical project—selection, comparison, arrangement, and scholarly reception—not from mere age or fame.",
        details: [
          "Al-Bukhari required reliable, precise narrators and a continuous chain.",
          "He applied a particularly strict standard for evidence that contemporaneous narrators actually met, not merely that a meeting was chronologically possible.",
          "The report also had to be free of contradiction with stronger transmission and hidden defects.",
          "His headings and repeated placement of reports disclose legal and interpretive deductions.",
        ],
        remember: ["Ishaq ibn Rahawayh", "sixteen years", "continuity", "proven meeting"],
      },
      {
        eyebrow: "Muslim",
        title: "The introduction teaches ethical and comparative transmission",
        essential:
          "Sahih Muslim's introduction warns against transmitting everything one hears, explains why reports from unreliable narrators must be avoided, and distinguishes narrator levels. The collection then groups routes so wording and transmission differences can be studied together.",
        whyItMatters:
          "Students learn that honesty includes selection and disclosure. Preserving a report responsibly requires knowing its carriers and comparing its versions.",
        details: [
          "Separate principal evidence from routes cited only for corroboration.",
          "Compare wordings and isnads before merging them into one paraphrase.",
          "Do not lend Prophetic authority to material merely because it circulates.",
          "Use compiler introductions as methodological statements, not ceremonial prefaces.",
        ],
      },
      {
        eyebrow: "Living guidance",
        title: "Canonical books remain relevant through method and meaning",
        essential:
          "The Sahih and Sunan works preserve Prophetic guidance on worship, character, family, law, society, and public responsibility. They also model disciplined source criticism for new questions.",
        whyItMatters:
          "Contemporary relevance is not produced by detaching reports from scholarship; it comes from authenticating, understanding context, reconciling evidence, and applying enduring guidance carefully.",
        details: [
          "A canonical collection's status does not make every supporting or suspended item identical in grade.",
          "Legal chapters preserve disagreement and evidence needed for responsible application.",
          "Ethical and spiritual reports address recurring human problems, not only historical curiosities.",
          "Modern use still requires language, context, fiqh, and qualified explanation.",
        ],
      },
      {
        eyebrow: "Al-Tirmidhi",
        title: "Hasan made the middle grade explicit",
        essential:
          "Al-Tirmidhi is credited in the course with distinguishing hasan as a named grade between sahih and da'if. His Jami also records route notes, grading language, hidden defects, and the practice of jurists.",
        whyItMatters:
          "The term gave later scholarship a more precise vocabulary for accepted reports whose narrator precision falls below the sahih level.",
        details: [
          "Hasan is accepted evidence, not a polite word for rejected.",
          "Hasan li-dhatihi is independently acceptable with lesser precision.",
          "Hasan li-ghayrihi results when independent support repairs mild weakness.",
          "Al-Tirmidhi's combinations such as hasan sahih require attention to his usage and multiple routes.",
        ],
        remember: ["hasan", "Jami al-Tirmidhi", "grading plus juristic practice"],
      },
    ],
  },
  {
    slug: "women-in-hadith",
    title: "Women in Hadith",
    shortTitle: "Women in hadith",
    number: "06",
    questionRange: "Questions 38–39",
    overview:
      "Women were recipients, critics, teachers, travelers, and public transmitters of hadith. Their participation was not an exception to Islamic scholarship but part of its normal transmission network.",
    questions: [
      { id: 38, prompt: "How does Islam view women in general?" },
      { id: 39, prompt: "What was the role of women in narrating hadith?" },
    ],
    concepts: [
      {
        eyebrow: "Human worth",
        title: "Spiritual responsibility and intellectual capacity are shared",
        essential:
          "Islam addresses women as morally responsible believers, recipients of revelation, seekers of knowledge, and contributors to the community. Distinct legal responsibilities do not imply lesser spiritual worth or an inability to preserve religious knowledge.",
        whyItMatters:
          "The history of hadith transmission makes little sense if women are viewed only as passive subjects of law rather than authorities who taught it.",
        details: [
          "Women asked the Prophet direct questions and preserved answers needed by the whole community.",
          "Their reports cover worship, family life, law, medicine, character, and the Prophet's private practice.",
          "Reliability is evaluated through the same scholarly principles of integrity, precision, and transmission.",
        ],
      },
      {
        eyebrow: "Transmission",
        title: "Women taught every generation of hadith scholars",
        essential:
          "Aishah was a major Companion authority who narrated, corrected misunderstandings, and issued legal judgments. Later women studied books, traveled, granted ijazah, taught publicly, and transmitted major collections to male and female students.",
        whyItMatters:
          "Their participation preserved routes, recensions, and critical knowledge that would otherwise have been lost.",
        details: [
          "Women were active as students and teachers from the Companion generation onward.",
          "Karimah al-Marwaziyyah became a respected transmitter of Sahih al-Bukhari.",
          "Biographical dictionaries record women whose lectures attracted leading scholars.",
          "The decline of participation in later periods reflects historical conditions, not a rule against women's scholarship.",
        ],
        remember: ["Aishah bint Abi Bakr", "Karimah al-Marwaziyyah", "ijazah", "public teaching"],
      },
    ],
  },
  {
    slug: "comprehensive-works",
    title: "Comprehensive Works",
    shortTitle: "Comprehensive works",
    number: "07",
    questionRange: "Questions 40–44",
    overview:
      "Later scholars made the inherited hadith corpus easier to navigate through comprehensive collections, commentaries, dictionaries, and syntheses. Each work solves a distinct reading problem.",
    questions: [
      { id: 40, prompt: "Discuss the jami works." },
      { id: 41, prompt: "Why is Fath al-Bari an important book?" },
      {
        id: 42,
        prompt: "What is the difference between Jami al-Ulum wa al-Hikam and Fath al-Bari?",
      },
      { id: 43, prompt: "Discuss the works of Ibn al-Athir." },
      { id: 44, prompt: "Discuss the biography of al-Suyuti and his works." },
    ],
    concepts: [
      {
        eyebrow: "Synthesis",
        title: "Jami works gather a broad field into one architecture",
        essential:
          "A jami spans the major domains of religion rather than only legal chapters. Later comprehensive works also gathered reports from existing books, omitted repeated chains for brevity, and rearranged material for easier retrieval.",
        whyItMatters:
          "A synthesis expands access, but omissions and rearrangement mean the reader may need to return to the source collection for the full isnad, exact wording, and compiler context.",
        details: [
          "Jami al-Tirmidhi is an early broad collection combining hadith, grades, and juristic practice.",
          "Ibn al-Athir's Jami al-Usul gathers reports from six major works and arranges chapters alphabetically.",
          "Al-Suyuti's comprehensive projects sought to gather an even wider hadith corpus.",
          "A jami's scope is broader than a sunan's normal legal organization.",
        ],
      },
      {
        eyebrow: "Commentary",
        title: "Fath al-Bari unlocks Sahih al-Bukhari",
        essential:
          "Ibn Hajar's Fath al-Bari is the pre-eminent extended commentary on Sahih al-Bukhari. It explains chapter headings, variant routes and wordings, narrator questions, legal deductions, vocabulary, apparent conflicts, and earlier scholarly discussions.",
        whyItMatters:
          "Al-Bukhari's method is often compressed into the relationship between a heading and selected reports. Fath al-Bari makes those relationships and their evidentiary background visible.",
        details: [
          "It draws together centuries of commentary and hadith criticism.",
          "It traces additional routes that clarify suspended or abbreviated citations.",
          "It compares juristic conclusions without reducing the book to one legal school.",
          "Its importance is tied to both the authority and the unusual architecture of Sahih al-Bukhari.",
        ],
        remember: ["Ibn Hajar al-Asqalani", "Fath al-Bari", "commentary on Sahih al-Bukhari"],
      },
      {
        eyebrow: "Scope",
        title: "Two commentaries, two very different corpora",
        essential:
          "Ibn Rajab's Jami al-Ulum wa al-Hikam comments on a compact set of foundational comprehensive hadiths, expanding al-Nawawi's Forty with additional reports. Fath al-Bari comments across the full architecture of Sahih al-Bukhari.",
        whyItMatters:
          "The first is a focused curriculum of core principles; the second is a vast collection commentary requiring attention to thousands of reports, chapters, routes, and legal deductions.",
        details: [
          "Jami al-Ulum wa al-Hikam is organized around selected jawami al-kalim—concise Prophetic statements with wide meaning.",
          "Fath al-Bari follows al-Bukhari's books and chapters.",
          "Both synthesize earlier scholarship, but their source corpora and research uses differ.",
        ],
        confusion:
          "The word jami in Ibn Rajab's title describes a gathering of sciences and wisdoms; it does not make the book the same collection form as Jami al-Tirmidhi.",
      },
      {
        eyebrow: "Ibn al-Athir",
        title: "Hadith retrieval, rare words, and Companion biography",
        essential:
          "The hadith scholar Majd al-Din Ibn al-Athir compiled Jami al-Usul fi Ahadith al-Rasul and al-Nihayah fi Gharib al-Hadith. Another Ibn al-Athir, Izz al-Din, compiled the celebrated Companion dictionary Usd al-Ghabah.",
        whyItMatters:
          "Several brothers share the name Ibn al-Athir. Identifying the author prevents distinct works in hadith, language, and history from being assigned to one person.",
        details: [
          "Jami al-Usul gathers material from al-Muwatta and five central hadith collections, omitting full chains and arranging subjects alphabetically.",
          "Al-Nihayah explains unusual vocabulary in hadith literature.",
          "Usd al-Ghabah alphabetically gathers thousands of Companion biographies and critically compares earlier sources.",
        ],
        remember: ["Majd al-Din — Jami al-Usul, al-Nihayah", "Izz al-Din — Usd al-Ghabah"],
      },
      {
        eyebrow: "Al-Suyuti",
        title: "A prolific late encyclopedist",
        essential:
          "Jalal al-Din al-Suyuti was born in 849 AH, lost his father at six, studied with a large network of teachers, and produced hundreds of works—often abridging, arranging, or commenting on earlier scholarship.",
        whyItMatters:
          "His work became an important gateway into hadith terminology, recurrent reports, narrator biography, and large-scale collection, even as contemporaries debated his compilatory method.",
        details: [
          "Tadrib al-Rawi is a major commentary on al-Nawawi's Taqrib in hadith terminology.",
          "Tabaqat al-Huffaz treats generations of hadith masters.",
          "Al-Azhar al-Mutanathirah gathers reports classed as mutawatir.",
          "Al-Jami al-Saghir and the larger jami projects organize a broad inherited corpus for retrieval.",
        ],
        remember: ["Jalal al-Din al-Suyuti", "849 AH", "Tadrib al-Rawi", "over 600 works"],
      },
    ],
  },
];

const answerConceptGroups: Array<{ questionIds: number[]; conceptIndexes: number[] }> = [
  { questionIds: [1, 2, 7], conceptIndexes: [0] },
  { questionIds: [3], conceptIndexes: [1] },
  { questionIds: [4, 5, 6], conceptIndexes: [2] },
  { questionIds: [8], conceptIndexes: [3] },
  { questionIds: [9, 10], conceptIndexes: [0] },
  { questionIds: [11, 12, 13, 16], conceptIndexes: [1] },
  { questionIds: [14, 15], conceptIndexes: [2] },
  { questionIds: [17, 18], conceptIndexes: [3] },
  { questionIds: [19, 20], conceptIndexes: [0] },
  { questionIds: [21, 22, 23], conceptIndexes: [1] },
  { questionIds: [24, 25], conceptIndexes: [2] },
  { questionIds: [26, 27], conceptIndexes: [3] },
  { questionIds: [28], conceptIndexes: [0, 1] },
  { questionIds: [29], conceptIndexes: [1] },
  { questionIds: [36], conceptIndexes: [2] },
  { questionIds: [37], conceptIndexes: [3] },
  { questionIds: [30, 31, 32], conceptIndexes: [0] },
  { questionIds: [33], conceptIndexes: [1] },
  { questionIds: [34], conceptIndexes: [2] },
  { questionIds: [35], conceptIndexes: [3] },
  { questionIds: [38], conceptIndexes: [0] },
  { questionIds: [39], conceptIndexes: [1] },
  { questionIds: [40], conceptIndexes: [0] },
  { questionIds: [41], conceptIndexes: [1] },
  { questionIds: [42], conceptIndexes: [2] },
  { questionIds: [43], conceptIndexes: [3] },
  { questionIds: [44], conceptIndexes: [4] },
];

const answerConceptIndexes = new Map(
  answerConceptGroups.flatMap(({ questionIds, conceptIndexes }) =>
    questionIds.map((questionId) => [questionId, conceptIndexes] as const),
  ),
);

export const hadeethFinalStudyTopics: FinalStudyTopic[] = hadeethFinalStudyTopicDefinitions.map(
  (topic) => ({
    ...topic,
    questions: topic.questions.map((question) => ({
      ...question,
      answer: (answerConceptIndexes.get(question.id) ?? []).flatMap((conceptIndex) => {
        const concept = topic.concepts[conceptIndex];
        return concept ? [concept.essential, ...concept.details] : [];
      }),
    })),
  }),
);

export const hadeethFinalStudyQuestionCount = hadeethFinalStudyTopics.reduce(
  (count, topic) => count + topic.questions.length,
  0,
);

export function getHadeethFinalStudyTopic(slug: string | undefined) {
  return hadeethFinalStudyTopics.find((topic) => topic.slug === slug);
}
