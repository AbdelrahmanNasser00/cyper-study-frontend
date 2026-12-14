import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { Award, BookOpen, GraduationCap, Users } from "lucide-react";

const STATS = [
  {
    label: "Active Learners",
    end: 250000,
    suffix: "+",
    icon: Users,
    accent: "text-primary bg-primary/10",
  },
  {
    label: "Video Courses",
    end: 10000,
    suffix: "+",
    icon: BookOpen,
    accent: "text-cyan-600 dark:text-cyan-400 bg-cyan-500/10",
  },
  {
    label: "Expert Mentors",
    end: 7500,
    suffix: "+",
    icon: GraduationCap,
    accent: "text-amber-600 dark:text-amber-400 bg-amber-500/10",
  },
  {
    label: "Course Completion Rate",
    end: 94,
    suffix: "%",
    icon: Award,
    accent: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10",
  },
];

function StatsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section ref={ref} className="py-12 md:py-16 border-b bg-card/50">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {STATS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 p-4 rounded-2xl bg-card border border-border/70 shadow-2xs"
              >
                <div
                  className={`size-11 rounded-xl ${item.accent} flex items-center justify-center shrink-0`}
                >
                  <Icon className="size-5" />
                </div>
                <div>
                  <p className="font-display font-extrabold text-2xl sm:text-3xl text-foreground tabular-nums min-h-9">
                    {inView ? (
                      <CountUp
                        end={item.end}
                        duration={2.2}
                        separator=","
                        suffix={item.suffix}
                      />
                    ) : (
                      `0${item.suffix}`
                    )}
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mt-0.5">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
