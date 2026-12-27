import { useEffect, useState } from "react";
import API from "@/lib/api";
import { Reveal } from "./Reveal";

const fmt = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n || 0);

export default function ImpactBand() {
  const [live, setLive] = useState({ supporters: 0, pledged_total: 0 });

  useEffect(() => {
    API.get("/community")
      .then((r) => setLive(r.data))
      .catch(() => {});
  }, []);

  const cells = [
    { value: live.supporters.toLocaleString(), label: "Verified supporters", live: true, testid: "impact-supporters" },
    { value: fmt(live.pledged_total), label: "Verified contributions", live: true, testid: "impact-pledged-total" },
    { value: "3", label: "Pillars — Education, Healthcare, Leadership", testid: "impact-pillars" },
    { value: "1", label: "Measure that matters: lives changed", testid: "impact-measure" },
  ];

  return (
    <section
      data-testid="impact-band"
      className="border-y border-border bg-muted/40"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {cells.map((c, i) => (
            <Reveal
              key={c.testid}
              delay={i * 0.08}
              className={`border-border py-12 md:py-16 ${i % 2 === 0 ? "border-r" : "md:border-r"} ${i < 3 ? "md:border-r" : "md:border-r-0"} ${i < 2 ? "border-b md:border-b-0" : ""} pr-6`}
            >
              <p
                data-testid={c.testid}
                className="font-serif text-4xl font-light tracking-tight text-foreground md:text-6xl"
              >
                {c.value}
                {c.live && (
                  <span className="ml-3 inline-block h-2 w-2 animate-pulse rounded-full bg-primary align-middle" />
                )}
              </p>
              <p className="mt-4 max-w-[220px] text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                {c.label}
              </p>
            </Reveal>
          ))}
        </div>
        <p className="border-t border-border py-5 text-[10px] font-light uppercase tracking-[0.2em] text-muted-foreground/70">
          Live counters include only bank transfers verified by the organisation.
        </p>
      </div>
    </section>
  );
}
