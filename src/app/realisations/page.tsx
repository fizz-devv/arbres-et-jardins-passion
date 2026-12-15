import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { GalleryClient } from "@/components/GalleryClient";
import { BUSINESS, REALISATIONS } from "@/data/business";

export const metadata: Metadata = {
  title: "Réalisations — Aménagements, Bois, Clôtures & Jardins Japonais",
  description:
    "Découvrez les réalisations d'Arbres & Jardins Passion à La Chevrolière et en région nantaise : aménagements de jardins, terrasses et pergolas bois, clôtures, jardins japonais et Niwaki.",
  alternates: {
    canonical: "/realisations",
  },
};

export default function RealisationsPage() {
  return (
    <>
      {/* Bloc 1 — En-tête court + Galerie filtrable & Lightbox */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-earth">
              Chantiers réalisés · {REALISATIONS.length} photos
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
              Nos réalisations paysagères
            </h1>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Aménagements de jardins, créations bois, clôtures et jardins
              d&apos;inspiration japonaise réalisés par {BUSINESS.name}.
            </p>
          </div>

          <div className="mt-8">
            <GalleryClient />
          </div>
        </div>
      </section>

      {/* Bloc 2 — Bandeau court d'appel au devis */}
      <section className="pb-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-forest px-6 py-8 text-stonebg shadow-soft sm:flex-row sm:items-center sm:px-10">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-white">
                Un projet d&apos;aménagement ou d&apos;entretien ?
              </h2>
              <p className="mt-1.5 text-sm text-stonebg/85">
                Échangez directement avec Bruno Lambert à La Chevrolière (44118).
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-stonebg px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-white"
              >
                <span>Demander un devis</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-stonebg/35 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-light"
              >
                <Phone className="h-4 w-4 text-[#E5C19B]" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
