"use client";

import { useSyncExternalStore } from "react";

interface ClinicStatus {
  open: boolean;
  label: string;
}

const SERVER_FALLBACK: ClinicStatus = {
  open: true,
  label: "Sat–Thu · 9:30 AM – 8:00 PM IST",
};

function computeIstStatus(): ClinicStatus {
  const now = new Date();
  const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
  const istTotalMinutes = (utcMinutes + 330) % (24 * 60);
  const istDayOffset = utcMinutes + 330 >= 24 * 60 ? 1 : 0;
  const istDay = (now.getUTCDay() + istDayOffset) % 7;

  const isFriday = istDay === 5;
  const isWithinHours = istTotalMinutes >= 9 * 60 + 30 && istTotalMinutes < 20 * 60;
  const isOpen = !isFriday && isWithinHours;

  return {
    open: isOpen,
    label: isOpen
      ? "Open Today · 9:30 AM – 8:00 PM IST"
      : isFriday
      ? "Fridays by Appointment · Emergency Open"
      : "Opens 9:30 AM IST · Emergency Helpline Active",
  };
}

let cachedStatus: ClinicStatus | null = null;

function subscribe(callback: () => void) {
  const id = setInterval(() => {
    cachedStatus = computeIstStatus();
    callback();
  }, 60_000);
  return () => clearInterval(id);
}

function getSnapshot(): ClinicStatus {
  if (!cachedStatus) {
    cachedStatus = computeIstStatus();
  }
  return cachedStatus;
}

function getServerSnapshot(): ClinicStatus {
  return SERVER_FALLBACK;
}

export function ClinicStatusBadge() {
  const status = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <span className="gd-status-pill">
      <span className={`gd-status-dot${status.open ? " open" : ""}`} />
      {status.label}
    </span>
  );
}
