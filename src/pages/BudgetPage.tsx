import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { BudgetEntryDialog } from "@/components/BudgetEntryDialog";
import { BudgetEntryTable } from "@/components/BudgetEntryTable";
import { useBudgetEntries } from "@/hooks/useBudgetEntries";
import { useSettings } from "@/hooks/useSettings";
import { formatCurrency } from "@/utils/currency";

export const BudgetPage = () => {
  const { t } = useTranslation();
  const { entries, addEntry, updateEntry, deleteEntry } = useBudgetEntries();
  const { settings } = useSettings();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  // Calculate total budget
  const totalBudget = entries.reduce((sum, entry) => sum + entry.amount, 0);

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
        {/* Page Header */}
        <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            {t("navigation.budget")}
          </h1>
          <Card className="p-3 sm:p-4">
            <div className="text-center sm:text-right">
              <p className="text-xs sm:text-sm text-muted-foreground mb-1">
                {t("table.totalAmount")}
              </p>
              <p className="text-xl sm:text-2xl font-bold text-foreground">
                {formatCurrency(totalBudget, settings.currency)}
              </p>
            </div>
          </Card>
        </div>

        {/* Budget Entry Table with Filters */}
        <BudgetEntryTable
          entries={entries}
          currency={settings.currency}
          onEdit={updateEntry}
          onDelete={deleteEntry}
          onAddClick={() => setIsAddDialogOpen(true)}
        />

        {/* Add Entry Dialog */}
        <BudgetEntryDialog
          mode="add"
          open={isAddDialogOpen}
          onOpenChange={setIsAddDialogOpen}
          onSubmit={(data) => addEntry(data)}
        />
      </div>
    </div>
  );
}
