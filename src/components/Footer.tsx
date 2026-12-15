import Link from "next/link";
import { Clock, Mail, MapPin, Phone, Trees } from "lucide-react";
import { BUSINESS } from "@/data/business";

export function Footer() {
  return (
    <footer className="border-t border-[#284E3B] bg-forest-dark pb-28 text-stonebg/90 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Identité */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stonebg/10 text-stonebg ring-1 ring-stonebg/20">
                <Trees className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-serif text-xl font-semibold text-stonebg">
                  {BUSINESS.name}
                </p>
                <p className="text-xs text-stonebg/70">
                  {BUSINESS.founder} · Paysagiste élagueur à La Chevrolière (44)
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-stonebg/75">
              Création et aménagement de jardins, jardins d&apos;inspiration
              japonaise &amp; Niwaki, entretien de jardins, parcs et espaces
              verts pour particuliers et entreprises. Adhérent UNEP (Les
              Entreprises du Paysage).
            </p>
            <p className="mt-3 text-xs leading-relaxed text-stonebg/65">
              Petits travaux de jardinage à domicile (Services à la Personne)
              réalisés par <strong className="text-stonebg/85">{BUSINESS.sapEntity}</strong>.
            </p>
          </div>

          {/* Coordonnées NAP */}
          <div>
            <h2 className="font-serif text-base font-semibold text-stonebg">
              Coordonnées
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-stonebg/80">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D3A87E]"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white hover:underline"
                >
                  {BUSINESS.address.full}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#D3A87E]"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS.phoneHref}
                  className="whitespace-nowrap font-semibold text-white transition-colors hover:underline"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D3A87E]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="break-all transition-colors hover:text-white hover:underline"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D3A87E]"
                  aria-hidden="true"
                />
                <div className="text-xs leading-relaxed text-stonebg/75">
                  <p>{BUSINESS.hours.weekdays}</p>
                  <p>{BUSINESS.hours.weekend}</p>
                  <p className="mt-0.5 italic text-stonebg/60">
                    Horaires indicatifs, appel conseillé.
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="font-serif text-base font-semibold text-stonebg">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-stonebg/75">
              <li>
                <Link href="/#prestations" className="hover:text-white">
                  Création &amp; Entretien
                </Link>
              </li>
              <li>
                <Link href="/#jardins-japonais" className="hover:text-white">
                  Jardins japonais &amp; Niwaki
                </Link>
              </li>
              <li>
                <Link href="/#services-personne" className="hover:text-white">
                  Services à la Personne
                </Link>
              </li>
              <li>
                <Link href="/#ecologie" className="hover:text-white">
                  Développement durable
                </Link>
              </li>
              <li>
                <Link href="/#devis" className="hover:text-white">
                  Demander un devis
                </Link>
              </li>
              <li>
                <Link href="/mentions-legales" className="hover:text-white">
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-stonebg/15 pt-6 text-xs text-stonebg/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS.legalName} — SIREN{" "}
            {BUSINESS.siren} · TVA {BUSINESS.tva}
          </p>
          <p>
            Proposition de refonte vitrine ·{" "}
            <Link
              href="/mentions-legales"
              className="underline decoration-stonebg/40 underline-offset-2 hover:text-stonebg"
            >
              Mentions légales &amp; informations
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
