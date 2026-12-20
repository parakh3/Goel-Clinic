"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import type { FaqHubGroup } from "@/data/all-faqs";
import { FaqAccordion } from "@/components/ui/faq-accordion";

const CATEGORIES = [
  "All",
  "Clinic & Appointments",
  "General & Preventive",
  "Restorative & Root Canal",
  "Cosmetic Dentistry",
  "Implants, Bridges & Dentures",
  "Orthodontics & Kids",
  "Advanced Dentistry",
] as const;

export function AllFaqsBrowser({ groups }: { groups: FaqHubGroup[] }) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return groups
      .filter((group) => category === "All" || group.category === category)
      .map((group) => {
        if (!q) return group;
        const matchedItems = group.items.filter(
          (item) =>
            item.question.toLowerCase().includes(q) ||
            item.answer.toLowerCase().includes(q) ||
            group.title.toLowerCase().includes(q)
        );
        return { ...group, items: matchedItems };
      })
      .filter((group) => group.items.length > 0);
  }, [groups, category, query]);

  const totalMatches = filtered.reduce((acc, g) => acc + g.items.length, 0);

  return (
    <div style={{ display: "grid", gap: 26 }}>
      <div className="gd-faq-hub-controls">
        <div className="mega-search-wrap" role="search">
          <Search size={16} className="mega-search-icon" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any question... e.g., root canal cost, wisdom tooth, veneers, EMI"
            aria-label="Search all website FAQs"
            className="mega-search-input"
          />
          {query && (
            <button
              type="button"
              className="mega-search-clear"
              aria-label="Clear FAQ search"
              onClick={() => setQuery("")}
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="filter-pills" role="tablist" aria-label="Filter FAQs by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              className={`filter-pill${category === cat ? " active" : ""}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="gd-faq-hub-count">
          Showing <strong>{totalMatches}</strong> dentist-reviewed answers across{" "}
          <strong>{filtered.length}</strong> topics
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="gd-card" style={{ textAlign: "center", padding: 36 }}>
          <p style={{ marginBottom: 12 }}>No FAQs matched &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            className="button button-outline"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="gd-faq-hub-groups">
          {filtered.map((group) => (
            <section key={group.id} id={group.id} className="gd-faq-hub-section">
              <div className="gd-faq-hub-head">
                <div>
                  <span className="eyebrow">{group.category}</span>
                  <h2>{group.title}</h2>
                </div>
                <Link href={group.href} className="text-link">
                  View Treatment Page <ArrowUpRight size={15} />
                </Link>
              </div>
              <FaqAccordion items={group.items} />
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
