import React from "react";

const LoadingSpinner = ({ fullScreen = false, label = "Loading..." }) => (
  <div
    role="status"
    aria-label={label}
    className={`flex flex-col items-center justify-center gap-3 ${
      fullScreen ? "min-h-[70dvh]" : "py-16"
    }`}
  >
    <div className="relative size-11">
      <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
      <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary border-r-cyan-500 animate-spin" />
    </div>
    {label && (
      <span className="text-xs font-medium text-muted-foreground tracking-wide">
        {label}
      </span>
    )}
  </div>
);

export default LoadingSpinner;
