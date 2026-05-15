import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { lessons } from "@/lib/course-data";
import { courseMetadata } from "@/lib/courses/tauhid";

const arcs = courseMetadata.arcs;

// Map arc ranges to lesson IDs
function parseRange(range: string): [number, number] {
  const [a, b] = range.replace(/–/g, "-").split("-").map(Number);
  return [a, b];
}

// Arc color accents (muted, elegant)
const arcAccents = [
  { bg: "oklch(0.94 0.02 80)", border: "oklch(0.82 0.04 80)", dot: "oklch(0.55 0.08 80)" },
  { bg: "oklch(0.94 0.02 25)", border: "oklch(0.82 0.04 25)", dot: "oklch(0.55 0.12 25)" },
  { bg: "oklch(0.94 0.02 160)", border: "oklch(0.82 0.04 160)", dot: "oklch(0.55 0.1 160)" },
];

type CourseOverviewProps = {
  completed?: Set<number>;
  onJumpLesson?: (id: number) => void;
};

export function MindMap({ completed = new Set(), onJumpLesson }: CourseOverviewProps) {
  const [expandedArc, setExpandedArc] = useState<number | null>(null);

  return (
    <section className="border-t border-rule">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24">
        {/* Header */}
        <div className="flex items-baseline justify-between mb-14">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-ink-faint mb-3">
              § II — Ikhtisar Silsilah
            </div>
            <h2 className="font-serif text-4xl md:text-5xl">Tiga fase perjalanan.</h2>
          </div>
          <div className="hidden md:block text-xs text-ink-muted max-w-xs text-right">
            Dua puluh lima halaqah dalam tiga fase. Klik fase untuk melihat ringkasan setiap halaqah.
          </div>
        </div>

        {/* ── Course Synopsis ── */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {/* Thesis */}
          <div className="max-w-3xl mb-12">
            <p className="text-lg md:text-xl leading-relaxed text-ink-muted">
              Silsilah ini membawa seorang Muslim melalui satu perjalanan utuh:{" "}
              <em className="text-ink font-serif">memahami mengapa Tauhid adalah tujuan penciptaan</em>,{" "}
              mengenali jenis-jenis kesyirikan yang sering tidak disadari,{" "}
              lalu menyempurnakan ibadah hati agar Tauhid benar-benar hidup dalam keseharian.
            </p>
          </div>

          {/* Journey Flow — horizontal phases */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-[28px] left-[16.67%] right-[16.67%] h-px bg-rule z-0" />

            {[
              {
                phase: "01",
                title: "Mengapa & Apa",
                range: "Halaqah 01–08",
                summary:
                  "Menanamkan urgensi Tauhid: ia adalah tujuan penciptaan, syarat masuk Surga, dan pelindung dari kekalnya adzab. Kemudian mendefinisikan makna Tauhid dan bahaya-bahaya yang paling dekat (jimat, tabarruk).",
                keywords: ["Tujuan Penciptaan", "Syarat Surga", "Bahaya Syirik", "Taubat", "Makna Tauhid"],
              },
              {
                phase: "02",
                title: "Mengenali Jerat",
                range: "Halaqah 09–17",
                summary:
                  "Membedah satu per satu pintu kesyirikan yang tersebar di masyarakat: menyembelih untuk selain Allāh, nadzar, ruqyah syirik, berdoa ke kuburan, sihir, perdukunan, dan merasa sial — agar bisa menjauhinya dengan ilmu.",
                keywords: ["Sembelihan", "Nadzar", "Ruqyah", "Sihir", "Perdukunan", "Tathayyur"],
              },
              {
                phase: "03",
                title: "Menyempurnakan Hati",
                range: "Halaqah 18–25",
                summary:
                  "Beralih ke ibadah batin: memurnikan cinta, takut, dan harap hanya kepada Allāh. Meluruskan ketaatan kepada ulama, menyandarkan nikmat kepada Pemberinya, dan menutup dengan ridha terhadap hukum Allāh.",
                keywords: ["Cinta", "Takut", "Riya'", "Tawakkal", "Ridha"],
              },
            ].map((p, i) => (
              <motion.div
                key={p.phase}
                className="relative z-10 px-4 md:px-6 mb-8 md:mb-0"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.12 }}
              >
                {/* Phase dot */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-[14px] h-[14px] rounded-full border-2 flex-shrink-0"
                    style={{
                      borderColor: arcAccents[i].dot,
                      backgroundColor: arcAccents[i].bg,
                    }}
                  />
                  <span className="font-mono text-[10px] tracking-[0.2em] text-ink-faint uppercase">
                    Fase {p.phase} · {p.range}
                  </span>
                </div>

                {/* Phase content */}
                <h3 className="font-serif text-xl md:text-2xl mb-3">{p.title}</h3>
                <p className="text-[13px] leading-relaxed text-ink-muted mb-4">
                  {p.summary}
                </p>

                {/* Keyword pills */}
                <div className="flex flex-wrap gap-1.5">
                  {p.keywords.map((k) => (
                    <span
                      key={k}
                      className="inline-block text-[10px] font-mono px-2 py-0.5 rounded-full border border-rule text-ink-faint"
                    >
                      {k}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Benang Merah — the red thread */}
          <motion.div
            className="mt-12 px-5 py-5 rounded-lg border border-rule bg-card relative overflow-hidden"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            {/* Decorative left accent */}
            <div
              className="absolute left-0 top-0 bottom-0 w-[3px]"
              style={{ backgroundColor: arcAccents[0].dot }}
            />
            <div className="pl-4">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-ink-faint mb-2">
                Benang Merah
              </div>
              <p className="text-sm md:text-base leading-relaxed text-ink-muted max-w-4xl">
                Tauhid bukan sekadar teori — ia dimulai dari{" "}
                <strong className="text-ink font-medium">keyakinan</strong> (bahwa hanya Allāh yang berhak disembah),
                diuji dengan <strong className="text-ink font-medium">pengetahuan</strong> (mengenali bentuk-bentuk syirik
                yang tersembunyi di sekitar kita), dan disempurnakan melalui{" "}
                <strong className="text-ink font-medium">amalan hati</strong> (cinta, takut, harap, dan tawakkal yang
                murni hanya kepada Allāh ﷻ). Ketiga fase ini membentuk satu bangunan Tauhid yang utuh.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* ── Three Arc Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {arcs.map((arc, i) => {
            const [start, end] = parseRange(arc.range);
            const arcLessons = lessons.filter(l => l.id >= start && l.id <= end);
            const completedCount = arcLessons.filter(l => completed.has(l.id)).length;
            const isExpanded = expandedArc === i;
            const accent = arcAccents[i];

            return (
              <motion.div
                key={arc.label}
                layout
                className={`rounded-lg border overflow-hidden transition-colors duration-300 ${
                  isExpanded
                    ? "md:col-span-3"
                    : ""
                }`}
                style={{
                  borderColor: isExpanded ? accent.border : "var(--rule)",
                  backgroundColor: isExpanded ? accent.bg : "var(--card)",
                }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.2, 0.8, 0.2, 1] }}
              >
                {/* Arc Header — always visible */}
                <button
                  onClick={() => setExpandedArc(isExpanded ? null : i)}
                  className="w-full text-left px-6 py-5 group cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className="inline-block w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: accent.dot }}
                        />
                        <span className="font-mono text-[10px] tracking-[0.15em] text-ink-faint uppercase">
                          Halaqah {arc.range}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl md:text-3xl leading-tight mb-2">
                        {arc.label}
                      </h3>
                      <p className="text-sm text-ink-muted leading-relaxed max-w-md">
                        {arc.description}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2 ml-4 flex-shrink-0">
                      {/* Progress ring */}
                      <svg width="40" height="40" viewBox="0 0 40 40" className="mt-1">
                        <circle
                          cx="20" cy="20" r="16"
                          fill="none"
                          stroke="var(--rule)"
                          strokeWidth="2"
                        />
                        <motion.circle
                          cx="20" cy="20" r="16"
                          fill="none"
                          stroke={accent.dot}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeDasharray={`${2 * Math.PI * 16}`}
                          initial={{ strokeDashoffset: 2 * Math.PI * 16 }}
                          whileInView={{
                            strokeDashoffset:
                              2 * Math.PI * 16 * (1 - completedCount / arcLessons.length),
                          }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.3 + i * 0.15, ease: [0.2, 0.8, 0.2, 1] }}
                          transform="rotate(-90 20 20)"
                        />
                        <text
                          x="20" y="20"
                          textAnchor="middle"
                          dominantBaseline="central"
                          className="fill-ink font-mono"
                          style={{ fontSize: 10 }}
                        >
                          {completedCount}/{arcLessons.length}
                        </text>
                      </svg>

                      {/* Expand indicator */}
                      <motion.span
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-ink-faint text-lg leading-none"
                      >
                        ↓
                      </motion.span>
                    </div>
                  </div>
                </button>

                {/* Expanded Lessons List */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2">
                        <div className="h-px w-full mb-5" style={{ backgroundColor: accent.border }} />
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                          {arcLessons.map((lesson, j) => {
                            const isDone = completed.has(lesson.id);
                            return (
                              <motion.button
                                key={lesson.id}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.35, delay: j * 0.04 }}
                                onClick={() => onJumpLesson?.(lesson.id)}
                                className={`text-left p-4 rounded-md border transition-all duration-200 group cursor-pointer ${
                                  isDone
                                    ? "bg-paper/60 border-rule/60"
                                    : "bg-paper border-rule hover:border-ink-faint"
                                }`}
                                style={{
                                  backgroundColor: isDone ? "var(--paper)" : "var(--paper)",
                                }}
                              >
                                {/* Lesson number + status */}
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="font-mono text-[10px] tracking-wider text-ink-faint">
                                    {String(lesson.id).padStart(2, "0")}
                                  </span>
                                  {isDone && (
                                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-success/15 text-success font-mono">
                                      ✓
                                    </span>
                                  )}
                                </div>

                                {/* Title */}
                                <h4 className="font-serif text-base leading-snug mb-2 group-hover:text-ink transition-colors">
                                  {lesson.title}
                                </h4>

                                {/* Key Takeaway */}
                                <p className="text-[11px] leading-relaxed text-ink-muted line-clamp-2">
                                  {lesson.keyTakeaway}
                                </p>

                                {/* Stats row */}
                                <div className="flex items-center gap-3 mt-3 text-[10px] font-mono text-ink-faint">
                                  <span>{lesson.dalils.length} dalil</span>
                                  <span className="h-0.5 w-0.5 rounded-full bg-ink-faint" />
                                  <span>{lesson.quiz.length} soal</span>
                                </div>
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Summary stats bar */}
        <motion.div
          className="mt-8 flex items-center justify-between px-5 py-4 rounded-lg border border-rule bg-card"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-6 text-[11px] font-mono text-ink-muted">
            <span>
              <strong className="text-ink font-medium">{lessons.length}</strong> halaqah
            </span>
            <span className="h-3 w-px bg-rule" />
            <span>
              <strong className="text-ink font-medium">
                {lessons.reduce((s, l) => s + l.dalils.length, 0)}
              </strong>{" "}
              dalil
            </span>
            <span className="h-3 w-px bg-rule" />
            <span>
              <strong className="text-ink font-medium">
                {lessons.reduce((s, l) => s + l.quiz.length, 0)}
              </strong>{" "}
              soal latihan
            </span>
          </div>
          <div className="text-[11px] text-ink-faint hidden sm:block">
            Klik halaqah untuk langsung belajar →
          </div>
        </motion.div>
      </div>
    </section>
  );
}
