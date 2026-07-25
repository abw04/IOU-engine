import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { courseIndex } from "@/lib/course-data";

type Silsilah = {
  id: string;
  title: string;
  available: boolean;
};

const silsilahs: Silsilah[] = courseIndex.map((course) => ({
  id: course.id,
  title: course.title,
  available: true,
}));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IOU Revision Engine — The Index" },
      { name: "description", content: "A calm local revision companion for IOU courses." },
      { property: "og:title", content: "IOU Revision Engine — The Index" },
      { property: "og:description", content: "A local revision library for IOU courses." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=Amiri:wght@400;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  component: IndexFoyer,
});

function IndexFoyer() {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState<string | null>(null);
  const [leaving, setLeaving] = useState<string | null>(null);

  const handleSelect = (s: Silsilah) => {
    if (!s.available || leaving) return;
    setLeaving(s.id);
    // Let the exit animation breathe, then navigate.
    setTimeout(() => {
      navigate({ to: "/course/$courseId", params: { courseId: s.id } });
    }, 850);
  };

  return (
    <div className="bg-paper text-ink min-h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        {!leaving && (
          <motion.main
            key="foyer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.94, filter: "blur(6px)" }}
            transition={{ duration: 0.85, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative min-h-screen flex flex-col"
          >
            {/* top mark */}
            <motion.header
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
              className="px-8 lg:px-14 pt-10 flex items-center justify-between"
            >
              <div className="flex items-center text-sm">
                <div className="relative flex items-center justify-center">
                  <img
                    src="/logo.png"
                    alt="HSI Learning Engine"
                    className="h-8 w-auto object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      e.currentTarget.nextElementSibling?.classList.remove("hidden");
                    }}
                  />
                  <div className="hidden h-7 w-7 text-ink relative flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="absolute"
                    >
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                    </svg>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="absolute mt-1"
                    >
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="text-[11px] uppercase tracking-[0.24em] text-ink-faint font-mono">
                The Index · MMXXVI
              </div>
            </motion.header>

            {/* eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
              className="mt-24 lg:mt-28 flex items-center justify-center gap-3 text-[11px] uppercase tracking-[0.32em] text-ink-faint"
            >
              <span className="h-px w-10 bg-ink-faint" />
              A Library of Silsilahs
              <span className="h-px w-10 bg-ink-faint" />
            </motion.div>

            {/* the index list */}
            <section
              onMouseLeave={() => setHovered(null)}
              className="flex-1 flex items-start justify-center pt-10 pb-24 px-6"
            >
              <ol className="w-full max-w-5xl">
                {silsilahs.map((s, i) => {
                  const dimmed = hovered !== null && hovered !== s.id;
                  return (
                    <motion.li
                      key={s.id}
                      initial={{ y: 32, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        delay: 0.35 + i * 0.07,
                        duration: 0.9,
                        ease: [0.2, 0.8, 0.2, 1],
                      }}
                      className="border-b border-rule last:border-b-0"
                    >
                      <button
                        onMouseEnter={() => setHovered(s.id)}
                        onFocus={() => setHovered(s.id)}
                        onBlur={() => setHovered(null)}
                        onClick={() => handleSelect(s)}
                        disabled={!s.available}
                        className="group w-full text-center py-7 lg:py-9 outline-none disabled:cursor-not-allowed"
                      >
                        <motion.span
                          animate={{
                            opacity: dimmed ? 0.18 : 1,
                            filter: dimmed ? "blur(1.5px)" : "blur(0px)",
                          }}
                          transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                          className="font-serif italic text-[clamp(2.4rem,7vw,6rem)] leading-[0.95] tracking-tight inline-flex items-baseline gap-6"
                        >
                          <span className="font-mono not-italic text-[11px] tracking-[0.24em] text-ink-faint translate-y-[-1.2em] inline-block">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="relative">
                            {s.title}
                            {!s.available && (
                              <span className="ml-3 align-middle font-sans not-italic text-[10px] uppercase tracking-[0.28em] text-ink-faint">
                                · forthcoming
                              </span>
                            )}
                          </span>
                        </motion.span>
                      </button>
                    </motion.li>
                  );
                })}
              </ol>
            </section>

            {/* footer mark */}
            <motion.footer
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="px-8 lg:px-14 pb-8 flex items-center justify-between text-[11px] uppercase tracking-[0.24em] text-ink-faint font-mono"
            >
              <span>Hover to focus · Click to enter</span>
              <span>Vol. I</span>
            </motion.footer>
          </motion.main>
        )}
      </AnimatePresence>

      {/* Reveal of the chosen title as the page settles into the course */}
      <AnimatePresence>
        {leaving && (
          <motion.div
            key="reveal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed inset-0 grid place-items-center bg-paper z-50 pointer-events-none"
          >
            <motion.span
              initial={{ y: 20, opacity: 0, filter: "blur(8px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
              className="font-serif italic text-[clamp(2rem,5vw,4rem)] text-ink"
            >
              {silsilahs.find((s) => s.id === leaving)?.title}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
