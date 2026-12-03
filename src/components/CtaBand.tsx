import Link from "next/link";
import { Balloon } from "./Balloon";

export function CtaBand({
  title = "Got a question, an idea, or a balloon of your own?",
  text = "We are a small crew and we love talking about this stuff. Say hello and we will get back to you.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="limb-glow absolute inset-x-0 bottom-0 h-full opacity-70" aria-hidden="true" />
      <div className="container-page relative">
        <div className="panel relative overflow-hidden px-6 py-12 text-center md:px-16 md:py-16">
          <Balloon className="mx-auto mb-6 h-14 w-auto animate-drift text-teal" />
          <h2 className="display mx-auto max-w-2xl text-3xl md:text-4xl">{title}</h2>
          <p className="lead mx-auto mt-4">{text}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact" className="btn btn-primary">
              Say hello
            </Link>
            <Link href="/flights" className="btn btn-ghost">
              Read the flight log
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
