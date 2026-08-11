"use client";

import { Moon, Sun } from "lucide-react";
import { setTheme } from "@/lib/theme";
import { useHydrated, useTheme } from "@/lib/use-theme";

/**
 * Interruttore giorno/notte disponibile su **ogni** pagina.
 *
 * Prima il tema si poteva cambiare solo dall'hero della home, quindi sulle
 * pagine interne restava sempre scuro e la scelta si perdeva al reload.
 */
export default function ThemeToggle({
  labels,
}: {
  labels: { light: string; dark: string; aria: string };
}) {
  const theme = useTheme();
  const ready = useHydrated();

  const next = theme === "light" ? "dark" : "light";

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(next)}
      aria-label={labels.aria}
      title={next === "light" ? labels.light : labels.dark}
      // Prima dell'idratazione l'icona sarebbe quella sbagliata per chi ha
      // scelto il tema chiaro: la teniamo invisibile per un frame.
      data-ready={ready}
    >
      {theme === "light" ? (
        <Moon size={17} strokeWidth={1.9} />
      ) : (
        <Sun size={17} strokeWidth={1.9} />
      )}
    </button>
  );
}
