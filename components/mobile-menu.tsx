"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

/** El menú de arriba en el móvil: un botón que abre la lista de enlaces y se cierra al tocar uno. */
export function MobileMenu({ nav, download, label }: { nav: [string, string][]; download: [string, string]; label: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls="menu-movil"
        onClick={() => setOpen((o) => !o)}
        className="flex size-10 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/10 hover:text-white"
      >
        {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
      </button>
      {open && (
        <nav id="menu-movil" className="absolute inset-x-0 top-full z-30 border-t border-white/10 bg-night px-5 pb-5 shadow-xl">
          <ul className="divide-y divide-white/10">
            {nav.map(([href, text]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)} className="block py-3 text-base font-medium text-white/85 hover:text-white">
                  {text}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={download[0]}
            onClick={() => setOpen(false)}
            className="mt-4 flex justify-center rounded-lg bg-amber px-4 py-2.5 text-sm font-semibold text-night transition-colors hover:bg-yellow-300"
          >
            {download[1]}
          </a>
        </nav>
      )}
    </div>
  );
}
