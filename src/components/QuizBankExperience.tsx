import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronDown, RotateCcw, X } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { TafQuizQuestion, TafQuizTest } from "@/lib/taf-quiz";

type QuizMode = "quiz" | "review";
type AnswerMap = Record<string, number>;

/** Everything that differs between one course's test bank and another's. */
export type QuizBankConfig = {
  /** localStorage key for saved answers. */
  storageKey: string;
  /** Prefix for DOM ids (scroll targets). */
  idPrefix: string;
  tests: TafQuizTest[];
  questionCount: number;
  answerableCount: number;
  disabledCount: number;
  /** Small label above the title, e.g. "Tafseer 102 / Tests 01-25". */
  eyebrow: string;
  title: string;
  subtitle: string;
  intro: ReactNode;
  answerKeyFile: string;
  courseId: string;
  courseLabel: string;
};

function getQuestionStatus(question: TafQuizQuestion, answers: AnswerMap) {
  if (question.disabled) return "disabled" as const;
  const picked = answers[question.id];
  if (picked === undefined) return "unanswered" as const;
  return picked === question.correct ? ("correct" as const) : ("wrong" as const);
}

export function QuizBankExperience({ config }: { config: QuizBankConfig }) {
  const [mode, setMode] = useState<QuizMode>("quiz");
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [selectedTest, setSelectedTest] = useState(1);
  const [testListOpen, setTestListOpen] = useState(false);
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(config.storageKey);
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
      // The quiz remains usable in memory when storage is unavailable.
    } finally {
      setStorageReady(true);
    }
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem(config.storageKey, JSON.stringify(answers));
    } catch {
      // Keep the current session usable when local storage is unavailable.
    }
  }, [answers, storageReady]);

  const allQuestions = useMemo(() => config.tests.flatMap((test) => test.questions), []);
  const answerableQuestions = useMemo(
    () => allQuestions.filter((question) => !question.disabled),
    [allQuestions],
  );
  const answeredCount = Object.keys(answers).filter((id) =>
    answerableQuestions.some((question) => question.id === id),
  ).length;
  const correctCount = answerableQuestions.filter(
    (question) => getQuestionStatus(question, answers) === "correct",
  ).length;
  const wrongCount = answerableQuestions.filter(
    (question) => getQuestionStatus(question, answers) === "wrong",
  ).length;
  const visibleTest = config.tests.find((test) => test.test === selectedTest);

  const selectAnswer = (questionId: string, optionIndex: number) => {
    if (mode !== "quiz") return;
    setAnswers((current) => ({ ...current, [questionId]: optionIndex }));
  };

  const jumpToTest = (testNumber: number) => {
    setSelectedTest(testNumber);
    setTestListOpen(false);
    window.setTimeout(() => {
      document
        .getElementById(`${config.idPrefix}-test-${testNumber}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  };

  const resetAnswers = () => {
    if (
      !window.confirm(
        `Clear all ${config.answerableCount} answerable questions and start again?`,
      )
    )
      return;
    setAnswers({});
    setMode("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <QuizHeader config={config} mode={mode} onSetMode={setMode} />
      <main id={`${config.idPrefix}-top`}>
        <section className="border-b border-rule">
          <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-12 lg:px-10 lg:pb-14 lg:pt-16">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
              <div className="lg:col-span-8">
                <div className="mb-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-ink-faint">
                  <span className="h-px w-10 bg-ink-faint" />
                  {config.eyebrow}
                </div>
                <h1 className="max-w-4xl font-serif text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.88] tracking-tight">
                  {config.title}
                  <span className="block italic text-ink-muted">{config.subtitle}</span>
                </h1>
              </div>
              <div className="flex flex-col justify-end lg:col-span-4">
                <p className="max-w-md text-base leading-relaxed text-ink-muted">{config.intro}</p>
                <p className="mt-4 max-w-md text-xs leading-relaxed text-ink-faint">
                  The verified answer key is recorded in{" "}
                  <span className="font-mono">{config.answerKeyFile}</span>.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-ink-muted">
                  <span className="rounded-full border border-rule px-3 py-1.5 font-mono">
                    {config.questionCount} questions
                  </span>
                  <span className="rounded-full border border-rule px-3 py-1.5 font-mono">
                    {config.answerableCount} answerable
                  </span>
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
                <span className="text-ink-faint">{config.disabledCount} disabled</span>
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
                style={{ width: `${(answeredCount / config.answerableCount) * 100}%` }}
              />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[1440px] px-5 py-8 lg:px-10 lg:py-12">
          <div className="mb-8 lg:hidden">
            <button
              type="button"
              onClick={() => setTestListOpen((open) => !open)}
              className="flex w-full items-center justify-between rounded-md border border-rule bg-card px-4 py-3 text-left text-sm"
              aria-expanded={testListOpen}
            >
              <span>{`Test ${String(selectedTest).padStart(2, "0")}`}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${testListOpen ? "rotate-180" : ""}`}
              />
            </button>
            {testListOpen && (
              <TestNav tests={config.tests} selectedTest={selectedTest} onSelectTest={jumpToTest} mobile />
            )}
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)]">
            <aside className="hidden lg:block">
              <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
                <div className="mb-4 text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                  Jump to a test
                </div>
                <TestNav tests={config.tests} selectedTest={selectedTest} onSelectTest={jumpToTest} />
              </div>
            </aside>

            <div className="min-w-0">
              {visibleTest && (
                <section id={`${config.idPrefix}-test-${visibleTest.test}`} className="scroll-mt-24">
                  <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-rule pb-4">
                    <div>
                      <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                        Test {String(visibleTest.test).padStart(2, "0")} / 5 questions
                      </div>
                      <h2 className="font-serif text-3xl leading-none md:text-4xl">
                        {visibleTest.title}
                      </h2>
                    </div>
                    <TestScore test={visibleTest.questions} answers={answers} />
                  </div>
                  <div className="space-y-3">
                    {visibleTest.questions.map((question, index) => (
                      <QuestionCard
                        key={question.id}
                        question={question}
                        number={(visibleTest.test - 1) * 5 + index + 1}
                        mode={mode}
                        picked={answers[question.id]}
                        onSelect={selectAnswer}
                      />
                    ))}
                  </div>
                  {visibleTest.test < config.tests.length && (
                    <div className="mt-8 flex justify-end border-t border-rule pt-6">
                      <button
                        type="button"
                        onClick={() => jumpToTest(visibleTest.test + 1)}
                        className="group inline-flex items-center gap-2 rounded-md border border-ink px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
                      >
                        Next test
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  )}
                </section>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function QuizHeader({
  config,
  mode,
  onSetMode,
}: {
  config: QuizBankConfig;
  mode: QuizMode;
  onSetMode: (mode: QuizMode) => void;
}) {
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
            params={{ courseId: config.courseId }}
            className="hidden text-ink-muted transition-colors hover:text-ink sm:inline"
          >
            {config.courseLabel}
          </Link>
          <span className="hidden text-ink-faint sm:inline">/</span>
          <span className="truncate font-medium">{config.questionCount}-question quiz</span>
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

function TestNav({
  tests,
  selectedTest,
  onSelectTest,
  mobile = false,
}: {
  tests: TafQuizTest[];
  selectedTest: number;
  onSelectTest: (testNumber: number) => void;
  mobile?: boolean;
}) {
  return (
    <nav
      className={`${mobile ? "mt-2 max-h-[min(70vh,36rem)] overflow-y-auto rounded-md border border-rule bg-card p-2" : "border-t border-rule"}`}
    >
      {tests.map((test) => {
        const disabledCount = test.questions.filter((question) => question.disabled).length;
        return (
          <button
            key={test.test}
            type="button"
            onClick={() => onSelectTest(test.test)}
            className={`group flex w-full items-center gap-3 border-b border-rule px-2 py-2 text-left text-[13px] transition-colors last:border-b-0 ${selectedTest === test.test ? "font-medium text-ink" : "text-ink-muted hover:text-ink"}`}
          >
            <span className="font-mono text-[10px] text-ink-faint">
              {String(test.test).padStart(2, "0")}
            </span>
            <span className="min-w-0 flex-1 truncate">{test.title}</span>
            <span className="font-mono text-[10px] text-ink-faint">
              {disabledCount > 0 ? `${5 - disabledCount}/${disabledCount}` : "5"}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

function TestScore({ test, answers }: { test: TafQuizQuestion[]; answers: AnswerMap }) {
  const answerable = test.filter((question) => !question.disabled);
  const answered = answerable.filter((question) => answers[question.id] !== undefined).length;
  const correct = answerable.filter(
    (question) => getQuestionStatus(question, answers) === "correct",
  ).length;
  const disabled = test.length - answerable.length;
  return (
    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
      {answered}/{answerable.length} answered /{" "}
      <span className="text-success">{correct} correct</span>
      {disabled > 0 && ` / ${disabled} disabled`}
    </div>
  );
}

function QuestionCard({
  question,
  number,
  mode,
  picked,
  onSelect,
}: {
  question: TafQuizQuestion;
  number: number;
  mode: QuizMode;
  picked?: number;
  onSelect: (questionId: string, optionIndex: number) => void;
}) {
  const status = getQuestionStatus(question, picked === undefined ? {} : { [question.id]: picked });
  const reveal = mode === "review" || picked !== undefined;

  if (question.disabled) {
    return (
      <article className="rounded-md border border-rule bg-card/55 opacity-75">
        <div className="p-5 md:p-6">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
              <span>Q{String(number).padStart(3, "0")}</span>
              <span className="text-ink-muted">Disabled</span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
              No answer recorded
            </span>
          </div>
          <h3 className="max-w-4xl font-serif text-xl leading-snug text-ink-muted md:text-2xl">
            {question.question}
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-2 md:grid-cols-2">
            {question.options.map((option, optionIndex) => (
              <div
                key={`${question.id}-${optionIndex}`}
                className="flex min-h-14 items-center gap-3 rounded-md border border-rule/70 px-4 py-3 text-left text-sm text-ink-faint"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current/20 font-mono text-[10px]">
                  {String.fromCharCode(65 + optionIndex)}
                </span>
                <span className="leading-relaxed">{option}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 border-t border-rule pt-4">
            <p className="text-sm leading-7 text-ink-muted">{question.explanation}</p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
              {question.source}
            </p>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`rounded-md border bg-card transition-colors ${status === "correct" ? "border-success/60" : status === "wrong" ? "border-error/60" : "border-rule"}`}
    >
      <div className="p-5 md:p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
            <span>Q{String(number).padStart(3, "0")}</span>
            {status === "correct" && <span className="text-success">Correct</span>}
            {status === "wrong" && <span className="text-error">Needs review</span>}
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
            let optionClass = "border-rule text-ink hover:border-ink hover:bg-paper";
            if (reveal && isCorrect) optionClass = "border-success bg-success/10 text-ink";
            else if (reveal && isWrongPick) optionClass = "border-error bg-error/10 text-ink";
            else if (reveal) optionClass = "border-rule text-ink-faint opacity-60";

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
                <span className="flex-1 leading-relaxed">{option}</span>
                {reveal && isCorrect && <Check className="h-4 w-4 shrink-0 text-success" />}
                {reveal && isWrongPick && <X className="h-4 w-4 shrink-0 text-error" />}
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
