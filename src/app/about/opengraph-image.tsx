import { renderOg } from "@/lib/og";

export const alt = "About Extreme Space Adventures";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOg({ title: "A small crew, a lot of helium", kicker: "About us", cover: "about" });
}
