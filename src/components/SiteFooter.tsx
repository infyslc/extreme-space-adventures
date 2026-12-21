import Link from "next/link";
import { Logo } from "./Logo";
import { NAV, SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-line/70 bg-ink">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo variant="full" className="h-auto w-full max-w-[24rem]" />
          <p className="mt-5 max-w-sm text-[0.975rem] text-muted">
            A hobby project from a few friends in {SITE.location} who love space, helium balloons and cheap, clever
            engineering. Flying since {SITE.founded}, also known as {SITE.shortName}.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="eyebrow mb-4">Explore</h2>
          <ul className="grid gap-2.5">
            {[...NAV, { href: "/contact", label: "Say hello" }, { href: "/privacy", label: "Privacy" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted underline-offset-4 transition-colors hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow mb-4">Find us</h2>
          <ul className="grid gap-2.5 text-muted">
            <li>
              <a href={`mailto:${SITE.email}`} className="underline-offset-4 transition-colors hover:text-white hover:underline">
                {SITE.email}
              </a>
            </li>
            {SITE.social.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} (opens in a new tab)`}
                  className="underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line/60">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>All website photographs are copyrighted to {SITE.legalName}.</p>
          <p>
            © {SITE.founded}–{new Date().getFullYear()} {SITE.legalName}
          </p>
        </div>
      </div>
    </footer>
  );
}
