import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { StarField } from "./StarField";
import { Photo } from "./Photo";

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  trail: Crumb[];
  cover?: string | null;
  seed?: number;
  children?: ReactNode;
};

export function PageHeader({ eyebrow, title, lead, trail, cover, seed = 3, children }: Props) {
  return (
    <header className="relative isolate overflow-hidden border-b border-line/60">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0a1226] via-ink to-void" />
      {cover && (
        <div className="absolute inset-0 -z-10">
          <Photo id={cover} fill sizes="100vw" className="object-cover opacity-70" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-void/90 via-void/55 to-void" />
        </div>
      )}
      <div className="absolute inset-0 -z-10 opacity-70">
        <StarField count={70} seed={seed} />
      </div>
      <div className="limb-glow absolute inset-x-0 bottom-0 -z-10 h-40 opacity-60" aria-hidden="true" />
      <div className="container-page pb-14 pt-32 md:pb-20 md:pt-40">
        <Breadcrumbs trail={trail} />
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h1 className="display text-4xl sm:text-5xl md:text-6xl">{title}</h1>
        {lead && <div className="lead mt-6">{lead}</div>}
        {children}
      </div>
    </header>
  );
}
