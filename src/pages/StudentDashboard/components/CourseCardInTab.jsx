import { Link } from "react-router-dom";
import { TvMinimalPlay } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { COURSE_FALLBACK_IMAGE } from "@/utils/constants";
import {
  getInstructorName,
  handleCourseImageError,
} from "@/utils/courseHelpers";

function CourseCardInTab({ course }) {
  const instructorName = getInstructorName(course?.instructor);
  const progressValue = Math.min(
    100,
    Math.max(0, Number(course?.Enrollments?.[0]?.progress) || 0)
  );

  return (
    <div className="flex flex-col md:flex-row items-start md:items-center gap-5 border rounded-2xl p-4 sm:p-5 bg-background/40 hover:border-primary/30 transition-all">
      <Link
        to={`/courses/${course.id}/lesson`}
        className="w-full md:w-48 aspect-video rounded-xl overflow-hidden bg-muted shrink-0 border"
      >
        <img
          src={course?.thumbnail || COURSE_FALLBACK_IMAGE}
          onError={handleCourseImageError}
          alt={course?.title || "Course"}
          className="size-full object-cover"
        />
      </Link>

      <div className="flex-1 w-full min-w-0 space-y-2.5">
        <div>
          <Link to={`/courses/${course.id}`}>
            <h4 className="font-display font-bold text-base sm:text-lg hover:text-primary transition-colors line-clamp-1">
              {course?.title}
            </h4>
          </Link>
          <p className="text-xs sm:text-sm text-muted-foreground">
            by {instructorName}
          </p>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Completion</span>
            <span className="font-bold">{progressValue}%</span>
          </div>
          <Progress value={progressValue} className="h-2" />
        </div>
      </div>

      <div className="w-full md:w-auto shrink-0 pt-2 md:pt-0">
        <Button asChild className="w-full md:w-auto rounded-xl">
          <Link to={`/courses/${course.id}/lesson`}>
            <TvMinimalPlay className="size-4" />
            {progressValue >= 100 ? "Review Lessons" : "Continue"}
          </Link>
        </Button>
      </div>
    </div>
  );
}

export default CourseCardInTab;
