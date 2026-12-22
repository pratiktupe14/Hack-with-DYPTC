"use client";

import { useMemo } from "react";
import { getCharacterEffectPreset } from "@/config/animations";
import { useMotionMode } from "@/components/providers/motion-provider";
import { cn } from "@/lib/utils";

export interface CharacterEffectsProps {
  themeId: string;
  className?: string;
}

const PARTICLE_SLOTS = [
  { left: "9%", top: "78%", size: "3px", dur: "8.2s", delay: "0s", x: "10px", mobile: true },
  { left: "22%", top: "86%", size: "2px", dur: "10.1s", delay: "-3s", x: "-8px", mobile: false },
  { left: "36%", top: "82%", size: "2.5px", dur: "9.4s", delay: "-5s", x: "12px", mobile: true },
  { left: "51%", top: "88%", size: "2px", dur: "11s", delay: "-1.8s", x: "-10px", mobile: false },
  { left: "65%", top: "80%", size: "3px", dur: "8.8s", delay: "-4.2s", x: "9px", mobile: true },
  { left: "78%", top: "84%", size: "2px", dur: "10.6s", delay: "-2.5s", x: "-11px", mobile: false },
  { left: "89%", top: "74%", size: "2.5px", dur: "9.1s", delay: "-6s", x: "8px", mobile: true },
  { left: "15%", top: "64%", size: "2px", dur: "11.5s", delay: "-7s", x: "12px", mobile: false },
  { left: "72%", top: "66%", size: "2px", dur: "10.4s", delay: "-3.8s", x: "-9px", mobile: false },
  { left: "44%", top: "72%", size: "2px", dur: "9.8s", delay: "-4.6s", x: "7px", mobile: false },
];

/**
 * Distinct, restrained GPU-only character ambient visual effects.
 * - Zero generic 3D cubes, zero heavy canvas loops, zero face obstruction.
 * - Always `pointer-events-none`.
 * - Respects Full / Balanced / Reduced motion modes and pauses on hidden tab.
 */
