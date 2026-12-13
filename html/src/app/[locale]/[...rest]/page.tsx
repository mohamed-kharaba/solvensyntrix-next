import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: t("notFoundTitle"),
    robots: { index: false, follow: true },
  };
}

/**
 * Catch-all for unknown paths under a locale (e.g. /ar/xyz). Without it they
 * fall through to Next.js's default unbranded English 404; this sends them to
 * the localized app/[locale]/not-found.tsx instead.
 */
export default function CatchAllPage() {
  notFound();
}
