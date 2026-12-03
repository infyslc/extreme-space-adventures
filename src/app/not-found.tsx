import Link from "next/link";
import type { Metadata } from "next";
import { Balloon } from "@/components/Balloon";
import { StarField } from "@/components/StarField";
import { NAV } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80dvh] items-center overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0a1226] via-ink to-void" />
      <div className="absolute inset-0 -z-10 opacity-80">
        <StarField count={110} seed={404} />
      </div>
      <div className="limb-glow absolute inset-x-0 bottom-0 -z-10 h-56 opacity-70" aria-hidden="true" />
      <div className="container-page grid items-center gap-10 py-32 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="eyebrow mb-4">Error 404 · Signal lost</p>
          <h1 className="display text-5xl sm:text-6xl md:text-7xl">
            That page drifted <span className="serif-accent">out of range.</span>
          </h1>
          <p className="lead mt-6">
            The page you wanted is not here. It may have moved when we rebuilt the site, or the link may have a typo.
            Here are some places that definitely exist.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-primary">
              Back to the launch pad
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Tell us about it
            </Link>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-display">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-muted underline decoration-line underline-offset-4 hover:text-teal hover:decoration-teal">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative hidden justify-self-center md:block" aria-hidden="true">
          <div className="absolute inset-0 -z-10 rounded-full bg-teal/10 blur-3xl" />
          <Balloon className="h-80 w-auto animate-drift text-teal" />
        </div>
      </div>
    </section>
  );
}
