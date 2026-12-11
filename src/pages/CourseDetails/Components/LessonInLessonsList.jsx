import { Link, useParams } from "react-router-dom";
import { Lock, PlayCircle } from "lucide-react";
import { formatDurationMinutes } from "@/utils/courseHelpers";

function LessonInLessonsList({ lesson, index = 0, isEnrolled = false }) {
  const { id } = useParams();
  const durationLabel = formatDurationMinutes(lesson?.duration);

  const rowContent = (
    <div
      className={`flex items-center justify-between gap-4 p-4 rounded-2xl border transition-all ${
        isEnrolled
          ? "bg-background/60 hover:bg-accent/60 hover:border-primary/35 cursor-pointer"
          : "bg-muted/30 text-foreground/85"
      }`}
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <span
          className={`size-9 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
            isEnrolled
              ? "bg-primary/10 text-primary"
              : "bg-muted text-muted-foreground"
          }`}
        >
          {index + 1}
        </span>

        <div className="min-w-0">
          <p className="font-medium text-sm sm:text-base truncate">
            {lesson?.title || `Lesson ${index + 1}`}
          </p>
          {durationLabel && (
            <p className="text-xs text-muted-foreground mt-0.5">
              Video · {durationLabel}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {durationLabel && (
          <span className="hidden sm:inline text-xs font-medium text-muted-foreground">
            {durationLabel}
          </span>
        )}
        {isEnrolled ? (
          <PlayCircle className="size-5 text-primary" />
        ) : (
          <Lock className="size-4 text-muted-foreground" />
        )}
      </div>
    </div>
  );

  return (
    <li>
      {isEnrolled ? (
        <Link
          to={`/courses/${id}/lesson${
            lesson?.id ? `?lesson=${lesson.id}` : ""
          }`}
          className="block"
        >
          {rowContent}
        </Link>
      ) : (
        rowContent
      )}
    </li>
  );
}

export default LessonInLessonsList;
