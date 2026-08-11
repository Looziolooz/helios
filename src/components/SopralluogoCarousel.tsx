"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "./anim";
import type { Dict } from "@/i18n";

/**
 * Carousel "chi viene da te" — le quattro persone del sopralluogo.
 *
 * Meccanica dal prompt "3D Collectible Hero (TOONHUB)" della collection:
 * quattro elementi che ruotano fra i ruoli center / left / right / back con
 * blur e opacità incrociati in 650ms, mentre il fondo cambia tinta con lo
 * stesso easing. Gli asset del prompt no: le card sono generate per il
 * progetto (vedi ASSETS.md).
 *
 * Nota di calibrazione (da ASSETS.md): nel prompt gli elementi erano ritagli
 * con trasparenza e usavano `scale`. Qui sono card fotografiche piene — alla
 * stessa scala riempivano lo schermo e collidevano col testo. Le misure sono
 * rifatte in altezza percentuale, senza `scale`.
 */

const CARDS = [
  "/team/01-card.webp",
  "/team/02-card.webp",
  "/team/03-card.webp",
  "/team/04-card.webp",
];

/** Tinta per persona, lavata su --bg-elev con color-mix nel CSS: così il
 *  cambio-colore del prompt resta, ma dentro il tema chiaro/scuro. */
const TINTE = ["#ffb43d", "#3ddc91", "#5aa7ff", "#ff8a1f"];

const DURATA_MS = 650;

type Ruolo = "center" | "left" | "right" | "back";

export default function SopralluogoCarousel({
  d,
  membri,
}: {
  d: Dict["sopralluogo"];
  membri: Dict["team"]["membri"];
}) {
  const [active, setActive] = useState(0);
  /* Lock come stato, non ref: durante i 650ms di transizione i click in
     più vengono ignorati senza toccare ref in render. */
  const [animando, setAnimando] = useState(false);

  const naviga = (dir: 1 | -1) => {
    if (animando) return;
    setAnimando(true);
    setActive((p) => (p + dir + CARDS.length) % CARDS.length);
    window.setTimeout(() => setAnimando(false), DURATA_MS);
  };

  const ruolo = (i: number): Ruolo =>
    i === active
      ? "center"
      : i === (active + 3) % 4
        ? "left"
        : i === (active + 1) % 4
          ? "right"
          : "back";

  /* Cliccare una card laterale la porta al centro; il retro fa un passo. */
  const CLICK: Record<Ruolo, (() => void) | undefined> = {
    center: undefined,
    left: () => naviga(-1),
    right: () => naviga(1),
    back: () => naviga(1),
  };

  const m = membri[active];

  return (
    <section
      className="section sopr"
      aria-label={d.title}
      style={{ "--tinta": TINTE[active] } as CSSProperties}
    >
      <div className="shell">
        <Reveal>
          <span className="eyebrow">{d.eyebrow}</span>
          <h2 className="h2" style={{ marginTop: "1.2rem", maxWidth: "18ch" }}>
            {d.title}
          </h2>
          <p className="lead" style={{ marginTop: "1.1rem", maxWidth: "56ch" }}>
            {d.lead}
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <div className="sopr-stage">
          <span className="sopr-ghost" aria-hidden="true">
            {d.ghost}
          </span>

          {CARDS.map((src, i) => {
            const r = ruolo(i);
            const onClick = CLICK[r];
            return (
              <button
                key={src}
                type="button"
                className="sopr-card"
                data-role={r}
                onClick={onClick}
                tabIndex={onClick ? 0 : -1}
                aria-label={membri[i].nome}
                aria-current={r === "center"}
              >
                <Image
                  src={src}
                  alt={membri[i].nome}
                  fill
                  sizes="(max-width: 640px) 45vw, 340px"
                  quality={80}
                />
              </button>
            );
          })}

          <div className="sopr-meta">
            {/* key = remount: il testo rientra in dissolvenza a ogni cambio */}
            <div className="sopr-who" key={m.nome} aria-live="polite">
              <strong>{m.nome}</strong>
              <span className="sopr-role">{m.ruolo}</span>
              <p>{d.focus[active]}</p>
            </div>

            <div className="sopr-nav">
              <button type="button" onClick={() => naviga(-1)} aria-label={d.prev}>
                <ArrowLeft size={20} strokeWidth={2} />
              </button>
              <button type="button" onClick={() => naviga(1)} aria-label={d.next}>
                <ArrowRight size={20} strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
