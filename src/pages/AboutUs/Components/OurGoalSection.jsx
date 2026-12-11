import { Compass, Layers, Rocket, Target } from "lucide-react";

const MILESTONES = [
  {
    icon: Target,
    title: "Outcome-Driven Tracks",
    desc: "Every course focuses on tangible skills you can apply immediately on real projects.",
  },
  {
    icon: Compass,
    title: "Accessible Worldwide",
    desc: "Learn on desktop or mobile at your own rhythm with lifetime enrollment access.",
  },
  {
    icon: Layers,
    title: "Structured Progression",
    desc: "Sequential lessons keep your learning journey organized from fundamentals to mastery.",
  },
  {
    icon: Rocket,
    title: "Creator Empowerment",
    desc: "Intuitive studio tools help subject-matter experts publish and monetize their craft.",
  },
];

function OurGoalSection() {
  return (
    <section className="py-16 md:py-20 bg-card/40 border-y border-border/60">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
            Our Goal
          </p>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-foreground mb-3">
            Closing the Global Skills Gap
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Whether you&apos;re writing your first line of code, defending cloud
            infrastructure, or leading design systems, our goal is to make your
            next career milestone achievable.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MILESTONES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border bg-card p-6 shadow-2xs hover:border-primary/35 transition-colors"
              >
                <div className="size-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <Icon className="size-5" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default OurGoalSection;
