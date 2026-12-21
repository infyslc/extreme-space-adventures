import Link from "next/link";
import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { StarField } from "@/components/StarField";
import { Section } from "@/components/Section";
import { AltitudeLadder } from "@/components/AltitudeLadder";
import { FlightCard } from "@/components/FlightCard";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { CtaBand } from "@/components/CtaBand";
import { UtahFirst } from "@/components/UtahFirst";
import { LaunchMapSection } from "@/components/LaunchMapSection";
import { CrewAvatar } from "@/components/CrewAvatar";
import { BoxIcon, CameraIcon, SensorIcon, ArrowRight } from "@/components/icons";
import { CREW, FLIGHTS, FRIENDS, getFlight, getVideo, photo } from "@/lib/content";
import { SITE, UTAH_FIRST } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "ofto space | Helium balloons into the stratosphere, to the edge of space" },
  description: `${SITE.description} ${UTAH_FIRST.claim}`,
  alternates: { canonical: "/" },
};

const STATS = [
  { value: "2009", label: "Flying since" },
  { value: "108,000 ft", label: "Highest flight in the log" },
  { value: "64 mi", label: "Pegasus II drift" },
  { value: "4", label: "Flights in Pegasus I" },
];

const WHAT_GOES_UP = [
  {
    icon: CameraIcon,
    title: "Cameras",
    text: "GoPros, point-and-shoots, Nikons, Canons and camcorders have all ridden up with us to look back at a very thin blue line.",
  },
  {
    icon: SensorIcon,
    title: "Sensors and loggers",
    text: "Tiny loggers for temperature, pressure, light and humidity. The numbers get cold, thin and strange very quickly.",
  },
  {
    icon: BoxIcon,
    title: "Experiments",
    text: "Student projects and homemade payload boxes, from a stratosphere heat-transfer test to an artist's spinning camera.",
  },
];

