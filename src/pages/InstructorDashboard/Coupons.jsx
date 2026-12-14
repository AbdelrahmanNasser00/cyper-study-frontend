import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/common/loadingSpinner";
import { useStats } from "@/context/statsContext";
import CouponTable from "./components/CouponTable";
import StatsCard from "./components/StatsCard";
import {
  getCoupons,
  deleteCoupon as deleteCouponApi,
} from "./api/couponApi";

const Coupons = () => {
  const { stats, loading } = useStats();
  const [coupons, setCoupons] = useState([]);
  const [loadingCoupons, setLoadingCoupons] = useState(true);

  useEffect(() => {
    const fetchCoupons = async () => {
      try {
        const { data } = await getCoupons();
        setCoupons(Array.isArray(data) ? data : []);
      } catch {
        setCoupons([]);
      } finally {
        setLoadingCoupons(false);
      }
    };
    fetchCoupons();
  }, []);

  const handleDelete = async (coupon) => {
    if (
      !window.confirm(
        `Delete promotional coupon "${coupon.code}"? This cannot be undone.`
      )
    ) {
      return;
    }
    try {
      await deleteCouponApi(coupon.id);
      setCoupons((prev) => prev.filter((c) => c.id !== coupon.id));
      toast.success(`Coupon "${coupon.code}" deleted`);
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to delete coupon"
      );
    }
  };

  if (loading || loadingCoupons) {
    return <LoadingSpinner label="Loading promotional coupons..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl">
            Promotional Coupons
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Create and manage discount codes for your courses
          </p>
        </div>

        <Button asChild className="rounded-xl">
          <Link to="/instructor/coupons/new">
            <Plus className="size-4" />
            Create New Coupon
          </Link>
        </Button>
      </div>

      <StatsCard stats={stats} />
      <CouponTable coupons={coupons} onDelete={handleDelete} />
    </div>
  );
};

export default Coupons;
