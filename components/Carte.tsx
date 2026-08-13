import {
  pizzaBases,
  pizzaSizes,
  roules,
  sandwichs,
  menuMidi,
  menuBambino,
  salades,
  pates,
  gratins,
  desserts,
  glaces,
  boissons,
  type Pizza,
} from "@/data/menu";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";

const euro = (n: number) =>
  n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });

function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 2.6l2.5 5.9 6.4.5-4.9 4.2 1.5 6.2L12 16.9 6 19.4l1.5-6.2L2.6 9l6.4-.5L12 2.6z" />
    </svg>
  );
}

function PizzaRow({ pizza }: { pizza: Pizza }) {
  return (
    <li className="border-b border-hairline-dark py-3.5 last:border-0">
      <h4 className="font-display flex items-center gap-2 text-lg font-semibold leading-tight text-cream">
        {pizza.name}
        {pizza.signature && (
          <span title="Signature Caprera">
            <Star className="h-3.5 w-3.5 text-ember" />
          </span>
        )}
      </h4>
      <p className="mt-1 text-sm leading-relaxed text-cream-muted">{pizza.ingredients}</p>
    </li>
  );
}

function SimpleList({
  items,
  price,
}: {
  items: { name: string; ingredients: string }[];
  price?: number;
}) {
  return (
    <ul>
      {items.map((it) => (
        <li key={it.name} className="border-b border-hairline-dark py-3 last:border-0">
          <div className="flex items-baseline gap-2">
            <h4 className="font-display text-base font-semibold text-cream">{it.name}</h4>
            {price != null && (
              <>
                <span className="leader" aria-hidden />
                <span className="font-display text-base font-semibold text-ember">
                  {euro(price)}
                </span>
              </>
            )}
          </div>
          <p className="mt-0.5 text-sm leading-relaxed text-cream-muted">{it.ingredients}</p>
        </li>
      ))}
    </ul>
  );
}

