/**
 * Contenu du programme. Tous les chiffres, prix et titres viennent du brief.
 * `null` = information non fournie, à compléter avant publication.
 */

export const program = {
  weeks: 13,
  maxParticipants: 6,
  weeklyHours: "8 à 10 heures",
  /** Prérequis exacts, à reprendre des documents d’inscription. */
  prerequisites: null as string[] | null,
};

export const hero = {
  category: "Programme SAP MM en ligne · Groupe pilote",
  /** Les passages entre ** apparaissent en bleu et en gras. */
  /** Une entrée par ligne sur grand écran. Sur mobile et tablette, le titre se répartit seul. */
  titleLines: [
    "Passe de débutant à futur **analyste SAP MM en 13 semaines**",
    "grâce à un projet concret en conditions réelles d’entreprise",
  ],
  description:
    "Tu configures, tu testes et tu documentes un projet complet, en direct avec Salama Rhilam, consultant SAP S/4HANA certifié à Montréal. **Tu termines avec un portfolio de 12 livrables.**",
  /** Version courte pour mobile, afin de tenir sur deux lignes. */
  shortDescription:
    "Un projet complet, en direct avec Salama Rhilam. **Tu termines avec 12 livrables.**",
  indicators: [
    { value: "13 semaines", label: "d’accompagnement" },
    { value: "Pratique", label: "sur un accès SAP" },
    { value: "6 participants", label: "maximum par groupe" },
    { value: "100 % en ligne", label: "et en français" },
  ],
};

export const problems = {
  title: "Apprendre SAP seul, c’est souvent avancer sans repères",
  description: "Six blocages reviennent chez celles et ceux qui veulent se lancer sur SAP MM.",
  items: [
    {
      icon: "book",
      title: "Beaucoup de théorie",
      text: "Tu connais des notions, mais tu n’as jamais configuré un processus de bout en bout.",
    },
    {
      icon: "lock",
      title: "Aucun système pour t’exercer",
      text: "Sans accès à SAP, difficile de transformer ce que tu lis en réflexes.",
    },
    {
      icon: "shuffle",
      title: "Des ressources dispersées",
      text: "Vidéos, PDF, forums : tu passes de l’un à l’autre sans savoir par où continuer.",
    },
    {
      icon: "languages",
      title: "Un vocabulaire dense",
      text: "Division, organisation d’achats, mouvement de stock : les termes s’accumulent sans lien clair.",
    },
    {
      icon: "help",
      title: "Personne pour te débloquer",
      text: "Une erreur dans le système peut t’arrêter plusieurs jours quand tu es seul.",
    },
    {
      icon: "folder",
      title: "Rien de concret à montrer",
      text: "En entretien, tu manques de livrables pour illustrer ce que tu sais faire.",
    },
  ],
  statement:
    "Ce qui manque le plus souvent : un parcours structuré, pratique et accompagné.",
};

export const transformation = {
  title: "Ce qui change entre la première et la dernière semaine",
  before: "Aujourd’hui",
  after: "À l’issue du programme",
  pairs: [
    {
      topic: "Pratique",
      before: "Tu lis et regardes des contenus sur SAP MM.",
      after: "Tu as configuré les processus d’une entreprise simulée dans SAP.",
    },
    {
      topic: "Compréhension",
      before: "Tu vois des transactions isolées.",
      after: "Tu relies achats, réceptions, stocks et facturation dans un même flux.",
    },
    {
      topic: "Autonomie",
      before: "Tu suis des démonstrations pas à pas.",
      after: "Tu analyses un problème et tu proposes une solution argumentée.",
    },
    {
      topic: "Preuves",
      before: "Tu n’as pas de projet à présenter.",
      after: "Tu présentes un portfolio de 12 livrables professionnels.",
    },
    {
      topic: "Direction",
      before: "Tu hésites sur la prochaine étape.",
      after: "Tu suis un plan d’action professionnel qui t’est propre.",
    },
  ],
};

export const method = {
  title: "La méthode d’autonomie progressive",
  description:
    "Au départ, tu regardes faire. À la fin, tu expliques et tu défends ton propre travail.",
  start: "Guidé pas à pas",
  end: "Autonome",
  stages: [
    { icon: "eye", title: "Observer", text: "Salama montre le processus en direct et explique chaque choix." },
    { icon: "repeat", title: "Reproduire", text: "Tu refais la même configuration dans ton accès SAP." },
    { icon: "layers", title: "Approfondir", text: "Tu explores les variantes et tu comprends leurs effets." },
    { icon: "puzzle", title: "Résoudre", text: "Tu traites une situation professionnelle avec moins d’aide." },
    { icon: "presentation", title: "Démontrer", text: "Tu présentes ta solution et tu l’ajoutes à ton portfolio." },
  ],
};

