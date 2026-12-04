import { Star } from "lucide-react";
import { PATIENT_REVIEWS } from "@/data/clinic";

export function ReviewsGrid() {
  return (
    <div className="gd-grid-2">
      {PATIENT_REVIEWS.map((review) => (
        <blockquote className="gd-card" key={review.author}>
          <div style={{ color: "#f59e0b", marginBottom: 8, display: "flex", gap: 3 }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} size={14} fill="currentColor" />
            ))}
          </div>
          <p style={{ color: "#10243d", fontWeight: 500, marginBottom: 12 }}>
            &ldquo;{review.quote}&rdquo;
          </p>
          <footer style={{ fontSize: 12, fontWeight: 700, color: "#cf5d12" }}>
            {review.author} · {review.treatment} ({review.origin})
          </footer>
        </blockquote>
      ))}
    </div>
  );
}

