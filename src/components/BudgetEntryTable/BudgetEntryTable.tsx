import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import type { BudgetEntry, Currency } from "@/types/budget";
import type { Result } from "@/types/result";
import { type FilterState } from "@/components/BudgetEntryFilters";
import { showSuccess, showError } from "@/lib/notification";
import { BudgetEntryDialog } from "@/components/BudgetEntryDialog";
import { BudgetEntryTableView } from "./BudgetEntryTable.view";

type SortField =
  Pick<BudgetEntry, "description" | "createdAt"> extends infer T
    ? keyof T
    : never;
type SortDirection = "asc" | "desc";

interface BudgetEntryTableProps {
  entries: BudgetEntry[];
  currency: Currency;
  onEdit: (
    id: string,
    data: Omit<BudgetEntry, "id" | "createdAt">
  ) => Result;
  onDelete: (id: string) => Result;
  onAddClick: () => void;
}

export const BudgetEntryTable = ({
  entries,
  currency,
  onEdit,
  onDelete,
  onAddClick,
}: BudgetEntryTableProps) => {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortField, setSortField] = useState<SortField>("createdAt");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [filters, setFilters] = useState<FilterState>({
    description: "",
    categories: [],
    dateFrom: "",
    dateTo: "",
  });
  const [editingEntry, setEditingEntry] = useState<BudgetEntry | null>(null);
  const [deletingEntryId, setDeletingEntryId] = useState<string | null>(null);

  // Filter entries
  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      if (
        filters.description &&
        !entry.description
          .toLowerCase()
          .includes(filters.description.toLowerCase())
      ) {
        return false;
      }

      if (
        filters.categories.length > 0 &&
        !filters.categories.includes(entry.category)
      ) {
        return false;
      }

      if (filters.dateFrom) {
        const fromDate = new Date(filters.dateFrom).setHours(0, 0, 0, 0);
        if (entry.createdAt < fromDate) {
          return false;
        }
      }

      if (filters.dateTo) {
        const toDate = new Date(filters.dateTo).setHours(23, 59, 59, 999);
        if (entry.createdAt > toDate) {
          return false;
        }
      }

      return true;
    });
  }, [entries, filters]);

  // Sort entries
  const sortedEntries = useMemo(() => {
    const sorted = [...filteredEntries].sort((a, b) => {
      let comparison = 0;

      if (sortField === "description") {
        comparison = a.description.localeCompare(b.description);
      } else if (sortField === "createdAt") {
        comparison = a.createdAt - b.createdAt;
      }

      return sortDirection === "asc" ? comparison : -comparison;
    });

    return sorted;
  }, [filteredEntries, sortField, sortDirection]);

  // Calculate pagination
  const totalPages = Math.ceil(sortedEntries.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedEntries = sortedEntries.slice(startIndex, endIndex);

  // Calculate total amount
  const totalAmount = entries.reduce((sum, entry) => sum + entry.amount, 0);

  // Handlers
  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleConfirmDelete = () => {
    if (!deletingEntryId) return;

    const result = onDelete(deletingEntryId);

    if (result.success) {
      showSuccess(t("messages.success.entryDeleted"));
    } else {
      showError(result.error || t("messages.error.generic"));
    }

    setDeletingEntryId(null);
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handlePageSizeChange = (value: string) => {
    setPageSize(Number(value));
    setCurrentPage(1);
  };

  const goToPage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  return (
    <>
      <BudgetEntryTableView
        entries={entries}
        filteredEntries={filteredEntries}
        paginatedEntries={paginatedEntries}
        currency={currency}
        totalAmount={totalAmount}
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        sortField={sortField}
        sortDirection={sortDirection}
        filters={filters}
        deletingEntryId={deletingEntryId}
        t={t}
        onAddClick={onAddClick}
        onFiltersChange={handleFiltersChange}
        onPageSizeChange={handlePageSizeChange}
        onPageChange={goToPage}
        onSort={handleSort}
        onEditEntry={setEditingEntry}
        onDeleteEntry={setDeletingEntryId}
        onDeleteDialogChange={(open) => !open && setDeletingEntryId(null)}
        onConfirmDelete={handleConfirmDelete}
        formatDate={formatDate}
      />

      <BudgetEntryDialog
        mode="edit"
        open={!!editingEntry}
        entry={editingEntry}
        onOpenChange={(open) => !open && setEditingEntry(null)}
        onSubmit={(data, id) => onEdit(id!, data)}
      />
    </>
  );
};
