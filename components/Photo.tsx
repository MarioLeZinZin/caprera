"use client";

import { useEffect, useRef, useState } from "react";

type PhotoProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** eager-load above-the-fold images (hero) */
  priority?: boolean;
  /** object position, e.g. "center 40%" */
  position?: string;
  /** scroll-linked parallax drift (disabled under prefers-reduced-motion) */
  parallax?: boolean;
  children?: React.ReactNode;
};

/**
 * Renders a photo over a designed warm fallback surface.
 * The fallback is painted *behind* the image: an opaque photo simply covers it,
 * so there is no dependence on the flaky `onLoad` event. If the file is missing
 * (404), `onError` removes the image and the designed fallback shows through.
 *
 * With `parallax`, the image drifts against the scroll (scaled up so its edges
 * never show), giving the "site comes alive on scroll" feel — respecting
 * prefers-reduced-motion.
 */
export function Photo({
  src,
  alt,
  className = "",
  imgClassName = "",
  priority = false,
  position = "center",
  parallax = false,
  children,
}: PhotoProps) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!parallax) return;
    const el = imgRef.current;
    const wrap = el?.parentElement;
    if (!el || !wrap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = wrap.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - window.innerHeight / 2;
      const ratio = Math.max(-1, Math.min(1, center / window.innerHeight));
      el.style.transform = `translate3d(0, ${(-ratio * 44).toFixed(1)}px, 0) scale(1.16)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [parallax]);

  return (
    <div className={`relative overflow-hidden bg-carbone-soft ${className}`}>
      {/* Designed fallback: warm oven gradient + grain, always painted behind the photo */}
      <div
        aria-hidden
        className="grain absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 70% 20%, #dbe8f5 0%, #eaf1fa 45%, #ffffff 100%)",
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
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onError={() => setFailed(true)}
          style={{
            objectPosition: position,
            ...(parallax ? { transform: "scale(1.16)", willChange: "transform" } : {}),
          }}
          className={`relative h-full w-full object-cover ${imgClassName}`}
        />
      )}

      {children}
    </div>
  );
}
