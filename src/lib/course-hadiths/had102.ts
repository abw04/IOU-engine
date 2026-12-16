// The hadiths studied in each HAD 102 module, written from "HAD 102 exam revision all modules.md"
// (which is drawn from the module PDFs). Narrators, collections, numbers and gradings are given
// only where the course gives them; a missing field means the course does not give it.
// "flag" repeats the notes' "Items to verify".

export type CourseHadith = {
  /** Module (lesson) number */
  module: number;
  /** Number in The Best in Islam, where the course gives it */
  bookNo?: number;
  /** A "best" hadith the module is built on, rather than a supporting narration */
  main?: boolean;
  /** Key wording, as the course quotes it */
  text: string;
  narrator?: string;
  /** Collection and number, as the course cites them */
  source?: string;
  /** Grading, where the course gives one */
  grade?: string;
  /** Context the lecture gives */
  info: string;
  /** What the lecture draws from it */
  studied: string;
  flag?: string;
};

export const had102Hadiths: CourseHadith[] = [
  // Module 1
  {
    module: 1,
    main: true,
    text: "The best of you are those who live the longest and are best in character.",
    narrator: "Abu Hurayrah",
    source: "Ahmad [S.J.S. 3262]",
    info: "Said in answer to \"Who is the best of people?\" It opens the course, a commentary on Dr. Bilal Philips' The Best in Islam, offered as an authenticated alternative to Fada'il al-A'mal.",
    studied:
      "Long life is a blessing from Allah but a two-edged sword: a full blessing only with good character. A Muslim wishes for long life only to do more good, which is why Islam opposes euthanasia.",
  },
  {
    module: 1,
    main: true,
    text: "The best of you are those who live the longest and are best in deeds.",
    narrator: "Jabir ibn 'Abdillah",
    source: "Ahmad, al-Hakim [S.J.S. 3263]; also from 'Abdullah ibn Busr in at-Tirmidhi",
    info: 'The second wording of the "longest life" hadith.',
    studied:
      "Read with Abu Hurayrah's wording, it shows that good character means good deeds: good character is the manifestation of good deeds.",
  },
  {
    module: 1,
    text: "The best of people is he whose life is long and deeds good; the worst is he whose life is long and deeds evil.",
    narrator: "Abu Bakrah",
    info: "Gives the other edge of the sword.",
    studied:
      "A long life of evil means greater punishment, and habitual evil makes repentance hard (people who delay Hajj to old age often die first). Allah's mercy shows even in Hell: a disbeliever's shorter life limits his sins. Righteousness begins now.",
  },
  {
    module: 1,
    main: true,
    text: "The best earnings are a blessed sale and the work of a man's own hands.",
    narrator: "Abu Burdah ibn Niyar",
    info: "The second theme of the module, on earning a living.",
    studied:
      'A blessed sale has two conditions: no deception ("Whoever cheats is not of us"; the unmilked sheep, wet grain under dry) and halal goods (no alcohol, dead animals, pigs, dogs or idols). Manual labour is elevated: Dawud ate from his own labour though he was a king.',
  },
  // Module 2
  {
    module: 2,
    main: true,
    text: "Cutting firewood, carrying it on your back and selling it is better than begging, whether people give or refuse.",
    narrator: "Abu Hurayrah",
    source: "al-Bukhari, Muslim, Malik (Mishkat)",
    info: "The one who begs without just cause comes on the Day of Judgment with no flesh on his face.",
    studied:
      "Begging without need is haram. Welfare is a valid safety net ('Umar's guilds), but quitting work to live on welfare and go out for 3 or 40 days is not Islamic. \"The means determine the ends\": an obligation is not met through haram means, except in life-and-death necessity.",
  },
  {
    module: 2,
    main: true,
    text: "The best dinar is one spent on family, on one's horse in Allah's path, and on one's companions in Allah's path.",
    narrator: "Thawban",
    source: "Muslim, at-Tirmidhi, an-Nasa'i, Ibn Majah, Ahmad [S.J.S. 1103]",
    info: 'Supported by Asma\' ("Spend and do not count… do not hoard") and Abu Umamah ("spending your surplus is better… begin with your dependants").',
    studied:
      "Family comes first; live within your means and avoid debt; keep wealth circulating (zakah) and do not hoard staples. Fi sabilillah has always meant jihad, not 40-day tours, and must be taught in context. Read related narrations together: Abu Bakr gave all, 'Umar half, but Sa'd was allowed only a third.",
  },
  {
    module: 2,
    bookNo: 7,
    main: true,
    text: "The best believers are those with the best character.",
    narrator: "'Abdullah ibn 'Umar",
    source: "Ibn Majah, al-Hakim [S.J.S. 1128]",
    info: "Session 3 of the module, continued in Module 3. Supported by narrations from Anas, Jabir, Usamah ibn Shurayk, an-Nawwas ibn Sam'an and Abu ad-Darda'.",
    studied:
      'Good character is achievable by everyone, or it would not be set as a goal ("I was only sent to perfect noble character"). Iman always comes with righteous deeds. Each pillar has a character goal: the shahadah builds openness, salah good speech and limbs.',
  },
  {
    module: 2,
    main: true,
    text: "The best of you are the best in character.",
    narrator: "'Abdullah ibn 'Amr",
    source: "Ahmad, at-Tayalisi [S.J.S. 3259]; al-Bukhari, Muslim",
    info: "The companion wording to Hadith 7.",
    studied:
      'Applied to marriage ("If someone whose religion and character please you proposes, marry him") and to treating the young with mercy and the old with respect.',
  },
  // Module 3
  {
    module: 3,
    text: "Righteousness is good character.",
    narrator: "an-Nawwas ibn Sam'an",
    source: "Sahih Muslim",
    info: 'The key supporting narration for the character hadiths; at-Tirmidhi adds "The believer with the most perfect faith is the one with the best character."',
    studied:
      'Rituals are not righteousness in themselves; they are designed to produce righteous character (against asking only whether a suitor is a "namazi"). Each pillar of Islam and iman builds a trait, from openness (shahadah) to a stable personality (qadr).',
  },
  {
    module: 3,
    text: "You have two traits Allah loves: intelligence and deliberateness.",
    narrator: "Said to al-Ashajj 'Abd al-Qays",
    info: "He asked whether the traits were old or new; they had long been with him, and he praised Allah for creating him with them.",
    studied:
      "Good character is partly inborn and partly acquired. Allah gives everyone some traits others lack, which levels the playing field; otherwise rewarding some and punishing others would be unfair.",
  },
  {
    module: 3,
    text: "The dearest to me and closest to me in sitting on the Day of Judgment are those best in character.",
    narrator: "Jabir",
    source: "al-Bukhari, al-Adab al-Mufrad",
    info: "One of the supporting character narrations, with Usamah ibn Shurayk: the best thing given to a person is good character.",
    studied:
      "Shows the reward attached to character, supporting the module's claim that character is the goal of worship.",
  },
  // Module 4
  {
    module: 4,
    main: true,
    text: "The best charity is given when one has surplus wealth; the upper hand is better than the lower hand; and begin with your dependants.",
    narrator: "Hakim ibn Hizam",
    info: 'Wealth with power corrupts: "If the son of Adam had a valley of gold he would want another."',
    studied:
      'Giving when wealthy overcomes greed: the greater the effort, the greater the reward. The upper hand is the giver (the Sufi claim that the taker is "upper" is rejected). Charity begins at home.',
  },
  {
    module: 4,
    main: true,
    text: "The best charity is that given with great difficulty by one who has little.",
    info: "Seems to contradict the surplus-wealth hadith.",
    studied:
      "Reconciled by hardship overcome: the wealthy overcome greed, the destitute overcome need. Also best: giving when healthy and covetous, hoping for wealth and fearing poverty.",
  },
  {
    module: 4,
    main: true,
    text: "The best charity is to a resentful relative.",
    info: "The relative is needy but proud, loud-mouthed and thankless.",
    studied:
      'Giving anyway defeats your own pride: "Whoever humbles himself for Allah, Allah raises him."',
  },
  {
    module: 4,
    main: true,
    text: '"Umm Sa\'d has died; what is the best charity?" "Water."',
    narrator: "Sa'd (ibn 'Ubadah)",
    info: 'He dug a well and said: "This is for Umm Sa\'d."',
    studied:
      "Water is still the best gift where over a billion people lack it. With Ibn al-Qayyim: the best charity for the dead is what benefits them most, and the best meets a need continuously (sadaqah jariyah).",
  },
  {
    module: 4,
    text: "Save yourselves from the Fire, even with half a date.",
    info: "'A'ishah gave a poor woman three dates; she gave one to each daughter and split the third between them. \"Allah has saved her from the Fire.\"",
    studied:
      "Part of the benefits of charity: it saves from Hell, does not decrease wealth, extinguishes sins as water extinguishes fire, and (with 2:274) cures depression.",
  },
  // Module 5
  {
    module: 5,
    bookNo: 48,
    main: true,
    text: "The best things with which to change grey hair are henna and katam.",
    narrator: "Abu Dharr al-Ghifari",
    info: "Henna gives orange-red; katam, from a Yemeni tree, darkens it to deep red, almost black.",
    studied:
      "Leads into the rulings on colours. Colours are worldly affairs, so all are allowed except what is prohibited. Henna and dye soak into the skin, so wudu is valid; nail polish forms a barrier, so it is not.",
    flag: 'The katam plant appears in the transcript as "Mimosa flada". Check the botanical name if you need it.',
  },
  {
    module: 5,
    bookNo: 47,
    main: true,
    text: '"I saw the Messenger of Allah dye with yellow; nothing was dearer to him."',
    narrator: "Zayd ibn Aslam, about 'Abdullah ibn 'Umar",
    info: "Ibn 'Umar dyed his beard, clothes and turban yellow (sufrah). He is one of the four 'Abdullahs, the jurist-Companions, and imitated everything the Prophet ﷺ did.",
    studied:
      "Other narrations say the Prophet ﷺ had few white hairs and hardly dyed, and other senior Companions did not use yellow, so it is a personal preference, not an obligation.",
  },
  {
    module: 5,
    text: '\'Usfur garments are the clothing of the disbelievers. "Why not give it to your family to wear?"',
    narrator: "'Abdullah ibn 'Amr ibn al-'As",
    source: "Sahih Muslim",
    info: "Ibn 'Amr burned his 'usfur garment after the Prophet ﷺ asked about it. Al-Bara' (Abu Dawud, sahih) saw the Prophet ﷺ in a red garment, and he wore a red cloak at Mina near the end of his life.",
    studied:
      "Saffron and 'usfur are prohibited for men; plain red is makruh, since he disliked it yet wore it. The lecturer points out that Siddiqi's translation of Sahih Muslim wrongly renders 'usfur as \"yellow\".",
  },
  {
    module: 5,
    text: '"Change this with something, but avoid black."',
    info: "Said about Abu Bakr's father Abu Quhafah, whose hair was white. Ibn 'Abbas: people at the end of time will dye black like pigeons' crops and not smell Paradise.",
    studied:
      "Black dye is generally not permitted; it is allowed for mujahidin, haram for deception (marriage, jobs), and many permit it for adornment between spouses.",
  },
  {
    module: 5,
    text: '"Whoever introduces something new into this affair of ours, it is rejected."',
    info: "Cited with 5:3 for the maxim on worship.",
    studied:
      'Worldly affairs: everything is permitted except what is prohibited. Worship: everything is prohibited except what is prescribed. "Woe to the heels from the Fire" shows wudu is an act of submission.',
  },
  // Module 6
  {
    module: 6,
    main: true,
    text: "The best charities are the shade of a tent in Allah's path, a servant given in Allah's path, or a mature (stud) camel given in Allah's path.",
    narrator: "Abu Umamah",
    info: "It concerns charity at the time of jihad, when the Ummah's need is greatest.",
    studied:
      "Supporting legitimate jihad is the best charity then. Legitimate jihad is declared by the state and recognised by scholars, not by a small group. Mirza Ghulam Ahmad, backed by the British, called for cancelling jihad, which the Ummah cannot do.",
    flag: "The transcript's translation gives only \"shade of a tent … or a mature female camel\", but the Arabic has three items: a tent's shade, a servant and a stud camel.",
  },
  {
    module: 6,
    bookNo: 29,
    main: true,
    text: "The best companions with Allah are those best to their companions; the best neighbours with Allah are those best to their neighbours.",
    narrator: "'Abdullah ibn 'Amr",
    info: '"Best" means most rewarded; linked to "The best of people are the most beneficial to people."',
    studied:
      'Friends help or hinder our worship: "A man is on the religion of his friend"; the musk seller and the blacksmith; two who love each other for Allah are in the shade of the Throne. Your best friend should be a believer, though you are friendly to all.',
  },
  {
    module: 6,
    text: "A man follows the religion of his friend.",
    narrator: "Abu Hurayrah",
    source: "Abu Dawud 4833",
    grade: "hasan (al-Albani)",
    info: "Studied with the musk seller and blacksmith parable (Abu Musa, Sahih Muslim 2628).",
    studied: "Company shapes faith, so choose friends who remind you of Allah.",
  },
  {
    module: 6,
    text: "Jibril kept urging me about the neighbour until I thought he would make him an heir.",
    narrator: "'A'ishah",
    source: "Sahih Muslim 2624",
    info: 'With 4:36 and "Not a believer who fills his stomach while his neighbour is hungry" (Ibn \'Abbas, al-Adab al-Mufrad 112, sahih).',
    studied:
      "Neighbourliness is part of faith: give gifts to the nearest door ('A'ishah, al-Adab al-Mufrad 107, sahih), \"even a burnt sheep's hoof\" (Umm Bujayd, an-Nasa'i 2574, sahih). It extends to global neighbourliness and opens the way for da'wah.",
  },
  {
    module: 6,
    main: true,
    text: "The best number of companions is four, of expeditions 400, of armies 4,000; 12,000 will not be defeated for small numbers.",
    narrator: "Ibn 'Abbas",
    source: "Abu Dawud 2611",
    grade: "mursal (Abu Dawud)",
    info: "Abu Dawud says the correct view is that it is mursal: the Companion link is missing.",
    studied:
      'With "One traveller is a devil, two are two devils, three are a convoy": travel in three or more. Al-Ghazali explains four: two fetch needs while two guard. Fewer is not haram; four is ideal.',
  },
  // Module 7
  {
    module: 7,
    bookNo: 33,
    main: true,
    text: "The best day with Allah is the Day of Jumu'ah.",
    narrator: "Abu Hurayrah",
    source: "Muslim",
    info: "On it Adam was created, sent down, forgiven and died; the Hour will come on it; every animal waits in fear until sunrise; and it contains an hour in which du'a is answered.",
    studied:
      "Adam's descent was not an evil but Allah's plan. Friday is a day to reflect on preparing for the Hour, an Eid (do not fast it alone), with ghusl recommended. There is no \"Friday Muslim\": abandoning prayer is disbelief.",
  },
  {
    module: 7,
    text: "Send abundant blessings on me on Friday; they are presented to me. Allah has forbidden the earth from consuming the bodies of the Prophets.",
    narrator: "Aws ibn Aws",
    source: "Ahmad, Abu Dawud, at-Tirmidhi, an-Nasa'i",
    info: "The Companions asked how, when his body would have decayed.",
    studied:
      'The Barelwis built on it the belief that the Prophet ﷺ is alive and hadir wa nadhir (present and seeing everywhere), with the "Muhammadan light". The lecturer calls this serious misguidance.',
  },
  {
    module: 7,
    text: "The answered hour on Friday: from when the imam sits until the prayer is finished.",
    narrator: "Abu Musa al-Ash'ari, from Ibn 'Umar",
    source: "Sahih Muslim",
    info: "The other view, from 'Abdullah ibn Salam (in Abu Hurayrah's narration in al-Muwatta, Abu Dawud and at-Tirmidhi), is the last hour before Maghrib; Ka'b al-Ahbar first said once a year, then checked the Torah.",
    studied:
      'Both are authentic; Abu Musa\'s is the strongest because it is attributed to the Prophet ﷺ and in Sahih Muslim. "Hour" means a time, not sixty minutes.',
  },
  {
    module: 7,
    bookNo: 34,
    main: true,
    text: "The greatest days with Allah are the Day of Sacrifice and the days after it.",
    info: "Eid al-Adha and the Days of Tashriq (11th–13th Dhul-Hijjah), honoured for Ibrahim's sacrifice.",
    studied: 'One of the module\'s three "best days" hadiths.',
  },
  {
    module: 7,
    bookNo: 32,
    main: true,
    text: "The best days of this world are the ten days.",
    narrator: "Jabir ibn 'Abdillah",
    grade: "authentic (per the notes)",
    info: "Some take them as the first ten of Dhul-Hijjah; the lecturer presents the majority view as the last ten of Ramadan, which contain Laylat al-Qadr.",
    studied:
      "Encourages i'tikaf in the last ten nights, as much as one can, and seeking Laylat al-Qadr in all the odd nights rather than relying on the 27th.",
    flag: 'The lecturer says the majority take "the ten days" as the last ten of Ramadan. Many references favour the first ten of Dhul-Hijjah, so give the lecturer\'s view in the exam and mention the other.',
  },
  // Module 8
  {
    module: 8,
    bookNo: 35,
    main: true,
    text: "The best of you are those best in repaying debts.",
    narrator: "Abu Hurayrah",
    source: "al-Bukhari, Muslim",
    info: "The Prophet ﷺ owed a man a camel of a certain age; only an older, more valuable one could be found, and he ordered it given.",
    studied:
      "Pay back, even better than owed: extra given voluntarily is not riba; extra stipulated by the lender is. Debt (dayn) means submission and humiliation. Take it only with an intention and ability to repay, for a permissible purpose, written down with a fixed term (2:282).",
  },
  {
    module: 8,
    text: "The Prophet ﷺ sought refuge from sin and heavy debt (al-ma'tham wal-maghram): the indebted man lies when he speaks and breaks his promises.",
    source: "al-Bukhari 832, Muslim 589",
    info: 'With \'Umar: "Debt begins with worry and ends with war."',
    studied:
      "Shows the moral harm of debt for individuals, and by extension the harm of riba-based national debt.",
  },
  {
    module: 8,
    text: "A man killed three times in Allah's path would not enter Paradise until his debt is paid.",
    narrator: "Muhammad ibn Jahsh",
    info: 'The debtor is like a prisoner; even the martyr is "detained by his debt".',
    studied: "Shows how serious debt is before Allah; bankruptcy does not clear it.",
  },
  {
    module: 8,
    text: 'The Prophet ﷺ would not pray the funeral of a man owing two dinars until Abu Qatadah guaranteed them: "Now his skin has cooled."',
    narrator: "Jabir",
    info: "The funeral-prayer incident.",
    studied: "Another proof of the weight of debt, and of a Muslim taking on a brother's debt.",
  },
  {
    module: 8,
    text: "Whoever takes people's wealth intending to repay, Allah will repay on his behalf; whoever intends to destroy it, Allah will destroy him.",
    info: "One who had the means and delayed, or left no instruction, remains a non-payer.",
    studied: "Intention matters, but it does not excuse someone who could pay.",
  },
  {
    module: 8,
    text: "Three whom Allah will oppose, including the one who hires a worker, takes his work and withholds his wage.",
    source: "Hadith qudsi, al-Bukhari",
    info: 'With "Give the worker his wage before his sweat dries" (Ibn Majah).',
    studied:
      "Creditors and employers must not create unjust debt; giving respite or writing off a debt (2:280) earns the shade of the Throne.",
  },
  {
    module: 8,
    text: '"O Allah, I seek refuge from worry and grief, incapacity and laziness, miserliness and cowardice, the burden of debt and being overpowered by men."',
    narrator: "Taught to Abu Umamah (an Ansari) in the masjid",
    source: "al-Bukhari",
    info: "Taught with the du'a given to 'Ali: \"O Allah, suffice me with Your halal against Your haram…\"",
    studied:
      "Part of the practical advice to debtors: be patient, cut spending, face creditors honestly, rely on Allah (65:2–3) and use these du'as.",
  },
  // Module 9
  {
    module: 9,
    bookNo: 39,
    main: true,
    text: "The best of deeds is faith in Allah alone, then jihad, then an accepted Hajj (hajj mabrur), whose superiority over other deeds is like the distance between sunrise and sunset.",
    narrator: "Ma'iz",
    source: "Musnad Ahmad",
    info: "In 'Amr ibn al-'As's narration (Ahmad) the man asked for more: soft speech, generous feeding, tolerance and good manners; and in one word, \"Do not blame Allah for your plight.\"",
    studied:
      'Faith is a deed of the heart, and the greatest deed is belief in Allah\'s oneness: the covenant "Am I not your Lord?" (7:172). The lecture then argues that belief in God is logical (design, first cause, universality) and answers the problem of evil.',
    flag: 'The narrator is transcribed "Maiz" (Ma\'iz).',
  },
  {
    module: 9,
    text: "Whoever says la ilaha illallah will enter Paradise.",
    info: "Qualified by other narrations: said sincerely from the heart.",
    studied:
      "Shows why belief in Allah's oneness is the most fundamental deed, and that it means more than words.",
  },
  {
    module: 9,
    text: "All the children of Adam constantly err, and the best of those who err are those who constantly repent.",
    info: 'With "One who repents from sin is like one who has no sin."',
    studied:
      'Answers "Why did Allah create Shaytan?": for the good he inadvertently causes, repentance, one of the greatest acts of worship.',
  },
  // Module 10
  {
    module: 10,
    main: true,
    text: "Adhere to uprightness, though you will not be able to do every virtue. Know that the best of your deeds is prayer, and no one guards his wudu except a believer.",
    narrator: "'Abdullah ibn 'Amr",
    source: "Ibn Majah 278",
    grade: "hasan",
    info: "After faith (Hadith 39), applying it through salah comes next.",
    studied:
      "It admits our limits so we are not disheartened. If we pass in salah we pass; if we fail, we fail in everything. Guarding wudu means doing it properly and mindfully; tayammum shows its spiritual side is primary.",
  },
  {
    module: 10,
    text: "The covenant between us and them is the prayer; whoever abandons it has disbelieved.",
    narrator: "Buraydah (via his son 'Abdullah)",
    source: "at-Tirmidhi 2621",
    info: "Missing fasting, zakah or Hajj does not make one a disbeliever; only for salah is non-performance called disbelief.",
    studied:
      'Shows salah is unique among the pillars: the daily link to Allah. There are no "Friday" or "Ramadan Muslims".',
  },
  {
    module: 10,
    text: "Whoever forgets a prayer should pray it when he remembers; there is no other expiation.",
    narrator: "Anas (via Qatadah)",
    info: 'Qatadah cites 20:14, "establish prayer for My remembrance".',
    studied: "The ruling on a forgotten prayer.",
  },
  {
    module: 10,
    text: "No prayer without wudu, and no wudu for one who does not mention Allah's name.",
    narrator: "Sa'id ibn Zayd",
    source: "Ibn Majah 398",
    grade: "hasan",
    info: "Scholars differ on whether wudu without Allah's name is invalid or incomplete.",
    studied: 'The "chain of keys": Bismillah is the key to wudu, and wudu the key to salah.',
  },
  {
    module: 10,
    text: "Pray a farewell prayer; say nothing you will have to apologise for; despair of what people have.",
    narrator: "Abu Ayyub al-Ansari",
    source: "Ibn Majah 4169",
    grade: "sahih (as-Suyuti)",
    info: "Advice to a man who asked for something concise.",
    studied:
      "Pray as if it is your last prayer, as if you see Allah. Remove distractions (the Prophet ﷺ gave away a distracting garment; the best prayer rug is plain) and revive tahajjud.",
  },
  {
    module: 10,
    text: "Command your children to pray at seven, discipline them at ten, and separate their beds.",
    narrator: "'Abdullah ibn 'Amr ibn al-'As",
    source: "Abu Dawud 495",
    grade: "hasan sahih (al-Albani)",
    info: "The only thing he said to discipline children for.",
    studied:
      "Teach children that prayer is for Allah, not their parents. Converts should pray right after the shahadah.",
  },
  // Module 11
  {
    module: 11,
    bookNo: 41,
    main: true,
    text: "The most beloved deed to the Messenger of Allah ﷺ was the one done continuously and regularly; the deeds Allah loves most are those done regularly, even if small.",
    narrator: "'A'ishah",
    source: "al-Bukhari 6462",
    info: "'A'ishah narrated almost a quarter of the Shari'ah. When he began a deed he continued it.",
    studied:
      "Fard first, then regular extras: the sunnah prayers, voluntary fasts, daily Qur'an, adhkar, istighfar and daily charity. When his word and practice differ, follow his word, since the practice may be a dispensation.",
  },
  {
    module: 11,
    text: "Whoever prays twelve rak'ahs a day will have a house built in Paradise.",
    narrator: "Umm Habibah",
    source: "an-Nasa'i (Module 11); Sahih Muslim (Module 12)",
    info: "Two before Fajr, two to four before Zuhr, two after it, two after Maghrib and two after 'Isha'.",
    studied: "The sunnah prayers settle the mind before the fard and make up its deficiencies.",
    flag: "Module 11 cites an-Nasa'i 1797 and Module 12 cites Sahih Muslim, both from Umm Habibah.",
  },
  {
    module: 11,
    text: "Fasting Ramadan and following it with six days of Shawwal is like fasting perpetually.",
    narrator: "Abu Ayyub",
    source: "Abu Dawud 2433",
    info: "Each deed is worth ten: Ramadan ≈ 10 months, six days ≈ 60 days.",
    studied: "One of the regular voluntary fasts, with Mondays and Thursdays and the white days.",
  },
  {
    module: 11,
    text: "Fasting the Day of 'Arafah (forgiveness of the previous year's sins).",
    narrator: "Qatadah ibn an-Nu'man",
    source: "Ibn Majah 1731",
    grade: "da'if (as graded in the module PDF)",
    info: "Listed among the regular voluntary fasts.",
    studied: "Module 12 states the reward without a grade.",
    flag: "Marked da'if in the Module 11 PDF; Module 12 gives the reward without a grade.",
  },
  {
    module: 11,
    text: "Smiling at your brother, enjoining good, guiding the lost, removing harm from the road, pouring from your bucket into your brother's: all are charity.",
    narrator: "Abu Dharr",
    source: "at-Tirmidhi 1956",
    info: "On daily charity, alongside secret good deeds.",
    studied: "Small deeds anyone can do every day; train children to give too.",
  },
  {
    module: 11,
    text: 'Allah descends in the last third of the night: "Who calls on Me, that I may answer? Who seeks forgiveness, that I may forgive?"',
    narrator: "Abu Hurayrah",
    source: "al-Bukhari 6321",
    info: "With Ibn Taymiyyah's answer: praise is perfume for the clean garment, istighfar soap for the dirty one.",
    studied: "Encourages regular istighfar and the night prayer.",
  },
  // Module 12
  {
    module: 12,
    bookNo: 41,
    main: true,
    text: "Ahabbul a'mali ila Allahi adwamuha wa in qallat: the deeds Allah loves most are those done regularly, even if small.",
    narrator: "'A'ishah",
    info: "Taught as a methodology: build a foundation from regular small deeds.",
    studied:
      "Start small, plan and build, and teach new Muslims the basics first: beginners who take on everything burn out. Voluntary acts make up the fard and prepare focus.",
  },
  {
    module: 12,
    text: "The Prophet ﷺ led night prayer in Ramadan for three nights and stopped on the fourth, lest it become obligatory.",
    info: "Shows he avoided making the religion burdensome.",
    studied: "Moderation over quantity.",
  },
  {
    module: 12,
    text: '"I fast and break my fast, pray and sleep, and marry women. Whoever turns away from my Sunnah is not of me."',
    info: "Three men vowed to fast every day, pray all night and never marry.",
    studied: "The Prophet ﷺ discouraged extremes; worship follows the Sunnah, not personal zeal.",
  },
  {
    module: 12,
    text: "O 'Abdullah, don't be like so-and-so who used to pray at night and then abandoned it.",
    narrator: "'Abdullah ibn 'Amr",
    source: "al-Bukhari, Muslim",
    info: "Doing a lot and then nothing is useless, even disliked.",
    studied: "Don't abandon a habit of worship once started.",
  },
  {
    module: 12,
    text: "When one of you enters the masjid, let him not sit until he prays two rak'ahs.",
    info: "The Prophet ﷺ stopped the khutbah to order a man to pray two rak'ahs.",
    studied:
      "Tahiyyat al-masjid is sunnah mu'akkadah, and the masjid is for dhikr, not worldly chatter.",
  },
  {
    module: 12,
    text: "Beware of scorned (small) sins.",
    info: "A caravan with no fire: each brings a twig, and together they make a bonfire.",
    studied:
      "Small sins accumulate; regular small good deeds and secret deeds (2:271, the three men in the cave) balance them.",
  },
  // Module 13
  {
    module: 13,
    main: true,
    text: "Whoever shows hostility to a wali of Mine, I declare war on him. My servant draws near to Me with nothing more beloved than what I made obligatory, and keeps drawing near with voluntary deeds until I love him… I become his hearing, sight, hand and foot…",
    narrator: "Abu Hurayrah",
    source: "al-Bukhari (hadith qudsi)",
    info: "A hadith qudsi: the Prophet ﷺ quoting Allah. A wali is a close friend or ally; the awliya' are those who believe and have taqwa (10:62–63).",
    studied:
      'The route to Allah\'s love is fard first, then nafl, consistently, with no short cuts. "I become his hearing…" means he hears, sees, takes and walks only to what pleases Allah, not union with God. The Sufi "saint" hierarchy and al-Hallaj\'s claim are refuted.',
  },
  {
    module: 13,
    text: "When the iqamah is given, there is no prayer except the obligatory one.",
    source: "Muslim 710",
    info: "Against praying the Fajr sunnah to the side after the iqamah.",
    studied:
      "Fard before sunnah: other inversions are packed taraweeh while missing Fajr, and spending on 'Umrah money needed for Hajj.",
  },
  {
    module: 13,
    text: "Any woman who marries without her guardian's permission, her marriage is void, void, void.",
    source: "at-Tirmidhi 1102",
    grade: "sahih (al-Albani)",
    info: "Cited for the meanings of wali.",
    studied: "One of the uses of the word wali (marriage guardian), with 2:257, 4:119 and 17:33.",
  },
  // Module 14
  {
    module: 14,
    bookNo: 50,
    main: true,
    text: "The best believers according to their faith are those with the best character.",
    narrator: "'Uqbah ibn 'Amir",
    source: "at-Tabarani, al-Kabir [S.J.S. 1129]",
    info: "More specific than Hadith 7: faith has a practical expression in behaviour.",
    studied:
      "Bad character means deficient faith. Human morality keeps shifting; Islamic morality is fixed by revelation and has a rational basis, applied through four principles: knowledge, freedom from compulsion, intention and taqwa.",
    flag: "The narrator appears as \"'Uqbah ibn 'Amr\" in the transcript; the standard name is 'Uqbah ibn 'Amir.",
  },
  {
    module: 14,
    text: "The pen is lifted from the child until maturity, the insane until sane, and the sleeper until he wakes.",
    source: "Ibn Majah 2041",
    info: 'With "Seeking knowledge is obligatory on every Muslim" (Ibn Majah 224).',
    studied:
      "The principle of knowledge and capacity; the same reasoning means divorce does not count in ighlaq.",
  },
  {
    module: 14,
    text: "Allah has pardoned my Ummah for mistakes, forgetfulness, and what they are forced to do.",
    narrator: "Ibn 'Abbas",
    source: "Ibn Majah, al-Bayhaqi",
    grade: "hasan",
    info: "The second principle of applying morality.",
    studied: "Compulsion removes responsibility.",
  },
  {
    module: 14,
    text: "I was sent to perfect noble character.",
    source: "Muwatta' 1885",
    info: "With 68:4 (Ibn 'Abbas: khuluq is the religion) and 'A'ishah: \"His character was the Qur'an\" (Ahmad 24601).",
    studied:
      'Character is the summary of Islam, and each pillar carries a moral message: fasting, for example, through "Allah has no need of one who does not give up false speech" (al-Bukhari 1903).',
  },
  // Module 15
  {
    module: 15,
    main: true,
    text: '"Fast! There is no deed like it." (said three times)',
    narrator: "Abu Umamah",
    source: "Musnad Ahmad 22140",
    info: "He asked for a deed to benefit him in this world and the next and lead to Paradise. The lecture on it was given during Ramadan.",
    studied:
      "The Prophet ﷺ gave different answers to \"the best deed\" according to each person's need (don't get angry; prostrate often), a lesson for da'wah. Fasting (2:183), not just Ramadan, is prescribed to build taqwa.",
    flag: 'The explanation of "free a soul vs free a captive" in the related answers is the transcript\'s paraphrase.',
  },
  {
    module: 15,
    text: "Fasting is Mine and I reward it… Fasting is a shield. The faster has two joys… The changed breath of the faster is better to Allah than musk.",
    source: "al-Bukhari (hadith qudsi); also Muslim, Malik, at-Tirmidhi, an-Nasa'i, Ibn Majah",
    info: "Prayer, Hajj and zakah are visible; only Allah knows who is fasting.",
    studied:
      "Why fasting has no equal: it is hidden, between the servant and Allah. The musk hadith does not forbid the miswak.",
  },
  {
    module: 15,
    text: "The best fast is the fast of Dawud: a day on, a day off.",
    source: "Ibn Majah 1712",
    info: "Fasting every day is forbidden because it becomes routine.",
    studied: "Taqwa is the soul of the fast; renewing the intention each night keeps it conscious.",
  },
  {
    module: 15,
    text: "Perhaps a faster gets nothing from his fast but hunger, and one who stands at night nothing but sleeplessness.",
    source: "Ibn Majah 1690",
    info: 'With "Hold your tongue" to Mu\'adh (Ibn Majah 3973) and "I am fasting" when provoked (Muslim 1151).',
    studied:
      "The heart fasts first, from pride and envy (Iblis's sin), then the tongue, eyes, ears, hands and feet.",
  },
  {
    module: 15,
    text: "Whoever fasts Ramadan and follows it with six of Shawwal, it is as if he fasted a lifetime.",
    source: "Muslim 1164",
    info: 'Against being a "Ramadan Muslim".',
    studied: "Continue fasting after Ramadan; taqwa, not occasional virtue, leads to Paradise.",
  },
];
