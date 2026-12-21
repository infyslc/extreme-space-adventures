import { renderOg } from "@/lib/og";

export const alt = "Videos from the Extreme Space Adventures crew";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOg({ title: "Videos", kicker: "Launch footage", cover: "videos" });
}
