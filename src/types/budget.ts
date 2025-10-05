export interface BudgetEntry {
  id: string;
  amount: number;
  description: string;
  paymentSource: "card" | "cash";
  category: string;
  createdAt: number; // timestamp
}

export type Currency = "EUR" | "USD";

export type Language = "en" | "fi";

export interface AppSettings {
  currency: Currency;
  language: Language;
  darkMode: boolean;
}
