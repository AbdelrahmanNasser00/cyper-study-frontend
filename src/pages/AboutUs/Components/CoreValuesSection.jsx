import { Award, Lightbulb, ShieldCheck, Users } from "lucide-react";

const VALUES = [
  {
    icon: Lightbulb,
    title: "Clarity Over Complexity",
    description:
      "Great teaching makes intricate ideas intuitive without watering down depth.",
    accent: "text-amber-500 bg-amber-500/10",
  },
  {
    icon: ShieldCheck,
    title: "Craft & Integrity",
    description:
      "Honest student reviews, transparent pricing, and high production standards.",
    accent: "text-primary bg-primary/10",
  },
  {
    icon: Users,
    title: "Inclusive Community",
    description:
      "Supporting learners from every background, career stage, and timezone.",
    accent: "text-cyan-500 bg-cyan-500/10",
  },
  {
    icon: Award,
    title: "Continuous Growth",
    description:
      "Technology evolves daily — our catalog and platform evolve right alongside it.",
    accent: "text-emerald-500 bg-emerald-500/10",
  },
];

function CoreValuesSection() {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
            Principles
          </p>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-foreground mb-3">
            Our Core Values
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            The standards guiding every feature we build and every course we
            host.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="rounded-2xl border bg-card p-6 text-center shadow-2xs hover:shadow-md transition-all"
              >
                <div
                  className={`size-12 rounded-2xl ${val.accent} flex items-center justify-center mx-auto mb-4`}
                >
                  <Icon className="size-6" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">
                  {val.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {val.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CoreValuesSection;
