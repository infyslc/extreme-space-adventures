import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Photo } from "@/components/Photo";
import { UtahFirst } from "@/components/UtahFirst";
import { AltitudeLadder } from "@/components/AltitudeLadder";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRight, GaugeIcon, LiftIcon, SkyIcon, SnowIcon, WindIcon } from "@/components/icons";
import science from "@/content/science.json";
import { photo } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { UTAH_FIRST, absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "The Science: Into the Stratosphere",
  description: `${UTAH_FIRST.claim} How an amateur helium balloon climbs into the stratosphere and to near space, what happens when it bursts, and how we track it, find it and bring it home.`,
  path: "/science",
});

const ICONS = { lift: LiftIcon, gauge: GaugeIcon, snow: SnowIcon, sky: SkyIcon, wind: WindIcon } as const;

export default function SciencePage() {
  return (
    <>
      <PageHeader
        eyebrow="The science"
        title={
          <>
            How a balloon gets to <span className="serif-accent">the edge of space.</span>
          </>
        }
        lead="Into the stratosphere with no rocket, no engine and no steering: just helium, thinning air and a lot of patience. Here is the physics of a high-altitude balloon flight, and what a day of flying one feels like."
        trail={[{ name: "The Science", href: "/science" }]}
        cover="curve-bright-clouds"
        seed={14}
      />

      <UtahFirst variant="science" />

      <Section
        eyebrow="Five bits of physics"
        title="Why it works, and why it ends the way it does."
        lead="A balloon flight is simple enough to explain in five ideas. All five show up in our photos and our flight log."
      >
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {science.physics.map((p, i) => {
            const Icon = ICONS[p.icon as keyof typeof ICONS];
            return (
              <li key={p.title} className="panel p-7">
                <div className="mb-5 flex items-center justify-between">
                  <Icon className="h-11 w-11 text-teal" />
                  <span className="font-mono text-xs tracking-[0.18em] text-faint" aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="display text-2xl">{p.title}</h3>
                <p className="mt-3 text-muted">{p.text}</p>
              </li>
            );
          })}
          <li className="relative min-h-72 overflow-hidden rounded-[1.25rem] border border-line md:col-span-2 lg:col-span-1">
            <Photo id="curve-rainbow-edge" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
            <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void/90 to-transparent p-5 pt-12 text-sm text-text/90">
              {photo("curve-rainbow-edge").caption}
            </p>
          </li>
        </ol>
      </Section>

      <Section
        tone="panel"
        eyebrow="Flight day"
        title="What it feels like, step by step."
        lead="Most of a launch day is hands-on and then very still. This is the order things happen in."
      >
        <ol className="grid gap-8 md:gap-10">
          {science.steps.map((s, i) => (
            <li key={s.title} className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">Step {i + 1}</p>
                <h3 className="display mt-2 text-2xl md:text-3xl">{s.title}</h3>
                <p className="mt-4 font-display text-lg text-white">{s.you}</p>
                <p className="mt-3 text-muted">{s.text}</p>
              </div>
              <figure className={i % 2 === 1 ? "md:order-1" : ""}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
                  <Photo id={s.photo} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-3 text-sm text-faint">{"caption" in s && s.caption ? s.caption : photo(s.photo).caption}</figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        eyebrow="How high is that?"
        title={
          <>
            Above the weather, <span className="serif-accent">below space.</span>
          </>
        }
        lead="Near space starts where an airliner gives up and ends at a line no balloon can reach. Our best flight sits in the middle of that gap."
      >
        <AltitudeLadder />
      </Section>

      <Section
        tone="panel"
        eyebrow="Payload and tracking"
        title="Small things, carried carefully."
      >
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="prose-space max-w-xl">
            <p>
              The payload is whatever hangs under the balloon: cameras, tiny sensors and data loggers for temperature,
              pressure, light and humidity, or a homemade experiment in a box. The balloon can lift only so much, so
              everything is light and tightly packed, with cameras set to shoot at intervals.
            </p>
            <p>
              Stability matters more than you would think. Photog Adventures&apos; Milky Way flight was mostly an
              engineering problem: mounting the cameras so they stayed steady and came back. For Pegasus III an artist
              asked for the opposite, a camera released at an angle so it would spin on the way down and film the Sun
              and the Earth in circular rotation.
            </p>
            <p>
              Experiments have been part of it too. In 2010 four students from Tooele County, Utah, asked whether more
              water vapour in the stratosphere means more heat transfer, and built a payload with a data logger to
              measure it. Their submission was picked as one of the final four across US schools.
            </p>
            <p>
              Then comes getting it all back. Every payload comes down under a parachute, and we predict the flight
              path before launch. Flights mostly follow it, though never with a guarantee. We have tracked payloads with
              a mobile phone and a SPOT messenger, and our licensed ham radio operator looks after flight communications
              and navigation. Even so, the very first Pegasus payload landed on a 10,000-foot mountain and as far as we
              know is still there.
            </p>
            <p>
              <Link href="/flights" className="inline-flex items-center gap-2 font-display font-semibold !no-underline">
                Read the flight log <ArrowRight />
              </Link>
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
                <Photo id="payload-case-on-tarp" fill sizes="(min-width: 1024px) 36vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-sm text-faint">{photo("payload-case-on-tarp").caption}</figcaption>
            </figure>
            <figure>
              <div className="relative aspect-[1361/521] overflow-hidden rounded-2xl border border-line">
                <Photo id="buckskin-ridge-map" fill sizes="(min-width: 1024px) 36vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-sm text-faint">{photo("buckskin-ridge-map").caption}</figcaption>
            </figure>
          </div>
        </div>
      </Section>

      <Section id="faq" eyebrow="Questions" title="Frequently asked, occasionally wondered.">
        <div className="max-w-3xl divide-y divide-line/70 rounded-2xl border border-line bg-panel/50">
          {science.faq.map((f) => (
            <details key={f.q} className="group p-5 md:p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md font-display text-lg font-semibold text-white [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="shrink-0 text-2xl text-teal transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <CtaBand title="Curious about a launch, or building your own payload?" text="Say hello. We love talking about balloons." />

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "How a balloon gets to the edge of space",
            description: `${UTAH_FIRST.claim} How an amateur helium balloon climbs into the stratosphere, bursts, and is tracked and recovered.`,
            url: absoluteUrl("/science"),
            image: absoluteUrl("/science/opengraph-image"),
            inLanguage: "en-US",
            author: { "@id": absoluteUrl("/#organization") },
            publisher: { "@id": absoluteUrl("/#organization") },
            mainEntityOfPage: absoluteUrl("/science"),
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: science.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />
    </>
  );
}
