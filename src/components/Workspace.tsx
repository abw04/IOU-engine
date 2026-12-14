import { AnimatePresence, motion } from "framer-motion";
import { Check, ArrowLeft, ArrowRight, BookOpen, Layers } from "lucide-react";
import { useRef, useState } from "react";
import type { Lesson } from "@/lib/types";
import { Flashcard } from "./Flashcard";

type Props = {
  studyMode: boolean;
  active: number;
  setActive: (n: number) => void;
  completed: Set<number>;
  toggleComplete: (n: number) => void;
  lessons: Lesson[];
};

export function Workspace({
  studyMode,
  active,
  setActive,
  completed,
  toggleComplete,
  lessons,
}: Props) {
  const [cheatSheet, setCheatSheet] = useState(false);
  const lectureTopRef = useRef<HTMLDivElement>(null);
  const lesson = lessons[active - 1];

  const selectLecture = (lessonId: number) => {
    setActive(lessonId);
    requestAnimationFrame(() => {
      lectureTopRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  return (
    <section id="workspace" className="border-t border-rule bg-paper">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24">
        <div className="flex items-baseline justify-between mb-12">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-ink-faint mb-3">
              § III — Revision Workspace
            </div>
            <h2 className="font-serif text-4xl md:text-5xl">The lectures, in sequence.</h2>
          </div>
          <button
            onClick={() => setCheatSheet((c) => !c)}
            className="hidden md:flex items-center gap-2 text-xs text-ink-muted hover:text-ink transition-colors"
          >
            {cheatSheet ? <Layers className="h-3.5 w-3.5" /> : <BookOpen className="h-3.5 w-3.5" />}
            {cheatSheet ? "Collapse all" : "Expand all · Cheat sheet"}
          </button>
        </div>

        <div className="grid grid-cols-12 gap-8 lg:gap-12">
          {/* Sidebar */}
          <aside className="col-span-12 lg:col-span-3">
            <div className="lg:sticky lg:top-24">
              <div className="text-[10px] uppercase tracking-[0.2em] text-ink-faint mb-4 font-mono">
                Lectures · {completed.size}/{lessons.length}
              </div>
              <ul className="border-t border-rule">
                {lessons.map((l) => {
                  const isActive = active === l.id;
                  const done = completed.has(l.id);
                  return (
                    <li key={l.id} className="border-b border-rule">
                      <div className="flex items-center group">
                        <button
                          onClick={() => toggleComplete(l.id)}
                          className="shrink-0 w-7 h-9 grid place-items-center"
                          aria-label="toggle complete"
                        >
                          <motion.span
                            animate={{ scale: done ? 1 : 0.85 }}
                            className={`h-3.5 w-3.5 rounded-sm hairline border flex items-center justify-center transition-colors ${
                              done ? "bg-ink border-ink" : "border-ink-faint group-hover:border-ink"
                            }`}
                          >
                            {done && <Check className="h-2.5 w-2.5 text-paper" strokeWidth={3} />}
                          </motion.span>
                        </button>
                        <button
                          onClick={() => selectLecture(l.id)}
                          className="flex-1 text-left py-2 pr-2 flex items-center gap-3 text-[13px]"
                        >
                          <span
                            className={`font-mono text-[10px] ${isActive ? "text-ink" : "text-ink-faint"}`}
                          >
                            {String(l.id).padStart(2, "0")}
                          </span>
                          <span
                            className={`leading-tight transition-colors ${
                              isActive
                                ? "text-ink font-medium"
                                : "text-ink-muted group-hover:text-ink"
                            } ${done ? "line-through decoration-ink-faint" : ""}`}
                          >
                            {l.title}
                          </span>
                          {isActive && (
                            <motion.span
                              layoutId="active-bar"
                              className="ml-auto h-3 w-px bg-ink"
                              transition={{ type: "spring", stiffness: 350, damping: 28 }}
                            />
                          )}
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          {/* Content */}
          <div ref={lectureTopRef} className="col-span-12 scroll-mt-24 lg:col-span-9">
            {cheatSheet ? (
              <div className="space-y-12">
                {lessons.map((l) => (
                  <LessonBlock key={l.id} lesson={l} studyMode={studyMode} compact />
                ))}
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <LessonBlock lesson={lesson} studyMode={studyMode} />
                  {/* Pagination */}
                  <div className="mt-20 grid grid-cols-2 gap-4 border-t border-rule pt-8">
                    <button
                      disabled={active === 1}
                      onClick={() => selectLecture(Math.max(1, active - 1))}
                      className="group text-left disabled:opacity-30 disabled:pointer-events-none"
                    >
                      <div className="text-[10px] uppercase tracking-[0.2em] text-ink-faint flex items-center gap-2 mb-2">
                        <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-1" />
                        Previous
                      </div>
                      {active > 1 && (
                        <div className="font-serif text-xl text-ink-muted group-hover:text-ink transition-colors">
                          {lessons[active - 2].title}
                        </div>
                      )}
                    </button>
                    <button
                      disabled={active === lessons.length}
                      onClick={() => selectLecture(Math.min(lessons.length, active + 1))}
                      className="group text-right disabled:opacity-30 disabled:pointer-events-none"
                    >
                      <div className="text-[10px] uppercase tracking-[0.2em] text-ink-faint flex items-center justify-end gap-2 mb-2">
                        Next
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                      </div>
                      {active < lessons.length && (
                        <div className="font-serif text-xl text-ink-muted group-hover:text-ink transition-colors">
                          {lessons[active].title}
                        </div>
                      )}
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function LessonBlock({
  lesson,
  studyMode,
  compact,
}: {
  lesson: Lesson;
  studyMode: boolean;
  compact?: boolean;
}) {
  return (
    <article>
      <header className="mb-8">
        <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-ink-faint mb-3">
          Lecture {String(lesson.id).padStart(2, "0")}
        </div>
        <h3
          className={`font-serif tracking-tight ${compact ? "text-3xl" : "text-5xl md:text-6xl"}`}
        >
          {lesson.title}
        </h3>
      </header>

      <div
        className={`prose-paper max-w-2xl text-base md:text-lg leading-relaxed text-ink-muted ${compact ? "" : "mb-12"}`}
      >
        {renderSummary(lesson.summary, studyMode, lesson.keywords)}
      </div>

      {!compact && (
        <>
          <div className="border-l-2 border-ink pl-5 mb-12 max-w-2xl">
            <div className="text-[10px] uppercase tracking-[0.2em] text-ink-faint mb-2">
              Key takeaway
            </div>
            <p className="font-serif text-xl leading-snug text-ink">{lesson.keyTakeaway}</p>
          </div>

          {(lesson.objectives?.length || lesson.coreTerms?.length) && (
            <div className="mb-12 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-rule bg-rule md:grid-cols-2">
              {lesson.objectives?.length ? (
                <div className="bg-card p-6">
                  <div className="mb-4 text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                    By the end, you should be able to
                  </div>
                  <ul className="space-y-2 pl-5 text-sm leading-6 text-ink-muted list-disc">
                    {lesson.objectives.map((objective) => (
                      <li key={objective}>{objective}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {lesson.coreTerms?.length ? (
                <div className="bg-card p-6">
                  <div className="mb-4 text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                    Core terms
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {lesson.coreTerms.map((term) => (
                      <span
                        key={term}
                        className="rounded-full border border-rule px-3 py-1.5 text-xs text-ink-muted"
                      >
                        {term}
                      </span>
                    ))}
                  </div>
                  {lesson.misconception ? (
                    <div className="mt-6 border-t border-rule pt-4">
                      <div className="mb-2 text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                        Common misconception
                      </div>
                      <p className="text-sm leading-6 text-ink-muted">{lesson.misconception}</p>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          )}

          <StudyGuide key={lesson.id} sections={lesson.learningSections} />

          {lesson.comparison ? (
            <div className="mb-12 max-w-4xl">
              <div className="mb-4 text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                Compare
              </div>
              <h4 className="mb-4 font-serif text-2xl">{lesson.comparison.title}</h4>
              <div className="overflow-x-auto rounded-md border border-rule">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead className="bg-paper">
                    <tr>
                      {lesson.comparison.columns.map((column) => (
                        <th
                          key={column}
                          className="border-b border-r border-rule p-4 font-medium last:border-r-0"
                        >
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {lesson.comparison.rows.map((row, rowIndex) => (
                      <tr key={rowIndex} className="bg-card">
                        {row.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className="border-b border-r border-rule p-4 align-top leading-6 text-ink-muted last:border-r-0 last:[tr:last-child_&]:border-b-0"
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {lesson.workedCase ? (
            <div className="mb-12 max-w-3xl rounded-md border border-rule bg-card p-6 md:p-8">
              <div className="mb-3 text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                Method in action
              </div>
              <h4 className="mb-3 font-serif text-2xl">{lesson.workedCase.title}</h4>
              <p className="mb-5 leading-7 text-ink-muted">{lesson.workedCase.prompt}</p>
              <details className="border-t border-rule pt-4">
                <summary className="cursor-pointer text-sm font-medium text-ink">
                  Reveal the analysis
                </summary>
                <p className="mt-4 leading-7 text-ink-muted">{lesson.workedCase.analysis}</p>
                <p className="mt-4 border-l-2 border-ink pl-4 text-sm leading-6 text-ink">
                  <span className="font-medium">Principle:</span> {lesson.workedCase.principle}
                </p>
              </details>
            </div>
          ) : null}

          <div className="flex items-baseline justify-between mt-12 mb-6">
            <div className="text-[10px] uppercase tracking-[0.2em] text-ink-faint">
              Revision cards · {lesson.cards.length}
            </div>
            <div className="text-[11px] text-ink-faint hidden md:block">
              click to reveal · spring physics
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {lesson.cards.map((card, i) => (
              <Flashcard key={card.id} card={card} index={i} />
            ))}
          </div>
        </>
      )}
    </article>
  );
}

function StudyGuide({ sections }: { sections: Lesson["learningSections"] }) {
  // Remounted per lesson (keyed by lesson id), so a new lesson starts with only the first item open.
  const [open, setOpen] = useState<boolean[]>(() => sections.map((_, i) => i === 0));
  const allOpen = sections.length > 0 && open.every(Boolean);

  const setOne = (index: number, value: boolean) =>
    setOpen((prev) => (prev[index] === value ? prev : prev.map((v, i) => (i === index ? value : v))));

  return (
    <div className="mb-12 max-w-3xl">
      <div className="flex items-baseline justify-between mb-4">
        <div className="text-[10px] uppercase tracking-[0.2em] text-ink-faint">Study guide</div>
        {sections.length > 1 && (
          <button
            type="button"
            onClick={() => setOpen(sections.map(() => !allOpen))}
            aria-expanded={allOpen}
            className="flex items-center gap-1.5 text-[11px] text-ink-muted hover:text-ink transition-colors"
          >
            {allOpen ? <Layers className="h-3 w-3" /> : <BookOpen className="h-3 w-3" />}
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        )}
      </div>
      <div className="space-y-2">
        {sections.map((section, i) => (
          <details
            key={`${section.title}-${i}`}
            open={open[i] ?? false}
            onToggle={(e) => setOne(i, (e.currentTarget as HTMLDetailsElement).open)}
            className="border-t border-rule py-3 last:border-b"
          >
            <summary className="cursor-pointer font-serif text-xl text-ink">{section.title}</summary>
            <div className="mt-4 max-w-3xl space-y-4 text-sm md:text-base leading-8 text-ink-muted">
              {renderStudyBody(section.body)}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}

function renderStudyBody(body: string) {
  return body.split(/\n{2,}/).map((block, i) => {
    const lines = block
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    const isList = lines.length > 0 && lines.every((line) => /^(?:[-*]|\d+\.)\s+/.test(line));

    if (isList) {
      const ordered = lines.every((line) => /^\d+\.\s+/.test(line));
      const List = ordered ? "ol" : "ul";
      return (
        <List key={i} className={`space-y-2 pl-6 ${ordered ? "list-decimal" : "list-disc"}`}>
          {lines.map((line, lineIndex) => (
            <li key={lineIndex}>{renderInlineMarkdown(line.replace(/^(?:[-*]|\d+\.)\s+/, ""))}</li>
          ))}
        </List>
      );
    }

    return <p key={i}>{renderInlineMarkdown(lines.join(" "))}</p>;
  });
}

function renderInlineMarkdown(text: string) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
    return <span key={i}>{part}</span>;
  });
}

function renderSummary(summary: string, studyMode: boolean, keywords: string[]) {
  const parts = summary.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**")) {
      const word = p.slice(2, -2);
      return (
        <strong key={i} className="text-ink font-medium">
          {word}
        </strong>
      );
    }
    if (p.startsWith("*")) {
      const word = p.slice(1, -1);
      const isKeyword = keywords.some((k) => word.toLowerCase().includes(k));
      if (studyMode && isKeyword) {
        return (
          <span key={i} className="blur-keyword italic">
            {word}
          </span>
        );
      }
      return (
        <em key={i} className="italic text-ink">
          {word}
        </em>
      );
    }
    return <span key={i}>{p}</span>;
  });
}
