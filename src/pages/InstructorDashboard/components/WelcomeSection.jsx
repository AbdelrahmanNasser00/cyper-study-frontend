import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Sparkles, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";

const WelcomeSection = () => {
  return (
    <div className="rounded-3xl border bg-hero-mesh text-white p-6 sm:p-8 relative overflow-hidden shadow-md">
      <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
      <div className="relative z-10 space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-cyan-200">
          <Sparkles className="size-3.5 text-amber-400" />
          Welcome Back, Educator
        </span>
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl">
          Manage Your Courses &amp; Grow Your Reach
        </h2>
        <p className="text-sm sm:text-base text-slate-200/90 max-w-2xl leading-relaxed">
          Use your Instructor Studio to structure video curricula, monitor
          student completion milestones, respond to learner reviews, and launch
          targeted discount coupons.
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <Button
            asChild
            size="sm"
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold"
          >
            <Link to="/instructor/courses">
              <BookOpen className="size-4" />
              Manage Courses
              <ArrowRight className="size-3.5" />
            </Link>
          </Button>
          <Button
            asChild
            size="sm"
            variant="outline"
            className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
          >
            <Link to="/instructor/coupons/new">
              <Tag className="size-4" />
              Create Promo Coupon
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;
