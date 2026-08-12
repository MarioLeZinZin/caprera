import { site } from "@/lib/site";
import { Reveal } from "./Reveal";
import { OpenStatus } from "./OpenStatus";

export function Commande() {
  return (
    <section
      id="commander"
      className="grain relative isolate scroll-mt-20 overflow-hidden bg-ember-deep py-24 text-cream-soft sm:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-90"
        aria-hidden
        style={{
          background:
            "radial-gradient(80% 80% at 50% -10%, rgba(215,84,29,0.9), rgba(178,60,18,0.2) 55%, rgba(23,16,11,0.75) 100%)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow text-cream-soft/80">Une faim de pizza&nbsp;?</p>
          <h2 className="font-display mt-5 text-[clamp(2.4rem,7vw,4.5rem)] font-semibold leading-[1.02] text-cream-soft">
            On la prépare,
            <br />
            <span className="italic">vous n&apos;avez qu&apos;à appeler.</span>
          </h2>

          <a
            href={`tel:${site.phone.orderTel}`}
            className="font-display mt-10 inline-block text-[clamp(2.6rem,10vw,5rem)] font-semibold tracking-tight text-cream-soft underline decoration-cream-soft/30 decoration-2 underline-offset-8 transition-colors hover:decoration-cream-soft"
            aria-label={`Appeler pour commander au ${site.phone.orderDisplay}`}
          >
            {site.phone.orderDisplay}
          </a>

          <div className="mt-10 flex flex-col items-center gap-4">
            <a
              href={`tel:${site.phone.orderTel}`}
              className="inline-flex items-center gap-2.5 rounded-full bg-carbone px-8 py-4 text-base font-semibold text-cream shadow-xl transition-transform duration-200 hover:-translate-y-0.5"
            >
              <PhoneIcon className="h-5 w-5" />
              Commander par téléphone
            </a>
            <OpenStatus dark className="!text-cream-soft/80" />
          </div>

          <p className="mt-8 text-sm text-cream-soft/70">
            En cas de saturation :{" "}
            <a
              href={`tel:${site.phone.backupTel}`}
              className="font-medium text-cream-soft underline underline-offset-4 hover:no-underline"
            >
              {site.phone.backupDisplay}
            </a>
          </p>
        </Reveal>
      </div>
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
