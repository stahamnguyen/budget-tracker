import { useEffect, type KeyboardEvent } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslation } from "react-i18next";
import type { BudgetEntry } from "@/types/budget";
import type { Result } from "@/types/result";
import { DEFAULT_PAYMENT_SOURCE, MAX_DESCRIPTION_LENGTH, MAX_AMOUNT, INVALID_NUMBER_INPUT_KEYS } from "@/constants/defaults";
import { showSuccess, showError } from "@/lib/notification";
import { BudgetEntryDialogView } from "./BudgetEntryDialog.view";

type FormData = Omit<BudgetEntry, "id" | "createdAt">;

interface BudgetEntryDialogProps {
  mode: "add" | "edit";
  open: boolean;
  entry?: BudgetEntry | null;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: FormData, id?: string) => Result;
}

export const BudgetEntryDialog = ({
  mode,
  open,
  entry,
  onOpenChange,
  onSubmit,
}: BudgetEntryDialogProps) => {
  const { t } = useTranslation();

  const formSchema = z.object({
    description: z
      .string()
      .min(1, t("validation.descriptionRequired"))
      .max(MAX_DESCRIPTION_LENGTH, t("validation.descriptionMaxLength", { max: MAX_DESCRIPTION_LENGTH })),
    amount: z
      .number({ message: t("validation.amountRequired") })
      .positive(t("validation.amountPositive"))
      .max(MAX_AMOUNT, t("validation.amountMax", { max: MAX_AMOUNT.toLocaleString() })),
    paymentSource: z.enum(
      ["card", "cash"],
      t("validation.paymentSourceRequired")
    ),
    category: z.string().min(1, t("validation.categoryRequired")),
  });

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: "",
      amount: undefined,
      paymentSource: DEFAULT_PAYMENT_SOURCE,
      category: "",
    },
  });

  useEffect(() => {
    if (mode === "add" && open) {
      form.reset({
        description: "",
        amount: undefined,
        paymentSource: DEFAULT_PAYMENT_SOURCE,
        category: "",
      });
    } else if (mode === "edit" && entry) {
      form.reset({
        description: entry.description,
        amount: entry.amount,
        paymentSource: entry.paymentSource,
        category: entry.category,
      });
    }
  }, [mode, open, entry, form]);

  const handleSubmit = (data: FormData) => {
    const result = onSubmit(data, entry?.id);

    if (result.success) {
      const message = mode === "add"
        ? t("messages.success.entryCreated")
        : t("messages.success.entryUpdated");
      showSuccess(message);

      if (mode === "add") {
        form.reset();
      }
      onOpenChange(false);
    } else {
      showError(result.error || t("messages.error.generic"));
    }
  };

  const handleNumericInput = (e: KeyboardEvent<HTMLInputElement>) => {
    if (INVALID_NUMBER_INPUT_KEYS.includes(e.key)) {
      e.preventDefault();
    }
  };

  return (
    <BudgetEntryDialogView
      mode={mode}
      open={open}
      form={form}
      t={t}
      onOpenChange={onOpenChange}
      onSubmit={handleSubmit}
      handleNumericInput={handleNumericInput}
    />
  );
};
