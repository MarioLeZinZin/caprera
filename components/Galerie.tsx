import { Reveal } from "./Reveal";

/** Sélection de visuels réels de la maison (mosaïque, ratios naturels). */
const shots = [
  { src: "/images/galerie-01.webp", alt: "Pizza garnie sur pelle en bois, tout juste sortie du four" },
  { src: "/images/galerie-02.webp", alt: "Pizza blanche gratinée, gros plan sur la mozzarella" },
  { src: "/images/galerie-06.webp", alt: "Pizza en cuisson dans le four à pain" },
  { src: "/images/galerie-08.webp", alt: "Roulé farci gratiné au four" },
  { src: "/images/galerie-05.webp", alt: "Pizza généreuse prête à être dégustée" },
  { src: "/images/galerie-04.webp", alt: "Gratin maison doré au four" },
];

export function Galerie() {
  return (
    <section className="relative scroll-mt-20 bg-carbone py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3 text-ember">
            <span className="h-px w-8 bg-ember" />
            En images
          </p>
          <h2 className="font-display mt-5 text-[clamp(2.4rem,6vw,4rem)] font-semibold text-cream">
            Tout se joue
            <br />
            <span className="italic text-ember">au four.</span>
          </h2>
        </Reveal>

        <Reveal className="mt-12">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>figure]:mb-4">
            {shots.map((s) => (
              <figure
                key={s.src}
                className="overflow-hidden rounded-2xl ring-1 ring-wheat/12"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.src}
                  alt={s.alt}
                  loading="lazy"
                  decoding="async"
                  className="block w-full transition-transform duration-700 ease-out hover:scale-[1.045]"
                />
              </figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
