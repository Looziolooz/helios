import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Reveal } from "@/components/anim";
import { calcola, euro, numero } from "@/lib/solar";
import { getDictionary, hasLocale, type Locale } from "@/i18n";

/* Parametri economici delle tre taglie: identici in tutte le lingue.
   L'ordine deve combaciare con d.impianti.taglie. */
const PARAMETRI = [
  { spesa: 800, accumulo: 0, evidenza: false },
  { spesa: 1_400, accumulo: 5, evidenza: true },
  { spesa: 2_600, accumulo: 10, evidenza: false },
];

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/impianti">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return {
    title: d.meta.impianti.title,
    description: d.meta.impianti.description,
  };
}

export default async function Impianti({ params }: PageProps<"/[lang]/impianti">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang as Locale);
  const t9 = d.impianti;
  const l = lang as Locale;
  const dec = (v: number) => v.toFixed(1).replace(".", l === "it" ? "," : ".");

  return (
    <>
      <section className="section" style={{ paddingTop: "calc(var(--nav-h) + 5rem)" }}>
        <div className="shell">
          <Reveal>
            <span className="eyebrow">{t9.eyebrow}</span>
            <h1 className="display" style={{ marginTop: "1.4rem", maxWidth: "15ch" }}>
              {t9.title}
            </h1>
            <p className="lead" style={{ marginTop: "1.6rem", maxWidth: "58ch" }}>
              {t9.lead}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid-3" style={{ gap: "1.3rem" }}>
            {t9.taglie.map((taglia, i) => {
              const p = PARAMETRI[i];
              const r = calcola({
                spesaAnnua: p.spesa,
                zona: "centro",
                esposizione: "ottimale",
                accumuloKwh: p.accumulo,
              });

              return (
                <Reveal key={taglia.nome} delay={i * 0.08} as="article">
                  <div
                    className="card"
                    style={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      borderColor: p.evidenza ? "var(--sun)" : undefined,
                      background: p.evidenza
                        ? "linear-gradient(160deg, var(--sun-soft), color-mix(in srgb, var(--bg-elev) 94%, transparent) 55%)"
                        : undefined,
                    }}
                  >
                    {p.evidenza && (
                      <span className="badge" style={{ alignSelf: "flex-start", marginBottom: "1rem" }}>
                        {t9.evidenza}
                      </span>
                    )}

                    <h2 className="h3">{taglia.nome}</h2>
                    <p style={{ fontSize: "0.86rem", color: "var(--text-faint)", marginTop: "0.3rem" }}>
                      {taglia.per}
                    </p>

                    <div
                      className="num"
                      style={{
                        fontSize: "2.5rem",
                        fontWeight: 300,
                        letterSpacing: "-0.045em",
                        marginTop: "1.4rem",
                        color: "var(--sun)",
                      }}
                    >
                      {dec(r.kwp)}
                      <span style={{ fontSize: "1rem", marginLeft: "0.3rem" }}>kWp</span>
                    </div>

                    <dl className="result-rows" style={{ marginTop: "1rem" }}>
                      <div className="result-row">
                        <dt>{t9.rows.produzione}</dt>
                        <dd>{numero(r.produzioneAnnua)} kWh</dd>
                      </div>
                      <div className="result-row">
                        <dt>{t9.rows.accumulo}</dt>
                        <dd>{p.accumulo === 0 ? "—" : `${p.accumulo} kWh`}</dd>
                      </div>
                      <div className="result-row">
                        <dt>{t9.rows.lordo}</dt>
                        <dd>{euro(r.costoTotale)}</dd>
                      </div>
                      <div className="result-row">
                        <dt style={{ color: "var(--leaf)" }}>{t9.rows.detrazione}</dt>
                        <dd style={{ color: "var(--leaf)" }}>− {euro(r.detrazioneTotale)}</dd>
                      </div>
                      <div className="result-row" style={{ borderTopColor: "var(--line-strong)" }}>
                        <dt style={{ color: "var(--text)", fontWeight: 500 }}>{t9.rows.netto}</dt>
                        <dd style={{ fontSize: "1.1rem" }}>{euro(r.costoNetto)}</dd>
                      </div>
                      <div className="result-row">
                        <dt>{t9.rows.risparmio}</dt>
                        <dd style={{ color: "var(--sun)" }}>{euro(r.risparmioAnnuo)}</dd>
                      </div>
                      <div className="result-row">
                        <dt>{t9.rows.rientro}</dt>
                        <dd>
                          {dec(r.rientroAnni)} {d.calc.anni}
                        </dd>
                      </div>
                    </dl>

                    <ul style={{ listStyle: "none", marginTop: "1.5rem", display: "grid", gap: "0.55rem" }}>
                      {taglia.incluso.map((v) => (
                        <li
                          key={v}
                          style={{
                            display: "flex",
                            gap: "0.55rem",
                            fontSize: "0.88rem",
                            color: "var(--text-dim)",
                            lineHeight: 1.45,
                          }}
                        >
                          <Check size={15} strokeWidth={2.2} style={{ color: "var(--leaf)", flex: "none", marginTop: "3px" }} />
                          {v}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/${l}/preventivo`}
                      className={`btn ${p.evidenza ? "btn-sun" : "btn-ghost"}`}
                      style={{ marginTop: "auto", paddingTop: "0.82rem", width: "100%" }}
                    >
                      {t9.cta}
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.2}>
            <p
              style={{
                fontSize: "0.79rem",
                color: "var(--text-faint)",
                marginTop: "2rem",
                maxWidth: "72ch",
                lineHeight: 1.65,
              }}
            >
              {t9.disclaimer}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
