import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { CrewAvatar } from "@/components/CrewAvatar";
import { CtaBand } from "@/components/CtaBand";
import { CREW } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "The crew",
  description:
    "Meet the ofto space crew: a pilot, an astronomer, a ham radio operator, a software architect and an administrator, all friends who love near-space ballooning.",
  path: "/crew",
});

export default function CrewPage() {
  return (
    <>
      <PageHeader
        eyebrow="The crew"
        title={
          <>
            The people behind <span className="serif-accent">the balloon.</span>
          </>
        }
        lead={`We take pride in being a talented bunch who lead with innovation, engineering, security and flight planning. The group has been flying as ${SITE.formerName} since ${SITE.founded}, when our co-founders started it.`}
        trail={[{ name: "Crew", href: "/crew" }]}
        cover="launch-balloon-suv"
        seed={6}
      />
      <Section>
        <ul className="grid gap-6 lg:grid-cols-3">
          {CREW.map((m) => (
            <li key={m.id} className="panel flex flex-col gap-6 p-7 sm:flex-row sm:items-start md:p-8 lg:flex-col">
              <CrewAvatar name={m.name} photo={m.photo} size="lg" />
              <div>
                <p className="eyebrow mb-2">{m.role}</p>
                <h2 className="display text-3xl">{m.name}</h2>
                <p className="mt-4 text-muted">{m.bio}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand title="Want to join us on a launch day?" text="Say hello. We are always glad to meet other people who look up." />
    </>
  );
}
