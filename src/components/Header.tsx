"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/data/business";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2DDD3]/90 bg-stonebg/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 lg:shrink-0"
          aria-label="Arbres & Jardins Passion — Accueil"
        >
          <span className="flex h-11 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E2DDD3] bg-white p-1.5 shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Image
              src="/images/brand/logo-ajp.png"
              alt="Logo Arbres & Jardins Passion"
              width={60}
              height={52}
              className="h-full w-full object-contain"
              priority
            />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate font-serif text-base font-semibold leading-tight tracking-tight text-forest sm:text-lg lg:overflow-visible lg:whitespace-nowrap xl:text-xl">
              {BUSINESS.name}
            </span>
            <span className="truncate text-[11px] font-medium tracking-wide text-ink-muted sm:text-xs lg:overflow-visible lg:whitespace-nowrap">
              Paysagiste · La Chevrolière (44)
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-1 lg:flex xl:gap-2"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                  active
                    ? "bg-sage-soft font-semibold text-forest"
                    : "text-ink-muted hover:bg-stonebg-deep/70 hover:text-forest"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-forest/25 bg-white px-3.5 py-2 text-sm font-semibold text-forest transition-colors hover:border-forest hover:bg-sage-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
          >
            <Phone className="h-4 w-4 shrink-0 text-earth" aria-hidden="true" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-forest px-4 py-2 text-sm font-semibold text-stonebg shadow-sm transition-colors hover:bg-forest-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
          >
            Devis
          </Link>
        </div>

        {/* Mobile / tablet quick call + menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-forest/25 bg-white px-3 py-2 text-xs font-semibold text-forest sm:px-3.5 sm:text-sm"
            aria-label={`Appeler le ${BUSINESS.phoneDisplay}`}
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-earth" aria-hidden="true" />
            <span className="hidden sm:inline">{BUSINESS.phoneDisplay}</span>
            <span className="sm:hidden">Appeler</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DDD7CB] bg-white text-forest transition-colors hover:bg-stonebg-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[#E2DDD3] bg-stonebg px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-sage-soft font-semibold text-forest"
                      : "text-ink hover:bg-stonebg-deep hover:text-forest"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/mentions-legales"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:bg-stonebg-deep hover:text-forest"
            >
              Mentions légales
            </Link>
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#E2DDD3] pt-4 sm:flex-row">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-forest/25 bg-white px-4 py-2.5 text-sm font-semibold text-forest"
            >
              <Phone className="h-4 w-4 text-earth" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-stonebg"
            >
              Demander un devis
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
