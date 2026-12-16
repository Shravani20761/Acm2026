import Image from "next/image";
import { ArrowUpRight, Instagram, Linkedin, Mail, MapPin, Youtube } from "lucide-react";

const chapterLinks = [
  { href: "#top", label: "Home" },
  { href: "#achievements", label: "Chapter milestones" },
  { href: "#events", label: "Past events" },
  { href: "#history", label: "Our history" },
];

const partnerLinks = [
  { href: "https://www.acm.org/", label: "ACM" },
  { href: "https://india.acm.org/", label: "ACM India" },
  { href: "https://dl.acm.org/", label: "ACM Digital Library" },
  { href: "https://www.pccoer.com/", label: "PCCOER" },
];

const socialLinks = [
  { href: "https://www.linkedin.com/company/pccoer-acm-student-chapter/", label: "LinkedIn", icon: Linkedin },
  { href: "https://x.com/acmpccoer", label: "X", icon: null },
  { href: "https://www.instagram.com/pccoeracm/", label: "Instagram", icon: Instagram },
  { href: "https://www.youtube.com/@acmpccoer", label: "YouTube", icon: Youtube },
];

export function SiteFooter() {
  return (
    <footer id="footer" className="relative overflow-hidden bg-foreground text-background">
      <div className="h-px bg-gradient-to-r from-transparent via-background/45 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -top-64 size-[34rem] rounded-full border border-background/[0.07]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 -top-44 size-[24rem] rounded-full border border-background/[0.06]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 pb-7 pt-14 sm:px-8 sm:pt-20 lg:px-10">
        <div className="grid gap-12 border-b border-background/15 pb-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.8fr_1fr] lg:gap-10 lg:pb-16">
          <div className="max-w-sm">
            <a href="#top" className="inline-flex rounded-xl bg-background p-2 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/60">
              <Image src="/logo.png" alt="ACM x PCCOER Student Chapter" width={150} height={75} className="h-[3.75rem] w-auto object-contain" />
            </a>
            <p className="mt-5 text-sm leading-6 text-background/70">
              Where innovation meets passion, and coding drives change.
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.16em] text-background/50">Established 2017</p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-background/55">Explore</h2>
            <ul className="mt-5 space-y-3">
              {chapterLinks.map((link) => (
                <li key={link.href}><a href={link.href} className="inline-flex min-h-8 items-center text-sm text-background/80 transition-colors hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/60">{link.label}</a></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="ACM and college links">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-background/55">Useful links</h2>
            <ul className="mt-5 space-y-3">
              {partnerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noreferrer" className="group inline-flex min-h-8 items-center gap-1.5 text-sm text-background/80 transition-colors hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/60">
                    {link.label}<ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-70" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-background/55">Contact & follow</h2>
            <a href="mailto:acm@pccoer.in" className="mt-5 inline-flex min-h-8 items-center gap-2 text-sm text-background/80 transition-colors hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/60">
              <Mail className="size-4 shrink-0" aria-hidden="true" />acm@pccoer.in
            </a>
            <p className="mt-4 flex gap-2 text-sm leading-6 text-background/65">
              <MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" />
              <span>Plot No. B, Sector no. 110, Gate no.1, Laxminagar, Ravet, Haveli, Pune, Pimpri-Chinchwad, Maharashtra 412101</span>
            </p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Social media">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid size-10 place-items-center rounded-full border border-background/20 text-background/80 transition-all hover:-translate-y-0.5 hover:border-background/60 hover:bg-background/10 hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/60">
                    {Icon ? <Icon className="size-4" aria-hidden="true" /> : <span className="font-semibold" aria-hidden="true">X</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-background/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ACM x PCCOER Student Chapter</p>
          <p>Designed and Developed by the Web Team @ ACM x PCCOER Student Chapter</p>
        </div>
      </div>
    </footer>
  );
}
