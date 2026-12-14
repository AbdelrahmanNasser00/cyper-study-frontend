import React from "react";
import { Link } from "react-router-dom";
import { BarChart3, Eye, EyeOff, Pencil, Star, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { COURSE_FALLBACK_IMAGE } from "@/utils/constants";
import {
  formatPrice,
  getCourseRating,
  handleCourseImageError,
} from "@/utils/courseHelpers";

const CourseRow = ({ course, onEdit, onDelete, onToggleStatus }) => {
  const rating = getCourseRating(course);

  return (
    <tr className="hover:bg-accent/40 transition-colors">
      <td className="py-3.5 px-3">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={course.thumbnail || COURSE_FALLBACK_IMAGE}
            onError={handleCourseImageError}
            alt={course.title}
            className="w-14 aspect-video rounded-lg object-cover border shrink-0 bg-muted"
          />
          <div className="min-w-0">
            <Link
              to={`/instructor/courses/${course.id}`}
              className="font-semibold text-foreground hover:text-primary transition-colors line-clamp-1"
            >
              {course.title}
            </Link>
            {course.level && (
              <span className="text-xs text-muted-foreground capitalize">
                {course.level}
              </span>
            )}
          </div>
        </div>
      </td>

      <td className="py-3.5 px-3 tabular-nums">
        {Number(course.students ?? course.studentsCount ?? 0).toLocaleString()}
      </td>

      <td className="py-3.5 px-3">
        {rating > 0 ? (
          <span className="inline-flex items-center gap-1 font-medium">
            <Star className="size-3.5 fill-amber-400 text-amber-400" />
            {rating.toFixed(1)}
          </span>
        ) : (
          <span className="text-muted-foreground">—</span>
        )}
      </td>

      <td className="py-3.5 px-3">
        {course.isPublished ? (
          <Badge variant="success">Published</Badge>
        ) : (
          <Badge variant="amber">Draft</Badge>
        )}
      </td>

      <td className="py-3.5 px-3 font-semibold tabular-nums">
        {formatPrice(course.price)}
      </td>

      <td className="py-3.5 px-3">
        <div className="flex items-center justify-end gap-1">
          <Button
            asChild
            variant="ghost"
            size="icon"
            title="Manage lessons & performance"
          >
            <Link to={`/instructor/courses/${course.id}`}>
              <BarChart3 className="size-4 text-primary" />
            </Link>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            title="Edit course details"
            onClick={() => onEdit(course.id)}
          >
            <Pencil className="size-4 text-muted-foreground hover:text-foreground" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            title={course.isPublished ? "Unpublish course" : "Publish course"}
            onClick={() => onToggleStatus(course.id)}
          >
            {course.isPublished ? (
              <EyeOff className="size-4 text-amber-500" />
            ) : (
              <Eye className="size-4 text-emerald-500" />
            )}
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            title="Delete course"
            onClick={() => onDelete(course.id)}
          >
            <Trash2 className="size-4 text-destructive" />
          </Button>
        </div>
      </td>
    </tr>
  );
};

export default CourseRow;
