"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, type LenisRef } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isPortalRoute } from "@/config/theme-resolver";
import { useMotionMode } from "./motion-provider";

gsap.registerPlugin(ScrollTrigger);

/**
 * Coordinates Lenis smooth scrolling with GSAP ScrollTrigger on a single RAF
 * ticker for public cinematic pages. Automatically bypassed when reduced motion
 * is selected/requested or inside lightweight management portals.
 * Also restores hash anchor scrolling on client navigation or fresh load.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() ?? "/";
  const { isReduced } = useMotionMode();
  const lenisRef = useRef<LenisRef>(null);

  const shouldEnableLenis = !isReduced && !isPortalRoute(pathname);

  useEffect(() => {
    if (!shouldEnableLenis) return;

    const update = (time: number) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, [shouldEnableLenis]);

  // Smooth anchor scrolling for hash URLs (/#prizes, #mission, etc.)
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash;
      if (!hash || hash.length < 2) return;
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;
      const lenis = lenisRef.current?.lenis;
      if (lenis && !isReduced) {
        lenis.scrollTo(target, { offset: -72, duration: 0.9 });
      } else {
        target.scrollIntoView({ behavior: isReduced ? "auto" : "smooth", block: "start" });
      }
    };

    const t = window.setTimeout(scrollToHash, 80);
    window.addEventListener("hashchange", scrollToHash);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, [pathname, isReduced]);

  if (!shouldEnableLenis) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      ref={lenisRef}
      root
      options={{
        autoRaf: false,
        lerp: 0.09,
        duration: 1.05,
        smoothWheel: true,
        anchors: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
