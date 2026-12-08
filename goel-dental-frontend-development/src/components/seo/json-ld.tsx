export function JsonLd({ data }: { data: Record<string, unknown> }) {
  // Escape '<' to prevent '</script>' XSS breakout in inline JSON-LD
  const safeJson = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson }} />;
}
