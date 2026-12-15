import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS, FOOTER_LINKS } from "@/data/business";

export function Footer() {
  return (
    <footer className="border-t border-[#284E3B] bg-forest-dark pb-28 text-stonebg/90 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Identité & Badge UNEP */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
                <Image
                  src="/images/brand/logo-ajp.png"
                  alt="Logo Arbres & Jardins Passion"
                  width={60}
                  height={52}
                  className="h-full w-full object-contain"
                />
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
            <p className="mt-4 max-w-md text-sm leading-relaxed text-stonebg/75">
              Création, entretien de jardins et jardins d&apos;inspiration
              japonaise depuis 2002, pour particuliers et entreprises. Services
              à la Personne via{" "}
              <strong className="text-stonebg/90">{BUSINESS.sapEntity}</strong>.
            </p>
            <div className="mt-5 inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm">
              <Image
                src="/images/brand/badge-entreprises-paysage.png"
                alt="Adhérent UNEP — Les Entreprises du Paysage"
                width={224}
                height={70}
                className="h-9 w-auto object-contain"
              />
            </div>
          </div>

          {/* Coordonnées NAP exact */}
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
                </div>
              </li>
            </ul>
          </div>

          {/* Navigation des 5 routes */}
          <div>
            <h2 className="font-serif text-base font-semibold text-stonebg">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-stonebg/80">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-stonebg/15 pt-6 text-xs text-stonebg/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS.legalName} — SIREN{" "}
            {BUSINESS.siren} · TVA {BUSINESS.tva}
          </p>
          <p>
            <Link
              href="/mentions-legales"
              className="underline decoration-stonebg/40 underline-offset-2 hover:text-stonebg"
            >
              Mentions légales
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
