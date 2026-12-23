export const SITE = {
  name: "Extreme Space Adventures",
  legalName: "Extreme Space Adventures",
  shortName: "Team ESA",
  formerNames: ["Extreme Space Adventures"],
  tagline: "Helium balloons into the stratosphere",
  description:
    "A small crew of space enthusiasts in Salt Lake City, Utah, sending helium balloons, cameras and homemade experiments to the edge of space since 2009.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://extremespaceadventures.com").replace(/\/$/, ""),
  email: "info@extremespaceadventures.com",
  location: "Salt Lake City, Utah",
  founded: 2009,
  social: [
    {
      name: "Facebook",
      label: "eXtreme Space Adventures on Facebook",
      href: "https://www.facebook.com/profile.php?id=1266941900030284",
    },
    {
      name: "Instagram",
      label: "@xtrmeadventures on Instagram",
      href: "https://instagram.com/xtrmeadventures",
    },
  ],
} as const;

export const UTAH_FIRST = {
  claim: "The first group in Utah to launch this kind of amateur high-altitude balloon flight.",
  short: "Utah's first to fly this high",
  label: "Utah's first to fly this high: the first group in Utah to launch this kind of balloon flight. Read how on the science page.",
  href: "/science#utah-first",
} as const;

export const NAV = [
  { href: "/flights", label: "Flights" },
  { href: "/science", label: "The Science" },
  { href: "/gallery", label: "Gallery" },
  { href: "/videos", label: "Videos" },
  { href: "/crew", label: "Crew" },
  { href: "/friends", label: "Friends" },
  { href: "/about", label: "About" },
] as const;

export function absoluteUrl(path = "/") {
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}
