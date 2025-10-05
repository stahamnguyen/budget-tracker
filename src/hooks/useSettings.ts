import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import type { AppSettings } from "@/types/budget";
import { loadSettings, saveSettings } from "@/utils/localStorage";

interface UseSettingsResult {
  settings: AppSettings;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
}

export const useSettings = (): UseSettingsResult => {
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [isInitialized, setIsInitialized] = useState(false);
  const { i18n } = useTranslation();

  // Apply initial settings on mount
  useEffect(() => {
    i18n.changeLanguage(settings.language);
    if (settings.darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    setIsInitialized(true);
  }, [i18n, settings.language, settings.darkMode]);

  // Save to localStorage whenever settings change (but not on initial load)
  useEffect(() => {
    if (isInitialized) {
      saveSettings(settings);
    }
  }, [settings, isInitialized]);

  const updateSettings = (newSettings: Partial<AppSettings>): void => {
    setSettings((prev) => {
      const updated = { ...prev, ...newSettings };

      // Apply language change
      if (newSettings.language && newSettings.language !== prev.language) {
        i18n.changeLanguage(newSettings.language);
      }

      // Apply dark mode change
      if (
        newSettings.darkMode !== undefined &&
        newSettings.darkMode !== prev.darkMode
      ) {
        if (newSettings.darkMode) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      }

      return updated;
    });
  };

  return {
    settings,
    updateSettings,
  };
}
