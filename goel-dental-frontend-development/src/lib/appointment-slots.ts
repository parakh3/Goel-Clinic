export const TIME_SLOTS = [
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "01:00 PM",
  "01:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
  "05:30 PM",
  "06:00 PM",
  "06:30 PM",
  "07:00 PM",
  "07:30 PM",
] as const;

export const DEFAULT_SLOT_BUFFER_MINUTES = 15;

export interface IstNowParts {
  year: number;
  month: number; // 0-indexed (0 = Jan)
  day: number;
  dateKey: string; // YYYY-MM-DD
  minutesSinceMidnight: number;
}

export function makeDateKey(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function getIstNowParts(nowMs: number = Date.now()): IstNowParts {
  // India Standard Time is fixed UTC+05:30 (no DST)
  const ist = new Date(nowMs + 330 * 60 * 1000);
  const year = ist.getUTCFullYear();
  const month = ist.getUTCMonth();
  const day = ist.getUTCDate();
  return {
    year,
    month,
    day,
    dateKey: makeDateKey(year, month, day),
    minutesSinceMidnight: ist.getUTCHours() * 60 + ist.getUTCMinutes(),
  };
}

export function parseTimeSlotMinutes(slot: string): number | null {
  const m = slot.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!m) return null;
  let hours = Number(m[1]);
  const minutes = Number(m[2]);
  const meridiem = m[3].toUpperCase();
  if (!Number.isFinite(hours) || !Number.isFinite(minutes) || hours < 1 || hours > 12 || minutes > 59) {
    return null;
  }
  if (meridiem === "AM") {
    if (hours === 12) hours = 0;
  } else if (hours !== 12) {
    hours += 12;
  }
  return hours * 60 + minutes;
}

export function isSlotElapsed(
  dateKey: string,
  slot: string,
  bufferMinutes: number = DEFAULT_SLOT_BUFFER_MINUTES,
  nowMs: number = Date.now()
): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) return false;
  const ist = getIstNowParts(nowMs);
  if (dateKey < ist.dateKey) return true;
  if (dateKey > ist.dateKey) return false;
  const slotMinutes = parseTimeSlotMinutes(slot);
  if (slotMinutes === null) return false;
  return slotMinutes <= ist.minutesSinceMidnight + bufferMinutes;
}

export function getFirstAvailableSlot(
  dateKey: string,
  bufferMinutes: number = DEFAULT_SLOT_BUFFER_MINUTES,
  nowMs: number = Date.now()
): string | null {
  for (const slot of TIME_SLOTS) {
    if (!isSlotElapsed(dateKey, slot, bufferMinutes, nowMs)) {
      return slot;
    }
  }
  return null;
}

export function getNextOpenDateKeyWithSlots(
  bufferMinutes: number = DEFAULT_SLOT_BUFFER_MINUTES,
  nowMs: number = Date.now()
): { dateKey: string; skippedToday: boolean } {
  const ist = getIstNowParts(nowMs);
  const start = new Date(Date.UTC(ist.year, ist.month, ist.day));
  let skippedToday = false;

  for (let i = 0; i < 14; i++) {
    const candidate = new Date(start.getTime() + i * 86_400_000);
    const key = makeDateKey(
      candidate.getUTCFullYear(),
      candidate.getUTCMonth(),
      candidate.getUTCDate()
    );
    const isFriday = candidate.getUTCDay() === 5;
    if (isFriday) {
      if (i === 0) skippedToday = true;
      continue;
    }
    if (i === 0 && !getFirstAvailableSlot(key, bufferMinutes, nowMs)) {
      skippedToday = true;
      continue;
    }
    return { dateKey: key, skippedToday };
  }

  return { dateKey: ist.dateKey, skippedToday };
}
