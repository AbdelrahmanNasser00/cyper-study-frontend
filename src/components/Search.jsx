import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  BookOpen,
  Clock,
  Loader2,
  Search as SearchIcon,
  Star,
  Users,
  X,
} from "lucide-react";
import { useLazySearchQuery } from "@/services/searchApi";
import { COURSE_FALLBACK_IMAGE } from "@/utils/constants";
import {
  formatDurationMinutes,
  formatPrice,
  getCourseRating,
  getCourseRatingCount,
  getCourseStudentsCount,
  getInstructorName,
  handleCourseImageError,
} from "@/utils/courseHelpers";

function Search() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  const [triggerSearch, { data: results = [], isFetching, isError }] =
    useLazySearchQuery();

  useEffect(() => {
    const trimmed = searchTerm.trim();
    if (!trimmed) {
      setIsOpen(false);
      return;
    }

    const timer = setTimeout(() => {
      triggerSearch(trimmed);
      setIsOpen(true);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm, triggerSearch]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    setIsOpen(false);
    if (trimmed) {
      navigate(`/courses?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/courses");
    }
  };

  const handleCourseClick = (courseId) => {
    setIsOpen(false);
    setSearchTerm("");
    navigate(`/courses/${courseId}`);
  };

  return (
    <div ref={containerRef} className="relative max-w-2xl mx-auto z-30">
      <form
        onSubmit={handleSubmit}
        className="relative flex items-center rounded-2xl bg-white/95 dark:bg-slate-900/95 p-1.5 shadow-2xl shadow-black/25 ring-1 ring-white/20 focus-within:ring-2 focus-within:ring-cyan-400 transition-all"
      >
        <SearchIcon className="ml-3.5 size-5 text-slate-400 shrink-0" />
        <Input
          type="text"
          placeholder="Search courses, skills, or topics (e.g. Python, UI Design, Security)..."
          value={searchTerm}
          onFocus={() => {
            if (searchTerm.trim()) setIsOpen(true);
          }}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border-0 bg-transparent dark:bg-transparent shadow-none focus-visible:ring-0 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-sm sm:text-base h-11 px-3"
        />
        {searchTerm && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setSearchTerm("");
              setIsOpen(false);
            }}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="size-4" />
          </button>
        )}
        <Button
          type="submit"
          size="default"
          className="rounded-xl px-5 h-11 font-semibold shrink-0"
        >
          Search
        </Button>
      </form>

      {isOpen && searchTerm.trim() && (
        <div className="absolute left-0 right-0 mt-2.5 bg-popover text-popover-foreground rounded-2xl shadow-2xl border border-border overflow-hidden text-left">
          {isFetching && (
            <div className="p-6 flex items-center justify-center gap-2.5 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin text-primary" />
              Searching catalog...
            </div>
          )}

          {isError && !isFetching && (
            <div className="p-6 text-center text-sm text-destructive">
              Unable to search right now. Press Enter to browse all courses.
            </div>
          )}

          {!isFetching && !isError && results.length > 0 && (
            <>
              <div className="divide-y divide-border max-h-96 overflow-y-auto">
                {results.map((course) => {
                  const rating = getCourseRating(course);
                  const ratingCount = getCourseRatingCount(course);
                  const students = getCourseStudentsCount(course);
                  const durationLabel =
                    typeof course.duration === "string" &&
                    course.duration.includes("h")
                      ? course.duration
                      : formatDurationMinutes(course.duration);

                  return (
                    <button
                      type="button"
                      key={course.id}
                      onClick={() => handleCourseClick(course.id)}
                      className="w-full p-3.5 sm:p-4 hover:bg-accent/60 transition-colors flex items-center gap-3.5 text-left cursor-pointer"
                    >
                      <img
                        src={course.thumbnail || COURSE_FALLBACK_IMAGE}
                        onError={handleCourseImageError}
                        alt={course.title}
                        className="w-20 sm:w-28 aspect-video object-cover rounded-lg shrink-0 border"
                      />

                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm sm:text-base text-foreground line-clamp-1">
                          {course.title}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-0.5 truncate">
                          by {getInstructorName(course.instructor)}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-xs text-muted-foreground">
                          {rating > 0 && (
                            <span className="inline-flex items-center gap-1 font-medium text-foreground">
                              <Star className="size-3.5 fill-amber-400 text-amber-400" />
                              {rating.toFixed(1)}
                              {ratingCount > 0 && (
                                <span className="text-muted-foreground font-normal">
                                  ({ratingCount})
                                </span>
                              )}
                            </span>
                          )}

                          {students > 0 && (
                            <span className="inline-flex items-center gap-1">
                              <Users className="size-3.5" />
                              {students.toLocaleString()}
                            </span>
                          )}

                          {durationLabel && (
                            <span className="inline-flex items-center gap-1">
                              <Clock className="size-3.5" />
                              {durationLabel}
                            </span>
                          )}

                          {course.lessonsCount > 0 && (
                            <span className="inline-flex items-center gap-1">
                              <BookOpen className="size-3.5" />
                              {course.lessonsCount} lessons
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="shrink-0 text-right pl-2">
                        <span className="font-bold text-sm sm:text-base text-primary">
                          {formatPrice(course.price)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="border-t bg-muted/40 px-4 py-2.5 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  Showing {results.length} matching{" "}
                  {results.length === 1 ? "course" : "courses"}
                </span>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline cursor-pointer"
                >
                  View all in catalog
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            </>
          )}

          {!isFetching && !isError && results.length === 0 && (
            <div className="p-6 text-center space-y-2">
              <p className="text-sm font-medium text-foreground">
                No courses matched &ldquo;{searchTerm.trim()}&rdquo;
              </p>
              <p className="text-xs text-muted-foreground">
                Try broader keywords or explore our full course catalog.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Search;
