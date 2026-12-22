import Link from "next/link";
import { MapPin, Shield } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import {
  DEV_PREVIEW_LINKS,
  LEGAL_LINKS,
  PORTAL_LINKS,
} from "@/config/navigation";
import { Container } from "@/components/shared/container";
import { GlowBorder } from "@/components/motion/glow-border";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { MotionSettings } from "@/components/motion/motion-settings";

const EVENT_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Technology Tracks", href: "/tracks" },
  { label: "Timeline", href: "/timeline" },
  { label: "Event Schedule", href: "/schedule" },
  { label: "Grand Finale", href: "/finale" },
];

const PARTICIPANT_LINKS = [
  { label: "Registration", href: "/register" },
  { label: "Problem Statements", href: "/missions" },
  { label: "Rules & Guidelines", href: "/rules" },
  { label: "Prizes & Rewards", href: "/prizes" },
  { label: "Transportation", href: "/travel" },
  { label: "Facilities", href: "/facilities" },
  { label: "FAQ", href: "/faq" },
];

const PARTNERSHIP_LINKS = [
  { label: "Sponsors", href: "/sponsors" },
  { label: "Become a Sponsor", href: "/become-a-sponsor" },
  { label: "Mentors", href: "/mentors" },
  { label: "Judges", href: "/judges" },
  { label: "Career Opportunities", href: "/careers" },
  { label: "Organizing Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-midnight-navy/92 text-platinum-white">
      <GlowBorder color="var(--theme-accent-primary)" secondaryColor="#FFC96C" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[640px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, var(--theme-accent-primary), transparent 70%)",
        }}
      />
      <Container className="relative z-10 py-14 sm:py-16">
        <ScrollReveal variant="fade-up" duration={0.6}>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-metallic-gold/40 bg-cosmic-purple/20 transition-transform duration-200 group-hover:scale-105 group-hover:border-metallic-gold/80">
                <Shield className="h-5 w-5 text-metallic-gold" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-sm font-bold tracking-[0.12em] uppercase transition-colors group-hover:text-metallic-gold">
                  {EVENT_CONFIG.name}
                </p>
                <p className="font-mono text-[10px] tracking-[0.18em] text-metallic-gold uppercase">
                  {EVENT_CONFIG.edition} · {EVENT_CONFIG.tagline}
                </p>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {EVENT_CONFIG.level} {EVENT_CONFIG.theme} hackathon organized by{" "}
              <span className="text-platinum-white">{EVENT_CONFIG.organizer}</span>.
              Grand Finale: {EVENT_CONFIG.grandFinaleDateLabel} ({EVENT_CONFIG.durationHours}{" "}
              Hours).
            </p>

            <div className="flex items-start gap-2.5 text-xs text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-fire-orange" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-platinum-white/90">{EVENT_CONFIG.institution}</p>
                <p>{EVENT_CONFIG.venue}</p>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-surface-0/60 p-3 text-xs text-muted-foreground">
              <p className="font-mono text-[10px] uppercase tracking-wider text-platinum-white/80">
                Official Contact &amp; Socials
              </p>
              <p className="mt-1">{EVENT_CONFIG.contact.emailLabel}</p>
              <p className="mt-0.5">{EVENT_CONFIG.contact.phoneLabel}</p>
              <p className="mt-0.5">
                Official social media links will be published once approved by E-Cell DYPTC.
              </p>
            </div>
          </div>

          <FooterColumn title="Event" links={EVENT_LINKS} />
          <FooterColumn title="Participants" links={PARTICIPANT_LINKS} />
          <FooterColumn title="Partnerships" links={PARTNERSHIP_LINKS} />
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="link-underline-sweep transition-colors hover:text-platinum-white"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px]">
            <MotionSettings />
            <span className="text-platinum-white/60">Portals (Demo):</span>
            {PORTAL_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="link-underline-sweep transition-colors hover:text-metallic-gold"
              >
                {item.label.replace(" Portal", "").replace(" Dashboard", "")}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 border-t border-border/60 pt-5 text-[11px] leading-relaxed text-muted-foreground/85 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-3xl">{EVENT_CONFIG.disclaimer}</p>
          {process.env.NODE_ENV !== "production" ||
          process.env.NEXT_PUBLIC_ENABLE_DEV_PREVIEWS === "true" ? (
            <div className="flex shrink-0 flex-wrap gap-3 font-mono text-[10px] uppercase tracking-wider">
              {DEV_PREVIEW_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-platinum-white/55 transition-colors hover:text-platinum-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
        </ScrollReveal>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div className="space-y-3">
      <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-metallic-gold">
        {title}
      </h2>
      <ul className="space-y-2 text-sm">
        {links.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="link-underline-sweep inline-block text-muted-foreground transition-colors hover:text-platinum-white"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
