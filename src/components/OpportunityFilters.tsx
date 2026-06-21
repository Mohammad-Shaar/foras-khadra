import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { FundingStatus, OpportunityType } from "@/types/opportunity";

export interface FilterState {
  search: string;
  type: OpportunityType | "all";
  funding: FundingStatus | "all";
}

interface Props {
  filters: FilterState;
  onChange: (next: FilterState) => void;
}

export function OpportunityFilters({ filters, onChange }: Props) {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";

  return (
    // FIXED: Changed items-end to md:items-end and bumped gap to gap-4 for better mobile breathing room
    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
      {/* Search Bar */}
      <div className="relative m-0 h-11 w-full md:w-[30%]">
        <Search
          // FIXED: Replaced top-1/3 with perfect centering, and used start-3 instead of JS ternary
          className="pointer-events-none absolute inset-s-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
        />
        <Input
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          placeholder={t("searchPlaceholder")}
          className="h-full ps-10"
          aria-label={t("searchPlaceholder")}
        />
      </div>

      {/* Selects Container */}
      {/* FIXED: Added flex-col to stack on very small phones, side-by-side on tablets (sm:flex-row) */}
      <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
        <div className="w-full">
          <p className="mb-1 text-sm font-medium text-neutral-700">{t("filterByType")}:</p>
          <Select
            dir={isArabic ? "rtl" : "ltr"}
            value={filters.type}
            onValueChange={(v) => onChange({ ...filters, type: v as FilterState["type"] })}
          >
            <SelectTrigger className="h-11 w-full md:w-44">
              <SelectValue placeholder={t("filterByType")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("all")}</SelectItem>
              <SelectItem value="Grant">{t("types.Grant")}</SelectItem>
              <SelectItem value="Training">{t("types.Training")}</SelectItem>
              <SelectItem value="Competition">{t("types.Competition")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="w-full">
          <p className="mb-1 text-sm font-medium text-neutral-700">{t("filterByFunding")}:</p>
          <Select
            dir={isArabic ? "rtl" : "ltr"}
            value={filters.funding}
            onValueChange={(v) => onChange({ ...filters, funding: v as FilterState["funding"] })}
          >
            <SelectTrigger className="h-11 w-full md:w-44">
              <SelectValue placeholder={t("filterByFunding")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("all")}</SelectItem>
              <SelectItem value="Fully Funded">{t("funding.Fully Funded")}</SelectItem>
              <SelectItem value="Partially Funded">{t("funding.Partially Funded")}</SelectItem>
              <SelectItem value="Unfunded">{t("funding.Unfunded")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
