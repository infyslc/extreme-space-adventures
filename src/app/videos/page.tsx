import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { EmptyState } from "@/components/EmptyState";
import { CtaBand } from "@/components/CtaBand";
import { FLIGHT_TITLE, VIDEOS } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Videos",
  description:
    "Launch footage, a test flight with a dozen eggs, and the view from a balloon at 108,000 feet: videos from the Extreme Space Adventures crew.",
  path: "/videos",
});

export default function VideosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Videos"
        title={
          <>
            Lift-off, <span className="serif-accent">eggs and all.</span>
          </>
        }
        lead="Launch footage and flight videos from the early Pegasus days and from our friends at Photog Adventures. Each one loads from YouTube only when you press play."
        trail={[{ name: "Videos", href: "/videos" }]}
        cover="diagonal-limb"
        seed={4}
      />
      <Section>
        {VIDEOS.length === 0 ? (
          <EmptyState title="No videos yet." text="We have not put any videos up. Please check back soon." />
        ) : (
          <ul className="grid gap-x-8 gap-y-14 lg:grid-cols-2">
            {VIDEOS.map((v, i) => (
              <li key={v.id}>
                <YouTubeFacade id={v.id} title={v.title} priority={i < 2} />
                <h2 className="display mt-6 text-2xl">{v.title}</h2>
                <p className="mt-2 text-muted">{v.description}</p>
                <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-[0.14em] text-faint">
                  <span>YouTube channel: {v.channel}</span>
                  {v.flight && (
                    <Link href={`/flights/${v.flight}`} className="text-teal underline underline-offset-4 hover:text-white">
                      {FLIGHT_TITLE[v.flight]}
                    </Link>
                  )}
                </p>
              </li>
            ))}
          </ul>
        )}
      </Section>
      <CtaBand />
    </>
  );
}
