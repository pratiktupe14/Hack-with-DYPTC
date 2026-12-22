"use client";

import { Container } from "@/components/shared/container";
import { ParallaxBackground } from "@/components/motion/scroll-primitives";
import { CosmicBackground } from "./cosmic-background";
import { cn } from "@/lib/utils";

export interface CinematicSectionProps {
  id?: string;
  backdrop?: "none" | "subtle" | "cosmic" | "dual";
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
}

export function CinematicSection({
  id,
  backdrop = "none",
  className,
  containerClassName,
  children,
}: CinematicSectionProps) {
  return (
    <section
      id={id}
      className={cn("relative overflow-hidden py-16 sm:py-24", className)}
    >
      {backdrop !== "none" ? (
        <ParallaxBackground range={28}>
          <CosmicBackground variant={backdrop} />
        </ParallaxBackground>
      ) : null}
      <Container className={cn("relative z-10", containerClassName)}>
        {children}
      </Container>
    </section>
  );
}
