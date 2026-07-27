import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { CourseData } from "@/lib/course-data";
import { Check, X, RotateCcw, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

const GLOSSARY_COLLAPSED_COUNT = 6; // 2 rows × 3 cols on lg
const CORRECT_ANSWER_ADVANCE_DELAY_MS = 700;

export function TestingGround({ course }: { course: CourseData }) {
  const { glossary } = course;
  const [glossaryExpanded, setGlossaryExpanded] = useState(false);
  const visibleGlossary = glossaryExpanded ? glossary : glossary.slice(0, GLOSSARY_COLLAPSED_COUNT);

  return (
    <section className="border-t border-rule">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24">
        <div className="mb-12">
          <div className="text-[11px] uppercase tracking-[0.22em] text-ink-faint mb-3">
            § IV — Testing Ground
          </div>
          <h2 className="font-serif text-4xl md:text-5xl">Glossary, then proof.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-rule hairline border border-rule rounded-md overflow-hidden">
          <AnimatePresence initial={false}>
            {visibleGlossary.map((g, i) => (
              <motion.div
                key={g.term}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{
                  duration: 0.3,
                  delay: i >= GLOSSARY_COLLAPSED_COUNT ? (i - GLOSSARY_COLLAPSED_COUNT) * 0.03 : 0,
                }}
                className="bg-card p-6 hover:bg-paper transition-colors"
              >
                <div className="font-serif text-2xl mb-2">{g.term}</div>
                <div className="text-sm text-ink-muted leading-relaxed">{g.def}</div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {glossary.length > GLOSSARY_COLLAPSED_COUNT && (
          <button
            onClick={() => setGlossaryExpanded((prev) => !prev)}
            className="mx-auto mt-4 mb-24 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-ink-muted hover:text-ink transition-colors group"
          >
            <span>{glossaryExpanded ? "Show less" : `Show all ${glossary.length} terms`}</span>
            <motion.span
              animate={{ rotate: glossaryExpanded ? 180 : 0 }}
              transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
              className="inline-flex"
            >
              <ChevronDown className="h-4 w-4 group-hover:translate-y-0.5 transition-transform" />
            </motion.span>
          </button>
        )}

        {glossary.length <= GLOSSARY_COLLAPSED_COUNT && <div className="mb-24" />}

        <PracticeExam practiceQuestions={course.practiceQuestions} />
      </div>
    </section>
  );
}

function PracticeExam({
  practiceQuestions,
}: {
  practiceQuestions: CourseData["practiceQuestions"];
}) {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Array<number | null>>(() =>
    practiceQuestions.map(() => null),
  );
  const [questionNumber, setQuestionNumber] = useState("1");
  const [done, setDone] = useState(false);
  const q = practiceQuestions[idx];
  const picked = answers[idx];
  const answeredCount = answers.filter((answer) => answer !== null).length;
  const score = answers.reduce(
    (total, answer, questionIdx) =>
      total + (answer === practiceQuestions[questionIdx].correct ? 1 : 0),
    0,
  );

  const onPick = (i: number) => {
    setAnswers((current) => current.map((answer, answerIdx) => (answerIdx === idx ? i : answer)));
    if (i === q.correct && idx < practiceQuestions.length - 1) {
      setTimeout(() => goToQuestion(idx + 1), CORRECT_ANSWER_ADVANCE_DELAY_MS);
    }
  };

  const goToQuestion = (nextIdx: number) => {
    const boundedIdx = Math.min(Math.max(nextIdx, 0), practiceQuestions.length - 1);
    setIdx(boundedIdx);
    setQuestionNumber(String(boundedIdx + 1));
  };

  const submitQuestionNumber = () => {
    const requestedQuestion = Number(questionNumber);
    if (!Number.isInteger(requestedQuestion) || questionNumber.trim() === "") {
      setQuestionNumber(String(idx + 1));
      return;
    }
    goToQuestion(requestedQuestion - 1);
  };

  const reset = () => {
    setIdx(0);
    setAnswers(practiceQuestions.map(() => null));
    setQuestionNumber("1");
    setDone(false);
  };

  return (
    <div>
      <div className="flex items-baseline justify-between mb-6">
        <div className="text-[11px] uppercase tracking-[0.22em] text-ink-faint">Practice Exam</div>
        <div className="font-mono text-xs text-ink-muted">
          {done
            ? `Final · ${score}/${practiceQuestions.length}`
            : `${answeredCount} of ${practiceQuestions.length} answered`}
        </div>
      </div>

      <div className="hairline border border-rule rounded-md bg-card overflow-hidden">
        <div className="h-px bg-rule">
          <motion.div
            className="h-full bg-ink"
            animate={{
              width: `${((done ? practiceQuestions.length : answeredCount) / practiceQuestions.length) * 100}%`,
            }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          />
        </div>

        <div className="p-8 md:p-12 min-h-[420px] flex flex-col">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-1 flex flex-col items-center justify-center text-center"
              >
                <div className="font-serif text-7xl md:text-8xl mb-4">
                  {score}/{practiceQuestions.length}
                </div>
                <div className="text-ink-muted mb-8 max-w-md">
                  {score === practiceQuestions.length
                    ? "Mastery. The architecture is internalized."
                    : `${practiceQuestions.length - answeredCount} unanswered / ${answeredCount - score} incorrect. Revisit the marked lectures and try again.`}
                </div>
                <button
                  onClick={reset}
                  className="flex items-center gap-2 text-sm text-ink hover:text-ink-muted transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Try again
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                className="flex-1 flex flex-col"
              >
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5">
                  <form
                    className="flex items-center gap-2"
                    onSubmit={(event) => {
                      event.preventDefault();
                      submitQuestionNumber();
                    }}
                  >
                    <label htmlFor="practice-question-number" className="text-xs text-ink-muted">
                      Question
                    </label>
                    <input
                      id="practice-question-number"
                      type="number"
                      min={1}
                      max={practiceQuestions.length}
                      value={questionNumber}
                      onChange={(event) => setQuestionNumber(event.target.value)}
                      onBlur={submitQuestionNumber}
                      className="h-9 w-16 rounded-md border border-rule bg-paper px-2 font-mono text-sm text-ink outline-none transition-colors focus:border-ink"
                      aria-label={`Question number, from 1 to ${practiceQuestions.length}`}
                    />
                    <span className="font-mono text-xs text-ink-faint">
                      of {practiceQuestions.length}
                    </span>
                    <button
                      type="submit"
                      className="h-9 rounded-md border border-rule px-3 text-xs text-ink-muted transition-colors hover:border-ink hover:text-ink"
                    >
                      Go
                    </button>
                  </form>
                  <div
                    className={`rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.16em] ${picked === null ? "bg-paper text-ink-faint" : "bg-success/10 text-success"}`}
                  >
                    {picked === null ? "Unanswered" : "Answered"}
                  </div>
                </div>
                <div className="font-serif text-2xl md:text-3xl leading-snug mb-10 max-w-3xl">
                  {q.q}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-auto">
                  {q.options.map((opt, i) => {
                    const isPicked = picked === i;
                    const isCorrect = i === q.correct;
                    const reveal = picked !== null;
                    let cls = "border-rule hover:border-ink hover:bg-paper text-ink";
                    if (reveal && isCorrect) cls = "border-success bg-success/10 text-ink";
                    else if (reveal && isPicked && !isCorrect)
                      cls = "border-error bg-error/10 text-ink";
                    else if (reveal) cls = "border-rule text-ink-faint opacity-60";
                    return (
                      <motion.button
                        key={i}
                        onClick={() => onPick(i)}
                        whileHover={!reveal ? { x: 2 } : {}}
                        whileTap={!reveal ? { scale: 0.99 } : {}}
                        className={`hairline border rounded-md p-4 text-left text-sm transition-colors flex items-center gap-3 ${cls}`}
                      >
                        <span className="font-mono text-[10px] text-ink-faint w-4">
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span className="flex-1">{opt}</span>
                        {reveal && isCorrect && <Check className="h-4 w-4 text-success" />}
                        {reveal && isPicked && !isCorrect && <X className="h-4 w-4 text-error" />}
                      </motion.button>
                    );
                  })}
                </div>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-5">
                  <button
                    type="button"
                    onClick={() => goToQuestion(idx - 1)}
                    disabled={idx === 0}
                    className="flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ChevronLeft className="h-4 w-4" /> Previous
                  </button>
                  {idx === practiceQuestions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setDone(true)}
                      className="rounded-md bg-ink px-5 py-2.5 text-sm text-paper transition-opacity hover:opacity-80"
                    >
                      Finish exam
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => goToQuestion(idx + 1)}
                      className="flex items-center gap-2 text-sm text-ink transition-colors hover:text-ink-muted"
                    >
                      {picked === null ? "Skip question" : "Next question"}{" "}
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
