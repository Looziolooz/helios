import { it, type Dict } from "./it";
import { en } from "./en";

export const LOCALES = ["it", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "it";

const dictionaries: Record<Locale, Dict> = { it, en };

export const hasLocale = (l: string): l is Locale =>
  (LOCALES as readonly string[]).includes(l);

export const getDictionary = (locale: Locale): Dict => dictionaries[locale];

export type { Dict };
