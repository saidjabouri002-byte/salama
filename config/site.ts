/**
 * Liens, fichiers et réglages du site.
 *
 * Une valeur `null` signifie « élément pas encore fourni ». Le site reste
 * propre (bouton inactif, mention « à venir »), et `npm run check:launch`
 * liste tout ce qui manque avant la mise en ligne.
 */

export type Pending = null;

export const site = {
  name: "Salama Rhilam",
  programName: "Programme SAP MM",
  /** Domaine final, par ex. "https://exemple.com". Sur Vercel, le domaine de production est détecté sans réglage. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3400")) as string,

  /** Lien du formulaire ou de la page de paiement. */
  registrationUrl: "https://forms.gle/vKUFJkfQfwJn5hCL9" as string | Pending,

  linkedinUrl: "https://www.linkedin.com/in/salama-rhilam-mba-7b390412a/",
  instagramUrl: "https://www.instagram.com/_banalyst/",

  /** Courriel affiché dans le pied de page. */
  contactEmail: null as string | Pending,

  /** Pages légales, si elles existent. */
  privacyUrl: null as string | Pending,
  legalUrl: null as string | Pending,
};

/**
 * Vidéo de présentation.
 * - YouTube : { kind: "youtube", id: "XXXXXXXXXXX" }
 * - Fichier : { kind: "file", src: "/videos/presentation.mp4" }
 */
export type VideoSource =
  | { kind: "youtube"; id: string }
  | { kind: "file"; src: string };

export const video = {
  source: { kind: "youtube", id: "Zv6SD4EVSHk" } as VideoSource | Pending,
  /** Démarre à l’ouverture de la page, sans le son : les navigateurs bloquent le son automatique. */
  autoplay: true,
  poster: "/images/salama-rhilam-esg-uqam.jpg",
  posterAlt:
    "Salama Rhilam, micro en main, s’adresse au public lors d’un événement à l’ESG UQAM",
};

/** Déposer les PDF dans public/documents, puis renseigner `file`. */
export type DocumentItem = {
  id: string;
  title: string;
  currency: "EUR" | "CAD";
  description: string;
  file: string | Pending;
};

export const documents: DocumentItem[] = [
  {
    id: "presentation-eur",
    title: "Présentation du programme",
    currency: "EUR",
    description: "Le programme complet, avec les tarifs en euros.",
    file: null,
  },
  {
    id: "presentation-cad",
    title: "Présentation du programme",
    currency: "CAD",
    description: "Le programme complet, avec les tarifs en dollars canadiens.",
    file: null,
  },
  {
    id: "conditions-eur",
    title: "Conditions d’inscription",
    currency: "EUR",
    description: "Paiement, remboursement et modalités pour un règlement en euros.",
    file: null,
  },
  {
    id: "conditions-cad",
    title: "Conditions d’inscription",
    currency: "CAD",
    description:
      "Paiement, remboursement et modalités pour un règlement en dollars canadiens.",
    file: null,
  },
];

export const navigation = [
  { label: "Le programme", href: "#programme" },
  { label: "La méthode", href: "#methode" },
  { label: "Ton mentor", href: "#mentor" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "FAQ", href: "#faq" },
];
