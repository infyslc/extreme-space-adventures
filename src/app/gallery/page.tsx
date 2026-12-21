import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { GalleryClient, type GalleryItem } from "@/components/GalleryClient";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { EmptyState } from "@/components/EmptyState";
import { FLIGHT_TITLE, GALLERY_PHOTOS } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Gallery",
  description:
    "Photos from the ofto space balloon flights: the curve of the Earth from the stratosphere and the edge of space, launch days, and the crew at the touchdown point.",
  path: "/gallery",
});

export default function GalleryPage() {
  const items: GalleryItem[] = GALLERY_PHOTOS.map((p) => ({
    id: p.id,
    src: p.src,
    width: p.width,
    height: p.height,
    alt: p.alt,
    caption: p.caption,
    lowRes: p.lowRes,
    blur: p.blur,
    tags: p.tags,
    href: p.flight ? `/flights/${p.flight}` : undefined,
    hrefLabel: p.flight ? `From ${FLIGHT_TITLE[p.flight]}` : undefined,
  }));

  return (
    <>
      <PageHeader
        eyebrow="Photos"
        title={
          <>
            The view from <span className="serif-accent">a very long way up.</span>
          </>
        }
        lead="Photographs from our payload cameras and our launch days. Select any photo to see it large, and use the arrow keys to move along."
        trail={[{ name: "Gallery", href: "/gallery" }]}
        cover="curve-bright-clouds"
        seed={9}
      />
      <Section>
        {items.length === 0 ? (
          <EmptyState title="No photos yet." text="The gallery is being rebuilt. Please check back soon." />
        ) : (
          <GalleryClient items={items} />
        )}
        <p className="mt-12 max-w-2xl text-sm text-faint">
          All photographs are copyrighted to ofto space. Captions describe what you can see; the flight each photo came
          from is linked where we know it.
        </p>
      </Section>
      <CtaBand title="Want to use a photo?" text="Ask first, we are friendly. Say hello and tell us what you have in mind." />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ImageGallery",
          name: "ofto space photo gallery",
          url: absoluteUrl("/gallery"),
          image: GALLERY_PHOTOS.slice(0, 12).map((p) => ({
            "@type": "ImageObject",
            contentUrl: absoluteUrl(p.src),
            caption: p.caption,
            description: p.alt,
            creditText: "ofto space",
            copyrightNotice: "Copyright ofto space",
          })),
        }}
      />
    </>
  );
}
