"use client";

import { useEffect, useState } from "react";
import { getOpenStatus, type OpenStatus as Status } from "@/lib/hours";

/**
 * Live "open / closed" badge, computed in Europe/Paris time on the client.
 * Renders nothing until mounted to avoid hydration mismatch.
 */
export function OpenStatus({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const update = () => setStatus(getOpenStatus());
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  if (!status) {
    // reserve space to avoid layout shift
    return <span className={`inline-flex h-6 ${className}`} aria-hidden />;
  }

  return (
    <span
      className={`inline-flex items-center gap-2 text-sm font-medium ${
        dark ? "text-cream-muted" : "text-muted"
      } ${className}`}
      role="status"
    >
      <span className="relative flex h-2.5 w-2.5">
        {status.open && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-basil/70" />
        )}
        <span
          className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
            status.open ? "bg-basil" : "bg-ember"
          }`}
        />
      </span>
      {status.label}
    </span>
  );
}
