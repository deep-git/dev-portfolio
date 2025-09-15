import { create } from "zustand";

interface NavProjectStore {
  activeProjectSection: string;
  setActiveProjectSection: (section: string) => void;
}

export const useProjectNavStore = create<NavProjectStore>((set) => ({
  activeProjectSection: "other-projects",
  setActiveProjectSection: (section) => set({ activeProjectSection: section }),
}));
