import { ArrowDownRight, ArrowUpRight, CalendarDays, Sparkles } from "lucide-react";

const highlights = [
  {
    number: "01",
    title: "ICPC Guidance Session",
    note: "Competitive programming, guided by an ICPC veteran.",
    year: "2024",
  },
  {
    number: "02",
    title: "Teacher’s Day",
    note: "A day of gratitude for the mentors behind every next step.",
    year: "5 Sep 2024",
  },
  {
    number: "03",
    title: "Code Fiesta",
    note: "A beginner-friendly contest built to challenge and excite.",
    year: "2024",
  },
];

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-title"
      className="relative isolate border-b border-border bg-muted/35"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute -right-32 -top-40 size-[28rem] rounded-full bg-primary/[0.035] blur-3xl" />
        <div className="absolute bottom-0 left-0 h-px w-2/3 bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20 lg:px-10 lg:py-32">
        <div className="flex flex-col justify-between gap-12">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              <Sparkles className="size-4 text-primary" aria-hidden="true" />
              ACM x PCCOER · Chapter milestones
            </p>
            <h1
              id="achievements-title"
              className="max-w-xl text-4xl font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-7xl"
            >
              Progress made <span className="text-muted-foreground">together.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              A chapter grows through shared curiosity, generous mentors and the courage to try. These are a few moments from that journey.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div className="absolute right-5 top-5 text-muted-foreground/60" aria-hidden="true">
              <ArrowUpRight className="size-5" />
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Established</p>
            <div className="mt-2 flex items-end justify-between gap-6">
              <p className="font-mono text-6xl font-medium tracking-[-0.08em] sm:text-8xl">2017</p>
              <p className="max-w-36 pb-2 text-right text-sm leading-6 text-muted-foreground">A student chapter built around computing, collaboration and growth.</p>
            </div>
            <div className="mt-7 h-px bg-gradient-to-r from-primary/45 via-border to-transparent" />
            <p className="mt-4 text-sm font-medium">Where innovation meets passion.</p>
          </div>
        </div>

        <div className="self-end lg:pb-1">
          <div className="mb-5 flex items-end justify-between border-b border-border pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">In good company</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Moments that move us</h2>
            </div>
            <CalendarDays className="mb-1 size-5 text-muted-foreground" aria-hidden="true" />
          </div>
          <ol className="divide-y divide-border">
            {highlights.map((item) => (
              <li key={item.number} className="group grid grid-cols-[2.75rem_1fr_auto] items-center gap-3 py-5 transition-colors sm:grid-cols-[3rem_1fr_auto] sm:gap-5">
                <span className="font-mono text-xs tabular-nums text-muted-foreground/75">{item.number}</span>
                <div>
                  <h3 className="font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-1">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.note}</p>
                </div>
                <span className="whitespace-nowrap font-mono text-[0.68rem] text-muted-foreground sm:text-xs">{item.year}</span>
              </li>
            ))}
          </ol>
          <a href="#events" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            Explore the event archive <ArrowDownRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
