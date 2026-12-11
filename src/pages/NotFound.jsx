import { Link } from "react-router-dom";
import { ArrowLeft, Compass, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import BrandLogo from "@/components/common/BrandLogo";

const NotFound = () => {
  return (
    <div className="min-h-[75dvh] flex items-center justify-center py-16 px-4">
      <div className="max-w-lg w-full text-center rounded-3xl border bg-card p-8 sm:p-12 shadow-sm">
        <div className="flex justify-center mb-6">
          <BrandLogo />
        </div>

        <div className="inline-flex items-center justify-center rounded-2xl bg-primary/10 text-primary px-4 py-1.5 font-mono text-sm font-bold mb-4">
          404 · Page Not Found
        </div>

        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground mb-3">
          Lost in Cyberspace?
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground mb-8 leading-relaxed">
          The page you&apos;re looking for may have moved, been renamed, or no
          longer exists. Let&apos;s get you back to learning.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button asChild>
            <Link to="/">
              <Home className="size-4" />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/courses">
              <Compass className="size-4" />
              Explore Courses
            </Link>
          </Button>
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            <ArrowLeft className="size-3.5" />
            Go back to previous page
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
