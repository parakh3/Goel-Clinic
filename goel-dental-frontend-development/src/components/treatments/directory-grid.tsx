"use client";

import { useState } from "react";
import {
  Baby,
  Cpu,
  HeartHandshake,
  Layers,
  Microscope,
  Search,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { IconCard } from "@/components/ui/icon-card";

export interface DirectoryEntry {
  slug: string;
  href: string;
  group: string;
  shortTitle: string;
  priceLabel: string;
  summary: string;
}

interface DirectoryGridProps {
  items: DirectoryEntry[];
  groups: readonly string[];
  searchPlaceholder: string;
  ariaLabel: string;
}

function pickIcon(group: string) {
  switch (group) {
    case "Kids Dentistry":
      return Baby;
    case "Orthodontics":
      return Smile;
    case "Implants & Surgery":
    case "Complex Full-Arch & Surgical Implantology":
    case "Complex Full Arch & Surgical Implantology":
      return Layers;
    case "Restorative Care":
      return Stethoscope;
    case "Preventive Care":
      return HeartHandshake;
    case "CAD/CAM & 3D":
    case "Chairside CEREC Same-Day Suite":
    case "3D Digital Smile & Lab Suite":
    case "3D Digital Smile and Lab Suite":
      return Cpu;
    case "Microscopic & Laser":
    case "Advanced Tooth Saving Procedures":
      return Microscope;
    default:
      return group.includes("Surgery") ? ShieldCheck : Sparkles;
  }
}

export function DirectoryGrid({
  items,
  groups,
  searchPlaceholder,
  ariaLabel,
}: DirectoryGridProps) {
  const [selectedGroup, setSelectedGroup] = useState<string>("All");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = items.filter((item) => {
    const matchesGroup = selectedGroup === "All" || item.group === selectedGroup;
    const matchesQuery =
      !q ||
      item.shortTitle.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.group.toLowerCase().includes(q);
    return matchesGroup && matchesQuery;
  });

  return (
    <div>
      <div className="gd-directory-toolbar">
        <div className="filter-pills" role="tablist" aria-label={ariaLabel}>
          {groups.map((group) => (
            <button
              key={group}
              type="button"
              role="tab"
              aria-selected={selectedGroup === group}
              className={`filter-pill${selectedGroup === group ? " active" : ""}`}
              onClick={() => setSelectedGroup(group)}
            >
              {group}
            </button>
          ))}
        </div>

        <label className="gd-search-box" htmlFor="gd-directory-search">
          <Search size={16} aria-hidden="true" />
          <input
            id="gd-directory-search"
            name="search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="gd-card">
          <p>No items matched &ldquo;{query}&rdquo;. Try clearing your search filter.</p>
        </div>
      ) : (
        <div className="general-service-grid">
          {filtered.map((item, idx) => (
            <IconCard
              key={item.slug}
              href={item.href}
              icon={pickIcon(item.group)}
              title={item.shortTitle}
              price={item.priceLabel}
              subtitle={item.summary}
              index={idx}
            />
          ))}
        </div>
      )}
    </div>
  );
}

