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

          {/* Maquette notice */}
          <div className="mt-6 rounded-2xl border border-earth/30 bg-earth-soft/80 p-5 text-sm leading-relaxed text-ink">
            <p className="font-semibold text-forest">
              Note concernant cette maquette de refonte
            </p>
            <p className="mt-1.5 text-ink-muted">
              Ce site est une proposition de refonte vitrine réalisée
              exclusivement à partir des informations publiques vérifiées
              d&apos;<strong>{BUSINESS.name}</strong>. Les visuels d&apos;ambiance
              affichés sur les pages servent d&apos;illustrations temporaires et
              ont vocation à être remplacés par les photographies de chantiers
              réels de l&apos;entreprise, après validation complète des contenus
              et horaires par {BUSINESS.founder}.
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
                    Numéro de TVA intracommunautaire :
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
                Les petits travaux de jardinage à domicile réalisés dans le
                cadre des Services à la Personne (tonte, taille, entretien des
                massifs, ramassage de feuilles, débroussaillage) sont assurés
                par la société dédiée{" "}
                <strong className="text-ink">{BUSINESS.sapEntity}</strong>. Ils
                ouvrent droit à une défiscalisation selon la loi de finances en
                vigueur et acceptent le règlement par CESU dématérialisé.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-semibold text-forest">
                3. Données personnelles &amp; confidentialité
              </h2>
              <p className="mt-2">
                Le formulaire de demande de devis présent sur ce site ne stocke
                aucune donnée personnelle en base de données : il prépare
                uniquement un courrier électronique local dans votre logiciel de
                messagerie vers{" "}
                <span className="font-medium text-ink">{BUSINESS.email}</span>.
                Les informations que vous choisissez de transmettre par email ou
                par téléphone servent exclusivement à répondre à votre demande
                de renseignements ou de devis.
              </p>
              <p className="mt-2">
                Conformément au Règlement Général sur la Protection des Données
                (RGPD) et à la loi Informatique et Libertés, vous disposez
                d&apos;un droit d&apos;accès, de rectification et de suppression
                des données vous concernant en écrivant à{" "}
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="font-medium text-forest hover:underline"
                >
                  {BUSINESS.email}
                </a>
                . Pour en savoir plus sur vos droits, vous pouvez consulter le
                site de la CNIL :{" "}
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
                Les textes, éléments graphiques et contenus relatifs à{" "}
                {BUSINESS.name} sont protégés par le droit d&apos;auteur. Les
                marques et noms de partenaires locaux cités sur le site restent
                la propriété de leurs titulaires respectifs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
