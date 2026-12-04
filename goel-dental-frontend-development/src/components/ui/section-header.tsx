import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  action?: ReactNode;
  light?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  action,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className="section-heading">
      <div>
        <span className={`eyebrow${light ? " eyebrow-light" : ""}`}>
          <span className="eyebrow-dot" /> {eyebrow}
        </span>
        <h2>{title}</h2>
        {subtitle && <p className="gd-section-sub">{subtitle}</p>}
      </div>
      {action && <div className="gd-section-action">{action}</div>}
    </div>
  );
}

