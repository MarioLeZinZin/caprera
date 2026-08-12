import { site, hours } from "@/lib/site";

export function Footer() {
  return (
    <footer className="grain relative isolate overflow-hidden bg-carbone px-5 py-16 text-cream-muted sm:px-8">
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <p className="font-display text-2xl font-semibold text-cream">
              Caprera<span className="text-ember">.</span> Pizza
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed">
              Pizzeria artisanale à {site.city}. Pâte fraîche maison, garnie à la main,
              cuite au four à pain.
            </p>
            <p className="mt-4 font-display text-lg italic text-cream/80">{site.tagline}</p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="eyebrow text-cream-muted/70">Contact</h3>
            <address className="mt-4 space-y-1 text-sm not-italic">
              <p className="text-cream">{site.name}</p>
              <p>{site.address.street}</p>
              <p>
                {site.address.postalCode} {site.address.city}
              </p>
            </address>
            <div className="mt-4 space-y-1.5 text-sm">
              <a
                href={`tel:${site.phone.orderTel}`}
                className="block font-medium text-cream transition-colors hover:text-ember"
              >
                {site.phone.orderDisplay}
              </a>
              <p className="text-cream-muted">
                Saturation :{" "}
                <a href={`tel:${site.phone.backupTel}`} className="hover:text-cream">
                  {site.phone.backupDisplay}
                </a>
              </p>
            </div>
            <div className="mt-4 flex gap-4 text-sm">
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-cream"
              >
                Facebook
              </a>
              <a
                href={site.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-cream"
              >
                Itinéraire
              </a>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="eyebrow text-cream-muted/70">Horaires</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {hours.map((b) => (
                <li key={b.label} className="flex justify-between gap-4">
                  <span className={b.closed ? "text-cream-muted" : "text-cream"}>{b.label}</span>
                  <span className="text-right">{b.display.join(" · ")}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-hairline-dark pt-6 text-xs text-cream-muted/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Caprera Pizza — Tous droits réservés.</p>
          <p>Sur place · à emporter · livraison jusqu&apos;à 20 km.</p>
        </div>
      </div>
    </footer>
  );
}
