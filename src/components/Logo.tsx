import Image from "next/image";

export function Logo({ className = "h-12 w-auto", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/ofto-space-logo-white.png"
      alt="ofto space, fly with us"
      width={2000}
      height={848}
      sizes="240px"
      quality={90}
      priority={priority}
      className={className}
    />
  );
}
