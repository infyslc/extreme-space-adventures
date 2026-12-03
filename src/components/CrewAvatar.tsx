import { Photo } from "./Photo";

export function CrewAvatar({ name, photo, size = "md" }: { name: string; photo: string | null; size?: "sm" | "md" | "lg" }) {
  const dim = size === "sm" ? "h-14 w-14" : size === "lg" ? "h-40 w-40 md:h-44 md:w-44" : "h-24 w-24";
  const text = size === "sm" ? "text-xl" : size === "lg" ? "text-6xl" : "text-4xl";
  const sizes = size === "sm" ? "56px" : size === "lg" ? "176px" : "96px";
  return (
    <div className={`relative ${dim} shrink-0 overflow-hidden rounded-full border-2 border-line bg-panel-2`}>
      {photo ? (
        <Photo id={photo} fill sizes={sizes} alt="" className="object-cover" quality={85} />
      ) : (
        <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-[#16305f] to-ink font-display font-semibold text-teal ${text}`}>
          <span aria-hidden="true">{name.charAt(0)}</span>
        </div>
      )}
    </div>
  );
}
