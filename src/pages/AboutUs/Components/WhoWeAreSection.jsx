import { CheckCircle2 } from "lucide-react";

const PILLARS = [
  "Curriculum authored by practicing engineers, designers, and analysts",
  "Self-paced video lessons paired with real completion tracking",
  "Verified certificates recognized across student portfolios",
];

function WhoWeAreSection() {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border bg-hero-mesh p-10 sm:p-14 flex items-center justify-center shadow-lg overflow-hidden">
              <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
              <img
                src="/white-logo.png"
                alt="Cyber Study Brand Emblem"
                className="relative z-10 max-h-40 w-auto object-contain drop-shadow-md"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Who We Are
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-foreground">
              Built for Lifelong Learners &amp; Industry Practitioners
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Cyber Study was founded on a simple conviction: world-class
              technical and creative education shouldn&apos;t be locked behind
              geographic barriers or outdated syllabi. We bring together
              passionate instructors and motivated learners on one cohesive,
              distraction-free learning platform.
            </p>

            <ul className="space-y-3 pt-2">
              {PILLARS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-foreground/90"
                >
                  <CheckCircle2 className="size-5 text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhoWeAreSection;
