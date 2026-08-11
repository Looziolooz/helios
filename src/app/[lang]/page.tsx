import Link from "next/link";
import { notFound } from "next/navigation";
import { BatteryCharging, FileCheck2, ShieldCheck, Wrench } from "lucide-react";
import Hero from "@/components/Hero";
import Calcolatore from "@/components/Calcolatore";
import Steps from "@/components/Steps";
import Faq from "@/components/Faq";
import Team from "@/components/Team";
import { Reveal, ScrollReveal, CountUp } from "@/components/anim";
import { getDictionary, hasLocale, type Locale } from "@/i18n";

/** Le icone delle garanzie: stessa sequenza di d.garanzie.items. */
const ICONE_GARANZIE = [ShieldCheck, FileCheck2, BatteryCharging, Wrench];

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang as Locale);
  const l = lang as Locale;

  /* JSON-LD FAQPage: le stesse domande della sezione FAQ, per i rich
     result. `<` escapato come da guida Next sul JSON-LD. */
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero lang={l} d={d.hero} />

      {/* ---------- Manifesto ---------- */}
      <section className="section">
        <div className="shell">
          <ScrollReveal className="h2" baseRotation={2.6} blurStrength={6}>
            {d.manifesto.claim}
          </ScrollReveal>

          <Reveal delay={0.1}>
            <div
              className="grid-3"
              style={{ marginTop: "clamp(3rem, 6vw, 5rem)" }}
            >
              {d.manifesto.stats.map((s) => (
                <div key={s.label}>
                  <span
                    className="display num"
                    style={{ fontSize: "clamp(2.6rem,5vw,4rem)", color: "var(--sun)" }}
                  >
                    <CountUp to={s.value} suffix={s.suffix} />
                  </span>
                  <p className="lead" style={{ fontSize: "0.95rem", marginTop: "0.5rem" }}>
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Calcolatore ---------- */}
      <section className="section" id="calcolatore">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">{d.calc.eyebrow}</span>
            <h2 className="h2" style={{ marginTop: "1.2rem", maxWidth: "20ch" }}>
              {d.calc.title}
            </h2>
            <p className="lead" style={{ marginTop: "1.1rem", maxWidth: "58ch" }}>
              {d.calc.lead}
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div style={{ marginTop: "clamp(2.5rem, 5vw, 3.5rem)" }}>
              <Calcolatore lang={l} d={d.calc} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Come funziona ---------- */}
      <section className="section" id="come-funziona">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">{d.steps.eyebrow}</span>
            <h2 className="h2" style={{ marginTop: "1.2rem", maxWidth: "22ch" }}>
              {d.steps.title}
            </h2>
          </Reveal>

          <div style={{ marginTop: "clamp(2.5rem, 5vw, 4rem)" }}>
            <Steps d={d.steps} />
          </div>
        </div>
      </section>

      {/* ---------- Garanzie ---------- */}
      <section className="section">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">{d.garanzie.eyebrow}</span>
            <h2 className="h2" style={{ marginTop: "1.2rem", maxWidth: "24ch" }}>
              {d.garanzie.title}
            </h2>
          </Reveal>

          <div className="grid-3" style={{ marginTop: "clamp(2.5rem, 5vw, 3.5rem)" }}>
            {d.garanzie.items.map((g, i) => {
              const Icon = ICONE_GARANZIE[i];
              return (
                <Reveal key={g.titolo} delay={i * 0.07} as="article">
                  <div className="card" style={{ height: "100%" }}>
                    <Icon size={22} strokeWidth={1.7} style={{ color: "var(--sun)" }} />
                    <h3 className="h3" style={{ marginTop: "1.1rem" }}>
                      {g.titolo}
                    </h3>
                    <p
                      className="lead"
                      style={{ fontSize: "0.94rem", marginTop: "0.6rem" }}
                    >
                      {g.testo}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Team ---------- */}
      <Team lang={l} d={d.team} />

      {/* ---------- Incentivi ---------- */}
      <section className="section" id="incentivi">
        <div className="shell grid-2">
          <Reveal>
            <span className="eyebrow">{d.incentivi.eyebrow}</span>
            <h2 className="h2" style={{ marginTop: "1.2rem" }}>
              {d.incentivi.title}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="lead">{d.incentivi.p1}</p>
            <p className="lead" style={{ marginTop: "1.1rem" }}>
              {d.incentivi.p2a}
              <strong style={{ color: "var(--text)", fontWeight: 500 }}>
                {d.incentivi.p2strong}
              </strong>
              {d.incentivi.p2b}
            </p>
            <Link
              href={`/${l}/preventivo`}
              className="btn btn-ghost"
              style={{ marginTop: "1.8rem" }}
            >
              {d.incentivi.cta}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section" id="faq">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">{d.faq.eyebrow}</span>
            <h2 className="h2" style={{ marginTop: "1.2rem", maxWidth: "20ch" }}>
              {d.faq.title}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div style={{ marginTop: "clamp(2rem, 4vw, 3rem)" }}>
              <Faq d={d.faq} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="section">
        <div className="shell">
          <Reveal>
            <div
              className="result-hero"
              style={{ textAlign: "center", padding: "clamp(2.5rem, 6vw, 4.5rem)" }}
            >
              <h2 className="h2" style={{ maxWidth: "18ch", margin: "0 auto" }}>
                {d.ctaFinale.title}
              </h2>
              <p
                className="lead"
                style={{ maxWidth: "52ch", margin: "1.2rem auto 0" }}
              >
                {d.ctaFinale.lead}
              </p>
              <Link
                href={`/${l}/preventivo`}
                className="btn btn-sun"
                style={{ marginTop: "2rem" }}
              >
                {d.ctaFinale.cta}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
