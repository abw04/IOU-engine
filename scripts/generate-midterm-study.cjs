// Generates src/lib/midterm-study/<course>.ts from the exam-prep packs:
//   questions.md        the official midterm questions, verbatim, with the PDF's sections
//   answer-outlines.md  the model answers
//   question-map.md     the module or lecture each question comes from
//   verification.md     the flags kept visible on the affected questions
// Usage: node scripts/generate-midterm-study.cjs [path-to-exam-prep]
const fs = require("fs");
const path = require("path");

const examPrep = path.resolve(process.argv[2] ?? path.join(__dirname, "..", "..", "exam-prep"));
const outDir = path.join(__dirname, "..", "src", "lib", "midterm-study");

const COURSES = [
  { id: "had102", folder: "HAD102", exportName: "had102MidtermStudy", flagged: [41, 48] },
  {
    id: "aqd202",
    folder: "AQD202",
    exportName: "aqd202MidtermStudy",
    flagged: [3, 7, 16, 34, 36, 41, 42],
  },
];

const read = (folder, file) =>
  fs.readFileSync(path.join(examPrep, folder, file), "utf8").replace(/\r\n/g, "\n");

// Markdown links become their text; backslash escapes are removed.
const cleanInline = (text) =>
  text
    .replace(/\[([^\]]+)\]\((?:<[^>]*>|[^)]*)\)/g, "$1")
    .replace(/\\([`*_[\]()#|\\])/g, "$1")
    .trim();

function parseQuestions(md) {
  const questions = [];
  let section;
  for (const line of md.split("\n")) {
    const heading = line.match(/^## (.+)$/);
    if (heading) {
      section = cleanInline(heading[1]);
      continue;
    }
    const q = line.match(/^(\d+)[.)] (.+)$/);
    if (q) questions.push({ id: Number(q[1]), section, prompt: cleanInline(q[2]) });
  }
  return questions;
}

// Turns an answer's markdown into blocks: paragraphs, nested lists and tables.
function parseBlocks(lines) {
  const blocks = [];
  let i = 0;
  const indentOf = (line) => line.match(/^ */)[0].length;
  const listItem = (line) => line.match(/^( *)(-|\d+\.) (.*)$/);

  function parseList(baseIndent) {
    const first = listItem(lines[i]);
    const list = { type: "list", ordered: first[2] !== "-", items: [] };
    while (i < lines.length) {
      const m = listItem(lines[i]);
      if (!m || m[1].length < baseIndent) break;
      if (m[1].length > baseIndent) {
        const last = list.items[list.items.length - 1];
        last.children = last.children ?? [];
        last.children.push(parseList(m[1].length));
        continue;
      }
      list.items.push({ text: cleanInline(m[3]) });
      i += 1;
      // A continuation line belongs to the item above.
      while (
        i < lines.length &&
        lines[i].trim() &&
        !listItem(lines[i]) &&
        indentOf(lines[i]) > baseIndent
      ) {
        list.items[list.items.length - 1].text += ` ${cleanInline(lines[i])}`;
        i += 1;
      }
    }
    return list;
  }

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim() || /^---+$/.test(line.trim())) {
      i += 1;
    } else if (listItem(line)) {
      blocks.push(parseList(indentOf(line)));
    } else if (line.trim().startsWith("|")) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const cells = lines[i]
          .trim()
          .replace(/^\||\|$/g, "")
          .split("|")
          .map(cleanInline);
        if (!cells.every((c) => /^:?-+:?$/.test(c))) rows.push(cells);
        i += 1;
      }
      blocks.push({ type: "table", header: rows[0], rows: rows.slice(1) });
    } else {
      const para = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !listItem(lines[i]) &&
        !lines[i].trim().startsWith("|")
      ) {
        para.push(cleanInline(lines[i]));
        i += 1;
      }
      blocks.push({ type: "p", text: para.join(" ") });
    }
  }
  return blocks;
}

function parseAnswers(md) {
  const answers = new Map();
  let group;
  let current;
  const finish = () => {
    if (!current) return;
    let source;
    const lines = current.lines.filter((line) => {
      const m = line.match(/^Source:\s*(.+)$/);
      if (m && !source) {
        source = cleanInline(m[1]);
        return false;
      }
      return true;
    });
    answers.set(current.id, { group: current.group, source, blocks: parseBlocks(lines) });
    current = undefined;
  };
  for (const line of md.split("\n")) {
    const h2 = line.match(/^## (.+)$/);
    const h3 = line.match(/^### (\d+)\. /);
    if (h2 || h3) finish();
    if (h2) group = cleanInline(h2[1]);
    else if (h3) current = { id: Number(h3[1]), group, lines: [] };
    else if (current) current.lines.push(line);
  }
  finish();
  return answers;
}

function parseMap(md) {
  const map = new Map();
  for (const line of md.split("\n")) {
    const cells = line.split("|").map((c) => c.trim());
    const id = Number(cells[1]);
    if (!/^\d+$/.test(cells[1] ?? "") || !id) continue;
    const lessons = [];
    for (const cell of [cells[3], cells[4]]) {
      for (const m of (cell ?? "").matchAll(/(?:Module|Lecture)s? (\d+)/g)) {
        const n = Number(m[1]);
        if (!lessons.includes(n)) lessons.push(n);
      }
    }
    map.set(id, { topic: cleanInline(cells[2]), lessons });
  }
  return map;
}

function parseFlags(md, flagged) {
  const flags = new Map();
  for (const line of md.split("\n")) {
    // "- **Q16 (topic): partial.** Explanation…" → "Partial. Explanation…"
    const m = line.match(/^- \*\*Q(\d+) \((.*?)\):?\s*(.*?)\*\*\s*(.*)$/);
    if (!m || !flagged.includes(Number(m[1]))) continue;
    const text = [m[3], m[4]].filter(Boolean).join(" ");
    flags.set(Number(m[1]), cleanInline(text.charAt(0).toUpperCase() + text.slice(1)));
  }
  return flags;
}

fs.mkdirSync(outDir, { recursive: true });
for (const course of COURSES) {
  const questions = parseQuestions(read(course.folder, "questions.md"));
  const answers = parseAnswers(read(course.folder, "answer-outlines.md"));
  const map = parseMap(read(course.folder, "question-map.md"));
  const flags = parseFlags(read(course.folder, "verification.md"), course.flagged);

  const data = questions.map((q) => {
    const answer = answers.get(q.id);
    const entry = map.get(q.id);
    if (!answer) throw new Error(`${course.id}: no answer outline for Q${q.id}`);
    if (!entry) throw new Error(`${course.id}: no question-map row for Q${q.id}`);
    return {
      id: q.id,
      // The PDF's own section if it has one, otherwise the answer outline's grouping.
      section: q.section ?? answer.group,
      prompt: q.prompt,
      topic: entry.topic,
      source: answer.source,
      lessons: entry.lessons,
      ...(flags.has(q.id) ? { flag: flags.get(q.id) } : {}),
      answer: answer.blocks,
    };
  });
  const missingFlags = course.flagged.filter((id) => !flags.has(id));
  if (missingFlags.length)
    throw new Error(`${course.id}: no verification flag for Q${missingFlags}`);

  const out = [
    "// Generated by scripts/generate-midterm-study.cjs from exam-prep/" +
      course.folder +
      ". Do not edit by hand.",
    'import type { MidtermQuestion } from "./types";',
    "",
    `export const ${course.exportName}: MidtermQuestion[] = ${JSON.stringify(data, null, 2)};`,
    "",
  ].join("\n");
  fs.writeFileSync(path.join(outDir, `${course.id}.ts`), out);
  console.log(`${course.id}: ${data.length} questions, ${flags.size} flagged`);
}
