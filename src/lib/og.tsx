import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import covers from "@/content/og-covers.json";

export const OG_SIZE = { width: 1200, height: 630 };

type CoverKey = keyof typeof covers;

async function dataUrl(key: CoverKey) {
  const photoId = covers[key];
  const buf = await readFile(join(process.cwd(), "public", "og", `${photoId}.jpg`));
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

const WORDMARK_HEIGHT = 64;
const WORDMARK_RATIO = 890.99 / 132;

async function wordmarkUrl() {
  const buf = await readFile(join(process.cwd(), "public", "brand", "og-wordmark.png"));
  return `data:image/png;base64,${buf.toString("base64")}`;
}

export async function renderOg({ title, kicker, cover }: { title: string; kicker: string; cover: CoverKey }) {
  const [bg, wordmark] = await Promise.all([dataUrl(cover), wordmarkUrl()]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#03050b", fontFamily: "sans-serif" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bg} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0, width: 1200, height: 630, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background: "linear-gradient(180deg, rgba(3,5,11,0.35) 0%, rgba(3,5,11,0.15) 40%, rgba(3,5,11,0.55) 72%, rgba(3,5,11,0.94) 100%)",
          }}
        />
        <div style={{ position: "absolute", left: 72, right: 72, bottom: 64, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: "#5fd4c8", textShadow: "0 1px 10px rgba(3,5,11,0.85)" }}>{kicker}</div>
          <div style={{ display: "flex", marginTop: 18, fontSize: title.length > 28 ? 68 : 84, fontWeight: 700, lineHeight: 1.05, color: "#ffffff", maxWidth: 1000 }}>
            {title}
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 28, fontSize: 30, color: "#aebbd2" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={wordmark} alt="" width={Math.round(WORDMARK_HEIGHT * WORDMARK_RATIO)} height={WORDMARK_HEIGHT} />
            <span style={{ marginLeft: 28, fontSize: 26, color: "#d3ddef", textShadow: "0 1px 10px rgba(3,5,11,0.85)" }}>extremespaceadventures.com</span>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
