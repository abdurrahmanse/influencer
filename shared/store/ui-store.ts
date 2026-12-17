"use client";

import { create } from "zustand";

export type CursorVariant = "default" | "hover" | "view" | "play" | "drag";

type UiState = {
  menuOpen: boolean;
  commandOpen: boolean;
  cursor: CursorVariant;
  setMenuOpen: (open: boolean) => void;
  setCommandOpen: (open: boolean) => void;
  toggleCommand: () => void;
  setCursor: (variant: CursorVariant) => void;
};

export const useUiStore = create<UiState>((set) => ({
  menuOpen: false,
  commandOpen: false,
  cursor: "default",
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  setCommandOpen: (commandOpen) => set({ commandOpen }),
  toggleCommand: () => set((s) => ({ commandOpen: !s.commandOpen })),
  setCursor: (cursor) => set({ cursor }),
}));
