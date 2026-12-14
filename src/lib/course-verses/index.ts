import { aqd202Verses } from "./aqd202";
import { had102Verses } from "./had102";
import type { CourseVerse } from "./types";

export type { CourseVerse };

// Only these courses have a Qur'an verses section.
const versesByCourse: Record<string, CourseVerse[]> = {
  had102: had102Verses,
  aqd202: aqd202Verses,
};

const refKey = (ref: string) => ref.split(/[:-]/).map(Number);

/** Verses for a course in mushaf order (surah, then ayah); empty if the course has none. */
export function getCourseVerses(courseId: string): CourseVerse[] {
  const verses = versesByCourse[courseId] ?? [];
  return [...verses].sort((a, b) => {
    const [sa, aa] = refKey(a.ref);
    const [sb, ab] = refKey(b.ref);
    return sa - sb || aa - ab;
  });
}
