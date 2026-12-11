import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { BookOpen, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/common/loadingSpinner";
import { useStats } from "@/context/statsContext";
import {
  useGetInstructorCoursesQuery,
  useUpdateCourseMutation,
  useDeleteCourseMutation,
} from "@/services/coursesApi";
import CourseRow from "./components/CourseRow";
import StatsCard from "./components/StatsCard";

const PAGE_SIZE = 6;

const MyCourses = () => {
  const navigate = useNavigate();
  const { stats, loading } = useStats();
  const { data: coursesData = [], isLoading } = useGetInstructorCoursesQuery();
  const [updateCourse] = useUpdateCourseMutation();
  const [deleteCourseApi] = useDeleteCourseMutation();

  const courses = Array.isArray(coursesData) ? coursesData : [];
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(courses.length / PAGE_SIZE));

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const paginatedCourses = courses.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  if (loading || isLoading) {
    return <LoadingSpinner label="Loading your courses..." />;
  }

  const handleEdit = (id) => {
    navigate(`/instructor/courses/${id}/edit`);
  };

  const toggleStatus = async (id) => {
    const course = courses.find((c) => c.id === id);
    if (!course) return;
    const nextPublished = !course.isPublished;
    try {
      await updateCourse({
        id,
        ...course,
        isPublished: nextPublished,
      }).unwrap();
      toast.success(
        nextPublished ? "Course published to catalog" : "Course moved to drafts"
      );
    } catch (error) {
      toast.error(error?.data?.message || "Failed to update course status");
    }
  };

  const deleteCourse = async (id) => {
    if (!window.confirm("Are you sure you want to permanently delete this course?")) {
      return;
    }
    try {
      await deleteCourseApi(id).unwrap();
      toast.success("Course deleted");
    } catch (error) {
      toast.error(error?.data?.message || "Failed to delete course");
    }
  };

  const publishedCount = courses.filter((c) => c.isPublished).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl">
            My Courses
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {courses.length} total{" "}
            {courses.length === 1 ? "course" : "courses"} · {publishedCount}{" "}
            published
          </p>
        </div>

        <Button asChild className="rounded-xl">
          <Link to="/instructor/courses/new">
            <Plus className="size-4" />
            Create New Course
          </Link>
        </Button>
      </div>

      <StatsCard stats={stats} />

      <div className="rounded-3xl border bg-card p-6 shadow-2xs">
        {courses.length === 0 ? (
          <div className="py-14 text-center">
            <div className="size-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
              <BookOpen className="size-6" />
            </div>
            <h2 className="font-display font-bold text-lg mb-1">
              No Courses Created Yet
            </h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto mb-5">
              Launch your first course to start uploading video lessons and
              enrolling students.
            </p>
            <Button asChild>
              <Link to="/instructor/courses/new">
                <Plus className="size-4" />
                Create Your First Course
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm text-left">
                <thead>
                  <tr className="border-b text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="py-3 px-3 font-semibold">Course</th>
                    <th className="py-3 px-3 font-semibold">Students</th>
                    <th className="py-3 px-3 font-semibold">Rating</th>
                    <th className="py-3 px-3 font-semibold">Status</th>
                    <th className="py-3 px-3 font-semibold">Price</th>
                    <th className="py-3 px-3 font-semibold text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {paginatedCourses.map((course) => (
                    <CourseRow
                      key={course.id}
                      course={course}
                      onEdit={handleEdit}
                      onDelete={deleteCourse}
                      onToggleStatus={toggleStatus}
                    />
                  ))}
                </tbody>
              </table>
            </div>

            {courses.length > PAGE_SIZE && (
              <div className="flex items-center justify-between pt-5 mt-4 border-t text-xs text-muted-foreground">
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
    </div>
  );
};

export default MyCourses;
