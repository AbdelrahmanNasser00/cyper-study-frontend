import { Link } from "react-router-dom";
import { ArrowRight, Heart, RefreshCw } from "lucide-react";
import WishlistItem from "@/components/common/WishlistItem";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useGetWishlistQuery } from "@/services/wishlistApi";

const WishList = () => {
  const {
    data: wishlistItems = [],
    isLoading,
    error,
    refetch,
  } = useGetWishlistQuery();

  const items = Array.isArray(wishlistItems) ? wishlistItems : [];

  return (
    <div className="py-10 md:py-14">
      <div className="container max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl">
                Saved Wishlist
              </h1>
              {!isLoading && items.length > 0 && (
                <Badge variant="secondary">{items.length}</Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              Courses you&apos;ve bookmarked to enroll in next.
            </p>
          </div>

          <Button asChild variant="outline" size="sm">
            <Link to="/courses">
              Explore More Courses
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        {isLoading && (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex flex-col sm:flex-row gap-4 p-5 border rounded-2xl bg-card"
              >
                <Skeleton className="w-full sm:w-48 aspect-video rounded-xl" />
                <div className="flex-1 space-y-3">
                  <Skeleton className="h-5 w-3/5" />
                  <Skeleton className="h-4 w-2/5" />
                  <Skeleton className="h-5 w-20" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && !isLoading && (
          <div className="rounded-2xl border bg-card p-10 text-center">
            <p className="text-sm text-destructive mb-4">
              {error?.data?.message ||
                "Unable to load your wishlist right now."}
            </p>
            <Button onClick={() => refetch()} variant="outline" size="sm">
              <RefreshCw className="size-4" />
              Try Again
            </Button>
          </div>
        )}

        {!isLoading && !error && items.length === 0 && (
          <div className="rounded-3xl border bg-card p-12 text-center max-w-lg mx-auto my-6">
            <div className="size-14 rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center mx-auto mb-4">
              <Heart className="size-7" />
            </div>
            <h2 className="font-display font-bold text-xl mb-2">
              Your Wishlist Is Empty
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Tap the heart icon on any course card to bookmark courses you want
              to take later.
            </p>
            <Button asChild>
              <Link to="/courses">
                Browse Courses
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        )}

        {!isLoading && !error && items.length > 0 && (
          <div className="space-y-4">
            {items.map((item) => (
              <WishlistItem
                key={`${item.userId || "u"}-${item.courseId || item.id}`}
                wishlistItem={item}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishList;
