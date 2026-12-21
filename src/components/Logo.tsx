import { SITE } from "@/lib/site";

const LOGOS = {
  wordmark: "/brand/extreme-space-adventures-wordmark-dark.svg",
  full: "/brand/extreme-space-adventures-logo-dark.svg",
} as const;

export function Logo({
  variant = "wordmark",
  className = "h-9 w-auto sm:h-11",
  priority = false,
}: {
  variant?: keyof typeof LOGOS;
  className?: string;
  priority?: boolean;
}) {
  return (
    // The logo is a static SVG with outlined text, so it needs no image optimisation.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={LOGOS[variant]}
      alt={SITE.name}
      width={891}
      height={132}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      className={className}
    />
  );
}
