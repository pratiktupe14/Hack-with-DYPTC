"use client";

import Link from "next/link";
import { ArrowLeft, Compass, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";
import { CINEMATIC_EASE } from "@/config/animations";
import { useMotionMode } from "@/components/providers/motion-provider";
import { ParticleBackground } from "@/components/motion/glow-border";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const { isReduced } = useMotionMode();

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-cosmic-black px-6 text-center text-platinum-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 45% at 50% 42%, rgba(120,81,215,0.22), transparent 68%), radial-gradient(ellipse 46% 36% at 50% 72%, rgba(255,140,50,0.16), transparent 68%)",
        }}
      />
      <ParticleBackground colors={["#7851D7", "#FF8C32", "#FFC96C"]} density={6} />

      <div className="relative z-10 flex max-w-lg flex-col items-center gap-5">
        <motion.div
          initial={isReduced ? false : { scale: 0.78, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
          className="flex h-16 w-16 items-center justify-center rounded-2xl border border-fire-orange/45 bg-fire-orange/12 text-fire-orange shadow-[0_0_32px_rgba(255,140,50,0.25)]"
        >
          <ShieldAlert className="h-8 w-8" aria-hidden="true" />
        </motion.div>

        <motion.p
          initial={isReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: CINEMATIC_EASE }}
          className="font-mono text-xs tracking-[0.28em] text-fire-orange uppercase"
        >
          Signal Lost · Error 404
        </motion.p>

        <motion.h1
          initial={isReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.18, ease: CINEMATIC_EASE }}
          className="font-display text-4xl font-black tracking-tight text-metallic uppercase sm:text-5xl"
        >
          Sector Not Found
        </motion.h1>

        <motion.p
          initial={isReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.28, ease: CINEMATIC_EASE }}
          className="text-sm leading-relaxed text-muted-foreground"
        >
          The requested route does not exist in the current Hack With DYPTC 2027
          frontend deployment. Check the URL or navigate back to Command Base.
        </motion.p>

        <motion.div
          initial={isReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.36, ease: CINEMATIC_EASE }}
          className="flex flex-wrap items-center justify-center gap-3 pt-2"
        >
          <Button asChild variant="cinematic" size="lg">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Return to Command Base
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/about">
              <Compass className="h-4 w-4" aria-hidden="true" />
              Explore Event
            </Link>
          </Button>
        </motion.div>
      </div>
    </main>
  );
}
