"use client";

import { useState } from "react";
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

const TABS = [
  { id: "pizzas", label: "Pizzas" },
  { id: "formules", label: "Formules" },
  { id: "roules", label: "Roulés & sandwichs" },
  { id: "cote", label: "À côté" },
  { id: "sucre", label: "Desserts & boissons" },
] as const;

type TabId = (typeof TABS)[number]["id"];

/** Pizza : nom en avant, ingrédients révélés au survol (desktop) ou au tap (mobile). */
function PizzaName({
  pizza,
  open,
  onToggle,
}: {
  pizza: Pizza;
  open: boolean;
  onToggle: () => void;
}) {
  const [hover, setHover] = useState(false);
  const show = open || hover;
  return (
    <div
      className="break-inside-avoid border-b border-hairline-dark/50"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-baseline justify-between gap-3 py-3 text-left"
      >
        <span
          className={`font-display flex items-center gap-2 text-lg font-semibold transition-colors ${
            show ? "text-ember" : "text-cream"
          }`}
        >
          {pizza.name}
          {pizza.signature && <Star className="h-3.5 w-3.5 text-ember" />}
        </span>
        <span
          aria-hidden
          style={{ transform: show ? "rotate(45deg)" : "none" }}
          className={`shrink-0 transition-transform duration-200 ${
            show ? "text-ember" : "text-cream-muted"
          }`}
        >
          +
        </span>
      </button>
      {show && (
        <p className="pb-3 text-sm leading-relaxed text-cream-muted">{pizza.ingredients}</p>
      )}
    </div>
  );
}

function SubHeader({
  title,
  note,
  tiers,
  price,
  extra,
}: {
  title: string;
  note?: string;
  tiers?: { key: string; label: string; from: number }[];
  price?: number;
  extra?: string;
}) {
  return (
    <div className="mb-1 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b-2 border-cream/12 pb-4">
      <div>
        <h3 className="font-display text-2xl font-semibold text-cream sm:text-3xl">{title}</h3>
        {note && <p className="mt-1 text-sm text-cream-muted">{note}</p>}
      </div>
      {tiers && (
        <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
          {tiers.map((t) => (
            <span key={t.key} className="text-cream-muted">
              {t.label}{" "}
              <span className="font-display font-semibold text-cream">dès {euro(t.from)}</span>
            </span>
          ))}
        </div>
      )}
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

/** Liste nom + ingrédients (catégories courtes : roulés, salades…). */
function ItemList({ items }: { items: { name: string; ingredients: string }[] }) {
  return (
    <ul>
      {items.map((it) => (
        <li key={it.name} className="border-b border-hairline-dark/50 py-3 last:border-0">
          <h4 className="font-display text-base font-semibold text-cream">{it.name}</h4>
          <p className="mt-0.5 text-sm leading-relaxed text-cream-muted">{it.ingredients}</p>
        </li>
      ))}
    </ul>
  );
}

export function Carte() {
  const [tab, setTab] = useState<TabId>("pizzas");
  const [open, setOpen] = useState<Set<string>>(new Set());
  const toggle = (name: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });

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
            Choisissez une catégorie. Touchez une pizza pour voir sa garniture.
          </p>
        </Reveal>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Catégories de la carte"
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                  active
                    ? "bg-ember text-carbone"
                    : "border border-cream/20 text-cream/80 hover:border-ember hover:text-ember"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Panels */}
        <div className="mt-12">
          {tab === "pizzas" && (
            <div>
              <div className="mb-10 flex flex-wrap gap-3">
                {pizzaSizes.map((s) => (
                  <div
                    key={s.key}
                    className="flex items-center gap-2.5 rounded-full border border-hairline-dark bg-carbone-soft px-4 py-2"
                  >
                    <span className="font-display text-base font-semibold text-cream">{s.label}</span>
                    <span className="text-xs uppercase tracking-wider text-cream-muted">
                      {s.diameter}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-12">
                {pizzaBases.map((base) => (
                  <div key={base.id}>
                    <SubHeader
                      title={base.title}
                      note={base.kicker}
                      tiers={pizzaSizes.map((s) => ({
                        key: s.key,
                        label: s.label,
                        from: base.from[s.key],
                      }))}
                    />
                    <div className="mt-1 gap-x-12 sm:columns-2">
                      {base.pizzas.map((p) => (
                        <PizzaName
                          key={p.name}
                          pizza={p}
                          open={open.has(p.name)}
                          onToggle={() => toggle(p.name)}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-8 flex items-center gap-2 text-sm text-cream-muted">
                <Star className="h-3.5 w-3.5 text-ember" /> Nos signatures — les plus commandées.
              </p>
            </div>
          )}

          {tab === "formules" && (
            <div className="grid gap-x-12 gap-y-12 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <SubHeader title="Menu Midi" note="Le midi" price={menuMidi.price} />
                <ul className="mt-1 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                  {menuMidi.items.map((m) => (
                    <li key={m.name} className="border-b border-hairline-dark/50 py-3 last:border-0">
                      <h4 className="font-display text-base font-semibold text-cream">{m.name}</h4>
                      <p className="mt-0.5 text-sm text-cream-muted">{m.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-hairline-dark bg-carbone-soft/60 p-6">
                <p className="eyebrow text-wheat">Pour les enfants</p>
                <h3 className="font-display mt-2 text-xl font-semibold text-cream">Menu Bambino</h3>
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
            </div>
          )}

          {tab === "roules" && (
            <div className="grid gap-x-12 gap-y-12 lg:grid-cols-2">
              <div>
                <SubHeader
                  title="Roulés gratinés"
                  note="Sandwich farci de pâte à pizza, gratiné au four"
                  price={roules.price}
                  extra={`+ ${euro(roules.drink)} boisson 33cl`}
                />
                <ItemList items={roules.items} />
              </div>
              <div>
                <SubHeader
                  title="Sandwichs au four"
                  note="Servis avec des frites"
                  price={sandwichs.price}
                  extra={`+ ${euro(sandwichs.drink)} boisson 33cl`}
                />
                <ItemList items={sandwichs.items} />
              </div>
            </div>
          )}

          {tab === "cote" && (
            <div className="grid gap-x-12 gap-y-12 md:grid-cols-3">
              <div>
                <SubHeader title="Salades" note="Servies avec pain" />
                <ItemList items={salades} />
              </div>
              <div>
                <SubHeader title="Pâtes" note="Penne al dente" />
                <ItemList items={pates} />
              </div>
              <div>
                <SubHeader title="Gratins" note="Avec un pain maison" />
                <ItemList items={gratins} />
              </div>
            </div>
          )}

          {tab === "sucre" && (
            <div className="grid gap-x-12 gap-y-12 md:grid-cols-3">
              <div>
                <SubHeader title="Desserts" />
                <ItemList items={desserts} />
              </div>
              <div>
                <SubHeader title="Glaces" note="Häagen-Dazs · Ben & Jerry's" />
                <ItemList items={glaces} />
              </div>
              <div>
                <SubHeader title="Boissons" />
                <ItemList items={boissons} />
              </div>
            </div>
          )}
        </div>

        <p className="mt-14 max-w-2xl text-sm leading-relaxed text-cream-muted">
          Ingrédients personnalisables. Certains prix varient selon la taille et le mode (sur
          place, à emporter ou en livraison). Pour le détail, appelez-nous au{" "}
          <a href={`tel:${site.phone.orderTel}`} className="text-ember hover:underline">
            {site.phone.orderDisplay}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
