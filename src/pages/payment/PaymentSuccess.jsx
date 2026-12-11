import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { ArrowRight, CheckCircle2, Loader2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLazyVerifyPaymentQuery } from "@/services/enrollmentApi";
import { clearCart } from "@/store/Slices/cartSlice";
import { baseApi } from "@/services/baseApi";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [triggerVerify] = useLazyVerifyPaymentQuery();

  const [verificationStatus, setVerificationStatus] = useState("verifying");
  const [orderDetails, setOrderDetails] = useState(null);

  useEffect(() => {
    let active = true;

    const finalizeSuccess = (details) => {
      if (!active) return;
      setOrderDetails(details);
      setVerificationStatus("success");
      dispatch(clearCart());
      dispatch(baseApi.util.invalidateTags(["Cart", "Enrollments"]));
    };

    const verifyOrder = async () => {
      try {
        const orderId =
          searchParams.get("order_id") || searchParams.get("orderId");
        const status = searchParams.get("status");
        const token =
          searchParams.get("token") ||
          searchParams.get("session_id") ||
          searchParams.get("paymentId");

        if (status === "success") {
          finalizeSuccess({
            orderId: orderId || "Completed",
            status: "Confirmed",
          });
          return;
        }

        if (token || orderId) {
          const res = await triggerVerify({ token, orderId }).unwrap();
          finalizeSuccess({
            orderId: res?.orderId || orderId || token,
            status: res?.status || "Confirmed",
          });
          return;
        }

        // Direct fallback for zero-cost / 100%-discount enrollments
        finalizeSuccess({
          orderId: "Enrollment Confirmed",
          status: "Confirmed",
        });
      } catch {
        if (active) setVerificationStatus("error");
      }
    };

    verifyOrder();
    return () => {
      active = false;
    };
  }, [searchParams, triggerVerify, dispatch]);

  if (verificationStatus === "verifying") {
    return (
      <div className="min-h-[70dvh] flex items-center justify-center p-4">
        <div className="text-center max-w-md rounded-3xl border bg-card p-10 shadow-sm">
          <Loader2 className="size-11 animate-spin mx-auto text-primary mb-4" />
          <h2 className="font-display text-xl font-bold mb-2">
            Confirming Your Enrollment...
          </h2>
          <p className="text-sm text-muted-foreground">
            Please wait a moment while we finalize your course access.
          </p>
        </div>
      </div>
    );
  }

  if (verificationStatus === "error") {
    return (
      <div className="min-h-[70dvh] flex items-center justify-center p-4">
        <div className="text-center max-w-md w-full rounded-3xl border bg-card p-8 sm:p-10 shadow-sm">
          <div className="size-14 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center mx-auto mb-4">
            <XCircle className="size-8" />
          </div>
          <h2 className="font-display text-2xl font-extrabold mb-2">
            Payment Verification Failed
          </h2>
          <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
            We couldn&apos;t confirm this payment automatically. Check your
            Student Dashboard or reach out to support if you were charged.
          </p>
          <div className="space-y-2.5">
            <Button onClick={() => navigate("/cart")} className="w-full">
              Return to Cart
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/contact")}
              className="w-full"
            >
              Contact Support
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[70dvh] flex items-center justify-center p-4">
      <div className="text-center max-w-md w-full rounded-3xl border bg-card p-8 sm:p-10 shadow-sm">
        <div className="size-14 rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="size-8" />
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-extrabold mb-2">
          Enrollment Confirmed!
        </h1>
        <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
          Thank you for your purchase. Your new courses are now unlocked with
          lifetime access.
        </p>

        {orderDetails && (
          <div className="rounded-2xl border bg-background/60 p-4 mb-6 text-left text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Reference</span>
              <span className="font-mono font-semibold text-foreground truncate max-w-[200px]">
                {orderDetails.orderId}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400 capitalize">
                {orderDetails.status}
              </span>
            </div>
          </div>
        )}

        <div className="space-y-2.5">
          <Button asChild size="lg" className="w-full rounded-xl">
            <Link to="/student/dashboard">
              Go to My Courses
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full rounded-xl"
          >
            <Link to="/courses">Browse More Courses</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