export const outcomes = {
  title: "Ce que tu sauras faire",
  description: "Six compétences travaillées dans le système, puis documentées dans ton portfolio.",
  items: [
    {
      id: "flux",
      title: "Gérer un cycle d’achat complet",
      text: "De la demande d’achat au contrôle de la facture, tu exécutes chaque étape et tu sais ce qu’elle déclenche ensuite.",
    },
    {
      id: "organisation",
      title: "Structurer une organisation",
      text: "Tu traduis le fonctionnement d’une entreprise en structure SAP.",
    },
    {
      id: "stocks",
      title: "Suivre réceptions et stocks",
      text: "Tu enregistres les entrées de marchandises et tu contrôles les quantités.",
    },
    {
      id: "tests",
      title: "Tester une configuration",
      text: "Tu écris des cas de test, tu les exécutes et tu consignes les écarts.",
    },
    {
      id: "documentation",
      title: "Documenter comme un consultant",
      text: "Tu rédiges des livrables clairs, lisibles par une équipe projet.",
    },
    {
      id: "presentation",
      title: "Présenter ton travail avec assurance",
      text: "Tu expliques tes choix à partir de ton portfolio, en entretien comme en réunion de projet.",
    },
  ],
};

export const tazart = {
  title: "Tazart, ton projet du début à la fin",
  description:
    "Tazart est une entreprise fictive de pièces automobiles. Module après module, tu construis son système d’approvisionnement dans SAP.",
  points: [
    "Un seul cas d’entreprise pour relier toutes les notions",
    "11 simulations professionnelles autour de situations concrètes",
    "12 livrables à intégrer à ton portfolio",
  ],
  notice:
    "Tazart est un projet pédagogique simulé. Il ne s’agit pas d’un mandat réalisé pour un client réel.",
  flow: ["Fournisseurs", "Achats", "Réceptions", "Stocks", "Facturation"],
};

export type Phase = {
  number: string;
  title: string;
  /** Par ex. "Semaines 1 à 3". Répartition à reprendre de la présentation officielle. */
  weeks: string | null;
  objective: string;
  topics: string[];
};

export const roadmap = {
  title: "13 semaines, quatre phases",
  description: "Chaque phase prépare la suivante, et ton projet Tazart avance avec elle.",
  phases: [
    {
      number: "01",
      title: "Construire tes fondations SAP",
      weeks: null,
      objective: "Prendre tes repères dans SAP et poser la structure de l’entreprise Tazart.",
      topics: ["Découverte de l’environnement SAP", "Structure organisationnelle", "Données de base"],
    },
    {
      number: "02",
      title: "Maîtriser les processus d’approvisionnement",
      weeks: null,
      objective: "Configurer et exécuter le cycle d’achat de bout en bout.",
      topics: ["Fournisseurs", "Achats", "Réceptions", "Stocks", "Facturation"],
    },
    {
      number: "03",
      title: "Développer tes compétences professionnelles",
      weeks: null,
      objective: "Travailler avec les méthodes et les livrables d’une équipe projet.",
      topics: ["Tests", "Documentation", "Simulations professionnelles", "Finalisation du projet intégrateur"],
    },
    {
      number: "04",
      title: "Préparer ton entrée sur le marché",
      weeks: null,
      objective: "Transformer ton travail en candidature claire et crédible.",
      topics: ["Portfolio de 12 livrables", "3 séminaires d’insertion professionnelle", "Plan d’action professionnel"],
    },
  ] as Phase[],
};

