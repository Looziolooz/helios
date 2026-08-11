import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Steps from "@/components/Steps";
import SopralluogoCarousel from "@/components/SopralluogoCarousel";
import { Reveal, ScrollReveal } from "@/components/anim";
import { getDictionary, hasLocale, type Locale } from "@/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/come-funziona">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return {
    title: d.meta.comeFunziona.title,
    description: d.meta.comeFunziona.description,
  };
}

export default async function ComeFunziona({
  params,
}: PageProps<"/[lang]/come-funziona">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang as Locale);
  const c = d.comeFunziona;
  const l = lang as Locale;

  return (
    <>
      <section className="section" style={{ paddingTop: "calc(var(--nav-h) + 5rem)" }}>
        <div className="shell">
          <Reveal>
            <span className="eyebrow">{c.eyebrow}</span>
            <h1 className="display" style={{ marginTop: "1.4rem", maxWidth: "16ch" }}>
              {c.title}
            </h1>
            <p className="lead" style={{ marginTop: "1.6rem", maxWidth: "56ch" }}>
              {c.lead}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <Steps d={d.steps} />
        </div>
      </section>

      {/* Chi viene al sopralluogo: le stesse quattro persone della home,
          qui nel momento in cui suonano al citofono. */}
      <SopralluogoCarousel d={d.sopralluogo} membri={d.team.membri} />

      <section className="section">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">{c.docEyebrow}</span>
            <h2 className="h2" style={{ marginTop: "1.2rem", maxWidth: "22ch" }}>
              {c.docTitle}
            </h2>
            <p className="lead" style={{ marginTop: "1.1rem", maxWidth: "54ch" }}>
              {c.docLead}
            </p>
          </Reveal>

          <div className="grid-2" style={{ marginTop: "clamp(2.5rem, 5vw, 3.5rem)" }}>
            <div>
              {c.documenti.map(([titolo, testo], i) => (
                <Reveal key={titolo} delay={i * 0.06}>
                  <div className="step" style={{ gridTemplateColumns: "44px 1fr" }}>
                    <span className="step-n num" style={{ fontSize: "1.4rem" }}>
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="h3" style={{ fontSize: "1.08rem" }}>
                        {titolo}
                      </h3>
                      <p className="lead" style={{ fontSize: "0.94rem", marginTop: "0.4rem" }}>
                        {testo}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.15}>
              <div className="card">
                <h3 className="h3">{c.asideTitle}</h3>
                <p className="lead" style={{ fontSize: "0.95rem", marginTop: "0.8rem" }}>
                  {c.asideP1}
                </p>
                <p className="lead" style={{ fontSize: "0.95rem", marginTop: "0.9rem" }}>
                  {c.asideP2}
                </p>
                <Link
                  href={`/${l}#calcolatore`}
                  className="btn btn-ghost"
                  style={{ marginTop: "1.5rem" }}
                >
                  {c.asideCta}
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <ScrollReveal className="h2">{c.closing}</ScrollReveal>
          <Reveal delay={0.2}>
            <Link
              href={`/${l}/preventivo`}
              className="btn btn-sun"
              style={{ marginTop: "2.5rem" }}
            >
              {c.closingCta}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
