import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  className = "",
  tone = "default",
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  className?: string;
  tone?: "default" | "panel";
}) {
  return (
    <section
      id={id}
      className={`relative py-16 md:py-24 ${tone === "panel" ? "border-y border-line/60 bg-ink" : ""} ${className}`}
    >
      <div className="container-page">
        {(eyebrow || title || lead) && (
          <div className="mb-10 max-w-3xl md:mb-14">
            {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
            {title && <h2 className="display text-3xl sm:text-4xl md:text-[2.75rem]">{title}</h2>}
            {lead && <div className="lead mt-5">{lead}</div>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
