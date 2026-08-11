"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * 404 del segmento [lang]. `not-found` non riceve i params, quindi la lingua
 * si legge dal pathname. Le stringhe vivono qui e non nel dizionario:
 * importare i dizionari interi in un client component li porterebbe nel
 * bundle solo per una pagina d'errore.
 */
const COPY = {
  it: {
    eyebrow: "Errore 404",
    title: "Questa pagina non produce nulla.",
    lead: "L'indirizzo non esiste o è stato spostato. Meglio tornare dove c'è energia.",
    home: "Torna alla home",
    calc: "Calcola il risparmio",
  },
  en: {
    eyebrow: "Error 404",
    title: "This page generates nothing.",
    lead: "The address doesn't exist or has moved. Better to head back where the energy is.",
    home: "Back to home",
    calc: "Calculate savings",
  },
} as const;

export default function NotFound() {
  const pathname = usePathname();
  const lang = pathname?.startsWith("/en") ? "en" : "it";
  const c = COPY[lang];

  return (
    <section
      className="section"
      style={{
        minHeight: "78svh",
        display: "flex",
        alignItems: "center",
        paddingTop: "calc(var(--nav-h) + 4rem)",
      }}
    >
      <div className="shell">
        <span className="eyebrow">{c.eyebrow}</span>
        <h1 className="display" style={{ marginTop: "1.4rem", maxWidth: "16ch" }}>
          {c.title}
        </h1>
        <p className="lead" style={{ marginTop: "1.6rem", maxWidth: "46ch" }}>
          {c.lead}
        </p>
        <div
          style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap", marginTop: "2.2rem" }}
        >
          <Link href={`/${lang}`} className="btn btn-sun">
            {c.home}
          </Link>
          <Link href={`/${lang}#calcolatore`} className="btn btn-ghost">
            {c.calc}
          </Link>
        </div>
      </div>
    </section>
  );
}
