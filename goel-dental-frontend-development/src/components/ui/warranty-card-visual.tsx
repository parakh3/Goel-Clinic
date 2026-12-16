import { Award, CheckCircle2, ShieldCheck } from "lucide-react";

export interface WarrantyCardVisualProps {
  duration: string;
  title: string;
  subtitle?: string;
  highlights?: string[];
  code?: string;
}

export function WarrantyCardVisual({
  duration,
  title,
  subtitle = "Goel Dental · QCI Accredited Clinic · Malviya Nagar",
  highlights = [
    "Serial-tracked genuine branded materials",
    "Free annual clinical checkup coverage",
    "Written patient warranty card issued at completion",
  ],
  code = "GD-WARRANTY-DELHI",
}: WarrantyCardVisualProps) {
  return (
    <aside className="gd-warranty-card-visual" aria-label={`${duration} Official Clinic Warranty Card`}>
      <div className="gd-warranty-card-top">
        <span className="gd-warranty-seal">
          <Award size={16} aria-hidden="true" /> OFFICIAL CLINIC WARRANTY
        </span>
        <span className="gd-warranty-code">{code}</span>
      </div>
      <div className="gd-warranty-duration">{duration}</div>
      <h4 className="gd-warranty-title">{title}</h4>
      <p className="gd-warranty-sub">{subtitle}</p>
      <ul className="gd-warranty-points">
        {highlights.map((item) => (
          <li key={item}>
            <CheckCircle2 size={14} aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="gd-warranty-footer">
        <ShieldCheck size={15} aria-hidden="true" />
        <span>Signed by Dr. Shikha Goel (MDS) · Reg. A-15208</span>
      </div>
    </aside>
  );
}

