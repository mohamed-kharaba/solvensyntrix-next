import { Plus } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { AnimatedSection } from "@/components/animated-section";
import { Section } from "@/components/section";
import { JsonLd } from "@/components/structured-data";
import { absoluteUrl } from "@/lib/site";

export interface FaqItem {
  q: string;
  a: string;
}

interface FaqSectionProps {
  locale: string;
}

/** Home-page FAQ, from the `faq` messages. */
export async function FaqSection({ locale }: FaqSectionProps) {
  const t = await getTranslations({ locale, namespace: "faq" });
  return (
    <FaqBlock
      pagePath={`/${locale}`}
      locale={locale}
      badge={t("badge")}
      headline={t("headline")}
      items={t.raw("items") as FaqItem[]}
    />
  );
}

interface FaqBlockProps {
  locale: string;
  /** URL path of the page the block sits on, for the FAQPage @id. */
  pagePath: string;
  badge: string;
  headline: string;
  items: FaqItem[];
}

/**
 * Short answers to common questions, rendered as native <details> so every
 * answer is in the HTML (for search engines and AI assistants) and works
 * without JS. Only facts already stated elsewhere on the site belong here:
 * the FAQPage JSON-LD is built from the same items, so it always matches the
 * visible text.
 */
export function FaqBlock({ locale, pagePath, badge, headline, items }: FaqBlockProps) {
  return (
    <Section id="faq">
      <JsonLd
        graph={[
          {
            "@type": "FAQPage",
            "@id": absoluteUrl(`${pagePath}#faq`),
            inLanguage: locale,
            mainEntity: items.map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          },
        ]}
      />

      <AnimatedSection variant="fade-up">
        <span className="inline-flex items-center rounded-ds-full border border-hairline-strong bg-surface-elevated px-3 py-1 font-sans text-xs text-body-text mb-6">
          {badge}
        </span>
      </AnimatedSection>

      <div className="grid lg:grid-cols-[2fr_3fr] gap-10 lg:gap-16 items-start">
        <AnimatedSection variant="fade-right">
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] leading-none tracking-tight text-ink">
            {headline}
          </h2>
        </AnimatedSection>

        <AnimatedSection variant="fade-left" delay={0.15}>
          <div className="border-t border-hairline">
            {items.map(({ q, a }, i) => (
              <details key={i} className="group border-b border-hairline">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 font-sans text-base font-medium text-ink [&::-webkit-details-marker]:hidden">
                  <h3 className="text-start">{q}</h3>
                  <Plus
                    size={16}
                    aria-hidden
                    className="shrink-0 text-body-text transition-transform duration-200 group-open:rotate-45"
                  />
                </summary>
                <p className="pb-5 font-body text-sm text-body-text leading-relaxed">
                  {a}
                </p>
              </details>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </Section>
  );
}
