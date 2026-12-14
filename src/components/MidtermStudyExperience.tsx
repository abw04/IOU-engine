import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { AlertTriangle, ArrowLeft, BookOpen, ChevronDown, Layers } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { StudyHeader } from "@/components/FinalStudyExperience";
import type { AnswerBlock, MidtermStudy } from "@/lib/midterm-study";

// Renders **bold**, *italic* and `code` inside answer text.
function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const pattern = /\*\*(.+?)\*\*(?!\*)|\*(.+?)\*|`(.+?)`/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    if (match[1] !== undefined)
      parts.push(
        <strong key={index} className="font-semibold text-ink">
          <Inline text={match[1]} />
        </strong>,
      );
    else if (match[2] !== undefined)
      parts.push(
        <em key={index}>
          <Inline text={match[2]} />
        </em>,
      );
    else parts.push(<code key={index}>{match[3]}</code>);
    last = index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function Blocks({ blocks }: { blocks: AnswerBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "p")
          return (
            <p key={index} className="text-sm leading-relaxed text-ink-muted">
              <Inline text={block.text} />
            </p>
          );
        if (block.type === "table")
          return (
            <div key={index} className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-[13px] leading-snug">
                <thead>
                  <tr>
                    {block.header.map((cell, i) => (
                      <th
                        key={i}
                        className="border-b border-rule py-2 pr-4 text-[10px] font-medium uppercase tracking-[0.16em] text-ink-faint"
                      >
                        <Inline text={cell} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, r) => (
                    <tr key={r} className="border-b border-rule/60 align-top">
                      {row.map((cell, i) => (
                        <td
                          key={i}
                          className={`py-2 pr-4 ${i === 0 ? "text-ink" : "text-ink-muted"}`}
                        >
                          <Inline text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        const ListTag = block.ordered ? "ol" : "ul";
        return (
          <ListTag
            key={index}
            className={`space-y-2 text-sm leading-relaxed text-ink-muted ${
              block.ordered ? "list-decimal pl-5 marker:text-ink-faint" : ""
            }`}
          >
            {block.items.map((item, i) => (
              <li key={i} className={block.ordered ? "pl-1" : "flex gap-3"}>
                {!block.ordered && (
                  <span className="mt-[0.7em] h-px w-3 shrink-0 bg-ink-faint/60" />
                )}
                <div className="min-w-0 space-y-2">
                  <div>
                    <Inline text={item.text} />
                  </div>
                  {item.children && <Blocks blocks={item.children} />}
                </div>
              </li>
            ))}
          </ListTag>
        );
      })}
    </>
  );
}

export function MidtermStudyExperience({ study }: { study: MidtermStudy }) {
  const { questions } = study;
  const [open, setOpen] = useState<boolean[]>(() => questions.map(() => false));
  useEffect(() => setOpen(questions.map(() => false)), [questions]);

  const allOpen = open.length === questions.length && open.every(Boolean);
  const flagged = questions.filter((q) => q.flag).length;
  const setOne = (index: number, value: boolean) =>
    setOpen((prev) =>
      prev[index] === value ? prev : prev.map((v, i) => (i === index ? value : v)),
    );

  // Group consecutive questions by section, keeping the PDF's order.
  const sections: { title?: string; items: { index: number }[] }[] = [];
  questions.forEach((q, index) => {
    const lastSection = sections[sections.length - 1];
    if (lastSection && lastSection.title === q.section) lastSection.items.push({ index });
    else sections.push({ title: q.section, items: [{ index }] });
  });

  return (
    <div className="min-h-screen bg-paper text-ink">
      <StudyHeader
        config={{
          courseId: study.courseId,
          courseName: study.courseName,
          studyTitle: "Midterm Study",
        }}
        onShowOverview={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      />
      <main className="mx-auto max-w-[1440px] px-5 pb-28 pt-14 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
          className="mb-14 grid grid-cols-1 gap-8 border-b border-rule pb-12 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-8">
            <Link
              to="/course/$courseId"
              params={{ courseId: study.courseId }}
              className="mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {study.courseName}
            </Link>
            <div className="mb-3 text-[11px] uppercase tracking-[0.22em] text-ink-faint">
              Official midterm study questions
            </div>
            <h1 className="font-serif text-5xl leading-none md:text-7xl">{study.title}</h1>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink-muted">
              {study.sourceNote}
            </p>
          </div>
          <div className="flex flex-col gap-4 md:col-span-4 md:items-end">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">
              {questions.length} questions · {sections.length} sections · {flagged} flagged
            </div>
            <button
              type="button"
              onClick={() => setOpen(questions.map(() => !allOpen))}
              aria-expanded={allOpen}
              className="flex w-fit items-center gap-1.5 text-[11px] text-ink-muted transition-colors hover:text-ink"
            >
              {allOpen ? <Layers className="h-3 w-3" /> : <BookOpen className="h-3 w-3" />}
              {allOpen ? "Collapse all" : "Expand all"}
            </button>
          </div>
        </motion.div>

        <div className="space-y-16">
          {sections.map((section, s) => (
            <section key={s} className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-3">
                <div className="md:sticky md:top-24">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
                    Q{questions[section.items[0].index].id}–
                    {questions[section.items[section.items.length - 1].index].id}
                  </div>
                  {section.title && (
                    <h2 className="mt-2 font-serif text-2xl leading-tight">{section.title}</h2>
                  )}
                </div>
              </div>
              <div className="md:col-span-9 border-t border-rule">
                {section.items.map(({ index }) => {
                  const q = questions[index];
                  return (
                    <details
                      key={q.id}
                      id={`q${q.id}`}
                      open={open[index] ?? false}
                      onToggle={(e) => setOne(index, e.currentTarget.open)}
                      className="group border-b border-rule"
                    >
                      <summary className="flex cursor-pointer list-none items-start gap-4 py-5 outline-none [&::-webkit-details-marker]:hidden">
                        <span className="mt-1 w-8 shrink-0 font-mono text-[11px] text-ink-faint">
                          {String(q.id).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-serif text-xl leading-snug">{q.prompt}</span>
                          {q.flag && (
                            <span className="mt-2 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-ink-faint">
                              <AlertTriangle className="h-3 w-3" />
                              Check before memorising
                            </span>
                          )}
                        </span>
                        <ChevronDown className="mt-1.5 h-4 w-4 shrink-0 text-ink-faint transition-transform duration-300 group-open:rotate-180" />
                      </summary>
                      <div className="space-y-4 pb-8 pl-12 pr-2">
                        {q.flag && (
                          <p className="border-l border-ink-faint/50 pl-4 text-xs leading-relaxed text-ink-muted">
                            <span className="font-medium text-ink">Note: </span>
                            <Inline text={q.flag} />
                          </p>
                        )}
                        <div className="text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                          Model answer
                          {q.source && (
                            <span className="normal-case tracking-normal">
                              {" "}
                              · <Inline text={q.source} />
                            </span>
                          )}
                        </div>
                        <Blocks blocks={q.answer} />
                        {q.lessons.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2 pt-2 text-[11px]">
                            <span className="uppercase tracking-[0.18em] text-ink-faint">
                              From:
                            </span>
                            {q.lessons.map((lesson, i) => (
                              <Link
                                key={lesson}
                                to="/course/$courseId"
                                params={{ courseId: study.courseId }}
                                search={{ lesson }}
                                className="rounded-full border border-rule px-2.5 py-1 text-ink-muted transition-colors hover:border-ink hover:text-ink"
                                title={i === 0 ? "Main source" : "Also covered here"}
                              >
                                {study.unit} {lesson}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </details>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
