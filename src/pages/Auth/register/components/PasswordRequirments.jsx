import { CheckCircle2 } from "lucide-react";

const RULES = [
  "Minimum 6 characters required",
  "Combine uppercase & lowercase letters for stronger security",
  "Include at least one number or special symbol",
];

export const PasswordRequirements = () => (
  <div className="mt-2 rounded-xl border bg-muted/50 p-3 text-xs text-muted-foreground space-y-1.5">
    {RULES.map((rule) => (
      <div key={rule} className="flex items-center gap-2">
        <CheckCircle2 className="size-3.5 text-primary shrink-0" />
        <span>{rule}</span>
      </div>
    ))}
  </div>
);
