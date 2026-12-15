import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales d'Arbres & Jardins Passion (Bruno Lambert, SIREN 442 988 515) et de la SARL Arbres et Jardins Services à La Chevrolière (44118).",
  alternates: {
    canonical: "/mentions-legales",
  },
};

export default function MentionsLegalesPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-earth"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour à l&apos;accueil</span>
        </Link>

        <div className="mt-6 rounded-3xl border border-[#E2DDD3] bg-white p-6 shadow-card sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-earth">
            Informations légales
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
            Mentions légales
          </h1>

          {/* Mention maquette de refonte */}
          <div className="mt-6 rounded-2xl border border-earth/30 bg-earth-soft/80 p-5 text-sm leading-relaxed text-ink">
            <p className="font-semibold text-forest">
              Proposition de maquette de refonte
            </p>
            <p className="mt-1.5 text-ink-muted">
              Ce site est une maquette de refonte vitrine préparée à partir des
              informations publiques vérifiées et des photographies issues du
              site existant d&apos;<strong>{BUSINESS.name}</strong>, dans
              l&apos;attente de validation finale des contenus et horaires par{" "}
              {BUSINESS.founder}.
            </p>
          </div>

          <div className="mt-8 space-y-8 text-sm leading-relaxed text-ink-muted">
            <div>
              <h2 className="font-serif text-xl font-semibold text-forest">
                1. Éditeur du site
              </h2>
              <ul className="mt-3 space-y-1.5">
                <li>
                  <strong className="text-ink">Nom commercial :</strong>{" "}
                  {BUSINESS.name}
                </li>
                <li>
                  <strong className="text-ink">Entité légale :</strong>{" "}
                  {BUSINESS.legalName} ({BUSINESS.legalForm})
                </li>
                <li>
                  <strong className="text-ink">
                    Dirigeant et responsable de publication :
                  </strong>{" "}
                  {BUSINESS.founder}
                </li>
                <li>
                  <strong className="text-ink">SIREN :</strong> {BUSINESS.siren}
                </li>
                <li>
                  <strong className="text-ink">
                    TVA intracommunautaire :
                  </strong>{" "}
                  {BUSINESS.tva}
                </li>
                <li>
                  <strong className="text-ink">Adresse :</strong>{" "}
                  {BUSINESS.address.full}
                </li>
                <li>
                  <strong className="text-ink">Téléphone :</strong>{" "}
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-semibold text-forest hover:underline"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </li>
                <li>
                  <strong className="text-ink">Email :</strong>{" "}
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="font-semibold text-forest hover:underline"
                  >
                    {BUSINESS.email}
                  </a>
                </li>
                <li>
                  <strong className="text-ink">
                    Organisation professionnelle :
                  </strong>{" "}
                  Adhérent UNEP (Union Nationale des Entreprises du Paysage)
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-xl font-semibold text-forest">
                2. Structure Services à la Personne
              </h2>
              <p className="mt-2">
                Les petits travaux de jardinage à domicile (tonte, taille,
                entretien des massifs, ramassage de feuilles, débroussaillage)
                sont réalisés par{" "}
                <strong className="text-ink">{BUSINESS.sapEntity}</strong>. Ils
                ouvrent droit à une défiscalisation selon la loi de finances en
                vigueur et acceptent le paiement en CESU dématérialisé.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-semibold text-forest">
                3. Données personnelles &amp; confidentialité
              </h2>
              <p className="mt-2">
                Le formulaire de demande de devis ne stocke aucune donnée en
                base : il prépare uniquement un courrier électronique dans votre
                messagerie vers{" "}
                <span className="font-medium text-ink">{BUSINESS.email}</span>.
                Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès,
                de rectification et de suppression de vos données en écrivant à{" "}
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="font-medium text-forest hover:underline"
                >
                  {BUSINESS.email}
                </a>
                . Plus d&apos;informations sur{" "}
                <a
                  href="https://www.cnil.fr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-forest underline"
                >
                  https://www.cnil.fr
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-semibold text-forest">
                4. Propriété intellectuelle
              </h2>
              <p className="mt-2">
                Les textes, logos et photographies de chantiers relatifs à{" "}
                {BUSINESS.name} restent la propriété de leurs titulaires
                respectifs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
