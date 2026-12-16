"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ChevronDown, X } from "lucide-react";
import Image from "next/image";
import { useState, type RefObject } from "react";

import { Button } from "@/components/ui/button";

import type { EventRecord } from "./events-data";

type EventDetailDialogProps = {
  event: EventRecord | null;
  onClose: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
};

export function EventDetailDialog({
  event,
  onClose,
  returnFocusRef,
}: EventDetailDialogProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const reportSections = event?.reportSections ?? (event ? [
    { heading: "Event summary", body: event.description },
  ] : []);

  return (
    <Dialog.Root
      open={event !== null}
      onOpenChange={(open) => {
        if (!open) {
          setIsExpanded(false);
          onClose();
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="event-dialog__overlay" />
        <Dialog.Content
          className="event-dialog"
          data-expanded={isExpanded}
          onCloseAutoFocus={(focusEvent) => {
            if (returnFocusRef.current?.isConnected) {
              focusEvent.preventDefault();
              returnFocusRef.current.focus();
            }
          }}
        >
          {event ? (
            <div
              className={`event-dialog__layout${event.image ? " event-dialog__layout--media" : " event-dialog__layout--text"}`}
            >
              {event.image ? (
                <div className="event-dialog__media">
                  <Image
                    src={event.image.src}
                    alt={event.image.alt}
                    fill
                    sizes="(min-width: 1024px) 32vw, (min-width: 640px) 38vw, 100vw"
                    className={`object-contain p-4 ${event.image.position ?? ""}`}
                  />
                </div>
              ) : null}

              <div className="event-dialog__content">
                <div className="event-dialog__topline">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-border bg-muted px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      {event.tag}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {event.year}
                    </span>
                  </div>
                  <Dialog.Close asChild>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label="Close event details"
                    >
                      <X aria-hidden="true" />
                    </Button>
                  </Dialog.Close>
                </div>

                {event.eyebrow ? (
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {event.eyebrow}
                  </p>
                ) : null}
                <Dialog.Title className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.035em] sm:text-3xl">
                  {event.title}
                </Dialog.Title>
                <Dialog.Description className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                  {event.description}
                </Dialog.Description>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-5">
                  <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    {isExpanded ? "Event report" : "Event details"}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    aria-expanded={isExpanded}
                    aria-controls={`event-report-${event.id}`}
                    onClick={() => setIsExpanded((expanded) => !expanded)}
                  >
                    {isExpanded ? "Collapse report" : "Read event report"}
                    <ChevronDown
                      className={`size-4 transition-transform duration-300${isExpanded ? " rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </Button>
                </div>

                <div
                  id={`event-report-${event.id}`}
                  className="event-dialog__report"
                  aria-hidden={!isExpanded}
                  inert={!isExpanded}
                >
                  <div className="event-dialog__report-inner">
                    {reportSections.map((section) => (
                      <section key={section.heading} className="pt-5">
                        <h3 className="text-sm font-semibold tracking-tight">
                          {section.heading}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {section.body}
                        </p>
                      </section>
                    ))}
                    {event.image ? (
                      <p className="pt-5 text-xs leading-5 text-muted-foreground">
                        The event poster is shown alongside this report.
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
