import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import type { CourseData } from "@/lib/course-data";

type Props = {
  open: boolean;
  onClose: () => void;
  onJumpLesson: (id: number) => void;
  course: CourseData;
};

export function CommandPalette({ open, onClose, onJumpLesson, course }: Props) {
  const { lessons, glossary } = course;
  const [q, setQ] = useState("");
  useEffect(() => {
    if (!open) setQ("");
  }, [open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const lessonHits = lessons
    .filter((l) => !q || l.title.toLowerCase().includes(q.toLowerCase()))
    .slice(0, 5);
  const glossHits = glossary
    .filter((g) => !q || g.term.toLowerCase().includes(q.toLowerCase()))
    .slice(0, 4);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-ink/15 backdrop-blur-sm grid place-items-start justify-center pt-[12vh] px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -12, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -8, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-paper hairline border border-rule rounded-lg shadow-[0_30px_80px_-20px_rgba(0,0,0,0.15)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 h-12 border-b border-rule">
              <Search className="h-4 w-4 text-ink-faint" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search lectures, terms…"
                className="flex-1 bg-transparent outline-none text-sm placeholder:text-ink-faint"
              />
              <kbd className="font-mono text-[10px] text-ink-faint">esc</kbd>
            </div>
            <div className="max-h-[55vh] overflow-y-auto py-2">
              {lessonHits.length > 0 && (
                <div className="px-2">
                  <div className="px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-ink-faint">
                    Lectures
                  </div>
                  {lessonHits.map((l) => (
                    <button
                      key={l.id}
                      onClick={() => {
                        onJumpLesson(l.id);
                        onClose();
                      }}
                      className="w-full text-left px-3 py-2 rounded-md flex items-center gap-3 hover:bg-secondary transition-colors"
                    >
                      <span className="font-mono text-[10px] text-ink-faint w-6">
                        {String(l.id).padStart(2, "0")}
                      </span>
                      <span className="text-sm">{l.title}</span>
                    </button>
                  ))}
                </div>
              )}
              {glossHits.length > 0 && (
                <div className="px-2 mt-2">
                  <div className="px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-ink-faint">
                    Glossary
                  </div>
                  {glossHits.map((g) => (
                    <div
                      key={g.term}
                      className="px-3 py-2 rounded-md hover:bg-secondary transition-colors"
                    >
                      <div className="font-serif text-base">{g.term}</div>
                      <div className="text-xs text-ink-muted mt-0.5">{g.def}</div>
                    </div>
                  ))}
                </div>
              )}
              {lessonHits.length === 0 && glossHits.length === 0 && (
                <div className="px-5 py-10 text-sm text-ink-faint text-center">No results.</div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