export default function HomePage() {
  const featured = ["pegasus-ii", "nasa-student-contest", "photog-adventures-flight-uno"]
    .map((s) => getFlight(s))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));
  const mosaic = ["curve-wispy-cirrus", "curve-deck-of-cloud", "touchdown-point", "diagonal-limb", "balloon-filled-group", "curved-horizon-snowy-peak"];
  const heroVideo = getVideo("TkPWQRg0kv8")!;

  return (
    <>
      <section className="relative isolate flex min-h-[44rem] items-end overflow-hidden md:min-h-dvh md:max-h-[64rem]">
        <div className="absolute inset-0 -z-20 bg-void">
          <Photo
            id="curve-black-sky"
            fill
            priority
            sizes="100vw"
            quality={80}
            className="object-cover object-[50%_72%] opacity-95 md:object-[50%_68%]"
          />
        </div>
        <div className="hero-fade absolute inset-0 -z-10" />
        <div className="absolute inset-0 -z-10 opacity-60">
          <StarField count={80} seed={11} />
        </div>

        <div className="container-page relative pb-10 pt-36 md:pb-16">
          <p className="eyebrow mb-5 animate-rise">A hobby project · Salt Lake City, Utah</p>
          <h1 className="display max-w-4xl animate-rise text-[2.6rem] sm:text-6xl md:text-7xl lg:text-[5.25rem]" style={{ animationDelay: "80ms" }}>
            We send balloons to the <span className="serif-accent">edge of space.</span>
          </h1>
          <p className="lead mt-6 [text-shadow:0_1px_14px_rgb(3_5_11/0.85)] animate-rise !text-text/85 md:text-xl" style={{ animationDelay: "160ms" }}>
            Into the stratosphere on a helium balloon. ofto space is a small crew of space enthusiasts sending cameras and
            homemade experiments roughly 75,000 to 108,000 feet up. We have been at it since {SITE.founded}, and this is
            our logbook.
          </p>
          <p className="mt-7 animate-rise" style={{ animationDelay: "200ms" }}>
            <Link
              href={UTAH_FIRST.href}
              className="inline-flex items-center gap-2.5 rounded-full border border-sun/50 bg-void/60 px-4 py-2 font-display text-sm font-semibold text-sun backdrop-blur-md transition-colors hover:border-sun hover:bg-sun/10 sm:text-base"
            >
              <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-sun shadow-[0_0_12px_3px_rgb(255_179_107/0.6)]" />
              {UTAH_FIRST.short}
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </p>
          <div className="mt-6 flex flex-wrap gap-3 animate-rise" style={{ animationDelay: "240ms" }}>
            <Link href="/flights" className="btn btn-primary">
              Read the flight log <ArrowRight />
            </Link>
            <Link href="/gallery" className="btn btn-ghost">
              See the photos
            </Link>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/15 pt-6 md:mt-20 md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse gap-1">
                <dt className="readout-label">{s.label}</dt>
                <dd className="font-mono text-2xl font-medium text-white md:text-3xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <UtahFirst variant="home" />

      <Section
        eyebrow="How it started"
        title={
          <>
            A few students, a balloon, and <span className="serif-accent">a lot of curiosity.</span>
          </>
        }
      >
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="prose-space max-w-xl">
            <p>
              High-altitude helium ballooning has been around for more than 30 years. When a couple of students from a
              well-regarded university flew a balloon to the stratosphere as a science project, it got us thinking.
              In 2009 we started building helium-powered flights of our own.
            </p>
            <p>
              Since then our payloads have carried cameras, micro-computers, sensors, loggers and scientific equipment
              into near space. Some flights came home with spectacular photographs. One landed on a mountain we still
              have not climbed.
            </p>
            <p>
              We were known as eXtreme Space Adventures, or Team ESA, for most of that time. These days we are ofto
              space, and we are still the same bunch of friends who think the sky is a great place to spend a weekend.
            </p>
            <Link href="/about" className="btn btn-ghost mt-4">
              More about us <ArrowRight />
            </Link>
          </div>
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
              <Photo id="group-with-balloon-bw" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-sm text-faint">{photo("group-with-balloon-bw").caption}</figcaption>
          </figure>
        </div>
      </Section>

      <Section
        tone="panel"
        eyebrow="What goes up"
        title="Whatever fits under a balloon."
        lead="We are happy to fly anything that is light, tough and curious. Here is what has made the trip so far."
      >
        <ul className="grid gap-5 md:grid-cols-3">
          {WHAT_GOES_UP.map(({ icon: Icon, title, text }) => (
            <li key={title} className="panel p-7">
              <Icon className="mb-5 h-11 w-11 text-teal" />
              <h3 className="display text-2xl">{title}</h3>
              <p className="mt-3 text-muted">{text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <Link href="/about#what-we-fly" className="inline-flex items-center gap-2 font-display font-semibold text-teal hover:text-white">
            What fits on our balloon <ArrowRight />
          </Link>
        </p>
      </Section>

      <Section
        eyebrow="Into the stratosphere"
        title={
          <>
            How does a balloon get <span className="serif-accent">that high?</span>
          </>
        }
        lead="Helium, thinning air and a very stretchy balloon. We wrote down the physics, and what a launch day feels like."
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <figure className="order-2 lg:order-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
              <Photo id="curve-rainbow-edge" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-sm text-faint">{photo("curve-rainbow-edge").caption}</figcaption>
          </figure>
          <div className="order-1 lg:order-2">
            <ul className="grid gap-3 text-muted">
              {[
                "Why a balloon only goes up, and why it bursts",
                "Why the sky turns black and the horizon curves",
                "How we track a payload and bring it home",
                "What a launch day feels like, step by step",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-8">
              <Link href="/science" className="btn btn-primary">
                Read the science <ArrowRight />
              </Link>
            </p>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="How high is that?"
        title={
          <>
            Higher than an airliner. <span className="serif-accent">Still not quite space.</span>
          </>
        }
        lead="Our best flight reached 108,000 feet, roughly three times the height of a cruising airliner and about a third of the way to the Kármán line."
      >
        <AltitudeLadder />
      </Section>

      <Section
        tone="panel"
        eyebrow="Flight log"
        title="Where we have been."
        lead="Every launch has a story. These are three of our favourites, and the log has the rest."
      >
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((f, i) => (
            <li key={f.slug}>
              <FlightCard flight={f} priority={i === 0} />
            </li>
          ))}
        </ul>
        <p className="mt-10">
          <Link href="/flights" className="btn btn-ghost">
            All {FLIGHTS.length} entries in the log <ArrowRight />
          </Link>
        </p>
      </Section>

      <LaunchMapSection />

      <Section
        eyebrow="From up there"
        title="The view from the payload."
        lead="Photographs taken by cameras that rode the balloon, and by the people who chased it back down."
      >
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {mosaic.map((id, i) => {
            const p = photo(id);
            return (
              <li
                key={id}
                className={`relative overflow-hidden rounded-xl border border-line ${i === 0 ? "col-span-2 row-span-2 aspect-[4/3] md:col-span-2" : "aspect-[4/3]"}`}
              >
                <Photo id={id} fill sizes={i === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 50vw"} className="object-cover transition-transform duration-700 hover:scale-105" alt={p.alt} />
              </li>
            );
          })}
        </ul>
        <p className="mt-10">
          <Link href="/gallery" className="btn btn-primary">
            Open the gallery <ArrowRight />
          </Link>
        </p>
      </Section>

      <Section tone="panel" eyebrow="Watch" title="Pegasus II, from the air.">
        <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <YouTubeFacade id={heroVideo.id} title={heroVideo.title} />
          <div className="prose-space">
            <p className="!text-white font-display text-xl">{heroVideo.title}</p>
            <p>{heroVideo.description}</p>
            <p>
              <Link href="/videos" className="inline-flex items-center gap-2 font-display font-semibold !text-teal !no-underline hover:!text-white">
                More videos <ArrowRight />
              </Link>
            </p>
          </div>
        </div>
      </Section>

      <Section eyebrow="The crew and friends" title="Small team, good company.">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <ul className="flex flex-wrap gap-x-8 gap-y-6">
              {CREW.map((m) => (
                <li key={m.id} className="flex items-center gap-4">
                  <CrewAvatar name={m.name} photo={m.photo} size="sm" />
                  <div>
                    <p className="font-display text-lg font-semibold text-white">{m.name}</p>
                    <p className="text-sm text-faint">{m.role}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-8">
              <Link href="/crew" className="inline-flex items-center gap-2 font-display font-semibold text-teal hover:text-white">
                Meet the crew <ArrowRight />
              </Link>
            </p>
          </div>
          <div>
            <p className="mb-4 text-muted">Friends who have helped us get off the ground:</p>
            <ul className="flex flex-wrap gap-3">
              {FRIENDS.partners.map((p) => (
                <li key={p.name} className="rounded-full border border-line bg-panel px-4 py-2 font-display text-sm text-text">
                  {p.name}
                </li>
              ))}
            </ul>
            <p className="mt-8">
              <Link href="/friends" className="inline-flex items-center gap-2 font-display font-semibold text-teal hover:text-white">
                Friends and thanks <ArrowRight />
              </Link>
            </p>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
