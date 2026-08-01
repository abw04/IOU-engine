import { Link } from "@tanstack/react-router";
import { Check, ChevronDown, ExternalLink, RotateCcw, X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  hadeethQuizModules,
  hadeethQuizQuestions,
  hadeethQuizQuestionCount,
  type HadeethQuizQuestion,
} from "@/lib/hadeeth-quiz";

type QuizMode = "quiz" | "review";
type AnswerMap = Record<string, number>;

const ANSWERS_STORAGE_KEY = "dew-scribe:had-quiz:answers";

function getQuestionStatus(question: HadeethQuizQuestion, answers: AnswerMap) {
  const picked = answers[question.id];
  if (picked === undefined) return "unanswered" as const;
  return picked === question.correct ? ("correct" as const) : ("wrong" as const);
}

export function HadeethQuizExperience() {
  const [mode, setMode] = useState<QuizMode>("quiz");
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [selectedModule, setSelectedModule] = useState(1);
  const [moduleListOpen, setModuleListOpen] = useState(false);
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(ANSWERS_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Record<string, unknown>;
        setAnswers(
          Object.fromEntries(
            Object.entries(parsed).filter(
              ([, value]) => typeof value === "number" && Number.isInteger(value),
            ),
          ) as AnswerMap,
        );
      }
    } catch {
      // Keep the quiz usable in memory when storage is unavailable.
    } finally {
      setStorageReady(true);
    }
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem(ANSWERS_STORAGE_KEY, JSON.stringify(answers));
    } catch {
      // Keep the current session usable when local storage is unavailable.
    }
  }, [answers, storageReady]);

  const answeredCount = Object.keys(answers).filter((id) =>
    hadeethQuizQuestions.some((question) => question.id === id),
  ).length;
  const correctCount = hadeethQuizQuestions.filter(
    (question) => getQuestionStatus(question, answers) === "correct",
  ).length;
  const wrongCount = hadeethQuizQuestions.filter(
    (question) => getQuestionStatus(question, answers) === "wrong",
  ).length;
  const visibleModule = hadeethQuizModules.find((module) => module.module === selectedModule);

  const selectAnswer = (questionId: string, optionIndex: number) => {
    if (mode !== "quiz") return;
    setAnswers((current) => ({ ...current, [questionId]: optionIndex }));
  };

  const jumpToModule = (moduleNumber: number) => {
    setSelectedModule(moduleNumber);
    setModuleListOpen(false);
    window.setTimeout(() => {
      document
        .getElementById(`hadeeth-quiz-module-${moduleNumber}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  };

  const resetAnswers = () => {
    if (!window.confirm(`Clear all ${hadeethQuizQuestionCount} answers and start again?`)) return;
    setAnswers({});
    setMode("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <QuizHeader mode={mode} onSetMode={setMode} />
      <main>
        <section className="border-b border-rule">
          <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-12 lg:px-10 lg:pb-14 lg:pt-16">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
              <div className="lg:col-span-8">
                <div className="mb-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-ink-faint">
                  <span className="h-px w-10 bg-ink-faint" />
                  Hadeeth 101 / Modules 01-30
                </div>
                <h1 className="max-w-4xl font-serif text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.88] tracking-tight">
                  Test the report,
                  <span className="block italic text-ink-muted">then return to the chain.</span>
                </h1>
              </div>
              <div className="flex flex-col justify-end lg:col-span-4">
                <p className="max-w-md text-base leading-relaxed text-ink-muted">
                  Work through five questions from each HAD module. The red selections in the source
                  bank have been checked against the matching transcripts before being used as
                  answer keys here.
                </p>
                <p className="mt-4 max-w-md text-xs leading-relaxed text-ink-faint">
                  <span className="font-mono text-ink">*</span> In review, marks a correct answer
                  that was transcript-verified because the screenshot selection was red.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-ink-muted">
                  <span className="rounded-full border border-rule px-3 py-1.5 font-mono">
                    {hadeethQuizQuestionCount} questions
                  </span>
                  <span className="rounded-full border border-rule px-3 py-1.5 font-mono">
                    30 modules
                  </span>
                  <Link
                    to="/course/had/final-study"
                    search={{}}
                    className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-ink-muted"
                  >
                    Open final study <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-rule bg-card/45">
          <div className="mx-auto max-w-[1440px] px-5 py-4 lg:px-10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex w-full max-w-md rounded-md border border-rule bg-paper p-1">
                <button
                  type="button"
                  onClick={() => setMode("quiz")}
                  className={`flex-1 rounded px-4 py-2 text-left text-sm transition-colors ${mode === "quiz" ? "bg-ink text-paper" : "text-ink-muted hover:text-ink"}`}
                >
                  <span className="block font-medium">Quiz mode</span>
                  <span
                    className={`mt-0.5 block text-[11px] ${mode === "quiz" ? "text-paper/60" : "text-ink-faint"}`}
                  >
                    Answer the questions
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode("review")}
                  className={`flex-1 rounded px-4 py-2 text-left text-sm transition-colors ${mode === "review" ? "bg-ink text-paper" : "text-ink-muted hover:text-ink"}`}
                >
                  <span className="block font-medium">Review mode</span>
                  <span
                    className={`mt-0.5 block text-[11px] ${mode === "review" ? "text-paper/60" : "text-ink-faint"}`}
                  >
                    Display the answer key
                  </span>
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                <span>{answeredCount} answered</span>
                <span className="text-success">{correctCount} correct</span>
                <span className="text-error">{wrongCount} wrong</span>
                <button
                  type="button"
                  onClick={resetAnswers}
                  className="inline-flex items-center gap-1.5 text-ink-faint transition-colors hover:text-error"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              </div>
            </div>
            <div
              className="mt-4 h-1 overflow-hidden rounded-full bg-rule"
              aria-label="Quiz progress"
            >
              <div
                className="h-full bg-ink transition-[width] duration-300"
                style={{ width: `${(answeredCount / hadeethQuizQuestionCount) * 100}%` }}
              />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[1440px] px-5 py-8 lg:px-10 lg:py-12">
          <div className="mb-8 lg:hidden">
            <button
              type="button"
              onClick={() => setModuleListOpen((open) => !open)}
              className="flex w-full items-center justify-between rounded-md border border-rule bg-card px-4 py-3 text-left text-sm"
              aria-expanded={moduleListOpen}
            >
              <span>Module {String(selectedModule).padStart(2, "0")}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${moduleListOpen ? "rotate-180" : ""}`}
              />
            </button>
            {moduleListOpen && (
              <ModuleNav selectedModule={selectedModule} onSelectModule={jumpToModule} mobile />
            )}
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)]">
            <aside className="hidden lg:block">
              <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
                <div className="mb-4 text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                  Jump to a module
                </div>
                <ModuleNav selectedModule={selectedModule} onSelectModule={jumpToModule} />
              </div>
            </aside>

            <div className="min-w-0">
              {visibleModule && (
                <section
                  id={`hadeeth-quiz-module-${visibleModule.module}`}
                  className="scroll-mt-24"
                >
                  <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-rule pb-4">
                    <div>
                      <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                        Module {String(visibleModule.module).padStart(2, "0")} / 5 questions
                      </div>
                      <h2 className="font-serif text-3xl leading-none md:text-4xl">
                        {visibleModule.title}
                      </h2>
                    </div>
                    <ModuleScore module={visibleModule.questions} answers={answers} />
                  </div>
                  <div className="space-y-3">
                    {visibleModule.questions.map((question) => (
                      <QuestionCard
                        key={question.id}
                        question={question}
                        mode={mode}
                        picked={answers[question.id]}
                        onSelect={selectAnswer}
                      />
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function QuizHeader({ mode, onSetMode }: { mode: QuizMode; onSetMode: (mode: QuizMode) => void }) {
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 lg:px-10">
        <div className="flex min-w-0 items-center gap-3 text-sm">
          <Link to="/" aria-label="IOU Revision Engine home" className="shrink-0">
            <img src="/logo.png" alt="IOU Revision Engine" className="h-8 w-auto object-contain" />
          </Link>
          <span className="text-ink-faint">/</span>
          <Link
            to="/course/$courseId"
            params={{ courseId: "had" }}
            className="hidden text-ink-muted transition-colors hover:text-ink sm:inline"
          >
            Hadeeth 101
          </Link>
          <span className="hidden text-ink-faint sm:inline">/</span>
          <span className="truncate font-medium">150-question quiz</span>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => onSetMode(mode === "quiz" ? "review" : "quiz")}
            className="hidden text-[11px] uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-ink md:inline"
          >
            Switch to {mode === "quiz" ? "review" : "quiz"}
          </button>
          <div className="rounded-full border border-rule px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
            Browser only
          </div>
        </div>
      </div>
    </header>
  );
}

function ModuleNav({
  selectedModule,
  onSelectModule,
  mobile = false,
}: {
  selectedModule: number;
  onSelectModule: (moduleNumber: number) => void;
  mobile?: boolean;
}) {
  return (
    <nav
      className={`${mobile ? "mt-2 max-h-[min(70vh,36rem)] overflow-y-auto rounded-md border border-rule bg-card p-2" : "border-t border-rule"}`}
    >
      {hadeethQuizModules.map((module) => (
        <button
          key={module.module}
          type="button"
          onClick={() => onSelectModule(module.module)}
          className={`group flex w-full items-center gap-3 border-b border-rule px-2 py-2 text-left text-[13px] transition-colors last:border-b-0 ${selectedModule === module.module ? "font-medium text-ink" : "text-ink-muted hover:text-ink"}`}
        >
          <span className="font-mono text-[10px] text-ink-faint">
            {String(module.module).padStart(2, "0")}
          </span>
          <span className="min-w-0 flex-1 truncate">{module.title}</span>
          <span className="font-mono text-[10px] text-ink-faint">5</span>
        </button>
      ))}
    </nav>
  );
}

function ModuleScore({ module, answers }: { module: HadeethQuizQuestion[]; answers: AnswerMap }) {
  const answered = module.filter((question) => answers[question.id] !== undefined).length;
  const correct = module.filter(
    (question) => getQuestionStatus(question, answers) === "correct",
  ).length;
  return (
    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
      {answered}/5 answered / <span className="text-success">{correct} correct</span>
    </div>
  );
}

function QuestionCard({
  question,
  mode,
  picked,
  onSelect,
}: {
  question: HadeethQuizQuestion;
  mode: QuizMode;
  picked?: number;
  onSelect: (questionId: string, optionIndex: number) => void;
}) {
  const status = getQuestionStatus(question, picked === undefined ? {} : { [question.id]: picked });
  const reveal = mode === "review" || picked !== undefined;

  return (
    <article
      className={`rounded-md border bg-card transition-colors ${status === "correct" ? "border-success/60" : status === "wrong" ? "border-error/60" : "border-rule"}`}
    >
      <div className="p-5 md:p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
            <span>Q{String((question.module - 1) * 5 + question.number).padStart(3, "0")}</span>
            {status === "correct" && <span className="text-success">Correct</span>}
            {status === "wrong" && <span className="text-error">Needs review</span>}
            {mode === "review" && question.transcriptChecked && (
              <span className="text-ink-muted">Transcript checked</span>
            )}
          </div>
          {mode === "review" && status === "unanswered" && (
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
              Not attempted
            </span>
          )}
        </div>
        <h3 className="max-w-4xl font-serif text-xl leading-snug md:text-2xl">
          {question.question}
        </h3>
        <div className="mt-6 grid grid-cols-1 gap-2 md:grid-cols-2">
          {question.options.map((option, optionIndex) => {
            const isPicked = picked === optionIndex;
            const isCorrect = question.correct === optionIndex;
            const isWrongPick = isPicked && !isCorrect;
            const isSourceWrong =
              mode === "review" &&
              question.selectedFromSource === optionIndex &&
              optionIndex !== question.correct;
            const isScreenshotCorrection = question.transcriptChecked;
            let optionClass = "border-rule text-ink hover:border-ink hover:bg-paper";
            if (reveal && isCorrect) optionClass = "border-success bg-success/10 text-ink";
            else if (reveal && (isWrongPick || isSourceWrong)) {
              optionClass = "border-error bg-error/10 text-ink";
            } else if (reveal) optionClass = "border-rule text-ink-faint opacity-60";

            return (
              <button
                key={`${question.id}-${optionIndex}`}
                type="button"
                disabled={mode === "review"}
                onClick={() => onSelect(question.id, optionIndex)}
                className={`flex min-h-14 items-center gap-3 rounded-md border px-4 py-3 text-left text-sm transition-colors disabled:cursor-default ${optionClass}`}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current/20 font-mono text-[10px] text-ink-faint">
                  {String.fromCharCode(65 + optionIndex)}
                </span>
                <span className="flex-1 leading-relaxed">
                  {option}
                  {reveal && isCorrect && isScreenshotCorrection && (
                    <span
                      className="ml-1 font-mono text-error"
                      title="Transcript-verified correction: the screenshot answer was red"
                    >
                      *
                    </span>
                  )}
                </span>
                {reveal && isCorrect && <Check className="h-4 w-4 shrink-0 text-success" />}
                {reveal && (isWrongPick || isSourceWrong) && (
                  <X className="h-4 w-4 shrink-0 text-error" />
                )}
              </button>
            );
          })}
        </div>
        {mode === "review" && (
          <div className="mt-5 grid gap-4 border-t border-rule pt-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
            <p className="max-w-4xl text-sm leading-7 text-ink-muted">{question.explanation}</p>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint md:text-right">
              {question.source}
            </span>
          </div>
        )}
      </div>
    </article>
  );
}
