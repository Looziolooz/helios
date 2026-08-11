"use client";

import { useRef, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import gsap from "gsap";
import type { Dict } from "@/i18n";

type Stato = "idle" | "invio" | "ok";

export default function FormPreventivo({
  d,
}: {
  d: Dict["preventivo"]["form"];
}) {
  const [stato, setStato] = useState<Stato>("idle");
  const cardRef = useRef<HTMLDivElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (stato !== "idle") return;

    setStato("invio");

    // TODO backend: qui va l'invio reale (route handler + email/CRM).
    // Finché non c'è, non fingiamo un successo istantaneo che nasconderebbe
    // il fatto che i dati non vanno da nessuna parte.
    await new Promise((r) => setTimeout(r, 900));

    setStato("ok");

    const el = cardRef.current;
    if (el && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(
        el,
        { scale: 0.97, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.7, ease: "expo.out" },
      );
    }
  }

  if (stato === "ok") {
    return (
      <div className="card" ref={cardRef} style={{ textAlign: "center", padding: "3rem 2rem" }}>
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: "50%",
            background: "var(--leaf-soft)",
            display: "grid",
            placeItems: "center",
            margin: "0 auto 1.4rem",
            color: "var(--leaf)",
          }}
        >
          <Check size={26} strokeWidth={2.2} />
        </div>
        <h2 className="h3">{d.okTitle}</h2>
        <p className="lead" style={{ fontSize: "0.95rem", marginTop: "0.8rem" }}>
          {d.okText}
        </p>
      </div>
    );
  }

  return (
    <form className="card" onSubmit={onSubmit}>
      <div style={{ display: "grid", gap: "1.1rem" }}>
        <div style={{ display: "grid", gap: "1.1rem", gridTemplateColumns: "1fr 1fr" }}>
          <div>
            <label className="lbl" htmlFor="nome">
              {d.nome} *
            </label>
            <input className="input" id="nome" name="nome" required autoComplete="name" />
          </div>
          <div>
            <label className="lbl" htmlFor="tel">
              {d.tel} *
            </label>
            <input
              className="input"
              id="tel"
              name="tel"
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
            />
          </div>
        </div>

        <div>
          <label className="lbl" htmlFor="email">
            {d.email} *
          </label>
          <input
            className="input"
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
          />
        </div>

        <div style={{ display: "grid", gap: "1.1rem", gridTemplateColumns: "1.3fr 1fr" }}>
          <div>
            <label className="lbl" htmlFor="citta">
              {d.citta} *
            </label>
            <input className="input" id="citta" name="citta" required />
          </div>
          <div>
            <label className="lbl" htmlFor="spesa">
              {d.spesa}
            </label>
            <input
              className="input"
              id="spesa"
              name="spesa"
              type="number"
              min={0}
              step={50}
              placeholder="€"
              inputMode="numeric"
            />
          </div>
        </div>

        <div style={{ display: "grid", gap: "1.1rem", gridTemplateColumns: "1fr 1fr" }}>
          <div>
            <label className="lbl" htmlFor="tipo">
              {d.tipo}
            </label>
            <select className="select" id="tipo" name="tipo" defaultValue="villetta">
              <option value="villetta">{d.tipi.villetta}</option>
              <option value="appartamento">{d.tipi.appartamento}</option>
              <option value="capannone">{d.tipi.capannone}</option>
              <option value="altro">{d.tipi.altro}</option>
            </select>
          </div>
          <div>
            <label className="lbl" htmlFor="proprieta">
              {d.proprieta}
            </label>
            <select className="select" id="proprieta" name="proprieta" defaultValue="si">
              <option value="si">{d.proprietaOpts.si}</option>
              <option value="no">{d.proprietaOpts.no}</option>
              <option value="comproprieta">{d.proprietaOpts.comproprieta}</option>
            </select>
          </div>
        </div>

        <div>
          <label className="lbl" htmlFor="note">
            {d.note}
          </label>
          <textarea
            className="textarea"
            id="note"
            name="note"
            placeholder={d.notePlaceholder}
          />
        </div>

        <label
          style={{
            display: "flex",
            gap: "0.65rem",
            alignItems: "flex-start",
            fontSize: "0.83rem",
            color: "var(--text-dim)",
            lineHeight: 1.55,
          }}
        >
          <input type="checkbox" name="privacy" required style={{ marginTop: "3px" }} />
          <span>{d.privacy} *</span>
        </label>

        <button className="btn btn-sun" type="submit" disabled={stato === "invio"}>
          {stato === "invio" ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              {d.sending}
            </>
          ) : (
            d.submit
          )}
        </button>

        <p style={{ fontSize: "0.76rem", color: "var(--text-faint)" }}>
          * {d.required}
        </p>
      </div>
    </form>
  );
}
