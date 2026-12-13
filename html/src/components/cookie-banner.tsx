"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useConsentStore } from "@/store/consent-store";

export function CookieBanner() {
  const t = useTranslations("cookie");
  const locale = useLocale();
  const { accepted, setConsent, hydrate } = useConsentStore();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    hydrate();
    setHydrated(true);
  }, [hydrate]);

  // Don't render until we've read localStorage, and hide if already decided
  if (!hydrated || accepted !== null) return null;

  // Compact bar: ~15% of a 390×844 phone screen (was ~30–35%), so it no longer
  // hides the hero text and CTAs on first load.
  return (
    <div className="fixed bottom-0 inset-x-0 z-[100] flex justify-center p-3 sm:bottom-4 pointer-events-none">
      <div
        role="region"
        aria-label={t("title")}
        className="pointer-events-auto w-full max-w-3xl rounded-xl border border-hairline-strong bg-canvas/85 backdrop-blur-md shadow-[0_8px_40px_rgba(0,0,0,0.4)] px-4 py-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-5"
      >
        <p className="flex-1 font-body text-[13px] text-body-text leading-snug">
          <span aria-hidden className="select-none me-1.5">🍪</span>
          {t("message")}{" "}
          <Link
            href={`/${locale}/privacy-policy`}
            className="text-link underline underline-offset-2 hover:text-ink transition-colors"
            aria-label={
              locale === "ar"
                ? "اقرأ سياسة الخصوصية"
                : "Read our Privacy Policy"
            }
          >
            {t("learnMore")}
          </Link>
        </p>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setConsent(true)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center h-9 px-5 rounded-ds-md bg-ink text-canvas font-sans text-sm font-medium transition-colors hover:bg-surface-light"
          >
            {t("accept")}
          </button>
          <button
            onClick={() => setConsent(false)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center h-9 px-5 rounded-ds-md border border-hairline-strong bg-transparent text-charcoal font-sans text-sm font-medium transition-colors hover:text-ink hover:bg-surface-elevated"
          >
            {t("decline")}
          </button>
        </div>
      </div>
    </div>
  );
}
