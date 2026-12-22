"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, MapPin } from "lucide-react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { EVENT_CONFIG } from "@/config/event";
import { CINEMATIC_EASE } from "@/lib/animations";
import { useMotionMode } from "@/components/providers/motion-provider";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";

const DUST_PARTICLES: Array<{
  left: string;
  top: string;
  size: string;
  color: string;
  dur: string;
  delay: string;
  driftX: string;
}> = [
  { left: "12%", top: "78%", size: "2px", color: "#A78BFA", dur: "14s", delay: "0s", driftX: "14px" },
  { left: "22%", top: "62%", size: "2.5px", color: "#60A5FA", dur: "17s", delay: "-4s", driftX: "-10px" },
  { left: "34%", top: "84%", size: "1.5px", color: "#C4B5FD", dur: "13s", delay: "-7s", driftX: "18px" },
  { left: "44%", top: "70%", size: "2px", color: "#D8DCE8", dur: "16s", delay: "-2s", driftX: "8px" },
  { left: "49%", top: "88%", size: "3px", color: "#FFC96C", dur: "15s", delay: "-5s", driftX: "-8px" },
  { left: "56%", top: "76%", size: "2px", color: "#FF8C32", dur: "12s", delay: "-3s", driftX: "16px" },
  { left: "66%", top: "82%", size: "2.5px", color: "#FFC96C", dur: "18s", delay: "-9s", driftX: "-14px" },
  { left: "78%", top: "68%", size: "2px", color: "#FF8C32", dur: "14s", delay: "-6s", driftX: "12px" },
  { left: "88%", top: "80%", size: "1.5px", color: "#FDBA74", dur: "16s", delay: "-1s", driftX: "-12px" },
  { left: "28%", top: "48%", size: "1.5px", color: "#818CF8", dur: "19s", delay: "-10s", driftX: "10px" },
  { left: "72%", top: "50%", size: "2px", color: "#FBBF24", dur: "17s", delay: "-8s", driftX: "-16px" },
  { left: "40%", top: "54%", size: "1.5px", color: "#E2E8F0", dur: "20s", delay: "-12s", driftX: "6px" },
];

/**
 * Dual-composition cinematic Avengers hero combining the two user-supplied
 * images seamlessly:
 * - Left:  /assets/images/hero/endgame-hero.webp (1349x1305 cropped, purple/blue)
 * - Right: /assets/images/hero/infinity-war-hero.webp (1125x1285 cropped, orange/gold/red)
 *
 * Zero generic 3D geometry, empty canvas containers, or rectangular card chrome.
 */
