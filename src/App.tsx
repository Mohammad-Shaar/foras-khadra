import "@/lib/i18n";
import { motion } from "motion/react";
import { Leaf, Menu } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useMemo, useRef, useState } from "react";

import logo from "@/assets/logo.png";
import data from "@/data/opportunities.json";
import type { Opportunity } from "@/types/opportunity";
import { LanguageToggle } from "@/components/LanguageToggle";
import {
  OpportunityFilters,
  type FilterState,
} from "@/components/OpportunityFilters";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { OpportunityCard } from "@/components/OpportunityCard";

function App() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    type: "all",
    funding: "all",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const sectionRef = useRef<HTMLDivElement>(null);
  const opportunities = data as Opportunity[];
  const CARDS_PER_PAGE = 9;

  const navItems = [
    { key: "home", label: t("nav.home") },
    { key: "articles", label: t("nav.articles") },
    { key: "activities", label: t("nav.activities") },
    { key: "opportunities", label: t("nav.opportunities") },
    { key: "network", label: t("nav.network") },
    { key: "about", label: t("nav.about") },
    { key: "contact", label: t("nav.contact") },
  ];

  const filtered = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    return opportunities.filter((o) => {
      if (q && !o.title.toLowerCase().includes(q)) return false;
      if (filters.type !== "all" && o.type !== filters.type) return false;
      if (filters.funding !== "all" && o.fundingStatus !== filters.funding)
        return false;
      return true;
    });
  }, [opportunities, filters]);

  const totalPages = Math.ceil(filtered.length / CARDS_PER_PAGE);
  const paginated = useMemo(() => {
    const start = (currentPage - 1) * CARDS_PER_PAGE;
    return filtered.slice(start, start + CARDS_PER_PAGE);
  }, [filtered, currentPage]);

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const goToPage = (page: number) => {
    const next = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(next);
    setTimeout(() => {
      sectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 0);
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="min-h-screen bg-brand-bg">
      <header className="px-4 pt-10 sm:px-6 lg:px-8">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full bg-brand-green px-4 py-3 sm:px-6 lg:px-8">
          <a href="#" className="flex h-12 w-16 shrink-0 items-center">
            <img
              className="h-full w-full object-contain"
              src={logo}
              alt="Logo"
            />
          </a>

          <ul className="hidden flex-1 items-center justify-center gap-4 text-[13px] text-white lg:flex lg:gap-5 lg:text-[14px]">
            {navItems.map((item) => (
              <li key={item.key}>
                <a
                  href="#"
                  className="whitespace-nowrap transition-colors hover:text-brand-orange"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="gap-2 bg-brand-orange border-brand-orange hover:bg-brand-orange/90"
            >
              <span className="text-brand-bg capitalize">{t("logIn")}</span>
            </Button>
            <LanguageToggle />

            {/* Mobile menu */}
            <Sheet>
              <SheetTrigger asChild>
                <button
                  aria-label="Open menu"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 lg:hidden"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </SheetTrigger>
              <SheetContent
                side={isArabic ? "left" : "right"}
                className="bg-brand-green text-white border-0 w-72"
                dir={isArabic ? "left" : "right"}
              >
                <SheetTitle className="text-white">{t("appTitle")}</SheetTitle>
                <ul className="mt-6 flex flex-col gap-2 text-base">
                  {navItems.map((item) => (
                    <li
                      key={item.key}
                      className="border-b-2 border-brand-bg/10 hover:border-transparent transition-colors"
                    >
                      <a
                        href="#"
                        className="block rounded-lg px-3 py-2 transition-colors hover:bg-white/10 hover:text-brand-orange"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6 flex gap-3"
        >
          <span className="flex justify-center items-center w-10 h-10 bg-brand-orange rounded-full">
            <Leaf size={30} className="fill-brand-bg text-brand-orange" />
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-brand-black sm:text-4xl">
            {t("appTitle")}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <OpportunityFilters filters={filters} onChange={handleFilterChange} />
        </motion.div>

        {paginated.length === 0 ? (
          <div className="rounded-2xl bg-white p-12 text-center text-neutral-500 ring-1 ring-black/5">
            {t("noResults")}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {paginated.map((o) => (
              <OpportunityCard key={o.id} opportunity={o} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-10">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      goToPage(currentPage - 1);
                    }}
                    className={
                      currentPage === 1 ? "pointer-events-none opacity-50" : ""
                    }
                  />
                </PaginationItem>
                {pageNumbers.map((page) => (
                  <PaginationItem key={page}>
                    <PaginationLink
                      href="#"
                      isActive={page === currentPage}
                      onClick={(e) => {
                        e.preventDefault();
                        goToPage(page);
                      }}
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      goToPage(currentPage + 1);
                    }}
                    className={
                      currentPage === totalPages
                        ? "pointer-events-none opacity-50"
                        : ""
                    }
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
