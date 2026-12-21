import { renderOg } from "@/lib/og";

export const alt = "Photos from the Extreme Space Adventures balloon flights";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOg({ title: "Gallery", kicker: "Photos from up there", cover: "gallery" });
}
