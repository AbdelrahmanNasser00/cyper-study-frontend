import { MessageSquare, Star } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddReviewMutation,
  useGetCourseReviewsQuery,
} from "@/services/reviewsApi";
import {
  getCourseRating,
  getCourseRatingCount,
  getUserInitials,
} from "@/utils/courseHelpers";
import { ReviewDialog } from "./ReviewDialog";

function ReviewTab({ course }) {
  const courseId = course?.id;
  const {
    data: reviewsData,
    isLoading,
    refetch,
  } = useGetCourseReviewsQuery(courseId, {
    skip: !courseId,
  });
  const [addReview] = useAddReviewMutation();

  const reviews = Array.isArray(reviewsData) ? reviewsData : [];

  const totalCount =
    reviews.length > 0 ? reviews.length : getCourseRatingCount(course);

  const computedAvg =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) /
        reviews.length
      : getCourseRating(course);

  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r) => Math.round(Number(r.rating)) === star)
      .length;
    const pct =
      reviews.length > 0
        ? Math.min(100, Math.round((count / reviews.length) * 100))
        : 0;
    return { star, count, pct };
  });

  const handleReviewSubmit = async ({ rating, comment }) => {
    try {
      await addReview({
        courseId,
        rating,
        comment,
      }).unwrap();
      toast.success("Thank you! Your review has been published.");
      refetch();
      return true;
    } catch (error) {
      toast.error(
        error?.data?.message ||
          "Could not submit review. You may have already reviewed this course."
      );
      return false;
    }
  };

  return (
    <div className="rounded-3xl border bg-card p-6 sm:p-8 shadow-2xs space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-5">
        <div>
          <h3 className="font-display font-bold text-xl sm:text-2xl">
            Student Reviews
          </h3>
          <p className="text-sm text-muted-foreground mt-0.5">
            Verified feedback from learners enrolled in this course
          </p>
        </div>

        {course?.isEnrolled && <ReviewDialog onSubmit={handleReviewSubmit} />}
      </div>

      {/* Rating Summary Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center rounded-2xl border bg-background/50 p-6">
        <div className="md:col-span-4 text-center md:border-r md:pr-6">
          <p className="font-display font-extrabold text-5xl text-foreground">
            {computedAvg.toFixed(1)}
          </p>
          <div className="flex justify-center gap-1 my-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`size-4 ${
                  star <= Math.round(computedAvg)
                    ? "fill-amber-400 text-amber-400"
                    : "text-muted-foreground/30"
                }`}
              />
            ))}
          </div>
          <p className="text-xs font-medium text-muted-foreground">
            Based on {totalCount.toLocaleString()}{" "}
            {totalCount === 1 ? "review" : "reviews"}
          </p>
        </div>

        <div className="md:col-span-8 space-y-2.5">
          {ratingDistribution.map(({ star, pct }) => (
            <div key={star} className="flex items-center gap-3 text-xs">
              <span className="w-12 font-medium flex items-center gap-1 shrink-0">
                {star} <Star className="size-3 fill-amber-400 text-amber-400" />
              </span>
              <Progress value={pct} className="h-2 flex-1" />
              <span className="w-9 text-right text-muted-foreground tabular-nums">
                {pct}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews List */}
      {isLoading ? (
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="p-5 border rounded-2xl space-y-3">
              <div className="flex items-center gap-3">
                <Skeleton className="size-10 rounded-full" />
                <Skeleton className="h-4 w-32" />
              </div>
              <Skeleton className="h-4 w-4/5" />
            </div>
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <div className="py-10 text-center text-muted-foreground">
          <MessageSquare className="size-8 mx-auto mb-3 opacity-40" />
          <p className="text-sm font-medium">
            No written reviews yet.{" "}
            {course?.isEnrolled
              ? "Be the first to share your feedback!"
              : "Enroll to leave the first review."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => {
            const reviewerName =
              [review.User?.firstname, review.User?.lastname]
                .filter(Boolean)
                .join(" ")
                .trim() || "Verified Student";
            const initials = getUserInitials(review.User);
            const dateStr = review.createdAt
              ? new Date(review.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })
              : "";

            return (
              <div
                key={review.id}
                className="p-5 rounded-2xl border bg-background/40 space-y-3"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-10 border">
                      <AvatarImage
                        src={review.User?.profilePicture || ""}
                        alt={reviewerName}
                        className="object-cover"
                      />
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-sm text-foreground">
                        {reviewerName}
                      </p>
                      {dateStr && (
                        <p className="text-xs text-muted-foreground">
                          {dateStr}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5 shrink-0">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`size-3.5 ${
                          star <= Math.round(Number(review.rating) || 0)
                            ? "fill-amber-400 text-amber-400"
                            : "text-muted-foreground/25"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {review.comment && (
                  <p className="text-sm text-foreground/90 leading-relaxed whitespace-pre-line">
                    {review.comment}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ReviewTab;
