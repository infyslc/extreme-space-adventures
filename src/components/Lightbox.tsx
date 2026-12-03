"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";

export type LightboxItem = {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  lowRes: boolean;
  href?: string;
  hrefLabel?: string;
};

type Props = {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
};

export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<number | null>(null);
  const item = items[index];
  const total = items.length;

  const go = useCallback(
    (delta: number) => onIndex((index + delta + total) % total),
    [index, total, onIndex],
  );

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go]);

  useEffect(() => {
    if (total < 2) return;
    [1, -1].forEach((d) => {
      const n = items[(index + d + total) % total];
      const img = new window.Image();
      img.src = `/_next/image?url=${encodeURIComponent(n.src)}&w=1920&q=82`;
    });
  }, [index, items, total]);

  if (!item) return null;

  return (
    <dialog
      ref={ref}
      className="lightbox fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-transparent p-0 text-text"
      aria-label="Photo viewer"
      onClose={onClose}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => {
        touchStart.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStart.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStart.current;
        touchStart.current = null;
        if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted" aria-live="polite">
            {index + 1} / {total}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-panel px-4 font-display text-sm text-text hover:border-teal"
            autoFocus
          >
            Close
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div
          className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          {total > 1 && (
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-panel/90 text-text hover:border-teal sm:left-4"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
          )}
          <Image
            key={item.id}
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            sizes={item.lowRes ? `${item.width * 2}px` : "100vw"}
            quality={82}
            priority
            className="h-auto max-h-full w-auto max-w-full rounded-lg object-contain shadow-2xl shadow-black/60"
            style={item.lowRes ? { width: item.width * 2, maxHeight: "calc(100dvh - 12rem)" } : { maxHeight: "calc(100dvh - 11rem)" }}
          />
          {total > 1 && (
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-panel/90 text-text hover:border-teal sm:right-4"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>

        <div className="mx-auto w-full max-w-3xl px-4 pb-6 pt-4 text-center sm:px-6">
          <p className="font-display text-lg text-white">{item.caption}</p>
          {item.href && (
            <Link href={item.href} className="mt-1 inline-block text-sm text-teal underline underline-offset-4 hover:text-white" onClick={onClose}>
              {item.hrefLabel ?? "Read about this flight"} →
            </Link>
          )}
        </div>
      </div>
    </dialog>
  );
}
