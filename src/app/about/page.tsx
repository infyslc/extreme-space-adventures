import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Photo } from "@/components/Photo";
import { AltitudeLadder } from "@/components/AltitudeLadder";
import { CtaBand } from "@/components/CtaBand";
import { ArrowRight, BoxIcon, CameraIcon, DroneIcon, FieldIcon, RadioIcon, SensorIcon } from "@/components/icons";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Extreme Space Adventures is a hobby project run by space enthusiasts in Salt Lake City, Utah: helium balloons, cameras, sensors and experiments flown into the stratosphere since 2009.",
  path: "/about",
});

const WHAT_WE_FLY = [
  {
    icon: CameraIcon,
    title: "Cameras",
    text: "We have flown DSLRs, GoPros, point-and-shoots and camcorders. Our payload notes from the old days: keep cameras light (about a pound), pre-set to shoot at intervals, and no more than four per flight. GoPros of all models and most point-and-shoots work well.",
  },
  {
    icon: SensorIcon,
    title: "Sensors and loggers",
    text: "Tiny sensors and data loggers for temperature, pressure, light, humidity and more. Our rule of thumb: smaller than 2 x 2 x 4 inches, and up to eight per flight.",
  },
  {
    icon: BoxIcon,
    title: "Small and large experiments",
    text: "Small payloads fit in about 5 x 5 x 5 inches with nothing delicate sticking out, and we fly up to four. Larger boxes up to about 8 x 8 x 8 inches, up to two. Homemade, ready-to-fly boxes work best. No liquids, chemicals, firearms or weapons of any kind.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title={
          <>
            A small crew, <span className="serif-accent">a lot of helium.</span>
          </>
        }
        lead="Extreme Space Adventures is a hobby project run by a handful of friends in Salt Lake City who love space and refuse to wait for a rocket."
        trail={[{ name: "About", href: "/about" }]}
        cover="balloon-fill-desert-wide"
        seed={12}
      />

      <Section eyebrow="What we do" title="Helium, patience and a lot of tracking.">
        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="prose-space max-w-xl">
            <p>
              Since {SITE.founded} we have been flying helium-powered balloons into the Earth&apos;s stratosphere. Our
              payloads have carried cameras, micro-computers, sensors, loggers and scientific equipment into near space.
            </p>
            <p>
              We love flights that are low-cost and clever: photographers who want out-of-this-world scenes, students
              and science groups who want to run an experiment up high, and friends who just want to see what the sky
              looks like from there.
            </p>
            <p>
              Along the way we have learned a lot about stable, shake-free mounting, about tracking a payload across
              the landscape, and about hunting for it after it lands.
            </p>
          </div>
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
              <Photo id="curve-patchy-cloud" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-sm text-faint">Our payload cameras look back at the Earth as the balloon climbs.</figcaption>
          </figure>
        </div>
      </Section>

      <Section tone="panel" eyebrow="Our mission" title="Space belongs to everyone.">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="prose-space max-w-2xl">
            <p>
              Our mission is to keep testing the limits, to push what is possible, and to find low-cost solutions to
              seemingly impossible challenges. We believe space belongs to everyone, and we want to turn that dream into
              something affordable and sustainable.
            </p>
            <p>
              The idea is simple: anyone, whether a family, a school or a lone tinkerer, should be able to get their
              moments, thoughts, wishes and even their cameras to the edge of space and back.
            </p>
          </div>
          <blockquote className="panel relative p-8">
            <p className="display text-2xl leading-snug">
              &ldquo;If you aim to work hard then sky is the limit, but if you aim to work smart, sky is no longer the
              limit.&rdquo;
            </p>
            <footer className="mt-5 font-mono text-xs uppercase tracking-[0.16em] text-teal">Team ESA</footer>
          </blockquote>
        </div>
      </Section>

      <Section
        id="what-we-fly"
        eyebrow="What we fly"
        title="What fits on our balloon."
        lead="These are the rules of thumb we have used for our own payloads. They are a good starting point if you are planning a flight of your own."
      >
        <ul className="grid gap-5 md:grid-cols-3">
          {WHAT_WE_FLY.map(({ icon: Icon, title, text }) => (
            <li key={title} className="panel p-7">
              <Icon className="mb-5 h-11 w-11 text-teal" />
              <h3 className="display text-2xl">{title}</h3>
              <p className="mt-3 text-muted">{text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 panel flex flex-col gap-4 p-7 md:flex-row md:items-center">
          <RadioIcon className="h-11 w-11 shrink-0 text-sun" />
          <p className="text-muted">
            <span className="font-display font-semibold text-white">Keeping track:</span> we have tracked payloads with
            a mobile phone and a SPOT messenger, and our licensed ham radio operator looks after flight communications
            and navigation.
          </p>
        </div>
      </Section>

      <Section
        id="join-us"
        tone="panel"
        eyebrow="Come along"
        title="Join a launch, or launch your own."
        lead="The best part of all this is sharing it. If you are curious, get in touch."
      >
        <ul className="grid gap-5 md:grid-cols-3">
          <li className="panel p-7">
            <FieldIcon className="mb-5 h-11 w-11 text-teal" />
            <h3 className="display text-2xl">Field days</h3>
            <p className="mt-3 text-muted">
              We are happy to take school groups, families and friends out for a field day. Come and watch a balloon go up.
            </p>
          </li>
          <li className="panel p-7">
            <BoxIcon className="mb-5 h-11 w-11 text-teal" />
            <h3 className="display text-2xl">Help with your own launch</h3>
            <p className="mt-3 text-muted">
              Building your own balloon payload? Some of us will gladly go out in the field with you to help launch it and
              bring it back.
            </p>
          </li>
          <li className="panel p-7">
            <DroneIcon className="mb-5 h-11 w-11 text-teal" />
            <h3 className="display text-2xl">Aerial photos and special ideas</h3>
            <p className="mt-3 text-muted">
              Some of the crew fly drones for aerial photography. Photographers with a particular location or celestial
              event in mind can tell us about it, and we will happily think about how to engineer a flight around it.
            </p>
          </li>
        </ul>
        <p className="mt-10">
          <Link href="/contact" className="btn btn-primary">
            Say hello <ArrowRight />
          </Link>
        </p>
      </Section>

      <Section eyebrow="Altitude" title="How high do we go?">
        <AltitudeLadder />
      </Section>

      <Section tone="panel" eyebrow="Our name" title="Extreme Space Adventures, a.k.a. Team ESA.">
        <div className="prose-space max-w-2xl">
          <p>
            The crew began flying as Extreme Space Adventures (Team ESA) in {SITE.founded}. For a few years we also
            went by ofto space, so you may still spot that name in some of our videos and profiles, along with our
            Facebook and Instagram pages. It is the same group of friends.
          </p>
          <p>
            You can read the whole story in the <Link href="/flights">flight log</Link>, meet <Link href="/crew">the crew</Link>, or see{" "}
            <Link href="/friends">who has helped us along the way</Link>.
          </p>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
