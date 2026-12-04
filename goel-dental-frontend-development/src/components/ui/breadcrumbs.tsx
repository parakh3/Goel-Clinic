import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

const SITE_ORIGIN = "https://www.goeldentalcare.com";

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: `${SITE_ORIGIN}${item.href}` } : {}),
    })),
  };

  return (
    <>
      <nav className="gd-breadcrumb" aria-label="Breadcrumb">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <span key={item.label} className="gd-breadcrumb-item">
              {idx > 0 && <ChevronRight size={13} className="gd-breadcrumb-sep" aria-hidden="true" />}
              {!isLast && item.href ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <strong>{item.label}</strong>
              )}
            </span>
          );
        })}
      </nav>
      <JsonLd data={schema} />
    </>
  );
}

