import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import {
  ArrowRight,
  Loader2,
  Lock,
  ShoppingBag,
  Tag,
  Trash2,
} from "lucide-react";
import { FaCcPaypal, FaCcStripe, FaCreditCard } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import LoadingSpinner from "@/components/common/loadingSpinner";
import {
  useGetCartQuery,
  useRemoveFromCartMutation,
} from "@/services/cartApi";
import { useCreatePaymentOrderMutation } from "@/services/enrollmentApi";
import { removeFromCart as removeFromCartSlice } from "@/store/Slices/cartSlice";
import { COURSE_FALLBACK_IMAGE } from "@/utils/constants";
import {
  getInstructorName,
  getNumericPrice,
  handleCourseImageError,
} from "@/utils/courseHelpers";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { data, isLoading } = useGetCartQuery();
  const [removeFromCartApi] = useRemoveFromCartMutation();
  const [createPaymentOrder] = useCreatePaymentOrderMutation();

  const [removingId, setRemovingId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("paypal");
  const [courseCoupons, setCourseCoupons] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);

  const items = Array.isArray(data)
    ? data
    : Array.isArray(data?.items)
    ? data.items
    : [];

  const totalOriginalPrice = items.reduce((acc, item) => {
    const unitPrice = getNumericPrice(item.price);
    const orig =
      item.originalPrice != null ? getNumericPrice(item.originalPrice) : unitPrice;
    return acc + Math.max(orig, unitPrice) * (item.quantity || 1);
  }, 0);

  const totalPrice = items.reduce(
    (acc, item) => acc + getNumericPrice(item.price) * (item.quantity || 1),
    0
  );

  const totalDiscount = Math.max(0, totalOriginalPrice - totalPrice);

  const handleCouponChange = (courseId, value) => {
    setCourseCoupons((prev) => ({
      ...prev,
      [courseId]: value,
    }));
  };

  const handleRemove = async (courseId) => {
    setRemovingId(courseId);
    try {
      await removeFromCartApi(courseId).unwrap();
      dispatch(removeFromCartSlice(courseId));
      toast.success("Removed from cart");
    } catch (err) {
      toast.error(err?.data?.message || "Could not remove course from cart");
    } finally {
      setRemovingId(null);
    }
  };

  const handleCheckout = async () => {
    if (items.length === 0) return;

    setIsProcessing(true);
    try {
      const paymentData = {
        courseIds: items.map((item) => item.courseId || item.id),
        coupons: {},
        provider: paymentMethod,
      };

      items.forEach((item) => {
        const courseId = item.courseId || item.id;
        const code = courseCoupons[courseId]?.trim();
        if (code) {
          paymentData.coupons[courseId] = code;
        }
      });

      const response = await createPaymentOrder(paymentData).unwrap();

      if (response?.approvalUrl) {
        window.location.href = response.approvalUrl;
      } else if (response?.sessionUrl) {
        window.location.href = response.sessionUrl;
      } else if (response?.checkoutUrl) {
        window.location.href = response.checkoutUrl;
      } else {
        const orderId = response?.orderId || response?.id || "direct";
        navigate(
          `/payment-success?order_id=${encodeURIComponent(
            orderId
          )}&status=success`
        );
      }
    } catch (error) {
      toast.error(
        error?.data?.message ||
          error?.message ||
          "Checkout failed. Please check your coupon or try again."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  if (isLoading) {
    return <LoadingSpinner fullScreen label="Loading shopping cart..." />;
  }

  return (
    <div className="py-10 md:py-14">
      <div className="container max-w-6xl">
        <div className="mb-8">
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl">
            Shopping Cart
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {items.length} {items.length === 1 ? "course" : "courses"} ready for
            enrollment
          </p>
        </div>

        {items.length === 0 ? (
          <div className="rounded-3xl border bg-card p-12 text-center max-w-lg mx-auto my-6">
            <div className="size-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="size-7" />
            </div>
            <h2 className="font-display font-bold text-xl mb-2">
              Your Cart Is Empty
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Explore our catalog and add courses to begin your next learning
              track.
            </p>
            <Button asChild>
              <Link to="/courses">
                Browse Courses
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Cart Items */}
            <div className="lg:col-span-8 space-y-4">
              {items.map((item) => {
                const courseId = item.courseId || item.id;
                const priceNum = getNumericPrice(item.price);
                const origNum =
                  item.originalPrice != null
                    ? getNumericPrice(item.originalPrice)
                    : 0;

                return (
                  <div
                    key={courseId}
                    className="flex flex-col sm:flex-row items-start gap-4 border rounded-2xl p-4 sm:p-5 bg-card shadow-2xs"
                  >
                    <Link
                      to={`/courses/${courseId}`}
                      className="w-full sm:w-40 aspect-video rounded-xl overflow-hidden bg-muted shrink-0 border"
                    >
                      <img
                        src={item.thumbnail || COURSE_FALLBACK_IMAGE}
                        onError={handleCourseImageError}
                        alt={item.title || "Course"}
                        className="size-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 w-full space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <Link to={`/courses/${courseId}`}>
                            <h3 className="font-display font-bold text-base sm:text-lg hover:text-primary transition-colors line-clamp-1">
                              {item.title || "Untitled Course"}
                            </h3>
                          </Link>
                          <p className="text-xs sm:text-sm text-muted-foreground">
                            by {getInstructorName(item.instructor)}
                          </p>
                        </div>

                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          aria-label="Remove from cart"
                          disabled={removingId === courseId}
                          onClick={() => handleRemove(courseId)}
                          className="text-muted-foreground hover:text-destructive shrink-0"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>

                      <div className="flex items-baseline gap-2">
                        <span className="font-display font-extrabold text-lg text-foreground">
                          ${priceNum.toFixed(2)}
                        </span>
                        {origNum > priceNum && (
                          <span className="text-xs text-muted-foreground line-through">
                            ${origNum.toFixed(2)}
                          </span>
                        )}
                      </div>

                      {/* Optional Per-Course Coupon */}
                      <div className="pt-1 max-w-xs">
                        <label
                          htmlFor={`coupon-${courseId}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground mb-1"
                        >
                          <Tag className="size-3" />
                          Promo / Coupon Code
                        </label>
                        <Input
                          type="text"
                          id={`coupon-${courseId}`}
                          value={courseCoupons[courseId] || ""}
                          onChange={(e) =>
                            handleCouponChange(courseId, e.target.value)
                          }
                          placeholder="Enter code (optional)"
                          className="h-9 text-xs font-mono uppercase bg-background"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
              <div className="rounded-3xl border bg-card p-6 shadow-sm space-y-5">
                <h2 className="font-display font-bold text-xl">
                  Order Summary
                </h2>

                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>${totalOriginalPrice.toFixed(2)}</span>
                  </div>
                  {totalDiscount > 0 && (
                    <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-medium">
                      <span>Savings</span>
                      <span>-${totalDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="border-t pt-3 flex justify-between items-baseline">
                    <span className="font-semibold text-base">Total</span>
                    <span className="font-display font-extrabold text-2xl text-foreground">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Payment Method Selection */}
                <div className="space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Select Payment Provider
                  </p>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("paypal")}
                    className={`w-full flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      paymentMethod === "paypal"
                        ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                        : "border-border bg-background hover:bg-accent/50"
                    }`}
                  >
                    <FaCcPaypal className="size-6 text-blue-600 shrink-0" />
                    <span className="text-sm font-medium">PayPal</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("stripe")}
                    className={`w-full flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      paymentMethod === "stripe"
                        ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                        : "border-border bg-background hover:bg-accent/50"
                    }`}
                  >
                    <FaCcStripe className="size-6 text-indigo-500 shrink-0" />
                    <span className="text-sm font-medium">
                      Credit / Debit Card (Stripe)
                    </span>
                  </button>
                </div>

                <Button
                  type="button"
                  size="lg"
                  onClick={handleCheckout}
                  disabled={isProcessing}
                  className="w-full rounded-xl font-semibold"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Processing Order...
                    </>
                  ) : (
                    "Proceed to Checkout"
                  )}
                </Button>

                <div className="flex items-center justify-center gap-3 pt-2 border-t text-xs text-muted-foreground">
                  <Lock className="size-3.5 text-emerald-500" />
                  <span>256-bit SSL encrypted checkout</span>
                  <FaCreditCard className="size-4 opacity-70" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
