import { notFound } from "next/navigation";
import { FLIGHTS, flightLogNumber, getFlight } from "@/lib/content";
import { renderOg } from "@/lib/og";
import covers from "@/content/og-covers.json";

export const alt = "A flight from the Extreme Space Adventures log";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return FLIGHTS.map((f) => ({ slug: f.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const flight = getFlight(slug);
  if (!flight) notFound();
  const cover = (slug in covers ? slug : "flights") as keyof typeof covers;
  return renderOg({ title: flight.title, kicker: `${flightLogNumber(flight)} · ${flight.dateLabel}`, cover });
}