export function Carte() {
  return (
    <section id="carte" className="relative scroll-mt-20 bg-carbone py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <Reveal className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3 text-ember">
            <span className="text-cream-muted/70">01</span>
            <span className="h-px w-8 bg-ember" />
            La carte
          </p>
          <h2 className="font-display mt-5 text-[clamp(2.4rem,6vw,4rem)] font-semibold text-cream">
            Tout est fait maison,
            <br />
            <span className="italic text-ember">à la main.</span>
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-cream-muted">
            Pizzas base tomate ou crème fraîche, recettes exclusives, roulés gratinés,
            sandwichs au four, salades, pâtes et gratins. Trois tailles, un seul four à pain.
          </p>
        </Reveal>

        {/* Size legend */}
        <Reveal className="mt-10">
          <div className="flex flex-wrap gap-3">
            {pizzaSizes.map((s) => (
              <div
                key={s.key}
                className="flex items-center gap-2.5 rounded-full border border-hairline-dark bg-carbone-soft px-4 py-2"
              >
                <span className="font-display text-base font-semibold text-cream">{s.label}</span>
                <span className="text-xs uppercase tracking-wider text-cream-muted">{s.diameter}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Pizza bases */}
        <div className="mt-14 space-y-16">
          {pizzaBases.map((base) => (
            <Reveal key={base.id}>
              <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-b-2 border-cream/12 pb-5">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-cream sm:text-3xl">
                    {base.title}
                  </h3>
                  <p className="mt-1 text-sm text-cream-muted">{base.kicker}</p>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
                  {pizzaSizes.map((s) => (
                    <span key={s.key} className="text-cream-muted">
                      {s.label}{" "}
                      <span className="font-display font-semibold text-cream">
                        dès {euro(base.from[s.key])}
                      </span>
                    </span>
                  ))}
                </div>
              </div>

              <ul className="mt-2 grid grid-cols-1 gap-x-12 md:grid-cols-2">
                {base.pizzas.map((p) => (
                  <PizzaRow key={p.name} pizza={p} />
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 flex items-center gap-2 text-sm text-cream-muted">
          <Star className="h-3.5 w-3.5 text-ember" /> Nos signatures — les plus commandées.
        </p>

        {/* Formules band */}
        <Reveal className="mt-20">
          <div className="grain relative overflow-hidden rounded-[1.75rem] bg-carbone-soft px-6 py-10 text-cream ring-1 ring-wheat/15 sm:px-10 sm:py-12">
            <div className="ember-glow pointer-events-none absolute inset-0 opacity-80" aria-hidden />
            <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr]">
              {/* Menu Midi */}
              <div>
                <div className="flex items-end justify-between gap-4 border-b border-hairline-dark pb-4">
                  <div>
                    <p className="eyebrow text-ember">Le midi</p>
                    <h3 className="font-display mt-2 text-2xl font-semibold sm:text-3xl">
                      Menu Midi
                    </h3>
                  </div>
                  <span className="font-display shrink-0 rounded-full bg-ember px-4 py-1.5 text-lg font-semibold text-carbone">
                    {euro(menuMidi.price)}
                  </span>
                </div>
                <ul className="mt-5 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                  {menuMidi.items.map((m) => (
                    <li key={m.name} className="border-b border-hairline-dark/60 py-3 last:border-0">
                      <h4 className="font-display text-base font-semibold text-cream">{m.name}</h4>
                      <p className="mt-0.5 text-sm text-cream-muted">{m.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bambino + note */}
              <div className="flex flex-col gap-6">
                <div className="rounded-2xl border border-hairline-dark bg-carbone-soft/60 p-6">
                  <p className="eyebrow text-wheat">Pour les enfants</p>
                  <h3 className="font-display mt-2 text-xl font-semibold text-cream">
                    Menu Bambino
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {menuBambino.contents.map((c) => (
                      <li
                        key={c}
                        className="rounded-full border border-hairline-dark px-3 py-1 text-sm text-cream-muted"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={`tel:${site.phone.orderTel}`}
                  className="group flex items-center justify-between rounded-2xl bg-cream px-6 py-5 text-carbone transition-colors hover:bg-cream-soft"
                >
                  <span>
                    <span className="font-display block text-lg font-semibold">
                      Composez votre commande
                    </span>
                    <span className="text-sm text-carbone/60">Sur place · à emporter · livraison</span>
                  </span>
                  <span className="font-display text-lg font-semibold text-ember">
                    {site.phone.orderDisplay}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Roulés & Sandwichs */}
        <div className="mt-20 grid gap-x-12 gap-y-14 lg:grid-cols-2">
          <Reveal>
            <MenuHeader
              title="Roulés gratinés"
              note="Sandwich farci de pâte à pizza, gratiné au four"
              price={roules.price}
              extra={`+ ${euro(roules.drink)} boisson 33cl`}
            />
            <SimpleList items={roules.items} />
          </Reveal>
          <Reveal>
            <MenuHeader
              title="Sandwichs au four"
              note="Servis avec des frites"
              price={sandwichs.price}
              extra={`+ ${euro(sandwichs.drink)} boisson 33cl`}
            />
            <SimpleList items={sandwichs.items} />
          </Reveal>
        </div>

        {/* Sides: Salades / Pâtes / Gratins */}
        <div className="mt-20 grid gap-x-12 gap-y-14 md:grid-cols-3">
          <Reveal>
            <MenuHeader title="Salades" note="Servies avec pain" />
            <SimpleList items={salades} />
          </Reveal>
          <Reveal delay={80}>
            <MenuHeader title="Pâtes" note="Penne al dente" />
            <SimpleList items={pates} />
          </Reveal>
          <Reveal delay={160}>
            <MenuHeader title="Gratins" note="Avec un pain maison" />
            <SimpleList items={gratins} />
          </Reveal>
        </div>

        {/* Desserts / Glaces / Boissons */}
        <div className="mt-20 grid gap-x-12 gap-y-14 md:grid-cols-3">
          <Reveal>
            <MenuHeader title="Desserts" />
            <SimpleList items={desserts} />
          </Reveal>
          <Reveal delay={80}>
            <MenuHeader title="Glaces" note="Häagen-Dazs · Ben & Jerry's" />
            <SimpleList items={glaces} />
          </Reveal>
          <Reveal delay={160}>
            <MenuHeader title="Boissons" />
            <SimpleList items={boissons} />
          </Reveal>
        </div>

        <p className="mt-14 max-w-2xl text-sm leading-relaxed text-cream-muted">
          Ingrédients personnalisables. Certains prix peuvent varier selon la taille et le mode
          (sur place, à emporter ou en livraison). Pour la carte complète et le détail des prix,
          appelez-nous — on prend le temps.
        </p>
      </div>
    </section>
  );
}

function MenuHeader({
  title,
  note,
  price,
  extra,
}: {
  title: string;
  note?: string;
  price?: number;
  extra?: string;
}) {
  return (
    <div className="mb-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-b-2 border-cream/12 pb-4">
      <div>
        <h3 className="font-display text-2xl font-semibold text-cream">{title}</h3>
        {note && <p className="mt-1 text-sm text-cream-muted">{note}</p>}
      </div>
      {price != null && (
        <div className="text-right">
          <span className="font-display rounded-full bg-ember px-3.5 py-1 text-base font-semibold text-carbone">
            {euro(price)}
          </span>
          {extra && <p className="mt-1.5 text-xs text-cream-muted">{extra}</p>}
        </div>
      )}
    </div>
  );
}
