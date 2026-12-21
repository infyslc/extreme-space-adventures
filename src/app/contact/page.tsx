import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Say hello",
  description:
    "Get in touch with the Extreme Space Adventures crew in Salt Lake City, Utah. Questions about a flight, a photo or a balloon of your own are all welcome.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Say <span className="serif-accent">hello.</span>
          </>
        }
        lead="Questions about a flight, a photo, or a balloon of your own? We are a small hobby crew and we are always happy to talk space."
        trail={[{ name: "Say hello", href: "/contact" }]}
        cover="blue-haze-over-mountains"
        seed={14}
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
          <ContactForm />
          <aside className="grid content-start gap-6">
            <div className="panel p-7">
              <h2 className="eyebrow mb-3">Email</h2>
              <a href={`mailto:${SITE.email}`} className="break-all font-display text-xl text-white underline decoration-teal underline-offset-4 hover:text-teal">
                {SITE.email}
              </a>
              <p className="mt-3 text-sm text-faint">Prefer your own email app? Write to us directly.</p>
            </div>
            <div className="panel p-7">
              <h2 className="eyebrow mb-3">Where we are</h2>
              <p className="font-display text-xl text-white">{SITE.location}</p>
              <p className="mt-3 text-sm text-faint">
                Launches happen wherever the wind and the landscape agree. So far that has meant Utah, Nevada and Colorado.
              </p>
            </div>
            <div className="panel p-7">
              <h2 className="eyebrow mb-3">Follow along</h2>
              <ul className="grid gap-2 text-muted">
                {SITE.social.map((s) => (
                  <li key={s.name}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-teal underline underline-offset-4 hover:text-white">
                      {s.name}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    <span className="text-faint"> · {s.label.replace(/ on .*/, "")}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
