import Link from "next/link";
import { Section } from "./Section";
import { LaunchMapLoader } from "./LaunchMapLoader";
import { LAUNCH_SITES, LAUNCHES_IN_ORDER, LAUNCHES_UNPLACED, FLIGHTS } from "@/lib/content";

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
          <span aria-hidden="true" className="inline-block h-3 w-3 rounded-full border-2 border-teal bg-void" /> Landing area (approximate unless stated)
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="inline-block h-3 w-5 rounded-full border border-dashed border-sun" /> Rough area only
        </span>
      </p>

      <h3 className="display mt-14 text-2xl md:text-3xl">The same launches, in order.</h3>
      <ol className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {LAUNCHES_IN_ORDER.map(({ site, launch: l }) => {
          const f = flightTitle(l.flight);
          const name = l.project ?? "Launch";
          return (
            <li key={l.order} className="panel p-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">Launch {l.order}</p>
              <h4 className="display mt-2 text-xl">
                {f ? (
                  <Link href={`/flights/${f.slug}`} className="underline-offset-4 hover:text-teal hover:underline">
                    {name}
                  </Link>
                ) : (
                  name
                )}
              </h4>
              <p className="mt-1 text-sm text-faint">
                {site.name}
                {site.approximate ? " (approximate area)" : ""}
              </p>
              {l.note && <p className="mt-3 text-sm text-muted">{l.note}</p>}
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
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
            </li>
          );
        })}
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
