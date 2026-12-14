import { Link } from "react-router-dom";
import { PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { COURSE_FALLBACK_IMAGE } from "@/utils/constants";
import {
  getInstructorName,
  handleCourseImageError,
} from "@/utils/courseHelpers";

function LearnCourseCard({ course }) {
  const instructorName = getInstructorName(course?.instructor);
  const progressValue = Math.min(
    100,
    Math.max(0, Number(course?.Enrollments?.[0]?.progress) || 0)
  );

  return (
    <div className="group flex flex-col rounded-2xl border border-border/80 bg-card overflow-hidden shadow-2xs hover:shadow-lg hover:border-primary/30 transition-all duration-300">
      <Link
        to={`/courses/${course.id}/lesson`}
        className="relative aspect-video bg-muted overflow-hidden block"
      >
        <img
          src={course?.thumbnail || COURSE_FALLBACK_IMAGE}
          onError={handleCourseImageError}
          alt={course?.title || "Course"}
          className="size-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="font-display font-bold text-base sm:text-lg line-clamp-1 group-hover:text-primary transition-colors">
            {course?.title}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            by {instructorName}
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground font-medium">Progress</span>
            <span className="font-bold text-foreground">{progressValue}%</span>
          </div>
          <Progress value={progressValue} className="h-2" />

          {course?.totalLessons != null && (
            <p className="text-xs text-muted-foreground">
              {course.completedLessons ?? 0} of {course.totalLessons} lessons
              completed
            </p>
          )}

          <Button asChild className="w-full rounded-xl mt-2" size="sm">
            <Link to={`/courses/${course.id}/lesson`}>
              <PlayCircle className="size-4" />
              {progressValue > 0 ? "Resume Lesson" : "Start Course"}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default LearnCourseCard;
