"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Locale } from "@/i18n/translations";
import { translations } from "@/i18n/translations";

interface I18nState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (typeof translations)["en"];
}

export const useI18n = create<I18nState>()(
  persist(
    (set, get) => ({
      locale: "en",
      setLocale: (locale) => set({ locale, t: translations[locale] }),
      toggleLocale: () => {
        const current = get().locale;
        const next = current === "en" ? "bn" : "en";
        set({ locale: next, t: translations[next] });
      },
      t: translations.en,
    }),
    {
      name: "snm-i18n",
    }
  )
);
