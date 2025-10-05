import { type KeyboardEvent } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BUDGET_CATEGORIES } from "@/constants/categories";
import { DEFAULT_PAYMENT_SOURCE, INVALID_NUMBER_INPUT_KEYS } from "@/constants/defaults";
import { showSuccess, showError } from "@/lib/notification";
import type { BudgetEntry } from "@/types/budget";
import type { Result } from "@/types/result";

type FormData = Pick<
  BudgetEntry,
  "amount" | "category" | "description" | "paymentSource"
>;

interface BudgetEntryFormProps {
  onSubmit: (data: FormData) => Result;
}

export const BudgetEntryForm = ({ onSubmit }: BudgetEntryFormProps) => {
  const { t } = useTranslation();

  const formSchema = z.object({
    description: z.string().min(1, t("validation.descriptionRequired")),
    amount: z
      .number({ message: t("validation.amountRequired") })
      .positive(t("validation.amountPositive")),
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

  const handleSubmit = (data: FormData) => {
    const result = onSubmit(data);

    if (result.success) {
      showSuccess(t("messages.success.entryCreated"));
      form.reset();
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
    <Card>
      <CardHeader>
        <CardTitle>{t("buttons.addEntry")}</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* Description */}
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("form.labels.description")}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t("form.placeholders.description")}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Amount */}
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("form.labels.amount")}</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.01"
                        placeholder={t("form.placeholders.amount")}
                        onKeyDown={handleNumericInput}
                        {...field}
                        onChange={(e) => {
                          const value = e.target.value;
                          field.onChange(
                            value === "" ? undefined : parseFloat(value)
                          );
                        }}
                        value={field.value ?? ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Payment Source */}
              <FormField
                control={form.control}
                name="paymentSource"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("form.labels.paymentSource")}</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue
                            placeholder={t(
                              "form.placeholders.selectPaymentSource"
                            )}
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="card">
                          {t("form.paymentSources.card")}
                        </SelectItem>
                        <SelectItem value="cash">
                          {t("form.paymentSources.cash")}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Category */}
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("form.labels.category")}</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue
                            placeholder={t("form.placeholders.selectCategory")}
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {BUDGET_CATEGORIES.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button type="submit" className="w-full md:w-auto">
              {t("buttons.addEntry")}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
