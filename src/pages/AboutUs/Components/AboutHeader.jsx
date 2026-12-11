import { Link } from "react-router-dom";
import { ChevronRight, Sparkles } from "lucide-react";

function AboutHeader() {
  return (
    <section className="relative bg-hero-mesh text-white py-20 md:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
      <div className="container relative z-10 text-center max-w-3xl mx-auto">
        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-300 mb-5"
        >
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="size-3.5 opacity-60" />
          <span className="text-white font-medium">About Us</span>
        </nav>

        <div className="flex justify-center mb-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-medium text-cyan-200">
            <Sparkles className="size-3.5 text-amber-400" />
            Our Mission &amp; Story
          </span>
        </div>

        <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight mb-4">
          Redefining How Ambition Turns Into Capability
        </h1>
        <p className="text-base sm:text-lg text-slate-200/90 leading-relaxed">
          Cyber Study bridges the gap between academic theory and modern
          industry execution with practical, mentor-led courses accessible from
          anywhere.
        </p>
      </div>
    </section>
  );
}

export default AboutHeader;
