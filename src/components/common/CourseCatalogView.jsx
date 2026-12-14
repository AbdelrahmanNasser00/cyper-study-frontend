import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  BookOpen,
  ChevronRight,
  RefreshCw,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import CourseCard from "@/components/common/CourseCard";
import LoadingSpinner from "@/components/common/loadingSpinner";
import { COURSE_LEVELS } from "@/utils/constants";
import {
  getCourseRating,
  getCourseStudentsCount,
  getInstructorName,
  getNumericPrice,
} from "@/utils/courseHelpers";

const RATING_THRESHOLDS = [4.5, 4.0, 3.5, 3.0];

export function CourseCatalogView({
  title,
  description,
  breadcrumbs = [],
  courses = [],
  isLoading = false,
  error = null,
  onRetry,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [keyword, setKeyword] = useState(initialQuery);
  const [sortBy, setSortBy] = useState("popular");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedRatings, setSelectedRatings] = useState([]);
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [selectedPriceTypes, setSelectedPriceTypes] = useState([]);

  useEffect(() => {
    setKeyword(searchParams.get("q") || "");
  }, [searchParams]);

  const maxCatalogPrice = useMemo(() => {
    if (!Array.isArray(courses) || courses.length === 0) return 500;
    const highest = Math.max(
      ...courses.map((c) => getNumericPrice(c?.price)),
      500
    );
    return Math.ceil(highest / 50) * 50;
  }, [courses]);

  const [priceCeiling, setPriceCeiling] = useState(null);
  const [minPrice, setMinPrice] = useState(0);

  const activeMaxPrice =
    priceCeiling != null ? Math.min(priceCeiling, maxCatalogPrice) : maxCatalogPrice;

  const hasActiveFilters =
    keyword.trim().length > 0 ||
    selectedRatings.length > 0 ||
    selectedLevels.length > 0 ||
    selectedPriceTypes.length > 0 ||
    minPrice > 0 ||
    (priceCeiling != null && priceCeiling < maxCatalogPrice);

  const filteredCourses = useMemo(() => {
    if (!Array.isArray(courses)) return [];
    const needle = keyword.trim().toLowerCase();

    const filtered = courses.filter((course) => {
      if (needle) {
        const titleMatch = course.title?.toLowerCase().includes(needle);
        const descMatch = course.description?.toLowerCase().includes(needle);
        const instMatch = getInstructorName(course.instructor, "")
          .toLowerCase()
          .includes(needle);
        if (!titleMatch && !descMatch && !instMatch) return false;
      }

      const ratingVal = getCourseRating(course);
      const matchesRating =
        selectedRatings.length === 0 ||
        selectedRatings.some((minR) => ratingVal >= minR);

      const matchesLevel =
        selectedLevels.length === 0 ||
        selectedLevels.some(
          (lvl) =>
            course.level &&
            course.level.toLowerCase().trim() === lvl.toLowerCase().trim()
        );

      const numericPrice = getNumericPrice(course.price);
      const matchesPriceType =
        selectedPriceTypes.length === 0 ||
        (selectedPriceTypes.includes("free") && numericPrice === 0) ||
        (selectedPriceTypes.includes("paid") && numericPrice > 0);

      const matchesPriceRange =
        numericPrice >= minPrice && numericPrice <= activeMaxPrice;

      return (
        matchesRating && matchesLevel && matchesPriceType && matchesPriceRange
      );
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "rating") {
        return getCourseRating(b) - getCourseRating(a);
      }
      if (sortBy === "price-asc") {
        return getNumericPrice(a.price) - getNumericPrice(b.price);
      }
      if (sortBy === "price-desc") {
        return getNumericPrice(b.price) - getNumericPrice(a.price);
      }
      return getCourseStudentsCount(b) - getCourseStudentsCount(a);
    });
  }, [
    courses,
    keyword,
    selectedRatings,
    selectedLevels,
    selectedPriceTypes,
    minPrice,
    activeMaxPrice,
    sortBy,
  ]);

  const toggleInList = (setter, value) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const resetFilters = () => {
    setKeyword("");
    setSelectedRatings([]);
    setSelectedLevels([]);
    setSelectedPriceTypes([]);
    setMinPrice(0);
    setPriceCeiling(null);
    if (searchParams.has("q")) {
      const next = new URLSearchParams(searchParams);
      next.delete("q");
      setSearchParams(next, { replace: true });
    }
  };

  if (isLoading) {
    return <LoadingSpinner fullScreen label="Loading course catalog..." />;
  }

  return (
    <div className="pb-20">
      {/* Page Hero Banner */}
      <section className="relative bg-hero-mesh text-white py-14 md:py-18 overflow-hidden">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        <div className="container relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-300 mb-4"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5">
                <ChevronRight className="size-3.5 opacity-60" />
                {crumb.to ? (
                  <Link
                    to={crumb.to}
                    className="hover:text-white transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight mb-3">
                {title}
              </h1>
              <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed">
                {description}
              </p>
            </div>
            <Badge className="w-fit bg-white/15 text-white border-white/20 backdrop-blur-md px-3.5 py-1.5 text-xs sm:text-sm">
              {courses?.length || 0}{" "}
              {courses?.length === 1 ? "Course" : "Courses"} Available
            </Badge>
          </div>
        </div>
      </section>

      {/* Main Catalog Controls & Grid */}
      <div className="container mt-8">
        {error ? (
          <div className="rounded-2xl border bg-card p-12 text-center max-w-lg mx-auto my-10">
            <div className="size-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
              <BookOpen className="size-6" />
            </div>
            <h2 className="font-display font-bold text-xl mb-2">
              Unable to Load Courses
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              We couldn&apos;t reach the course catalog right now. Please check
              your connection or try again.
            </p>
            {onRetry && (
              <Button onClick={onRetry} variant="outline">
                <RefreshCw className="size-4" />
                Retry
              </Button>
            )}
          </div>
        ) : (
          <>
            {/* Toolbar */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 p-4 rounded-2xl border bg-card shadow-2xs mb-8">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
                <Button
                  type="button"
                  variant={showFilters ? "default" : "outline"}
                  onClick={() => setShowFilters((prev) => !prev)}
                  className="shrink-0"
                >
                  <SlidersHorizontal className="size-4" />
                  {showFilters ? "Hide Filters" : "Filters"}
                </Button>

                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="Filter by title, topic, or instructor..."
                    className="pl-9 pr-8 bg-background h-10"
                  />
                  {keyword && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => setKeyword("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      <X className="size-4" />
                    </button>
                  )}
                </div>

                {hasActiveFilters && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={resetFilters}
                    className="text-muted-foreground hover:text-foreground shrink-0"
                  >
                    <RotateCcw className="size-3.5" />
                    Reset
                  </Button>
                )}
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3">
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  Showing{" "}
                  <strong className="text-foreground">
                    {filteredCourses.length}
                  </strong>{" "}
                  of {courses.length}
                </span>
                <select
                  aria-label="Sort courses"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring/40"
                >
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-start gap-8">
              {/* Filter Sidebar */}
              {showFilters && (
                <aside className="w-full lg:w-72 shrink-0 rounded-2xl border bg-card p-6 shadow-xs space-y-7 lg:sticky lg:top-24">
                  <div className="flex items-center justify-between border-b pb-3">
                    <h3 className="font-display font-bold text-base">
                      Filter Courses
                    </h3>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="text-xs font-medium text-primary hover:underline cursor-pointer"
                      >
                        Clear all
                      </button>
                    )}
                  </div>

                  {/* Ratings */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                      Minimum Rating
                    </h4>
                    <div className="space-y-2.5">
                      {RATING_THRESHOLDS.map((rating) => (
                        <div key={rating} className="flex items-center gap-2.5">
                          <Checkbox
                            id={`rating-${rating}`}
                            checked={selectedRatings.includes(rating)}
                            onCheckedChange={() =>
                              toggleInList(setSelectedRatings, rating)
                            }
                          />
                          <Label
                            htmlFor={`rating-${rating}`}
                            className="flex items-center gap-2 cursor-pointer text-sm font-normal"
                          >
                            <span className="inline-flex items-center gap-0.5">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  className={`size-3.5 ${
                                    star <= Math.round(rating)
                                      ? "text-amber-400 fill-amber-400"
                                      : "text-muted-foreground/30"
                                  }`}
                                />
                              ))}
                            </span>
                            <span>{rating.toFixed(1)} &amp; up</span>
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Level */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                      Difficulty Level
                    </h4>
                    <div className="space-y-2.5">
                      {COURSE_LEVELS.map((level) => (
                        <div key={level} className="flex items-center gap-2.5">
                          <Checkbox
                            id={`level-${level}`}
                            checked={selectedLevels.includes(level)}
                            onCheckedChange={() =>
                              toggleInList(setSelectedLevels, level)
                            }
                          />
                          <Label
                            htmlFor={`level-${level}`}
                            className="capitalize cursor-pointer text-sm font-normal"
                          >
                            {level}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pricing Tier */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                      Price Tier
                    </h4>
                    <div className="space-y-2.5">
                      {["free", "paid"].map((priceType) => (
                        <div
                          key={priceType}
                          className="flex items-center gap-2.5"
                        >
                          <Checkbox
                            id={`price-${priceType}`}
                            checked={selectedPriceTypes.includes(priceType)}
                            onCheckedChange={() =>
                              toggleInList(setSelectedPriceTypes, priceType)
                            }
                          />
                          <Label
                            htmlFor={`price-${priceType}`}
                            className="capitalize cursor-pointer text-sm font-normal"
                          >
                            {priceType}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price Range Slider */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Price Range
                      </h4>
                      <span className="text-xs font-semibold text-foreground">
                        ${minPrice} – ${activeMaxPrice}
                      </span>
                    </div>
                    <Slider
                      value={[minPrice, activeMaxPrice]}
                      onValueChange={([newMin, newMax]) => {
                        setMinPrice(newMin);
                        setPriceCeiling(newMax);
                      }}
                      min={0}
                      max={maxCatalogPrice}
                      step={5}
                      className="my-4"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>$0</span>
                      <span>${maxCatalogPrice}</span>
                    </div>
                  </div>
                </aside>
              )}

              {/* Courses Grid */}
              <div className="flex-1 w-full min-w-0">
                {filteredCourses.length === 0 ? (
                  <div className="rounded-2xl border bg-card p-12 text-center">
                    <div className="size-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                      <Search className="size-6" />
                    </div>
                    <h3 className="font-display font-bold text-xl mb-2">
                      {courses.length === 0
                        ? "No Courses Published Yet"
                        : "No Matching Courses Found"}
                    </h3>
                    <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">
                      {courses.length === 0
                        ? "New courses in this track are currently being prepared. Explore other categories in the meantime."
                        : "Try broadening your search keywords or resetting the active filters."}
                    </p>
                    {hasActiveFilters ? (
                      <Button onClick={resetFilters} variant="outline">
                        <RotateCcw className="size-4" />
                        Reset All Filters
                      </Button>
                    ) : (
                      <Button asChild>
                        <Link to="/courses">Explore All Courses</Link>
                      </Button>
                    )}
                  </div>
                ) : (
                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 ${
                      showFilters
                        ? "xl:grid-cols-3"
                        : "lg:grid-cols-3 xl:grid-cols-4"
                    } gap-6`}
                  >
                    {filteredCourses.map((course) => (
                      <CourseCard key={course.id} {...course} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CourseCatalogView;
