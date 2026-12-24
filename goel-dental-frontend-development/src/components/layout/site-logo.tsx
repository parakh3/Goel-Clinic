"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import {
  DEFAULT_HEADER_LOGO,
  getActiveHeaderLogo,
  getIstMonthDay,
} from "@/config/seasonal-logos";

const DEFAULT_FOOTER_LOGO = {
  id: "default",
  src: "/goel-dental-logo-white.png",
  alt: "Goel Dental — A Place Where Smile Begins",
  width: 208,
  height: 36,
  blendMultiply: false,
};

let cachedMonthDay: string | null = null;

function subscribeIstDay(callback: () => void) {
  const id = setInterval(() => {
    const next = getIstMonthDay();
    if (next !== cachedMonthDay) {
      cachedMonthDay = next;
      callback();
    }
  }, 60_000);
  return () => clearInterval(id);
}

function getClientMonthDay(): string {
  if (!cachedMonthDay) {
    cachedMonthDay = getIstMonthDay();
  }
  return cachedMonthDay;
}

function getServerMonthDay(): string {
  return "";
}

interface SiteLogoProps {
  variant?: "header" | "footer";
}

export function SiteLogo({ variant = "header" }: SiteLogoProps) {
  const istMonthDay = useSyncExternalStore(
    subscribeIstDay,
    getClientMonthDay,
    getServerMonthDay
  );
  const active = istMonthDay ? getActiveHeaderLogo(istMonthDay) : DEFAULT_HEADER_LOGO;
  const isSeasonal = active.id !== "default";

  if (variant === "footer" && !isSeasonal) {
    return (
      <Image
        src={DEFAULT_FOOTER_LOGO.src}
        alt={DEFAULT_FOOTER_LOGO.alt}
        width={DEFAULT_FOOTER_LOGO.width}
        height={DEFAULT_FOOTER_LOGO.height}
      />
    );
  }

  if (variant === "footer" && isSeasonal) {
    return (
      <span className="footer-logo-seasonal-wrap">
        <Image
          src={active.src}
          alt={active.alt}
          width={186}
          height={62}
          className="footer-logo-seasonal"
        />
      </span>
    );
  }

  return (
    <Image
      src={active.src}
      alt={active.alt}
      width={active.width}
      height={active.height}
      priority
      className={isSeasonal ? "brand-logo-seasonal" : undefined}
      style={active.blendMultiply ? { mixBlendMode: "multiply" } : undefined}
    />
  );
}
