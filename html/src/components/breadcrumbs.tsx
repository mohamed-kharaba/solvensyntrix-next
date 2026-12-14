import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Crumb {
  label: string;
  /** Omitted for the current page. */
  href?: string;
}

/** Visible breadcrumb trail; mirrors the BreadcrumbList JSON-LD. */
export function Breadcrumbs({ items, locale }: { items: Crumb[]; locale: string }) {
  const Separator = locale === "ar" ? ChevronLeft : ChevronRight;
  return (
    <nav aria-label={locale === "ar" ? "مسار التنقل" : "Breadcrumb"}>
      <ol className="flex flex-wrap items-center gap-1 font-sans text-sm text-body-text">
        {items.map((c, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <Separator size={14} aria-hidden className="text-charcoal" />}
            {c.href ? (
              <Link
                href={c.href}
                className="inline-flex min-h-11 items-center hover:text-ink transition-colors"
              >
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
