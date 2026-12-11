import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import CategoryCard from "@/components/common/CategoryCard";
import { CATEGORIES } from "@/utils/constants";

const Categories = () => {
  return (
    <div className="pb-20">
      <section className="relative bg-hero-mesh text-white py-14 md:py-18 overflow-hidden">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        <div className="container relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-300 mb-4"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="size-3.5 opacity-60" />
            <span className="text-white font-medium">Categories</span>
          </nav>

          <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight mb-3">
            Browse Course Categories
          </h1>
          <p className="text-sm sm:text-base text-slate-200/90 max-w-2xl leading-relaxed">
            Choose a discipline below to explore focused learning tracks from
            foundational concepts to advanced industry specialization.
          </p>
        </div>
      </section>

      <section className="container mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.slug} {...category} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Categories;
