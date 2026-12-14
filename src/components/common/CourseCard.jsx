import { Link, useNavigate } from "react-router-dom";
import { Star, Heart, Users, Sparkles } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import {
  useGetWishlistQuery,
  useAddToWishlistMutation,
  useRemoveFromWishlistMutation,
} from "@/services/wishlistApi";
import {
  selectIsAuthenticated,
  selectIsStudent,
} from "@/store/Slices/authSlice";
import { toggleItem } from "@/store/Slices/wishListSlice";
import { COURSE_FALLBACK_IMAGE } from "@/utils/constants";
import {
  formatPrice,
  getCategoryLabel,
  getCourseRating,
  getCourseRatingCount,
  getCourseStudentsCount,
  getInstructorName,
  getUserInitials,
  handleCourseImageError,
} from "@/utils/courseHelpers";

const CourseCard = ({
  id,
  title,
  instructor,
  thumbnail,
  price,
  averageRating,
  rating,
  ratingCount,
  totalRatings,
  level,
  bestseller = false,
  isBestseller = false,
  category,
  categoryId,
  studentsCount,
  totalStudents,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isStudent = useSelector(selectIsStudent);

  const { data: wishlistData, isLoading: wishlistLoading } =
    useGetWishlistQuery(undefined, {
      skip: !isAuthenticated || !isStudent,
    });
  const [addToWishlist, { isLoading: isAdding }] = useAddToWishlistMutation();
  const [removeFromWishlist, { isLoading: isRemoving }] =
    useRemoveFromWishlistMutation();

  const wishlistItem = Array.isArray(wishlistData)
    ? wishlistData.find(
        (item) =>
          String(item.courseId) === String(id) || String(item.id) === String(id)
      )
    : null;
  const isWishlisted = Boolean(wishlistItem);

  const instructorName = getInstructorName(instructor);
  const instructorInitials = getUserInitials(instructor);
  const numericRating = getCourseRating({ averageRating, rating });
  const numericRatingCount = getCourseRatingCount({ ratingCount, totalRatings });
  const numericStudents = getCourseStudentsCount({
    studentsCount,
    totalStudents,
  });
  const categoryLabel = getCategoryLabel(category, categoryId);
  const finalBestseller = bestseller || isBestseller;
  const finalThumbnail = thumbnail || COURSE_FALLBACK_IMAGE;

  const courseData = {
    id,
    courseId: id,
    title,
    instructor,
    thumbnail: finalThumbnail,
    price,
    averageRating: numericRating,
    ratingCount: numericRatingCount,
    level,
    category: categoryLabel,
    studentsCount: numericStudents,
  };

  const handleWishlistToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.info("Please sign in to save courses to your wishlist");
      navigate("/login");
      return;
    }

    if (!isStudent) {
      toast.info("Wishlists are available on student accounts");
      return;
    }

    try {
      dispatch(toggleItem(courseData));

      if (isWishlisted) {
        const targetId = wishlistItem?.courseId ?? wishlistItem?.id ?? id;
        await removeFromWishlist(targetId).unwrap();
        toast.success("Removed from wishlist");
      } else {
        await addToWishlist({ courseId: id }).unwrap();
        toast.success("Saved to wishlist");
      }
    } catch (error) {
      dispatch(toggleItem(courseData));
      toast.error(error?.data?.message || "Failed to update wishlist");
    }
  };

  return (
    <article className="group flex flex-col rounded-2xl border border-border/80 bg-card text-card-foreground overflow-hidden shadow-xs hover:shadow-xl hover:shadow-primary/5 hover:border-primary/30 hover:-translate-y-1 transition-all duration-300">
      {/* Thumbnail */}
      <div className="relative overflow-hidden bg-muted aspect-video">
        <Link to={`/courses/${id}`} className="block size-full">
          <img
            src={finalThumbnail}
            onError={handleCourseImageError}
            alt={title}
            loading="lazy"
            className="size-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Top Overlays */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
          {finalBestseller && (
            <Badge className="bg-amber-400 text-slate-950 border-0 font-semibold shadow-sm">
              <Sparkles className="size-3" />
              Bestseller
            </Badge>
          )}
          {categoryLabel && (
            <Badge
              variant="secondary"
              className="bg-slate-950/70 text-white backdrop-blur-md border-white/10"
            >
              {categoryLabel}
            </Badge>
          )}
        </div>

        {/* Wishlist Button */}
        {(!isAuthenticated || isStudent) && (
          <Button
            type="button"
            onClick={handleWishlistToggle}
            variant="ghost"
            size="icon"
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Save to wishlist"
            }
            className="absolute top-2.5 right-2.5 size-8 rounded-full bg-white/85 dark:bg-slate-900/85 backdrop-blur-md hover:bg-white dark:hover:bg-slate-900 shadow-sm"
            disabled={isAdding || isRemoving || wishlistLoading}
          >
            <Heart
              className={`size-4 transition-colors ${
                isWishlisted
                  ? "fill-rose-500 text-rose-500"
                  : "text-slate-700 dark:text-slate-200"
              }`}
            />
          </Button>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 mb-2">
          {level ? (
            <span className="text-[11px] font-semibold uppercase tracking-wider text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
              {level}
            </span>
          ) : (
            <span />
          )}

          {numericStudents > 0 && (
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Users className="size-3.5" />
              {numericStudents.toLocaleString()}
            </span>
          )}
        </div>

        <Link to={`/courses/${id}`} className="block mb-2">
          <h3 className="font-display font-bold text-base sm:text-lg leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
        </Link>

        {/* Instructor */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
          <span className="size-5 rounded-full bg-secondary text-secondary-foreground font-semibold text-[10px] flex items-center justify-center shrink-0">
            {instructorInitials}
          </span>
          <span className="truncate">{instructorName}</span>
        </div>

        {/* Footer: Rating & Price */}
        <div className="mt-auto pt-3 border-t border-border/60 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Star className="size-4 fill-amber-400 text-amber-400" />
            <span className="text-sm font-bold">
              {numericRating.toFixed(1)}
            </span>
            <span className="text-xs text-muted-foreground">
              ({numericRatingCount.toLocaleString()})
            </span>
          </div>

          <span className="font-display font-extrabold text-lg text-foreground">
            {formatPrice(price)}
          </span>
        </div>
      </div>
    </article>
  );
};

export default CourseCard;
