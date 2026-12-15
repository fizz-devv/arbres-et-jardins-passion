export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://arbres-et-jardins-passion.vercel.app";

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
    weekdays: "Lun–Ven : 07h30 – 18h00",
    weekend: "Sam–Dim : Fermé",
    note: "Horaires indicatifs (fiche publique) — appel conseillé avant déplacement.",
  },
  rating: {
    value: "5,0",
    numericValue: 5.0,
    count: 5,
    badgeLabel: "5,0 / 5 · 5 avis",
  },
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

export const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/prestations", label: "Prestations" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/prestations", label: "Prestations" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/contact", label: "Contact" },
  { href: "/mentions-legales", label: "Mentions légales" },
] as const;

export const HOME_HIGHLIGHTS = [
  {
    title: "Création, bois, minéral & jardins japonais",
    points: [
      "Terrasses bois, pergolas, abris de jardin et clôtures",
      "Petite maçonnerie décorative, pavages, dallages et allées",
      "Jardins d'inspiration japonaise, fontaines & Niwaki",
    ],
  },
  {
    title: "Entretien & Services à la Personne",
    points: [
      "Interventions ponctuelles ou contrat annuel (particuliers & entreprises)",
      "Tonte, taille, massifs, feuilles, débroussaillage et souches",
      "SARL Arbres et Jardins Services · CESU dématérialisé accepté",
    ],
  },
  {
    title: "Savoir-faire élagueur & démarche écologique",
    points: [
      "Paysagiste élagueur depuis 1986, adhérent UNEP",
      "Jus de plantes, paillage végétal, désherbage manuel et compostage",
      "Matériel sur batterie et végétaux de pépiniéristes nantais",
    ],
  },
] as const;

export const PRESTATION_CARDS = [
  {
    id: "creation",
    title: "Création & Aménagement",
    image: "/images/services/creation.jpg",
    imageAlt: "Création et aménagement paysager par Arbres & Jardins Passion",
    items: [
      "Terrasses (bois composite, pin, Douglas, bois exotique), pergolas et abris de jardin",
      "Petite maçonnerie décorative, pavages et dallages",
      "Allées gravillonnées avec plaques alvéolaires",
      "Clôtures (bois, acier, aluminium, PVC)",
      "Arrosages automatiques",
      "Jardins d'inspiration japonaise : création ou entretien de Niwaki (arbres en nuage) et fontaines",
    ],
  },
  {
    id: "entretien",
    title: "Entretien de jardins & parcs",
    image: "/images/services/entretien.jpg",
    imageAlt: "Entretien de jardins et espaces verts à La Chevrolière",
    items: [
      "Particuliers et entreprises (jardins, parcs et espaces verts)",
      "Interventions ponctuelles ou contrat d'entretien annuel",
      "Tonte de pelouses",
      "Taille de haies, arbustes et végétaux",
      "Destruction de souches",
    ],
  },
  {
    id: "vegetalisation",
    title: "Végétalisation & Pépiniéristes locaux",
    image: "/images/services/vegetalisation.jpg",
    imageAlt: "Plantations et végétalisation de massifs en région nantaise",
    items: [
      "Préparation de sol adaptée à l'implantation des végétaux",
      "Plantation d'arbres, arbustes, massifs, haies, fruitiers, vivaces et gazon",
      "Végétaux issus de pépiniéristes de la région nantaise : Pépinières Brenelière et Brenelia (Machecoul), Pépinière du Val d'Erdre (Saint-Mars-du-Désert)",
    ],
  },
] as const;

export const SAP_ITEMS = [
  "Tonte de gazon",
  "Taille de haies et d'arbustes",
  "Entretien des massifs",
  "Ramassage de feuilles",
  "Débroussaillage",
] as const;

export const ECO_PRACTICES = [
  "Traitement biologique aux jus de plantes (orties, fougères, prêles)",
  "Paillage végétal en remplacement des films plastiques",
  "Désherbage manuel (binage, sarclage)",
  "Valorisation des déchets verts en centre de compostage",
  "Matériel professionnel sur batterie (réduction des émissions de CO2)",
] as const;

