import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FormPreventivo from "@/components/FormPreventivo";
import { Reveal } from "@/components/anim";
import { getDictionary, hasLocale, type Locale } from "@/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/preventivo">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return {
    title: d.meta.preventivo.title,
    description: d.meta.preventivo.description,
  };
}

export default async function Preventivo({
  params,
}: PageProps<"/[lang]/preventivo">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang as Locale);
  const p = d.preventivo;

  return (
    <section className="section" style={{ paddingTop: "calc(var(--nav-h) + 5rem)" }}>
      <div className="shell grid-2">
        <Reveal>
          <span className="eyebrow">{p.eyebrow}</span>
          <h1 className="display" style={{ marginTop: "1.4rem", maxWidth: "13ch" }}>
            {p.title}
          </h1>
          <p className="lead" style={{ marginTop: "1.6rem", maxWidth: "46ch" }}>
            {p.lead}
          </p>

          <ul style={{ listStyle: "none", marginTop: "2.5rem", display: "grid", gap: "0.9rem" }}>
            {p.promesse.map((riga) => (
              <li
                key={riga}
                style={{
                  display: "flex",
                  gap: "0.7rem",
                  alignItems: "baseline",
                  color: "var(--text-dim)",
                  fontSize: "0.94rem",
                }}
              >
                <span style={{ color: "var(--sun)" }}>—</span>
                {riga}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.12}>
          <FormPreventivo d={p.form} />
        </Reveal>
      </div>
    </section>
  );
}
