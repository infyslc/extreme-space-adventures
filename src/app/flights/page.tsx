import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { FlightCard } from "@/components/FlightCard";
import { EmptyState } from "@/components/EmptyState";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { FLIGHTS } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Flight log",
  description:
    "The ofto space flight log, from the first launch in 2009 into the stratosphere and beyond: the Pegasus balloon flights, a NASA student contest, an artist's spinning camera and a Milky Way mission, with photos, maps and videos.",
  path: "/flights",
});

export default function FlightsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Flight log"
        title={
          <>
            Every launch, <span className="serif-accent">written down.</span>
          </>
        }
        lead="Since 2009 we have been sending helium balloons into the stratosphere and to the edge of space. This is the logbook: what we flew, where it went, and what came back."
        trail={[{ name: "Flights", href: "/flights" }]}
        cover="curve-deck-of-cloud"
        seed={5}
      />
      <Section>
        {FLIGHTS.length === 0 ? (
          <EmptyState title="The logbook is empty." text="No flights have been written up yet. Check back after the next launch." />
        ) : (
          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FLIGHTS.map((f, i) => (
              <li key={f.slug}>
                <FlightCard flight={f} priority={i < 3} as="h2" />
              </li>
            ))}
          </ol>
        )}
        <p className="mt-12 max-w-2xl text-sm text-faint">
          Some entries are missing dates or outcomes because our records from those days are patchy. If you were there
          and remember more, we would love to hear from you.
        </p>
      </Section>
      <CtaBand title="Remember one of these launches?" text="Tell us what we missed, or just say hello." />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "ofto space flight log",
          url: absoluteUrl("/flights"),
          mainEntity: {
            "@type": "ItemList",
            itemListElement: FLIGHTS.map((f, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: absoluteUrl(`/flights/${f.slug}`),
              name: f.title,
            })),
          },
        }}
      />
    </>
  );
}
