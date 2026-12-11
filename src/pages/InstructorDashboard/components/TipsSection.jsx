import { CheckCircle2, Lightbulb, Rocket } from "lucide-react";

const TIPS = [
  "Structure courses into focused 10–20 minute video lessons",
  "Include clear lesson notes to reinforce key concepts",
  "Review student ratings & comments inside Course Performance",
  "Create limited-time coupon codes to boost new course launches",
];

const QUICK_STEPS = [
  "Publish or update courses from the My Courses tab",
  "Upload and reorder video lessons on any course detail view",
  "Keep your educator bio & photo updated in Account Settings",
  "Track monthly revenue trends in the Earnings analytics tab",
];

const TipsSection = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="rounded-3xl border bg-card p-6 shadow-2xs space-y-4">
        <div className="flex items-center gap-2.5">
          <span className="size-9 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
            <Lightbulb className="size-5" />
          </span>
          <h3 className="font-display font-bold text-lg">
            Best Practices for Engagement
          </h3>
        </div>
        <ul className="space-y-2.5 text-sm text-muted-foreground">
          {TIPS.map((tip) => (
            <li key={tip} className="flex items-start gap-2.5">
              <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl border bg-card p-6 shadow-2xs space-y-4">
        <div className="flex items-center gap-2.5">
          <span className="size-9 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
            <Rocket className="size-5" />
          </span>
          <h3 className="font-display font-bold text-lg">
            Studio Workflow Checklist
          </h3>
        </div>
        <ul className="space-y-2.5 text-sm text-muted-foreground">
          {QUICK_STEPS.map((step) => (
            <li key={step} className="flex items-start gap-2.5">
              <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TipsSection;
