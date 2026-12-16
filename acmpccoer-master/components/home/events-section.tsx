"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, Camera, Pause, Play } from "lucide-react";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from "react";

import { Button } from "@/components/ui/button";

import { EventDetailDialog } from "./event-detail-dialog";
import { pastEvents, type EventRecord } from "./events-data";

export function EventsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState<EventRecord | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean | null>(null);
  const touchStartX = useRef<number | null>(null);
  const ignoreSlideClick = useRef(false);
  const returnFocusRef = useRef<HTMLButtonElement>(null);

  const goToRelativeSlide = useCallback((direction: number) => {
    setActiveIndex((current) => (
      (current + direction + pastEvents.length) % pastEvents.length
    ));
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setPrefersReducedMotion(motionPreference.matches);
    const updateVisibility = () => setIsDocumentVisible(document.visibilityState === "visible");

    updateMotionPreference();
    updateVisibility();
    motionPreference.addEventListener("change", updateMotionPreference);
    document.addEventListener("visibilitychange", updateVisibility);

    return () => {
      motionPreference.removeEventListener("change", updateMotionPreference);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (
      isPaused ||
      isHovered ||
      hasFocus ||
      !isDocumentVisible ||
      prefersReducedMotion !== false ||
      selectedEvent
    ) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % pastEvents.length);
    }, 6500);

    return () => window.clearInterval(intervalId);
  }, [
    activeIndex,
    hasFocus,
    isDocumentVisible,
    isHovered,
    isPaused,
    prefersReducedMotion,
    selectedEvent,
  ]);

  const openEvent = (event: EventRecord, trigger: HTMLButtonElement) => {
    returnFocusRef.current = trigger;
    setSelectedEvent(event);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStartX.current = null;

    if (startX === null || endX === undefined) {
      return;
    }

    const distance = endX - startX;
    if (Math.abs(distance) < 48) {
      return;
    }

    ignoreSlideClick.current = true;
    window.setTimeout(() => {
      ignoreSlideClick.current = false;
    }, 400);
    goToRelativeSlide(distance < 0 ? 1 : -1);
  };

  const currentEvent = pastEvents[activeIndex];

  return (
    <section id="events" aria-labelledby="events-title" className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              <Camera className="size-4" aria-hidden="true" />
              From the chapter archive
            </p>
            <h2 id="events-title" className="text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
              A Glimpse of Our Past Events
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
            Ideas take shape when people meet. Revisit the workshops, celebrations and challenges that brought our community together.
          </p>
        </div>

        <div
          className="event-carousel"
          role="region"
          aria-label="Past events slideshow"
          aria-roledescription="carousel"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setHasFocus(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setHasFocus(false);
            }
          }}
        >
          <div
            className="event-carousel__stage"
            onTouchStart={(event) => {
              touchStartX.current = event.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => {
              touchStartX.current = null;
            }}
          >
            {pastEvents.map((event, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={event.id}
                  type="button"
                  className={`event-slide${isActive ? " is-active" : ""}`}
                  aria-hidden={!isActive}
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${pastEvents.length}: ${event.year} ${event.title}. Open event details.`}
                  aria-haspopup="dialog"
                  tabIndex={isActive ? 0 : -1}
                  onClick={(clickEvent) => {
                    if (ignoreSlideClick.current) {
                      ignoreSlideClick.current = false;
                      return;
                    }
                    openEvent(event, clickEvent.currentTarget);
                  }}
                >
                  {event.image ? (
                    <span className="event-slide__media" aria-hidden="true">
                      <Image
                        src={event.image.src}
                        alt=""
                        fill
                        priority={index === 0}
                        sizes="(min-width: 1024px) 42vw, 100vw"
                        className={`object-contain p-3 sm:p-5 ${event.image.position ?? ""}`}
                      />
                    </span>
                  ) : null}
                  <span className="event-slide__copy">
                    <span className="event-slide__metadata">
                      <span className="event-slide__tag">{event.tag}</span>
                      <span className="font-mono text-xs tabular-nums text-muted-foreground">
                        {event.year}
                      </span>
                    </span>
                    <span className="event-slide__title">{event.title}</span>
                    <span className="event-slide__description">{event.description}</span>
                    <span className="event-slide__action">
                      Explore event details
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="event-carousel__toolbar">
            <p className="event-carousel__count" aria-hidden="true">
              <span>{String(activeIndex + 1).padStart(2, "0")}</span>
              <span className="mx-2 text-muted-foreground/60">/</span>
              <span className="text-muted-foreground">{String(pastEvents.length).padStart(2, "0")}</span>
              <span className="ml-3 text-muted-foreground">— {currentEvent.title}</span>
            </p>
            <div
              className="event-carousel__controls"
              role="group"
              aria-label="Slideshow controls"
            >
              {prefersReducedMotion ? (
                <span className="text-xs text-muted-foreground">Autoplay off for reduced motion</span>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  aria-label={isPaused ? "Resume slideshow" : "Pause slideshow"}
                  aria-pressed={isPaused}
                  onClick={() => {
                    if (isPaused) {
                      setHasFocus(false);
                    }
                    setIsPaused((paused) => !paused);
                  }}
                >
                  {isPaused ? (
                    <Play className="size-4" aria-hidden="true" />
                  ) : (
                    <Pause className="size-4" aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">
                    {isPaused ? "Play" : "Pause"}
                  </span>
                </Button>
              )}
              <Button
                type="button"
                variant="outline"
                size="icon-lg"
                className="hidden lg:inline-flex"
                aria-label="Previous event"
                onClick={() => goToRelativeSlide(-1)}
              >
                <ArrowLeft aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon-lg"
                className="hidden lg:inline-flex"
                aria-label="Next event"
                onClick={() => goToRelativeSlide(1)}
              >
                <ArrowRight aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div
            className="event-carousel__pagination"
            role="group"
            aria-label="Choose an event"
          >
            {pastEvents.map((event, index) => (
              <button
                key={event.id}
                type="button"
                aria-label={`Show event ${index + 1}: ${event.year} ${event.title}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => setActiveIndex(index)}
              >
                <span className={index === activeIndex ? "is-active" : ""} />
              </button>
            ))}
          </div>
        </div>
        <p className="mt-5 text-xs leading-5 text-muted-foreground">
          A selection of past chapter events, from the ACM x PCCOER archive.
        </p>
      </div>
      <EventDetailDialog
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        returnFocusRef={returnFocusRef}
      />
    </section>
  );
}
