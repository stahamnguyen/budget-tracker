import type { Currency, Language, BudgetEntry } from "@/types/budget";

export const DEFAULT_CURRENCY: Currency = "EUR";
export const DEFAULT_LANGUAGE: Language = "en";
export const DEFAULT_PAYMENT_SOURCE: BudgetEntry["paymentSource"] = "card";
export const DEFAULT_PAGE_SIZE = 10;

// Form constraints
export const MAX_DESCRIPTION_LENGTH = 250;
export const MAX_DESCRIPTION_DISPLAY_LENGTH = 40;
export const MAX_AMOUNT = 1000000; // 1 million
export const INVALID_NUMBER_INPUT_KEYS = ["e", "E", "+", "-"];
