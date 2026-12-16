import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { finalStudyQuestionCount, finalStudyTopics } from "@/lib/final-study";
import { hadeethFinalStudyQuestionCount, hadeethFinalStudyTopics } from "@/lib/hadeeth-final-study";
import { seerahFinalStudyQuestionCount, seerahFinalStudyTopics } from "@/lib/seerah-final-study";
import { had102Hadiths } from "@/lib/course-hadiths/had102";
import { getCourseVerses } from "@/lib/course-verses";
import { midtermStudies, type MidtermStudyCourseId } from "@/lib/midterm-study";

export function FinalStudyCallout({ courseId }: { courseId: "taf" | "had" | "ser" }) {
  const isTafseer = courseId === "taf";
  const isHadeeth = courseId === "had";
  const route = isTafseer
    ? "/course/taf/final-study"
    : isHadeeth
      ? "/course/had/final-study"
      : "/course/ser/final-study";
  const title = isTafseer
    ? "Tafseer Final Study"
    : isHadeeth
      ? "Hadeeth Final Study"
      : "Seerah Final Study";
  const topics = isTafseer
    ? finalStudyTopics
    : isHadeeth
      ? hadeethFinalStudyTopics
      : seerahFinalStudyTopics;
  const questionCount = isTafseer
    ? finalStudyQuestionCount
    : isHadeeth
      ? hadeethFinalStudyQuestionCount
      : seerahFinalStudyQuestionCount;

  return (
    <StudyFolioCallout
      to={route}
      title={title}
      description={`Learn the final material as ${topics.length} connected topics, with layered explanations and a teach-it-back check.`}
      meta={`${topics.length} topics · ${questionCount} questions`}
    />
  );
}

export function MidtermStudyCallout({ courseId }: { courseId: MidtermStudyCourseId }) {
  const study = midtermStudies[courseId];
  const sections = new Set(study.questions.map((q) => q.section)).size;
  return (
    <StudyFolioCallout
      to={courseId === "had102" ? "/course/had102/midterm-study" : "/course/aqd202/midterm-study"}
      title={study.title}
      description={`All ${study.questions.length} official midterm study questions, with a model answer for each and links to the ${study.unit.toLowerCase()} it comes from.`}
      meta={`${sections} sections · ${study.questions.length} questions`}
    />
  );
}

export function Had102HadithsCallout() {
  const modules = new Set(had102Hadiths.map((h) => h.module)).size;
  return (
    <StudyFolioCallout
      to="/course/had102/hadiths"
      title="Hadeeth 102 — Hadiths and Verses"
      description="The hadiths studied in each module, with their narrators, context and how the lecture uses them, plus the Qur'an verses with the Sahih International translation."
      meta={`${modules} modules · ${had102Hadiths.length} hadiths · ${getCourseVerses("had102").length} verses`}
    />
  );
}

function StudyFolioCallout({
  to,
  title,
  description,
  meta,
}: {
  to:
    | "/course/taf/final-study"
    | "/course/had/final-study"
    | "/course/ser/final-study"
    | "/course/had102/midterm-study"
    | "/course/aqd202/midterm-study"
    | "/course/had102/hadiths";
  title: string;
  description: string;
  meta: string;
}) {
  return (
    <section className="border-y border-rule">
      <div className="mx-auto max-w-[1400px] px-6 py-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <Link
            to={to}
            search={{}}
            className="group grid grid-cols-1 gap-8 rounded-md border border-ink bg-ink p-7 text-paper transition-transform hover:-translate-y-0.5 md:grid-cols-12 md:items-center md:p-9"
          >
            <div className="md:col-span-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-paper/20">
                <BookOpen className="h-5 w-5 text-paper/75" />
              </div>
            </div>
            <div className="md:col-span-7">
              <div className="mb-2 text-[10px] uppercase tracking-[0.22em] text-paper/50">
                A separate study folio
              </div>
              <h2 className="font-serif text-4xl leading-none">{title}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-paper/65">{description}</p>
            </div>
            <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/45">
                {meta}
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
