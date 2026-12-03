"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Lightbox, type LightboxItem } from "./Lightbox";

type Item = LightboxItem & { blur: string };

const SNAPSHOT_MAX_WIDTH = 300;

export function PhotoGrid({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(null);

  const { ordered, mainCount } = useMemo(() => {
    const main = items.filter((i) => !(i.lowRes && i.width < SNAPSHOT_MAX_WIDTH));
    const small = items.filter((i) => i.lowRes && i.width < SNAPSHOT_MAX_WIDTH);
    return { ordered: [...main, ...small], mainCount: main.length };
  }, [items]);

  if (items.length === 0) return null;
  const main = ordered.slice(0, mainCount);
  const small = ordered.slice(mainCount);

  return (
    <>
      {main.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {main.map((it, i) => (
            <li key={it.id}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${it.caption}`}
                className="group relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-line bg-panel"
              >
                {it.lowRes ? (
                  <Image
                    src={it.src}
                    alt={it.alt}
                    width={it.width}
                    height={it.height}
                    sizes={`${Math.min(it.width, 640)}px`}
                    className="h-auto max-h-full w-auto max-w-full object-contain"
                    style={{ maxWidth: `min(100%, ${Math.round(it.width * 1.2)}px)` }}
                  />
                ) : (
                  <Image
                    src={it.src}
                    alt={it.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    quality={70}
                    placeholder="blur"
                    blurDataURL={it.blur}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-void/90 to-transparent p-3 text-left text-xs text-text opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {it.caption}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {small.length > 0 && (
        <div className={main.length > 0 ? "mt-12" : ""}>
          <h3 className="display text-xl">Test-day snapshots</h3>
          <p className="mt-1 text-sm text-faint">Small originals from 2010, shown at their real size.</p>
          <ul className="mt-5 flex flex-wrap gap-4">
            {small.map((it, j) => (
              <li key={it.id}>
                <button
                  type="button"
                  onClick={() => setOpen(mainCount + j)}
                  aria-label={`Open photo: ${it.caption}`}
                  className="group block overflow-hidden rounded-lg border border-line bg-panel p-1.5 transition-colors hover:border-teal"
                >
                  <Image src={it.src} alt={it.alt} width={it.width} height={it.height} sizes={`${it.width}px`} className="block rounded-md" />
                  <span className="mt-1.5 block max-w-[9rem] px-1 pb-1 text-left text-xs text-muted group-hover:text-white">{it.caption}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {open !== null && <Lightbox items={ordered} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
