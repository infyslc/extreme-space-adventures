import Link from "next/link";
import { Balloon } from "./Balloon";

export function EmptyState({ title, text, href = "/", cta = "Back to the launch pad" }: { title: string; text: string; href?: string; cta?: string }) {
  return (
    <div className="panel px-6 py-16 text-center">
      <Balloon className="mx-auto mb-5 h-14 w-auto text-faint" />
      <p className="display text-2xl">{title}</p>
      <p className="lead mx-auto mt-3">{text}</p>
      <Link href={href} className="btn btn-ghost mt-6">
        {cta}
      </Link>
    </div>
  );
}
