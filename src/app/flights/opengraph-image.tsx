import { renderOg } from "@/lib/og";

export const alt = "The Extreme Space Adventures flight log";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOg({ title: "Flight log", kicker: "Pegasus balloon flights", cover: "flights" });
}
