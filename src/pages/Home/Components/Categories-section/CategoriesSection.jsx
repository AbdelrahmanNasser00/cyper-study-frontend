import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CategoryCard from "@/components/common/CategoryCard";
import { Button } from "@/components/ui/button";

function CategoriesSection({ categories = [] }) {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
              Disciplines
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-foreground">
              Explore Top Categories
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-2 max-w-xl">
              Structured learning paths across technology, creative design,
              analytics, and business leadership.
            </p>
          </div>
          <Button asChild variant="outline" className="w-fit shrink-0">
            <Link to="/categories">
              All Categories
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((category) => (
            <CategoryCard key={category.slug} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategoriesSection;
