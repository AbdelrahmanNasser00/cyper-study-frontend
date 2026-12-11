import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Compass, GraduationCap, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetStudentEnrolledCoursesQuery } from "@/services/coursesApi";
import { useGetMyCertificatesQuery } from "@/services/certificateApi";
import StatsCard from "./components/StatsCard";
import LearnCourseCard from "./components/LearnCourseCard";
import TabsInDashboard from "./components/TabsInDashboard";

function StudentDashboard() {
  const {
    data: enrolledCourses = [],
    isLoading: coursesLoading,
  } = useGetStudentEnrolledCoursesQuery();
  const {
    data: certificates = [],
    isLoading: certsLoading,
  } = useGetMyCertificatesQuery();

  const coursesList = Array.isArray(enrolledCourses) ? enrolledCourses : [];
  const certsList = Array.isArray(certificates) ? certificates : [];

  const completedCoursesCount = coursesList.filter(
    (c) => (Number(c.Enrollments?.[0]?.progress) || 0) >= 100
  ).length;

  return (
    <div className="py-10 md:py-14">
      <div className="container space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1.5">
              Learning Hub
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground">
              Student Dashboard
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground mt-1">
              Track your enrolled courses, pick up where you left off, and
              download earned certificates.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link to="/courses">
              <Compass className="size-4" />
              Explore Catalog
            </Link>
          </Button>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <StatsCard
            value={coursesLoading ? "—" : coursesList.length}
            title="Enrolled Courses"
            subtitle="Active learning tracks"
            accent="bg-primary/10 text-primary"
          >
            <BookOpen className="size-5" />
          </StatsCard>

          <StatsCard
            value={coursesLoading ? "—" : completedCoursesCount}
            title="Completed Tracks"
            subtitle="100% curriculum finished"
            accent="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          >
            <Sparkles className="size-5" />
          </StatsCard>

          <StatsCard
            value={certsLoading ? "—" : certsList.length}
            title="Earned Certificates"
            subtitle="Verified credentials"
            accent="bg-amber-500/10 text-amber-600 dark:text-amber-400"
          >
            <GraduationCap className="size-5" />
          </StatsCard>
        </div>

        {/* Continue Learning Spotlight */}
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-xl sm:text-2xl">
              Continue Learning
            </h2>
            {coursesList.length > 0 && (
              <span className="text-xs font-medium text-muted-foreground">
                Showing recent enrollments
              </span>
            )}
          </div>

          {coursesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="rounded-2xl border bg-card p-4 space-y-3"
                >
                  <Skeleton className="w-full aspect-video rounded-xl" />
                  <Skeleton className="h-5 w-4/5" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-2 w-full" />
                </div>
              ))}
            </div>
          ) : coursesList.length === 0 ? (
            <div className="rounded-3xl border bg-card p-10 text-center">
              <div className="size-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
                <BookOpen className="size-6" />
              </div>
              <h3 className="font-display font-bold text-lg mb-1">
                No Enrolled Courses Yet
              </h3>
              <p className="text-sm text-muted-foreground max-w-md mx-auto mb-5">
                Enroll in your first course to start watching lessons, tracking
                completions, and earning certificates.
              </p>
              <Button asChild>
                <Link to="/courses">
                  Browse Courses
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coursesList.slice(0, 3).map((course) => (
                <LearnCourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </section>

        {/* Full Tabs */}
        <TabsInDashboard />
      </div>
    </div>
  );
}

export default StudentDashboard;
