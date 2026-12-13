import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";

/**
 * Localized, branded 404 for anything under /ar or /en that doesn't exist
 * (unknown paths reach it through app/[locale]/[...rest]/page.tsx). Next.js
 * returns a 404 status and adds <meta name="robots" content="noindex">.
 */
export default async function NotFound() {
  const locale = await getLocale();
  const [t, tFooter] = await Promise.all([
    getTranslations({ locale, namespace: "notFound" }),
    getTranslations({ locale, namespace: "footer" }),
  ]);

  return (
    <>
      <Navbar locale={locale} />
      <main className="bg-canvas px-6 py-28 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-sm text-charcoal">{t("code")}</p>
          <h1 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] leading-tight tracking-tight text-ink">
            {t("title")}
          </h1>
          <p className="mt-6 font-body text-base text-body-text leading-relaxed">
            {t("body")}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={`/${locale}`}
              className="inline-flex items-center h-12 px-7 rounded-ds-md bg-ink text-canvas font-sans text-base font-medium transition-colors hover:bg-surface-light"
            >
              {t("home")}
            </Link>
            <Link
              href={`/${locale}/#what-we-build`}
              className="inline-flex items-center h-12 px-7 rounded-ds-md border border-hairline-strong text-ink font-sans text-base font-medium transition-colors hover:bg-surface-elevated"
            >
              {t("services")}
            </Link>
            <Link
              href={`/${locale}/#contact`}
              className="inline-flex items-center h-12 px-7 rounded-ds-md border border-hairline-strong text-ink font-sans text-base font-medium transition-colors hover:bg-surface-elevated"
            >
              {t("contact")}
            </Link>
          </div>
        </div>
      </main>
      <Footer t={tFooter} locale={locale} />
    </>
  );
}
