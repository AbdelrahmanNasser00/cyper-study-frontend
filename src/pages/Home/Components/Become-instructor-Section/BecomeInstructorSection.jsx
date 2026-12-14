import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

function BecomeInstructorSection() {
  return (
    <section className="py-16 md:py-20">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl bg-hero-mesh text-white p-8 sm:p-12 md:p-16 shadow-xl">
          <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium text-cyan-200">
                <Sparkles className="size-3.5 text-amber-400" />
                Creator Studio
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight">
                Share Your Expertise &amp; Inspire Global Learners
              </h2>
              <p className="text-slate-200/90 text-base sm:text-lg leading-relaxed max-w-xl">
                Publish structured video courses, issue custom promotional
                coupons, and track student progress and monthly revenue from one
                streamlined Instructor Dashboard.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  asChild
                  size="lg"
                  className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold shadow-md"
                >
                  <Link to="/join">
                    Start Teaching Today
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                >
                  <Link to="/about">Learn Our Story</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-6 max-w-sm w-full space-y-4">
                <div className="flex items-center -space-x-3">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                    alt="Instructor Maya"
                    className="size-11 rounded-full border-2 border-slate-900 object-cover"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
                    alt="Instructor Daniel"
                    className="size-11 rounded-full border-2 border-slate-900 object-cover"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80"
                    alt="Instructor Elena"
                    className="size-11 rounded-full border-2 border-slate-900 object-cover"
                  />
                  <span className="size-11 rounded-full border-2 border-slate-900 bg-primary text-xs font-bold flex items-center justify-center">
                    7.5k+
                  </span>
                </div>
                <div>
                  <p className="font-display font-bold text-lg">
                    Join 7,500+ Expert Mentors
                  </p>
                  <p className="text-xs sm:text-sm text-slate-200/80 mt-1 leading-relaxed">
                    Build recurring income while helping thousands of students
                    launch meaningful careers in tech and creative industries.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BecomeInstructorSection;