export const NEED_OPTIONS = [
  "Création & Aménagement (terrasse, allée, clôture, arrosage...)",
  "Jardin d'inspiration japonaise & Niwaki",
  "Entretien de jardin ou d'espaces verts (ponctuel ou contrat annuel)",
  "Services à la Personne (SARL Arbres et Jardins Services)",
  "Végétalisation / Plantation",
  "Destruction de souches / Élagage",
] as const;

export type RealisationCategory =
  | "all"
  | "amenagement"
  | "bois"
  | "clotures"
  | "japonais";

export interface RealisationItem {
  id: string;
  src: string;
  title: string;
  alt: string;
  category: Exclude<RealisationCategory, "all">;
  categoryLabel: string;
  featured?: boolean;
}

export const REALISATION_CATEGORIES: ReadonlyArray<{
  id: RealisationCategory;
  label: string;
}> = [
  { id: "all", label: "Toutes" },
  { id: "amenagement", label: "Aménagement de jardins" },
  { id: "bois", label: "Bois, terrasses & pergolas" },
  { id: "clotures", label: "Clôtures" },
  { id: "japonais", label: "Jardins japonais & Niwaki" },
] as const;

export const REALISATIONS: ReadonlyArray<RealisationItem> = [
  // Aménagement de jardins (6)
  {
    id: "amenagement-terrasse-muret-reze",
    src: "/images/realisations/amenagement-terrasse-muret-reze.jpg",
    title: "Terrasse et muret à Rezé",
    alt: "Aménagement de terrasse et muret paysager à Rezé par Arbres & Jardins Passion",
    category: "amenagement",
    categoryLabel: "Aménagement de jardins",
    featured: true,
  },
  {
    id: "amenagement-jardin-01",
    src: "/images/realisations/amenagement-jardin-01.jpg",
    title: "Aménagement de jardin paysager",
    alt: "Aménagement complet de jardin avec massifs et allées par Arbres & Jardins Passion",
    category: "amenagement",
    categoryLabel: "Aménagement de jardins",
  },
  {
    id: "amenagement-terrasse-jardin-sec",
    src: "/images/realisations/amenagement-terrasse-jardin-sec.jpg",
    title: "Terrasse et jardin sec minéral",
    alt: "Création d'une terrasse accompagnée d'un jardin sec minéral",
    category: "amenagement",
    categoryLabel: "Aménagement de jardins",
  },
  {
    id: "amenagement-pave-muret",
    src: "/images/realisations/amenagement-pave-muret.jpg",
    title: "Pavage et muret décoratif",
    alt: "Pose de pavés et petite maçonnerie décorative de jardin",
    category: "amenagement",
    categoryLabel: "Aménagement de jardins",
  },
  {
    id: "amenagement-marches-jardinieres",
    src: "/images/realisations/amenagement-marches-jardinieres.jpg",
    title: "Marches paysagères et jardinières",
    alt: "Création de marches paysagères et jardinières maçonnées",
    category: "amenagement",
    categoryLabel: "Aménagement de jardins",
  },
  {
    id: "amenagement-pavage",
    src: "/images/realisations/amenagement-pavage.jpg",
    title: "Pavage d'allée et terrasse",
    alt: "Réalisation d'un pavage paysager pour accès et terrasse",
    category: "amenagement",
    categoryLabel: "Aménagement de jardins",
  },

  // Bois, terrasses & pergolas (6)
  {
    id: "bois-pergola-sur-mesure",
    src: "/images/realisations/bois-pergola-sur-mesure.jpg",
    title: "Pergola bois sur mesure",
    alt: "Création d'une pergola en bois sur mesure par Arbres & Jardins Passion",
    category: "bois",
    categoryLabel: "Bois, terrasses & pergolas",
    featured: true,
  },
  {
    id: "bois-composite-palissade-terrasse",
    src: "/images/realisations/bois-composite-palissade-terrasse.jpg",
    title: "Terrasse et palissade bois composite",
    alt: "Pose d'une terrasse et d'une palissade en bois composite",
    category: "bois",
    categoryLabel: "Bois, terrasses & pergolas",
  },
  {
    id: "bois-carport-01",
    src: "/images/realisations/bois-carport-01.jpg",
    title: "Carport et structure en bois",
    alt: "Installation d'un carport en bois sur mesure",
    category: "bois",
    categoryLabel: "Bois, terrasses & pergolas",
  },
  {
    id: "bois-terrasse-composite-02",
    src: "/images/realisations/bois-terrasse-composite-02.jpg",
    title: "Terrasse en bois composite",
    alt: "Aménagement d'une terrasse en lames de bois composite",
    category: "bois",
    categoryLabel: "Bois, terrasses & pergolas",
  },
  {
    id: "bois-terrasse-composite-04",
    src: "/images/realisations/bois-terrasse-composite-04.jpg",
    title: "Terrasse bois composite et bordures",
    alt: "Création de terrasse en bois composite intégrée au jardin",
    category: "bois",
    categoryLabel: "Bois, terrasses & pergolas",
  },
  {
    id: "bois-terrasse-composite-gris",
    src: "/images/realisations/bois-terrasse-composite-gris.jpg",
    title: "Terrasse bois composite gris",
    alt: "Pose d'une terrasse en bois composite teinte grise",
    category: "bois",
    categoryLabel: "Bois, terrasses & pergolas",
  },

  // Clôtures (4)
  {
    id: "cloture-bois-01",
    src: "/images/realisations/cloture-bois-01.jpg",
    title: "Clôture en bois",
    alt: "Pose d'une clôture en bois occultante par Arbres & Jardins Passion",
    category: "clotures",
    categoryLabel: "Clôtures",
    featured: true,
  },
  {
    id: "cloture-bois-02",
    src: "/images/realisations/cloture-bois-02.jpg",
    title: "Clôture bois sur mesure",
    alt: "Aménagement de limite de propriété avec clôture en bois",
    category: "clotures",
    categoryLabel: "Clôtures",
  },
  {
    id: "cloture-bois-grille",
    src: "/images/realisations/cloture-bois-grille.jpg",
    title: "Clôture mixte bois et grille",
    alt: "Installation d'une clôture associant bois et panneaux rigides",
    category: "clotures",
    categoryLabel: "Clôtures",
  },
  {
    id: "cloture-composite",
    src: "/images/realisations/cloture-composite.jpg",
    title: "Clôture en composite",
    alt: "Pose d'une clôture contemporaine en composite",
    category: "clotures",
    categoryLabel: "Clôtures",
  },

  // Jardins japonais & Niwaki (6)
  {
    id: "japonais-01",
    src: "/images/realisations/japonais-01.jpg",
    title: "Jardin d'inspiration japonaise",
    alt: "Création d'un jardin d'inspiration japonaise avec végétaux taillés par Arbres & Jardins Passion",
    category: "japonais",
    categoryLabel: "Jardins japonais & Niwaki",
    featured: true,
  },
  {
    id: "japonais-02",
    src: "/images/realisations/japonais-02.jpg",
    title: "Composition minérale et végétale japonaise",
    alt: "Aménagement minéral et végétal d'inspiration japonaise",
    category: "japonais",
    categoryLabel: "Jardins japonais & Niwaki",
  },
  {
    id: "japonais-04",
    src: "/images/realisations/japonais-04.jpg",
    title: "Ambiance japonaise et Niwaki",
    alt: "Jardin japonais avec arbre en nuage Niwaki",
    category: "japonais",
    categoryLabel: "Jardins japonais & Niwaki",
  },
  {
    id: "japonais-06",
    src: "/images/realisations/japonais-06.jpg",
    title: "Arbre en nuage (Niwaki) et massif minéral",
    alt: "Taille Niwaki en nuage et mise en scène minérale",
    category: "japonais",
    categoryLabel: "Jardins japonais & Niwaki",
  },
  {
    id: "japonais-09",
    src: "/images/realisations/japonais-09.jpg",
    title: "Cheminement et jardin japonais",
    alt: "Allée paysagère dans un jardin d'inspiration japonaise",
    category: "japonais",
    categoryLabel: "Jardins japonais & Niwaki",
  },
  {
    id: "japonais-12",
    src: "/images/realisations/japonais-12.jpg",
    title: "Jardin japonais et végétaux structurés",
    alt: "Création et entretien de jardin d'inspiration japonaise",
    category: "japonais",
    categoryLabel: "Jardins japonais & Niwaki",
  },
] as const;

export const FEATURED_REALISATIONS = REALISATIONS.filter(
  (item) => item.featured
);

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
    image: `${SITE_URL}/images/hero/pont-japonais.jpg`,
    logo: `${SITE_URL}/images/brand/logo-ajp.png`,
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
