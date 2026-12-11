import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import {
  Award,
  CheckCircle2,
  Clock,
  Heart,
  Infinity as InfinityIcon,
  LayoutDashboard,
  PlayCircle,
  ShoppingCart,
  TvMinimalPlay,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useAddToCartMutation, useGetCartQuery } from "@/services/cartApi";
import {
  useAddToWishlistMutation,
  useGetWishlistQuery,
  useRemoveFromWishlistMutation,
} from "@/services/wishlistApi";
import { addToCart } from "@/store/Slices/cartSlice";
import {
  selectIsAuthenticated,
  selectIsInstructor,
  selectIsStudent,
} from "@/store/Slices/authSlice";
import { COURSE_FALLBACK_IMAGE } from "@/utils/constants";
import {
  formatPrice,
  getNumericPrice,
  handleCourseImageError,
} from "@/utils/courseHelpers";

function SmallCardDetails({
  courseId,
  title,
  thumbnail,
  price,
  discountedPrice,
  isEnrolled = false,
  progress,
  lessonsCount = 0,
  durationDisplay = "Self-paced",
}) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isStudent = useSelector(selectIsStudent);
  const isInstructor = useSelector(selectIsInstructor);

  const [addToCartApi, { isLoading: isAddingCart }] = useAddToCartMutation();
  const [addToWishlistApi, { isLoading: isAddingWish }] =
    useAddToWishlistMutation();
  const [removeFromWishlistApi, { isLoading: isRemovingWish }] =
    useRemoveFromWishlistMutation();

  const { data: wishlistData } = useGetWishlistQuery(undefined, {
    skip: !isAuthenticated || !isStudent,
  });

  const { data: cartData } = useGetCartQuery(undefined, {
    skip: !isAuthenticated || !isStudent,
  });

  const wishlistItem = Array.isArray(wishlistData)
    ? wishlistData.find(
        (item) =>
          String(item.courseId) === String(courseId) ||
          String(item.id) === String(courseId)
      )
    : null;
  const isWishlisted = Boolean(wishlistItem);

  const cartItems = Array.isArray(cartData)
    ? cartData
    : Array.isArray(cartData?.items)
    ? cartData.items
    : [];
  const isInCart = cartItems.some(
    (item) => String(item.courseId ?? item.id) === String(courseId)
  );

  const basePrice = getNumericPrice(price);
  const salePrice = getNumericPrice(discountedPrice);
  const hasDiscount = salePrice > 0 && salePrice < basePrice;
  const effectivePrice = hasDiscount ? salePrice : basePrice;

  const progressPercentage = Math.min(
    100,
    Math.max(0, Number(progress?.progressPercentage) || 0)
  );

  const handlePrimaryAction = async () => {
    if (isEnrolled) {
      navigate(`/courses/${courseId}/lesson`);
      return;
    }

    if (!isAuthenticated) {
      toast.info("Sign in to enroll in this course");
      navigate("/login", { state: { from: location } });
      return;
    }

    if (isInstructor) {
      navigate("/instructor/courses");
      return;
    }

    if (isInCart) {
      navigate("/cart");
      return;
    }

    try {
      await addToCartApi(courseId).unwrap();
      dispatch(
        addToCart({
          id: courseId,
          courseId,
          title,
          price: effectivePrice,
          thumbnail: thumbnail || COURSE_FALLBACK_IMAGE,
        })
      );
      toast.success("Course added to your cart");
      navigate("/cart");
    } catch (error) {
      toast.error(error?.data?.message || "Failed to add course to cart");
    }
  };

  const handleWishlistToggle = async () => {
    if (!isAuthenticated) {
      toast.info("Sign in to bookmark courses");
      navigate("/login", { state: { from: location } });
      return;
    }

    if (!isStudent) {
      toast.info("Wishlists are available on student accounts");
      return;
    }

    try {
      if (isWishlisted) {
        const targetId = wishlistItem?.courseId ?? wishlistItem?.id ?? courseId;
        await removeFromWishlistApi(targetId).unwrap();
        toast.success("Removed from wishlist");
      } else {
        await addToWishlistApi({ courseId, title }).unwrap();
        toast.success("Saved to your wishlist");
      }
    } catch (error) {
      toast.error(error?.data?.message || "Could not update wishlist");
    }
  };

  return (
    <div className="rounded-3xl border border-border/80 bg-card text-card-foreground shadow-2xl overflow-hidden">
      {/* Course Preview Image */}
      <div className="relative aspect-video bg-muted overflow-hidden border-b">
        <img
          src={thumbnail || COURSE_FALLBACK_IMAGE}
          onError={handleCourseImageError}
          alt={title}
          className="size-full object-cover"
        />
        {isEnrolled && (
          <div className="absolute inset-0 bg-slate-950/45 flex items-center justify-center">
            <Link
              to={`/courses/${courseId}/lesson`}
              className="inline-flex items-center gap-2 rounded-full bg-white text-slate-950 font-semibold text-sm px-4 py-2 shadow-lg hover:scale-105 transition-transform"
            >
              <PlayCircle className="size-5 text-primary" />
              Resume Course
            </Link>
          </div>
        )}
      </div>

      <div className="p-6 space-y-5">
        {/* Price or Progress Header */}
        {isEnrolled ? (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4" />
                Enrolled
              </span>
              <span className="text-xs font-medium text-muted-foreground">
                {progressPercentage}% complete
              </span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
            {progress?.totalLessons > 0 && (
              <p className="text-xs text-muted-foreground">
                {progress.completedLessons || 0} of {progress.totalLessons}{" "}
                lessons completed
              </p>
            )}
          </div>
        ) : (
          <div className="flex items-baseline gap-3">
            <span className="font-display font-extrabold text-3xl text-foreground">
              {formatPrice(effectivePrice)}
            </span>
            {hasDiscount && (
              <>
                <span className="text-base text-muted-foreground line-through">
                  ${basePrice.toFixed(2)}
                </span>
                <Badge variant="amber">
                  Save {Math.round(((basePrice - salePrice) / basePrice) * 100)}
                  %
                </Badge>
              </>
            )}
          </div>
        )}

        {/* Primary & Secondary CTAs */}
        <div className="space-y-2.5">
          <Button
            type="button"
            size="lg"
            onClick={handlePrimaryAction}
            disabled={isAddingCart}
            className="w-full rounded-xl font-semibold"
          >
            {isEnrolled ? (
              <>
                <PlayCircle className="size-4" />
                {progressPercentage > 0 ? "Continue Learning" : "Start Course"}
              </>
            ) : isInstructor ? (
              <>
                <LayoutDashboard className="size-4" />
                Manage in Instructor Studio
              </>
            ) : isInCart ? (
              <>
                <ShoppingCart className="size-4" />
                Go to Cart
              </>
            ) : (
              <>
                <ShoppingCart className="size-4" />
                {isAddingCart ? "Adding to Cart..." : "Add to Cart"}
              </>
            )}
          </Button>

          {!isEnrolled && !isInstructor && (
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handleWishlistToggle}
              disabled={isAddingWish || isRemovingWish}
              className="w-full rounded-xl"
            >
              <Heart
                className={`size-4 ${
                  isWishlisted ? "fill-rose-500 text-rose-500" : ""
                }`}
              />
              {isWishlisted ? "Saved in Wishlist" : "Save to Wishlist"}
            </Button>
          )}
        </div>

        {/* Included Features */}
        <div className="pt-4 border-t space-y-3 text-xs sm:text-sm">
          <p className="font-semibold text-foreground">This course includes:</p>
          <ul className="space-y-2.5 text-muted-foreground">
            <li className="flex items-center gap-2.5">
              <TvMinimalPlay className="size-4 text-primary shrink-0" />
              <span>
                {lessonsCount > 0
                  ? `${lessonsCount} on-demand video lessons`
                  : "On-demand video curriculum"}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="size-4 text-primary shrink-0" />
              <span>{durationDisplay} structured runtime</span>
            </li>
            <li className="flex items-center gap-2.5">
              <InfinityIcon className="size-4 text-primary shrink-0" />
              <span>Full lifetime access on web &amp; mobile</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Award className="size-4 text-primary shrink-0" />
              <span>Verified Certificate of Completion</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default SmallCardDetails;
