export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://arbres-et-jardins-passion.vercel.app";

export const ILLUSTRATION_CAPTION =
  "Visuel d'ambiance — à remplacer par les photographies de vos chantiers";

export const BUSINESS = {
  name: "Arbres & Jardins Passion",
  legalName: "Bruno Lambert — ARBRES ET JARDINS PASSION",
  legalForm: "Affaire personnelle commerçant",
  founder: "Bruno Lambert",
  sapEntity: "SARL Arbres et Jardins Services",
  siren: "442 988 515",
  tva: "FR 82 442988515",
  phoneDisplay: "02 40 13 37 59",
  phoneHref: "tel:+33240133759",
  phoneInternational: "+33 2 40 13 37 59",
  email: "contact@arbresetjardinspassion.fr",
  address: {
    street: "2 bis Rue du Bois Fleuri, Z.I. du Bois Fleuri",
    postalCode: "44118",
    city: "La Chevrolière",
    region: "Loire-Atlantique",
    country: "France",
    full: "2 bis Rue du Bois Fleuri, Z.I. du Bois Fleuri, 44118 La Chevrolière",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=2+bis+Rue+du+Bois+Fleuri,+Z.I.+du+Bois+Fleuri,+44118+La+Chevroli%C3%A8re",
  hours: {
    weekdays: "Lundi – Vendredi : 07h30 – 18h00",
    weekend: "Samedi & Dimanche : Fermé",
    note: "Horaires indicatifs issus de la fiche publique, appel conseillé avant déplacement.",
  },
  rating: {
    value: "5,0",
    numericValue: 5.0,
    count: 5,
    sourceLabel: "5,0 / 5 (5 avis · fiche locale)",
  },
  milestones: [
    {
      year: "1984",
      title: "Horticulture",
      detail: "Début du parcours de Bruno Lambert dans l'horticulture.",
    },
    {
      year: "1986",
      title: "Paysagiste élagueur",
      detail:
        "Paysagiste élagueur par passion, titulaire de la certification de spécialisation élagueur.",
    },
    {
      year: "2002",
      title: "Création à La Chevrolière",
      detail:
        "Fondation d'Arbres & Jardins Passion pour les particuliers et les entreprises.",
    },
    {
      year: "UNEP",
      title: "Les Entreprises du Paysage",
      detail:
        "Adhérent à l'Union Nationale des Entreprises du Paysage, organisation professionnelle reconnue par les pouvoirs publics.",
    },
  ],
  areaServed: [
    "La Chevrolière",
    "Sud de Nantes",
    "Nantes",
    "Rezé",
    "Machecoul",
    "Saint-Mars-du-Désert",
    "Région nantaise (Loire-Atlantique)",
  ],
} as const;

export const CREATION_ITEMS = [
  {
    title: "Terrasses, pergolas & abris",
    description:
      "Conception et pose de terrasses en bois composite, pin, Douglas ou bois exotique, pergolas et abris de jardin.",
  },
  {
    title: "Maçonnerie, pavages & allées",
    description:
      "Petite maçonnerie décorative, pavages, dallages et allées gravillonnées stabilisées sur plaques alvéolaires.",
  },
  {
    title: "Clôtures sur mesure",
    description:
      "Délimitation et intimité de votre terrain avec des clôtures en bois, acier, aluminium ou PVC.",
  },
  {
    title: "Arrosages automatiques",
    description:
      "Installation de systèmes d'arrosage automatique pensés pour accompagner vos massifs et pelouses.",
  },
] as const;

export const MAINTENANCE_ITEMS = [
  "Tonte de pelouses et entretien régulier des surfaces enherbées",
  "Taille de haies, arbustes et végétaux d'ornement",
  "Destruction de souches avec matériel adapté",
  "Entretien de jardins de particuliers, parcs et espaces verts d'entreprises",
  "Interventions ponctuelles ou contrat d'entretien annuel",
] as const;

export const VEGETAL_ITEMS = [
  "Préparation de sol soignée et adaptée à la nature du terrain",
  "Plantation d'arbres, d'arbustes et composition de massifs",
  "Création de haies, plantation d'arbres fruitiers et de plantes vivaces",
  "Création et réfection de gazon",
] as const;

export const SAP_ITEMS = [
  "Tonte de gazon",
  "Taille de haies et d'arbustes",
  "Entretien des massifs",
  "Ramassage de feuilles",
  "Débroussaillage",
] as const;

export const ECO_PRACTICES = [
  {
    title: "Traitement biologique aux jus de plantes",
    description:
      "Utilisation de préparations naturelles à base d'orties, de fougères et de prêles pour renforcer la résistance des végétaux.",
  },
  {
    title: "Paillage végétal sans film plastique",
    description:
      "Protection naturelle des sols et des massifs par paillage végétal en remplacement des films plastiques.",
  },
  {
    title: "Désherbage manuel",
    description:
      "Entretien mécanique respectueux des sols par binage et sarclage.",
  },
  {
    title: "Valorisation des déchets verts",
    description:
      "Acheminement et valorisation des déchets de taille et de tonte en centre de compostage.",
  },
  {
    title: "Matériel sur batterie",
    description:
      "Recours à du matériel professionnel sur batterie afin de réduire les émissions de CO2 et les nuisances sonores.",
  },
] as const;

export const NURSERIES = [
  {
    name: "Pépinières Brenelière",
    location: "Machecoul (44)",
  },
  {
    name: "Pépinière Brenelia",
    location: "Machecoul (44)",
  },
  {
    name: "Pépinière du Val d'Erdre",
    location: "Saint-Mars-du-Désert (44)",
  },
] as const;

export const LOCAL_SUPPLIERS = [
  "Gedimat LeSimple",
  "Lambert Clôture",
  "Dolmen",
  "Cuppa Pierre",
  "ID environnement",
  "ATI Négoce",
  "Vivre en bois",
] as const;

export const PARTNER_BRANDS = [
  "Marlux",
  "Fabemi",
  "Piveteau Bois",
  "Silvadec",
  "Betafence",
  "Bauma Stone",
  "Fybolia",
  "Moreda",
  "IEPAD",
] as const;

export const NEED_OPTIONS = [
  "Création & Aménagement (terrasse, allée, clôture, arrosage...)",
  "Entretien de jardin ou d'espaces verts (ponctuel ou contrat annuel)",
  "Services à la Personne (SARL Arbres et Jardins Services)",
  "Jardin d'inspiration japonaise & Niwaki",
  "Élagage / Destruction de souches",
] as const;

export const FAQ_ITEMS = [
  {
    question: "Dans quelle zone géographique intervenez-vous ?",
    answer:
      "L'entreprise est implantée au 2 bis Rue du Bois Fleuri (Z.I. du Bois Fleuri) à La Chevrolière (44118) et intervient dans le sud de Nantes et la région nantaise, auprès des particuliers comme des entreprises. N'hésitez pas à nous appeler au 02 40 13 37 59 pour confirmer une intervention sur votre commune.",
  },
  {
    question:
      "Comment fonctionnent les Services à la Personne pour l'entretien de mon jardin ?",
    answer:
      "Les petits travaux de jardinage à domicile (tonte, taille, entretien des massifs, ramassage de feuilles, débroussaillage) sont assurés via notre structure dédiée SARL Arbres et Jardins Services, en opération ponctuelle ou en contrat annuel. Ils ouvrent droit à une défiscalisation selon la loi de finances en vigueur, et le paiement en CESU dématérialisé est accepté.",
  },
  {
    question:
      "Intervenez-vous uniquement chez les particuliers ou aussi pour les entreprises ?",
    answer:
      "Arbres & Jardins Passion accompagne aussi bien les particuliers que les entreprises, tant pour la création et l'aménagement d'extérieurs que pour l'entretien ponctuel ou annuel de jardins, parcs et espaces verts.",
  },
  {
    question:
      "Réalisez-vous la création et l'entretien de Niwaki (arbres en nuage) ?",
    answer:
      "Oui. Nous concevons des jardins d'inspiration japonaise incluant fontaines et ambiances minérales, et assurons la création comme l'entretien spécifique de Niwaki (arbres taillés en nuage).",
  },
  {
    question: "Quelles méthodes écologiques appliquez-vous dans les jardins ?",
    answer:
      "Nous privilégions des pratiques respectueuses de l'environnement : traitements biologiques aux jus de plantes (orties, fougères, prêles), paillage végétal sans film plastique, désherbage manuel (binage, sarclage), valorisation des déchets verts en centre de compostage et utilisation de matériel sur batterie pour réduire les émissions de CO2. Nos végétaux sont sélectionnés chez des pépiniéristes de la région nantaise.",
  },
  {
    question: "Comment demander un devis ou joindre Bruno Lambert ?",
    answer:
      "Vous pouvez utiliser le formulaire de demande de devis sur cette page pour préparer un message vers contact@arbresetjardinspassion.fr, ou nous appeler directement au 02 40 13 37 59. Les horaires indicatifs issus de la fiche publique sont du lundi au vendredi de 07h30 à 18h00 (fermé samedi et dimanche — appel conseillé).",
  },
] as const;

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LandscapingBusiness", "HomeAndConstructionBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    url: SITE_URL,
    telephone: "+33240133759",
    email: BUSINESS.email,
    image: `${SITE_URL}/images/jardin-hero.jpg`,
    founder: {
      "@type": "Person",
      name: BUSINESS.founder,
    },
    foundingDate: "2002",
    description:
      "Paysagiste élagueur à La Chevrolière (44118) depuis 2002, adhérent UNEP. Création et aménagement de jardins, jardins japonais et Niwaki, entretien de parcs et espaces verts, Services à la Personne (SARL Arbres et Jardins Services) et pratiques écologiques.",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      postalCode: BUSINESS.address.postalCode,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.region,
      addressCountry: "FR",
    },
    areaServed: BUSINESS.areaServed.map((place) => ({
      "@type": "Place",
      name: place,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:30",
        closes: "18:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS.rating.numericValue,
      reviewCount: BUSINESS.rating.count,
      bestRating: 5,
      worstRating: 1,
    },
    memberOf: {
      "@type": "Organization",
      name: "UNEP — Union Nationale des Entreprises du Paysage",
    },
    department: {
      "@type": "LocalBusiness",
      name: BUSINESS.sapEntity,
      description:
        "Services à la Personne : petits travaux de jardinage à domicile (tonte, taille, entretien des massifs, ramassage de feuilles, débroussaillage). Paiement en CESU dématérialisé accepté.",
    },
  };
}
