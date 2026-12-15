import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Leaf, Phone, ShieldCheck } from "lucide-react";
import {
  BUSINESS,
  ECO_PRACTICES,
  PRESTATION_CARDS,
  SAP_ITEMS,
} from "@/data/business";

export const metadata: Metadata = {
  title: "Prestations — Création, Entretien, Services à la Personne & Écologie",
  description:
    "Création et aménagement de jardins, terrasses bois, clôtures, jardins japonais & Niwaki, entretien annuel ou ponctuel, Services à la Personne (SARL Arbres et Jardins Services) et pratiques écologiques à La Chevrolière (44).",
  alternates: {
    canonical: "/prestations",
  },
};

export default function PrestationsPage() {
  return (
    <>
      {/* Bloc 1 — Création, Entretien & Végétalisation */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-earth">
              Prestations vérifiées
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
              Création, entretien &amp; végétalisation de jardins
            </h1>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Particuliers et entreprises à La Chevrolière et en région
              nantaise : association du végétal, du bois, du minéral et du
              métal.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {PRESTATION_CARDS.map((card) => (
              <article
                key={card.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E2DDD3] bg-white shadow-card"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stonebg-deep">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-serif text-xl font-semibold text-forest">
                    {card.title}
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-muted">
                    {card.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-earth"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bloc 2 — Services à la Personne */}
      <section className="border-y border-[#E6E1D7] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-3xl border border-[#E2DDD3] bg-stonebg/70 p-6 sm:p-10 lg:grid-cols-[180px_1fr]">
            <div className="flex items-center justify-center rounded-2xl border border-[#E2DDD3] bg-white p-5 shadow-sm">
              <Image
                src="/images/brand/badge-sap.png"
                alt="Services à la Personne — SARL Arbres et Jardins Services"
                width={200}
                height={170}
                className="h-28 w-auto object-contain"
              />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-earth">
                Au quotidien · {BUSINESS.sapEntity}
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-forest sm:text-3xl">
                Services à la Personne pour les particuliers
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Petits travaux de jardinage à domicile, en opération ponctuelle
                ou en contrat annuel :
              </p>

              <ul className="mt-4 grid gap-2 text-sm text-ink sm:grid-cols-2 lg:grid-cols-3">
                {SAP_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check
                      className="h-4 w-4 shrink-0 text-earth"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-semibold text-forest">
                <span className="rounded-full border border-forest/20 bg-white px-3.5 py-1.5">
                  Défiscalisation selon la loi de finances en vigueur
                </span>
                <span className="rounded-full border border-forest/20 bg-white px-3.5 py-1.5">
                  Paiement en CESU dématérialisé accepté
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 3 — Développement durable & Certifications */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Pratiques écologiques */}
            <div className="rounded-3xl border border-[#E2DDD3] bg-white p-6 shadow-card sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sage-soft text-forest">
                  <Leaf className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="font-serif text-2xl font-semibold text-forest">
                  Développement durable
                </h2>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink-muted">
                {ECO_PRACTICES.map((practice) => (
                  <li key={practice} className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-sage"
                      aria-hidden="true"
                    />
                    <span>{practice}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Certifications & CTA */}
            <div className="flex flex-col justify-between rounded-3xl border border-[#E2DDD3] bg-white p-6 shadow-card sm:p-8">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-earth-soft text-earth">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="font-serif text-2xl font-semibold text-forest">
                    Certifications &amp; réseau
                  </h2>
                </div>

                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink-muted">
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-earth"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-ink">
                        Certification de spécialisation élagueur
                      </strong>{" "}
                      — Bruno Lambert, paysagiste élagueur depuis 1986.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-earth"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-ink">Adhérent UNEP</strong> —
                      Union Nationale des Entreprises du Paysage, organisation
                      professionnelle reconnue par les pouvoirs publics.
                    </span>
                  </li>
                </ul>

                <div className="mt-6 inline-flex items-center rounded-2xl border border-[#E2DDD3] bg-stonebg/50 px-4 py-3">
                  <Image
                    src="/images/brand/badge-unep.png"
                    alt="Logo officiel UNEP — Les Entreprises du Paysage"
                    width={417}
                    height={130}
                    className="h-11 w-auto object-contain"
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 border-t border-[#E6E1D7] pt-6 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-forest px-6 py-3 text-sm font-semibold text-stonebg shadow-sm transition-colors hover:bg-forest-light"
                >
                  <span>Demander un devis</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-forest/25 bg-stonebg px-5 py-3 text-sm font-semibold text-forest transition-colors hover:bg-sage-soft"
                >
                  <Phone className="h-4 w-4 text-earth" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
