# Programme SAP MM, Salama Rhilam

Next.js (App Router), TypeScript, Tailwind CSS 4, Framer Motion, Lucide.

```bash
npm install
npm run dev -- -p 3400
```

## Modifier le contenu

| Quoi | Où |
| --- | --- |
| Lien d'inscription, vidéo, PDF, courriel, pages légales | `config/site.ts` |
| Textes, prix, phases, remboursement, FAQ | `config/program.ts` |
| Couleurs, arrondis, typographie | `app/globals.css` |
| Photos | `public/images` |

- PDF : déposer le fichier dans `public/documents`, puis renseigner `file: "/documents/nom.pdf"`.
- Vidéo : `{ kind: "youtube", id: "..." }`, ou un fichier dans `public/videos` avec `{ kind: "file", src: "/videos/nom.mp4" }`.
- Une valeur `null` signifie « pas encore fourni ». Le site affiche alors « À confirmer » ou « Bientôt disponible ».

## Avant la mise en ligne

```bash
npm run check:launch
npm run typecheck && npm run lint && npm run build
```

`check:launch` liste les informations manquantes.

Textes rédigés à partir du brief, à faire valider par Salama : titre et accroche, six blocages, avant/après,
description des cinq étapes, six compétences, objectifs et thèmes des phases, critères « fait pour toi »,
réponses de la FAQ et mention légale du remboursement.

## Déploiement

Sur Vercel, importer ce dossier comme racine du projet. Définir `NEXT_PUBLIC_SITE_URL` si un domaine
personnalisé est utilisé.
