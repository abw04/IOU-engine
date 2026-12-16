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
import { CourseVerses } from "@/components/CourseVerses";
import {
  FinalStudyCallout,
  Had102HadithsCallout,
  MidtermStudyCallout,
} from "@/components/FinalStudyCallout";
import { SeerahQuizCallout } from "@/components/SeerahQuizCallout";
import { HadeethQuizCallout } from "@/components/HadeethQuizCallout";
import { Aqd202QuizCallout, Had102QuizCallout, TafQuizCallout } from "@/components/TafQuizCallout";
import { getCourse, courseIndex } from "@/lib/course-data";
import { Link } from "@tanstack/react-router";

type CourseSearch = {
  /** Open this lesson in the workspace, e.g. from a midterm study "From:" link */
  lesson?: number;
};

export const Route = createFileRoute("/course/$courseId")({
  validateSearch: (search: Record<string, unknown>): CourseSearch => {
    const lesson = Number(search.lesson);
    return Number.isInteger(lesson) && lesson > 0 ? { lesson } : {};
  },
  head: ({ params }) => {
    const course = getCourse(params.courseId);
    const title = course?.metadata.title ?? "Course not found";
    const description =
      course?.metadata.description ?? "Choose a course from the IOU Revision Engine.";
    return {
      meta: [
        { title: `${title} â€” IOU Revision Engine` },
        { name: "description", content: description },
        { property: "og:title", content: `${title} â€” IOU Revision Engine` },
        { property: "og:description", content: description },
      ],
      links: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=Amiri:wght@400;700&family=JetBrains+Mono:wght@400;500&display=swap",
        },
      ],
    };
  },
  component: CoursePage,
});

function CoursePage() {
  const { courseId } = Route.useParams();
  const { lesson } = Route.useSearch();
  const course = getCourse(courseId);
  const [studyMode, setStudyMode] = useState(false);
  const [active, setActive] = useState(1);
  const [completed, setCompleted] = useState<Set<number>>(new Set());
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    setActive(1);
    setCompleted(new Set());
    setStudyMode(false);
  }, [courseId]);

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

  // Jump to the lesson named in the URL, once the course has loaded.
  useEffect(() => {
    if (lesson && course && lesson <= course.lessons.length) jumpToLesson(lesson);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId, lesson]);

  if (!course) {
    return (
      <main className="bg-paper text-ink min-h-screen grid place-items-center px-6">
        <div className="max-w-xl text-center">
          <div className="text-[11px] uppercase tracking-[0.22em] text-ink-faint mb-4">
            Course not found
          </div>
          <h1 className="font-serif text-5xl mb-6">Choose a course from the index.</h1>
          <p className="text-ink-muted mb-8">
            Available courses: {courseIndex.map((item) => item.title).join(" and ")}.
          </p>
          <Link to="/" className="underline underline-offset-4">
            Return to the index
          </Link>
        </div>
      </main>
    );
  }

  const courseNumber = courseIndex.findIndex((item) => item.id === courseId) + 1;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.02 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
      className="bg-paper text-ink min-h-screen"
    >
      <SmoothScroll />
      <Header onOpenSearch={() => setPaletteOpen(true)} courseTitle={course.metadata.title} />
      <main>
        <Hero
          progress={completed.size / course.lessons.length}
          metadata={course.metadata}
          courseNumber={courseNumber}
        />
        {(courseId === "taf" || courseId === "had" || courseId === "ser") && (
          <FinalStudyCallout courseId={courseId} />
        )}
        {(courseId === "had102" || courseId === "aqd202") && (
          <MidtermStudyCallout courseId={courseId} />
        )}
        {courseId === "had102" && <Had102HadithsCallout />}
        {courseId === "taf" && <TafQuizCallout />}
        {courseId === "had102" && <Had102QuizCallout />}
        {courseId === "aqd202" && <Aqd202QuizCallout />}
        {courseId === "ser" && <SeerahQuizCallout />}
        {courseId === "had" && <HadeethQuizCallout />}
        <MindMap course={course} completed={completed} onJumpLesson={jumpToLesson} />
        <Workspace
          studyMode={studyMode}
          active={Math.min(active, course.lessons.length)}
          setActive={setActive}
          completed={completed}
          toggleComplete={toggleComplete}
          lessons={course.lessons}
        />
        <TestingGround key={courseId} course={course} />
        <CourseVerses courseId={courseId} lessons={course.lessons} onJumpLesson={jumpToLesson} />
      </main>
      <Footer courseTitle={course.metadata.title} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onJumpLesson={jumpToLesson}
        course={course}
      />
    </motion.div>
  );
}
