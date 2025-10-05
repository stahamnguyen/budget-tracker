import {
  Edit,
  Trash2,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import type { BudgetEntry, Currency } from "@/types/budget";
import { MAX_DESCRIPTION_DISPLAY_LENGTH } from "@/constants/defaults";
import { formatCurrency } from "@/utils/currency";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import {
  BudgetEntryFilters,
  type FilterState,
} from "@/components/BudgetEntryFilters";
import {
  AddEntryButton,
  CardHeaderWithAction,
  EmptyState,
  Pagination,
  DeleteConfirmDialog,
} from "./BudgetEntryTable.components";

type SortField = "description" | "createdAt";
type SortDirection = "asc" | "desc";

const SortIcon = ({
  field,
  sortField,
  sortDirection,
}: {
  field: SortField;
  sortField: SortField;
  sortDirection: SortDirection;
}) => {
  if (sortField !== field) {
    return <ArrowUpDown className="ml-2 h-4 w-4" />;
  }
  return sortDirection === "asc" ? (
    <ArrowUp className="ml-2 h-4 w-4" />
  ) : (
    <ArrowDown className="ml-2 h-4 w-4" />
  );
};

interface BudgetEntryTableViewProps {
  entries: BudgetEntry[];
  filteredEntries: BudgetEntry[];
  paginatedEntries: BudgetEntry[];
  currency: Currency;
  totalAmount: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  sortField: SortField;
  sortDirection: SortDirection;
  filters: FilterState;
  deletingEntryId: string | null;
  t: (key: string) => string;
  onAddClick: () => void;
  onFiltersChange: (filters: FilterState) => void;
  onPageSizeChange: (value: string) => void;
  onPageChange: (page: number) => void;
  onSort: (field: SortField) => void;
  onEditEntry: (entry: BudgetEntry) => void;
  onDeleteEntry: (id: string) => void;
  onDeleteDialogChange: (open: boolean) => void;
  onConfirmDelete: () => void;
  formatDate: (timestamp: number) => string;
}

export const BudgetEntryTableView = ({
  entries,
  filteredEntries,
  paginatedEntries,
  currency,
  totalAmount,
  currentPage,
  totalPages,
  pageSize,
  sortField,
  sortDirection,
  filters,
  deletingEntryId,
  t,
  onAddClick,
  onFiltersChange,
  onPageSizeChange,
  onPageChange,
  onSort,
  onEditEntry,
  onDeleteEntry,
  onDeleteDialogChange,
  onConfirmDelete,
  formatDate,
}: BudgetEntryTableViewProps) => (
    <div className="space-y-6">
      {/* Filters */}
      <BudgetEntryFilters filters={filters} onFiltersChange={onFiltersChange} />

      {/* Table */}
      {entries.length === 0 ? (
        <Card>
          <CardHeaderWithAction
            title={t("navigation.budget")}
            action={
              <AddEntryButton
                onClick={onAddClick}
                label={t("buttons.addEntry")}
                className="w-full sm:w-auto"
              />
            }
          />
          <EmptyState message={t("table.noEntries")} />
        </Card>
      ) : filteredEntries.length === 0 ? (
        <Card>
          <CardHeaderWithAction
            title={t("navigation.budget")}
            subtitle={`${t("table.totalAmount")}: ${formatCurrency(totalAmount, currency)}`}
            action={
              <AddEntryButton
                onClick={onAddClick}
                label={t("buttons.addEntry")}
                className="w-full sm:w-auto"
              />
            }
          />
          <EmptyState message={t("table.noResults")} />
        </Card>
      ) : (
        <Card>
          <CardHeaderWithAction
            title={t("navigation.budget")}
            subtitle={`${t("table.totalAmount")}: ${formatCurrency(totalAmount, currency)}`}
            action={
              <AddEntryButton
                onClick={onAddClick}
                label={t("buttons.addEntry")}
                className="w-full sm:w-auto"
              />
            }
          />
          <CardContent className="p-4 sm:p-6">
            <div className="space-y-4">
              {/* Table */}
              <div className="overflow-x-auto -mx-4 sm:mx-0">
                <div className="inline-block min-w-full align-middle">
                  <Table className="min-w-full table-fixed">
                    <TableHeader>
                      <TableRow>
                        <TableHead className="whitespace-nowrap px-2 sm:px-4 w-[30%] sm:w-[25%]">
                          <button
                            className="flex items-center hover:text-foreground transition-colors text-xs sm:text-sm"
                            onClick={() => onSort("description")}
                          >
                            {t("table.headers.description")}
                            <SortIcon
                              field="description"
                              sortField={sortField}
                              sortDirection={sortDirection}
                            />
                          </button>
                        </TableHead>
                        <TableHead className="whitespace-nowrap px-2 sm:px-4 text-xs sm:text-sm w-[25%] sm:w-[18%]">
                          {t("table.headers.amount")}
                        </TableHead>
                        <TableHead className="whitespace-nowrap px-2 sm:px-4 text-xs sm:text-sm hidden sm:table-cell w-[20%]">
                          {t("table.headers.category")}
                        </TableHead>
                        <TableHead className="whitespace-nowrap px-2 sm:px-4 text-xs sm:text-sm hidden md:table-cell w-[15%]">
                          {t("table.headers.paymentSource")}
                        </TableHead>
                        <TableHead className="whitespace-nowrap px-2 sm:px-4 w-[25%] sm:w-[17%]">
                          <button
                            className="flex items-center hover:text-foreground transition-colors text-xs sm:text-sm"
                            onClick={() => onSort("createdAt")}
                          >
                            {t("table.headers.createdAt")}
                            <SortIcon
                              field="createdAt"
                              sortField={sortField}
                              sortDirection={sortDirection}
                            />
                          </button>
                        </TableHead>
                        <TableHead className="text-right whitespace-nowrap px-2 sm:px-4 text-xs sm:text-sm w-[20%] sm:w-[15%]">
                          {t("table.headers.actions")}
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {paginatedEntries.map((entry) => (
                        <TableRow key={entry.id}>
                          <TableCell
                            className="font-medium px-2 sm:px-4 text-xs sm:text-sm truncate"
                            title={entry.description}
                          >
                            {entry.description.length > MAX_DESCRIPTION_DISPLAY_LENGTH
                              ? `${entry.description.slice(0, MAX_DESCRIPTION_DISPLAY_LENGTH)}...`
                              : entry.description}
                          </TableCell>
                          <TableCell className="whitespace-nowrap px-2 sm:px-4 text-xs sm:text-sm">
                            {formatCurrency(entry.amount, currency)}
                          </TableCell>
                          <TableCell
                            className="px-2 sm:px-4 text-xs sm:text-sm hidden sm:table-cell truncate"
                            title={t(`categories.${entry.category}`)}
                          >
                            {t(`categories.${entry.category}`)}
                          </TableCell>
                          <TableCell className="capitalize px-2 sm:px-4 text-xs sm:text-sm hidden md:table-cell">
                            {entry.paymentSource}
                          </TableCell>
                          <TableCell className="whitespace-nowrap px-2 sm:px-4 text-xs sm:text-sm">
                            {formatDate(entry.createdAt)}
                          </TableCell>
                          <TableCell className="text-right px-2 sm:px-4">
                            <div className="flex justify-end gap-1 sm:gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => onEditEntry(entry)}
                                aria-label={t("buttons.edit")}
                                className="h-8 w-8 sm:h-9 sm:w-9"
                              >
                                <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => onDeleteEntry(entry.id)}
                                aria-label={t("buttons.delete")}
                                className="h-8 w-8 sm:h-9 sm:w-9"
                              >
                                <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* Pagination Controls */}
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                pageSize={pageSize}
                onPageChange={onPageChange}
                onPageSizeChange={onPageSizeChange}
                t={t}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog
        open={!!deletingEntryId}
        onOpenChange={onDeleteDialogChange}
        onConfirm={onConfirmDelete}
        title={t("dialogs.deleteConfirm.title")}
        description={t("dialogs.deleteConfirm.description")}
        cancelLabel={t("buttons.cancel")}
        deleteLabel={t("buttons.delete")}
      />
    </div>
);
