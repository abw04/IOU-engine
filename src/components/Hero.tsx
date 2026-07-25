import { motion } from "framer-motion";
import type { CourseMetadata } from "@/lib/course-data";

type Props = {
  progress: number;
  metadata: CourseMetadata;
  courseNumber: number;
};

const fade = {
  hidden: { y: 20, opacity: 0 },
  show: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, delay: 0.1 + i * 0.08, ease: [0.2, 0.8, 0.2, 1] as const },
  }),
};

export function Hero({ progress, metadata, courseNumber }: Props) {
  return (
    <section className="mx-auto max-w-[1400px] px-6 lg:px-10 pt-20 pb-28">
      <motion.div
        initial="hidden"
        animate="show"
        custom={0}
        variants={fade}
        className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-ink-faint mb-8"
      >
        <span className="h-px w-10 bg-ink-faint" />
        Course {String(courseNumber).padStart(2, "0")} · {metadata.subtitle}
      </motion.div>

      <motion.h1
        initial="hidden"
        animate="show"
        custom={1}
        variants={fade}
        className="font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.95] tracking-tight max-w-5xl"
      >
        {metadata.title.split(" ").map((w, i) => (
          <motion.span
            key={i}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 + i * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
            className="inline-block mr-[0.25em] overflow-hidden"
          >
            {w}
          </motion.span>
        ))}
      </motion.h1>

      <motion.div
        initial="hidden"
        animate="show"
        custom={4}
        variants={fade}
        className="mt-16 grid grid-cols-12 gap-8 items-start"
      >
        <div className="col-span-12 md:col-span-5 space-y-4">
          <div className="flex items-baseline justify-between text-xs text-ink-muted">
            <span className="uppercase tracking-[0.2em]">Progress</span>
            <span className="font-mono">{Math.round(progress * 100)}%</span>
          </div>
          <div className="relative h-px bg-rule overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-ink"
              initial={{ width: 0 }}
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1], delay: 0.5 }}
            />
          </div>
          <div className="flex justify-between text-[10px] font-mono text-ink-faint pt-1">
            <span>01</span>
            <span>{String(Math.ceil(metadata.totalLessons / 2)).padStart(2, "0")}</span>
            <span>{String(metadata.totalLessons).padStart(2, "0")}</span>
          </div>
        </div>

        <div className="col-span-12 md:col-span-7 md:col-start-7">
          <p className="text-base md:text-lg leading-relaxed text-ink-muted max-w-2xl">
            {renderInline(metadata.description)}
          </p>
        </div>
      </motion.div>
    </section>
  );
}

function renderInline(text: string) {
  const lines = text.split("\n");
  return lines.map((ln, i) => {
    if (ln.trim().startsWith("- ")) {
      return (
        <span key={i} className="block pl-5 relative mt-1">
          <span className="absolute left-0 top-[0.7em] h-px w-3 bg-ink-faint" />
          {parseBold(ln.replace(/^- /, ""))}
        </span>
      );
    }
    return (
      <span key={i} className="block mt-3 first:mt-0">
        {parseBold(ln)}
      </span>
    );
  });
}

function parseBold(s: string) {
  const parts = s.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**"))
      return (
        <strong key={i} className="text-ink font-medium">
          {p.slice(2, -2)}
        </strong>
      );
    if (p.startsWith("*"))
      return (
        <em key={i} className="italic text-ink">
          {p.slice(1, -1)}
        </em>
      );
    return <span key={i}>{p}</span>;
  });
}
