"use client";

import { useState } from "react";

/** La galería de capturas: una grande y sus pestañas. */
export function Screens({ items, base, title }: { items: { name: string; label: string }[]; base: string; title: string }) {
  const [cur, setCur] = useState(0);
  const it = items[cur];
  return (
    <div>
      <div role="tablist" aria-label={title} className="flex flex-wrap justify-center gap-2">
        {items.map((s, i) => (
          <button
            key={s.name}
            role="tab"
            aria-selected={i === cur}
            onClick={() => setCur(i)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              i === cur ? "bg-brand text-white shadow" : "bg-white/70 text-ink ring-1 ring-line hover:ring-brand"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <figure className="mx-auto mt-8 max-w-5xl">
        <div className="overflow-hidden rounded-2xl bg-white shadow-2xl shadow-black/15 ring-1 ring-black/10">
          <div className="flex items-center gap-1.5 border-b border-line bg-soft px-4 py-2.5" aria-hidden>
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${base}/${it.name}.jpg`} alt={it.label} width={1440} height={900} className="block w-full" />
        </div>
        <figcaption className="mt-3 text-center text-sm text-muted">{it.label}</figcaption>
      </figure>
    </div>
  );
}
