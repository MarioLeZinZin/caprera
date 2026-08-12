# Photos — où déposer tes fichiers

Le site est déjà conçu pour tes photos. Tant qu'elles ne sont pas là, un fond
chaleureux (dégradé four + grain) s'affiche à leur place — aucune fausse photo,
aucun rendu cassé. Dès que tu déposes les fichiers ci-dessous, ils apparaissent
automatiquement.

## Fichiers attendus

| Fichier                       | Où il s'affiche            | Cadrage conseillé            |
| ----------------------------- | -------------------------- | ---------------------------- |
| `public/images/hero.jpg`      | Hero (haut de page)        | **Portrait** ~4:5 (vertical) |
| `public/images/photo-editorial.jpg` | Grande section photo | **Paysage** large / plein écran |

- Tu peux mettre **la même photo** dans les deux si tu n'en as qu'une (la photo
  pizza + enseigne fonctionne très bien en hero).
- Formats acceptés : `.jpg`, `.jpeg`, `.png`, `.webp` (garde le nom `hero.jpg`
  ou change le `src` dans `components/Hero.tsx` / `components/PhotoSection.tsx`).
- **Conseil perf** : exporte en largeur ~1600 px, qualité 80, idéalement en
  `.webp` (fichiers 3–5× plus légers). Vise moins de 300 Ko par image.

## Après avoir déposé les fichiers

Rien à faire : relance `npm run dev` si le serveur tourne déjà, la photo
apparaît. Le cadrage se règle via `object-position` (prop `position`) dans les
composants si besoin.
