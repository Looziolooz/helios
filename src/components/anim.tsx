"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------
   Reveal — comparsa su scroll.
   Il pattern base: opacity + translateY + blur, easing expo-out.
   ------------------------------------------------------------------ */

export function Reveal({
  children,
  delay = 0,
  y = 26,
  as: Tag = "div",
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "li" | "article";
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReduced()) {
      gsap.set(el, { opacity: 1, y: 0, filter: "none" });
      return;
    }

    const tween = gsap.fromTo(
      el,
      { opacity: 0, y, filter: "blur(7px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1.05,
        delay,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [delay, y]);

  return (
    // @ts-expect-error — tag dinamico, il ref è sempre un HTMLElement
    <Tag ref={ref} data-anim className={className}>
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------
   ScrollReveal — rivelazione parola per parola.
   Adattato dal prompt "Scroll Landing Page" della collection:
   rotazione del contenitore + opacity e blur in stagger sulle parole,
   tutto legato allo scroll con scrub.
   ------------------------------------------------------------------ */

export function ScrollReveal({
  children,
  className,
  baseOpacity = 0.12,
  baseRotation = 2.4,
  blurStrength = 5,
}: {
  children: string;
  className?: string;
  baseOpacity?: number;
  baseRotation?: number;
  blurStrength?: number;
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const words = el.querySelectorAll<HTMLElement>(".word");

    if (prefersReduced()) {
      gsap.set(el, { opacity: 1, rotate: 0 });
      gsap.set(words, { opacity: 1, filter: "none" });
      return;
    }

    const triggers: ScrollTrigger[] = [];

    const rot = gsap.fromTo(
      el,
      { rotate: baseRotation, opacity: 1 },
      {
        rotate: 0,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom 62%",
          scrub: true,
        },
      },
    );
    if (rot.scrollTrigger) triggers.push(rot.scrollTrigger);

    const fade = gsap.fromTo(
      words,
      { opacity: baseOpacity, filter: `blur(${blurStrength}px)` },
      {
        opacity: 1,
        filter: "blur(0px)",
        ease: "none",
        stagger: 0.05,
        scrollTrigger: {
          trigger: el,
          start: "top bottom-=18%",
          end: "bottom 66%",
          scrub: true,
        },
      },
    );
    if (fade.scrollTrigger) triggers.push(fade.scrollTrigger);

    return () => {
      triggers.forEach((t) => t.kill());
      rot.kill();
      fade.kill();
    };
  }, [baseOpacity, baseRotation, blurStrength]);

  return (
    <p ref={ref} className={className} style={{ transformOrigin: "0% 50%" }}>
      {children.split(" ").map((w, i) => (
        <span className="word" key={i}>
          {w}
          {i < children.split(" ").length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

/* ------------------------------------------------------------------
   CountUp — numero che sale quando entra in viewport.
   Su un sito che vende risparmio, i numeri sono il messaggio:
   meritano di essere guardati mentre si formano.
   ------------------------------------------------------------------ */

export function CountUp({
  to,
  duration = 1.7,
  prefix = "",
  suffix = "",
  className,
}: {
  to: number;
  duration?: number;
  /** Prop serializzabili, non una funzione: questo componente viene usato
   *  anche da Server Component, e le funzioni non attraversano il confine. */
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const render = (v: number) =>
      `${prefix}${Math.round(v).toLocaleString("it-IT")}${suffix}`;

    if (prefersReduced()) {
      el.textContent = render(to);
      return;
    }

    const obj = { v: 0 };
    const tween = gsap.to(obj, {
      v: to,
      duration,
      ease: "expo.out",
      onUpdate: () => {
        el.textContent = render(obj.v);
      },
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [to, duration, prefix, suffix]);

  return (
    <span ref={ref} className={className}>
      {`${prefix}0${suffix}`}
    </span>
  );
}

/* ------------------------------------------------------------------
   useMorphTimeline — timeline condivisa per il morph giorno/notte.
   Un solo numero animato; chi lo consuma decide cosa farne.
   ------------------------------------------------------------------ */

export function morphTo(
  target: { current: number },
  value: number,
  onDone?: () => void,
) {
  return gsap.to(target, {
    current: value,
    duration: prefersReduced() ? 0.01 : 1.6,
    ease: "power2.inOut",
    onComplete: onDone,
  });
}

export { gsap, ScrollTrigger };
