"use client";

import { create } from "zustand";

interface UIState {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  activeToast: { id: string; title: string; description?: string; variant?: "default" | "warning" | "error" } | null;
  showToast: (toast: Omit<NonNullable<UIState["activeToast"]>, "id">) => void;
  dismissToast: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  mobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
  toggleMobileMenu: () => set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),
  activeToast: null,
  showToast: (toast) =>
    set({
      activeToast: {
        ...toast,
        id: String(Date.now()),
      },
    }),
  dismissToast: () => set({ activeToast: null }),
}));
