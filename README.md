# Extreme Space Adventures

The website for Extreme Space Adventures (a.k.a. Team ESA, and for a while ofto space): a hobby project by a few friends in Salt Lake City, Utah who send helium balloons, cameras and homemade experiments into the stratosphere. Flying since 2009.

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · content as JSON in the repo · deployed on Vercel.

Pages: home, the science (/science), flight log with a page per flight, gallery (filters and lightbox), videos, crew, friends and thanks, about, contact ("say hello"), privacy, plus 404, error, loading and empty states.

## Quick start

Requires Node 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # optional, see "Environment variables"
npm run dev                  # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` / `npm run typecheck` | ESLint and TypeScript |
| `npm run check` | Lint, typecheck and a production build in one go |
| `npm run images` | Rebuild optimised photos from the original exports (see "Images") |
| `npm run check:links` | Crawl a running site, fail on broken links, images, anchors or sitemap entries |
| `npm run check:redirects` | Verify every legacy and host redirect is a single 301 to a live page |
| `npm run screenshots` | Playwright screenshots of every page at mobile, tablet and desktop |

The last three expect a running production server, for example `npm run build && npm start -- -p 3100` and then `BASE_URL=http://localhost:3100 npm run check:links`. The first run of `npm run screenshots` needs `npx playwright install chromium`.

## Environment variables

