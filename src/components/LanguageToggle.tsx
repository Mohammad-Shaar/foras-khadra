import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Languages } from "lucide-react";

export function LanguageToggle() {
  const { i18n, t } = useTranslation();

  useEffect(() => {
    const dir = i18n.language === "ar" ? "rtl" : "ltr";
    document.documentElement.setAttribute("dir", dir);
    document.documentElement.setAttribute("lang", i18n.language);
  }, [i18n.language]);

  const toggle = () => i18n.changeLanguage(i18n.language === "ar" ? "en" : "ar");

  return (
    <Button variant="outline" size="sm" onClick={toggle} className="gap-2">
      <Languages className="h-4 w-4 text-brand-green" />
      <span className="hidden md:inline text-brand-green">{t("language")}</span>
    </Button>
  );
}
