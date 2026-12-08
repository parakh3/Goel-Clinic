export default function Loading() {
  return (
    <div className="gd-loading-shell" role="status" aria-live="polite" aria-label="Loading page">
      <div className="gd-loading-bar" />
      <div className="container gd-loading-content">
        <div className="gd-skeleton gd-skeleton-pill" />
        <div className="gd-skeleton gd-skeleton-h1" />
        <div className="gd-skeleton gd-skeleton-text" />
        <div className="gd-loading-grid">
          <div className="gd-skeleton gd-skeleton-card" />
          <div className="gd-skeleton gd-skeleton-card" />
          <div className="gd-skeleton gd-skeleton-card" />
        </div>
      </div>
    </div>
  );
}

