import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

interface IconCardProps {
  href: string;
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  price?: string;
  ctaLabel?: string;
  index?: number;
}

export function IconCard({
  href,
  icon: Icon,
  title,
  subtitle,
  price,
  ctaLabel = "Learn more",
  index,
}: IconCardProps) {
  return (
    <Link href={href} className="gd-icon-card">
      <div className="gd-icon-card-top">
        {typeof index === "number" && (
          <span className="gd-icon-card-num">{String(index + 1).padStart(2, "0")}</span>
        )}
        <span className="gd-icon-card-badge">
          <Icon size={21} strokeWidth={1.8} />
        </span>
      </div>
      <h3>{title}</h3>
      {price && <strong className="gd-icon-card-price">{price}</strong>}
      {subtitle && <p>{subtitle}</p>}
      <span className="gd-icon-card-cta">
        {ctaLabel} <ArrowUpRight size={14} />
      </span>
    </Link>
  );
}

