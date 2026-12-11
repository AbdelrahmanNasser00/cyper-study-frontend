import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { ChevronLeft, ChevronRight, Plus, TvMinimalPlay } from "lucide-react";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/common/loadingSpinner";
import {
  useGetLessonsByCourseQuery,
  useDeleteLessonMutation,
  useReorderLessonsMutation,
} from "@/services/lessonApi";
import LessonRow from "./LessonRow";

const PAGE_SIZE = 8;

const CourseVideos = ({ courseId }) => {
  const { data: lessonsData = [], isLoading } = useGetLessonsByCourseQuery(
    courseId,
    { skip: !courseId }
  );
  const [deleteLesson] = useDeleteLessonMutation();
  const [reorderLessons] = useReorderLessonsMutation();
  const [page, setPage] = useState(1);

  const lessons = useMemo(() => {
    const arr = Array.isArray(lessonsData) ? [...lessonsData] : [];
    return arr.sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
  }, [lessonsData]);

  const totalPages = Math.max(1, Math.ceil(lessons.length / PAGE_SIZE));

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const paginatedLessons = lessons.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this lesson?")) return;
    try {
      await deleteLesson(id).unwrap();
      toast.success("Lesson deleted");
    } catch (error) {
      toast.error(error?.data?.message || "Failed to delete lesson");
    }
  };

  const handleReorder = async (fromIndex, toIndex) => {
    if (toIndex < 0 || toIndex >= lessons.length) return;
    const newOrder = [...lessons];
    const [moved] = newOrder.splice(fromIndex, 1);
    newOrder.splice(toIndex, 0, moved);
    try {
      await reorderLessons({
        courseId,
        order: newOrder.map((l) => l.id),
      }).unwrap();
      toast.success("Lesson order updated");
    } catch (error) {
      toast.error(error?.data?.message || "Failed to reorder lessons");
    }
  };

  if (isLoading) return <LoadingSpinner label="Loading video lessons..." />;

  return (
    <div className="rounded-3xl border bg-card p-6 shadow-2xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display font-bold text-lg sm:text-xl">
            Course Curriculum ({lessons.length})
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Upload video lessons or adjust their playback sequence
          </p>
        </div>

        <Button asChild size="sm" className="rounded-xl">
          <Link to={`/instructor/courses/${courseId}/add-video`}>
            <Plus className="size-4" />
            Add Lesson
          </Link>
        </Button>
      </div>

      {lessons.length === 0 ? (
        <div className="py-12 text-center">
          <div className="size-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
            <TvMinimalPlay className="size-5" />
          </div>
          <p className="text-sm font-semibold mb-1">No Lessons Uploaded Yet</p>
          <p className="text-xs text-muted-foreground mb-4">
            Add your first video lesson to build out this course&apos;s
            curriculum.
          </p>
          <Button asChild size="sm" variant="outline">
            <Link to={`/instructor/courses/${courseId}/add-video`}>
              <Plus className="size-4" />
              Add First Lesson
            </Link>
          </Button>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm text-left">
              <thead>
                <tr className="border-b text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="py-3 px-3 font-semibold w-14">#</th>
                  <th className="py-3 px-3 font-semibold">Lesson Title</th>
                  <th className="py-3 px-3 font-semibold w-28">Duration</th>
                  <th className="py-3 px-3 font-semibold text-right w-40">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {paginatedLessons.map((lesson, idx) => (
                  <LessonRow
                    key={lesson.id}
                    courseId={courseId}
                    lesson={lesson}
                    index={(page - 1) * PAGE_SIZE + idx}
                    onDelete={handleDelete}
                    onReorder={handleReorder}
                    total={lessons.length}
                  />
                ))}
              </tbody>
            </table>
          </div>

          {lessons.length > PAGE_SIZE && (
            <div className="flex items-center justify-between pt-4 border-t text-xs text-muted-foreground">
              <span>
                Page <strong className="text-foreground">{page}</strong> of{" "}
                {totalPages}
              </span>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                >
                  <ChevronLeft className="size-4" />
                  Prev
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page >= totalPages}
                >
                  Next
                  <ChevronRight className="size-4" />
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default CourseVideos;
