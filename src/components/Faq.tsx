"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { Dict } from "@/i18n";

export default function Faq({ d }: { d: Dict["faq"] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div style={{ maxWidth: "88ch" }}>
      {d.items.map((item, i) => (
        <div className="faq-item" data-open={open === i} key={item.q}>
          <h3>
            <button
              className="faq-q"
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
            >
              {item.q}
              <Plus className="faq-icon" size={20} strokeWidth={1.6} />
            </button>
          </h3>
          <div className="faq-a">
            <div>
              <p>{item.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
