const fs = require("node:fs");
const ts = require("typescript");

const quizPath = "src/lib/seerah-quiz.ts";
const source = fs.readFileSync(quizPath, "utf8");
const output = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;
const moduleExports = { exports: {} };
new Function("require", "module", "exports", output)(require, moduleExports, moduleExports.exports);

const questions = moduleExports.exports.seerahQuizQuestions;
const failures = [];

if (questions.length !== 150) {
  failures.push(`Expected 150 questions, received ${questions.length}`);
}

for (const question of questions) {
  if (question.options.length < 2) {
    failures.push(`${question.id} has fewer than two answer options`);
  }
  if (question.correct < 0 || question.correct >= question.options.length) {
    failures.push(`${question.id} has an invalid correct answer index`);
  }
  const copy = [question.question, ...question.options].join(" ");
  if (
    /c0|sc0|Noneaf|kinchip|Fulhlling|Slatonz|Selecton|Iresreet|Caast|prportion|durn|dispacthed|concuninage|their[t]?ues|offaith|violated.*violated/i.test(
      copy,
    )
  ) {
    failures.push(`${question.id} still contains OCR debris`);
  }
}

const expected = {
  "ser-screenshot-m09-q04": {
    options: ["17", "7", "10", "3", "30"],
    correct: 2,
  },
  "ser-screenshot-m17-q05": {
    question:
      "Based on careful study of the life of Abu Talib, it could be said that he was caught between: 1. Fulfilling the trust Abdul-Muttalib entrusted to him; 2. ...",
    correct: 4,
  },
  "ser-screenshot-m24-q01": {
    options: ["7", "10", "2", "4", "3"],
    correct: 4,
  },
  "ser-screenshot-m30-q04": { correct: 1 },
  "ser-screenshot-m30-q05": { correct: 1 },
};

for (const [id, expectedQuestion] of Object.entries(expected)) {
  const question = questions.find((item) => item.id === id);
  if (!question) {
    failures.push(`${id} is missing`);
    continue;
  }
  if (expectedQuestion.question && question.question !== expectedQuestion.question) {
    failures.push(`${id} has not been restored from the source screenshot`);
  }
  if (
    expectedQuestion.options &&
    JSON.stringify(question.options) !== JSON.stringify(expectedQuestion.options)
  ) {
    failures.push(`${id} has not been restored from the source screenshot`);
  }
  if (expectedQuestion.correct !== undefined && question.correct !== expectedQuestion.correct) {
    failures.push(`${id} has correct=${question.correct}; expected ${expectedQuestion.correct}`);
  }
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`SER quiz validation passed for ${questions.length} questions.`);
