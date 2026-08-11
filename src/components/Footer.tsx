import Link from "next/link";
import { Sun } from "lucide-react";
import type { Dict, Locale } from "@/i18n";

export default function Footer({
  lang,
  d,
  nav,
}: {
  lang: Locale;
  d: Dict["footer"];
  nav: Dict["nav"];
}) {
  const p = (path: string) => `/${lang}${path}`;

  return (
    <footer className="footer">
      <div className="shell">
        <div
          style={{
            display: "grid",
            gap: "2.5rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
          }}
        >
          <div>
            <span className="brand" style={{ marginBottom: "0.9rem" }}>
              <Sun size={20} strokeWidth={1.8} />
              Helios
            </span>
            <p
              style={{
                fontSize: "0.88rem",
                color: "var(--text-dim)",
                maxWidth: "30ch",
                lineHeight: 1.65,
                marginTop: "0.6rem",
              }}
            >
              {d.tagline}
            </p>
          </div>

          <nav style={{ display: "grid", gap: "0.6rem", alignContent: "start" }}>
            <strong style={{ fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-faint)" }}>
              {d.servizi}
            </strong>
            <Link href={p("/come-funziona")}>{nav.comeFunziona}</Link>
            <Link href={p("/impianti")}>{nav.impianti}</Link>
            <Link href={p("#calcolatore")}>{nav.calcola}</Link>
            <Link href={p("/preventivo")}>{nav.cta}</Link>
          </nav>

          <nav style={{ display: "grid", gap: "0.6rem", alignContent: "start" }}>
            <strong style={{ fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-faint)" }}>
              {d.informazioni}
            </strong>
            <Link href={p("#faq")}>{nav.domande}</Link>
            <Link href={p("#incentivi")}>{d.detrazione}</Link>
          </nav>

          <div style={{ display: "grid", gap: "0.6rem", alignContent: "start" }}>
            <strong style={{ fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-faint)" }}>
              {d.contatti}
            </strong>
            <a href="tel:+390000000000">+39 000 000 0000</a>
            <a href="mailto:info@helios.it">info@helios.it</a>
          </div>
        </div>

        <div
          style={{
            marginTop: "3rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid var(--line)",
            display: "flex",
            justifyContent: "space-between",
            gap: "1rem",
            flexWrap: "wrap",
            fontSize: "0.8rem",
            color: "var(--text-faint)",
          }}
        >
          <span>© {new Date().getFullYear()} Helios</span>
          <span>{d.disclaimer}</span>
          <span>
            {lang === "it" ? "Ideato da" : "Designed by"}{" "}
            <a
              href="https://looz.design"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--text-dim)" }}
            >
              Looz.design
            </a>{" "}
            2026
          </span>
        </div>
      </div>
    </footer>
  );
}
