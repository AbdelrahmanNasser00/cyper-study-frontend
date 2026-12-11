import { BookOpen } from "lucide-react";
import LessonInLessonsList from "./LessonInLessonsList";
import { formatDurationMinutes } from "@/utils/courseHelpers";

function ContentTab({ lessons = [], isEnrolled = false }) {
  const totalMinutes = lessons.reduce(
    (sum, lesson) => sum + (Number(lesson.duration) || 0),
    0
  );
  const totalDuration = formatDurationMinutes(totalMinutes);

  return (
    <div className="rounded-3xl border bg-card p-6 sm:p-8 shadow-2xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b">
        <div>
          <h3 className="font-display font-bold text-xl sm:text-2xl">
            Course Curriculum
          </h3>
          <p className="text-sm text-muted-foreground mt-0.5">
            {isEnrolled
              ? "Select any unlocked lesson below to jump directly into the player."
              : "Enroll in this course to unlock full video streaming and progress tracking."}
          </p>
        </div>
        <span className="text-xs sm:text-sm font-semibold text-muted-foreground shrink-0">
          {lessons.length} {lessons.length === 1 ? "lesson" : "lessons"}
          {totalDuration ? ` · ${totalDuration}` : ""}
        </span>
      </div>

      {lessons.length === 0 ? (
        <div className="py-12 text-center text-muted-foreground">
          <BookOpen className="size-8 mx-auto mb-3 opacity-50" />
          <p className="text-sm font-medium">
            Curriculum lessons are currently being uploaded by the instructor.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {lessons.map((lesson, idx) => (
            <LessonInLessonsList
              key={lesson.id ?? `${lesson.title}-${idx}`}
              lesson={lesson}
              index={idx}
              isEnrolled={isEnrolled}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default ContentTab;
