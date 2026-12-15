import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  ExternalLink,
  Flower2,
  Hammer,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Recycle,
  Scissors,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  Trees,
} from "lucide-react";
import {
  BUSINESS,
  CREATION_ITEMS,
  ECO_PRACTICES,
  ILLUSTRATION_CAPTION,
  LOCAL_SUPPLIERS,
  MAINTENANCE_ITEMS,
  NURSERIES,
  PARTNER_BRANDS,
  SAP_ITEMS,
  VEGETAL_ITEMS,
} from "@/data/business";
import { QuoteForm } from "@/components/QuoteForm";
import { FaqAccordion } from "@/components/FaqAccordion";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#E5DFD3] bg-gradient-to-b from-stonebg via-stonebg to-stonebg-deep/55">
        <div className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8 lg:pb-24 lg:pt-14">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left content */}
            <div className="lg:col-span-6">
              {/* Verified badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-forest/15 bg-white px-3 py-1 text-xs font-semibold text-forest shadow-sm">
                  <MapPin
                    className="h-3.5 w-3.5 text-earth"
                    aria-hidden="true"
                  />
                  La Chevrolière (44) • Depuis 2002
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/25 bg-sage-soft px-3 py-1 text-xs font-semibold text-forest">
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-sage"
                    aria-hidden="true"
                  />
                  Adhérent UNEP
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/25 bg-sage-soft px-3 py-1 text-xs font-semibold text-forest">
                  <Award
                    className="h-3.5 w-3.5 text-sage"
                    aria-hidden="true"
                  />
                  Élagueur certifié
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-earth/25 bg-earth-soft px-3 py-1 text-xs font-semibold text-[#6F4B2B]">
                  <Star
                    className="h-3.5 w-3.5 fill-earth text-earth"
                    aria-hidden="true"
                  />
                  {BUSINESS.rating.value} / 5 ({BUSINESS.rating.count} avis)
                </span>
              </div>

              <h1 className="mt-5 text-balance font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-forest sm:text-5xl lg:text-[3.15rem]">
                Paysagiste à La Chevrolière — Création, Entretien &amp; Jardins
                Japonais
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                Fondée en <strong className="text-ink">2002</strong> par{" "}
                <strong className="text-ink">{BUSINESS.founder}</strong> — dans
                l&apos;horticulture depuis 1984 et paysagiste élagueur depuis
                1986 — l&apos;entreprise{" "}
                <strong className="text-ink">{BUSINESS.name}</strong> imagine,
                aménage et entretient des jardins durables pour les particuliers
                et les entreprises de la région nantaise.
              </p>

              {/* Double CTA */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="#devis"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-stonebg shadow-soft transition-colors hover:bg-forest-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 sm:text-base"
                >
                  <span>Demander un devis gratuit</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-forest/25 bg-white px-6 py-3.5 text-sm font-semibold text-forest shadow-sm transition-colors hover:border-forest hover:bg-sage-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 sm:text-base"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-earth"
                    aria-hidden="true"
                  />
                  <span>Appeler · {BUSINESS.phoneDisplay}</span>
                </a>
              </div>

              {/* Practical reassurance strip */}
              <dl className="mt-8 grid grid-cols-1 gap-3 border-t border-[#DFD9CD] pt-6 text-xs text-ink-muted sm:grid-cols-3">
                <div className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-ink">
                      Particuliers &amp; entreprises
                    </dt>
                    <dd>Création complète, ponctuel ou contrat annuel</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-ink">
                      Services à la Personne
                    </dt>
                    <dd>SARL dédiée · CESU dématérialisé</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-ink">
                      Approche écologique
                    </dt>
                    <dd>Pépiniéristes locaux &amp; matériel batterie</dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Right visual */}
            <div className="lg:col-span-6">
              <figure className="relative">
                <div className="overflow-hidden rounded-[2rem] border border-[#DFD8CA] bg-stonebg-deep shadow-soft">
                  <div className="relative aspect-[16/10] w-full sm:aspect-[16/10]">
                    <Image
                      src="/images/jardin-hero.jpg"
                      alt="Aménagement paysager associant bois, pierre naturelle et végétaux — illustration d'ambiance pour Arbres & Jardins Passion"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between gap-2 px-2 text-xs italic text-ink-muted">
                  <span>{ILLUSTRATION_CAPTION}</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* PARCOURS & REPERES VERIFIES */}
      <section
        id="entreprise"
        aria-labelledby="entreprise-heading"
        className="border-b border-[#E5DFD3] bg-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-earth">
                Savoir-faire transmis &amp; ancrage local
              </p>
              <h2
                id="entreprise-heading"
                className="mt-2 font-serif text-2xl font-semibold text-forest sm:text-3xl"
              >
                Un paysagiste élagueur d&apos;expérience au sud de Nantes
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#E2DDD3] bg-stonebg px-4 py-2 text-xs font-medium text-ink md:self-auto">
              <Star
                className="h-4 w-4 fill-earth text-earth"
                aria-hidden="true"
              />
              <span>
                Note publique :{" "}
                <strong>
                  {BUSINESS.rating.value} / 5 ({BUSINESS.rating.count} avis)
                </strong>
              </span>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESS.milestones.map((item) => (
              <div
                key={item.year}
                className="rounded-2xl border border-[#E6E1D7] bg-stonebg/65 p-5 transition-colors hover:border-sage/40"
              >
                <p className="font-serif text-2xl font-semibold text-earth">
                  {item.year}
                </p>
                <h3 className="mt-1.5 text-base font-semibold text-forest">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SAVOIR-FAIRE & PRESTATIONS */}
      <section
        id="prestations"
        aria-labelledby="prestations-heading"
        className="py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-earth">
              Savoir-faire &amp; Prestations
            </p>
            <h2
              id="prestations-heading"
              className="mt-2 font-serif text-3xl font-semibold tracking-tight text-forest sm:text-4xl"
            >
              « Le jardin est la nouvelle pièce de votre maison »
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              En associant le végétal à des matériaux durables —{" "}
              <strong className="text-ink">bois, minéral et métal</strong> —
              nous concevons des extérieurs agréables à vivre et faciles à
              entretenir, complétés par un suivi soigné au fil des saisons.
            </p>
          </div>

          {/* 1. Création & Aménagement */}
          <div className="mt-10">
            <div className="mb-5 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest text-stonebg">
                <Hammer className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="font-serif text-2xl font-semibold text-forest">
                Création &amp; Aménagement extérieur
              </h3>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CREATION_ITEMS.map((item) => (
                <article
                  key={item.title}
                  className="flex flex-col rounded-2xl border border-[#E2DDD3] bg-white p-6 shadow-card transition-shadow hover:shadow-soft"
                >
                  <h4 className="font-serif text-lg font-semibold text-forest">
                    {item.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* 2. Entretien & Végétalisation */}
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* Entretien */}
            <article className="flex flex-col justify-between rounded-3xl border border-[#E2DDD3] bg-white p-7 shadow-card sm:p-8">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-soft text-forest">
                    <Scissors className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-earth">
                      Particuliers &amp; Entreprises
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-forest">
                      Entretien de jardins, parcs &amp; espaces verts
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  Notre personnel qualifié intervient avec un matériel
                  performant pour préserver la beauté et la santé de vos espaces
                  verts, en prestation ponctuelle comme en contrat annuel.
                </p>
                <ul className="mt-5 space-y-2.5">
                  {MAINTENANCE_ITEMS.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2.5 text-sm text-ink"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7 pt-4 border-t border-[#ECE7DD]">
                <Link
                  href="#devis"
                  className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-forest transition-colors hover:text-earth"
                >
                  <span>Demander une proposition d&apos;entretien</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Végétalisation */}
            <article className="flex flex-col justify-between rounded-3xl border border-[#E2DDD3] bg-white p-7 shadow-card sm:p-8">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-soft text-forest">
                    <Sprout className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-earth">
                      Pépiniéristes de la région nantaise
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-forest">
                      Végétalisation &amp; Plantations
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  Chaque plantation repose sur une préparation de sol soignée et
                  le choix de végétaux acclimatés, sélectionnés auprès de
                  pépiniéristes locaux de Loire-Atlantique.
                </p>
                <ul className="mt-5 space-y-2.5">
                  {VEGETAL_ITEMS.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2.5 text-sm text-ink"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7 pt-4 border-t border-[#ECE7DD]">
                <Link
                  href="#ecologie"
                  className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-forest transition-colors hover:text-earth"
                >
                  <span>Découvrir nos pépiniéristes partenaires</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SIGNATURE : JARDINS JAPONAIS & NIWAKI */}
      <section
        id="jardins-japonais"
        aria-labelledby="niwaki-heading"
        className="border-y border-[#E5DFD3] bg-stonebg-deep/75 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Image */}
            <div className="lg:col-span-6">
              <figure>
                <div className="overflow-hidden rounded-[2rem] border border-[#DCD5C7] bg-white shadow-soft">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/jardin-niwaki.jpg"
                      alt="Jardin d'inspiration japonaise avec arbre taillé en nuage Niwaki, roches minérales et point d'eau — illustration d'ambiance"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <figcaption className="mt-2.5 px-2 text-xs italic text-ink-muted">
                  {ILLUSTRATION_CAPTION}
                </figcaption>
              </figure>
            </div>

            {/* Text */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-earth/30 bg-earth-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#754E2B]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Savoir-faire signature
              </span>

              <h2
                id="niwaki-heading"
                className="mt-4 font-serif text-3xl font-semibold tracking-tight text-forest sm:text-4xl"
              >
                Jardins d&apos;inspiration japonaise &amp; taille de Niwaki
              </h2>

              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Dans le prolongement de son parcours d&apos;horticulteur et de
                paysagiste élagueur, {BUSINESS.name} réalise des compositions
                d&apos;inspiration japonaise où l&apos;équilibre entre le
                végétal, la pierre et l&apos;eau invite à la sérénité.
              </p>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-[#E2DDD3] bg-white/90 p-5">
                  <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-forest">
                    <Trees
                      className="h-5 w-5 text-earth"
                      aria-hidden="true"
                    />
                    Création &amp; entretien de Niwaki (arbres en nuage)
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    Formation, mise en forme et taille d&apos;entretien de vos
                    arbres en nuage dans le respect de leur port naturel et de
                    leur vigueur.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E2DDD3] bg-white/90 p-5">
                  <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-forest">
                    <Flower2
                      className="h-5 w-5 text-earth"
                      aria-hidden="true"
                    />
                    Fontaines &amp; ambiances zen
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    Intégration de fontaines, cheminements minéraux et
                    plantations choisies pour structurer un jardin apaisant en
                    toute saison.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="#devis"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-stonebg shadow-sm transition-colors hover:bg-forest-light"
                >
                  <span>Échanger sur un jardin japonais</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES A LA PERSONNE */}
      <section
        id="services-personne"
        aria-labelledby="sap-heading"
        className="py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] bg-forest text-stonebg shadow-soft">
            <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:p-14">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-stonebg/20 bg-stonebg/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#E6C5A3]">
                  Services à la Personne — Au quotidien
                </span>

                <h2
                  id="sap-heading"
                  className="mt-4 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl"
                >
                  Entretien de votre jardin à domicile avec{" "}
                  <span className="text-[#E6C5A3]">{BUSINESS.sapEntity}</span>
                </h2>

                <p className="mt-4 text-base leading-relaxed text-stonebg/80">
                  Pour accompagner les particuliers dans les petits travaux de
                  jardinage du quotidien, nous disposons d&apos;une structure
                  dédiée aux Services à la Personne, disponible en{" "}
                  <strong className="text-white">opération ponctuelle</strong>{" "}
                  ou sous forme de{" "}
                  <strong className="text-white">contrat annuel</strong>.
                </p>

                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-stonebg/65">
                    Travaux couverts à domicile
                  </p>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {SAP_ITEMS.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm font-medium text-stonebg"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#D3A87E]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link
                    href="#devis"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-stonebg px-6 py-3.5 text-sm font-semibold text-forest transition-colors hover:bg-white"
                  >
                    <span>Demander un devis entretien</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-stonebg/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{BUSINESS.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Highlight cards */}
              <div className="flex flex-col justify-center gap-4 lg:col-span-5">
                <div className="rounded-2xl border border-stonebg/15 bg-forest-dark/70 p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E6C5A3]">
                    Avantage fiscal
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold text-white">
                    Défiscalisation selon la loi de finances en vigueur
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stonebg/75">
                    Les petits travaux de jardinage confiés à{" "}
                    {BUSINESS.sapEntity} bénéficient du cadre fiscal des
                    Services à la Personne, selon la législation et les plafonds
                    en vigueur. Détails précisés lors de l&apos;établissement de
                    votre devis.
                  </p>
                </div>

                <div className="rounded-2xl border border-stonebg/15 bg-forest-dark/70 p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E6C5A3]">
                    Simplicité de règlement
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold text-white">
                    Paiement en CESU dématérialisé accepté
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stonebg/75">
                    Vous pouvez régler vos prestations d&apos;entretien à
                    domicile par Chèque Emploi Service Universel (CESU)
                    dématérialisé.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEVELOPPEMENT DURABLE, PEPINIERISTES & PARTENAIRES */}
      <section
        id="ecologie"
        aria-labelledby="ecologie-heading"
        className="border-t border-[#E5DFD3] bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left header + photo */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/25 bg-sage-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                <Leaf className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                Engagement Développement Durable
              </span>
              <h2
                id="ecologie-heading"
                className="mt-4 font-serif text-3xl font-semibold tracking-tight text-forest sm:text-4xl"
              >
                Des pratiques concrètes pour un jardin vivant et respectueux
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Nous privilégions des méthodes alternatives et des filières
                locales afin de limiter l&apos;empreinte environnementale de
                chaque création et de chaque chantier d&apos;entretien.
              </p>

              <figure className="mt-7">
                <div className="overflow-hidden rounded-[2rem] border border-[#E2DDD3] bg-stonebg shadow-card">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/jardin-eco.jpg"
                      alt="Massif de plantes vivaces paillé naturellement au paillage végétal — illustration d'ambiance écologique"
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <figcaption className="mt-2.5 px-2 text-xs italic text-ink-muted">
                  {ILLUSTRATION_CAPTION}
                </figcaption>
              </figure>
            </div>

            {/* Right 5 eco practices */}
            <div className="lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                {ECO_PRACTICES.map((practice, idx) => (
                  <article
                    key={practice.title}
                    className={`rounded-2xl border border-[#E4DFD5] bg-stonebg/75 p-5 ${
                      idx === ECO_PRACTICES.length - 1 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage-soft text-xs font-bold text-forest">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-forest">
                          {practice.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                          {practice.description}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Nurseries */}
              <div className="mt-8 rounded-3xl border border-[#E2DDD3] bg-stonebg p-6">
                <div className="flex items-center gap-2.5">
                  <Recycle
                    className="h-5 w-5 text-earth"
                    aria-hidden="true"
                  />
                  <h3 className="font-serif text-xl font-semibold text-forest">
                    Pépiniéristes de la région nantaise
                  </h3>
                </div>
                <p className="mt-2 text-sm text-ink-muted">
                  Nos arbres, arbustes, haies, fruitiers et plantes vivaces sont
                  sélectionnés en circuit court chez des producteurs locaux :
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {NURSERIES.map((nursery) => (
                    <div
                      key={nursery.name}
                      className="rounded-xl border border-[#E2DDD3] bg-white px-4 py-3"
                    >
                      <p className="text-sm font-semibold text-forest">
                        {nursery.name}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {nursery.location}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Local suppliers & partner brands */}
          <div className="mt-12 rounded-3xl border border-[#E2DDD3] bg-stonebg/65 p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <h3 className="font-serif text-lg font-semibold text-forest">
                  Fournisseurs locaux partenaires
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {LOCAL_SUPPLIERS.map((supplier) => (
                    <span
                      key={supplier}
                      className="rounded-full border border-[#DDD7CB] bg-white px-3.5 py-1.5 text-xs font-medium text-ink"
                    >
                      {supplier}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-forest">
                  Marques &amp; matériaux mis en œuvre
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PARTNER_BRANDS.map((brand) => (
                    <span
                      key={brand}
                      className="rounded-full border border-[#DDD7CB] bg-white px-3.5 py-1.5 text-xs font-medium text-ink"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEVIS & CONTACT */}
      <section
        id="devis"
        aria-labelledby="devis-heading"
        className="border-t border-[#E5DFD3] bg-stonebg-deep/60 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-earth">
              Contact &amp; Devis
            </p>
            <h2
              id="devis-heading"
              className="mt-2 font-serif text-3xl font-semibold tracking-tight text-forest sm:text-4xl"
            >
              Parlons de votre jardin à La Chevrolière et en région nantaise
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Appelez-nous directement ou préparez votre demande de devis en
              ligne : nous vous répondons pour convenir d&apos;un échange ou
              d&apos;une visite sur place.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Quote Form */}
            <div className="lg:col-span-7">
              <QuoteForm />
            </div>

            {/* Direct NAP Card */}
            <aside className="flex flex-col gap-5 lg:col-span-5">
              <div className="rounded-3xl border border-[#E2DDD3] bg-white p-6 shadow-card sm:p-8">
                <h3 className="font-serif text-2xl font-semibold text-forest">
                  Coordonnées directes
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  {BUSINESS.name} · {BUSINESS.founder}
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-forest">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                        Téléphone
                      </p>
                      <a
                        href={BUSINESS.phoneHref}
                        className="mt-0.5 inline-block whitespace-nowrap font-serif text-xl font-semibold text-forest transition-colors hover:text-earth"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-forest">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                        Email
                      </p>
                      <a
                        href={`mailto:${BUSINESS.email}`}
                        className="mt-0.5 block break-all text-sm font-semibold text-forest transition-colors hover:text-earth hover:underline"
                      >
                        {BUSINESS.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-forest">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                        Adresse
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-ink">
                        {BUSINESS.address.full}
                      </p>
                      <a
                        href={BUSINESS.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-earth hover:underline"
                      >
                        <span>Ouvrir dans Google Maps</span>
                        <ExternalLink
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-forest">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                        Horaires
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-ink">
                        {BUSINESS.hours.weekdays}
                      </p>
                      <p className="text-sm text-ink-muted">
                        {BUSINESS.hours.weekend}
                      </p>
                      <p className="mt-1 text-xs italic text-ink-muted">
                        {BUSINESS.hours.note}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Zone & Réputation locale */}
              <div className="rounded-3xl border border-[#E2DDD3] bg-forest p-6 text-stonebg shadow-card">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#E6C5A3]">
                    Secteur d&apos;intervention
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                    <Star
                      className="h-3.5 w-3.5 fill-[#E6C5A3] text-[#E6C5A3]"
                      aria-hidden="true"
                    />
                    {BUSINESS.rating.value} / 5 ({BUSINESS.rating.count} avis)
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-stonebg/85">
                  Basée à <strong className="text-white">La Chevrolière (44118)</strong>,
                  l&apos;entreprise intervient au sud de Nantes et en région
                  nantaise (secteurs cités : La Chevrolière, Nantes, Rezé,
                  Machecoul, Saint-Mars-du-Désert). Contactez-nous pour vérifier
                  une intervention dans votre commune.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* FAQ LOCALE */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="border-t border-[#E5DFD3] bg-stonebg py-16 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-earth">
              Questions fréquentes
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-serif text-3xl font-semibold tracking-tight text-forest sm:text-4xl"
            >
              Vos questions sur nos prestations à La Chevrolière
            </h2>
          </div>

          <div className="mt-10">
            <FaqAccordion />
          </div>
        </div>
      </section>
    </>
  );
}
