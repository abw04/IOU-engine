const fs = require("fs");
const path = require("path");

const sourceFile = path.resolve(__dirname, "../../exam-prep/TAF/answer-outlines.md");
const outputFile = path.resolve(__dirname, "../src/lib/tafseer-final-study-answers.ts");
const source = fs.readFileSync(sourceFile, "utf8").replace(/\r\n/g, "\n");
const answers = {};

for (const match of source.matchAll(
  /^###\s+(\d+)\..*\n([\s\S]*?)(?=^###\s+\d+\.|^##\s+|(?![\s\S]))/gm,
)) {
  const id = Number(match[1]);
  const points = match[2]
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("- "))
    .map((line) =>
      line
        .slice(2)
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .replace(/\*([^*]+)\*/g, "$1"),
    );

  if (points.length > 0) answers[id] = points;
}

if (Object.keys(answers).length !== 47) {
  throw new Error("Expected 47 Tafseer final-study answers, found " + Object.keys(answers).length);
}

const generated =
  "// Generated from exam-prep/TAF/answer-outlines.md by scripts/generate-final-study-answers.cjs.\n" +
  "// Edit the source outline, then run pnpm run content:final-study-answers.\n" +
  "export const tafseerFinalStudyAnswers: Record<number, string[]> = " +
  JSON.stringify(answers, null, 2) +
  ";\n";

fs.writeFileSync(outputFile, generated);
