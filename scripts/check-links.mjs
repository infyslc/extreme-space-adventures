// Crawls a running site and fails on any broken internal link, image or hash anchor.
// Usage: BASE_URL=http://localhost:3100 node scripts/check-links.mjs
const BASE = (process.env.BASE_URL ?? "http://localhost:3100").replace(/\/$/, "");

const seen = new Set();
const queue = ["/"];
const failures = [];
const hashes = [];
let pages = 0;

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'");

async function head(path) {
  const res = await fetch(BASE + path, { redirect: "manual" });
  return res.status;
}

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);

  const res = await fetch(BASE + path, { redirect: "manual" });
  if (res.status !== 200) {
    failures.push(`${res.status} ${path}`);
    continue;
  }
  if (!(res.headers.get("content-type") ?? "").includes("text/html")) continue;
  pages++;
  const html = await res.text();

  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => decode(m[1]));
  for (const ref of refs) {
    if (/^(mailto:|tel:|https?:|data:|javascript:)/.test(ref)) {
      if (ref.startsWith(BASE) || ref.startsWith("https://extremespaceadventures.com")) {
        const u = new URL(ref);
        queue.push(u.pathname + u.search);
      }
      continue;
    }
    if (ref.startsWith("#")) {
      if (ref.length > 1 && !ids.has(ref.slice(1))) failures.push(`missing anchor ${ref} on ${path}`);
      continue;
    }
    if (!ref.startsWith("/")) continue;
    const [target, hash] = ref.split("#");
    if (hash) hashes.push({ from: path, target, hash });
    if (!seen.has(target)) queue.push(target);
  }
}

for (const { from, target, hash } of hashes) {
  const html = await (await fetch(BASE + target)).text();
  if (!html.includes(`id="${hash}"`)) failures.push(`missing anchor ${target}#${hash} (linked from ${from})`);
}

const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
for (const m of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const u = new URL(m[1]);
  const status = await head(u.pathname);
  if (status !== 200) failures.push(`${status} sitemap entry ${u.pathname}`);
}

console.log(`Crawled ${pages} pages, ${seen.size} URLs.`);
if (failures.length) {
  console.error(`\n${failures.length} problem(s):\n` + [...new Set(failures)].join("\n"));
  process.exit(1);
}
console.log("No broken internal links, images or anchors.");
