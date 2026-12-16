import { Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { AlertTriangle, ArrowLeft, ArrowRight, BookOpen, ChevronDown, Layers } from "lucide-react";
import { useState } from "react";
import { CourseVerses } from "@/components/CourseVerses";
import { StudyHeader } from "@/components/FinalStudyExperience";
import type { CourseHadith } from "@/lib/course-hadiths/had102";
import { getCourseVerses } from "@/lib/course-verses";
import type { Lesson } from "@/lib/types";

type CourseHadithsProps = {
  courseId: "had102";
  courseName: string;
  title: string;
  lessons: Lesson[];
  hadiths: CourseHadith[];
};

export function CourseHadithsExperience({
  courseId,
  courseName,
  title,
  lessons,
  hadiths,
}: CourseHadithsProps) {
  const navigate = useNavigate();
  const [open, setOpen] = useState<boolean[]>(() => hadiths.map(() => false));
  const allOpen = open.every(Boolean);
  const verseCount = getCourseVerses(courseId).length;
  const setOne = (index: number, value: boolean) =>
    setOpen((prev) =>
      prev[index] === value ? prev : prev.map((v, i) => (i === index ? value : v)),
    );

  const goToLesson = (lesson: number) =>
    navigate({ to: "/course/$courseId", params: { courseId }, search: { lesson } });

  const modules = lessons
    .map((lesson) => ({
      lesson,
      items: hadiths.map((h, index) => ({ h, index })).filter(({ h }) => h.module === lesson.id),
    }))
    .filter((m) => m.items.length > 0);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="min-h-screen bg-paper text-ink">
      <StudyHeader
        config={{ courseId, courseName, studyTitle: "Hadiths and Verses" }}
        onShowOverview={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      />
      <main>
        <div className="mx-auto max-w-[1440px] px-5 pt-14 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
            className="grid grid-cols-1 gap-8 border-b border-rule pb-12 md:grid-cols-12 md:items-end"
          >
            <div className="md:col-span-8">
              <Link
                to="/course/$courseId"
                params={{ courseId }}
                className="mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-ink"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {courseName}
              </Link>
              <div className="mb-3 text-[11px] uppercase tracking-[0.22em] text-ink-faint">
                Module by module
              </div>
              <h1 className="font-serif text-5xl leading-none md:text-7xl">{title}</h1>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink-muted">
                The hadiths each module studies, with the narrator and collection the course gives,
                the context the lecture adds and the lessons it draws. Below them are the Qur'an
                verses the course cites, with the Sahih International translation.
              </p>
            </div>
            <nav className="flex flex-col gap-2 text-[11px] uppercase tracking-[0.18em] md:col-span-4 md:items-end">
              <button
                type="button"
                onClick={() => scrollTo("hadiths")}
                className="flex items-center gap-2 text-ink-muted transition-colors hover:text-ink"
              >
                § I — {hadiths.length} hadiths <ArrowRight className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo("quran-verses")}
                className="flex items-center gap-2 text-ink-muted transition-colors hover:text-ink"
              >
                § II — {verseCount} Qur'an verses <ArrowRight className="h-3 w-3" />
              </button>
            </nav>
          </motion.div>
        </div>

        <section id="hadiths" className="scroll-mt-16">
          <div className="mx-auto max-w-[1440px] px-5 py-20 lg:px-10">
            <div className="mb-12 flex items-baseline justify-between gap-6">
              <div>
                <div className="mb-3 text-[11px] uppercase tracking-[0.22em] text-ink-faint">
                  § I — Hadiths studied in each module
                </div>
                <h2 className="font-serif text-4xl md:text-5xl">
                  {hadiths.length} hadiths across {modules.length} modules.
                </h2>
                <p className="mt-3 text-xs text-ink-faint">
                  ★ marks a "best" hadith a module is built on; the rest are narrations the lecture
                  studies alongside it.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(hadiths.map(() => !allOpen))}
                aria-expanded={allOpen}
                className="flex shrink-0 items-center gap-1.5 text-[11px] text-ink-muted transition-colors hover:text-ink"
              >
                {allOpen ? <Layers className="h-3 w-3" /> : <BookOpen className="h-3 w-3" />}
                {allOpen ? "Collapse all" : "Expand all"}
              </button>
            </div>

            <div className="space-y-16">
              {modules.map(({ lesson, items }) => (
                <section key={lesson.id} className="grid grid-cols-1 gap-6 md:grid-cols-12">
                  <div className="md:col-span-3">
                    <div className="md:sticky md:top-24">
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
                        Module {lesson.id} · {items.length}{" "}
                        {items.length === 1 ? "hadith" : "hadiths"}
                      </div>
                      <h3 className="mt-2 font-serif text-2xl leading-tight">{lesson.title}</h3>
                      <button
                        type="button"
                        onClick={() => goToLesson(lesson.id)}
                        className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-ink-muted underline underline-offset-4 transition-colors hover:text-ink"
                      >
                        Go to lesson <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                  <div className="border-t border-rule md:col-span-9">
                    {items.map(({ h, index }) => (
                      <details
                        key={index}
                        open={open[index] ?? false}
                        onToggle={(e) => setOne(index, e.currentTarget.open)}
                        className="group border-b border-rule"
                      >
                        <summary className="flex cursor-pointer list-none items-start gap-4 py-5 outline-none [&::-webkit-details-marker]:hidden">
                          <span className="mt-1 w-12 shrink-0 font-mono text-[11px] text-ink-faint">
                            {h.main ? "★ " : ""}
                            {h.bookNo ? `#${h.bookNo}` : ""}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-serif text-xl leading-snug">{h.text}</span>
                            {(h.narrator || h.source || h.grade) && (
                              <span className="mt-2 block text-xs text-ink-muted">
                                {[h.narrator, h.source].filter(Boolean).join(" · ")}
                                {h.grade && (
                                  <span className="text-ink-faint">
                                    {h.narrator || h.source ? " · " : ""}
                                    {h.grade}
                                  </span>
                                )}
                              </span>
                            )}
                            {h.flag && (
                              <span className="mt-2 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-ink-faint">
                                <AlertTriangle className="h-3 w-3" />
                                Check before memorising
                              </span>
                            )}
                          </span>
                          <ChevronDown className="mt-1.5 h-4 w-4 shrink-0 text-ink-faint transition-transform duration-300 group-open:rotate-180" />
                        </summary>
                        <div className="max-w-3xl space-y-4 pb-8 pl-16 pr-2 text-sm leading-relaxed">
                          <div>
                            <div className="mb-1 text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                              Context
                            </div>
                            <p className="text-ink-muted">{h.info}</p>
                          </div>
                          <div>
                            <div className="mb-1 text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                              How the module studies it
                            </div>
                            <p className="text-ink-muted">{h.studied}</p>
                          </div>
                          {h.flag && (
                            <p className="border-l border-ink-faint/50 pl-4 text-xs text-ink-muted">
                              <span className="font-medium text-ink">Note: </span>
                              {h.flag}
                            </p>
                          )}
                          <button
                            type="button"
                            onClick={() => goToLesson(h.module)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-rule px-2.5 py-1 text-[11px] text-ink-muted transition-colors hover:border-ink hover:text-ink"
                          >
                            Go to Module {h.module} <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>
                      </details>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </section>

        <CourseVerses
          courseId={courseId}
          lessons={lessons}
          onJumpLesson={goToLesson}
          eyebrow="§ II — Qur'an verses in this course"
        />
      </main>
    </div>
  );
}
