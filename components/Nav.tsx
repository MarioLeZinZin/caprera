"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const links = [
  { href: "#carte", label: "La carte" },
  { href: "#savoir-faire", label: "Savoir-faire" },
  { href: "#nous-trouver", label: "Nous trouver" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const onDark = !scrolled && !open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled
            ? "border-b border-hairline-dark/70 bg-carbone/90 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          {/* Wordmark */}
          <a
            href="#top"
            onClick={() => setOpen(false)}
            className={`font-display text-xl font-semibold tracking-tight transition-colors ${
              onDark ? "text-cream" : "text-cream"
            }`}
            aria-label="Caprera Pizza, accueil"
          >
            Caprera<span className="text-ember">.</span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-9 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`group relative text-sm font-medium transition-colors ${
                  onDark ? "text-cream/85 hover:text-cream" : "text-cream/70 hover:text-cream"
                }`}
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-ember transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href={`tel:${site.phone.orderTel}`}
              className="inline-flex items-center gap-2 rounded-full bg-ember px-5 py-2.5 text-sm font-semibold text-carbone shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-ember-deep"
            >
              <PhoneIcon className="h-4 w-4" />
              Commander
            </a>
          </div>

          {/* Mobile: phone + burger */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href={`tel:${site.phone.orderTel}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-ember px-4 py-2 text-sm font-semibold text-carbone"
            >
              <PhoneIcon className="h-4 w-4" />
              Commander
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                onDark ? "text-cream" : "text-cream"
              }`}
            >
              <span className="relative block h-4 w-5">
                <span
                  className={`absolute left-0 block h-0.5 w-5 bg-current transition-all duration-300 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 block h-0.5 w-5 bg-current transition-all duration-300 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-0.5 w-5 bg-current transition-all duration-300 ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen menu — sibling of <header> (hors du header) : un
          ancêtre avec backdrop-filter créerait un containing block qui
          réduirait cet overlay `fixed` à la boîte du header une fois scrollé. */}
      <div
        className={`fixed inset-0 top-0 z-40 flex flex-col bg-carbone px-6 pb-10 pt-24 transition-all duration-500 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="ember-glow pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative flex flex-1 flex-col">
          <nav className="flex flex-col gap-1">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-hairline-dark py-5 font-display text-3xl text-cream transition-colors hover:text-ember"
                style={{ transitionDelay: open ? `${i * 60}ms` : "0ms" }}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto space-y-4 pt-10">
            <a
              href={`tel:${site.phone.orderTel}`}
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-ember px-6 py-4 text-base font-semibold text-carbone"
            >
              <PhoneIcon className="h-5 w-5" />
              Commander · {site.phone.orderDisplay}
            </a>
            <p className="text-center text-sm text-cream-muted">{site.address.full}</p>
          </div>
        </div>
      </div>
    </>
  );
}

function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}
