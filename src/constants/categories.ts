export const BUDGET_CATEGORIES = [
  "foodBeverage",
  "transportation",
  "housing",
  "utilities",
  "healthcare",
  "entertainment",
  "shopping",
  "education",
  "insurance",
  "savings",
  "debtPayment",
  "travel",
  "fitnessSports",
  "personalCare",
  "giftsDonations",
  "petCare",
  "homeMaintenance",
  "subscriptions",
  "businessExpenses",
  "other",
] as const;

export type BudgetCategory = (typeof BUDGET_CATEGORIES)[number];
