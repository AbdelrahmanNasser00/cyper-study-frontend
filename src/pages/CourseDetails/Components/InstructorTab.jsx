import { Link } from "react-router-dom";
import { ArrowRight, Award, BookOpen, Star, Users } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  getCourseRating,
  getCourseStudentsCount,
  getInstructorName,
  getUserInitials,
} from "@/utils/courseHelpers";

function InstructorTab({ course }) {
  const instructor = course?.instructor;
  const instructorName = getInstructorName(instructor);
  const initials = getUserInitials(instructor);
  const avatarUrl =
    (typeof instructor === "object" && instructor?.profilePicture) || "";
  const bio =
    (typeof instructor === "object" && instructor?.bio) ||
    `${instructorName} is an educator and practitioner on Cyber Study dedicated to teaching practical, career-focused skills through structured hands-on curricula.`;

  const rating = getCourseRating(course);
  const students = getCourseStudentsCount(course);

  return (
    <div className="rounded-3xl border bg-card p-6 sm:p-8 shadow-2xs">
      <div className="flex flex-col sm:flex-row items-start gap-6">
        <Avatar className="size-20 sm:size-24 border-2 border-primary/20 shrink-0">
          <AvatarImage
            src={avatarUrl}
            alt={instructorName}
            className="object-cover"
          />
          <AvatarFallback className="bg-primary/10 text-primary font-display font-bold text-xl">
            {initials}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">
              Course Mentor
            </p>
            <h3 className="font-display font-extrabold text-2xl text-foreground">
              {instructorName}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-muted-foreground">
            {rating > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Star className="size-4 fill-amber-400 text-amber-400" />
                {rating.toFixed(1)} Course Rating
              </span>
            )}
            {students > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Users className="size-4 text-primary" />
                {students.toLocaleString()} Enrolled Learners
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Award className="size-4 text-cyan-500" />
              Verified Cyber Study Educator
            </span>
          </div>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
            {bio}
          </p>

          <div className="pt-1">
            <Button asChild variant="outline" size="sm">
              <Link
                to={`/courses?q=${encodeURIComponent(instructorName)}`}
              >
                <BookOpen className="size-4" />
                More Courses by {instructorName}
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InstructorTab;
