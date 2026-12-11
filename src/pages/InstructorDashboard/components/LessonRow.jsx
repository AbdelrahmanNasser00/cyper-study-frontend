import { Link } from "react-router-dom";
import { ArrowDown, ArrowUp, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDurationMinutes } from "@/utils/courseHelpers";

const LessonRow = ({ courseId, lesson, index, onDelete, onReorder, total }) => (
  <tr className="hover:bg-accent/40 transition-colors">
    <td className="py-3 px-3 font-mono text-xs text-muted-foreground">
      {index + 1}
    </td>
    <td className="py-3 px-3 font-medium text-foreground">{lesson.title}</td>
    <td className="py-3 px-3 text-muted-foreground">
      {formatDurationMinutes(lesson.duration) || `${lesson.duration || 0}m`}
    </td>
    <td className="py-3 px-3">
      <div className="flex items-center justify-end gap-1">
        {onReorder && (
          <>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              title="Move lesson up"
              disabled={index <= 0}
              onClick={() => onReorder(index, index - 1)}
            >
              <ArrowUp className="size-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              title="Move lesson down"
              disabled={index >= total - 1}
              onClick={() => onReorder(index, index + 1)}
            >
              <ArrowDown className="size-4" />
            </Button>
          </>
        )}

        <Button asChild variant="ghost" size="icon" title="Edit lesson">
          <Link
            to={`/instructor/courses/${courseId}/edit-video/${lesson.id}`}
          >
            <Pencil className="size-4 text-primary" />
          </Link>
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          title="Delete lesson"
          onClick={() => onDelete(lesson.id)}
        >
          <Trash2 className="size-4 text-destructive" />
        </Button>
      </div>
    </td>
  </tr>
);

export default LessonRow;
