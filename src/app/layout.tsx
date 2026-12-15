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
    "Bruno Lambert, paysagiste élagueur à La Chevrolière (44118) depuis 2002, adhérent UNEP. Création et aménagement de jardins, jardins japonais & Niwaki, entretien de parcs et Services à la Personne (SARL Arbres et Jardins Services).",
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
      "Création et aménagement de jardins, jardins japonais & Niwaki, entretien d'espaces verts, Services à la Personne et pratiques écologiques au sud de Nantes.",
    images: [
      {
        url: "/images/jardin-hero.jpg",
        width: 1344,
        height: 756,
        alt: "Aménagement paysager contemporain — Arbres & Jardins Passion à La Chevrolière",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arbres & Jardins Passion — Paysagiste à La Chevrolière (44)",
    description:
      "Création de jardins, Niwaki & jardins japonais, entretien d'espaces verts et Services à la Personne à La Chevrolière et région nantaise.",
    images: ["/images/jardin-hero.jpg"],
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
      <body className="min-h-screen bg-stonebg font-sans text-ink antialiased selection:bg-forest selection:text-stonebg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
