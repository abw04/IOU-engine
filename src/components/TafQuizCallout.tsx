import { Link } from "@tanstack/react-router";
import { ArrowRight, ListChecks } from "lucide-react";

export function TafQuizCallout() {
  return (
    <section className="border-b border-rule">
      <div className="mx-auto max-w-[1400px] px-6 py-8 lg:px-10">
        <div className="grid grid-cols-1 gap-7 rounded-md border border-rule bg-card p-7 md:grid-cols-12 md:items-center md:p-9">
          <div className="md:col-span-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-ink">
              <ListChecks className="h-5 w-5" />
            </div>
          </div>
          <div className="md:col-span-7">
            <div className="mb-2 text-[10px] uppercase tracking-[0.22em] text-ink-faint">
              New / 25 tests
            </div>
            <h2 className="font-serif text-4xl leading-none">Tafseer question bank</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
              Answer and review the TAF question bank. The answer key combines recorded review
              results with answers checked against the study notes and lecture transcripts.
            </p>
          </div>
          <div className="md:col-span-3 md:text-right">
            <Link
              to="/course/taf/quiz"
              className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-ink-muted"
            >
              Open the quiz
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
