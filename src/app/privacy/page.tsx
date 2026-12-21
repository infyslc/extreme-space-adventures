import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy",
  description:
    "How Extreme Space Adventures handles your data: no accounts, no ad trackers, cookieless analytics, a contact form that emails the crew, and YouTube videos that load only when you press play.",
  path: "/privacy",
});

const ITEMS = [
  {
    title: "The short version",
    body: [
      "This is a hobby site. We do not sell anything, we do not run ads, and we do not build profiles of visitors. We collect as little as we can to keep the site running and to answer you when you write.",
    ],
  },
  {
    title: "The contact form",
    body: [
      "If you use the form on the contact page, we receive the name, email address and message you type. They are sent by email to the crew through Resend, an email delivery service, and are used only to reply to you. The website itself does not keep a database of messages. Messages stay in our inbox until we delete them, and you can ask us to delete yours at any time.",
      "The form includes a hidden field and a timing check to catch spam bots. If a Cloudflare Turnstile challenge is switched on, Cloudflare processes a small amount of browser data to decide whether you are a person.",
    ],
  },
  {
    title: "Analytics",
    body: [
      "We use Vercel Web Analytics to see, in aggregate, which pages are read and roughly where in the world visitors come from. It does not use cookies and it does not track you across other sites.",
    ],
  },
  {
    title: "Videos and YouTube",
    body: [
      "Our videos are hosted on YouTube. Before you press play, the page shows a preview image fetched from YouTube's image servers, which means YouTube can see that your browser requested it. When you press play, the video loads from youtube-nocookie.com, YouTube's privacy-enhanced mode, and Google's own privacy policy applies from that point.",
    ],
  },
  {
    title: "Cookies",
    body: ["The site itself does not set cookies. Third parties you choose to interact with, such as YouTube, may set their own."],
  },
  {
    title: "Links to other sites",
    body: ["We link to friends and partners, to YouTube, Facebook and Instagram. Their sites have their own privacy practices."],
  },
  {
    title: "Your choices",
    body: [
      `To ask what we hold about you, to correct it, or to have it deleted, email ${SITE.email}. We will answer as soon as we can.`,
    ],
  },
  {
    title: "Changes",
    body: ["If we change how the site works, we will update this page. This version was last updated on 2 December 2026."],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy"
        title="Privacy, plainly."
        lead="What this site does with your information, which is not much."
        trail={[{ name: "Privacy", href: "/privacy" }]}
        seed={2}
      />
      <Section>
        <div className="mx-auto max-w-3xl">
          <div className="grid gap-12">
            {ITEMS.map((s) => (
              <section key={s.title} aria-labelledby={`p-${s.title.replace(/\W+/g, "-")}`}>
                <h2 id={`p-${s.title.replace(/\W+/g, "-")}`} className="display mb-4 text-2xl">
                  {s.title}
                </h2>
                <div className="prose-space">
                  {s.body.map((p) => (
                    <p key={p.slice(0, 30)}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <p className="mt-14 border-t border-line pt-6 text-sm text-faint">
            Extreme Space Adventures, {SITE.location}. Contact: <a href={`mailto:${SITE.email}`} className="text-teal underline underline-offset-4 hover:text-white">{SITE.email}</a>
          </p>
        </div>
      </Section>
    </>
  );
}
