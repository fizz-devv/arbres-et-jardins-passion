"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  REALISATIONS,
  REALISATION_CATEGORIES,
  type RealisationCategory,
} from "@/data/business";

export function GalleryClient() {
  const [activeCategory, setActiveCategory] =
    useState<RealisationCategory>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return REALISATIONS;
    return REALISATIONS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const counts = useMemo(() => {
    const map: Record<RealisationCategory, number> = {
      all: REALISATIONS.length,
      amenagement: 0,
      bois: 0,
      clotures: 0,
      japonais: 0,
    };
    for (const item of REALISATIONS) {
      map[item.category] += 1;
    }
    return map;
  }, []);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((current) => {
      if (current === null) return null;
      return (current - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((current) => {
      if (current === null) return null;
      return (current + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const selectedItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  return (
    <div>
      {/* Filtres interactifs */}
      <div
        role="tablist"
        aria-label="Filtrer les réalisations par catégorie"
        className="flex flex-wrap gap-2"
      >
        {REALISATION_CATEGORIES.map((category) => {
          const active = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveCategory(category.id);
                setSelectedIndex(null);
              }}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                active
                  ? "border-forest bg-forest text-stonebg shadow-sm"
                  : "border-[#DDD7CB] bg-white text-ink-muted hover:border-forest/40 hover:text-forest"
              }`}
            >
              <span>{category.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                  active
                    ? "bg-stonebg/15 text-stonebg"
                    : "bg-stonebg-deep text-ink-muted"
                }`}
              >
                {counts[category.id]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grille de photos */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, index) => (
          <figure
            key={item.id}
            className="group overflow-hidden rounded-2xl border border-[#E2DDD3] bg-white shadow-card transition-shadow hover:shadow-soft"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="relative block aspect-[4/3] w-full overflow-hidden bg-stonebg-deep text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-forest"
              aria-label={`Agrandir : ${item.title}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="pointer-events-none absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-forest-dark/75 text-stonebg opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
            <figcaption className="flex items-center justify-between gap-2 px-4 py-3">
              <span className="text-sm font-medium text-ink">{item.title}</span>
              <span className="shrink-0 rounded-full bg-sage-soft px-2.5 py-0.5 text-[11px] font-medium text-forest">
                {item.categoryLabel}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox modale accessible */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-dark/90 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-stonebg shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#E2DDD3] bg-white px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="truncate font-serif text-base font-semibold text-forest sm:text-lg">
                  {selectedItem.title}
                </p>
                <p className="text-xs text-ink-muted">
                  {selectedItem.categoryLabel} · {selectedIndex + 1} /{" "}
                  {filteredItems.length}
                </p>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Fermer l'aperçu"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DDD7CB] bg-stonebg text-forest transition-colors hover:bg-stonebg-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full bg-ink">
              <Image
                src={selectedItem.src}
                alt={selectedItem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
                priority
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Photo précédente"
                    className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-forest-dark/80 text-stonebg shadow transition-colors hover:bg-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stonebg"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Photo suivante"
                    className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-forest-dark/80 text-stonebg shadow transition-colors hover:bg-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stonebg"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
