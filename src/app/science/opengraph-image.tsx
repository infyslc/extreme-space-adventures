import { renderOg } from "@/lib/og";

export const alt = "The science of a high-altitude balloon flight, from Extreme Space Adventures";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOg({ title: "How a balloon gets to the edge of space", kicker: "The science", cover: "pegasus-ii" });
}
