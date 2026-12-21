import Link from "next/link";
import { Section } from "./Section";
import { LaunchMapLoader } from "./LaunchMapLoader";
import { LAUNCH_SITES, LAUNCHES_UNPLACED, FLIGHTS } from "@/lib/content";

export function LaunchMapSection() {
  const flightTitle = (slug?: string) => FLIGHTS.find((f) => f.slug === slug);
  return (
    <Section
      id="launch-map"
      eyebrow="Launch map"
      title={
        <>
          Every place we have <span className="serif-accent">launched from.</span>
        </>
      }
      lead="Five places so far, from the Utah desert to Colorado and Arizona. Tap a pin for the details; the same list is written out below the map."
    >
      <LaunchMapLoader sites={LAUNCH_SITES} />
      <p className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-faint">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="inline-block h-3 w-3 rounded-full border-2 border-sun bg-sun/40" /> Launch site
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="inline-block h-3 w-3 rounded-full border-2 border-teal bg-void" /> Landing area (approximate)
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="inline-block h-3 w-5 rounded-full border border-dashed border-sun" /> Rough area only
        </span>
      </p>

      <h3 className="display mt-14 text-2xl md:text-3xl">The same launches, as a list.</h3>
      <ol className="mt-6 grid gap-5 md:grid-cols-2">
        {LAUNCH_SITES.map((site) => (
          <li key={site.id} className="panel p-6 md:p-7">
            <h4 className="display text-xl md:text-2xl">{site.name}</h4>
            {site.approximate && <p className="readout-label mt-1">Approximate area</p>}
            <p className="mt-3 text-muted">{site.summary}</p>
            {site.launches.length > 0 && (
              <ul className="mt-5 grid gap-4">
                {site.launches.map((l, i) => {
                  const f = flightTitle(l.flight);
                  const name = l.project ?? "Launch";
                  return (
                    <li key={i} className="border-t border-line/70 pt-4">
                      <p className="font-display font-semibold text-white">
                        {f ? (
                          <Link href={`/flights/${f.slug}`} className="underline-offset-4 hover:text-teal hover:underline">
                            {name}
                          </Link>
                        ) : (
                          name
                        )}
                      </p>
                      {l.note && <p className="mt-1 text-sm text-muted">{l.note}</p>}
                      {(l.year || l.altitude || l.landing) && (
                      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                        {l.year && (
                          <>
                            <dt className="readout-label self-center">Year</dt>
                            <dd className="text-text">{l.year}</dd>
                          </>
                        )}
                        {l.altitude && (
                          <>
                            <dt className="readout-label self-center">Altitude</dt>
                            <dd className="text-text">{l.altitude}</dd>
                          </>
                        )}
                        {l.landing && (
                          <>
                            <dt className="readout-label self-start pt-0.5">Landing</dt>
                            <dd className="text-muted">{l.landing}</dd>
                          </>
                        )}
                      </dl>
                      )}
                      {l.tentative && <p className="mt-2 text-xs text-faint">Launch spot to be confirmed.</p>}
                    </li>
                  );
                })}
              </ul>
            )}
          </li>
        ))}
      </ol>
      <p className="mt-8 max-w-2xl text-sm text-faint">
        {LAUNCHES_UNPLACED} Landing spots on the map are approximate. The{" "}
        <Link href="/flights" className="text-teal underline underline-offset-4 hover:text-white">
          flight log
        </Link>{" "}
        has the full stories.
      </p>
    </Section>
  );
}
