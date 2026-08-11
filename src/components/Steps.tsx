"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "./anim";
import type { Dict } from "@/i18n";

/** Quattro raggi (0.6–1.4) che definiscono la forma del blob per ogni passo.
 *  Le forme sono identiche in tutte le lingue: i testi vengono dal dizionario. */
const FORME: [number, number, number, number][] = [
  [1.0, 1.0, 1.0, 1.0],
  [1.28, 0.78, 1.12, 0.86],
  [0.82, 1.32, 0.88, 1.18],
  [1.14, 1.1, 1.24, 0.76],
];

/** Costruisce un blob chiuso a 4 archi cubici da quattro raggi. */
function blobPath(r: number[], size = 100) {
  const c = size / 2;
  const base = size * 0.38;
  const k = 0.5523; // approssimazione del cerchio con bezier

  const [rt, rr, rb, rl] = r.map((v) => base * v);

  return [
    `M ${c} ${c - rt}`,
    `C ${c + rt * k} ${c - rt} ${c + rr} ${c - rr * k} ${c + rr} ${c}`,
    `C ${c + rr} ${c + rr * k} ${c + rb * k} ${c + rb} ${c} ${c + rb}`,
    `C ${c - rb * k} ${c + rb} ${c - rl} ${c + rl * k} ${c - rl} ${c}`,
    `C ${c - rl} ${c - rl * k} ${c - rt * k} ${c - rt} ${c} ${c - rt}`,
    "Z",
  ].join(" ");
}

export default function Steps({ d }: { d: Dict["steps"] }) {
  const [active, setActive] = useState(0);
  const pathRef = useRef<SVGPathElement>(null);
  const shape = useRef({ a: 1, b: 1, c: 1, d: 1 });
  const rootRef = useRef<HTMLDivElement>(null);

  const STEPS = d.items.map((item, i) => ({ ...item, forma: FORME[i] }));

  /* ScrollTrigger: ogni passo diventa attivo quando attraversa il centro. */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const items = root.querySelectorAll<HTMLElement>("[data-step]");
    const triggers = Array.from(items).map((el, i) =>
      ScrollTrigger.create({
        trigger: el,
        start: "top 65%",
        end: "bottom 45%",
        onToggle: (self) => {
          if (self.isActive) setActive(i);
        },
      }),
    );

    return () => triggers.forEach((t) => t.kill());
  }, []);

  /* Il morph vero: animo i quattro raggi e ridisegno il path a ogni frame.
     Niente plugin MorphSVG — la forma è generata, quindi sempre valida. */
  useEffect(() => {
    // FORME, non STEPS: la forma è costante di modulo, il testo no.
    const target = FORME[active];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const apply = () => {
      const { a, b, c, d } = shape.current;
      pathRef.current?.setAttribute("d", blobPath([a, b, c, d]));
    };

    if (reduced) {
      shape.current = { a: target[0], b: target[1], c: target[2], d: target[3] };
      apply();
      return;
    }

    const tween = gsap.to(shape.current, {
      a: target[0],
      b: target[1],
      c: target[2],
      d: target[3],
      duration: 1.15,
      ease: "elastic.out(1, 0.72)",
      onUpdate: apply,
    });

    // Rotazione lenta e continua: dà vita al blob senza distrarre.
    const spin = gsap.to(pathRef.current, {
      rotate: `+=${90}`,
      duration: 1.15,
      ease: "power2.inOut",
      transformOrigin: "50% 50%",
    });

    return () => {
      tween.kill();
      spin.kill();
    };
  }, [active]);

  return (
    <div className="grid-2" ref={rootRef}>
      {/* Colonna sinistra: il blob che morfa, sticky */}
      <div
        style={{
          position: "sticky",
          top: "calc(var(--nav-h) + 3rem)",
          alignSelf: "start",
        }}
      >
        <svg viewBox="0 0 100 100" style={{ width: "min(300px, 62vw)", overflow: "visible" }}>
          <defs>
            <linearGradient id="blobGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--sun)" />
              <stop offset="100%" stopColor="var(--leaf)" />
            </linearGradient>
          </defs>
          <path
            ref={pathRef}
            d={blobPath([1, 1, 1, 1])}
            fill="url(#blobGrad)"
            opacity="0.16"
          />
          <path
            d={blobPath([1, 1, 1, 1])}
            ref={(el) => {
              // Contorno statico di riferimento: resta fermo mentre l'altro morfa,
              // così il movimento si legge.
              if (el) el.setAttribute("d", blobPath([1, 1, 1, 1]));
            }}
            fill="none"
            stroke="var(--line-strong)"
            strokeWidth="0.4"
          />
          <text
            x="50"
            y="50"
            textAnchor="middle"
            dominantBaseline="central"
            fill="var(--sun)"
            style={{
              fontSize: "22px",
              fontWeight: 300,
              letterSpacing: "-0.05em",
            }}
          >
            0{active + 1}
          </text>
        </svg>

        <p className="lead" style={{ marginTop: "1.6rem", maxWidth: "30ch" }}>
          {d.aside}{" "}
          <strong style={{ color: "var(--text)", fontWeight: 500 }}>
            {d.asideStrong}
          </strong>
          {d.asideEnd}
        </p>
      </div>

      {/* Colonna destra: i passi */}
      <div>
        {STEPS.map((s, i) => (
          <article className="step" data-step data-active={active === i} key={s.titolo}>
            <span className="step-n num">0{i + 1}</span>
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: "1rem",
                  flexWrap: "wrap",
                }}
              >
                <h3 className="h3">{s.titolo}</h3>
                <span
                  style={{
                    fontSize: "0.74rem",
                    color: "var(--text-faint)",
                    letterSpacing: "0.09em",
                    textTransform: "uppercase",
                  }}
                >
                  {s.durata}
                </span>
              </div>
              <p
                className="lead"
                style={{ marginTop: "0.7rem", fontSize: "1rem", maxWidth: "58ch" }}
              >
                {s.testo}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
