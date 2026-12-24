"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowUpRight,
  Calendar as CalendarIcon,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Lock,
  MessageCircle,
  Plus,
} from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import {
  DEFAULT_SLOT_BUFFER_MINUTES,
  getFirstAvailableSlot,
  getIstNowParts,
  getNextOpenDateKeyWithSlots,
  isSlotElapsed,
  makeDateKey,
  TIME_SLOTS,
} from "@/lib/appointment-slots";
import { getAttributionParams, trackEvent } from "@/lib/analytics";
import { COUNTRY_CODES, normalizePhoneInput, validatePhoneNumber } from "@/lib/validation";
import { InvisibleTurnstile } from "@/components/forms/invisible-turnstile";

const QUICK_CONCERNS = [
  "Tooth Pain",
  "Cleaning/GBT",
  "Implants",
  "Veneers/Crowns",
  "Aligners/Braces",
  "Kids",
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const SHORT_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const SHORT_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const FULL_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

let cachedIstSnapshot: string | null = null;

function buildIstSnapshot(): string {
  const p = getIstNowParts();
  return `${p.dateKey}|${p.minutesSinceMidnight}`;
}

function subscribeIstNow(callback: () => void) {
  const id = setInterval(() => {
    const next = buildIstSnapshot();
    if (next !== cachedIstSnapshot) {
      cachedIstSnapshot = next;
      callback();
    }
  }, 60_000);
  return () => clearInterval(id);
}

function getIstSnapshot(): string {
  if (!cachedIstSnapshot) {
    cachedIstSnapshot = buildIstSnapshot();
  }
  return cachedIstSnapshot;
}

function getServerIstSnapshot(): string {
  return "";
}

function parseDateKey(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function isFridayKey(key: string): boolean {
  return parseDateKey(key).getUTCDay() === 5;
}

function formatReadableDate(key: string): string {
  const date = parseDateKey(key);
  const dayName = SHORT_DAYS[date.getUTCDay()];
  const dayNum = date.getUTCDate();
  const monthName = SHORT_MONTHS[date.getUTCMonth()];
  return `${dayName}, ${dayNum} ${monthName}`;
}

function addMonths(year: number, month: number, offset: number): { year: number; month: number } {
  const total = year * 12 + month + offset;
  return { year: Math.floor(total / 12), month: total % 12 };
}

interface AppointmentFormProps {
  defaultConcern?: string;
  defaultNote?: string;
  compact?: boolean;
}

export function AppointmentForm({
  defaultConcern = "",
  defaultNote = "",
  compact = false,
}: AppointmentFormProps) {
  const istSnapshot = useSyncExternalStore(subscribeIstNow, getIstSnapshot, getServerIstSnapshot);
  const istNow = useMemo(() => {
    if (!istSnapshot) return null;
    const [dKey, minsStr] = istSnapshot.split("|");
    const [y, m, d] = dKey.split("-").map(Number);
    return {
      year: y,
      month: m - 1,
      day: d,
      dateKey: dKey,
      minutesSinceMidnight: Number(minsStr),
    };
  }, [istSnapshot]);
  const todayKey = istNow?.dateKey ?? "";
  const today = istNow;
  const maxMonth = useMemo(
    () => (today ? addMonths(today.year, today.month, 5) : null),
    [today]
  );

  // Convert IST snapshot into a stable timestamp for slot-expiry checks (safe for React Compiler purity)
  const istNowMs = useMemo(() => {
    if (!istNow) return null;
    const hours = Math.floor(istNow.minutesSinceMidnight / 60);
    const mins = istNow.minutesSinceMidnight % 60;
    return Date.UTC(istNow.year, istNow.month, istNow.day, hours, mins) - 330 * 60 * 1000;
  }, [istNow]);

  const defaultDateInfo = useMemo(
    () => (istNowMs !== null ? getNextOpenDateKeyWithSlots(DEFAULT_SLOT_BUFFER_MINUTES, istNowMs) : null),
    [istNowMs]
  );

  const [concern, setConcern] = useState<string>(defaultConcern);
  const [selectedDateOverride, setSelectedDate] = useState<string | null>(null);
  const [viewMonthOverride, setViewMonth] = useState<{ year: number; month: number } | null>(null);
  const selectedDate = selectedDateOverride ?? defaultDateInfo?.dateKey ?? "";
  const viewMonth = useMemo(
    () => viewMonthOverride ?? (today ? { year: today.year, month: today.month } : null),
    [viewMonthOverride, today]
  );
  const [selectedTimeOverride, setSelectedTime] = useState<string>("12:00 PM");

  const isTodaySelected = Boolean(todayKey && selectedDate === todayKey);
  const todayHasNoSlotsLeft = useMemo(() => {
    if (!todayKey || istNowMs === null) return false;
    return getFirstAvailableSlot(todayKey, DEFAULT_SLOT_BUFFER_MINUTES, istNowMs) === null;
  }, [todayKey, istNowMs]);

  const slotStatuses = useMemo(
    () =>
      TIME_SLOTS.map((slot) => ({
        slot,
        elapsed: Boolean(
          selectedDate &&
            istNowMs !== null &&
            isSlotElapsed(selectedDate, slot, DEFAULT_SLOT_BUFFER_MINUTES, istNowMs)
        ),
      })),
    [selectedDate, istNowMs]
  );

  const hasAnyElapsedSlot = slotStatuses.some((s) => s.elapsed);
  const firstOpenSlot = slotStatuses.find((s) => !s.elapsed)?.slot ?? null;
  const selectedTime =
    !selectedDate || istNowMs === null
      ? selectedTimeOverride
      : slotStatuses.some((s) => s.slot === selectedTimeOverride && !s.elapsed)
        ? selectedTimeOverride
        : firstOpenSlot ?? "";
  const [name, setName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [mobile, setMobile] = useState("");
  const [showNote, setShowNote] = useState(true);
  const [notes, setNotes] = useState(defaultNote.slice(0, 150));
  const [websiteUrl, setWebsiteUrl] = useState(""); // Hidden Honeypot
  const [turnstileToken, setTurnstileToken] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [refCode, setRefCode] = useState("");
  const loadedAtRef = useRef<number>(0);

  useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  const countryConfig = COUNTRY_CODES.find((c) => c.code === countryCode) ?? COUNTRY_CODES[0];

  // Quick 5-day strip starting from today (showing Fri-OFF clearly)
  const quickDates = useMemo(() => {
    if (!today) return [];
    const base = new Date(Date.UTC(today.year, today.month, today.day));
    return Array.from({ length: 5 }, (_, idx) => {
      const d = new Date(base.getTime() + idx * 86_400_000);
      const key = makeDateKey(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
      const dow = d.getUTCDay();
      return {
        key,
        dayName: SHORT_DAYS[dow],
        dayNum: d.getUTCDate(),
        isFriday: dow === 5,
      };
    });
  }, [today]);

  // Monthly calendar cells
  const calendarCells = useMemo(() => {
    if (!viewMonth || !todayKey) return [];
    const firstDow = new Date(Date.UTC(viewMonth.year, viewMonth.month, 1)).getUTCDay();
    const daysInMonth = new Date(Date.UTC(viewMonth.year, viewMonth.month + 1, 0)).getUTCDate();
    const cells: Array<{
      key: string;
      day: number;
      isPast: boolean;
      isFriday: boolean;
      disabled: boolean;
    } | null> = [];

    for (let i = 0; i < firstDow; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const key = makeDateKey(viewMonth.year, viewMonth.month, d);
      const isPast = key < todayKey || (key === todayKey && todayHasNoSlotsLeft);
      const friday = isFridayKey(key);
      cells.push({
        key,
        day: d,
        isPast,
        isFriday: friday,
        disabled: isPast || friday,
      });
    }
    return cells;
  }, [viewMonth, todayKey, todayHasNoSlotsLeft]);

  const canGoPrev =
    Boolean(viewMonth && today) &&
    (viewMonth!.year > today!.year || (viewMonth!.year === today!.year && viewMonth!.month > today!.month));
  const canGoNext =
    Boolean(viewMonth && maxMonth) &&
    (viewMonth!.year < maxMonth!.year || (viewMonth!.year === maxMonth!.year && viewMonth!.month < maxMonth!.month));

  const shiftMonth = (delta: number) => {
    setViewMonth((prev) => {
      const base = prev ?? (today ? { year: today.year, month: today.month } : null);
      return base ? addMonths(base.year, base.month, delta) : null;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (name.trim().length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }

    const phoneValidation = validatePhoneNumber(countryCode, mobile);
    if (!phoneValidation.valid) {
      setErrorMsg(phoneValidation.error ?? "Please enter a valid mobile number.");
      return;
    }

    if (!selectedDate) {
      setErrorMsg("Please select an appointment date.");
      return;
    }

    if (!selectedTime || isSlotElapsed(selectedDate, selectedTime, 0)) {
      setErrorMsg("That time slot has already passed. Please select an upcoming time slot.");
      return;
    }

    if (Date.now() - loadedAtRef.current < 2500) {
      setErrorMsg("Please take a moment to review your selected time and details before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          countryCode,
          mobile: phoneValidation.digits,
          concern: concern || "General Consultation",
          dateKey: selectedDate,
          selectedDate: formatReadableDate(selectedDate),
          selectedTime,
          notes: notes.slice(0, 150),
          website_url: websiteUrl,
          turnstileToken,
          loadedAt: loadedAtRef.current,
          ...getAttributionParams(),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; referenceCode?: string; error?: string };

      if (!res.ok || !data.ok || !data.referenceCode) {
        setErrorMsg(data.error ?? "Could not confirm request. Please call +91 93102 07552.");
        setSubmitting(false);
        return;
      }

      setRefCode(data.referenceCode);
      trackEvent("book_appointment_submit", {
        concern: concern || "General Consultation",
        preferred_date: selectedDate,
        preferred_time: selectedTime,
        reference_code: data.referenceCode,
      });
      trackEvent("lead_generated", {
        source: "direct_clinic_scheduler",
        reference_code: data.referenceCode,
      });
    } catch {
      setErrorMsg("Network error. Please call +91 93102 07552 or message us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  if (refCode) {
    const readableDate = formatReadableDate(selectedDate);
    const waText = encodeURIComponent(
      `Hi Goel Dental, I booked an appointment (${refCode}) for ${readableDate} at ${selectedTime}${concern ? ` (${concern})` : ""
      }. Name: ${name}, Phone: ${countryCode} ${mobile}.`
    );

    return (
      <div className="gd-form-card gd-form-success">
        <span className="eyebrow">
          <CheckCircle2 size={15} /> REQUEST RECEIVED
        </span>
        <h3>Thank you, {name}. We will confirm shortly.</h3>
        <div className="gd-ref-box">
          <span>Reference Number</span>
          <strong>{refCode}</strong>
        </div>
        <p>
          Requested slot: <strong>{readableDate} · {selectedTime}</strong>
          {concern ? ` for ${concern}` : ""} at <strong>Goel Dental, Malviya Nagar</strong>. During clinic hours
          (Sat–Thu, 9:30 AM – 8:00 PM), our desk confirms via phone/WhatsApp within 30 minutes.
        </p>
        <div className="gd-form-success-actions">
          <a
            href={`${CLINIC_INFO.whatsappBase}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-primary"
            onClick={() => trackEvent("whatsapp_us", { reference_code: refCode })}
          >
            <MessageCircle size={16} /> Continue on WhatsApp <ArrowUpRight size={16} />
          </a>
          <button
            type="button"
            className="button button-outline"
            onClick={() => {
              setRefCode("");
              setName("");
              setMobile("");
              setNotes("");
              setShowNote(false);
              loadedAtRef.current = Date.now();
            }}
          >
            Book another visit
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="gd-form-card gd-scheduler-card" onSubmit={handleSubmit} noValidate>
      <div className="gd-form-header">
        <span className="eyebrow">DIRECT CLINIC SCHEDULING</span>
        <h3>Book your visit in under 30 seconds.</h3>
        <div className="gd-scheduler-checks">
          <span>
            <Check size={14} /> Written fee plan before starting
          </span>
          <span>
            <Check size={14} /> Instant WhatsApp &amp; SMS confirmation
          </span>
        </div>
      </div>

      {/* Hidden Honeypot Field for automated spam bots */}
      <div className="gd-honeypot" aria-hidden="true">
        <label htmlFor="gd-website-url">Website</label>
        <input
          id="gd-website-url"
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      {/* 1. Optional Concern */}
      <div className="gd-field">
        <span className="gd-label">1. WHAT BRINGS YOU IN? (Optional 1-tap)</span>
        <div className="gd-chip-select">
          {QUICK_CONCERNS.map((item) => {
            const active = concern === item;
            return (
              <button
                type="button"
                key={item}
                aria-pressed={active}
                className={`gd-select-chip${active ? " active" : ""}`}
                onClick={() => setConcern(active ? "" : item)}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Date Selection with Monthly Calendar (6 Months Window) */}
      <div className="gd-field">
        <div className="gd-scheduler-row-head">
          <span className="gd-label">2. SELECT DATE</span>
          <small className="gd-fri-note">Friday: Closed (Prior appointment / emergency)</small>
        </div>

        {/* Quick 5-day strip */}
        <div className="gd-quick-dates" role="group" aria-label="Quick upcoming dates">
          {quickDates.length === 0
            ? Array.from({ length: 5 }, (_, idx) => (
              <span key={idx} className="gd-date-pill gd-date-skeleton" aria-hidden="true">
                &nbsp;
              </span>
            ))
            : quickDates.map((d) => {
              const isTodayFull = d.key === todayKey && todayHasNoSlotsLeft;
              const disabled = d.isFriday || isTodayFull;
              const active = selectedDate === d.key;
              return (
                <button
                  type="button"
                  key={d.key}
                  disabled={disabled}
                  title={
                    d.isFriday
                      ? "Clinic closed on Fridays"
                      : isTodayFull
                        ? "All time slots for today have ended"
                        : undefined
                  }
                  className={`gd-date-pill${active ? " active" : ""}${disabled ? " off" : ""}`}
                  onClick={() => {
                    setSelectedDate(d.key);
                    const parsed = parseDateKey(d.key);
                    setViewMonth({ year: parsed.getUTCFullYear(), month: parsed.getUTCMonth() });
                  }}
                >
                  <span>
                    {d.isFriday ? "Fri-OFF" : isTodayFull ? `${d.dayName} (Full)` : `${d.dayName} ${d.dayNum}`}
                  </span>
                </button>
              );
            })}
        </div>

        {/* Interactive Monthly Calendar */}
        {!compact && viewMonth && (
          <div className="gd-calendar">
            <div className="gd-cal-head">
              <button
                type="button"
                className="gd-cal-nav"
                onClick={() => shiftMonth(-1)}
                disabled={!canGoPrev}
                aria-label="Previous month"
              >
                <ChevronLeft size={16} />
              </button>
              <strong>
                <CalendarIcon size={14} /> {FULL_MONTHS[viewMonth.month]} {viewMonth.year}
              </strong>
              <button
                type="button"
                className="gd-cal-nav"
                onClick={() => shiftMonth(1)}
                disabled={!canGoNext}
                aria-label="Next month"
              >
                <ChevronRight size={16} />
              </button>
            </div>
            <div className="gd-cal-weekdays">
              {WEEKDAYS.map((w) => (
                <span key={w} className={w === "Fr" ? "fri" : undefined}>
                  {w}
                </span>
              ))}
            </div>
            <div className="gd-cal-grid">
              {calendarCells.map((cell, idx) =>
                cell === null ? (
                  <span key={`empty-${idx}`} className="gd-cal-empty" />
                ) : (
                  <button
                    type="button"
                    key={cell.key}
                    disabled={cell.disabled}
                    aria-pressed={selectedDate === cell.key}
                    aria-label={
                      cell.isFriday
                        ? `${formatReadableDate(cell.key)} — Clinic closed on Fridays`
                        : formatReadableDate(cell.key)
                    }
                    className={`gd-cal-day${selectedDate === cell.key ? " active" : ""}${cell.isFriday ? " friday" : ""
                      }${cell.isPast ? " past" : ""}`}
                    onClick={() => setSelectedDate(cell.key)}
                  >
                    {cell.day}
                  </button>
                )
              )}
            </div>
          </div>
        )}
      </div>

      {/* 3. Horizontal Half-Hour Time Slots (09:30 AM to 07:30 PM) — hides elapsed today slots */}
      <div className="gd-field">
        <div className="gd-scheduler-row-head">
          <span className="gd-label">3. SELECT PREFERRED TIME</span>
          {isTodaySelected && hasAnyElapsedSlot && (
            <small className="gd-fri-note">Showing upcoming slots (IST)</small>
          )}
          {!isTodaySelected && todayHasNoSlotsLeft && (
            <small className="gd-fri-note">Today ended · showing next open day</small>
          )}
        </div>
        <div className="gd-time-strip" role="radiogroup" aria-label="Preferred appointment time slots">
          {slotStatuses.some((s) => !s.elapsed) ? (
            slotStatuses
              .filter((s) => !s.elapsed)
              .map(({ slot }) => {
                const active = selectedTime === slot;
                return (
                  <button
                    type="button"
                    role="radio"
                    aria-checked={active}
                    key={slot}
                    className={`gd-time-chip${active ? " active" : ""}`}
                    onClick={() => setSelectedTime(slot)}
                  >
                    {slot}
                  </button>
                );
              })
          ) : (
            <small className="gd-fri-note">
              No remaining slots today — please choose another date.
            </small>
          )}
        </div>
      </div>

      {/* 4. Patient Details */}
      <div className="gd-field">
        <span className="gd-label">4. YOUR DETAILS</span>
        <div className="gd-form-two-col">
          <input
            id="gd-appt-name"
            name="name"
            required
            aria-label="Full Name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name *"
            maxLength={80}
          />
          <div className="gd-phone-intl-wrap">
            <select
              id="gd-appt-country"
              name="countryCode"
              aria-label="Country dialing code"
              value={countryCode}
              onChange={(e) => {
                const nextCode = e.target.value;
                setCountryCode(nextCode);
                setMobile((prev) => normalizePhoneInput(nextCode, prev));
                setErrorMsg("");
              }}
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
            <input
              id="gd-appt-mobile"
              name="mobile"
              required
              aria-label="Mobile number"
              autoComplete="tel-national"
              inputMode="numeric"
              pattern={countryCode === "+91" ? "[6-9][0-9]{9}" : undefined}
              value={mobile}
              onChange={(e) => {
                setMobile(normalizePhoneInput(countryCode, e.target.value));
                if (errorMsg) setErrorMsg("");
              }}
              placeholder={`${countryConfig.placeholder} *`}
              maxLength={countryConfig.maxDigits}
            />
          </div>
        </div>
      </div>

      {/* Optional 150-char Note */}
      <div>
        {!showNote ? (
          <button type="button" className="gd-note-toggle" onClick={() => setShowNote(true)}>
            <Plus size={14} /> Add optional note / symptoms
          </button>
        ) : (
          <label className="gd-field">
            <span className="gd-label-row">
              <span>Reason for visit / symptoms (optional)</span>
              <small>{notes.length}/150</small>
            </span>
            <textarea
              id="gd-appt-notes"
              name="notes"
              rows={2}
              maxLength={150}
              value={notes}
              onChange={(e) => setNotes(e.target.value.slice(0, 150))}
              placeholder="Brief note or tooth location (max 150 characters)..."
            />
          </label>
        )}
      </div>

      <div className="gd-selected-summary">
        <span>Your Selected Time and Date:</span>{" "}
        <strong>
          {selectedDate ? `${formatReadableDate(selectedDate)} · ${selectedTime}` : selectedTime}
        </strong>
      </div>

      {errorMsg && (
        <p className="gd-form-error" role="alert">
          {errorMsg}
        </p>
      )}

      <button type="submit" disabled={submitting} className="button button-primary gd-modal-submit">
        {submitting ? (
          <>
            <Loader2 size={16} className="gd-spin" /> Confirming...
          </>
        ) : (
          <>
            Confirm Appointment <ArrowUpRight size={17} />
          </>
        )}
      </button>

      <InvisibleTurnstile onToken={setTurnstileToken} />

      <p className="gd-protected-note">
        <Lock size={12} /> Protected · No spam · Instant callback
      </p>
    </form>
  );
}
