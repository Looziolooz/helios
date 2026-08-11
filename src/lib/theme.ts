/**
 * Tema chiaro/scuro — sorgente unica di verità.
 *
 * Prima viveva dentro l'Hero (`document.body.classList.toggle`), quindi
 * esisteva solo in home: su /impianti, /come-funziona e /preventivo il tema
 * non veniva mai applicato e la scelta dell'utente spariva al reload.
 *
 * Ora la classe sta su <html>, viene scritta da uno script inline prima del
 * primo paint (niente lampo di tema sbagliato) e persiste in localStorage.
 */

export type Theme = "light" | "dark";

export const THEME_KEY = "helios-theme";
export const THEME_EVENT = "helios:theme";

/**
 * Script inline eseguito prima del paint. Volutamente minuscolo e difensivo:
 * gira prima di React e un errore qui lascerebbe la pagina senza tema.
 *
 * Fa due cose:
 *  1. applica il tema salvato (default: scuro, coerente con l'hero notturno)
 *  2. marca data-js, così il CSS nasconde gli elementi da animare solo se
 *     il JavaScript è davvero vivo
 */
export const THEME_SCRIPT = `
try {
  var d = document.documentElement;
  var t = localStorage.getItem('${THEME_KEY}');
  if (t === 'light') d.classList.add('light-theme');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) d.dataset.js = '1';
} catch (e) {}
`.trim();

export function getTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.classList.contains("light-theme")
    ? "light"
    : "dark";
}

/**
 * Applica il tema e notifica chi è in ascolto.
 * L'evento serve perché più componenti (Nav e Hero) mostrano lo stesso stato
 * e devono restare allineati senza passare da un context.
 */
export function setTheme(theme: Theme) {
  if (typeof document === "undefined") return;

  document.documentElement.classList.toggle("light-theme", theme === "light");
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Modalità privata o storage pieno: il tema resta valido per la sessione.
  }

  window.dispatchEvent(new CustomEvent<Theme>(THEME_EVENT, { detail: theme }));
}

/** Sottoscrizione ai cambi di tema. Restituisce la funzione di cleanup. */
export function onThemeChange(fn: (theme: Theme) => void): () => void {
  const handler = (e: Event) => fn((e as CustomEvent<Theme>).detail);
  window.addEventListener(THEME_EVENT, handler);
  return () => window.removeEventListener(THEME_EVENT, handler);
}
