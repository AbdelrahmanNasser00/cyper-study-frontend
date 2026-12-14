import { Link } from "react-router-dom";
import { BookOpen, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetStudentEnrolledCoursesQuery } from "@/services/coursesApi";
import CourseCardInTab from "./CourseCardInTab";

function CoursesListTab() {
  const {
    data: enrolledCourses = [],
    isLoading,
    isError,
    refetch,
  } = useGetStudentEnrolledCoursesQuery();

  const courses = Array.isArray(enrolledCourses) ? enrolledCourses : [];

  return (
    <div className="rounded-3xl border bg-card p-6 sm:p-8 shadow-2xs space-y-6">
      <div>
        <h3 className="font-display font-bold text-xl">My Courses</h3>
        <p className="text-sm text-muted-foreground mt-0.5">
          All courses currently unlocked in your library
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="flex gap-4 p-4 border rounded-2xl">
              <Skeleton className="w-44 aspect-video rounded-xl" />
              <div className="flex-1 space-y-2.5">
                <Skeleton className="h-5 w-1/2" />
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-2 w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="py-10 text-center">
          <p className="text-sm text-destructive mb-4">
            Unable to load your enrolled courses.
          </p>
          <Button onClick={() => refetch()} variant="outline" size="sm">
            <RefreshCw className="size-4" />
            Retry
          </Button>
        </div>
      ) : courses.length === 0 ? (
        <div className="py-12 text-center text-muted-foreground">
          <BookOpen className="size-8 mx-auto mb-3 opacity-40" />
          <p className="text-sm font-medium mb-4">
            You haven&apos;t enrolled in any courses yet.
          </p>
          <Button asChild size="sm">
            <Link to="/courses">Explore Courses</Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {courses.map((course) => (
            <CourseCardInTab key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}

export default CoursesListTab;
