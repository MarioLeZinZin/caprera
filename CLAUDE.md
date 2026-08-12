# Caprera Pizza — site vitrine

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4. Single static
landing page for a real pizzeria. **Fully static** (`next build` → prerendered).

## Commandes

```bash
npm run dev     # dev sur http://localhost:3000
npm run build   # build de prod (statique)
npm run lint
```

## Source de vérité — ne rien inventer

- `lib/site.ts` — coordonnées, téléphones (`tel:`), horaires, adresse, Maps, Facebook.
- `data/menu.ts` — carte transcrite fidèlement depuis le flyer.
  - ⚠️ Les **prix des pizzas** sont des paliers « à partir de » par taille
    (marqués `// verify`) car le flyer scanné est peu lisible. À confirmer par
    le gérant. Prix formules/roulés/sandwichs (8,50 € / 12 €) lus clairement.
- `SavoirFaire.tsx` — n'utilise QUE les « engagements » réels du flyer.
- Pas de faux avis / récompenses / histoire.

## Photos

Déposer `public/images/hero.jpg` (portrait ~4:5) et
`public/images/photo-editorial.jpg` (paysage). Voir `public/images/README.md`.
Sans fichiers → un fond chaleureux de secours s'affiche (composant `Photo.tsx`,
gestion `onError`), aucune image cassée.

## Direction artistique

Palette « four à pain » : papier crème + carbone chaud, ember/terracotta comme
seul accent fort, basilic/blé en détails rares (pas de tricolore). Display =
Fraunces, texte = Instrument Sans (`next/font`). Grain + reveals au scroll
(`components/Reveal.tsx`, IntersectionObserver + fallback `<noscript>`), respect
de `prefers-reduced-motion`.

## SEO

`app/layout.tsx` (metadata FR), `components/JsonLd.tsx` (Restaurant / LocalBusiness,
sans coordonnées GPS inventées), `app/opengraph-image.tsx` (carte typographique).
