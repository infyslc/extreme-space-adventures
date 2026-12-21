import { renderOg } from "@/lib/og";

export const alt = "The Extreme Space Adventures crew";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOg({ title: "The crew", kicker: "The people behind the balloon", cover: "crew" });
}