export function CharacterEffects({ themeId, className }: CharacterEffectsProps) {
  const { isReduced, isBalanced } = useMotionMode();
  const preset = useMemo(() => getCharacterEffectPreset(themeId), [themeId]);

  if (isReduced) return null;

  const limit = isBalanced
    ? Math.max(2, Math.floor(preset.desktopParticles / 2))
    : preset.desktopParticles;
  const particles = PARTICLE_SLOTS.slice(0, limit);

  return (
    <div
      aria-hidden="true"
      data-effect-family={preset.family}
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {/* Iron Man: arc reactor cyan radial glow + subtle HUD scan line */}
      {preset.family === "iron-man" ? (
        <>
          <div
            className="animate-cosmic-pulse absolute inset-0 opacity-35"
            style={{
              background:
                "radial-gradient(ellipse 30% 24% at 18% 72%, rgba(56,189,248,0.28), transparent 72%), radial-gradient(ellipse 32% 26% at 84% 70%, rgba(251,191,36,0.20), transparent 72%)",
            }}
          />
          {!isBalanced ? (
            <div
              className="animate-scan-line-v absolute inset-x-0 h-px opacity-30"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.75) 50%, transparent 100%)",
              }}
            />
          ) : null}
        </>
      ) : null}

      {/* Thor: storm electric blue ambient lightning pulse + energy streaks */}
      {preset.family === "thor" ? (
        <div
          className="animate-thor-lightning absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 38% 42% at 18% 22%, rgba(103,232,249,0.28), transparent 70%), radial-gradient(ellipse 34% 38% at 54% 18%, rgba(0,191,255,0.24), transparent 68%), radial-gradient(ellipse 30% 34% at 86% 24%, rgba(124,58,237,0.22), transparent 70%)",
          }}
        />
      ) : null}

      {/* Hulk: subtle gamma emerald energy breath along lower horizon */}
      {preset.family === "hulk" ? (
        <div
          className="animate-gamma-breathe absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 46% 32% at 24% 88%, rgba(34,197,94,0.24), transparent 70%), radial-gradient(ellipse 42% 28% at 78% 86%, rgba(132,204,22,0.20), transparent 70%)",
          }}
        />
      ) : null}

      {/* Doctor Doom: emerald mystic mist + subtle corner slowly-rotating rune arc */}
      {preset.family === "doctor-doom" ? (
        <>
          <div
            className="animate-doom-mystic absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 40% 48% at 28% 36%, rgba(0,255,136,0.20), transparent 70%), radial-gradient(ellipse 36% 42% at 76% 42%, rgba(212,175,55,0.12), transparent 70%)",
            }}
          />
          {!isBalanced ? (
            <svg
              viewBox="0 0 240 240"
              className="animate-symbol-spin absolute -right-20 -bottom-20 h-72 w-72 opacity-[0.14]"
              fill="none"
            >
              <circle cx="120" cy="120" r="102" stroke="#00FF88" strokeWidth="1" strokeDasharray="8 10" />
              <circle cx="120" cy="120" r="78" stroke="#D4AF37" strokeWidth="0.9" strokeDasharray="4 6" />
              <circle cx="120" cy="120" r="56" stroke="#CBD5E1" strokeWidth="0.7" />
            </svg>
          ) : null}
        </>
      ) : null}

      {/* Captain America: red/blue light streaks + subtle concentric shield arcs */}
      {preset.family === "captain-america" ? (
        <>
          <div
            className="animate-cap-streak absolute inset-0"
            style={{
              background:
                "linear-gradient(115deg, transparent 22%, rgba(37,99,235,0.22) 38%, rgba(203,213,225,0.10) 48%, rgba(220,38,38,0.20) 58%, transparent 74%)",
            }}
          />
          {!isBalanced ? (
            <svg
              viewBox="0 0 360 360"
              className="absolute -bottom-28 -left-28 h-80 w-80 opacity-[0.09]"
              fill="none"
            >
              <circle cx="180" cy="180" r="160" stroke="#DC2626" strokeWidth="1.2" />
              <circle cx="180" cy="180" r="126" stroke="#E2E8F0" strokeWidth="1" />
              <circle cx="180" cy="180" r="92" stroke="#2563EB" strokeWidth="1.2" />
            </svg>
          ) : null}
        </>
      ) : null}

      {/* Spider-Man: subtle corner web lattice + red/blue rim accents */}
      {preset.family === "spider-man" ? (
        <>
          <svg
            viewBox="0 0 600 600"
            className="absolute top-0 left-0 h-full w-full max-w-[680px] opacity-[0.08]"
            fill="none"
          >
            <path d="M0 0 L600 600 M0 0 L340 600 M0 0 L600 340 M0 0 L150 600 M0 0 L600 150" stroke="#93C5FD" strokeWidth="1" />
            <circle cx="0" cy="0" r="140" stroke="#DC2626" strokeWidth="1" strokeDasharray="6 6" />
            <circle cx="0" cy="0" r="280" stroke="#93C5FD" strokeWidth="0.9" />
            <circle cx="0" cy="0" r="420" stroke="#DC2626" strokeWidth="0.8" />
          </svg>
          <div
            className="animate-cosmic-pulse absolute inset-0 opacity-30"
            style={{
              background:
                "radial-gradient(ellipse 32% 36% at 88% 72%, rgba(37,99,235,0.25), transparent 72%), radial-gradient(ellipse 28% 30% at 10% 80%, rgba(220,38,38,0.22), transparent 72%)",
            }}
          />
        </>
      ) : null}

      {/* Doctor Strange / Scarlet Witch: mystical amber/crimson corner arc */}
      {preset.family === "doctor-strange" ? (
        <>
          <div
            className="animate-cosmic-pulse absolute inset-0 opacity-35"
            style={{
              background: `radial-gradient(ellipse 40% 38% at 78% 40%, ${preset.primary}38, transparent 70%), radial-gradient(ellipse 36% 36% at 22% 76%, ${preset.secondary}30, transparent 70%)`,
            }}
          />
          {!isBalanced ? (
            <svg
              viewBox="0 0 260 260"
              className="animate-symbol-spin absolute -right-24 top-12 h-80 w-80 opacity-[0.14]"
              fill="none"
            >
              <circle cx="130" cy="130" r="112" stroke={preset.primary} strokeWidth="1.2" strokeDasharray="10 8" />
              <circle cx="130" cy="130" r="88" stroke={preset.accent} strokeWidth="0.9" />
            </svg>
          ) : null}
        </>
      ) : null}

      {/* Black Panther / Shuri: kinetic vibranium wave lines */}
      {preset.family === "black-panther" ? (
        <div
          className="animate-vibranium-pulse absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 42% 36% at 74% 38%, ${preset.primary}35, transparent 70%), radial-gradient(ellipse 34% 30% at 24% 82%, ${preset.accent}24, transparent 70%)`,
          }}
        />
      ) : null}

      {/* Ant-Man / Quantum: red & silver energy trails + subtle molecular ring */}
      {preset.family === "quantum" ? (
        <>
          <div
            className="animate-cosmic-pulse absolute inset-0 opacity-35"
            style={{
              background:
                "radial-gradient(ellipse 38% 36% at 26% 72%, rgba(220,38,38,0.28), transparent 72%), radial-gradient(ellipse 36% 32% at 78% 34%, rgba(203,213,225,0.20), transparent 70%)",
            }}
          />
          {!isBalanced ? (
            <svg
              viewBox="0 0 320 320"
              className="animate-symbol-spin absolute -right-24 -bottom-24 h-72 w-72 opacity-[0.16]"
              fill="none"
            >
              <circle cx="160" cy="160" r="132" stroke="#EF4444" strokeWidth="1" strokeDasharray="6 10" />
              <circle cx="160" cy="160" r="96" stroke="#CBD5E1" strokeWidth="0.9" strokeDasharray="12 6" />
              <circle cx="160" cy="160" r="56" stroke="#38BDF8" strokeWidth="0.8" />
            </svg>
          ) : null}
        </>
      ) : null}

      {/* Thanos / Cosmic fallback: gentle atmospheric depth drift */}
      {preset.family === "thanos" || preset.family === "cosmic" ? (
        <div
          className="animate-cosmic-pulse absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(ellipse 42% 40% at 22% 72%, ${preset.primary}35, transparent 72%), radial-gradient(ellipse 38% 36% at 82% 42%, ${preset.secondary}28, transparent 72%)`,
          }}
        />
      ) : null}

      {/* Floating ambient particles (GPU transforms only) */}
      {particles.map((m, idx) => {
        const color = preset.particleColors[idx % preset.particleColors.length];
        return (
          <span
            key={idx}
            className={cn(
              "animate-ambient-mote absolute rounded-full",
              !m.mobile && "hidden md:block"
            )}
            style={{
              left: m.left,
              top: m.top,
              width: m.size,
              height: m.size,
              backgroundColor: color,
              boxShadow: `0 0 10px ${color}`,
              ["--mote-dur" as string]: m.dur,
              ["--mote-delay" as string]: m.delay,
              ["--mote-x" as string]: m.x,
            }}
          />
        );
      })}
    </div>
  );
}
