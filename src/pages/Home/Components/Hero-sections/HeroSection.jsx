import { Link } from "react-router-dom";
import { Award, CheckCircle2, PlayCircle, Sparkles } from "lucide-react";
import Search from "@/components/Search";
import { CATEGORIES } from "@/utils/constants";

function HeroSection() {
  return (
    <section className="relative bg-hero-mesh text-white py-20 md:py-28 lg:py-32">
      <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />

      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm font-medium text-cyan-200 mb-6 animate-fade-in">
            <Sparkles className="size-3.5 text-amber-400" />
            <span>Career-focused online learning built for builders</span>
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.12] mb-6 animate-fade-in">
            Master the Skills That{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-amber-300 bg-clip-text text-transparent">
              Accelerate Your Career
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-200/90 max-w-2xl mx-auto mb-9 leading-relaxed animate-fade-in">
            Learn software engineering, cybersecurity, data science, and design
            from practicing industry mentors — with hands-on lessons and
            verified certificates.
          </p>

          <Search />

          {/* Popular Topic Pills */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 text-xs relative z-10">
            <span className="text-slate-300/80 font-medium mr-1">Popular:</span>
            {CATEGORIES.slice(0, 5).map((cat) => (
              <Link
                key={cat.id}
                to={`/categories/${encodeURIComponent(cat.slug)}`}
                className="rounded-full border border-white/15 bg-white/10 hover:bg-white/20 px-3 py-1 text-slate-100 transition-colors"
              >
                {cat.title}
              </Link>
            ))}
          </div>

          {/* Trust Highlights */}
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs sm:text-sm text-slate-200/90 relative z-10">
            <span className="inline-flex items-center gap-2">
              <PlayCircle className="size-4 text-cyan-400" />
              10,000+ On-Demand Lessons
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="size-4 text-emerald-400" />
              Lifetime Course Access
            </span>
            <span className="inline-flex items-center gap-2">
              <Award className="size-4 text-amber-400" />
              Verified Completion Certificates
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
