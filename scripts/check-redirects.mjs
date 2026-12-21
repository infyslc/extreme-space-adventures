// Verifies every legacy redirect and host redirect is a single-hop 301 to a page that returns 200.
// Usage: BASE_URL=http://localhost:3100 node scripts/check-redirects.mjs
import http from "node:http";

const BASE = new URL(process.env.BASE_URL ?? "http://localhost:3100");
const CANONICAL = "https://extremespaceadventures.com";

const LEGACY = {
  "/home": "/",
  "/home-alt-bedford": "/",
  "/services": "/about#what-we-fly",
  "/services/drone-photography": "/about#join-us",
  "/services/field-tours": "/about#join-us",
  "/services/we-help-you-diy": "/about#join-us",
  "/fly-with-us": "/contact",
  "/take-action": "/contact",
  "/cart": "/",
  "/checkout": "/",
  "/pegasus-flights": "/flights",
  "/nasa-contest": "/flights/nasa-student-contest",
  "/photog-adventures": "/flights/photog-adventures-flight-uno",
  "/what-we-do": "/about",
  "/ofto-team": "/crew",
  "/partners": "/friends",
};

function request(path, host) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      { host: BASE.hostname, port: BASE.port, path, method: "GET", headers: host ? { Host: host } : {} },
      (res) => {
        res.resume();
        resolve({ status: res.statusCode, location: res.headers.location });
      },
    );
    req.on("error", reject);
    req.end();
  });
}

const failures = [];
let checked = 0;

function expect(label, got, status, location) {
  checked++;
  const ok = got.status === status && (location === undefined || got.location === location);
  if (!ok) failures.push(`${label}: expected ${status} ${location ?? ""} but got ${got.status} ${got.location ?? ""}`);
}

for (const [from, to] of Object.entries(LEGACY)) {
  const got = await request(from);
  expect(`legacy ${from}`, got, 301, to);
}

for (const host of ["www.extremespaceadventures.com", "ofto.space", "www.ofto.space"]) {
  expect(`${host} /`, await request("/", host), 301, CANONICAL);
  expect(`${host} /gallery`, await request("/gallery", host), 301, `${CANONICAL}/gallery`);
  expect(`${host} legacy /ofto-team`, await request("/ofto-team", host), 301, `${CANONICAL}/crew`);
  expect(`${host} legacy /nasa-contest`, await request("/nasa-contest", host), 301, `${CANONICAL}/flights/nasa-student-contest`);
}

expect("apex /", await request("/", "extremespaceadventures.com"), 200);
expect("apex /gallery", await request("/gallery", "extremespaceadventures.com"), 200);
expect("apex legacy /ofto-team", await request("/ofto-team", "extremespaceadventures.com"), 301, "/crew");

for (const keep of ["/", "/gallery", "/videos", "/contact", "/flights", "/crew", "/friends", "/about", "/privacy"]) {
  expect(`kept ${keep}`, await request(keep), 200);
}

for (const to of new Set(Object.values(LEGACY))) {
  const [path] = to.split("#");
  expect(`target ${path}`, await request(path), 200);
}

console.log(`Checked ${checked} redirect expectations.`);
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log("All redirects resolve in a single hop to live pages.");
