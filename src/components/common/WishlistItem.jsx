import { Link } from "react-router-dom";
import { ShoppingCart, Star, Trash2 } from "lucide-react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";
import { useGetCourseByIdQuery } from "@/services/coursesApi";
import { useRemoveFromWishlistMutation } from "@/services/wishlistApi";
import { useAddToCartMutation } from "@/services/cartApi";
import { addToCart } from "@/store/Slices/cartSlice";
import { COURSE_FALLBACK_IMAGE } from "@/utils/constants";
import {
  formatPrice,
  getCourseRating,
  getInstructorName,
  getNumericPrice,
  handleCourseImageError,
} from "@/utils/courseHelpers";

const WishlistItem = ({ wishlistItem, onRemove }) => {
  const dispatch = useDispatch();
  const targetCourseId = wishlistItem?.courseId ?? wishlistItem?.id;

  const [removeFromWishlist, { isLoading: isRemoving }] =
    useRemoveFromWishlistMutation();
  const [addToCartApi, { isLoading: isAddingToCart }] = useAddToCartMutation();

  const {
    data: course,
    isLoading,
    error,
  } = useGetCourseByIdQuery(targetCourseId, {
    skip: !targetCourseId,
  });

  const handleRemove = async () => {
    try {
      await removeFromWishlist(targetCourseId).unwrap();
      toast.success("Removed from wishlist");
      onRemove?.();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to remove item");
    }
  };

  const handleAddToCart = async () => {
    if (!course) return;
    try {
      await addToCartApi(course.id).unwrap();
      dispatch(
        addToCart({
          id: course.id,
          courseId: course.id,
          title: course.title,
          price: getNumericPrice(course.price),
          thumbnail: course.thumbnail || COURSE_FALLBACK_IMAGE,
        })
      );
      toast.success("Added to your cart");
    } catch (err) {
      toast.error(err?.data?.message || "Course could not be added to cart");
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col sm:flex-row gap-4 p-4 border rounded-2xl bg-card">
        <Skeleton className="w-full sm:w-44 aspect-video rounded-xl" />
        <div className="flex-1 space-y-2.5">
          <Skeleton className="h-5 w-3/5" />
          <Skeleton className="h-4 w-2/5" />
          <Skeleton className="h-4 w-24" />
        </div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="flex items-center justify-between p-4 border border-destructive/30 rounded-2xl bg-destructive/5">
        <p className="text-sm text-destructive">
          Unable to load this saved course.
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRemove}
          disabled={isRemoving}
        >
          Remove
        </Button>
      </div>
    );
  }

  const rating = getCourseRating(course);

  return (
    <div className="group flex flex-col sm:flex-row items-start sm:items-center gap-5 p-4 sm:p-5 border rounded-2xl bg-card hover:border-primary/30 hover:shadow-md transition-all">
      <Link
        to={`/courses/${course.id}`}
        className="w-full sm:w-48 aspect-video rounded-xl overflow-hidden bg-muted shrink-0 border"
      >
        <img
          src={course.thumbnail || COURSE_FALLBACK_IMAGE}
          onError={handleCourseImageError}
          alt={course.title}
          className="size-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </Link>

      <div className="flex-1 min-w-0 space-y-1.5">
        <Link to={`/courses/${course.id}`}>
          <h3 className="font-display font-bold text-lg text-foreground hover:text-primary transition-colors line-clamp-1">
            {course.title}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground">
          by {getInstructorName(course.instructor)}
        </p>
        <div className="flex items-center gap-3 pt-1">
          {rating > 0 && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold">
              <Star className="size-3.5 fill-amber-400 text-amber-400" />
              {rating.toFixed(1)}
            </span>
          )}
          <span className="font-display font-extrabold text-lg text-primary">
            {formatPrice(course.price)}
          </span>
        </div>
      </div>

      <div className="flex sm:flex-col items-center sm:items-end gap-2 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0">
        <Button
          onClick={handleAddToCart}
          disabled={isAddingToCart}
          size="sm"
          className="flex-1 sm:flex-initial sm:w-36"
        >
          <ShoppingCart className="size-4" />
          {isAddingToCart ? "Adding..." : "Add to Cart"}
        </Button>
        <Button
          onClick={handleRemove}
          disabled={isRemoving}
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:text-destructive sm:w-36"
        >
          <Trash2 className="size-4" />
          {isRemoving ? "Removing..." : "Remove"}
        </Button>
      </div>
    </div>
  );
};

export default WishlistItem;
