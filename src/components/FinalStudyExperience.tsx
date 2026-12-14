import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Circle,
  History,
  RotateCcw,
} from "lucide-react";
import { useEffect, useState } from "react";
import { type FinalStudyConcept, type FinalStudyTopic, type ReviewStatus } from "@/lib/final-study";

export type FinalStudyExperienceConfig = {
  courseId: "taf" | "had" | "ser";
  courseName: string;
  studyTitle: string;
  storageNamespace: string;
  topics: FinalStudyTopic[];
  questionCount: number;
  getTopic: (slug: string | undefined) => FinalStudyTopic | undefined;
};

export function FinalStudyExperience({
  config,
  topicSlug,
  onTopicChange,
}: {
  config: FinalStudyExperienceConfig;
  topicSlug?: string;
  onTopicChange: (slug?: string) => void;
}) {
  const topic = config.getTopic(topicSlug);
  const statusStorageKey = `dew-scribe:${config.storageNamespace}:review-statuses`;
  const lastTopicStorageKey = `dew-scribe:${config.storageNamespace}:last-topic`;
  const [statuses, setStatuses] = useState<Record<number, ReviewStatus>>({});
  const [lastTopic, setLastTopic] = useState<string | null>(null);
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    try {
      const storedStatuses = window.localStorage.getItem(statusStorageKey);
      const storedLastTopic = window.localStorage.getItem(lastTopicStorageKey);
      if (storedStatuses) {
        const parsed = JSON.parse(storedStatuses) as Record<string, ReviewStatus>;
        setStatuses(
          Object.fromEntries(
            Object.entries(parsed)
              .filter(
                ([id, value]) =>
                  Number.isInteger(Number(id)) &&
                  (value === "forgot" || value === "partial" || value === "known"),
              )
              .map(([id, value]) => [Number(id), value]),
          ),
        );
      }
      if (storedLastTopic && config.getTopic(storedLastTopic)) {
        setLastTopic(storedLastTopic);
      }
    } catch {
      // A private or restricted browser may decline storage. The page still works in memory.
    } finally {
      setStorageReady(true);
    }
  }, [config, lastTopicStorageKey, statusStorageKey]);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem(statusStorageKey, JSON.stringify(statuses));
    } catch {
      // Keep the current session usable when local storage is unavailable.
    }
  }, [statuses, statusStorageKey, storageReady]);

  useEffect(() => {
    if (!storageReady || !topic) return;
    setLastTopic(topic.slug);
    try {
      window.localStorage.setItem(lastTopicStorageKey, topic.slug);
    } catch {
      // The in-memory fallback remains available for this visit.
    }
  }, [lastTopicStorageKey, storageReady, topic]);

  const selectTopic = (slug?: string) => {
    onTopicChange(slug);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const setQuestionStatus = (questionId: number, status: ReviewStatus) => {
    setStatuses((current) => ({ ...current, [questionId]: status }));
  };

  const resetTopic = (selectedTopic: FinalStudyTopic) => {
    if (
      !window.confirm(`Reset every review status in ${selectedTopic.title}? This cannot be undone.`)
    )
      return;
    const questionIds = new Set(selectedTopic.questions.map((question) => question.id));
    setStatuses((current) =>
      Object.fromEntries(Object.entries(current).filter(([id]) => !questionIds.has(Number(id)))),
    );
  };

  const resetAll = () => {
    if (!window.confirm(`Reset all ${config.studyTitle} review statuses? This cannot be undone.`))
      return;
    setStatuses({});
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <StudyHeader config={config} topic={topic} onShowOverview={() => selectTopic()} />
      <AnimatePresence mode="wait">
        {topic ? (
          <TopicStudy
            key={topic.slug}
            topic={topic}
            statuses={statuses}
            config={config}
            onSelectTopic={selectTopic}
            onSetStatus={setQuestionStatus}
            onResetTopic={resetTopic}
          />
        ) : (
          <StudyOverview
            key="overview"
            statuses={statuses}
            config={config}
            lastTopic={lastTopic}
            onSelectTopic={selectTopic}
            onResetAll={resetAll}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// Also used by the midterm study pages.
export function StudyHeader({
  config,
  topic,
  onShowOverview,
}: {
  config: Pick<FinalStudyExperienceConfig, "courseName" | "studyTitle"> & { courseId: string };
  topic?: FinalStudyTopic;
  onShowOverview: () => void;
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 lg:px-10">
        <div className="flex min-w-0 items-center gap-3 text-sm">
          <Link to="/" aria-label="IOU Revision Engine home" className="shrink-0">
            <img src="/logo.png" alt="" className="h-8 w-auto object-contain" />
          </Link>
          <span className="text-ink-faint">/</span>
          <Link
            to="/course/$courseId"
            params={{ courseId: config.courseId }}
            className="hidden text-ink-muted transition-colors hover:text-ink sm:inline"
          >
            {config.courseName}
          </Link>
          <span className="hidden text-ink-faint sm:inline">/</span>
          <button
            type="button"
            onClick={onShowOverview}
            className="truncate text-left font-medium text-ink transition-colors hover:text-ink-muted"
          >
            {config.studyTitle}
          </button>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {topic && (
            <button
              type="button"
              onClick={onShowOverview}
              className="hidden text-[11px] uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-ink md:inline"
            >
              All topics
            </button>
          )}
          <div className="rounded-full border border-rule px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
            Browser only
          </div>
        </div>
      </div>
    </header>
  );
}

function StudyOverview({
  config,
  statuses,
  lastTopic,
  onSelectTopic,
  onResetAll,
}: {
  config: FinalStudyExperienceConfig;
  statuses: Record<number, ReviewStatus>;
  lastTopic: string | null;
  onSelectTopic: (slug: string) => void;
  onResetAll: () => void;
}) {
  const reviewedCount = Object.keys(statuses).length;
  const attentionTopic = config.topics.find((topic) =>
    topic.questions.some((question) => {
      const status = statuses[question.id];
      return status === "forgot" || status === "partial";
    }),
  );
  const resumeTopic = lastTopic ? config.getTopic(lastTopic) : undefined;

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-16 lg:px-10 lg:pb-24 lg:pt-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-ink-faint">
              <span className="h-px w-10 bg-ink-faint" />
              {config.courseName} · Final topics
            </div>
            <h1 className="max-w-4xl font-serif text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.88] tracking-tight">
              Study the ideas,
              <span className="block italic text-ink-muted">then teach them back.</span>
            </h1>
          </div>
          <div className="flex flex-col justify-end lg:col-span-4">
            <p className="max-w-md text-base leading-relaxed text-ink-muted">
              {config.topics.length} guided chapters turn {config.questionCount} final-study
              questions into a connected reading path. Start anywhere. Go deeper when you need it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {resumeTopic && (
                <button
                  type="button"
                  onClick={() => onSelectTopic(resumeTopic.slug)}
                  className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm text-paper transition-opacity hover:opacity-85"
                >
                  <History className="h-4 w-4" />
                  Resume {resumeTopic.shortTitle}
                </button>
              )}
              {attentionTopic && (
                <button
                  type="button"
                  onClick={() => onSelectTopic(attentionTopic.slug)}
                  className="inline-flex items-center gap-2 rounded-md border border-rule px-4 py-2.5 text-sm text-ink transition-colors hover:border-ink"
                >
                  Review needs attention
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-rule">
        <div className="mx-auto max-w-[1440px] px-5 py-12 lg:px-10 lg:py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="mb-2 text-[11px] uppercase tracking-[0.22em] text-ink-faint">
                The study folio
              </div>
              <h2 className="font-serif text-4xl">Choose a topic.</h2>
            </div>
            {reviewedCount > 0 && (
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs text-ink-muted">
                  {reviewedCount} of {config.questionCount} reviewed
                </span>
                <button
                  type="button"
                  onClick={onResetAll}
                  className="inline-flex items-center gap-1.5 text-xs text-ink-faint transition-colors hover:text-error"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset all
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-md border border-rule bg-rule md:grid-cols-2 xl:grid-cols-5">
            {config.topics.map((topic) => {
              const counts = getStatusCounts(topic, statuses);
              return (
                <button
                  key={topic.slug}
                  type="button"
                  onClick={() => onSelectTopic(topic.slug)}
                  className="group flex min-h-[250px] flex-col bg-card p-6 text-left transition-colors hover:bg-paper lg:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-ink-faint">
                      {topic.number}
                    </span>
                    <ArrowRight className="h-4 w-4 text-ink-faint transition-transform group-hover:translate-x-1 group-hover:text-ink" />
                  </div>
                  <div className="mt-10 font-serif text-3xl leading-none">{topic.title}</div>
                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-ink-muted">
                    {topic.overview}
                  </p>
                  <div className="mt-auto pt-8">
                    {counts.total > 0 ? (
                      <StatusCountLine counts={counts} />
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                        {topic.questions.length} questions
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </motion.main>
  );
}

function TopicStudy({
  config,
  topic,
  statuses,
  onSelectTopic,
  onSetStatus,
  onResetTopic,
}: {
  config: FinalStudyExperienceConfig;
  topic: FinalStudyTopic;
  statuses: Record<number, ReviewStatus>;
  onSelectTopic: (slug?: string) => void;
  onSetStatus: (questionId: number, status: ReviewStatus) => void;
  onResetTopic: (topic: FinalStudyTopic) => void;
}) {
  const topicIndex = config.topics.findIndex((candidate) => candidate.slug === topic.slug);
  const previousTopic = config.topics[topicIndex - 1];
  const nextTopic = config.topics[topicIndex + 1];
  const counts = getStatusCounts(topic, statuses);

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
      className="mx-auto max-w-[1440px] px-5 py-8 lg:px-10 lg:py-12"
    >
      <div className="mb-8 lg:hidden">
        <label
          htmlFor="mobile-topic-select"
          className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-ink-faint"
        >
          Current topic
        </label>
        <div className="relative">
          <select
            id="mobile-topic-select"
            value={topic.slug}
            onChange={(event) => onSelectTopic(event.target.value)}
            className="h-12 w-full appearance-none rounded-md border border-rule bg-card px-4 pr-10 text-sm text-ink outline-none focus:border-ink"
          >
            {config.topics.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.number} · {item.title}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 top-4 h-4 w-4 text-ink-faint" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <button
              type="button"
              onClick={() => onSelectTopic()}
              className="mb-8 inline-flex items-center gap-2 text-xs text-ink-muted transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Topic overview
            </button>
            <nav aria-label="Final study topics" className="border-t border-rule">
              {config.topics.map((item) => {
                const active = item.slug === topic.slug;
                const itemCounts = getStatusCounts(item, statuses);
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => onSelectTopic(item.slug)}
                    aria-current={active ? "page" : undefined}
                    className={`flex w-full items-start gap-3 border-b border-rule py-4 text-left transition-colors ${
                      active ? "text-ink" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    <span
                      className={`mt-0.5 font-mono text-[10px] ${
                        active ? "text-accent" : "text-ink-faint"
                      }`}
                    >
                      {item.number}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm">{item.shortTitle}</span>
                      {itemCounts.total > 0 && (
                        <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.1em] text-ink-faint">
                          {formatCompactCounts(itemCounts)}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        <article className="min-w-0">
          <header className="border-b border-rule pb-12 lg:pb-16">
            <div className="mb-6 flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-ink-faint">
              <span>Chapter {topic.number}</span>
              <span className="h-1 w-1 rounded-full bg-ink-faint" />
              <span>{topic.questionRange}</span>
            </div>
            <h1 className="font-serif text-[clamp(3.5rem,7vw,7rem)] leading-[0.9] tracking-tight">
              {topic.title}
            </h1>
            <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ink-muted">
              {topic.overview}
            </p>
            {counts.total > 0 && (
              <div className="mt-8">
                <StatusCountLine counts={counts} />
              </div>
            )}
          </header>

          <section className="border-b border-rule py-10 lg:py-14">
            <div className="mb-6 flex items-center gap-3">
              <BookOpen className="h-4 w-4 text-accent" />
              <h2 className="font-sans text-[11px] uppercase tracking-[0.22em] text-ink-faint">
                Questions you’ll be able to answer
              </h2>
            </div>
            <ol className="grid grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-2">
              {topic.questions.map((question) => (
                <li key={question.id} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                  <span className="mt-0.5 shrink-0 font-mono text-[10px] text-ink-faint">
                    {String(question.id).padStart(2, "0")}
                  </span>
                  <span>{question.prompt}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="py-4">
            {topic.concepts.map((concept, index) => (
              <ConceptSection
                key={concept.title}
                concept={concept}
                index={index}
                total={topic.concepts.length}
              />
            ))}
          </section>

          <TeachBack
            topic={topic}
            statuses={statuses}
            onSetStatus={onSetStatus}
            onResetTopic={onResetTopic}
          />

          <nav
            aria-label="Topic navigation"
            className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-rule bg-rule sm:grid-cols-2"
          >
            {previousTopic ? (
              <button
                type="button"
                onClick={() => onSelectTopic(previousTopic.slug)}
                className="group bg-card p-6 text-left transition-colors hover:bg-paper"
              >
                <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-ink-faint">
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                  Previous
                </span>
                <span className="mt-3 block font-serif text-2xl">{previousTopic.title}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSelectTopic()}
                className="group bg-card p-6 text-left transition-colors hover:bg-paper"
              >
                <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-ink-faint">
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                  Back to
                </span>
                <span className="mt-3 block font-serif text-2xl">Topic overview</span>
              </button>
            )}
            {nextTopic ? (
              <button
                type="button"
                onClick={() => onSelectTopic(nextTopic.slug)}
                className="group bg-card p-6 text-left transition-colors hover:bg-paper sm:text-right"
              >
                <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-ink-faint sm:justify-end">
                  Continue
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="mt-3 block font-serif text-2xl">{nextTopic.title}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSelectTopic()}
                className="group bg-card p-6 text-left transition-colors hover:bg-paper sm:text-right"
              >
                <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-ink-faint sm:justify-end">
                  Return to
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="mt-3 block font-serif text-2xl">Topic overview</span>
              </button>
            )}
          </nav>
        </article>
      </div>
    </motion.main>
  );
}

function ConceptSection({
  concept,
  index,
  total,
}: {
  concept: FinalStudyConcept;
  index: number;
  total: number;
}) {
  return (
    <section className="border-b border-rule py-12 last:border-b-0 lg:py-16">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[150px_minmax(0,1fr)] xl:gap-10">
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          <span className="mt-2 block font-sans normal-case tracking-normal text-accent">
            {concept.eyebrow}
          </span>
        </div>
        <div className="max-w-4xl">
          <h2 className="font-serif text-4xl leading-tight md:text-5xl">{concept.title}</h2>
          <p className="mt-6 text-lg leading-8 text-ink">{concept.essential}</p>

          <div className="mt-8 space-y-3">
            <Disclosure title="Why it matters">
              <p>{concept.whyItMatters}</p>
            </Disclosure>
            <Disclosure title="Go deeper">
              <ul className="space-y-3">
                {concept.details.map((detail) => (
                  <li key={detail} className="flex gap-3">
                    <span className="mt-[0.72em] h-px w-3 shrink-0 bg-ink-faint" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </Disclosure>
            {concept.remember && (
              <Disclosure title="Names, works & distinctions">
                <div className="flex flex-wrap gap-2">
                  {concept.remember.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-rule bg-paper px-3 py-1.5 text-sm text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Disclosure>
            )}
            {concept.confusion && (
              <Disclosure title="Common confusion">
                <p>{concept.confusion}</p>
              </Disclosure>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Disclosure({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group overflow-hidden rounded-md border border-rule bg-card">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-medium text-ink outline-none transition-colors hover:bg-paper [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown className="h-4 w-4 shrink-0 text-ink-faint transition-transform duration-300 group-open:rotate-180" />
      </summary>
      <div className="border-t border-rule px-5 py-5 text-sm leading-7 text-ink-muted">
        {children}
      </div>
    </details>
  );
}

function TeachBack({
  topic,
  statuses,
  onSetStatus,
  onResetTopic,
}: {
  topic: FinalStudyTopic;
  statuses: Record<number, ReviewStatus>;
  onSetStatus: (questionId: number, status: ReviewStatus) => void;
  onResetTopic: (topic: FinalStudyTopic) => void;
}) {
  const hasStatuses = topic.questions.some((question) => statuses[question.id]);

  return (
    <section className="overflow-hidden rounded-md border border-ink bg-ink text-paper">
      <div className="grid grid-cols-1 gap-8 border-b border-paper/20 p-7 md:grid-cols-12 md:p-10">
        <div className="md:col-span-7">
          <div className="mb-4 text-[10px] uppercase tracking-[0.22em] text-paper/50">
            Teach-it-back check
          </div>
          <h2 className="font-serif text-4xl leading-tight md:text-5xl">
            Close the notes. Explain the topic aloud.
          </h2>
        </div>
        <div className="flex items-end md:col-span-5">
          <p className="text-sm leading-relaxed text-paper/65">
            Then open the checklist below. Mark what your explanation covered—not what looks
            familiar after reading it again.
          </p>
        </div>
      </div>

      <details className="group">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-7 py-6 text-sm outline-none transition-colors hover:bg-paper/5 md:px-10 [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-3">
            <Circle className="h-4 w-4 text-paper/50 group-open:hidden" />
            <Check className="hidden h-4 w-4 text-success group-open:block" />
            Reveal the recall checklist
          </span>
          <ChevronDown className="h-4 w-4 text-paper/50 transition-transform duration-300 group-open:rotate-180" />
        </summary>
        <div className="border-t border-paper/20">
          {topic.questions.map((question) => (
            <div
              key={question.id}
              className="border-b border-paper/15 px-7 py-6 last:border-b-0 md:px-10"
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
                <div className="min-w-0">
                  <div className="flex gap-3 text-sm leading-relaxed text-paper/85">
                    <span className="mt-0.5 shrink-0 font-mono text-[10px] text-paper/40">
                      {String(question.id).padStart(2, "0")}
                    </span>
                    <span>{question.prompt}</span>
                  </div>
                  {question.answer && (
                    <details className="group/answer mt-4 border-l border-paper/20 pl-5">
                      <summary className="flex w-fit cursor-pointer list-none items-center gap-2 text-xs text-paper/55 outline-none transition-colors hover:text-paper [&::-webkit-details-marker]:hidden">
                        <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-open/answer:rotate-180" />
                        View answer
                      </summary>
                      <ul className="mt-4 space-y-3 pb-1 text-sm leading-relaxed text-paper/70">
                        {question.answer.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span className="mt-[0.7em] h-px w-3 shrink-0 bg-paper/30" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
                <StatusPicker
                  value={statuses[question.id]}
                  onChange={(status) => onSetStatus(question.id, status)}
                />
              </div>
            </div>
          ))}
        </div>
      </details>

      {hasStatuses && (
        <div className="flex justify-end border-t border-paper/20 px-7 py-4 md:px-10">
          <button
            type="button"
            onClick={() => onResetTopic(topic)}
            className="inline-flex items-center gap-2 text-xs text-paper/50 transition-colors hover:text-paper"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset this topic
          </button>
        </div>
      )}
    </section>
  );
}

function StatusPicker({
  value,
  onChange,
}: {
  value?: ReviewStatus;
  onChange: (status: ReviewStatus) => void;
}) {
  const options: Array<{ value: ReviewStatus; label: string }> = [
    { value: "forgot", label: "Forgot" },
    { value: "partial", label: "Partial" },
    { value: "known", label: "Known" },
  ];

  return (
    <div className="flex w-full overflow-hidden rounded-md border border-paper/20 md:w-auto">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          aria-pressed={value === option.value}
          className={`flex-1 border-r border-paper/20 px-3 py-2 text-[11px] transition-colors last:border-r-0 md:flex-none ${
            value === option.value
              ? statusSelectedClass(option.value)
              : "text-paper/55 hover:bg-paper/10 hover:text-paper"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

type StatusCounts = {
  forgot: number;
  partial: number;
  known: number;
  total: number;
};

function getStatusCounts(
  topic: FinalStudyTopic,
  statuses: Record<number, ReviewStatus>,
): StatusCounts {
  const counts = { forgot: 0, partial: 0, known: 0, total: 0 };
  for (const question of topic.questions) {
    const status = statuses[question.id];
    if (status) {
      counts[status] += 1;
      counts.total += 1;
    }
  }
  return counts;
}

function StatusCountLine({ counts }: { counts: StatusCounts }) {
  const items = [
    { label: "Known", value: counts.known, className: "text-success" },
    { label: "Partial", value: counts.partial, className: "text-accent" },
    { label: "Forgot", value: counts.forgot, className: "text-error" },
  ].filter((item) => item.value > 0);

  return (
    <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.12em]">
      {items.map((item) => (
        <span key={item.label} className={item.className}>
          {item.value} {item.label}
        </span>
      ))}
    </div>
  );
}

function formatCompactCounts(counts: StatusCounts) {
  return [
    counts.known ? `${counts.known} known` : "",
    counts.partial ? `${counts.partial} partial` : "",
    counts.forgot ? `${counts.forgot} forgot` : "",
  ]
    .filter(Boolean)
    .join(" · ");
}

function statusSelectedClass(status: ReviewStatus) {
  if (status === "known") return "bg-success text-ink";
  if (status === "partial") return "bg-accent text-paper";
  return "bg-error text-paper";
}
