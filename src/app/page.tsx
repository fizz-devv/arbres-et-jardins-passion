import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Check,
  Leaf,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import {
  BUSINESS,
  FEATURED_REALISATIONS,
  HOME_HIGHLIGHTS,
} from "@/data/business";

const HIGHLIGHT_ICONS = [Sparkles, ShieldCheck, Leaf] as const;

export default function HomePage() {
  return (
    <>
      {/* Bloc 1 — Hero */}
      <section className="relative overflow-hidden bg-forest-dark text-stonebg">
        <div className="absolute inset-0">
          <Image
            src="/images/hero/pont-japonais.jpg"
            alt="Pont japonais dans un jardin paysager — Arbres & Jardins Passion à La Chevrolière"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0E2218]/95 via-[#0E2218]/80 to-[#0E2218]/45"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0E2218]/75 via-transparent to-[#0E2218]/30"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0E2218]/65 px-3 py-1 text-stonebg ring-1 ring-white/20 backdrop-blur-sm">
                <Award className="h-3.5 w-3.5 text-[#E5C19B]" aria-hidden="true" />
                Depuis 2002
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0E2218]/65 px-3 py-1 text-stonebg ring-1 ring-white/20 backdrop-blur-sm">
                <ShieldCheck className="h-3.5 w-3.5 text-[#E5C19B]" aria-hidden="true" />
                Adhérent UNEP
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0E2218]/65 px-3 py-1 text-stonebg ring-1 ring-white/20 backdrop-blur-sm">
                <Star
                  className="h-3.5 w-3.5 fill-[#E5C19B] text-[#E5C19B]"
                  aria-hidden="true"
                />
                {BUSINESS.rating.badgeLabel}
              </span>
            </div>

            <h1 className="mt-5 font-serif text-3xl font-semibold leading-tight tracking-tight text-white drop-shadow-sm text-balance sm:text-5xl">
              Paysagiste à La Chevrolière — Création, Entretien &amp; Jardins
              Japonais
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-stonebg drop-shadow-sm sm:text-lg">
              Depuis 2002, Bruno Lambert accompagne particuliers et entreprises
              au sud de Nantes : aménagement sur mesure, entretien annuel ou
              ponctuel et jardins d&apos;inspiration japonaise.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-stonebg px-6 py-3.5 text-sm font-semibold text-forest shadow-soft transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stonebg focus-visible:ring-offset-2 focus-visible:ring-offset-forest-dark"
              >
                <span>Demander un devis</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-stonebg/40 bg-forest-dark/50 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-stonebg hover:bg-forest-dark/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stonebg focus-visible:ring-offset-2 focus-visible:ring-offset-forest-dark"
              >
                <Phone className="h-4 w-4 text-[#E5C19B]" aria-hidden="true" />
                <span>Appeler · {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 2 — 3 points forts directs */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-earth">
                Nos savoir-faire
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-forest sm:text-3xl">
                Des extérieurs durables, conçus et entretenus avec soin
              </h2>
            </div>
            <Link
              href="/prestations"
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-forest transition-colors hover:text-earth"
            >
              <span>Découvrir les prestations</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {HOME_HIGHLIGHTS.map((highlight, index) => {
              const Icon = HIGHLIGHT_ICONS[index];
              return (
                <article
                  key={highlight.title}
                  className="flex flex-col rounded-2xl border border-[#E2DDD3] bg-white p-6 shadow-card"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sage-soft text-forest">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-forest">
                    {highlight.title}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-muted">
                    {highlight.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-earth"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bloc 3 — Aperçu réalisations + Bruno Lambert */}
      <section className="border-t border-[#E6E1D7] bg-stonebg-deep/55 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-earth">
                Réalisations récentes
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-forest sm:text-3xl">
                Un aperçu de nos chantiers
              </h2>
            </div>
            <Link
              href="/realisations"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-forest/25 bg-white px-5 py-2.5 text-sm font-semibold text-forest transition-colors hover:border-forest hover:bg-sage-soft"
            >
              <span>Voir toutes les réalisations</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_REALISATIONS.map((item) => (
              <Link
                key={item.id}
                href="/realisations"
                className="group overflow-hidden rounded-2xl border border-[#E2DDD3] bg-white shadow-card transition-shadow hover:shadow-soft"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stonebg-deep">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-earth">
                    {item.categoryLabel}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-forest">
                    {item.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Encart humain Bruno Lambert + UNEP */}
          <div className="mt-10 grid items-center gap-6 rounded-3xl border border-[#E2DDD3] bg-white p-6 shadow-card sm:p-8 lg:grid-cols-[200px_1fr_auto]">
            <div className="relative mx-auto aspect-[4/5] w-40 overflow-hidden rounded-2xl border border-[#E2DDD3] bg-stonebg-deep lg:mx-0 lg:w-full">
              <Image
                src="/images/brand/bruno-lambert.jpg"
                alt="Bruno Lambert, fondateur d'Arbres & Jardins Passion"
                fill
                sizes="200px"
                className="object-cover object-top"
              />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-earth">
                Votre interlocuteur
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-forest">
                {BUSINESS.founder}
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-ink-muted">
                <li>
                  <strong className="text-ink">1984 :</strong> début du parcours
                  dans l&apos;horticulture
                </li>
                <li>
                  <strong className="text-ink">1986 :</strong> paysagiste
                  élagueur par passion (certification de spécialisation élagueur)
                </li>
                <li>
                  <strong className="text-ink">2002 :</strong> création
                  d&apos;{BUSINESS.name} à La Chevrolière (44118)
                </li>
              </ul>
            </div>

            <div className="flex flex-col items-start gap-4 border-t border-[#E6E1D7] pt-5 lg:items-end lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <Image
                src="/images/brand/badge-unep.png"
                alt="Adhérent UNEP — Union Nationale des Entreprises du Paysage"
                width={417}
                height={130}
                className="h-12 w-auto object-contain"
              />
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-stonebg transition-colors hover:bg-forest-light"
              >
                <span>Prendre contact</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
