import type { ReactNode } from "react";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

type SplitPanelProps = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  body?: string;
  cta?: { href: string; label: string };
  src: string;
  alt: string;
  position?: string;
  /** photo on the left instead of the right */
  reverse?: boolean;
  children?: ReactNode;
};

/**
 * Panneau plein écran « à la Popolare » : une moitié texte éditorial, une moitié
 * grande photo (parallax). Texte et photo se révèlent au scroll. Les côtés
 * s'alternent (`reverse`) pour le rythme. Sur mobile : photo puis texte.
 */
export function SplitPanel({
  id,
  eyebrow,
  title,
  body,
  cta,
  src,
  alt,
  position = "center 50%",
  reverse = false,
  children,
}: SplitPanelProps) {
  return (
    <section id={id} className="relative scroll-mt-16 bg-carbone">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:min-h-screen lg:grid-cols-2">
        {/* Texte */}
        <div
          className={`flex flex-col justify-center px-5 py-16 sm:px-8 lg:px-14 lg:py-24 ${
            reverse ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <Reveal className="max-w-xl">
            <p className="eyebrow flex items-center gap-3 text-ember">
              <span className="h-px w-8 bg-ember" />
              {eyebrow}
            </p>
            <h2 className="font-display mt-5 text-[clamp(2.5rem,5.5vw,4.4rem)] font-semibold leading-[1.02] text-cream">
              {title}
            </h2>
            {body && (
              <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-cream-muted">
                {body}
              </p>
            )}
            {children}
            {cta && (
              <a
                href={cta.href}
                className="mt-9 inline-flex w-fit items-center gap-2 rounded-full border border-cream/25 px-7 py-3.5 text-base font-semibold text-cream transition-colors duration-200 hover:border-ember hover:text-ember"
              >
                {cta.label}
              </a>
            )}
          </Reveal>
        </div>

        {/* Photo */}
        <div className={reverse ? "lg:order-1" : "lg:order-2"}>
          <Reveal className="block h-[58vh] min-h-[360px] lg:h-full">
            <Photo
              src={src}
              alt={alt}
              parallax
              position={position}
              className="h-full w-full"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
