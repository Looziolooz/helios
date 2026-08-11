"use client";

import { useEffect, useRef } from "react";

/**
 * Strato di effetti sopra le foto dell'hero.
 *
 * Non disegna la scena (quella è fotografica): aggiunge solo la luce che
 * una foto ferma non ha — pulviscolo che galleggia nell'aria di giorno,
 * lucciole e scintillio di notte, più un raggio volumetrico che segue
 * la direzione della luce.
 *
 * Tutto guidato dallo stesso `progress` che incrocia le due foto:
 * 0 = giorno, 1 = notte.
 */

interface Mote {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
}

export default function HeroFx({
  progress,
}: {
  progress: React.RefObject<number>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let motes: Mote[] = [];
    let raf = 0;
    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Densità proporzionale all'area, con un tetto per non affogare i portatili.
      const count = Math.min(90, Math.round((w * h) / 26000));
      motes = Array.from({ length: count }, (_, i) => ({
        // Sequenza deterministica: stessa disposizione a ogni resize.
        x: ((i * 0.7548776662) % 1) * w,
        y: ((i * 0.5698402909) % 1) * h,
        r: 0.7 + ((i * 0.2236067977) % 1) * 1.9,
        speed: 5 + ((i * 0.3141592653) % 1) * 14,
        drift: 8 + ((i * 0.1618033988) % 1) * 26,
        phase: ((i * 0.4142135623) % 1) * Math.PI * 2,
      }));
    };

    const draw = (now: number) => {
      const t = Math.min(1, Math.max(0, progress.current ?? 1));
      const time = (now - start) / 1000;

      ctx.clearRect(0, 0, w, h);

      /* --- Raggio volumetrico dalla sorgente di luce --- */
      // Di giorno arriva da destra come il sole nella foto; di notte si
      // attenua e si sposta con la luna, in alto a sinistra.
      const lx = w * (0.62 - 0.36 * t);
      const ly = h * (0.42 - 0.24 * t);
      // Molto contenuto: la foto ha già la sua luce, questo la accompagna
      // e basta. Alzarlo impasta la scena in una macchia marrone.
      const rayAlpha = 0.07 * (1 - t) + 0.03 * t;

      // La tinta segue `t` in modo continuo: con una soglia secca il raggio
      // restava caldo anche a notte piena.
      const warm = [255, 196, 110];
      const cool = [176, 202, 234];
      const tint = warm.map((c, i) => Math.round(c + (cool[i] - c) * t));
      const rgb = `${tint[0]}, ${tint[1]}, ${tint[2]}`;

      const beam = ctx.createRadialGradient(lx, ly, 0, lx, ly, Math.max(w, h) * 0.7);
      beam.addColorStop(0, `rgba(${rgb}, ${rayAlpha})`);
      beam.addColorStop(0.45, `rgba(${rgb}, ${rayAlpha * 0.22})`);
      beam.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = beam;
      ctx.fillRect(0, 0, w, h);

      /* --- Pulviscolo / lucciole --- */
      for (const m of motes) {
        const drift = reduced ? 0 : Math.sin(time * 0.35 + m.phase) * m.drift;
        const y = reduced
          ? m.y
          : (m.y - time * m.speed) % (h + 60);
        const py = y < -30 ? y + h + 60 : y;
        const px = m.x + drift;

        // Di giorno pulviscolo caldo e opaco; di notte scintille fredde
        // che pulsano.
        const twinkle = reduced
          ? 1
          : 0.55 + 0.45 * Math.sin(time * 1.6 + m.phase * 2.3);
        const alpha = (1 - t) * 0.32 + t * 0.5 * twinkle;

        const g = ctx.createRadialGradient(px, py, 0, px, py, m.r * 4);
        g.addColorStop(
          0,
          t < 0.5
            ? `rgba(255, 214, 150, ${alpha})`
            : `rgba(206, 226, 250, ${alpha})`,
        );
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, m.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }

      /* --- Vignettatura: tiene lo sguardo al centro --- */
      const vig = ctx.createRadialGradient(
        w * 0.5,
        h * 0.45,
        Math.min(w, h) * 0.32,
        w * 0.5,
        h * 0.5,
        Math.max(w, h) * 0.78,
      );
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, `rgba(0,0,0,${0.16 + 0.1 * t})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [progress]);

  return <canvas ref={canvasRef} className="hero-fx" aria-hidden="true" />;
}
