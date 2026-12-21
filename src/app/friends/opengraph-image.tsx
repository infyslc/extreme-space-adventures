import { renderOg } from "@/lib/og";

export const alt = "Friends and partners of Extreme Space Adventures";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOg({ title: "Friends and thanks", kicker: "Nobody launches alone", cover: "friends" });
}
