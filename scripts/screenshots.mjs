// Usage: BASE_URL=http://localhost:3000 OUT=./shots node scripts/screenshots.mjs
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const OUT = process.env.OUT || "./screenshots";
fs.mkdirSync(OUT, { recursive: true });

const PAGES = [
  ["home", "/"],
  ["flights", "/flights"],
  ["flight-pegasus-i", "/flights/pegasus-i"],
  ["flight-pegasus-ii", "/flights/pegasus-ii"],
  ["flight-pegasus-iii", "/flights/pegasus-iii"],
  ["flight-nasa-student-contest", "/flights/nasa-student-contest"],
  ["flight-photog-adventures", "/flights/photog-adventures-flight-uno"],
  ["science", "/science"],
  ["gallery", "/gallery"],
  ["videos", "/videos"],
  ["crew", "/crew"],
  ["friends", "/friends"],
  ["about", "/about"],
  ["contact", "/contact"],
  ["privacy", "/privacy"],
  ["404", "/this-page-does-not-exist"],
];
const VIEWPORTS = [
  ["mobile", { width: 390, height: 844 }],
  ["tablet", { width: 820, height: 1180 }],
  ["desktop", { width: 1440, height: 900 }],
];

async function settle(page) {
  await page.waitForLoadState("networkidle").catch(() => {});
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 500) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.waitForTimeout(700);
}

const browser = await chromium.launch();
for (const [vname, viewport] of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: vname === "desktop" ? 1 : 2 });
  const page = await ctx.newPage();
  const problems = [];
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const t = m.text();
    if (t.includes("_vercel/insights") || t.includes("status of 404")) return;
    problems.push(`console: ${t}`);
  });
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  for (const [name, url] of PAGES) {
    const res = await page.goto(BASE + url, { waitUntil: "domcontentloaded" });
    await settle(page);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 0) problems.push(`${name}@${vname}: horizontal overflow ${overflow}px`);
    await page.screenshot({ path: path.join(OUT, `${name}-${vname}.jpg`), fullPage: true, type: "jpeg", quality: 72 });
    console.log(vname, name, res?.status());
  }
  if (problems.length) console.log("PROBLEMS", vname, problems);

  if (vname !== "tablet") {
    await page.goto(BASE + "/gallery");
    await settle(page);
    await page.locator("ul button").first().click();
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(OUT, `state-gallery-lightbox-${vname}.jpg`), type: "jpeg", quality: 80 });
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(600);
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Launch days" }).click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(OUT, `state-gallery-filtered-${vname}.jpg`), type: "jpeg", quality: 72 });

    await page.goto(BASE + "/contact");
    await settle(page);
    await page.getByRole("button", { name: "Send message" }).click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT, `state-contact-validation-${vname}.jpg`), fullPage: true, type: "jpeg", quality: 72 });

    await page.goto(BASE + "/contact");
    await settle(page);
    await page.getByLabel("Your name").fill("Ada Lovelace");
    await page.getByLabel("Your email").fill("ada@example.com");
    await page.getByLabel("What is on your mind?").fill("Hello from the test suite, how high did Pegasus II go?");
    await page.waitForTimeout(3300);
    await page.getByRole("button", { name: "Send message" }).click();
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(OUT, `state-contact-fallback-${vname}.jpg`), type: "jpeg", quality: 72 });
  }
  if (vname === "mobile") {
    await page.goto(BASE + "/");
    await settle(page);
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT, "state-mobile-menu.jpg"), type: "jpeg", quality: 80 });
  }
  if (vname === "desktop") {
    await page.goto(BASE + "/flights/pegasus-ii");
    await settle(page);
    await page.getByRole("button", { name: /^Play video/ }).first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(OUT, "state-flight-video-facade-desktop.jpg"), type: "jpeg", quality: 72 });
    await page.goto(BASE + "/");
    await page.keyboard.press("Tab");
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT, "state-skip-link-focus-desktop.jpg"), clip: { x: 0, y: 0, width: 1440, height: 160 }, type: "jpeg", quality: 80 });
  }
  await ctx.close();
}
await browser.close();
