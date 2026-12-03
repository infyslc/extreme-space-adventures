export const CANONICAL_ORIGIN = "https://ofto.space";

/** Old Squarespace URLs -> new URLs. Destinations may carry a #fragment. */
export const LEGACY_REDIRECTS: ReadonlyArray<readonly [string, string]> = [
  ["/home", "/"],
  ["/home-alt-bedford", "/"],
  ["/services", "/about#what-we-fly"],
  ["/services/send-your-own-camera-to-stratosphere", "/about#what-we-fly"],
  ["/services/use-a-tested-esa-camera-for-your-photos", "/about#what-we-fly"],
  ["/services/custom-photography-tour", "/about#what-we-fly"],
  ["/services/sensors-and-loggers", "/about#what-we-fly"],
  ["/services/small-near-space-experiments", "/about#what-we-fly"],
  ["/services/near-space-experiments", "/about#what-we-fly"],
  ["/services/drone-photography", "/about#join-us"],
  ["/services/field-tours", "/about#join-us"],
  ["/services/we-help-you-diy", "/about#join-us"],
  ["/fly-with-us", "/contact"],
  ["/take-action", "/contact"],
  ["/cart", "/"],
  ["/checkout", "/"],
  ["/pegasus-flights", "/flights"],
  ["/nasa-contest", "/flights/nasa-student-contest"],
  ["/photog-adventures", "/flights/photog-adventures-flight-uno"],
  ["/what-we-do", "/about"],
  ["/ofto-team", "/crew"],
  ["/partners", "/friends"],
];

export const ALIAS_HOSTS = [
  "www.ofto.space",
  "extremespaceadventures.com",
  "www.extremespaceadventures.com",
] as const;
