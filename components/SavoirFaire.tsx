import { Reveal } from "./Reveal";

/** The four pillars, each backed by a real engagement printed on the flyer. */
const pillars = [
  {
    n: "01",
    title: "Pâte fraîche maison",
    text: "La pâte est fabriquée chaque jour, selon une recette artisanale.",
  },
  {
    n: "02",
    title: "Garnie à la main",
    text: "Chaque pizza est étalée puis garnie à la main, une par une.",
  },
  {
    n: "03",
    title: "Cuite au four à pain",
    text: "La cuisson se fait au four à pain, pour une pâte gonflée et dorée.",
  },
  {
    n: "04",
    title: "Produits frais choisis",
    text: "Les ingrédients sont sélectionnés pour leur qualité et leur fraîcheur.",
  },
];

/** Verbatim engagements from the flyer — real copy, nothing invented. */
const engagements = [
  "Une pâte fabriquée chaque jour",
  "Étalée et garnie à la main",
  "Cuite dans un four à pain",
  "Des ingrédients frais et naturels",
  "Choisis pour leur qualité",
  "Le respect des normes alimentaires",
  "Le respect de ses clients",
];

export function SavoirFaire() {
  return (
    <section
      id="savoir-faire"
      className="grain relative isolate scroll-mt-20 overflow-hidden bg-carbone py-20 text-cream sm:py-28"
    >
      <div className="ember-glow pointer-events-none absolute inset-0 opacity-70" aria-hidden />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3 text-ember">
            <span className="text-cream-muted/60">02</span>
            <span className="h-px w-8 bg-ember" />
            Notre savoir-faire
          </p>
          <h2 className="font-display mt-5 text-[clamp(2.4rem,6vw,4rem)] font-semibold">
            La différence se joue
            <br />
            <span className="italic text-ember">dans les mains.</span>
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-cream-muted">
            Pas de raccourci, pas de pâte industrielle. Chez Caprera, la pizza se prépare
            comme elle devrait toujours l&apos;être : à la main, avec des produits frais,
            et cuite au feu du four à pain.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-hairline-dark bg-hairline-dark sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.n} className="bg-carbone" delay={i * 90}>
              <div className="flex h-full flex-col p-7">
                <span className="font-display text-sm font-semibold text-ember">{p.n}</span>
                <h3 className="font-display mt-6 text-xl font-semibold text-cream">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream-muted">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Marquee of real engagements */}
      <div className="relative z-10 mt-16 flex overflow-hidden border-y border-hairline-dark py-5">
        <div className="marquee-track flex shrink-0 items-center gap-8 whitespace-nowrap pr-8">
          {[...engagements, ...engagements].map((e, i) => (
            <span key={i} className="flex items-center gap-8">
              <span className="font-display text-lg italic text-cream-muted">{e}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
