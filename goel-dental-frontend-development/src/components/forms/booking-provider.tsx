"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { trackEvent } from "@/lib/analytics";

export interface BookingModalOptions {
  concern?: string;
  note?: string;
  source?: string;
}

interface BookingContextValue {
  openBookingModal: (options?: BookingModalOptions) => void;
  closeBookingModal: () => void;
}

const BookingContext = createContext<BookingContextValue>({
  openBookingModal: () => {},
  closeBookingModal: () => {},
});

export function useBookingModal() {
  return useContext(BookingContext);
}

export function triggerBookingModal(options?: BookingModalOptions) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<BookingModalOptions>("gd:open-booking", { detail: options ?? {} }));
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<BookingModalOptions>({});
  const [instanceKey, setInstanceKey] = useState(0);

  const openBookingModal = useCallback((opts: BookingModalOptions = {}) => {
    setOptions(opts);
    setInstanceKey((k) => k + 1);
    setOpen(true);
    trackEvent("book_appointment_modal_open", {
      source: opts.source ?? "cta",
      concern: opts.concern ?? "",
    });
  }, []);

  const closeBookingModal = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    const onCustomOpen = (e: Event) => {
      const detail = (e as CustomEvent<BookingModalOptions>).detail ?? {};
      openBookingModal(detail);
    };
    window.addEventListener("gd:open-booking", onCustomOpen);
    return () => window.removeEventListener("gd:open-booking", onCustomOpen);
  }, [openBookingModal]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBookingModal();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, closeBookingModal]);

  return (
    <BookingContext.Provider value={{ openBookingModal, closeBookingModal }}>
      {children}

      {open && (
        <div
          className="gd-modal-backdrop gd-booking-backdrop"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeBookingModal();
          }}
        >
          <section
            className="gd-modal gd-modal-booking"
            role="dialog"
            aria-modal="true"
            aria-label="Direct Clinic Scheduling"
          >
            <button
              type="button"
              className="gd-modal-close"
              onClick={closeBookingModal}
              aria-label="Close appointment form"
            >
              <X size={20} />
            </button>
            <AppointmentForm
              key={instanceKey}
              defaultConcern={options.concern ?? ""}
              defaultNote={options.note ?? ""}
            />
          </section>
        </div>
      )}
    </BookingContext.Provider>
  );
}

interface BookAppointmentButtonProps {
  children: ReactNode;
  className?: string;
  concern?: string;
  note?: string;
  source?: string;
  onClickBefore?: () => void;
}

export function BookAppointmentButton({
  children,
  className = "button button-primary",
  concern,
  note,
  source,
  onClickBefore,
}: BookAppointmentButtonProps) {
  const { openBookingModal } = useBookingModal();

  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onClickBefore?.();
        openBookingModal({ concern, note, source });
      }}
    >
      {children}
    </button>
  );
}

