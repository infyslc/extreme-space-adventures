import Link from "next/link";
import { Photo } from "./Photo";
import { ArrowRight } from "./icons";
import { UTAH_FIRST } from "@/lib/site";

const WHAT_IT_MEANS = [
  { label: "The balloon", text: "Helium-filled, launched in the open with no motor and no steering." },
  { label: "The crew", text: "Amateurs: friends who do this for the love of it, not an agency or an airline." },
  { label: "The payload", text: "Cameras, sensors, loggers and homemade experiments, carried to near space." },
  { label: "The trip home", text: "Tracked all the way, then found and brought back after it lands." },
];

export function UtahFirst({ variant }: { variant: "home" | "science" }) {
  const science = variant === "science";
  return (
    <section id={science ? "utah-first" : undefined} aria-labelledby={`utah-first-${variant}`} className="relative border-y border-line/60 bg-ink py-16 md:py-24">
      <div className="limb-glow pointer-events-none absolute inset-x-0 bottom-0 h-2/3 opacity-40" aria-hidden="true" />
      <div className="container-page relative grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <div>
          <p className="eyebrow mb-4 inline-flex items-center gap-2">
            <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-sun shadow-[0_0_14px_3px_rgb(255_179_107/0.6)]" />
            A Utah first
          </p>
          <h2 id={`utah-first-${variant}`} className="display text-3xl sm:text-4xl md:text-5xl">
            The first group in Utah to launch this kind of amateur <span className="serif-accent">high-altitude balloon flight.</span>
          </h2>
          <p className="lead mt-6">
            We are proud of that. By this kind of flight we mean a helium balloon, flown by amateurs, carrying payloads
            up to near space and then tracking them down again.
          </p>
          <dl className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {WHAT_IT_MEANS.map((i) => (
              <div key={i.label}>
                <dt className="readout-label">{i.label}</dt>
                <dd className="mt-1 text-muted">{i.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8">
            {science ? (
              <Link href="/flights" className="btn btn-ghost">
                See the flights in the log <ArrowRight />
              </Link>
            ) : (
              <Link href={UTAH_FIRST.href} className="btn btn-primary">
                How this kind of flight works <ArrowRight />
              </Link>
            )}
          </p>
        </div>
        <figure>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
            <Photo
              id={science ? "balloon-filled-group" : "launch-balloon-suv"}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 text-sm text-faint">
            A balloon is filled in an open field, and then it goes up.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
