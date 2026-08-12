"use client";

import { useState } from "react";

type PhotoProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** eager-load above-the-fold images (hero) */
  priority?: boolean;
  /** object position, e.g. "center 40%" */
  position?: string;
  children?: React.ReactNode;
};

/**
 * Renders a photo over a designed warm fallback surface.
 * The fallback is painted *behind* the image: an opaque photo simply covers it,
 * so there is no dependence on the flaky `onLoad` event (which never fires for
 * already-cached images). If the file is genuinely missing (404), `onError`
 * removes the image and the designed fallback shows through — no broken-image
 * icon, no fake stock photo.
 */
export function Photo({
  src,
  alt,
  className = "",
  imgClassName = "",
  priority = false,
  position = "center",
  children,
}: PhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-carbone-soft ${className}`}>
      {/* Designed fallback: warm oven gradient + grain, always painted behind the photo */}
      <div
        aria-hidden
        className="grain absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 70% 20%, #3a2213 0%, #241812 45%, #17100b 100%)",
        }}
      >
        <div className="ember-glow absolute inset-0" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-[clamp(2.5rem,7vw,5rem)] italic text-ember/25 select-none">
            Caprera
          </span>
        </div>
      </div>

      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onError={() => setFailed(true)}
          style={{ objectPosition: position }}
          className={`relative h-full w-full object-cover ${imgClassName}`}
        />
      )}

      {children}
    </div>
  );
}
