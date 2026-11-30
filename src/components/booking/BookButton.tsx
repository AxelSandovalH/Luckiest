"use client";

import { useBooking } from "./BookingContext";
import type { ServiceId } from "./services";

export default function BookButton({
  service,
  className,
  children,
}: {
  service?: ServiceId;
  className?: string;
  children: React.ReactNode;
}) {
  const { openBooking } = useBooking();
  return (
    <button type="button" onClick={() => openBooking(service)} className={className}>
      {children}
    </button>
  );
}
