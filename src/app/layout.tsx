import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { BUSINESS, SITE_URL, getLocalBusinessJsonLd } from "@/data/business";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1B3B2B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Arbres & Jardins Passion — Paysagiste à La Chevrolière (44) | Création, Entretien & Jardins Japonais",
    template: "%s | Arbres & Jardins Passion",
  },
  description:
    "Bruno Lambert, paysagiste élagueur à La Chevrolière (44118) depuis 2002, adhérent UNEP. Création et aménagement de jardins, jardins japonais & Niwaki, entretien et Services à la Personne.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: BUSINESS.name,
    title:
      "Arbres & Jardins Passion — Paysagiste à La Chevrolière (44) depuis 2002",
    description:
      "Création et aménagement de jardins, jardins japonais & Niwaki, entretien d'espaces verts et Services à la Personne en région nantaise.",
    images: [
      {
        url: "/images/hero/pont-japonais.jpg",
        width: 1920,
        height: 700,
        alt: "Pont japonais et aménagement paysager — Arbres & Jardins Passion à La Chevrolière",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arbres & Jardins Passion — Paysagiste à La Chevrolière (44)",
    description:
      "Création de jardins, Niwaki & jardins japonais, entretien d'espaces verts et Services à la Personne à La Chevrolière et région nantaise.",
    images: ["/images/hero/pont-japonais.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getLocalBusinessJsonLd();

  return (
    <html lang="fr" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col bg-stonebg font-sans text-ink antialiased selection:bg-forest selection:text-stonebg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