All are optional. The site builds and runs without any of them.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, sitemap, Open Graph. Defaults to `https://extremespaceadventures.com`. |
| `RESEND_API_KEY` | Enables delivery of the contact form through [Resend](https://resend.com). Without it the form shows an "email us directly" panel with the message pre-filled in a `mailto:` link, so nothing is lost. |
| `CONTACT_TO_EMAIL` | Where messages go. Defaults to `info@extremespaceadventures.com`. |
| `CONTACT_FROM_EMAIL` | Sender, for example `Extreme Space Adventures <hello@extremespaceadventures.com>`. Must be on a domain verified in Resend. Defaults to Resend's `onboarding@resend.dev`, which only delivers to the Resend account owner, so use it for testing only. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Optional [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/). Set both or neither. |

Contact form spam protection that is always on: a hidden honeypot field, a minimum fill time of 3 seconds, a same-origin check, a rate limit (5 messages per 15 minutes per IP, per server instance), and rejection of messages with more than two links. The rate limit is in memory, so Turnstile is the stronger option if spam appears.

## Editing content

Everything lives in `src/content/` as plain JSON.

- `flights/*.json`: one file per log entry (title, date, readout facts, story paragraphs, photo ids, video ids). The `order` field sets the log number. Add a file and the page, sitemap entry, social image and prev/next links appear on the next build.
- `photos.source.json`: every photo with its alt text, caption, tags (`altitude`, `ground`, `crew`), flight, and `lowRes` flag. `photos.generated.json` and `og-covers.json` are generated, do not edit them.
- `videos.json`, `crew.json`, `friends.json`: what they say.
- Site-wide constants (name, email, social links, navigation) are in `src/lib/site.ts`.
- Legacy URL redirects are in `src/lib/redirects.ts`.

## Images

`scripts/prepare-images.mjs` reads the original exports (default location is the project store; override with `SOURCE_IMAGES=/path/to/originals`), applies EXIF rotation, strips all metadata including GPS, caps the long edge at 2600 px, writes `public/photos/*.jpg`, 1200x630 Open Graph covers in `public/og/`, and generates blur placeholders and dimensions. The output is committed, so a normal build does not need the originals. Run `npm run images` only when you add or replace a photo.

Low-resolution originals, which the design works around (shown near natural size on panels, never stretched into a full-bleed cover; the lightbox scales them at most 2x):

| Photo | Size |
| --- | --- |
| `nasa-all-set-to-fly`, `nasa-balloon-filling`, `nasa-box-getting-ready`, `nasa-final-touches` | 144 x 144 |
| `nasa-flight-path` | 640 x 306 |
| `nasa-team-daedalus-box` | 384 x 512 |
| `nasa-voltage-logger-schematic` | 407 x 315 |
| `nasa-chart-horizontal`, `nasa-chart-vertical` | 1021 x 463 |
| `crew-sonali`, `crew-mihir` | about 200 x 200 (shown only as small avatars) |

Better originals of any of these would improve the NASA contest page and the crew page.

## Redirects

Defined in `next.config.ts` from `src/lib/redirects.ts`, all 301, all single hop (verified by `npm run check:redirects`).

Hosts: `www.extremespaceadventures.com`, `ofto.space` and `www.ofto.space` redirect to `https://extremespaceadventures.com`, keeping the path (and mapping old paths first). The canonical host is `extremespaceadventures.com` (no www), which is never redirected to another host, and `*.vercel.app` deployment URLs are not redirected either, so there are no redirect loops.

| Old path | New path |
| --- | --- |
| `/home`, `/home-alt-bedford`, `/cart`, `/checkout` | `/` |
| `/services` and its camera, sensor and experiment pages | `/about#what-we-fly` |
| `/services/drone-photography`, `/services/field-tours`, `/services/we-help-you-diy` | `/about#join-us` |
| `/fly-with-us`, `/take-action` | `/contact` |
| `/pegasus-flights` | `/flights` |
| `/nasa-contest` | `/flights/nasa-student-contest` |
| `/photog-adventures` | `/flights/photog-adventures-flight-uno` |
| `/what-we-do` | `/about` |
| `/ofto-team` | `/crew` |
| `/partners` | `/friends` |
| `/gallery`, `/videos`, `/contact` | unchanged |

## Deploying to Vercel

1. Push this repository to GitHub (`infyslc/extreme-space-adventures`).
2. In Vercel choose Add New, then Project, import the repository. Framework preset is detected as Next.js. Leave build and output settings at their defaults.
3. Under Environment Variables add what you want from the table above (at least `RESEND_API_KEY` and a verified `CONTACT_FROM_EMAIL` if you want the form to send mail). Deploy.
4. Open Analytics for the project and press Enable. The `@vercel/analytics` script is already in the layout, it only reports once this is switched on.
5. Check the `*.vercel.app` URL: click through every page, try the contact form, open a flight page and the gallery lightbox.

### Resend

1. Create a Resend account, then Domains, Add Domain, and add `extremespaceadventures.com` (or a subdomain such as `send.extremespaceadventures.com`).
2. Resend shows DKIM, SPF and return-path records. Add them in Cloudflare as DNS-only records. Only add the records Resend asks for, and do not edit or replace the existing Google Workspace MX and SPF records. If there is already an SPF TXT record, merge Resend's `include:` into it rather than adding a second SPF record.
3. Create an API key, put it in `RESEND_API_KEY`, set `CONTACT_FROM_EMAIL` to an address on the verified domain, redeploy.

## Domain cutover

The canonical domain is `https://extremespaceadventures.com` (no www). `www.extremespaceadventures.com`, `ofto.space` and `www.ofto.space` all redirect to it (see "Redirects"). Email is Google Workspace: do not touch the MX records or any TXT records (SPF, DKIM, DMARC, verification) at any point. Keep the old Squarespace plan active until the new site is live and checked.

1. In Vercel, project Settings, Domains, add `extremespaceadventures.com` and set it as the primary domain. Add `www.extremespaceadventures.com`, `ofto.space` and `www.ofto.space` as well. The host redirects are already in `next.config.ts`, so these can stay as plain domains on the project (or be set to redirect in the Vercel UI, which is equivalent).
2. At GoDaddy, DNS for `extremespaceadventures.com`:
   - `A` record, name `@`, value `216.150.1.1`
   - `CNAME` record, name `www`, value `9382d1e2cbcb633d.vercel-dns-016.com`
   - Keep every existing MX and TXT record for Google Workspace email as is.
3. For `ofto.space` (and `www.ofto.space`), point the apex and `www` at Vercel using the values Vercel shows for the project, so the redirect to the canonical domain keeps working. Leave its MX and TXT records alone. Lower the TTL on the records you change to 300 seconds a day ahead.
4. Wait for Vercel to show a valid configuration for all four domains, then run `BASE_URL=https://extremespaceadventures.com npm run check:links` and check by hand that `https://ofto.space/ofto-team` and `https://www.extremespaceadventures.com/ofto-team` land on `https://extremespaceadventures.com/crew`.
5. In Google Search Console add `extremespaceadventures.com` as a property, submit `https://extremespaceadventures.com/sitemap.xml`, and use Change of Address for `ofto.space` if it is verified there.
6. Update the profile names and links on Facebook and Instagram to the new URL.
7. Once everything has been fine for a week or two, cancel the Squarespace plan. First confirm whether either domain is registered through Squarespace, and transfer the registration if so, since cancelling would not otherwise be safe.

## Accessibility, SEO and privacy notes

- One `h1` per page, skip link, visible `:focus-visible` rings, `aria-current` on navigation, descriptive alt text for every photo, `prefers-reduced-motion` support, a keyboard-operable lightbox built on the native `<dialog>` element (focus trap, Esc to close, arrow keys, swipe on touch).
- Per-page metadata, Open Graph and Twitter images (generated, one per section and per flight), `sitemap.xml`, `robots.txt`, web manifest, JSON-LD (Organization, WebSite, BreadcrumbList, Article, CollectionPage, ImageGallery).
- YouTube embeds load only after a click (privacy-friendly `youtube-nocookie.com`). There are no cookies and no third-party trackers other than Vercel Web Analytics, which is cookie-free.
- `robots.txt` allows all crawlers. Squarespace blocked several AI crawlers by default, so change `src/app/robots.ts` if you want that kept.

## Project layout

```
src/app/            routes, metadata, Open Graph images, API route
src/components/     UI components (lightbox, gallery, contact form, ...)
src/content/        flights, photos, videos, crew, friends (JSON)
src/lib/            site constants, content loaders, SEO, redirects
scripts/            image pipeline, link and redirect checks, screenshots
public/             optimised photos, Open Graph covers, logo
```
