import Link from "next/link";
import { Balloon } from "./Balloon";
import { Photo } from "./Photo";
import { StarField } from "./StarField";
import { flightLogNumber, type Flight } from "@/lib/content";

export function FlightCard({ flight, sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw", priority = false, as: Heading = "h3" }: { flight: Flight; sizes?: string; priority?: boolean; as?: "h2" | "h3" }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel transition-colors duration-300 hover:border-teal/70">
      <div className="relative aspect-[16/10] overflow-hidden bg-ink">
        {flight.cover ? (
          <Photo
            id={flight.cover}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#10234a] via-ink to-void">
            <StarField count={40} seed={flight.order * 11} />
            <Balloon className="relative h-24 w-auto text-teal/80" />
            <span className="absolute bottom-3 right-4 font-mono text-5xl font-medium text-white/10">{flight.year}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent" aria-hidden="true" />
        <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-void/70 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-white backdrop-blur">
          {flightLogNumber(flight)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow mb-2">{flight.dateLabel}</p>
        <Heading className="display text-2xl">
          <Link href={`/flights/${flight.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-2xl">
            {flight.title}
          </Link>
        </Heading>
        <p className="mt-3 flex-1 text-[0.975rem] text-muted">{flight.summary}</p>
        <p className="mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold text-teal">
          Open the log
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </p>
      </div>
    </article>
  );
}
