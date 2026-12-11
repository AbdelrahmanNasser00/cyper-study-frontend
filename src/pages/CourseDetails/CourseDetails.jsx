import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  BookOpen,
  Calendar,
  ChevronRight,
  Clock,
  RefreshCw,
  Star,
  TvMinimalPlay,
  User,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/common/loadingSpinner";
import {
  useGetCourseByIdQuery,
  useGetProgressQuery,
  useGetStudentEnrolledCourseByIdQuery,
} from "@/services/coursesApi";
import { useGetLessonsByCourseQuery } from "@/services/lessonApi";
import {
  selectIsAuthenticated,
  selectIsStudent,
} from "@/store/Slices/authSlice";
import { COURSE_FALLBACK_IMAGE } from "@/utils/constants";
import {
  formatDurationMinutes,
  getCategoryLabel,
  getCourseRating,
  getCourseRatingCount,
  getCourseStudentsCount,
  getInstructorName,
} from "@/utils/courseHelpers";
import SmallCardDetails from "./Components/SmallCardDetails";
import TabsInCourseDetails from "./Components/TabsInCourseDetails";

function stripNullish(obj) {
  if (!obj || typeof obj !== "object") return {};
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== null && v !== undefined)
  );
}

function CourseDetails() {
  const { id } = useParams();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isStudent = useSelector(selectIsStudent);

  const {
    data: courseData,
    isLoading,
    isError,
    refetch,
  } = useGetCourseByIdQuery(id, { skip: !id });

  const { data: enrollmentData } = useGetStudentEnrolledCourseByIdQuery(id, {
    skip: !isAuthenticated || !isStudent || !id,
  });

  const isEnrolled = Boolean(enrollmentData?.isEnrolled);

  const { data: progress } = useGetProgressQuery(id, {
    skip: !isAuthenticated || !isStudent || !isEnrolled || !id,
  });

  const { data: fetchedLessons } = useGetLessonsByCourseQuery(id, {
    skip: !id,
  });

  if (isLoading) {
    return <LoadingSpinner fullScreen label="Loading course details..." />;
  }

  if (isError || !courseData) {
    return (
      <div className="min-h-[65dvh] flex items-center justify-center py-16">
        <div className="container max-w-md text-center rounded-3xl border bg-card p-10 shadow-sm">
          <div className="size-12 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center mx-auto mb-4">
            <BookOpen className="size-6" />
          </div>
          <h2 className="font-display text-2xl font-bold mb-2">
            Unable to Load Course
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            We couldn&apos;t load the details for this course. It may have been
            unpublished or the server is temporarily unreachable.
          </p>
          <div className="flex justify-center gap-3">
            <Button onClick={() => refetch()} variant="outline">
              <RefreshCw className="size-4" />
              Retry
            </Button>
            <Button asChild>
              <Link to="/courses">Browse Courses</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const course = {
    id,
    title: "Untitled Course",
    description: "No description provided for this course yet.",
    price: 0,
    discountedPrice: 0,
    level: "All Levels",
    thumbnail: COURSE_FALLBACK_IMAGE,
    whatYouWillLearn: [],
    requirements: [],
    ...stripNullish(courseData),
    ...stripNullish(enrollmentData?.course),
    isEnrolled,
  };

  const rawLessons = Array.isArray(fetchedLessons) && fetchedLessons.length > 0
    ? fetchedLessons
    : Array.isArray(course.lessons)
    ? course.lessons
    : Array.isArray(course.Lessons)
    ? course.Lessons
    : [];

  const lessons = [...rawLessons].sort(
    (a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)
  );

  const rating = getCourseRating(course);
  const ratingCount = getCourseRatingCount(course);
  const studentsCount = getCourseStudentsCount(course);
  const instructorName = getInstructorName(course.instructor);
  const categoryLabel =
    getCategoryLabel(course.category || course.Category, course.categoryId) ||
    "General";

  const totalMinutesFromLessons = lessons.reduce(
    (acc, l) => acc + (Number(l.duration) || 0),
    0
  );
  const durationDisplay =
    (course.totalHours > 0 ? `${course.totalHours}h` : null) ||
    formatDurationMinutes(course.duration || totalMinutesFromLessons) ||
    "Self-paced";

  const rawDate = course.updatedAt || course.lastUpdated || course.createdAt;
  const formattedUpdated = rawDate
    ? new Date(rawDate).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
      })
    : null;

  return (
    <div className="pb-20">
      {/* Hero Banner */}
      <section className="relative bg-hero-mesh text-white pt-10 pb-14 md:py-16 overflow-hidden">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        <div className="container relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-300 mb-6"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="size-3.5 opacity-60" />
            <Link to="/courses" className="hover:text-white transition-colors">
              Courses
            </Link>
            {categoryLabel && (
              <>
                <ChevronRight className="size-3.5 opacity-60" />
                <Link
                  to={`/categories/${encodeURIComponent(categoryLabel)}`}
                  className="hover:text-white transition-colors"
                >
                  {categoryLabel}
                </Link>
              </>
            )}
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Info */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge className="bg-amber-400 text-slate-950 border-0 font-semibold">
                  {categoryLabel}
                </Badge>
                {course.level && (
                  <Badge className="bg-white/15 text-white border-white/20 capitalize">
                    {course.level}
                  </Badge>
                )}
                {formattedUpdated && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                    <Calendar className="size-3.5" />
                    Updated {formattedUpdated}
                  </span>
                )}
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
                {course.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-3xl line-clamp-4">
                {course.description}
              </p>

              {/* Rating, Students & Instructor */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1 text-sm">
                <div className="inline-flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`size-4 ${
                          star <= Math.round(rating)
                            ? "fill-amber-400 text-amber-400"
                            : "text-white/25"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-bold text-amber-300">
                    {rating.toFixed(1)}
                  </span>
                  <span className="text-slate-300">
                    ({ratingCount.toLocaleString()} ratings)
                  </span>
                </div>

                <div className="inline-flex items-center gap-2 text-slate-200">
                  <Users className="size-4 text-cyan-300" />
                  <span>{studentsCount.toLocaleString()} students</span>
                </div>

                <div className="inline-flex items-center gap-2 text-slate-200">
                  <User className="size-4 text-cyan-300" />
                  <span>
                    Created by{" "}
                    <strong className="text-white font-semibold">
                      {instructorName}
                    </strong>
                  </span>
                </div>
              </div>

              {/* Quick Curriculum Specs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 backdrop-blur-sm px-3.5 py-2 text-xs sm:text-sm">
                  <Clock className="size-4 text-cyan-300" />
                  <span>{durationDisplay}</span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 backdrop-blur-sm px-3.5 py-2 text-xs sm:text-sm">
                  <TvMinimalPlay className="size-4 text-cyan-300" />
                  <span>
                    {lessons.length || course.totalLessons || 0} video lessons
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 backdrop-blur-sm px-3.5 py-2 text-xs sm:text-sm capitalize">
                  <BookOpen className="size-4 text-cyan-300" />
                  <span>{course.level}</span>
                </div>
              </div>
            </div>

            {/* Right Purchase / Enrollment Card */}
            <div className="lg:col-span-5 xl:col-span-4 w-full">
              <SmallCardDetails
                courseId={course.id || id}
                title={course.title}
                thumbnail={course.thumbnail}
                price={course.price}
                discountedPrice={course.discountedPrice}
                isEnrolled={isEnrolled}
                progress={progress}
                lessonsCount={lessons.length || course.totalLessons || 0}
                durationDisplay={durationDisplay}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Course Details Tabs */}
      <TabsInCourseDetails
        course={course}
        lessons={lessons}
        isEnrolled={isEnrolled}
        whatYouWillLearn={
          Array.isArray(course.whatYouWillLearn) ? course.whatYouWillLearn : []
        }
        requirements={
          Array.isArray(course.requirements) ? course.requirements : []
        }
      />
    </div>
  );
}

export default CourseDetails;
