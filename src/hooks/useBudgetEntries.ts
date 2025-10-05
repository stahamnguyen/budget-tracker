import { useState, useEffect } from "react";
import type { BudgetEntry } from "@/types/budget";
import type { Result } from "@/types/result";
import { loadBudgetEntries, saveBudgetEntries } from "@/utils/localStorage";
import { nanoid } from "nanoid";

interface UseBudgetEntriesResult {
  entries: BudgetEntry[];
  addEntry: (entry: Omit<BudgetEntry, "id" | "createdAt">) => Result;
  updateEntry: (
    id: string,
    entry: Omit<BudgetEntry, "id" | "createdAt">
  ) => Result;
  deleteEntry: (id: string) => Result;
}

export const useBudgetEntries = (): UseBudgetEntriesResult => {
  const [entries, setEntries] = useState<BudgetEntry[]>(() =>
    loadBudgetEntries()
  );
  const [isInitialized, setIsInitialized] = useState(false);

  // Mark as initialized after first render
  useEffect(() => {
    setIsInitialized(true);
  }, []);

  // Save to localStorage whenever entries change (but not on initial load)
  useEffect(() => {
    if (isInitialized) {
      saveBudgetEntries(entries);
    }
  }, [entries, isInitialized]);

  const addEntry = (
    entry: Omit<BudgetEntry, "id" | "createdAt">
  ): Result => {
    try {
      const newEntry: BudgetEntry = {
        ...entry,
        id: nanoid(),
        createdAt: Date.now(),
      };
      setEntries((prev) => [...prev, newEntry]);
      return { success: true, data: undefined };
    } catch (error) {
      console.error("Failed to add entry:", error);
      return { success: false, error: "Failed to add entry" };
    }
  };

  const updateEntry = (
    id: string,
    entry: Omit<BudgetEntry, "id" | "createdAt">
  ): Result => {
    try {
      setEntries((prev) => {
        const index = prev.findIndex((e) => e.id === id);
        if (index === -1) {
          return prev;
        }
        const updated = [...prev];
        updated[index] = {
          ...entry,
          id,
          createdAt: prev[index].createdAt,
        };
        return updated;
      });
      return { success: true, data: undefined };
    } catch (error) {
      console.error("Failed to update entry:", error);
      return { success: false, error: "Failed to update entry" };
    }
  };

  const deleteEntry = (id: string): Result => {
    try {
      setEntries((prev) => prev.filter((e) => e.id !== id));
      return { success: true, data: undefined };
    } catch (error) {
      console.error("Failed to delete entry:", error);
      return { success: false, error: "Failed to delete entry" };
    }
  };

  return {
    entries,
    addEntry,
    updateEntry,
    deleteEntry,
  };
};
