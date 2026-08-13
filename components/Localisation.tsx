import { site } from "@/lib/site";
import { Reveal } from "./Reveal";
import { Hours } from "./Hours";

export function Localisation() {
  return (
    <section id="nous-trouver" className="scroll-mt-20 bg-carbone py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3 text-ember">
            <span className="text-cream-muted/70">03</span>
            <span className="h-px w-8 bg-ember" />
            Nous trouver
          </p>
          <h2 className="font-display mt-5 text-[clamp(2.4rem,6vw,4rem)] font-semibold text-cream">
            Passez nous voir.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Address + directions */}
          <Reveal className="flex">
            <div className="grain relative flex w-full flex-col overflow-hidden rounded-[1.5rem] bg-carbone-soft p-8 text-cream ring-1 ring-wheat/12 sm:p-10">
              <div className="ember-glow pointer-events-none absolute inset-0 opacity-60" aria-hidden />
              <div className="relative flex flex-1 flex-col">
                <p className="eyebrow text-ember">Adresse</p>
                <p className="font-display mt-4 text-2xl font-semibold leading-snug">
                  {site.name}
                  <br />
                  {site.address.street}
                  <br />
                  {site.address.postalCode} {site.address.city}
                </p>

                <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream-muted">
                  {site.delivery}
                </p>

                <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
                  <a
                    href={site.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-ember px-6 py-3.5 text-sm font-semibold text-carbone transition-colors hover:bg-ember-deep"
                  >
                    <PinIcon className="h-4 w-4" />
                    Itinéraire
                  </a>
                  <a
                    href={`tel:${site.phone.orderTel}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/25 px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-cream/5"
                  >
                    Appeler · {site.phone.orderDisplay}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Hours */}
          <Reveal className="flex" delay={100}>
            <div className="flex w-full flex-col rounded-[1.5rem] border border-hairline-dark bg-carbone-soft p-8 sm:p-10">
              <Hours />
              <p className="mt-6 text-sm text-cream-muted">
                Commandes et livraison aux mêmes horaires. Fermé le lundi.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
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
