import { Balloon } from "./Balloon";
import { StarField } from "./StarField";

const TOP_FT = 335000;

const MARKS = [
  { ft: 29032, label: "Mount Everest", detail: "29,032 ft", nudge: 22 },
  { ft: 35000, label: "Airliner cruise", detail: "about 35,000 ft", nudge: 0 },
  { ft: 63000, label: "Armstrong limit", detail: "about 63,000 ft", nudge: 0 },
  { ft: 108000, label: "Pegasus II", detail: "108,000 ft", nudge: 0, highlight: true },
  { ft: 328084, label: "Kármán line", detail: "100 km, the usual edge of space", nudge: 0 },
] as const;

export function AltitudeLadder() {
  return (
    <figure className="relative">
      <div
        className="relative h-[36rem] overflow-hidden rounded-3xl border border-line md:h-[34rem]"
        role="img"
        aria-label="A vertical scale of altitude. Mount Everest is at 29,032 feet, airliners cruise at about 35,000 feet, the Armstrong limit is about 63,000 feet, Pegasus II reached 108,000 feet, and the Kármán line at 100 kilometres is about 328,000 feet."
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#1b4a78] via-[#0a1630] to-void" />
        <div className="absolute inset-0 opacity-80">
          <StarField count={60} seed={21} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-void/50" />
        <div className="absolute bottom-0 left-8 top-0 w-px bg-gradient-to-t from-teal/70 via-sky/40 to-transparent md:left-12" />

        {MARKS.map((m) => {
          const pct = 7 + (m.ft / TOP_FT) * 86;
          const highlight = "highlight" in m && m.highlight;
          return (
            <div
              key={m.label}
              className="absolute left-0 right-0"
              style={{ bottom: `${pct}%` }}
              aria-hidden="true"
            >
              <div className="relative flex items-center" style={{ transform: "translateY(50%)" }}>
                <span
                  className={`absolute left-8 h-px w-6 md:left-12 md:w-10 ${highlight ? "bg-sun" : "bg-teal/60"}`}
                  aria-hidden="true"
                />
                <span
                  className={`absolute left-[1.9rem] h-2.5 w-2.5 rounded-full md:left-[2.9rem] ${
                    highlight ? "bg-sun shadow-[0_0_20px_4px_rgb(255_179_107/0.6)]" : "bg-teal"
                  }`}
                />
                <div
                  className="ml-[4.25rem] flex flex-wrap items-baseline gap-x-3 gap-y-0 md:ml-[6.25rem]"
                  style={{ transform: `translateY(${m.nudge}px)` }}
                >
                  {highlight && <Balloon className="h-7 w-auto self-center text-sun" />}
                  <span className={`font-display text-base font-semibold md:text-lg ${highlight ? "text-sun" : "text-white"}`}>
                    {m.label}
                  </span>
                  <span className="font-mono text-xs text-muted md:text-sm">{m.detail}</span>
                </div>
              </div>
            </div>
          );
        })}
        <div className="absolute bottom-3 left-8 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-faint md:left-12">
          Sea level
        </div>
      </div>
      <figcaption className="mt-4 text-sm text-faint">
        Scale is linear. Reference altitudes are approximate; Pegasus II is from our own flight log. A balloon never quite
        reaches the Kármán line, so we call this the edge of space, or near space. The stratosphere starts well below it, at around 33,000 to 50,000 feet depending on latitude and season, so a flight to 80,000 feet or more is well inside it.
      </figcaption>
    </figure>
  );
}
