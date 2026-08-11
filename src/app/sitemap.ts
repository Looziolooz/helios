import type { MetadataRoute } from "next";
import { LOCALES } from "@/i18n";

const BASE = "https://helios.it";

/** Le route pubbliche del sito; il prefisso lingua viene aggiunto sotto. */
const ROUTES = ["", "/come-funziona", "/impianti", "/preventivo"];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.flatMap((route) =>
    LOCALES.map((lang) => ({
      url: `${BASE}/${lang}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          LOCALES.map((l) => [l, `${BASE}/${l}${route}`]),
        ),
      },
    })),
  );
}
