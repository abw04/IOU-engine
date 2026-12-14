// Builds AQD202_questions.md (TAF_questions.md format) from scripts/aqd202-quiz-raw.txt
const fs = require("fs"), path = require("path");
const raw = fs.readFileSync(path.join(__dirname, "aqd202-quiz-raw.txt"), "utf8").replace(/\r/g, "").split("\n").filter(Boolean);
const ids = [186730,186736,186744,186752,186757,186765,186771,186779,186785,186790];
const fix = { "2-2": 2, "3-5": 0, "5-2": 0, "6-3": 3, "7-1": 3, "8-1": 4, "10-5": 4 };
const why = {
  "2-2": "Lecture 2 and The Devil's Deception: Thul-Khuwaisarah at-Tamimi, whose progeny would recite the Qur'an without it passing their throats, is considered the first Khariji.",
  "3-5": "Lecture 3 and Mislamic Sects Part One (p.14, p.17): the Azariqah held that an apostate should be killed along with his wives and children, and that his blood and wealth were lawful.",
  "5-2": "The Devil's Deception: 'the Ghuraabites (Ghuraabeeyah), who claimed that 'Alee shared a part of prophethood'.",
  "6-3": "The Shi'ite Creed (Ibn Babawayh, Kamal ad-Din): 'Whosoever of my community dies and does not have an Imaam from among them, has died the death of Jaahileeyah.'",
  "7-1": "The Shi'ite Creed: 'those who believe' in the verse is explained as Imam 'Ali and his descendants.",
  "8-1": "Lecture 8 and Mislamic Sects Part One (p.27): the head of the Nizari branch was given the title Aga Khan; 'from that group we later find the Aga Khanis'.",
  "10-5": "The Devil's Deception: their belief that they were more knowledgeable than the Companion 'Ali became the basis of the sickness that led them astray (Ibn 'Abbas: none of the Companions is among you).",
};
const tests = {}; let t = null;
for (let i = 0; i < raw.length; ) {
  const l = raw[i];
  if (/^T\d+$/.test(l)) { t = Number(l.slice(1)); tests[t] = []; i++; continue; }
  const m = l.match(/^(\d+)(\(W\))?\??: (.*)$/);
  tests[t].push({ n: Number(m[1]), w: !!m[2], q: m[3].trim(), opts: raw[i + 1].split(" | ") }); i += 2;
}
const out = ["# AQD 202 Quiz Questions and Recorded Results", "",
"Source course: [Aqeedah 202, Mislamic Sects (IAQD 202)](https://campus.iou.edu.gm/campus/course/view.php?id=629)", "",
"This document transcribes the questions and answer options shown in the recorded review pages for Tests 1–10 (AQD 202, Mislamic Sects, Lectures 1–10). Correctness comes from the recorded review. Where the selected answer was marked Incorrect and the review did not show the right option, the answer was verified against the lecture transcripts and the course readings (The Devil's Deception, Mislamic Sects Part One, The Shi'ite Creed).", "",
"Status labels:", "",
"- **Correct** — the option was explicitly marked Correct by the quiz review or verified against the lecture transcripts and course readings.",
"- **Incorrect** — the selected option was explicitly marked Incorrect by the quiz review.",
"- **Not selected / no correctness indicator** — the option was shown but the recorded review did not mark it right or wrong.", "",
"Recorded reviews: 10 quizzes; 50 questions; 250 options.",
"Recorded review markings: 43 Correct and 7 Incorrect. Verified answer additions: 7. Unverified: 0.", "",
"Verification notes (answers not shown by the review):", "",
...Object.entries(why).map(([k, v]) => { const [a, b] = k.split("-"); return `- Test ${a}, Question ${b}: ${v}`; }), ""];
for (const tn of Object.keys(tests).map(Number).sort((a, b) => a - b)) {
  const qs = tests[tn], nw = qs.filter((q) => q.w).length;
  out.push(`## Test ${tn}`, "", `Quiz page: [open Test ${tn}](https://campus.iou.edu.gm/campus/mod/quiz/view.php?id=${ids[tn - 1]})`, "",
    `**Recorded question result:** ${5 - nw} Correct, ${nw} Incorrect.`, "");
  for (const q of qs) {
    out.push(`### Question ${q.n} — ${q.w ? "Incorrect (Mark 0.00 out of 1.00)" : "Correct (Mark 1.00 out of 1.00)"}`, "", q.q, "");
    const key = `${tn}-${q.n}`;
    q.opts.forEach((o, k) => {
      let c = o.startsWith("*"); o = o.replace(/^\*/, ""); const sel = o.startsWith(">"); o = o.replace(/^>/, "").trim();
      if (key in fix) c = fix[key] === k;
      out.push(`- ${"abcde"[k]}. ${o} — ${c ? "Correct" : sel ? "Incorrect" : "Not selected; no correctness indicator"}`);
    });
    out.push("");
  }
}
fs.writeFileSync(path.join(__dirname, "..", "AQD202_questions.md"), out.join("\n"));
console.log("Wrote AQD202_questions.md");
