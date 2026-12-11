import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

export function BrandLogo({ to = "/", size = "md", lightText = false }) {
  const iconSize = size === "lg" ? "size-10" : "size-9";
  const textSize = size === "lg" ? "text-2xl" : "text-xl";

  const content = (
    <span className="inline-flex items-center gap-2.5 group select-none">
      <span
        className={`${iconSize} rounded-xl bg-gradient-to-br from-primary via-primary to-cyan-500 text-white flex items-center justify-center shadow-sm shadow-primary/25 group-hover:shadow-md group-hover:shadow-primary/35 transition-all duration-200`}
      >
        <GraduationCap className="size-5" />
      </span>
      <span
        className={`font-display font-extrabold tracking-tight ${textSize} ${
          lightText ? "text-white" : "text-foreground"
        }`}
      >
        Cyber<span className="text-primary dark:text-cyan-400">Study</span>
      </span>
    </span>
  );

  if (!to) return content;

  return (
    <Link to={to} className="inline-flex items-center focus:outline-none">
      {content}
    </Link>
  );
}

export default BrandLogo;
