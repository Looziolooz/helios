import { ImageResponse } from "next/og";
import { getDictionary, hasLocale, LOCALES, DEFAULT_LOCALE } from "@/i18n";

/**
 * OG image generata a runtime — nessun asset raster, solo palette e
 * dizionario. La scena è la stessa idea dell'hero: notte con il sole
 * che sorge in basso a sinistra.
 */

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Helios";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function OgImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const d = getDictionary(hasLocale(lang) ? lang : DEFAULT_LOCALE);

  const claim = `${d.hero.titleLine1} ${d.hero.titleDay} ${d.hero.titleAnd} ${d.hero.titleNight}.`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#04090c",
          backgroundImage:
            "radial-gradient(circle at 16% 92%, rgba(255,138,31,0.65), rgba(255,180,61,0.14) 42%, rgba(4,9,12,0) 68%)",
          color: "#e6f0ea",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "26px",
              height: "26px",
              borderRadius: "50%",
              backgroundColor: "#ffb43d",
            }}
          />
          <div style={{ fontSize: "34px", fontWeight: 600, letterSpacing: "-1px" }}>
            Helios
          </div>
        </div>

        <div
          style={{
            fontSize: "82px",
            fontWeight: 300,
            letterSpacing: "-3px",
            lineHeight: 1.04,
            maxWidth: "900px",
          }}
        >
          {claim}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", gap: "56px" }}>
            {d.hero.stats.map((s) => (
              <div key={s.k} style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: "34px", color: "#ffb43d" }}>{s.v}</div>
                <div style={{ fontSize: "17px", color: "#8ba398" }}>{s.k}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: "22px", color: "#8ba398" }}>helios.it</div>
        </div>
      </div>
    ),
    size,
  );
}
