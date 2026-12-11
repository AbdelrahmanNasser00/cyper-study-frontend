import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

function JoinOurTeamSection() {
  return (
    <section className="pb-20 pt-4">
      <div className="container">
        <div className="rounded-3xl bg-hero-mesh text-white p-8 sm:p-12 md:p-14 relative overflow-hidden shadow-xl">
          <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl space-y-3">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl">
                Ready to Teach or Learn With Us?
              </h2>
              <p className="text-slate-200/90 text-sm sm:text-base leading-relaxed">
                Join thousands of students mastering new disciplines or apply to
                launch your own courses in our Instructor Studio.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold"
              >
                <Link to="/join">
                  Become an Instructor
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                <Link to="/courses">Explore Catalog</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default JoinOurTeamSection;
