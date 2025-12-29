import { create } from "zustand";

export const useStore = create((set) => ({
  selectedPrice: 16,
  selectedPageviewValue: "100K",
  selectedPlan: 'monthly',
  setSelectedPlan: (newPlan) => set({
    selectedPlan: newPlan
  }),
  updateSelection: (price, pageviewValue) =>
    set({
      selectedPrice: price,
      selectedPageviewValue: pageviewValue,
    }),
}));
