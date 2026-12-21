import { renderOg } from "@/lib/og";

export const alt = "Say hello to Extreme Space Adventures";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOg({ title: "Say hello", kicker: "Contact the crew", cover: "contact" });
}
