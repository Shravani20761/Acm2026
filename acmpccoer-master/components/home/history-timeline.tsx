"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";

import { EventDetailDialog } from "./event-detail-dialog";
import { historyMilestones, type EventRecord } from "./events-data";

export function HistoryTimeline() {
  const [selectedMilestone, setSelectedMilestone] = useState<EventRecord | null>(null);
  const returnFocusRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <section id="history" aria-labelledby="history-title" className="relative overflow-hidden border-t border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32">
          <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-20">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">A living chapter</p>
            <h2 id="history-title" className="text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">A history in the making</h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
              One connected story: a chapter founded on curiosity, shaped by learning and carried forward by its community.
            </p>
          </div>

          <ol className="history-timeline mx-auto max-w-5xl" aria-label="ACM x PCCOER chapter milestones">
            {historyMilestones.map((milestone) => (
              <li key={milestone.id} className="history-milestone">
                <div className="history-node" aria-hidden="true"><span /></div>
                <article className="history-card">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-3xl font-medium tracking-[-0.06em] sm:text-4xl">{milestone.year}</span>
                    <span className="rounded-full border border-border px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">{milestone.tag}</span>
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{milestone.eyebrow}</p>
                  <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">{milestone.title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">{milestone.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium">
                    Explore milestone <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                  <button
                    type="button"
                    className="history-card__trigger"
                    aria-label={`Open details for ${milestone.year}: ${milestone.title}`}
                    aria-haspopup="dialog"
                    aria-expanded={selectedMilestone?.id === milestone.id}
                    onClick={(event) => {
                      returnFocusRef.current = event.currentTarget;
                      setSelectedMilestone(milestone);
                    }}
                  />
                </article>
              </li>
            ))}
          </ol>

          <a href="#footer" className="mx-auto mt-12 flex min-h-11 w-fit items-center gap-2 rounded-full px-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:mt-16">
            Continue to ACM x PCCOER <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </div>
      </section>
      <EventDetailDialog
        event={selectedMilestone}
        onClose={() => setSelectedMilestone(null)}
        returnFocusRef={returnFocusRef}
      />
    </>
  );
}
