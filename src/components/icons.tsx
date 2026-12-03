type P = { className?: string };
const base = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const CameraIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M6 16a3 3 0 0 1 3-3h4l2.5-4h17L35 13h4a3 3 0 0 1 3 3v21a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V16Z" />
    <circle cx="24" cy="26" r="8" />
    <circle cx="24" cy="26" r="3" />
  </svg>
);

export const SensorIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M6 34a18 18 0 1 1 36 0" />
    <path d="M24 34l8-12" />
    <circle cx="24" cy="34" r="2.5" />
    <path d="M9 34h3M36 34h3M13.5 21.5l2.2 2.2M34.5 21.5l-2.2 2.2M24 16v3" />
  </svg>
);

export const BoxIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M24 5l16 8v20L24 41 8 33V13l16-8Z" />
    <path d="M8 13l16 8 16-8M24 21v20" />
  </svg>
);

export const RadioIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <circle cx="24" cy="28" r="3" />
    <path d="M24 31v12M16.5 20.5a10.5 10.5 0 0 1 15 0M11 15a18 18 0 0 1 26 0" />
  </svg>
);

export const FieldIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M4 40h40M8 40l9-16 6 9 5-8 12 15" />
    <circle cx="35" cy="12" r="4" />
  </svg>
);

export const DroneIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <rect x="18" y="20" width="12" height="8" rx="2" />
    <path d="M18 22l-8-8M30 22l8-8M18 26l-8 8M30 26l8 8" />
    <circle cx="9" cy="13" r="4" />
    <circle cx="39" cy="13" r="4" />
    <circle cx="9" cy="35" r="4" />
    <circle cx="39" cy="35" r="4" />
  </svg>
);

export const ArrowRight = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
