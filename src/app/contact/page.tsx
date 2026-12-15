import type { Metadata } from "next";
import Image from "next/image";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = {
  title: "Contact & Devis — Paysagiste à La Chevrolière (44118)",
  description:
    "Contactez Bruno Lambert (Arbres & Jardins Passion) au 02 40 13 37 59 ou demandez un devis en ligne. 2 bis Rue du Bois Fleuri, Z.I. du Bois Fleuri, 44118 La Chevrolière.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-earth">
            Contact direct
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
            Parlons de votre jardin
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Pour un aménagement, un entretien ponctuel ou annuel, ou des petits
            travaux via {BUSINESS.sapEntity}.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Bloc 1 — Coordonnées directes & NAP exact */}
          <div className="rounded-3xl border border-[#E2DDD3] bg-white p-6 shadow-card sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-4 border-b border-[#E6E1D7] pb-6">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#E2DDD3] bg-stonebg-deep">
                <Image
                  src="/images/brand/bruno-lambert.jpg"
                  alt="Bruno Lambert — Arbres & Jardins Passion"
                  fill
                  sizes="80px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-forest">
                  {BUSINESS.founder}
                </p>
                <p className="text-sm text-ink-muted">{BUSINESS.name}</p>
                <p className="text-xs font-medium text-earth">
                  Paysagiste élagueur · Adhérent UNEP
                </p>
              </div>
            </div>

            <ul className="mt-6 space-y-5 text-sm">
              <li className="flex items-start gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-forest">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Téléphone
                  </p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="mt-0.5 inline-block whitespace-nowrap text-base font-semibold text-forest hover:underline"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-forest">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Email
                  </p>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="mt-0.5 inline-block break-all font-semibold text-forest hover:underline"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-forest">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Adresse
                  </p>
                  <p className="mt-0.5 font-medium text-ink">
                    {BUSINESS.address.street}
                    <br />
                    {BUSINESS.address.postalCode} {BUSINESS.address.city}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-forest">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Horaires indicatifs
                  </p>
                  <p className="mt-0.5 font-medium text-ink">
                    {BUSINESS.hours.weekdays}
                  </p>
                  <p className="text-ink-muted">{BUSINESS.hours.weekend}</p>
                  <p className="mt-1 text-xs italic text-ink-muted">
                    {BUSINESS.hours.note}
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-6 border-t border-[#E6E1D7] pt-6">
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-forest/25 bg-stonebg px-5 py-3 text-sm font-semibold text-forest transition-colors hover:border-forest hover:bg-sage-soft"
              >
                <MapPin className="h-4 w-4 text-earth" aria-hidden="true" />
                <span>Itinéraire Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Bloc 2 — Formulaire de demande de devis */}
          <div className="lg:col-span-7">
            <QuoteForm />
          </div>
        </div>
      </div>
    </section>
  );
}
