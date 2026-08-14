import { Reveal } from "./Reveal";

/**
 * Section immersive « au scroll » (inspiration Circolo Popolare / Big Mamma) :
 * un panneau éditorial qui reste fixe (position: sticky) pendant qu'une rivière
 * de grandes photos défile à côté. 100 % CSS sticky — pas de librairie de scroll.
 */
const shots = [
  { src: "/images/galerie-01.webp", alt: "Pizza garnie sur pelle en bois, tout juste sortie du four" },
  { src: "/images/galerie-02.webp", alt: "Pizza blanche gratinée, gros plan sur la mozzarella" },
  { src: "/images/galerie-05.webp", alt: "Pizza généreuse prête à être dégustée" },
  { src: "/images/galerie-08.webp", alt: "Roulé farci gratiné au four" },
  { src: "/images/galerie-04.webp", alt: "Gratin maison doré au four" },
  { src: "/images/galerie-07.webp", alt: "Pizzas et plats à partager sur la table" },
];

export function Galerie() {
  return (
    <section id="galerie" className="relative scroll-mt-20 bg-carbone">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-x-12 px-5 sm:px-8 lg:grid-cols-2">
        {/* Panneau éditorial fixe */}
        <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-20">
          <div className="pt-20 lg:pt-0">
            <p className="eyebrow flex items-center gap-3 text-ember">
              <span className="h-px w-8 bg-ember" />
              En images
            </p>
            <h2 className="font-display mt-5 text-[clamp(2.4rem,6vw,4rem)] font-semibold text-cream">
              Tout se joue
              <br />
              <span className="italic text-ember">au four.</span>
            </h2>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-cream-muted">
              Pâte pétrie le matin, étalée et garnie à la main, saisie au feu du four
              à pain. Voilà à quoi ça ressemble, chez Caprera.
            </p>
            <a
              href="#carte"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-cream/25 px-7 py-3.5 text-base font-semibold text-cream transition-colors duration-200 hover:border-ember hover:text-ember"
            >
              Voir la carte
            </a>
          </div>
        </div>

        {/* Rivière de photos */}
        <div className="flex flex-col gap-5 py-16 sm:gap-6 lg:py-24">
          {shots.map((s, i) => (
            <Reveal key={s.src} delay={(i % 2) * 90}>
              <figure className="overflow-hidden rounded-[1.5rem] ring-1 ring-wheat/15">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.src}
                  alt={s.alt}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[4/5] w-full object-cover"
                />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
