"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Dict, Locale } from "@/i18n";

/**
 * Sezione team — ritratti full-bleed con selettore ad avatar.
 *
 * Struttura, gerarchia e meccanica di transizione derivano dal prompt
 * "Kollektiva" della MotionSites Collection. Le immagini no: quelle del
 * prompt puntavano a un bucket cloudfront di terzi — lo stesso già segnalato
 * per l'hero. Queste sono generate per il progetto.
 *
 * ⚠️ I ritratti sono PLACEHOLDER di persone che non esistono.
 *    Vanno sostituiti con le foto reali del team prima del lancio:
 *    presentare volti generati come dipendenti reali è una dichiarazione
 *    falsa verso il cliente finale. Vedi ASSETS.md.
 */

/** Testi dal dizionario; le immagini restano nel componente perché sono
 *  identiche in tutte le lingue. L'ordine deve combaciare con d.membri. */
const FOTO = [
  { img: "/team/01.webp", avatar: "/team/01-av.webp" },
  { img: "/team/02.webp", avatar: "/team/02-av.webp" },
  { img: "/team/03.webp", avatar: "/team/03-av.webp" },
  { img: "/team/04.webp", avatar: "/team/04-av.webp" },
];

const AUTOPLAY_MS = 4000;

export default function Team({ lang, d }: { lang: Locale; d: Dict["team"] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const rootRef = useRef<HTMLElement>(null);

  const TEAM = d.membri.map((membro, i) => ({ ...membro, ...FOTO[i] }));
  const m = TEAM[active];

  /*
    Autoplay: cambia volto ogni 4s.

    Tre condizioni lo fermano, e servono tutte:
      · l'utente ha scelto una persona a mano → non gliela cambiamo sotto
      · il puntatore o il focus sono dentro la sezione → sta guardando
      · la sezione è fuori dallo schermo → nessun motivo di girare a vuoto
    E rispetta prefers-reduced-motion: lì non parte proprio.
  */
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = rootRef.current;
    if (!el) return;

    let timer: number | undefined;

    const start = () => {
      window.clearInterval(timer);
      timer = window.setInterval(
        // FOTO.length, non TEAM.length: TEAM si ricrea a ogni render e
        // finirebbe nelle dipendenze dell'effect; le foto sono costanti.
        () => setActive((p) => (p + 1) % FOTO.length),
        AUTOPLAY_MS,
      );
    };
    const stop = () => window.clearInterval(timer);

    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0.35 },
    );
    io.observe(el);

    return () => {
      stop();
      io.disconnect();
    };
  }, [paused]);

  const scegli = (i: number) => {
    setActive(i);
    setPaused(true); // scelta manuale: l'autoplay non riparte
  };

  return (
    <section
      className="team"
      aria-label={d.title}
      ref={rootRef}
      onMouseEnter={() => setPaused(true)}
      onFocusCapture={() => setPaused(true)}
    >
      {/* Sfondi impilati: solo l'attivo è opaco, gli altri sfumano via. */}
      {TEAM.map((t, i) => (
        <div key={t.nome} className="team-bg" data-on={i === active}>
          <Image
            src={t.img}
            alt=""
            fill
            sizes="100vw"
            quality={75}
            className="team-bg-img"
            priority={i === 0}
          />
        </div>
      ))}

      <div className="team-scrim" />

      <div className="team-content">
        <div className="team-top">
          <h2 className="h2 team-title">{d.title}</h2>

          {/* key = remount: la bio rientra in dissolvenza a ogni cambio */}
          <p key={m.nome} className="team-bio">
            {m.bio}
          </p>
        </div>

        <div className="team-bottom">
          <div className="team-avatars">
            {TEAM.map((t, i) => (
              <button
                key={t.nome}
                type="button"
                className="team-avatar"
                aria-label={t.nome}
                aria-pressed={i === active}
                onClick={() => scegli(i)}
              >
                <span className="team-dot" data-on={i === active} aria-hidden="true" />
                <span className="team-avatar-img">
                  <Image
                    src={t.avatar}
                    alt={t.nome}
                    width={112}
                    height={112}
                    quality={80}
                  />
                </span>
              </button>
            ))}
          </div>

          <div className="team-meta">
            <span key={m.nome} className="team-meta-name">
              {m.nome}
            </span>
            <span key={m.ruolo} className="team-meta-role">
              {m.ruolo}
            </span>
            <span className="team-meta-since">{d.since}</span>
            <Link href={`/${lang}/preventivo`} className="team-meta-link">{d.link}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
