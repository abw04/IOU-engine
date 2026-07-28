import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { finalStudyQuestionCount, finalStudyTopics } from "@/lib/final-study";
import { hadeethFinalStudyQuestionCount, hadeethFinalStudyTopics } from "@/lib/hadeeth-final-study";
import { seerahFinalStudyQuestionCount, seerahFinalStudyTopics } from "@/lib/seerah-final-study";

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
    <section className="border-y border-rule">
      <div className="mx-auto max-w-[1400px] px-6 py-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <Link
            to={route}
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
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-paper/65">
                Learn the final material as {topics.length} connected topics, with layered
                explanations and a teach-it-back check.
              </p>
            </div>
            <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/45">
                {topics.length} topics · {questionCount} questions
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
