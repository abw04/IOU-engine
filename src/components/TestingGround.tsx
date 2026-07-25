import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { CourseData } from "@/lib/course-data";
import { Check, X, RotateCcw, ChevronDown } from "lucide-react";

const GLOSSARY_COLLAPSED_COUNT = 6; // 2 rows × 3 cols on lg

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
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = practiceQuestions[idx];

  const onPick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.correct) setScore((s) => s + 1);
    setTimeout(() => {
      if (idx + 1 >= practiceQuestions.length) {
        setDone(true);
      } else {
        setIdx((n) => n + 1);
        setPicked(null);
      }
    }, 900);
  };

  const reset = () => {
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  return (
    <div>
      <div className="flex items-baseline justify-between mb-6">
        <div className="text-[11px] uppercase tracking-[0.22em] text-ink-faint">Practice Exam</div>
        <div className="font-mono text-xs text-ink-muted">
          {done
            ? `Final · ${score}/${practiceQuestions.length}`
            : `${idx + 1} / ${practiceQuestions.length}`}
        </div>
      </div>

      <div className="hairline border border-rule rounded-md bg-card overflow-hidden">
        <div className="h-px bg-rule">
          <motion.div
            className="h-full bg-ink"
            animate={{
              width: `${((done ? practiceQuestions.length : idx) / practiceQuestions.length) * 100}%`,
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
                    : "A solid pass. Revisit the marked lectures and try again."}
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
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
