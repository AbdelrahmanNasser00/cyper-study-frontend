import { Check, Lock, AlertCircle, Loader2, Play } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { formatDurationMinutes } from "@/utils/courseHelpers";

const LessonList = ({
  lessons = [],
  activeLesson,
  onLessonClick,
  progress = {},
  getCompletionState,
  onRetryCompletion,
}) => {
  const safeProgress = progress || {};
  const pct = Math.min(
    100,
    Math.max(0, Number(safeProgress.progressPercentage) || 0)
  );

  return (
    <div className="rounded-3xl border bg-card shadow-xs overflow-hidden lg:sticky lg:top-24">
      <div className="p-5 sm:p-6 border-b bg-muted/30">
        <div className="flex items-center justify-between gap-2 mb-1">
          <h2 className="font-display font-bold text-lg">Course Content</h2>
          <span className="text-xs font-semibold text-muted-foreground">
            {lessons?.length || 0} {lessons?.length === 1 ? "lesson" : "lessons"}
          </span>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
          <span>{pct}% complete</span>
          {safeProgress.totalLessons > 0 && (
            <span>
              {safeProgress.completedLessons || 0}/{safeProgress.totalLessons}{" "}
              done
            </span>
          )}
        </div>
        <Progress value={pct} className="h-2" />
      </div>

      <div
        role="list"
        className="divide-y divide-border/70 max-h-[560px] overflow-y-auto"
      >
        {lessons?.length > 0 ? (
          lessons.map((lesson, idx) => {
            const completionState = getCompletionState(lesson.id);
            const isActive = activeLesson === lesson.id;
            const durationLabel = formatDurationMinutes(lesson.duration);

            return (
              <div
                role="listitem"
                key={lesson.id}
                className={`flex items-center gap-2 px-4 py-3.5 transition-colors ${
                  isActive
                    ? "bg-primary/10"
                    : lesson.locked
                    ? "opacity-60 bg-muted/20"
                    : "hover:bg-accent/60"
                }`}
              >
                <button
                  type="button"
                  onClick={() => onLessonClick(lesson.id, lesson.locked)}
                  disabled={lesson.locked}
                  className="flex-1 flex items-center gap-3 text-left min-w-0 cursor-pointer disabled:cursor-not-allowed"
                >
                  {/* Status Indicator */}
                  {completionState.pending ? (
                    <span className="size-7 rounded-full shrink-0 flex items-center justify-center bg-primary/15 text-primary">
                      <Loader2 className="size-3.5 animate-spin" />
                    </span>
                  ) : completionState.completed ? (
                    <span className="size-7 rounded-full shrink-0 flex items-center justify-center bg-emerald-500 text-white">
                      <Check className="size-4" />
                    </span>
                  ) : lesson.locked ? (
                    <span className="size-7 rounded-full shrink-0 flex items-center justify-center bg-muted text-muted-foreground">
                      <Lock className="size-3.5" />
                    </span>
                  ) : isActive ? (
                    <span className="size-7 rounded-full shrink-0 flex items-center justify-center bg-primary text-primary-foreground">
                      <Play className="size-3.5 fill-current" />
                    </span>
                  ) : (
                    <span className="size-7 rounded-full shrink-0 border-2 border-border flex items-center justify-center text-[11px] font-bold text-muted-foreground">
                      {idx + 1}
                    </span>
                  )}

                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-sm truncate ${
                        isActive
                          ? "font-bold text-primary"
                          : "font-medium text-foreground"
                      }`}
                    >
                      {lesson.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {durationLabel || "Video lesson"}
                      {completionState.error && (
                        <span className="text-destructive ml-1.5">
                          · Sync failed
                        </span>
                      )}
                    </p>
                  </div>
                </button>

                {completionState.error && (
                  <button
                    type="button"
                    onClick={() => onRetryCompletion?.(lesson.id)}
                    title={`Error: ${completionState.error}. Click to retry.`}
                    className="size-7 rounded-full shrink-0 flex items-center justify-center bg-destructive/15 text-destructive hover:bg-destructive/25 transition-colors cursor-pointer"
                  >
                    <AlertCircle className="size-4" />
                  </button>
                )}
              </div>
            );
          })
        ) : (
          <div className="p-8 text-center text-sm text-muted-foreground">
            No lessons have been uploaded to this course yet.
          </div>
        )}
      </div>
    </div>
  );
};

export default LessonList;
