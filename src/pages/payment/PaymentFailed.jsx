import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ShoppingCart, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const PaymentFailed = () => {
  return (
    <div className="min-h-[70dvh] flex items-center justify-center px-4 py-16">
      <div className="rounded-3xl border bg-card p-8 sm:p-10 shadow-sm max-w-md w-full text-center">
        <div className="size-14 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center mx-auto mb-4">
          <XCircle className="size-8" />
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-extrabold mb-2">
          Payment Not Completed
        </h1>
        <p className="text-sm text-muted-foreground mb-7 leading-relaxed">
          Your payment was cancelled or declined by the provider. No charges
          were finalized, and your saved cart items are still waiting for you.
        </p>

        <div className="space-y-2.5">
          <Button asChild size="lg" className="w-full rounded-xl">
            <Link to="/cart">
              <ShoppingCart className="size-4" />
              Return to Cart &amp; Try Again
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full rounded-xl"
          >
            <Link to="/">
              <ArrowLeft className="size-4" />
              Return Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PaymentFailed;
