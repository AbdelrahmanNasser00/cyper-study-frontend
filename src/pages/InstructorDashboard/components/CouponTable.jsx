import { Link } from "react-router-dom";
import { Pencil, Plus, Tag, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGetInstructorCoursesQuery } from "@/services/coursesApi";

const CouponTable = ({ coupons = [], onDelete }) => {
  const { data: courses = [] } = useGetInstructorCoursesQuery();

  const courseMap = (Array.isArray(courses) ? courses : []).reduce(
    (acc, course) => {
      acc[course.id] = course.title;
      return acc;
    },
    {}
  );

  return (
    <div className="rounded-3xl border bg-card p-6 shadow-2xs space-y-4">
      <div>
        <h2 className="font-display font-bold text-lg sm:text-xl">
          Active &amp; Scheduled Coupons
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Share codes directly with students to apply at checkout
        </p>
      </div>

      {coupons.length === 0 ? (
        <div className="py-12 text-center">
          <div className="size-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
            <Tag className="size-5" />
          </div>
          <p className="text-sm font-semibold mb-1">No Coupons Created Yet</p>
          <p className="text-xs text-muted-foreground mb-4">
            Create a discount coupon to run a promotion on any of your courses.
          </p>
          <Button asChild size="sm" variant="outline">
            <Link to="/instructor/coupons/new">
              <Plus className="size-4" />
              Create Coupon
            </Link>
          </Button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[660px] text-sm text-left">
            <thead>
              <tr className="border-b text-xs uppercase tracking-wider text-muted-foreground">
                <th className="py-3 px-3 font-semibold">Code</th>
                <th className="py-3 px-3 font-semibold">Course</th>
                <th className="py-3 px-3 font-semibold">Discount</th>
                <th className="py-3 px-3 font-semibold">Usage</th>
                <th className="py-3 px-3 font-semibold">Expires</th>
                <th className="py-3 px-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {coupons.map((coupon) => (
                <tr
                  key={coupon.id ?? coupon.code}
                  className="hover:bg-accent/40 transition-colors"
                >
                  <td className="py-3.5 px-3">
                    <span className="font-mono font-bold text-xs px-2.5 py-1 rounded-lg bg-primary/10 text-primary">
                      {coupon.code}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 font-medium max-w-xs truncate">
                    {courseMap[coupon.courseId] || `Course #${coupon.courseId}`}
                  </td>
                  <td className="py-3.5 px-3">
                    <Badge variant="success">{coupon.discount}% OFF</Badge>
                  </td>
                  <td className="py-3.5 px-3 tabular-nums text-muted-foreground">
                    {coupon.timesUsed ?? 0} / {coupon.usageLimit}
                  </td>
                  <td className="py-3.5 px-3 text-muted-foreground">
                    {coupon.expiresAt ? coupon.expiresAt.slice(0, 10) : "—"}
                  </td>
                  <td className="py-3.5 px-3">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        asChild
                        variant="ghost"
                        size="icon"
                        title="Edit coupon"
                      >
                        <Link
                          to={`/instructor/coupon/edit-coupon/${coupon.id}`}
                        >
                          <Pencil className="size-4 text-primary" />
                        </Link>
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        title="Delete coupon"
                        onClick={() => onDelete(coupon)}
                      >
                        <Trash2 className="size-4 text-destructive" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CouponTable;
