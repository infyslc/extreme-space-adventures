"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Lightbox, type LightboxItem } from "./Lightbox";

export type GalleryItem = LightboxItem & { blur: string; tags: string[] };

const FILTERS = [
  { id: "all", label: "Everything" },
  { id: "altitude", label: "From altitude" },
  { id: "ground", label: "Launch days" },
  { id: "crew", label: "The crew" },
] as const;

export function GalleryClient({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [open, setOpen] = useState<number | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? items : items.filter((i) => i.tags.includes(filter))),
    [items, filter],
  );

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const count = f.id === "all" ? items.length : items.filter((i) => i.tags.includes(f.id)).length;
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.id)}
                className={`rounded-full border px-4 py-2 font-display text-sm transition-colors ${
                  active
                    ? "border-teal bg-teal text-[#031412]"
                    : "border-line bg-panel text-muted hover:border-teal hover:text-white"
                }`}
              >
                {f.label}
                <span className={`ml-2 font-mono text-xs ${active ? "text-[#031412]/80" : "text-faint"}`}>{count}</span>
              </button>
            );
          })}
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-faint" role="status" aria-live="polite">
          {visible.length} {visible.length === 1 ? "photo" : "photos"}
        </p>
      </div>

      {visible.length === 0 ? (
        <div className="panel px-6 py-16 text-center">
          <p className="display text-2xl">Nothing in this view yet.</p>
          <p className="lead mx-auto mt-3">We have not filed any photos under this one. Try another filter.</p>
          <button type="button" className="btn btn-ghost mt-6" onClick={() => setFilter("all")}>
            Show everything
          </button>
        </div>
      ) : (
        <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {visible.map((it, i) => (
            <li key={it.id} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${it.caption}`}
                className="group relative block w-full overflow-hidden rounded-xl border border-line bg-panel"
                style={{ aspectRatio: `${it.width} / ${it.height}` }}
              >
                <Image
                  src={it.src}
                  alt={it.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  quality={72}
                  placeholder="blur"
                  blurDataURL={it.blur}
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-void/90 via-void/50 to-transparent p-4 pt-10 text-left text-sm text-text opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {it.caption}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {open !== null && visible[open] && (
        <Lightbox items={visible} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
      )}
    </div>
  );
}
