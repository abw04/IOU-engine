import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MindMap } from "@/components/MindMap";
import { Workspace } from "@/components/Workspace";
import { TestingGround } from "@/components/TestingGround";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";

export const Route = createFileRoute("/course/$courseId")({
  head: () => ({
    meta: [
      { title: "HSI Revision Engine — Foundations of Tawḥīd" },
      { name: "description", content: "A calm, offline-first study companion. 25 halaqāt, flashcards, and active recall — typeset like a digital manuscript." },
      { property: "og:title", content: "HSI Revision Engine" },
      { property: "og:description", content: "Offline-first study companion for the Foundations of Tawḥīd." },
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
  component: CoursePage,
});

function CoursePage() {
  const [studyMode, setStudyMode] = useState(false);
  const [active, setActive] = useState(1);
  const [completed, setCompleted] = useState<Set<number>>(new Set([1, 2, 3, 4, 5, 6, 7]));
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleComplete = (id: number) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const jumpToLesson = (id: number) => {
    setActive(id);
    setTimeout(() => {
      document.getElementById("workspace")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.02 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
      className="bg-paper text-ink min-h-screen"
    >
      <SmoothScroll />
      <Header
        studyMode={studyMode}
        onToggleStudyMode={() => setStudyMode((s) => !s)}
        onOpenSearch={() => setPaletteOpen(true)}
      />
      <main>
        <Hero progress={completed.size / 25} />
        <MindMap />
        <Workspace
          studyMode={studyMode}
          active={active}
          setActive={setActive}
          completed={completed}
          toggleComplete={toggleComplete}
        />
        <TestingGround />
      </main>
      <Footer />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onJumpLesson={jumpToLesson}
      />
    </motion.div>
  );
}
