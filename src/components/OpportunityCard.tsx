import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { Calendar, MapPin, Globe, Tag, Wallet, ArrowRight } from "lucide-react";
import type { Opportunity } from "@/types/opportunity";

const typeColor: Record<Opportunity["type"], string> = {
  Grant: "bg-brand-green-light text-brand-black",
  Training: "bg-brand-blue-light text-white",
  Competition: "bg-brand-green text-white",
};

export function OpportunityCard({ opportunity }: { opportunity: Opportunity }) {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";
  const date = new Date(opportunity.deadline);
  const formatted = date.toLocaleDateString(
    i18n.language === "ar" ? "ar-EG" : "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    },
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6 }}
      className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition-shadow"
    >
      <div className="relative aspect-16/10 overflow-hidden">
        <img
          src={opportunity.image}
          alt={opportunity.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 inset-s-3 flex gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${typeColor[opportunity.type]}`}
          >
            {t(`types.${opportunity.type}`)}
          </span>
        </div>
      </div>

      <div className="space-y-3 p-5">
        <h3 className="line-clamp-2 text-lg font-bold text-brand-black">
          {opportunity.title}
        </h3>
        <p className="text-sm text-neutral-500">
          {opportunity.organization.split(" ").length > 10
            ? opportunity.organization.split(" ").slice(0, 10).join(" ") + "..."
            : opportunity.organization}
        </p>

        <dl className="grid grid-cols-2 gap-2 pt-2 text-xs text-neutral-700">
          <div className="flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5 text-brand-blue-light" />
            <span>{opportunity.country}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 tex-brand-green" />
            <span>{opportunity.location}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Tag className="h-3.5 w-3.5 text-brand-orange" />
            <span>{t(`types.${opportunity.type}`)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Wallet className="h-3.5 w-3.5 text-brand-green" />
            <span>{t(`funding.${opportunity.fundingStatus}`)}</span>
          </div>
        </dl>

        <div className="flex items-center gap-1.5 border-t border-neutral-100 pt-3 text-sm font-medium text-brand-black">
          <Calendar className="h-4 w-4 text-brand-orange" />
          <span className="text-neutral-500">{t("deadline")}:</span>
          <span>{formatted}</span>
        </div>

        <a
          href="#"
          className="flex items-center justify-center gap-2 w-full rounded-lg bg-brand-orange hover:bg-brand-orange/80 py-2 text-sm font-bold text-white"
        >
          {t("vDetails")}
          <ArrowRight className={`h-4 w-4 ${isArabic && "rotate-180"}`} />
        </a>
      </div>
    </motion.article>
  );
}
