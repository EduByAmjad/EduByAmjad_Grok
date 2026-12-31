import { create } from "zustand";
import { persist } from "zustand/middleware";

type ProgressState = {
  revised: Record<string, boolean>;
  toggle: (id: string) => void;
};

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      revised: {},
      toggle: (id) =>
        set((state) => ({
          revised: { ...state.revised, [id]: !state.revised[id] },
        })),
    }),
    { name: "edubyamjad-revision" },
  ),
);
