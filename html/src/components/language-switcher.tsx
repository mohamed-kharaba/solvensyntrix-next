"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Languages } from "lucide-react";
import { useUIStore } from "@/store/ui-store";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  className?: string;
}

/**
 * A real link to the same page in the other language (e.g. /ar/terms ↔
 * /en/terms), so search engines can discover and connect both versions.
 * The visible label is the target language's name ("English" / "العربية").
 */
export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const setLangSwitching = useUIStore((s) => s.setLangSwitching);
  const t = useTranslations("nav");

  const nextLocale = locale === "ar" ? "en" : "ar";
  const segments = pathname.split("/");
  segments[1] = nextLocale;
  const nextPath = segments.join("/") || `/${nextLocale}`;

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    // Let modified clicks (new tab/window) through without the overlay.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    setLangSwitching(true);
  }

  return (
    <Link
      href={nextPath}
      hrefLang={nextLocale}
      lang={nextLocale}
      // Only prefetch on hover: avoids fetching the other language on every
      // page view.
      prefetch={false}
      onClick={handleClick}
      title={t("switchLanguageAria")}
      className={cn(
        "inline-flex items-center gap-1.5 h-11 lg:h-9 px-3 rounded-ds-md border border-hairline-strong bg-surface-elevated text-charcoal font-sans text-sm font-medium transition-colors hover:text-ink hover:bg-surface-card",
        className
      )}
    >
      <Languages size={15} aria-hidden />
      <span>{t("switchLanguage")}</span>
    </Link>
  );
}
