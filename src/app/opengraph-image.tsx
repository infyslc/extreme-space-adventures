import { renderOg } from "@/lib/og";

export const alt = "Extreme Space Adventures: helium balloons to the edge of space";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOg({ title: "We send balloons to the edge of space", kicker: "A hobby project since 2009", cover: "home" });
}
