"use client";

import { createContext, useCallback, useContext, useState } from "react";
import BookingModal from "./BookingModal";
import type { ServiceId } from "./services";

type BookingContextValue = {
  openBooking: (service?: ServiceId) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [initialService, setInitialService] = useState<ServiceId | undefined>();
  // Bumped on every open so the modal remounts with a fresh form.
  const [session, setSession] = useState(0);

  const openBooking = useCallback((service?: ServiceId) => {
    setInitialService(service);
    setSession((s) => s + 1);
    setOpen(true);
  }, []);

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
      {open && (
        <BookingModal
          key={session}
          initialService={initialService}
          onClose={() => setOpen(false)}
        />
      )}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}
