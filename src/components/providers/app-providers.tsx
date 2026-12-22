"use client";

import { TooltipProvider } from "@/components/ui/tooltip";
import { ToastViewport } from "@/components/ui/toast";
import { MotionProvider } from "./motion-provider";
import { CharacterThemeProvider } from "./character-theme-provider";
import { SmoothScrollProvider } from "./smooth-scroll-provider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <CharacterThemeProvider>
        <SmoothScrollProvider>
          <TooltipProvider delayDuration={180}>
            {children}
            <ToastViewport />
          </TooltipProvider>
        </SmoothScrollProvider>
      </CharacterThemeProvider>
    </MotionProvider>
  );
}
