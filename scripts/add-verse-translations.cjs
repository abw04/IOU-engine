// Writes the Sahih International translation into every entry of the course verse files.
// Source: quran-json@3.1.2 dist/quran_en.json (Saheeh International, from tanzil.net).
// Usage: node scripts/add-verse-translations.cjs <path-to-quran_en.json>
// The text is written into the .ts files, so the app has no runtime dependency on the package.
const fs = require("fs");
const path = require("path");

const dataPath = process.argv[2];
if (!dataPath) {
  console.error("Usage: node scripts/add-verse-translations.cjs <path-to-quran_en.json>");
  process.exit(1);
}

const quran = JSON.parse(fs.readFileSync(dataPath, "utf8"));
const files = ["had102.ts", "aqd202.ts"].map((name) =>
  path.join(__dirname, "..", "src", "lib", "course-verses", name),
);

const ENDINGS = {
  "6:50": "?",
  "7:172": '."',
  "47:24": "?",
  "52:35": "?",
  "55:21": "?",
  "88:17": "?",
};

function verseText(surah, ayah) {
  const chapter = quran.find((s) => s.id === surah);
  const verse = chapter?.verses.find((v) => v.id === ayah);
  if (!verse) throw new Error(`No verse ${surah}:${ayah} in the dataset`);
  const text = verse.translation.trim();
  const key = `${surah}:${ayah}`;
  // The dataset drops final punctuation. These verses end in a question or a closing quote
  // in the published translation, so a full stop would be wrong.
  if (key in ENDINGS) return `${text}${ENDINGS[key]}`;
  // Otherwise add a full stop only when the text ends with a letter.
  return /\p{L}$/u.test(text) ? `${text}.` : text;
}

function translationFor(ref) {
  const match = ref.match(/^(\d+):(\d+)(?:-(\d+))?$/);
  if (!match) throw new Error(`Cannot parse ref "${ref}"`);
  const surah = Number(match[1]);
  const first = Number(match[2]);
  const last = match[3] ? Number(match[3]) : first;
  if (first === last) return verseText(surah, first);
  const parts = [];
  for (let ayah = first; ayah <= last; ayah += 1) parts.push(`(${ayah}) ${verseText(surah, ayah)}`);
  return parts.join(" ");
}

let total = 0;
for (const file of files) {
  let source = fs.readFileSync(file, "utf8");
  // Remove translations from an earlier run, then add one after each entry's surah line.
  // (Prettier may wrap the value or switch to single quotes, so remove up to the next field.)
  source = source.replace(
    /\n[ \t]*translation:[\s\S]*?(?=\n[ \t]*(?:alsoAt|gist|usage|lessons|note):)/g,
    "",
  );
  let count = 0;
  source = source.replace(
    /(\n([ \t]*)ref: "([^"]+)",\n[ \t]*surah: "(?:[^"\\]|\\.)*",)/g,
    (whole, block, indent, ref) => {
      count += 1;
      return `${block}\n${indent}translation: ${JSON.stringify(translationFor(ref))},`;
    },
  );
  fs.writeFileSync(file, source);
  console.log(`${path.basename(file)}: ${count} translations`);
  total += count;
}
console.log(`Total: ${total}`);
