import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Award,
  DollarSign,
  Pencil,
  Star,
  Users,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import LoadingSpinner from "@/components/common/loadingSpinner";
import { useGetCoursePerformanceQuery } from "@/services/dashboardApi";
import { useGetInstructorCourseByIdQuery } from "@/services/coursesApi";
import { useGetCourseReviewsQuery } from "@/services/reviewsApi";
import { getUserInitials } from "@/utils/courseHelpers";
import StatsCard from "./components/StatsCard";
import CourseVideos from "./components/courseVideos";

const PERFORMANCE_CARDS = [
  {
    key: "totalStudents",
    title: "Enrolled Students",
    icon: <Users />,
    accent: "bg-primary/10 text-primary",
  },
  {
    key: "totalEarnings",
    title: "Course Revenue",
    icon: <DollarSign />,
    accent: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    isCurrency: true,
  },
  {
    key: "totalReviews",
    title: "Total Reviews",
    icon: <Star />,
    accent: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    key: "totalCertificates",
    title: "Certificates Issued",
    icon: <Award />,
    accent: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
];

const InstructorCourseDetails = () => {
  const { id } = useParams();
  const { data: courseMeta } = useGetInstructorCourseByIdQuery(id, {
    skip: !id,
  });
  const { data: perf, isLoading } = useGetCoursePerformanceQuery(id, {
    skip: !id,
  });
  const { data: reviewsData = [], isLoading: isLoadingReviews } =
    useGetCourseReviewsQuery(id, { skip: !id });

  if (isLoading) {
    return <LoadingSpinner label="Loading course analytics..." />;
  }

  const coursePerformanceData = {
    totalStudents: perf?.totalStudents ?? 0,
    totalEarnings: perf?.totalEarnings ?? 0,
    totalReviews: perf?.totalReviews ?? 0,
    totalCertificates: perf?.totalCertificates ?? 0,
  };

  const reviews = Array.isArray(reviewsData) ? reviewsData : [];
  const studentsProgress = Array.isArray(perf?.studentsProgress)
    ? perf.studentsProgress
    : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            to="/instructor/courses"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline mb-2"
          >
            <ArrowLeft className="size-3.5" />
            Back to My Courses
          </Link>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl">
            {courseMeta?.title || "Course Performance & Curriculum"}
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage video lessons, monitor student progress, and read reviews
          </p>
        </div>

        <Button asChild variant="outline" size="sm">
          <Link to={`/instructor/courses/${id}/edit`}>
            <Pencil className="size-4" />
            Edit Course Metadata
          </Link>
        </Button>
      </div>

      <StatsCard stats={coursePerformanceData} cards={PERFORMANCE_CARDS} />

      <CourseVideos courseId={id} />

      {/* Enrolled Students Progress */}
      {studentsProgress.length > 0 && (
        <div className="rounded-3xl border bg-card p-6 shadow-2xs space-y-4">
          <h2 className="font-display font-bold text-lg sm:text-xl">
            Enrolled Students Progress
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] text-sm text-left">
              <thead>
                <tr className="border-b text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="py-3 px-3 font-semibold">#</th>
                  <th className="py-3 px-3 font-semibold">Student</th>
                  <th className="py-3 px-3 font-semibold">Email</th>
                  <th className="py-3 px-3 font-semibold">Completion</th>
                  <th className="py-3 px-3 font-semibold">Enrolled</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {studentsProgress.map((student, idx) => {
                  const pct = Math.min(
                    100,
                    Math.max(0, Number(student.progress) || 0)
                  );
                  return (
                    <tr
                      key={student.studentId || idx}
                      className="hover:bg-accent/40"
                    >
                      <td className="py-3 px-3 text-muted-foreground">
                        {idx + 1}
                      </td>
                      <td className="py-3 px-3 font-medium">
                        {student.studentName}
                      </td>
                      <td className="py-3 px-3 text-muted-foreground">
                        {student.studentEmail}
                      </td>
                      <td className="py-3 px-3 w-44">
                        <div className="flex items-center gap-2.5">
                          <Progress value={pct} className="h-2 flex-1" />
                          <span className="text-xs font-semibold tabular-nums">
                            {pct}%
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-muted-foreground">
                        {student.enrolledAt
                          ? new Date(student.enrolledAt).toLocaleDateString()
                          : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Course Reviews */}
      <div className="rounded-3xl border bg-card p-6 shadow-2xs space-y-4">
        <h2 className="font-display font-bold text-lg sm:text-xl">
          Student Reviews ({reviews.length})
        </h2>

        {isLoadingReviews ? (
          <LoadingSpinner label="Loading reviews..." />
        ) : reviews.length === 0 ? (
          <p className="text-sm text-muted-foreground py-6 text-center">
            No student reviews submitted for this course yet.
          </p>
        ) : (
          <ul className="divide-y divide-border/60">
            {reviews.map((review) => {
              const name =
                [review.User?.firstname, review.User?.lastname]
                  .filter(Boolean)
                  .join(" ")
                  .trim() || "Student";
              const starCount = Math.min(
                5,
                Math.max(0, Math.round(Number(review.rating) || 0))
              );

              return (
                <li key={review.id} className="py-4 flex gap-3.5 items-start">
                  <Avatar className="size-10 border shrink-0">
                    <AvatarImage
                      src={review.User?.profilePicture || ""}
                      alt={name}
                      className="object-cover"
                    />
                    <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                      {getUserInitials(review.User)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-sm">{name}</span>
                      {review.createdAt && (
                        <span className="text-xs text-muted-foreground">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`size-3.5 ${
                            s <= starCount
                              ? "fill-amber-400 text-amber-400"
                              : "text-muted-foreground/25"
                          }`}
                        />
                      ))}
                    </div>
                    {review.comment && (
                      <p className="text-sm text-muted-foreground pt-1 whitespace-pre-line">
                        {review.comment}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};

export default InstructorCourseDetails;
