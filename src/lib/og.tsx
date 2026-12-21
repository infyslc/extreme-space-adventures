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

export async function renderOg({ title, kicker, cover }: { title: string; kicker: string; cover: CoverKey }) {
  const bg = await dataUrl(cover);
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
            background: "linear-gradient(180deg, rgba(3,5,11,0.35) 0%, rgba(3,5,11,0.15) 40%, rgba(3,5,11,0.92) 100%)",
          }}
        />
        <div style={{ position: "absolute", left: 72, right: 72, bottom: 64, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: "#5fd4c8" }}>{kicker}</div>
          <div style={{ display: "flex", marginTop: 18, fontSize: title.length > 28 ? 68 : 84, fontWeight: 700, lineHeight: 1.05, color: "#ffffff", maxWidth: 1000 }}>
            {title}
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 28, fontSize: 30, color: "#aebbd2" }}>
            <svg width="30" height="46" viewBox="0 0 64 96" fill="none" stroke="#5fd4c8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M32 4C16 4 6 17 6 31c0 15 12 28 22 36l-3 6h14l-3-6c10-8 22-21 22-36C58 17 48 4 32 4Z" />
              <path d="M28 73h8M32 73c-3 6 3 9 0 14s2 6 1 8" />
            </svg>
            <span style={{ marginLeft: 16 }}>ofto space · extremespaceadventures.com</span>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
