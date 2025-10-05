import { type ReactNode } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface AddEntryButtonProps {
  onClick: () => void;
  label: string;
  className?: string;
}

export const AddEntryButton = ({ onClick, label, className }: AddEntryButtonProps) => (
  <Button onClick={onClick} className={className}>
    <Plus className="h-4 w-4 mr-2" />
    {label}
  </Button>
);

interface CardHeaderWithActionProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
}

export const CardHeaderWithAction = ({
  title,
  subtitle,
  action,
  className = "p-4 sm:p-6",
}: CardHeaderWithActionProps) => (
  <CardHeader className={className}>
    <div className="flex flex-col sm:flex-row gap-3 sm:items-start sm:justify-between">
      <div>
        <CardTitle className="text-base sm:text-lg">{title}</CardTitle>
        {subtitle && (
          <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
        )}
      </div>
      {action && <div className="sm:flex-shrink-0">{action}</div>}
    </div>
  </CardHeader>
);

interface EmptyStateProps {
  message: string;
  className?: string;
}

export const EmptyState = ({ message, className = "p-4 sm:p-6" }: EmptyStateProps) => (
  <CardContent className={className}>
    <p className="text-center text-muted-foreground py-8 text-sm sm:text-base">
      {message}
    </p>
  </CardContent>
);

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (value: string) => void;
  t: (key: string) => string;
}

export const Pagination = ({
  currentPage,
  totalPages,
  pageSize,
  onPageChange,
  onPageSizeChange,
  t,
}: PaginationProps) => (
  <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between">
    <div className="flex items-center gap-2 justify-center sm:justify-start">
      <span className="text-xs sm:text-sm text-muted-foreground whitespace-nowrap">
        {t("pagination.rowsPerPage")}:
      </span>
      <Select value={String(pageSize)} onValueChange={onPageSizeChange}>
        <SelectTrigger className="w-16 sm:w-20 text-xs sm:text-sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="5">5</SelectItem>
          <SelectItem value="10">10</SelectItem>
          <SelectItem value="20">20</SelectItem>
          <SelectItem value="50">50</SelectItem>
        </SelectContent>
      </Select>
    </div>

    <div className="flex items-center gap-2 justify-center sm:justify-end">
      <Button
        variant="outline"
        size="sm"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="text-xs sm:text-sm"
      >
        {t("pagination.previous")}
      </Button>
      <span className="text-xs sm:text-sm text-muted-foreground whitespace-nowrap">
        {t("pagination.page")} {currentPage} {t("pagination.of")} {totalPages}
      </span>
      <Button
        variant="outline"
        size="sm"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="text-xs sm:text-sm"
      >
        {t("pagination.next")}
      </Button>
    </div>
  </div>
);

interface DeleteConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  title: string;
  description: string;
  cancelLabel: string;
  deleteLabel: string;
}

export const DeleteConfirmDialog = ({
  open,
  onOpenChange,
  onConfirm,
  title,
  description,
  cancelLabel,
  deleteLabel,
}: DeleteConfirmDialogProps) => (
  <AlertDialog open={open} onOpenChange={onOpenChange}>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>{title}</AlertDialogTitle>
        <AlertDialogDescription>{description}</AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>{cancelLabel}</AlertDialogCancel>
        <AlertDialogAction
          onClick={onConfirm}
          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
        >
          {deleteLabel}
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
);