export const mentor = {
  name: "Salama Rhilam",
  role: "Consultant SAP S/4HANA certifié à Montréal",
  bio: [
    "Diplômé de l’ENCG Casablanca, Salama est un ancien auditeur senior de PwC Maroc. Il cumule plus de 10 ans d’expérience professionnelle.",
    "Consultant SAP à Montréal depuis 2023, il forme aussi à SAP et à l’intelligence artificielle. Il est vice-président Stratégie et Développement de la Chambre Économique Maroc–Canada.",
  ],
  facts: [
    { value: "Plus de 10 ans", label: "d’expérience professionnelle" },
    { value: "Depuis 2023", label: "consultant SAP à Montréal" },
    { value: "Intervenant", label: "au Sénat du Canada et à l’Assemblée nationale du Québec" },
  ],
  galleryTitle: "Engagé dans les échanges Maroc–Canada",
  galleryDescription:
    "Conférences, tables rondes et rencontres institutionnelles : quelques moments de son parcours.",
  /** `position` règle le cadrage. Légendes limitées à ce que montre chaque photo. */
  gallery: [
    {
      src: "/images/doing-business-day-delegation.jpg",
      caption: "Morocco–Canada Doing Business Day, Toronto 2026",
      alt: "Salama Rhilam au premier rang d’une photo de groupe, sur un grand escalier décoré",
      position: "50% 45%",
    },
    {
      src: "/images/doing-business-day-toronto.jpg",
      caption: "Avec la Chambre Économique Maroc–Canada",
      alt: "Salama Rhilam et trois autres personnes devant l’affiche du Morocco–Canada Doing Business Day",
      position: "50% 30%",
    },
    {
      src: "/images/reunion-de-travail.jpg",
      caption: "Présentation en réunion de travail",
      alt: "Salama Rhilam présente un projet autour d’une table de réunion, un écran allumé au fond",
      position: "50% 72%",
    },
    {
      src: "/images/universite-automne.jpg",
      caption: "Université d’automne",
      alt: "Salama Rhilam, un document rouge à la main, entouré de participants à l’Université d’automne",
      position: "50% 65%",
    },
    {
      src: "/images/table-ronde-dar-al-maghrib.jpg",
      caption: "Table ronde à Dar Al Maghrib",
      alt: "Salama Rhilam assis sur scène avec cinq autres intervenants lors d’une table ronde",
      position: "35% 50%",
    },
    {
      src: "/images/rencontre-institutionnelle.jpg",
      caption: "Rencontre institutionnelle au Canada",
      alt: "Salama Rhilam et cinq autres personnes devant les drapeaux des provinces canadiennes",
      position: "60% 45%",
    },
  ],
  certifications: [
    { code: "FI", name: "SAP FI" },
    { code: "MM", name: "SAP MM Public Cloud" },
    { code: "MM", name: "SAP MM Private Cloud" },
    { code: "EWM", name: "SAP EWM" },
  ],
  /** `size` équilibre le poids visuel des logos, dont les proportions diffèrent. */
  background: [
    { name: "PwC", logo: "/logos/pwc-transparent.webp", width: 640, height: 310, size: "w-22 sm:w-26" },
    { name: "Grant Thornton", logo: "/logos/grant-thornton-transparent.webp", width: 640, height: 119, size: "w-34 sm:w-44" },
    { name: "Baker Tilly", logo: "/logos/baker-tilly-transparent.webp", width: 640, height: 168, size: "w-32 sm:w-38" },
    { name: "SFR Business", logo: "/logos/sfr-business-transparent.webp", width: 477, height: 156, size: "w-32 sm:w-38" },
    { name: "Levio", logo: "/logos/levio-transparent.webp", width: 640, height: 369, size: "w-22 sm:w-26" },
  ],
  backgroundNotice:
    "Ces entreprises font partie de son parcours professionnel. Elles ne sont ni partenaires ni commanditaires du programme.",
};

export const offer = {
  title: "Tout ce que comprend ton inscription",
  description: "Une formation, un système pour pratiquer et un accompagnement jusqu’à ton plan d’action.",
  groups: [
    {
      title: "Apprendre",
      tone: "sky",
      items: [
        { value: "12", label: "modules de formation SAP MM" },
        { value: "3 mois", label: "d’accès à SAP" },
        { value: "1", label: "cahier de formation" },
      ],
    },
    {
      title: "Pratiquer",
      tone: "lavender",
      items: [
        { value: "11", label: "simulations professionnelles" },
        { value: "1", label: "projet intégrateur" },
        { value: "1", label: "portfolio de 12 livrables" },
      ],
    },
    {
      title: "Être accompagné",
      tone: "sage",
      items: [
        { value: "≈ 29 h", label: "d’accompagnement en direct" },
        { value: "3", label: "séances individuelles" },
      ],
    },
    {
      title: "Te lancer",
      tone: "apricot",
      items: [
        { value: "3", label: "séminaires d’insertion professionnelle" },
        { value: "1", label: "plan d’action professionnel" },
      ],
    },
  ],
};

export const audience = {
  title: "Est-ce le bon programme pour toi ?",
  fit: {
    title: "Ce programme est fait pour toi si…",
    items: [
      "Tu veux développer des compétences pratiques sur SAP MM",
      "Tu peux y consacrer 8 à 10 heures par semaine pendant 13 semaines",
      "Tu veux apprendre en petit groupe, en direct et en français",
      "Tu es prêt à produire des livrables et à recevoir des retours",
    ],
  },
  unfit: {
    title: "Ce programme n’est pas fait pour toi si…",
    items: [
      "Tu cherches une garantie d’emploi",
      "Tu veux obtenir une certification officielle SAP par ce seul programme",
      "Tu préfères des vidéos à regarder sans pratiquer",
      "Tu ne peux pas libérer de temps chaque semaine",
    ],
  },
};

