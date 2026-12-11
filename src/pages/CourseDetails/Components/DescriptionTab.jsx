import { CheckCircle2, Sparkles } from "lucide-react";

function DescriptionTab({
  course,
  whatYouWillLearn = [],
  requirements = [],
}) {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border bg-card p-6 sm:p-8 shadow-2xs">
        <h3 className="font-display font-bold text-xl sm:text-2xl mb-4">
          About This Course
        </h3>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed whitespace-pre-line">
          {course?.description || "No detailed overview available."}
        </p>
      </div>

      {whatYouWillLearn.length > 0 && (
        <div className="rounded-3xl border bg-card p-6 sm:p-8 shadow-2xs">
          <h4 className="font-display font-bold text-lg sm:text-xl mb-4 flex items-center gap-2">
            <Sparkles className="size-5 text-primary" />
            What You Will Learn
          </h4>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {whatYouWillLearn.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-foreground/90"
              >
                <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {requirements.length > 0 && (
        <div className="rounded-3xl border bg-card p-6 sm:p-8 shadow-2xs">
          <h4 className="font-display font-bold text-lg sm:text-xl mb-3">
            Prerequisites
          </h4>
          <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
            {requirements.map((req, idx) => (
              <li key={idx}>{req}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default DescriptionTab;
