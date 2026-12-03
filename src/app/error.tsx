"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Balloon } from "@/components/Balloon";
import { StarField } from "@/components/StarField";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="relative isolate flex min-h-[80dvh] items-center overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#1a0f18] via-ink to-void" />
      <div className="absolute inset-0 -z-10 opacity-70">
        <StarField count={80} seed={500} />
      </div>
      <div className="container-page py-32">
        <Balloon className="mb-6 h-16 w-auto text-ember" />
        <p className="eyebrow mb-4 !text-ember">Something went wrong</p>
        <h1 className="display max-w-3xl text-5xl md:text-6xl">
          The payload <span className="serif-accent !text-ember">went quiet.</span>
        </h1>
        <p className="lead mt-6">
          Something broke on our side while loading this page. It is not you. Try again, and if it keeps happening,
          please let us know.
        </p>
        {error.digest && <p className="mt-4 font-mono text-xs text-faint">Reference: {error.digest}</p>}
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="btn btn-primary">
            Try again
          </button>
          <Link href="/" className="btn btn-ghost">
            Back to the launch pad
          </Link>
          <Link href="/contact" className="btn btn-ghost">
            Report it
          </Link>
        </div>
      </div>
    </section>
  );
}
