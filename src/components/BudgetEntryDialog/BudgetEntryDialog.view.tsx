import { type KeyboardEvent } from "react";
import type { UseFormReturn } from "react-hook-form";
import type { BudgetEntry } from "@/types/budget";
import { MAX_DESCRIPTION_LENGTH } from "@/constants/defaults";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { BUDGET_CATEGORIES } from "@/constants/categories";

type FormData = Omit<BudgetEntry, "id" | "createdAt">;

interface BudgetEntryDialogViewProps {
  mode: "add" | "edit";
  open: boolean;
  form: UseFormReturn<FormData>;
  t: (key: string) => string;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: FormData) => void;
  handleNumericInput: (e: KeyboardEvent<HTMLInputElement>) => void;
}

export const BudgetEntryDialogView = ({
  mode,
  open,
  form,
  t,
  onOpenChange,
  onSubmit,
  handleNumericInput,
}: BudgetEntryDialogViewProps) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="sm:max-w-[600px]">
      <DialogHeader>
        <DialogTitle>
          {mode === "add" ? t("dialogs.addEntry.title") : t("dialogs.editEntry.title")}
        </DialogTitle>
      </DialogHeader>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-4 py-4"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Description */}
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("form.labels.description")}</FormLabel>
                  <FormControl className="mt-2">
                    <Input
                      placeholder={t("form.placeholders.description")}
                      {...field}
                    />
                  </FormControl>
                  <div className="flex justify-between items-center">
                    <FormMessage />
                    <p className="text-xs text-muted-foreground">
                      {field.value?.length || 0}/{MAX_DESCRIPTION_LENGTH}
                    </p>
                  </div>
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
                  <FormControl className="mt-2">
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
                    value={field.value}
                  >
                    <FormControl className="mt-2">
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
                    value={field.value}
                  >
                    <FormControl className="mt-2">
                      <SelectTrigger>
                        <SelectValue
                          placeholder={t("form.placeholders.selectCategory")}
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {BUDGET_CATEGORIES.map((category) => (
                        <SelectItem key={category} value={category}>
                          {t(`categories.${category}`)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              {t("buttons.cancel")}
            </Button>
            <Button type="submit">
              {mode === "add" ? t("buttons.addEntry") : t("buttons.save")}
            </Button>
          </div>
        </form>
      </Form>
    </DialogContent>
  </Dialog>
);
