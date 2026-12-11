import { Link } from "react-router-dom";
import {
  Award,
  BarChart3,
  Book,
  BookOpen,
  Briefcase,
  Code2,
  Heart,
  HeartPulse,
  Languages,
  Music,
  Palette,
  Settings,
  Shield,
  ShoppingCart,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

const ICON_MAP = {
  palette: Palette,
  "bar-chart": BarChart3,
  languages: Languages,
  "trending-up": TrendingUp,
  "heart-pulse": HeartPulse,
  music: Music,
  code: Code2,
  shield: Shield,
  award: Award,
  book: Book,
  "book-open": BookOpen,
  briefcase: Briefcase,
  heart: Heart,
  settings: Settings,
  "shopping-cart": ShoppingCart,
};

const CategoryCard = ({
  title,
  icon,
  courseCount,
  slug,
  description,
  color = "bg-gradient-to-br from-primary to-cyan-500",
}) => {
  const IconComponent = ICON_MAP[icon] || BookOpen;

  return (
    <Link
      to={`/categories/${encodeURIComponent(slug)}`}
      className="group relative flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-xs hover:shadow-lg hover:shadow-primary/5 hover:border-primary/35 hover:-translate-y-1 transition-all duration-300"
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div
          className={`size-12 rounded-xl ${color} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300`}
        >
          <IconComponent className="size-6" />
        </div>
        <span className="size-8 rounded-full bg-secondary/70 text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary flex items-center justify-center transition-colors">
          <ArrowUpRight className="size-4" />
        </span>
      </div>

      <div>
        <h3 className="font-display font-bold text-base sm:text-lg text-foreground group-hover:text-primary transition-colors mb-1">
          {title}
        </h3>
        {description && (
          <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 mb-3">
            {description}
          </p>
        )}
        {courseCount != null && (
          <p className="text-xs font-medium text-muted-foreground">
            {courseCount.toLocaleString()}+ curated courses
          </p>
        )}
      </div>
    </Link>
  );
};

export default CategoryCard;
