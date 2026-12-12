import React from "react";

const SectionHeader = ({ index, label, title, subtitle }) => (
  <div className="mb-6 md:mb-8">
    <div className="flex items-center gap-2.5 mb-2">
      <span className="text-xs font-mono font-semibold text-accent tracking-wider">
        {index}
      </span>
      <span className="h-px w-5 bg-accent/40" />
      <span className="text-xs font-mono font-semibold text-muted uppercase tracking-widest">
        {label}
      </span>
    </div>
    <h2 className="text-2xl md:text-3xl font-display font-extrabold text-dark">
      {title}
    </h2>
    {subtitle && (
      <p className="text-sm md:text-base text-muted mt-1.5 max-w-2xl">
        {subtitle}
      </p>
    )}
  </div>
);

export default SectionHeader;
