import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import CourseCard from "@/components/common/CourseCard";
import { useTopCoursesQuery } from "@/services/coursesApi";

function FeaturedCoursesSection() {
  const {
    data: topCourses = [],
    isLoading,
    error,
    refetch,
  } = useTopCoursesQuery(4);

  return (
    <section className="py-16 md:py-20 bg-card/40 border-y border-border/60">
      <div className="container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
              Handpicked Catalog
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-foreground">
              Featured Courses
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-2 max-w-xl">
              Highest-rated programs chosen by learners to build job-ready
              capabilities.
            </p>
          </div>

          <Button asChild variant="outline" className="w-fit shrink-0">
            <Link to="/courses">
              View All Courses
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="rounded-2xl border bg-card overflow-hidden p-4 space-y-3"
              >
                <Skeleton className="w-full aspect-video rounded-xl" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-5 w-4/5" />
                <Skeleton className="h-4 w-1/2" />
                <div className="pt-2 flex justify-between">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-5 w-14" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && !isLoading && (
          <div className="rounded-2xl border border-border bg-card p-10 text-center max-w-lg mx-auto">
            <div className="size-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
              <BookOpen className="size-6" />
            </div>
            <h3 className="font-display font-bold text-lg mb-1">
              Unable to Load Featured Courses
            </h3>
            <p className="text-sm text-muted-foreground mb-5">
              Make sure the backend API server is reachable, then retry loading
              the catalog.
            </p>
            <Button onClick={() => refetch()} variant="outline" size="sm">
              <RefreshCw className="size-4" />
              Try Again
            </Button>
          </div>
        )}

        {!isLoading && !error && topCourses.length === 0 && (
          <div className="rounded-2xl border bg-card p-10 text-center max-w-lg mx-auto">
            <h3 className="font-display font-bold text-lg mb-1">
              New Courses Arriving Soon
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Instructors are publishing new programs. Check the full catalog
              for available tracks.
            </p>
            <Button asChild size="sm">
              <Link to="/courses">Browse Catalog</Link>
            </Button>
          </div>
        )}

        {!isLoading && !error && topCourses.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topCourses.slice(0, 4).map((course) => (
              <CourseCard key={course.id} {...course} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default FeaturedCoursesSection;
