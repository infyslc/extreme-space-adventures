import photosSource from "@/content/photos.source.json";
import photosGenerated from "@/content/photos.generated.json";
import videosJson from "@/content/videos.json";
import crewJson from "@/content/crew.json";
import friendsJson from "@/content/friends.json";
import pegasusI from "@/content/flights/pegasus-i.json";
import pegasusII from "@/content/flights/pegasus-ii.json";
import pegasusIII from "@/content/flights/pegasus-iii.json";
import nasa from "@/content/flights/nasa-student-contest.json";
import photog from "@/content/flights/photog-adventures-flight-uno.json";

export type PhotoTag = "altitude" | "ground" | "crew" | "map" | "data" | "portrait" | "logo";

export type Photo = {
  id: string;
  src: string;
  width: number;
  height: number;
  blur: string;
  alt: string;
  caption: string;
  tags: PhotoTag[];
  flight: string | null;
  lowRes: boolean;
};

type Generated = Record<string, { src: string; width: number; height: number; blur: string }>;

const generated = photosGenerated as Generated;

export const PHOTOS: Record<string, Photo> = Object.fromEntries(
  (photosSource as Array<Omit<Photo, "src" | "width" | "height" | "blur" | "lowRes"> & { lowRes?: boolean }>).map((p) => {
    const g = generated[p.id];
    if (!g) throw new Error(`Photo ${p.id} missing from photos.generated.json. Run npm run images.`);
    return [
      p.id,
      {
        ...p,
        tags: p.tags as PhotoTag[],
        ...g,
        lowRes: Boolean(p.lowRes) || Math.max(g.width, g.height) < 1000,
      } satisfies Photo,
    ];
  }),
);

export function photo(id: string): Photo {
  const p = PHOTOS[id];
  if (!p) throw new Error(`Unknown photo: ${id}`);
  return p;
}

export type Video = {
  id: string;
  title: string;
  channel: string;
  description: string;
  flight: string | null;
};
export const VIDEOS = videosJson as Video[];

export type Flight = {
  slug: string;
  order: number;
  title: string;
  kicker: string;
  summary: string;
  dateLabel: string;
  year: number | null;
  cover: string | null;
  readout: { label: string; value: string }[];
  story: string[];
  photosTitle?: string;
  photos: string[];
  videos: string[];
  links: { label: string; href: string }[];
};

export const FLIGHTS: Flight[] = ([pegasusI, pegasusII, pegasusIII, nasa, photog] as Flight[]).sort(
  (a, b) => a.order - b.order,
);

export function getFlight(slug: string) {
  return FLIGHTS.find((f) => f.slug === slug);
}

export function flightNeighbours(slug: string) {
  const i = FLIGHTS.findIndex((f) => f.slug === slug);
  return { prev: i > 0 ? FLIGHTS[i - 1] : null, next: i >= 0 && i < FLIGHTS.length - 1 ? FLIGHTS[i + 1] : null };
}

export function flightLogNumber(f: Flight) {
  return `LOG ${String(f.order).padStart(2, "0")}`;
}

export function getVideo(id: string) {
  return VIDEOS.find((v) => v.id === id);
}

export type CrewMember = { id: string; name: string; role: string; photo: string | null; bio: string };
export const CREW = crewJson as CrewMember[];

export type Partner = { name: string; logo: string; href: string | null; plate: "light" | "dark"; note: string | null };
export const FRIENDS = friendsJson as {
  partners: Partner[];
  thanks: { name: string; href: string | null; text: string }[];
};

const galleryPool = Object.values(PHOTOS).filter(
  (p) => !p.lowRes && p.tags.some((t) => t === "altitude" || t === "ground" || t === "crew"),
);
export const GALLERY_PHOTOS: Photo[] = [
  ...galleryPool.filter((p) => p.tags.includes("altitude")),
  ...galleryPool.filter((p) => !p.tags.includes("altitude")),
];

export const FLIGHT_TITLE: Record<string, string> = Object.fromEntries(FLIGHTS.map((f) => [f.slug, f.title]));

import launchesJson from "@/content/launches.json";

export type Launch = {
  order: number;
  project?: string;
  note?: string;
  year?: string;
  altitude?: string;
  landing?: string;
  flight?: string;
  landingPoint?: { label: string; lat: number; lon: number; exact?: boolean };
};
export type LaunchSite = {
  id: string;
  name: string;
  lat: number;
  lon: number;
  approximate: boolean;
  radiusMiles?: number;
  summary: string;
  launches: Launch[];
};
export const LAUNCH_SITES = launchesJson.sites as LaunchSite[];
export const LAUNCHES_IN_ORDER = LAUNCH_SITES.flatMap((site) => site.launches.map((launch) => ({ site, launch }))).sort(
  (a, b) => a.launch.order - b.launch.order,
);
export const LAUNCHES_UNPLACED = launchesJson.unplaced;