export function HomeHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { isReduced: prefersReducedMotion } = useMotionMode();

  // Independent scroll parallax for left & right layers
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const leftScrollY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const rightScrollY = useTransform(scrollYProgress, [0, 1], ["0%", "13%"]);
  const contentScrollY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.25]);

  // Subtle mouse-responsive depth parallax
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 24, mass: 0.6 });

  const leftMouseX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const leftMouseY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const rightMouseX = useTransform(smoothX, [-1, 1], [12, -12]);
  const rightMouseY = useTransform(smoothY, [-1, 1], [-8, 8]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Hack With DYPTC 2027 Hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-cosmic-black pt-20 pb-12 sm:pt-24 sm:pb-16 md:items-center md:pb-20"
    >
      {/* Seamless dual-artwork backdrop layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-cosmic-black">
        {/* LEFT HALF: Avengers Endgame (Purple / Violet / Electric Blue) */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: leftScrollY }}
          className="absolute top-12 left-0 h-[56%] w-[62%] overflow-hidden md:inset-y-0 md:top-0 md:h-full md:w-[62%]"
        >
          <motion.div
            style={prefersReducedMotion ? undefined : { x: leftMouseX, y: leftMouseY }}
            className="relative h-full w-full"
          >
            <div
              className={`relative h-full w-full ${prefersReducedMotion ? "" : "animate-hero-zoom-left"}`}
              style={{
                WebkitMaskImage:
                  "linear-gradient(102deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 58%, rgba(0,0,0,0) 92%), linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 96%)",
                WebkitMaskComposite: "source-in",
                maskImage:
                  "linear-gradient(102deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 58%, rgba(0,0,0,0) 92%), linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 96%)",
                maskComposite: "intersect",
              }}
            >
              <Image
                src="/assets/images/hero/endgame-hero.webp"
                alt="Avengers Endgame ensemble artwork"
                fill
                priority
                sizes="62vw"
                quality={85}
                className="object-cover object-[42%_12%] saturate-[1.06] contrast-[1.04] md:object-[42%_16%]"
              />
            </div>
            {/* Subtle purple/blue side grading */}
            <div
              className="absolute inset-0 mix-blend-screen opacity-28"
              style={{
                background:
                  "radial-gradient(ellipse 68% 72% at 22% 38%, rgba(120,81,215,0.65) 0%, rgba(37,99,235,0.28) 46%, transparent 74%)",
              }}
            />
          </motion.div>
        </motion.div>

        {/* RIGHT HALF: Avengers Infinity War (Fiery Orange / Gold / Red) */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: rightScrollY }}
          className="absolute top-12 right-0 h-[56%] w-[62%] overflow-hidden md:inset-y-0 md:top-0 md:h-full md:w-[62%]"
        >
          <motion.div
            style={prefersReducedMotion ? undefined : { x: rightMouseX, y: rightMouseY }}
            className="relative h-full w-full"
          >
            <div
              className={`relative h-full w-full ${prefersReducedMotion ? "" : "animate-hero-zoom-right"}`}
              style={{
                WebkitMaskImage:
                  "linear-gradient(282deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 58%, rgba(0,0,0,0) 92%), linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 96%)",
                WebkitMaskComposite: "source-in",
                maskImage:
                  "linear-gradient(282deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 58%, rgba(0,0,0,0) 92%), linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 96%)",
                maskComposite: "intersect",
              }}
            >
              <Image
                src="/assets/images/hero/infinity-war-hero.webp"
                alt="Avengers Infinity War ensemble artwork"
                fill
                priority
                sizes="62vw"
                quality={85}
                className="object-cover object-[56%_12%] saturate-[1.08] contrast-[1.05] md:object-[56%_16%]"
              />
            </div>
            {/* Subtle orange/gold side grading */}
            <div
              className="absolute inset-0 mix-blend-screen opacity-28"
              style={{
                background:
                  "radial-gradient(ellipse 68% 72% at 78% 36%, rgba(255,140,50,0.62) 0%, rgba(255,201,108,0.25) 48%, transparent 74%)",
              }}
            />
          </motion.div>
        </motion.div>

        {/* Diagonal purple-to-orange atmospheric center transition (no hard seam) */}
        <div
          className={`absolute inset-0 mix-blend-screen ${prefersReducedMotion ? "opacity-55" : "animate-cosmic-pulse"}`}
          style={{
            background:
              "linear-gradient(106deg, transparent 36%, rgba(120,81,215,0.34) 47%, rgba(255,140,50,0.30) 53%, transparent 64%)",
          }}
        />

        {/* Restrained floating cosmic dust & embers (pure CSS GPU transforms) */}
        <div className="absolute inset-0 overflow-hidden">
          {DUST_PARTICLES.map((p, i) => (
            <span
              key={i}
              className={`absolute rounded-full ${prefersReducedMotion ? "opacity-25" : "animate-ember-drift"}`}
              style={
                {
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size,
                  backgroundColor: p.color,
                  boxShadow: `0 0 8px ${p.color}`,
                  "--drift-dur": p.dur,
                  "--drift-delay": p.delay,
                  "--drift-x": p.driftX,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* Dedicated readability scrims — Mobile puts dark reading stage below faces; Desktop softly vignettes center */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(5,6,16,0.58) 0%, rgba(5,6,16,0.06) 14%, rgba(5,6,16,0.22) 38%, rgba(5,6,16,0.90) 54%, #050610 68%)",
          }}
        />
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "radial-gradient(ellipse 48% 55% at 50% 52%, rgba(5,6,16,0.84) 0%, rgba(5,6,16,0.52) 56%, rgba(5,6,16,0.08) 100%), linear-gradient(180deg, rgba(5,6,16,0.68) 0%, rgba(5,6,16,0.08) 18%, rgba(5,6,16,0.12) 68%, rgba(5,6,16,0.78) 88%, #050610 100%)",
          }}
        />

        {/* Subtle side edge vignette keeping focus pulled inward */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(5,6,16,0.48) 0%, transparent 14%, transparent 86%, rgba(5,6,16,0.48) 100%)",
          }}
        />
      </div>

      {/* Centered Hero Content */}
      <Container className="relative z-10 mt-auto md:mt-0">
        <motion.div
          style={
            prefersReducedMotion ? undefined : { y: contentScrollY, opacity: contentOpacity }
          }
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: CINEMATIC_EASE }}
          className="mx-auto flex max-w-3xl flex-col items-center space-y-4 text-center sm:space-y-5"
        >
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-7 bg-gradient-to-r from-transparent to-cosmic-purple sm:w-10"
            />
            <p className="font-mono text-[11px] font-medium tracking-[0.3em] text-[#D8DCE8] uppercase sm:text-xs">
              {EVENT_CONFIG.organizer} Presents
            </p>
            <span
              aria-hidden="true"
              className="h-px w-7 bg-gradient-to-l from-transparent to-fire-orange sm:w-10"
            />
          </div>

          <h1
            className="font-display text-[2.45rem] leading-[0.98] font-black tracking-[0.04em] text-metallic-silver uppercase sm:text-6xl lg:text-[4.65rem]"
            style={{
              filter: "drop-shadow(0 8px 28px rgba(5, 6, 16, 0.92))",
            }}
          >
            <span className="block">HACK WITH</span>
            <span
              className="mt-1 block bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, #FFFFFF 0%, #D8DCE8 48%, #FFC96C 100%)",
              }}
            >
              DYPTC 2027
            </span>
          </h1>

          <p
            className="font-display text-base font-bold tracking-[0.34em] uppercase sm:text-xl"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #A78BFA 0%, #F4F4F5 50%, #FF8C32 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              filter: "drop-shadow(0 2px 14px rgba(5, 6, 16, 0.9))",
            }}
          >
            {EVENT_CONFIG.tagline}
          </p>

          <p
            className="font-heading text-sm font-medium tracking-[0.08em] text-[#F4F4F5] sm:text-lg"
            style={{ textShadow: "0 2px 12px rgba(5,6,16,0.95)" }}
          >
            {EVENT_CONFIG.level} {EVENT_CONFIG.theme} Hackathon
          </p>

          <div className="flex flex-col items-center gap-1.5 text-xs text-[#D8DCE8] sm:text-sm">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span className="inline-flex items-center gap-1.5 font-heading font-semibold text-[#F4F4F5]">
                <CalendarDays className="h-3.5 w-3.5 text-metallic-gold" aria-hidden="true" />
                {EVENT_CONFIG.grandFinaleDateLabel}
              </span>
              <span aria-hidden="true" className="text-platinum-white/35">|</span>
              <span className="inline-flex items-center gap-1.5 font-heading font-semibold text-[#F4F4F5]">
                <Clock className="h-3.5 w-3.5 text-fire-orange" aria-hidden="true" />
                {EVENT_CONFIG.durationHours} Hours
              </span>
            </div>
            <p className="inline-flex items-center gap-1.5 text-[#D8DCE8]/90">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-fire-orange" aria-hidden="true" />
              <span>D. Y. Patil Technical Campus, Talsande, Kolhapur</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2 sm:pt-3">
            <Button
              asChild
              variant="cinematic"
              size="lg"
              className="border border-metallic-gold/45 shadow-[0_0_24px_rgba(120,81,215,0.28),0_0_18px_rgba(255,140,50,0.20)] hover:border-metallic-gold/80"
            >
              <a href="#mission">
                Explore Hackathon
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-[#D8DCE8]/30 bg-cosmic-black/65 text-[#F4F4F5] backdrop-blur-md hover:border-metallic-gold/60 hover:bg-cosmic-black/80"
            >
              <Link href="/timeline">View Timeline</Link>
            </Button>
          </div>
        </motion.div>
      </Container>

      {/* Seamless cosmic horizon divider fading cleanly into Section 02 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(120,81,215,0.55) 26%, rgba(255,201,108,0.50) 50%, rgba(255,140,50,0.55) 74%, transparent 100%)",
        }}
      />
    </section>
  );
}
