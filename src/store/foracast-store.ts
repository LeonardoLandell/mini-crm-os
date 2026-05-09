"use client";

import { create } from "zustand";

type ForecastStore = {
  confidence: number;
  revenue: string;
  closures: number;
  growth: number;
  bars: number[];
  loading: boolean;
  generateForecast: () => void;
};

function random(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

export const useForecastStore = create<ForecastStore>((set) => ({
  confidence: 82,
  revenue: "$1.2M",
  closures: 14,
  growth: 18,
  bars: [34, 48, 58, 74, 86, 96],
  loading: false,

  generateForecast: () => {
    set({ loading: true });

    setTimeout(() => {
      const growth = random(12, 28);

      set({
        confidence: random(72, 96),
        revenue: `$${random(1, 4)}.${random(1, 9)}M`,
        closures: random(8, 24),
        growth,
        bars: [
          random(20, 40),
          random(30, 50),
          random(40, 60),
          random(55, 75),
          random(70, 90),
          random(82, 100),
        ],
        loading: false,
      });
    }, 1200);
  },
}));
