"use client";

import { create } from "zustand";

import { persist } from "zustand/middleware";

type WorkspaceStore = {
  darkMode: boolean;

  notifications: boolean;

  aiSuggestions: boolean;

  autoForecast: boolean;

  publicSharing: boolean;

  language: "pt" | "en";

  workspaceStatus: "stable" | "warning" | "critical";

  setDarkMode: (value: boolean) => void;

  setNotifications: (value: boolean) => void;

  setAiSuggestions: (value: boolean) => void;

  setAutoForecast: (value: boolean) => void;

  setPublicSharing: (value: boolean) => void;

  setLanguage: (value: "pt" | "en") => void;
};

export const useWorkspaceStore = create<WorkspaceStore>()(
  persist(
    (set) => ({
      darkMode: true,

      notifications: true,

      aiSuggestions: true,

      autoForecast: true,

      publicSharing: false,

      language: "en",

      workspaceStatus: "stable",

      setDarkMode: (value) =>
        set({
          darkMode: value,
        }),

      setNotifications: (value) =>
        set({
          notifications: value,
        }),

      setAiSuggestions: (value) =>
        set({
          aiSuggestions: value,
        }),

      setAutoForecast: (value) =>
        set({
          autoForecast: value,
        }),

      setPublicSharing: (value) =>
        set({
          publicSharing: value,
        }),

      setLanguage: (value) =>
        set({
          language: value,
        }),
    }),

    {
      name: "workspace-storage",
    },
  ),
);
