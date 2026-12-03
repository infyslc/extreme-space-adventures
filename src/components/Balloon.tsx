export function Balloon({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 64 96"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d="M32 4C16 4 6 17 6 31c0 15 12 28 22 36l-3 6h14l-3-6c10-8 22-21 22-36C58 17 48 4 32 4Z" />
      <path d="M28 73h8M32 73c-3 6 3 9 0 14s2 6 1 8" />
    </svg>
  );
}
