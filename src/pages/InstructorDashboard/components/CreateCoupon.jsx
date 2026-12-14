import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useGetInstructorCoursesQuery } from "@/services/coursesApi";
import { createCoupon } from "../api/couponApi";

const CreateCoupon = () => {
  const [formData, setFormData] = useState({
    code: "",
    courseId: "",
    usageLimit: "",
    expiresAt: "",
    discount: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const { data: coursesData = [] } = useGetInstructorCoursesQuery();
  const courses = Array.isArray(coursesData) ? coursesData : [];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await createCoupon({
        code: formData.code.trim().toUpperCase(),
        courseId: Number(formData.courseId),
        usageLimit: Number(formData.usageLimit),
        expiresAt: formData.expiresAt,
        discount: Number(formData.discount),
      });
      toast.success("Promotional coupon created!");
      navigate("/instructor/coupons");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to create coupon"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <Link
          to="/instructor/coupons"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline mb-2"
        >
          <ArrowLeft className="size-3.5" />
          Back to Coupons
        </Link>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl">
          Create Promotional Coupon
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Set a discount percentage, redemption cap, and expiration date.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border bg-card p-6 sm:p-8 shadow-2xs space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label htmlFor="code">Coupon Code</Label>
            <Input
              id="code"
              type="text"
              name="code"
              value={formData.code}
              onChange={handleChange}
              placeholder="e.g. LAUNCH50"
              className="h-11 rounded-xl bg-background font-mono uppercase"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="discount">Discount Percentage (%)</Label>
            <Input
              id="discount"
              type="number"
              name="discount"
              min="1"
              max="100"
              value={formData.discount}
              onChange={handleChange}
              placeholder="e.g. 30"
              className="h-11 rounded-xl bg-background"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label htmlFor="usageLimit">Maximum Redemptions</Label>
            <Input
              id="usageLimit"
              type="number"
              name="usageLimit"
              min="1"
              value={formData.usageLimit}
              onChange={handleChange}
              placeholder="e.g. 50"
              className="h-11 rounded-xl bg-background"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="expiresAt">Expiration Date</Label>
            <Input
              id="expiresAt"
              type="date"
              name="expiresAt"
              value={formData.expiresAt}
              onChange={handleChange}
              className="h-11 rounded-xl bg-background"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="courseId">Applicable Course</Label>
          <select
            id="courseId"
            name="courseId"
            value={formData.courseId}
            onChange={handleChange}
            required
            className="w-full h-11 rounded-xl border border-border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring/40"
          >
            <option value="">Select Course</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/instructor/coupons")}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            <PlusCircle className="size-4" />
            {isSubmitting ? "Creating..." : "Create Coupon"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateCoupon;
