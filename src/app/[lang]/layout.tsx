import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Outfit } from "next/font/google";
import "../globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { THEME_SCRIPT } from "@/lib/theme";
import { getDictionary, hasLocale, LOCALES, type Locale } from "@/i18n";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

/** Colore della UI del browser mobile: coerente col tema di partenza. */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f4ee" },
    { media: "(prefers-color-scheme: dark)", color: "#04090c" },
  ],
};

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);

  return {
    metadataBase: new URL("https://helios.it"),
    title: { default: d.meta.home.title, template: "%s · Helios" },
    description: d.meta.home.description,
    openGraph: {
      type: "website",
      locale: lang === "it" ? "it_IT" : "en_US",
      siteName: "Helios",
      title: d.meta.home.title,
      description: d.meta.home.description,
    },
    twitter: {
      card: "summary_large_image",
      title: d.meta.home.title,
      description: d.meta.home.description,
    },
    alternates: {
      languages: { it: "/it", en: "/en" },
    },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang as Locale);

  /* JSON-LD LocalBusiness: dati coerenti col footer. `<` viene escapato
     come da guida Next sul JSON-LD per evitare injection nel tag script. */
  const businessLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Helios",
    url: `https://helios.it/${lang}`,
    description: d.meta.home.description,
    telephone: "+39 000 000 0000",
    email: "info@helios.it",
    areaServed: "IT",
  };

  return (
    // suppressHydrationWarning: lo script inline scrive tema e data-js su
    // <html> prima dell'idratazione — stesso pattern degli script di tema.
    <html lang={lang} className={outfit.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessLd).replace(/</g, "\\u003c"),
          }}
        />
        <Nav lang={lang as Locale} d={d.nav} />
        <main>{children}</main>
        <Footer lang={lang as Locale} d={d.footer} nav={d.nav} />
      </body>
    </html>
  );
}
