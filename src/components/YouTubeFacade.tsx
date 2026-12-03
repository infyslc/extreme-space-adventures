"use client";

import { useState } from "react";

export function YouTubeFacade({
  id,
  title,
  className = "",
  priority = false,
}: {
  id: string;
  title: string;
  className?: string;
  priority?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const [posterOk, setPosterOk] = useState(true);

  return (
    <div className={className}>
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-panel-2 via-ink to-void">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${title}`}
            className="group absolute inset-0 flex h-full w-full items-center justify-center"
          >
            {posterOk && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                alt=""
                loading={priority ? "eager" : "lazy"}
                decoding="async"
                onError={() => setPosterOk(false)}
                className="absolute inset-0 h-full w-full scale-[1.02] object-cover opacity-80 transition duration-500 group-hover:scale-[1.06] group-hover:opacity-100"
              />
            )}
            <span className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-void/30" aria-hidden="true" />
            <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-teal text-[#031412] shadow-xl shadow-black/50 transition-transform duration-300 group-hover:scale-110">
              <span aria-hidden="true" className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-teal" />
              <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <p className="mt-3 text-sm text-faint">
        Plays from YouTube when you press play.{" "}
        <a
          href={`https://www.youtube.com/watch?v=${id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-teal underline underline-offset-4 hover:text-white"
        >
          Watch on YouTube<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>
    </div>
  );
}
