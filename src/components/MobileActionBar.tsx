import Link from "next/link";
import { FileText, Phone } from "lucide-react";
import { BUSINESS } from "@/data/business";

export function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#DCD6CA] bg-stonebg/95 px-3 py-2.5 shadow-[0_-8px_24px_rgba(27,59,43,0.12)] backdrop-blur-md md:hidden"
      role="region"
      aria-label="Actions rapides de contact"
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <a
          href={BUSINESS.phoneHref}
          className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-forest bg-white px-4 py-3 text-sm font-semibold text-forest transition-colors active:bg-sage-soft"
        >
          <Phone className="h-4 w-4 shrink-0 text-earth" aria-hidden="true" />
          <span>Appeler</span>
        </a>
        <Link
          href="/#devis"
          className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-forest px-4 py-3 text-sm font-semibold text-stonebg shadow-sm transition-colors active:bg-forest-light"
        >
          <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Devis gratuit</span>
        </Link>
      </div>
    </div>
  );
}
