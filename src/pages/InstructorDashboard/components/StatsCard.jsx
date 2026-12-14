import React from "react";
import { Award, BookOpen, DollarSign, Users } from "lucide-react";

const defaultCards = [
  {
    key: "totalStudents",
    title: "Total Students",
    icon: <Users />,
    accent: "bg-primary/10 text-primary",
  },
  {
    key: "totalCourses",
    title: "Total Courses",
    icon: <BookOpen />,
    accent: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    key: "totalEarnings",
    title: "Total Earnings",
    icon: <DollarSign />,
    accent: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    isCurrency: true,
  },
  {
    key: "totalCertificates",
    title: "Certificates Issued",
    icon: <Award />,
    accent: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
];

const StatsCard = ({ stats, cards = defaultCards }) => {
  const formatValue = (card) => {
    const raw = stats?.[card.key] ?? 0;
    const num = Number(raw);
    if (card.isCurrency || card.key === "totalEarnings") {
      return Number.isFinite(num)
        ? `$${num.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`
        : "$0.00";
    }
    return Number.isFinite(num) ? num.toLocaleString() : raw;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => {
        const accentClass =
          card.accent || `${card.bg || "bg-primary/10"} ${card.color || "text-primary"}`;

        return (
          <div
            key={card.key}
            className="rounded-2xl border border-border/80 bg-card p-5 shadow-2xs flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground truncate">
                {card.title}
              </p>
              <p className="font-display font-extrabold text-2xl text-foreground mt-1.5 tabular-nums">
                {formatValue(card)}
              </p>
            </div>
            <span
              className={`flex items-center justify-center size-11 rounded-2xl shrink-0 ${accentClass}`}
            >
              {React.isValidElement(card.icon)
                ? React.cloneElement(card.icon, {
                    className: `size-5 ${card.color || ""}`,
                  })
                : null}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCard;
