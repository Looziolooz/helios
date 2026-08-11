"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Moon, Sun, ArrowDown } from "lucide-react";
import HeroFx from "./HeroFx";
import { gsap, ScrollTrigger } from "./anim";
import { setTheme } from "@/lib/theme";
import { useTheme } from "@/lib/use-theme";
import type { Dict, Locale } from "@/i18n";
import giorno from "../../public/hero/giorno.webp";
import notte from "../../public/hero/notte.webp";

/**
 * Hero.
 *
 * Struttura e concetto giorno/notte vengono dal prompt "Solar Energy Hero"
 * della collection. Le immagini no: quelle del prompt puntavano a un bucket
 * di terzi e pesavano 7,8 MB. Queste sono generate per il progetto e la
 * notturna è derivata dalla stessa foto del giorno — così il toggle mostra
 * davvero lo stesso posto in due momenti, non due scene diverse.
 *
 * Strati, dal fondo:
 *   1. foto giorno            (next/image)
 *   2. foto notte             (opacity animata da GSAP)
 *   3. effetti canvas         (pulviscolo, raggio volumetrico, vignetta)
 *   4. scrim per leggibilità  (CSS)
 *   5. contenuto
 */
export default function Hero({ lang, d }: { lang: Locale; d: Dict["hero"] }) {
  /* Il tema è globale (vedi lib/theme): l'hero lo pilota e ne rispecchia i
     cambi fatti altrove, ad esempio dall'interruttore nella nav. */
  const night = useTheme() === "dark";
  const progress = useRef(1); // 1 = notte
  const rootRef = useRef<HTMLDivElement>(null);
  const nightLayerRef = useRef<HTMLDivElement>(null);
  const platesRef = useRef<HTMLDivElement>(null);

  /* Entrata + Ken Burns + parallasse allo scroll. */
  useEffect(() => {
    const root = rootRef.current;
    const plates = platesRef.current;
    if (!root || !plates) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lines = root.querySelectorAll(".hero-title .line > span");
    const rest = root.querySelectorAll("[data-hero-fade]");

    if (reduced) {
      gsap.set([...lines, ...rest], { opacity: 1, y: 0, yPercent: 0 });
      return;
    }

    gsap.set(rest, { opacity: 0, y: 22 });

    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.fromTo(
      plates,
      { scale: 1.12, filter: "blur(14px)" },
      { scale: 1, filter: "blur(0px)", duration: 2.1, ease: "power3.out" },
      0,
    )
      .fromTo(
        lines,
        { yPercent: 118 },
        { yPercent: 0, duration: 1.35, stagger: 0.1 },
        0.35,
      )
      .to(rest, { opacity: 1, y: 0, duration: 1.1, stagger: 0.1 }, 0.8);

    // Ken Burns lentissimo, in loop: la foto non resta mai del tutto ferma.
    const kb = gsap.to(plates, {
      scale: 1.07,
      duration: 26,
      ease: "none",
      repeat: -1,
      yoyo: true,
      delay: 2.2,
    });

    // Parallasse: lo sfondo scorre più lento del contenuto.
    const par = gsap.to(plates, {
      yPercent: 14,
      ease: "none",
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => {
      tl.kill();
      kb.kill();
      par.scrollTrigger?.kill();
      par.kill();
    };
  }, []);

  /* La scena segue `night`, da qualunque parte arrivi il cambio: dal toggle
     dell'hero o dall'interruttore nella nav. Tenerlo qui invece che nel
     click handler è ciò che rende impossibile la desincronizzazione. */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 0.01 : 1.7;
    const to = night ? 1 : 0;

    // Un solo valore guida tutto: dissolvenza fra le foto ed effetti canvas.
    const a = gsap.to(progress, { current: to, duration, ease: "power2.inOut" });
    const b = gsap.to(nightLayerRef.current, {
      opacity: to,
      duration,
      ease: "power2.inOut",
    });

    return () => {
      a.kill();
      b.kill();
    };
  }, [night]);

  const toggle = (toNight: boolean) => {
    if (toNight === night) return;
    // Nessuno stato locale: `night` arriva dallo store del tema, così
    // hero e nav non possono raccontare cose diverse.
    setTheme(toNight ? "dark" : "light");
  };

  return (
    <section className="hero" ref={rootRef}>
      <div className="hero-plates" ref={platesRef}>
        <Image
          src={giorno}
          alt=""
          fill
          priority
          quality={82}
          sizes="100vw"
          placeholder="blur"
          className="hero-img"
        />
        <div className="hero-night" ref={nightLayerRef}>
          <Image
            src={notte}
            alt=""
            fill
            quality={82}
            sizes="100vw"
            className="hero-img"
          />
        </div>
      </div>

      <HeroFx progress={progress} />

      <div className="hero-inner">
        <div>
          <span className="eyebrow" data-hero-fade>
            {d.eyebrow}
          </span>

          <h1 className="display hero-title" style={{ marginTop: "1.4rem" }}>
            <span className="line">
              <span>{d.titleLine1}</span>
            </span>
            <span className="line">
              <span>
                <span className="title-accent">{d.titleDay}</span> {d.titleAnd}{" "}
                <span className="title-accent">{d.titleNight}</span>.
              </span>
            </span>
          </h1>

          <p
            className="lead"
            data-hero-fade
            style={{ maxWidth: "46ch", marginTop: "1.6rem" }}
          >
            {d.lead}
          </p>
        </div>

        <div className="hero-meta">
          <div className="hero-stats" data-hero-fade>
            {d.stats.map((s) => (
              <div className="hero-stat" key={s.k}>
                <span className="v num">{s.v}</span>
                <span className="k">{s.k}</span>
              </div>
            ))}
          </div>

          <div
            data-hero-fade
            style={{
              display: "flex",
              gap: "0.8rem",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <div className="daynight" data-night={night} role="group" aria-label={d.dayNightAria}>
              <span className="daynight-pill" aria-hidden="true" />
              <button
                data-on={!night}
                onClick={() => toggle(false)}
                aria-pressed={!night}
              >
                <Sun size={16} strokeWidth={2} />
                {d.day}
              </button>
              <button
                data-on={night}
                onClick={() => toggle(true)}
                aria-pressed={night}
              >
                <Moon size={16} strokeWidth={2} />
                {d.night}
              </button>
            </div>

            <Link href={`/${lang}#calcolatore`} className="btn btn-ghost">
              {d.calcola}
              <ArrowDown size={16} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export { ScrollTrigger };
