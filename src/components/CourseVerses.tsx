import { useEffect, useState } from "react";
import { BookOpen, Layers } from "lucide-react";
import type { Lesson } from "@/lib/types";
import { getCourseVerses } from "@/lib/course-verses";

type CourseVersesProps = {
  courseId: string;
  lessons: Lesson[];
  onJumpLesson: (id: number) => void;
  /** Overrides the "§ V — …" eyebrow, e.g. on the hadiths page */
  eyebrow?: string;
};

// "module-3" → "Module", "lecture-3" → "Lecture"
function unitLabel(lessons: Lesson[]) {
  const prefix = lessons[0]?.slug.split("-")[0] ?? "lesson";
  return prefix.charAt(0).toUpperCase() + prefix.slice(1);
}

export function CourseVerses({ courseId, lessons, onJumpLesson, eyebrow }: CourseVersesProps) {
  const verses = getCourseVerses(courseId);
  const [open, setOpen] = useState<boolean[]>(() => verses.map(() => false));

  useEffect(() => {
    setOpen(getCourseVerses(courseId).map(() => false));
  }, [courseId]);

  if (verses.length === 0) return null;

  const allOpen = open.length === verses.length && open.every(Boolean);
  const unit = unitLabel(lessons);
  const titleFor = (id: number) => lessons.find((lesson) => lesson.id === id)?.title;

  const setOne = (index: number, value: boolean) =>
    setOpen((prev) =>
      prev[index] === value ? prev : prev.map((v, i) => (i === index ? value : v)),
    );

  return (
    <section id="quran-verses" className="border-t border-rule">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24">
        <div className="flex items-baseline justify-between mb-12 gap-6">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-ink-faint mb-3">
              {eyebrow ?? "§ V — Qur'an verses in this course"}
            </div>
            <h2 className="font-serif text-4xl md:text-5xl">
              {verses.length} verses, and how they are used.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setOpen(verses.map(() => !allOpen))}
            aria-expanded={allOpen}
            className="flex shrink-0 items-center gap-1.5 text-[11px] text-ink-muted hover:text-ink transition-colors"
          >
            {allOpen ? <Layers className="h-3 w-3" /> : <BookOpen className="h-3 w-3" />}
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>

        <div className="max-w-4xl">
          {verses.map((verse, i) => (
            <details
              key={verse.ref}
              open={open[i] ?? false}
              onToggle={(e) => setOne(i, (e.currentTarget as HTMLDetailsElement).open)}
              className="border-t border-rule py-3 last:border-b"
            >
              <summary className="cursor-pointer flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="font-mono text-sm text-ink tabular-nums w-20 shrink-0">
                  {verse.ref}
                </span>
                <span className="font-serif text-xl text-ink">{verse.surah}</span>
                {verse.alsoAt && verse.alsoAt.length > 0 && (
                  <span className="text-[11px] text-ink-faint">also {verse.alsoAt.join(", ")}</span>
                )}
              </summary>
              <div className="mt-4 ml-0 md:ml-24 max-w-3xl space-y-3 text-sm md:text-base leading-7">
                <figure className="border-l border-rule pl-4">
                  <blockquote className="font-serif text-lg leading-8 text-ink">
                    {verse.translation}
                  </blockquote>
                  <figcaption className="mt-2 text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                    Sahih International · {verse.surah} {verse.ref}
                  </figcaption>
                </figure>
                <p className="text-ink-muted">{verse.usage}</p>
                {verse.note && <p className="text-[12px] text-ink-faint">Note: {verse.note}</p>}
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[11px] text-ink-faint">
                  <span className="uppercase tracking-[0.2em]">Appears in</span>
                  {verse.lessons.map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onJumpLesson(id)}
                      title={titleFor(id)}
                      className="text-ink-muted underline underline-offset-4 hover:text-ink transition-colors"
                    >
                      {unit} {id}
                    </button>
                  ))}
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
