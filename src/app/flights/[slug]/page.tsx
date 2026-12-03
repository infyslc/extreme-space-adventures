import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Photo } from "@/components/Photo";
import { StarField } from "@/components/StarField";
import { Balloon } from "@/components/Balloon";
import { Section } from "@/components/Section";
import { PhotoGrid } from "@/components/PhotoGrid";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRight } from "@/components/icons";
import { FLIGHTS, flightLogNumber, flightNeighbours, getFlight, getVideo, photo } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return FLIGHTS.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const f = getFlight(slug);
  if (!f) return {};
  return pageMetadata({ title: f.title, description: f.summary, path: `/flights/${f.slug}` });
}

export default async function FlightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const flight = getFlight(slug);
  if (!flight) notFound();
  const { prev, next } = flightNeighbours(flight.slug);
  const gridPhotos = flight.photos.map((id) => {
    const p = photo(id);
    return { id: p.id, src: p.src, width: p.width, height: p.height, alt: p.alt, caption: p.caption, lowRes: p.lowRes, blur: p.blur };
  });
  const videos = flight.videos.map((id) => getVideo(id)).filter((v): v is NonNullable<typeof v> => Boolean(v));
  const coverId = flight.cover;

  return (
    <>
      <header className="relative isolate overflow-hidden border-b border-line/60">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0a1226] via-ink to-void" />
        {coverId && (
          <div className="absolute inset-0 -z-10">
            <Photo id={coverId} fill priority sizes="100vw" quality={78} className="object-cover opacity-70" />
            <div className="absolute inset-0 bg-gradient-to-b from-void/90 via-void/55 to-void" />
          </div>
        )}
        <div className="absolute inset-0 -z-10 opacity-70">
          <StarField count={70} seed={flight.order * 13} />
        </div>
        {!coverId && <Balloon className="absolute right-[8%] top-32 -z-10 hidden h-64 w-auto animate-drift text-teal/25 md:block" />}
        <div className="container-page pb-14 pt-32 md:pb-20 md:pt-44">
          <Breadcrumbs trail={[{ name: "Flights", href: "/flights" }, { name: flight.title, href: `/flights/${flight.slug}` }]} />
          <p className="eyebrow mb-4">
            {flightLogNumber(flight)} · {flight.dateLabel}
          </p>
          <h1 className="display max-w-4xl text-4xl sm:text-5xl md:text-6xl">{flight.title}</h1>
          <p className="lead mt-6">{flight.summary}</p>
        </div>
      </header>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <p className="eyebrow mb-6">{flight.kicker}</p>
            <div className="prose-space max-w-2xl text-[1.0625rem]">
              {flight.story.map((para) => (
                <p key={para.slice(0, 40)}>{para}</p>
              ))}
              {flight.links.length > 0 && (
                <p>
                  Elsewhere:{" "}
                  {flight.links.map((l, i) => (
                    <span key={l.href}>
                      {i > 0 && ", "}
                      <a href={l.href} target="_blank" rel="noopener noreferrer">
                        {l.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </span>
                  ))}
                  .
                </p>
              )}
            </div>
          </div>

          <aside aria-labelledby="readout-title" className="lg:sticky lg:top-28 lg:self-start">
            <div className="panel p-6 md:p-7">
              <h2 id="readout-title" className="eyebrow mb-5">
                Flight readout
              </h2>
              <dl className="grid gap-5">
                {flight.readout.map((r) => (
                  <div key={r.label} className="border-b border-line/70 pb-5 last:border-0 last:pb-0">
                    <dt className="readout-label mb-1">{r.label}</dt>
                    <dd className="readout-value text-lg">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </Section>

      {videos.length > 0 && (
        <Section tone="panel" eyebrow="Watch" title={videos.length > 1 ? "Videos from this flight" : "Video from this flight"}>
          <div className={`grid gap-10 ${videos.length > 1 ? "lg:grid-cols-2" : "max-w-4xl"}`}>
            {videos.map((v) => (
              <div key={v.id}>
                <YouTubeFacade id={v.id} title={v.title} />
                <h3 className="display mt-5 text-xl">{v.title}</h3>
                <p className="mt-2 text-muted">{v.description}</p>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-faint">YouTube channel: {v.channel}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {gridPhotos.length > 0 && (
        <Section
          eyebrow="Photos"
          title={flight.photosTitle ?? "From the field and from up there."}
          lead={
            gridPhotos.some((p) => p.lowRes)
              ? "Select any photo to enlarge it. These are small, old images, so we show them close to their real size."
              : "Select any photo to enlarge it. Use the arrow keys to move through the set."
          }
        >
          <PhotoGrid items={gridPhotos} />
        </Section>
      )}

      <nav aria-label="More flights" className="border-t border-line/60">
        <div className="container-page grid gap-px py-10 md:grid-cols-2">
          {prev ? (
            <Link href={`/flights/${prev.slug}`} className="group rounded-2xl p-6 transition-colors hover:bg-panel">
              <p className="readout-label mb-2">← Previous entry</p>
              <p className="display text-xl group-hover:text-teal">{prev.title}</p>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/flights/${next.slug}`} className="group rounded-2xl p-6 text-left transition-colors hover:bg-panel md:text-right">
              <p className="readout-label mb-2">Next entry →</p>
              <p className="display text-xl group-hover:text-teal">{next.title}</p>
            </Link>
          ) : (
            <Link href="/flights" className="group inline-flex items-center gap-2 rounded-2xl p-6 transition-colors hover:bg-panel md:justify-end">
              <span className="display text-xl group-hover:text-teal">Back to the whole log</span>
              <ArrowRight />
            </Link>
          )}
        </div>
      </nav>

      <CtaBand title="Know something we do not?" text="If you were there, or have a better photo, we would love to hear from you." />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: flight.title,
          description: flight.summary,
          mainEntityOfPage: absoluteUrl(`/flights/${flight.slug}`),
          image: absoluteUrl(`/flights/${flight.slug}/opengraph-image`),
          author: { "@type": "Organization", name: SITE.legalName },
          publisher: { "@id": absoluteUrl("/#organization") },
        }}
      />
    </>
  );
}
