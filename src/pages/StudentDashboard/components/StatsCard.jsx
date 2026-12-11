function StatsCard({
  title,
  subtitle,
  value,
  accent = "bg-primary/10 text-primary",
  children,
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-border/80 bg-card p-6 shadow-2xs">
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {title}
        </p>
        <p className="font-display font-extrabold text-3xl text-foreground mt-1.5 tabular-nums">
          {value}
        </p>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
        )}
      </div>

      <div
        className={`size-12 rounded-2xl ${accent} flex items-center justify-center shrink-0`}
      >
        {children}
      </div>
    </div>
  );
}

export default StatsCard;