export type CurrencyCode = "EUR" | "CAD";

export const pricing = {
  title: "Le tarif du groupe pilote",
  description: "Un prix unique pour l’ensemble du programme, réglé en deux paiements.",
  currencies: {
    EUR: { label: "Euros", total: "720 €", first: "420 €", second: "300 €", amount: 720 },
    CAD: { label: "Dollars canadiens", total: "1 100 $ CA", first: "650 $ CA", second: "450 $ CA", amount: 1100 },
  } satisfies Record<CurrencyCode, { label: string; total: string; first: string; second: string; amount: number }>,
  included: [
    "12 modules et 1 cahier de formation",
    "3 mois d’accès à SAP",
    "Environ 29 heures d’accompagnement en direct",
    "3 séances individuelles",
    "11 simulations et 1 projet intégrateur",
    "1 portfolio de 12 livrables",
    "3 séminaires d’insertion professionnelle",
    "1 plan d’action professionnel",
  ],
};

export const refund = {
  title: "Conditions de remboursement",
  description: "Ce qui est pris en compte dans le calcul, selon la devise de ton paiement.",
  /** Montants à reprendre mot pour mot des conditions d’inscription approuvées. */
  rows: [
    { label: "Séance clarté", EUR: null, CAD: null },
    { label: "Accès SAP", EUR: null, CAD: null },
    { label: "Partie formation", EUR: null, CAD: null },
    { label: "Montant par semaine de cours", EUR: null, CAD: null },
  ] as { label: string; EUR: string | null; CAD: string | null }[],
  legal:
    "Les conditions d’inscription signées font foi. Elles s’appliquent sous réserve des droits que t’accorde la loi sur la protection du consommateur applicable à ta situation.",
};

export type FaqItem = { question: string; answer: string | null };

export const faq: { title: string; items: FaqItem[] } = {
  title: "Questions fréquentes",
  items: [
    { question: "Quels sont les prérequis ?", answer: null },
    {
      question: "Combien de temps dois-je prévoir chaque semaine ?",
      answer:
        "Prévois 8 à 10 heures par semaine pendant 13 semaines, entre les séances en direct, la pratique dans SAP et l’avancement de ton projet.",
    },
    {
      question: "Le programme délivre-t-il une certification SAP ?",
      answer:
        "Non. Les certifications officielles sont délivrées par SAP, à la suite de ses propres examens. Le programme développe tes compétences pratiques et t’aide à construire un portfolio.",
    },
    {
      question: "Est-ce que je suis assuré de trouver un emploi ?",
      answer:
        "Non, aucun emploi n’est garanti. Les séminaires d’insertion, le portfolio et le plan d’action t’aident à préparer tes candidatures. Le résultat dépend aussi de ton profil, de ton marché et de tes démarches.",
    },
    {
      question: "Le programme est-il affilié à SAP ?",
      answer:
        "Non. C’est un programme indépendant, conçu et animé par Salama Rhilam. Il n’est ni affilié à SAP SE, ni approuvé ou commandité par l’entreprise.",
    },
    {
      question: "Est-ce que je pratique dans un vrai système SAP ?",
      answer: "Oui. Ton inscription comprend 3 mois d’accès à SAP pour réaliser les exercices et le projet intégrateur.",
    },
    {
      question: "Tazart est-elle une entreprise réelle ?",
      answer:
        "Non. Tazart est une entreprise fictive de pièces automobiles, créée pour le projet pédagogique. Présente-la toujours comme un cas simulé dans ton portfolio.",
    },
    {
      question: "Comment fonctionne le paiement ?",
      answer:
        "Le total est réglé en deux paiements : 420 € puis 300 €, ou 650 $ CA puis 450 $ CA. Les modalités complètes figurent dans les conditions d’inscription.",
    },
    {
      question: "Combien de personnes y a-t-il par groupe ?",
      answer: "Six au maximum, pour que chacun puisse poser ses questions et recevoir des retours sur son travail.",
    },
  ],
};

export const finalCta = {
  title: "Dans 13 semaines, tu peux présenter un projet SAP MM complet",
  description:
    "Un système pour pratiquer, un projet à construire et un mentor pour t’aider à avancer.",
  note: "Chaque groupe est limité à 6 participants.",
};

export const independence =
  "Programme de formation indépendant. SAP, SAP S/4HANA et les autres noms de produits SAP sont des marques de SAP SE ou de ses filiales. Ce programme n’est ni affilié à SAP SE, ni approuvé ou commandité par l’entreprise. Il ne délivre pas de certification officielle SAP et ne garantit pas l’obtention d’un emploi.";
