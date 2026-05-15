import { AnimatePresence, motion } from "framer-motion";
import { Check, ArrowLeft, ArrowRight, BookOpen, Layers } from "lucide-react";
import { useState } from "react";
import { lessons } from "@/lib/course-data";
import { Flashcard } from "./Flashcard";

type Props = {
  studyMode: boolean;
  active: number;
  setActive: (n: number) => void;
  completed: Set<number>;
  toggleComplete: (n: number) => void;
};

export function Workspace({ studyMode, active, setActive, completed, toggleComplete }: Props) {
  const [cheatSheet, setCheatSheet] = useState(false);
  const lesson = lessons[active - 1];

  return (
    <section id="workspace" className="border-t border-rule bg-paper">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24">
        <div className="flex items-baseline justify-between mb-12">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-ink-faint mb-3">
              § III — Revision Workspace
            </div>
            <h2 className="font-serif text-4xl md:text-5xl">The halaqāt, in sequence.</h2>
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
                Halaqāt · {completed.size}/25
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
                          onClick={() => setActive(l.id)}
                          className="flex-1 text-left py-2 pr-2 flex items-center gap-3 text-[13px]"
                        >
                          <span className={`font-mono text-[10px] ${isActive ? "text-ink" : "text-ink-faint"}`}>
                            {String(l.id).padStart(2, "0")}
                          </span>
                          <span
                            className={`leading-tight transition-colors ${
                              isActive ? "text-ink font-medium" : "text-ink-muted group-hover:text-ink"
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
          <div className="col-span-12 lg:col-span-9">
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
                      onClick={() => setActive(Math.max(1, active - 1))}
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
                      disabled={active === 25}
                      onClick={() => setActive(Math.min(25, active + 1))}
                      className="group text-right disabled:opacity-30 disabled:pointer-events-none"
                    >
                      <div className="text-[10px] uppercase tracking-[0.2em] text-ink-faint flex items-center justify-end gap-2 mb-2">
                        Next
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                      </div>
                      {active < 25 && (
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
  lesson: typeof lessons[number];
  studyMode: boolean;
  compact?: boolean;
}) {
  return (
    <article>
      <header className="mb-8">
        <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-ink-faint mb-3">
          Halaqah {String(lesson.id).padStart(2, "0")}
        </div>
        <h3 className={`font-serif tracking-tight ${compact ? "text-3xl" : "text-5xl md:text-6xl"}`}>
          {lesson.title}
        </h3>
      </header>

      <div className={`prose-paper max-w-2xl text-base md:text-lg leading-relaxed text-ink-muted ${compact ? "" : "mb-12"}`}>
        {renderSummary(lesson.summary, studyMode, lesson.keywords)}
      </div>

      {!compact && (
        <>
          <div className="flex items-baseline justify-between mt-12 mb-6">
            <div className="text-[10px] uppercase tracking-[0.2em] text-ink-faint">
              Adillah · {lesson.dalils.length} cards
            </div>
            <div className="text-[11px] text-ink-faint hidden md:block">
              click to flip · spring physics
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {lesson.dalils.map((d, i) => (
              <Flashcard key={d.id} dalil={d} index={i} />
            ))}
          </div>
        </>
      )}
    </article>
  );
}

function renderSummary(summary: string, studyMode: boolean, keywords: string[]) {
  const parts = summary.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**")) {
      const word = p.slice(2, -2);
      return <strong key={i} className="text-ink font-medium">{word}</strong>;
    }
    if (p.startsWith("*")) {
      const word = p.slice(1, -1);
      const isKeyword = keywords.some((k) => word.toLowerCase().includes(k));
      if (studyMode && isKeyword) {
        return <span key={i} className="blur-keyword italic">{word}</span>;
      }
      return <em key={i} className="italic text-ink">{word}</em>;
    }
    return <span key={i}>{p}</span>;
  });
}
