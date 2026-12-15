"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export type FaqOfferMode = "whitening" | "quote" | "veneers" | "rct" | "scaling";

export interface FaqAccordionRenderedItem {
  question: string;
  content: ReactNode;
}

export type FaqAccordionSimpleItem =
  | { question: string; answer: string }
  | readonly [string, string];

export interface FaqAccordionProps {
  items?: FaqAccordionSimpleItem[];
  renderedItems?: FaqAccordionRenderedItem[];
  defaultOpenIndex?: number | null;
  onOpenOffer?: (mode: FaqOfferMode) => void;
}

export function FaqAccordion({
  items,
  renderedItems,
  defaultOpenIndex = null,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const baseId = useId();

  const normalizedItems: FaqAccordionRenderedItem[] = renderedItems
    ? renderedItems
    : (items ?? []).map((item) =>
        Array.isArray(item)
          ? { question: item[0], content: item[1] }
          : { question: (item as { question: string; answer: string }).question, content: (item as { question: string; answer: string }).answer }
      );

  return (
    <div className="whitening-faq-list">
      {normalizedItems.map((item, idx) => {
        const isOpen = openIndex === idx;
        const buttonId = `${baseId}-btn-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;

        return (
          <div
            key={item.question}
            className={`gd-faq-item${isOpen ? " is-open" : ""}`}
          >
            <button
              type="button"
              id={buttonId}
              className="gd-faq-trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
            >
              <span>{item.question}</span>
              <ChevronDown size={18} className="gd-faq-chevron" aria-hidden="true" />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="gd-faq-panel"
              hidden={!isOpen}
            >
              <div className="gd-faq-answer">
                <p>{item.content}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
