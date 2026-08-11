"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import type { Dict, Locale } from "@/i18n";

/** Il cookie fa ricordare la scelta di lingua al proxy. Fuori dal
 *  componente: è un effetto sul browser, non sullo stato React. */
function rememberLang(l: Locale) {
  document.cookie = `helios-lang=${l};path=/;max-age=31536000;samesite=lax`;
}

export default function Nav({ lang, d }: { lang: Locale; d: Dict["nav"] }) {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const pathname = usePathname();

  const LINKS = [
    { href: `/${lang}/come-funziona`, label: d.comeFunziona },
    { href: `/${lang}/impianti`, label: d.impianti },
    { href: `/${lang}#calcolatore`, label: d.calcola },
    { href: `/${lang}#faq`, label: d.domande },
  ];

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Il menu mobile blocca lo scroll sotto: senza, la pagina scorre dietro.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /** Stesso path nell'altra lingua. */
  const pathIn = (l: Locale) => {
    const rest = pathname.replace(/^\/(it|en)(?=\/|$)/, "");
    return `/${l}${rest}`;
  };

  return (
    <header className="nav" data-stuck={stuck}>
      <div className="nav-inner">
        <Link href={`/${lang}`} className="brand" onClick={() => setOpen(false)}>
          <Sun size={22} strokeWidth={1.8} />
          Helios
        </Link>

        <nav className="nav-links" data-open={open}>
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          {/* CTA del drawer: visibile solo su mobile, dove .nav-cta è nascosto */}
          <Link
            href={`/${lang}/preventivo`}
            className="btn btn-sun drawer-cta"
            onClick={() => setOpen(false)}
          >
            {d.cta}
          </Link>
        </nav>

        <div className="nav-tools">
          <nav className="lang-switch" aria-label="Language">
            {(["it", "en"] as const).map((l) => (
              <Link
                key={l}
                href={pathIn(l)}
                aria-current={l === lang}
                onClick={() => {
                  rememberLang(l);
                  setOpen(false);
                }}
              >
                {l}
              </Link>
            ))}
          </nav>

          <ThemeToggle
            labels={{ light: d.themeLight, dark: d.themeDark, aria: d.themeAria }}
          />
          <Link href={`/${lang}/preventivo`} className="btn btn-sun nav-cta">
            {d.cta}
          </Link>
        </div>

        <button
          className="burger"
          data-open={open}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? d.closeMenu : d.openMenu}
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
