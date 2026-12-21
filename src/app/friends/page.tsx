import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { CtaBand } from "@/components/CtaBand";
import { FRIENDS, photo } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Friends and thanks",
  description:
    "The friends, partners and collaborators who helped Extreme Space Adventures get balloons off the ground, including Photog Adventures, High Altitude Science, Byonics and Vinewave.",
  path: "/friends",
});

export default function FriendsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Friends and thanks"
        title={
          <>
            Nobody launches <span className="serif-accent">a balloon alone.</span>
          </>
        }
        lead="We get a lot done together. Thank you to every partner, supplier and friend for their continued support and for caring about quality as much as we do."
        trail={[{ name: "Friends", href: "/friends" }]}
        cover="sun-over-cloud-layers"
        seed={8}
      />
      <Section eyebrow="Partners" title="Friends of the flights.">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FRIENDS.partners.map((p) => {
            const logo = photo(p.logo);
            const card = (
              <>
                <div
                  className={`flex h-36 items-center justify-center rounded-xl p-6 ${
                    p.plate === "dark" ? "bg-[#161d2b]" : "bg-[#f4f6fa]"
                  }`}
                >
                  <Image
                    src={logo.src}
                    alt={`${p.name} logo`}
                    width={logo.width}
                    height={logo.height}
                    sizes="240px"
                    className="max-h-24 w-auto max-w-full object-contain"
                  />
                </div>
                <p className="display mt-4 text-lg">{p.name}</p>
                {p.note && <p className="mt-1 text-sm text-muted">{p.note}</p>}
              </>
            );
            return (
              <li key={p.name} className="panel p-4">
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="block rounded-xl">
                    {card}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  card
                )}
              </li>
            );
          })}
        </ul>
      </Section>
      <Section tone="panel" eyebrow="And also" title="With thanks to...">
        <ul className="grid gap-5 md:grid-cols-2">
          {FRIENDS.thanks.map((t) => (
            <li key={t.name} className="panel p-7">
              <h3 className="display text-xl">
                {t.href ? (
                  <a href={t.href} target="_blank" rel="noopener noreferrer" className="text-teal underline underline-offset-4 hover:text-white">
                    {t.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  t.name
                )}
              </h3>
              <p className="mt-2 text-muted">{t.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-2xl text-muted">
          Want to build something together, or share a launch? <Link href="/contact" className="text-teal underline underline-offset-4 hover:text-white">Say hello</Link>.
        </p>
      </Section>
      <CtaBand />
    </>
  );
}
