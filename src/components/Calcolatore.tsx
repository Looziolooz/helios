"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Leaf, TrendingUp } from "lucide-react";
import gsap from "gsap";
import {
  calcola,
  euro,
  numero,
  type Esposizione,
  type Zona,
} from "@/lib/solar";
import type { Dict, Locale } from "@/i18n";

const ACCUMULI = [0, 5, 10];

/** Numero che si anima quando il valore cambia. */
function Animated({
  value,
  format,
  className,
}: {
  value: number;
  format: (v: number) => string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = format(value);
      prev.current = value;
      return;
    }

    const obj = { v: prev.current };
    const tween = gsap.to(obj, {
      v: value,
      duration: 0.7,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = format(obj.v);
      },
    });
    prev.current = value;
    return () => {
      tween.kill();
    };
  }, [value, format]);

  return (
    <span ref={ref} className={className}>
      {format(value)}
    </span>
  );
}

export default function Calcolatore({
  lang,
  d,
}: {
  lang: Locale;
  d: Dict["calc"];
}) {
  const [spesa, setSpesa] = useState(1_400);
  const [zona, setZona] = useState<Zona>("centro");
  const [esposizione, setEsposizione] = useState<Esposizione>("ottimale");
  const [accumulo, setAccumulo] = useState(5);

  const ZONE: { id: Zona; label: string }[] = [
    { id: "nord", label: d.zone.nord },
    { id: "centro", label: d.zone.centro },
    { id: "sud", label: d.zone.sud },
  ];

  const ESPOSIZIONI: { id: Esposizione; label: string }[] = [
    { id: "ottimale", label: d.esposizioni.ottimale },
    { id: "buona", label: d.esposizioni.buona },
    { id: "parziale", label: d.esposizioni.parziale },
  ];

  const r = useMemo(
    () => calcola({ spesaAnnua: spesa, zona, esposizione, accumuloKwh: accumulo }),
    [spesa, zona, esposizione, accumulo],
  );

  return (
    <div className="calc">
      {/* ---------- Input ---------- */}
      <div className="card">
        <div className="field">
          <div className="field-head">
            <label className="field-label" htmlFor="spesa">
              {d.spesaLabel}
            </label>
            <span className="field-value num">{euro(spesa)}</span>
          </div>
          <input
            id="spesa"
            type="range"
            min={500}
            max={5_000}
            step={50}
            value={spesa}
            onChange={(e) => setSpesa(Number(e.target.value))}
          />
          <p style={{ fontSize: "0.79rem", color: "var(--text-faint)" }}>
            {d.spesaHint}
          </p>
        </div>

        <div className="field">
          <span className="field-label">{d.zonaLabel}</span>
          <div className="seg">
            {ZONE.map((z) => (
              <button
                key={z.id}
                data-on={zona === z.id}
                onClick={() => setZona(z.id)}
                type="button"
              >
                {z.label}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <span className="field-label">{d.espLabel}</span>
          <div className="seg">
            {ESPOSIZIONI.map((e) => (
              <button
                key={e.id}
                data-on={esposizione === e.id}
                onClick={() => setEsposizione(e.id)}
                type="button"
              >
                {e.label}
              </button>
            ))}
          </div>
        </div>

        <div className="field" style={{ marginBottom: 0 }}>
          <span className="field-label">{d.accumuloLabel}</span>
          <div className="seg">
            {ACCUMULI.map((a) => (
              <button
                key={a}
                data-on={accumulo === a}
                onClick={() => setAccumulo(a)}
                type="button"
              >
                {a === 0 ? d.nessuna : `${a} kWh`}
              </button>
            ))}
          </div>
          <p style={{ fontSize: "0.79rem", color: "var(--text-faint)" }}>
            {d.accumuloHint}
          </p>
        </div>
      </div>

      {/* ---------- Risultato ---------- */}
      <div>
        <div className="result-hero">
          <span className="eyebrow">{d.risparmioStimato}</span>
          <div className="result-big num" style={{ marginTop: "0.8rem" }}>
            <Animated value={r.risparmioAnnuo} format={(v) => euro(v)} />
            <span
              style={{
                fontSize: "0.98rem",
                color: "var(--text-dim)",
                letterSpacing: 0,
                marginLeft: "0.6rem",
                fontWeight: 400,
              }}
            >
              {d.perAnno}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              gap: "0.5rem",
              flexWrap: "wrap",
              marginTop: "1.1rem",
            }}
          >
            <span className="badge">
              <TrendingUp size={13} strokeWidth={2.2} />
              {d.rientroIn}{" "}
              {lang === "it"
                ? r.rientroAnni.toString().replace(".", ",")
                : r.rientroAnni}{" "}
              {d.anni}
            </span>
            <span className="badge">
              <Leaf size={13} strokeWidth={2.2} />
              {numero(r.co2EvitataAnnua)} {d.co2}
            </span>
          </div>
        </div>

        <dl className="result-rows">
          <div className="result-row">
            <dt>{d.rows.impianto}</dt>
            <dd>
              <Animated
                value={r.kwp}
                format={(v) =>
                  `${v.toFixed(1).replace(".", lang === "it" ? "," : ".")} kWp`
                }
              />
            </dd>
          </div>
          <div className="result-row">
            <dt>{d.rows.produzione}</dt>
            <dd>
              <Animated value={r.produzioneAnnua} format={(v) => `${numero(v)} kWh`} />
            </dd>
          </div>
          <div className="result-row">
            <dt>{d.rows.copertura}</dt>
            <dd>
              <Animated value={r.coperturaPercentuale} format={(v) => `${Math.round(v)}%`} />
            </dd>
          </div>
          <div className="result-row">
            <dt>{d.rows.costo}</dt>
            <dd>
              <Animated value={r.costoTotale} format={(v) => euro(v)} />
            </dd>
          </div>
          <div className="result-row">
            <dt style={{ color: "var(--leaf)" }}>{d.rows.detrazione}</dt>
            <dd style={{ color: "var(--leaf)" }}>
              − <Animated value={r.detrazioneTotale} format={(v) => euro(v)} />
            </dd>
          </div>
          <div
            className="result-row"
            style={{ borderTopColor: "var(--line-strong)", paddingTop: "1rem" }}
          >
            <dt style={{ color: "var(--text)", fontWeight: 500 }}>{d.rows.netto}</dt>
            <dd style={{ fontSize: "1.15rem" }}>
              <Animated value={r.costoNetto} format={(v) => euro(v)} />
            </dd>
          </div>
          <div className="result-row">
            <dt>{d.rows.guadagno}</dt>
            <dd style={{ color: "var(--sun)" }}>
              <Animated value={r.guadagno25Anni} format={(v) => euro(v)} />
            </dd>
          </div>
        </dl>

        <div
          style={{
            display: "flex",
            gap: "0.7rem",
            flexWrap: "wrap",
            marginTop: "1.6rem",
          }}
        >
          <Link href={`/${lang}/preventivo`} className="btn btn-sun">
            {d.ctaPreventivo}
          </Link>
          <Link href={`/${lang}/come-funziona`} className="btn btn-ghost">
            {d.ctaComeFunziona}
          </Link>
        </div>

        <p
          style={{
            fontSize: "0.76rem",
            color: "var(--text-faint)",
            marginTop: "1.2rem",
            lineHeight: 1.6,
          }}
        >
          {d.disclaimer}
        </p>
      </div>
    </div>
  );
}
