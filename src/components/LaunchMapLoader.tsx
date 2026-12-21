"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { LaunchSite } from "@/lib/content";

const LaunchMapCanvas = dynamic(() => import("./LaunchMapCanvas"), {
  ssr: false,
  loading: () => <div className="skeleton h-full w-full" aria-hidden="true" />,
});

export function LaunchMapLoader({ sites }: { sites: LaunchSite[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative h-[26rem] overflow-hidden rounded-2xl border border-line bg-panel md:h-[34rem]">
      {near ? <LaunchMapCanvas sites={sites} /> : <div className="skeleton h-full w-full" aria-hidden="true" />}
    </div>
  );
}
