// Builds HAD102_questions.md (TAF_questions.md format) from scripts/had102-quiz-raw.txt
const fs = require("fs"), path = require("path");
const raw = fs.readFileSync(path.join(__dirname, "had102-quiz-raw.txt"), "utf8").replace(/\r/g, "").split("\n").filter(Boolean);
const ids = [191795,191801,191808,191814,191821,191827,191834,191840,191848,191854,191862,191868,191875,191881,191890];
const fix = { "9-3": 3, "10-4": 4, "11-2": 4, "11-5": 0, "3-5": null };
const why = {
  "3-5": "Not confirmed: the Module 3 transcript does not name this aspect.",
  "9-3": "Module 9: most atheists were once believers who turned away after a tragedy.",
  "10-4": "Module 10: whoever forgets a prayer prays it when he remembers (Anas).",
  "11-2": "Module 11: 'A'ishah narrated the hadith on regular deeds (al-Bukhari 6462).",
  "11-5": "Module 11 transcript: 'we take the statement over the practice'.",
};
const tests = {}; let t = null;
for (let i = 0; i < raw.length; ) {
  const l = raw[i];
  if (/^T\d+$/.test(l)) { t = Number(l.slice(1)); tests[t] = []; i++; continue; }
  const m = l.match(/^(\d+)(\(W\))?\??: (.*)$/);
  tests[t].push({ n: Number(m[1]), w: !!m[2], q: m[3].trim(), opts: raw[i + 1].split(" | ") }); i += 2;
}
const out = ["# HAD 102 Quiz Questions and Recorded Results", "",
"Source course: [Hadeeth (Prophetic Narrations) 2 (IHAD 202)](https://campus.iou.edu.gm/campus/course/view.php?id=631)", "",
"This document transcribes the questions and answer options shown in the recorded review pages for Tests 1–15 (HAD 102, The Best of Islam, Modules 1–15). Correctness comes from the recorded review. Where the selected answer was marked Incorrect and the review did not show the right option, the answer was verified against the module transcripts.", "",
"Status labels:", "",
"- **Correct** — the option was explicitly marked Correct by the quiz review or verified against the module transcripts.",
"- **Incorrect** — the selected option was explicitly marked Incorrect by the quiz review.",
"- **Not selected / no correctness indicator** — the option was shown but the recorded review did not mark it right or wrong.", "",
"Recorded reviews: 15 quizzes; 75 questions; 375 options.",
"Recorded review markings: 70 Correct and 5 Incorrect. Verified answer additions: 4. Unverified: 1 (Test 3, Question 5).", "",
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
fs.writeFileSync(path.join(__dirname, "..", "HAD102_questions.md"), out.join("\n"));
console.log("Wrote HAD102_questions.md");
