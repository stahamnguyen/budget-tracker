import type { BudgetEntry, AppSettings } from "@/types/budget";
import { DEFAULT_CURRENCY, DEFAULT_LANGUAGE } from "@/constants/defaults";

const BUDGET_ENTRIES_KEY = "budgetEntries";
const APP_SETTINGS_KEY = "appSettings";

export const saveBudgetEntries = (entries: BudgetEntry[]): void => {
  try {
    localStorage.setItem(BUDGET_ENTRIES_KEY, JSON.stringify(entries));
  } catch (error) {
    console.error("Failed to save budget entries:", error);
  }
};

export const loadBudgetEntries = (): BudgetEntry[] => {
  try {
    const data = localStorage.getItem(BUDGET_ENTRIES_KEY);
    if (!data) {
      return [];
    }
    return JSON.parse(data) as BudgetEntry[];
  } catch (error) {
    console.error("Failed to load budget entries:", error);
    return [];
  }
};

export const saveSettings = (settings: AppSettings): void => {
  try {
    localStorage.setItem(APP_SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error("Failed to save settings:", error);
  }
};

export const loadSettings = (): AppSettings => {
  try {
    const data = localStorage.getItem(APP_SETTINGS_KEY);
    if (!data) {
      return {
        currency: DEFAULT_CURRENCY,
        language: DEFAULT_LANGUAGE,
        darkMode: false,
      };
    }
    return JSON.parse(data) as AppSettings;
  } catch (error) {
    console.error("Failed to load settings:", error);
    return {
      currency: DEFAULT_CURRENCY,
      language: DEFAULT_LANGUAGE,
      darkMode: false,
    };
  }
};
