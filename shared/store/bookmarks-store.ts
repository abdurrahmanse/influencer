"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type BookmarksState = {
  videoSlugs: string[];
  postSlugs: string[];
  lookIds: string[];
  toggleVideo: (slug: string) => void;
  togglePost: (slug: string) => void;
  toggleLook: (id: string) => void;
  clearAll: () => void;
};

function toggleItem(list: string[], id: string) {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

export const useBookmarksStore = create<BookmarksState>()(
  persist(
    (set) => ({
      videoSlugs: [],
      postSlugs: [],
      lookIds: [],
      toggleVideo: (slug) => set((s) => ({ videoSlugs: toggleItem(s.videoSlugs, slug) })),
      togglePost: (slug) => set((s) => ({ postSlugs: toggleItem(s.postSlugs, slug) })),
      toggleLook: (id) => set((s) => ({ lookIds: toggleItem(s.lookIds, id) })),
      clearAll: () => set({ videoSlugs: [], postSlugs: [], lookIds: [] }),
    }),
    { name: "aria-bookmarks" },
  ),
);
