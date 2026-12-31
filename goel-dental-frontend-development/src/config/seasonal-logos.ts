export interface HeaderLogoConfig {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Exact month-day dates in IST (Asia/Kolkata), format "MM-DD" */
  dates?: string[];
  /** Applies multiply blend so light/white backgrounds blend seamlessly into the cream header */
  blendMultiply?: boolean;
}

export const DEFAULT_HEADER_LOGO: HeaderLogoConfig = {
  id: "default",
  src: "/goel-dental-logo.png",
  alt: "Goel Dental — A Place Where Smile Begins",
  width: 186,
  height: 32,
};

/**
 * Seasonal / Festive Header Logo Schedule (evaluated in IST / Asia/Kolkata).
 * To add a new festival later (e.g. Diwali, Holi, Independence Day), simply
 * place its image in /public/images/logos/ and add one entry below.
 */
export const SEASONAL_LOGO_SCHEDULE: HeaderLogoConfig[] = [
  {
    id: "christmas",
    src: "/images/logos/goel-dental-christmas.webp",
    alt: "Merry Christmas from Goel Dental — A Place Where Smile Begins",
    width: 162,
    height: 54,
    dates: ["12-24", "12-25"],
    blendMultiply: true,
  },
  {
    id: "new-year",
    src: "/images/logos/goel-dental-new-year.webp",
    alt: "Happy New Year from Goel Dental — A Place Where Smile Begins",
    width: 162,
    height: 54,
    dates: [
      "12-31",
      "01-01",
      "01-02",
      "01-03",
      "01-04",
      "01-05",
      "01-06",
      "01-07",
      "01-08",
      "01-09",
      "01-10",
      "01-11",
      "01-12",
      "01-13",
      "01-14",
      "01-15",
    ],
    blendMultiply: true,
  },
];

/** Returns current IST month-day string in "MM-DD" format (UTC+05:30). */
export function getIstMonthDay(nowMs: number = Date.now()): string {
  const ist = new Date(nowMs + 330 * 60 * 1000);
  const month = String(ist.getUTCMonth() + 1).padStart(2, "0");
  const day = String(ist.getUTCDate()).padStart(2, "0");
  return `${month}-${day}`;
}

/** Resolves the active header logo for a given IST "MM-DD" date. */
export function getActiveHeaderLogo(istMonthDay: string): HeaderLogoConfig {
  const match = SEASONAL_LOGO_SCHEDULE.find((item) =>
    item.dates?.includes(istMonthDay)
  );
  return match ?? DEFAULT_HEADER_LOGO;
}
