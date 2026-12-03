import { Balloon } from "@/components/Balloon";

export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="min-h-[70dvh]">
      <span className="sr-only">Loading</span>
      <div className="container-page pb-16 pt-36">
        <div className="skeleton mb-5 h-4 w-40 rounded-full" />
        <div className="skeleton mb-4 h-14 w-full max-w-2xl rounded-2xl" />
        <div className="skeleton mb-10 h-14 w-3/4 max-w-xl rounded-2xl" />
        <div className="skeleton mb-12 h-5 w-full max-w-lg rounded-full" />
        <div className="grid gap-6 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="panel overflow-hidden">
              <div className="skeleton aspect-[16/10] w-full !rounded-none" />
              <div className="space-y-3 p-6">
                <div className="skeleton h-3 w-24 rounded-full" />
                <div className="skeleton h-6 w-3/4 rounded-lg" />
                <div className="skeleton h-4 w-full rounded-full" />
              </div>
            </div>
          ))}
        </div>
        <Balloon className="mx-auto mt-14 h-12 w-auto animate-drift text-faint" />
      </div>
    </div>
  );
}
