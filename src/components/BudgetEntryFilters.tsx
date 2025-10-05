import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Filter, X, Check, ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { BUDGET_CATEGORIES } from "@/constants/categories";
import { MAX_DESCRIPTION_LENGTH } from "@/constants/defaults";

export interface FilterState {
  description: string;
  categories: string[];
  dateFrom: string;
  dateTo: string;
}

interface BudgetEntryFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

export const BudgetEntryFilters = ({
  filters,
  onFiltersChange,
}: BudgetEntryFiltersProps) => {
  const { t } = useTranslation();
  const [localFilters, setLocalFilters] = useState<FilterState>(filters);

  const handleDescriptionChange = (value: string) => {
    setLocalFilters({ ...localFilters, description: value });
  };

  const handleCategoryToggle = (category: string) => {
    const newCategories = localFilters.categories.includes(category)
      ? localFilters.categories.filter((c) => c !== category)
      : [...localFilters.categories, category];
    setLocalFilters({ ...localFilters, categories: newCategories });
  };

  const handleDateFromChange = (value: string) => {
    setLocalFilters({ ...localFilters, dateFrom: value });
  };

  const handleDateToChange = (value: string) => {
    setLocalFilters({ ...localFilters, dateTo: value });
  };

  const handleApply = () => {
    onFiltersChange(localFilters);
  };

  const handleClear = () => {
    const clearedFilters: FilterState = {
      description: "",
      categories: [],
      dateFrom: "",
      dateTo: "",
    };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  return (
    <Card>
      <CardHeader className="p-4 sm:p-6">
        <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
          <Filter className="h-4 w-4 sm:h-5 sm:w-5" />
          {t("filters.title")}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 sm:p-6">
        <div className="space-y-4">
          {/* Filters Row */}
          <div className="flex flex-col sm:flex-col md:flex-row gap-4">
            {/* Description Filter */}
            <div className="space-y-2 flex-1">
              <Label htmlFor="filter-description">
                {t("filters.description")}
              </Label>
              <Input
                id="filter-description"
                placeholder={t("filters.description")}
                value={localFilters.description}
                maxLength={MAX_DESCRIPTION_LENGTH}
                onChange={(e) => handleDescriptionChange(e.target.value)}
              />
              <p className="text-xs text-muted-foreground text-right">
                {localFilters.description.length}/{MAX_DESCRIPTION_LENGTH}
              </p>
            </div>

            {/* Category Filter */}
            <div className="space-y-2 flex-1">
              <Label>{t("filters.category")}</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    className="w-full justify-between font-normal"
                  >
                    <span className="truncate">
                      {localFilters.categories.length === 0
                        ? t("filters.allCategories")
                        : `${localFilters.categories.length} selected`}
                    </span>
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[300px] p-0" align="start">
                  <div className="max-h-[300px] overflow-y-auto p-2">
                    {BUDGET_CATEGORIES.map((category) => (
                      <div
                        key={category}
                        className="flex items-center space-x-2 rounded-sm px-2 py-2 hover:bg-accent cursor-pointer"
                        onClick={() => handleCategoryToggle(category)}
                      >
                        <Checkbox
                          id={`category-${category}`}
                          checked={localFilters.categories.includes(category)}
                          onCheckedChange={() => handleCategoryToggle(category)}
                        />
                        <label
                          htmlFor={`category-${category}`}
                          className="text-sm font-medium leading-none cursor-pointer flex-1"
                        >
                          {t(`categories.${category}`)}
                        </label>
                        {localFilters.categories.includes(category) && (
                          <Check className="h-4 w-4" />
                        )}
                      </div>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>
            </div>

            {/* Date Range Filter */}
            <div className="flex gap-2 flex-1 md:flex-initial">
              <div className="space-y-2 flex-1">
                <Label htmlFor="filter-date-from">{t("filters.from")}</Label>
                <Input
                  id="filter-date-from"
                  type="date"
                  value={localFilters.dateFrom}
                  onChange={(e) => handleDateFromChange(e.target.value)}
                />
              </div>
              <div className="space-y-2 flex-1">
                <Label htmlFor="filter-date-to">{t("filters.to")}</Label>
                <Input
                  id="filter-date-to"
                  type="date"
                  value={localFilters.dateTo}
                  onChange={(e) => handleDateToChange(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-2 justify-end">
            <Button
              onClick={handleApply}
              className="w-full sm:w-28 px-4 sm:px-6"
            >
              {t("buttons.apply")}
            </Button>
            <Button
              onClick={handleClear}
              variant="outline"
              className="w-full sm:w-28 px-4 sm:px-6"
            >
              <X className="h-4 w-4 mr-2" />
              {t("buttons.clear")}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
