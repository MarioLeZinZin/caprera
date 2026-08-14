import { site } from "@/lib/site";
import { Photo } from "./Photo";
import { OpenStatus } from "./OpenStatus";

export function Hero() {
  return (
    <section
      id="top"
      className="grain relative isolate overflow-hidden bg-carbone text-cream"
    >
      <div className="ember-glow pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative z-10 mx-auto grid min-h-dvh max-w-6xl grid-cols-1 items-center gap-10 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 lg:pb-20 lg:pt-32">
        {/* Copy */}
        <div className="max-w-xl">
          <p className="eyebrow flex items-center gap-3 text-ember">
            <span className="h-px w-8 bg-ember" />
            Pizzeria artisanale
          </p>

          <h1 className="font-display mt-6 text-[clamp(2.9rem,9vw,5.6rem)] font-semibold">
            La pizza,
            <br />
            <span className="italic text-ember">cuite au feu</span>
            <br />
            du four à pain.
          </h1>

          <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-cream-muted">
            Pâte fraîche pétrie chaque jour, étalée et garnie à la main.{" "}
            <span className="text-cream">Plus de goût, plus de plaisir.</span>
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={`tel:${site.phone.orderTel}`}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-ember px-7 py-4 text-base font-semibold text-carbone shadow-lg shadow-ember/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-ember-deep"
            >
              <PhoneIcon className="h-5 w-5" />
              Commander
              <span className="text-carbone/70">· {site.phone.orderDisplay}</span>
            </a>
            <a
              href="#carte"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/25 px-7 py-4 text-base font-semibold text-cream transition-colors duration-200 hover:border-cream/60 hover:bg-cream/5"
            >
              Voir la carte
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <span className="inline-flex items-center gap-2 text-cream-muted">
              <PinIcon className="h-4 w-4 text-ember" />
              {site.city}
            </span>
            <span className="hidden h-4 w-px bg-hairline-dark sm:block" />
            <OpenStatus dark />
          </div>
        </div>

        {/* Image */}
        <div className="relative">
          <Photo
            src="/images/hero.jpg"
            alt="Une pizza Caprera tout juste sortie du four, devant la pizzeria à Saint-Martin-sur-le-Pré"
            priority
            parallax
            position="center 45%"
            className="aspect-[4/5] w-full rounded-[1.75rem] shadow-2xl shadow-black/40 ring-1 ring-cream/10 sm:aspect-[5/6] lg:aspect-[4/5]"
          />

          {/* Floating craft tag */}
          <div className="absolute -left-3 bottom-6 rotate-[-4deg] rounded-2xl bg-cream px-4 py-3 text-carbone shadow-xl sm:bottom-8 sm:left-6">
            <p className="font-display text-lg leading-none font-semibold">Four à pain</p>
            <p className="mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-muted">
              Fait main, chaque jour
            </p>
          </div>
        </div>
      </div>

      {/* bottom fade into the cream page */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-carbone"
        aria-hidden
      />
    </section>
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

function PinIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}
