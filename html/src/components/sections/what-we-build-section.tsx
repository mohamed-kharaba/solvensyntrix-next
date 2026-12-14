import Link from "next/link";
import { Users, TrendingUp, Megaphone, Code2, CheckCircle, ArrowRight } from "lucide-react";
import type { TranslationValues } from "next-intl";
import { AnimatedSection } from "@/components/animated-section";
import { Section } from "@/components/section";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type TFn = (key: any, values?: TranslationValues) => string;

interface Card {
  number: string;
  title: string;
  points: string[];
  closing: string;
}

interface WhatWeBuildSectionProps {
  t: TFn & { raw: (key: string) => unknown };
  locale: string;
}

const CARD_ICONS = [Users, TrendingUp, Megaphone, Code2];

// Cards that have their own service pages link to their group on /services.
const CARD_LINKS: Record<string, string> = {
  "03": "/services#grow",
  "04": "/services#tech",
};

export function WhatWeBuildSection({ t, locale }: WhatWeBuildSectionProps) {
  const cards = t.raw("cards") as Card[];

  return (
    <Section id="what-we-build">
        <AnimatedSection variant="fade-up">
          <span className="inline-flex items-center rounded-ds-full border border-hairline-strong bg-surface-elevated px-3 py-1 font-sans text-xs text-body-text mb-6 shadow-[0_0_10px_rgba(59,158,255,0.18)]">
            {t("badge")}
          </span>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-none tracking-tight text-ink max-w-2xl">
            {t("headline")}
          </h2>
        </AnimatedSection>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-hairline rounded-ds-lg overflow-hidden border border-hairline-strong items-stretch">
          {cards.map((card, i) => {
            const Icon = CARD_ICONS[i] ?? Users;
            return (
              <AnimatedSection key={card.number} variant="fade-up" delay={i * 0.1} className="h-full">
                <div className="flex flex-col bg-surface-card p-8 h-full">
                  <div className="flex items-start justify-between mb-6">
                    <span className="font-mono text-xs text-charcoal">{card.number}</span>
                    <Icon size={18} className="text-charcoal" />
                  </div>
                  <h3 className="font-sans text-base font-medium text-ink mb-5 leading-snug">
                    {card.title}
                  </h3>
                  <ul className="space-y-2.5 flex-1">
                    {card.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle size={13} className="mt-0.5 shrink-0 text-accent-green" />
                        <span className="font-body text-sm text-body-text">{point}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 font-body text-sm text-charcoal border-t border-hairline pt-5">
                    {card.closing}
                  </p>
                  {CARD_LINKS[card.number] && (
                    <Link
                      href={`/${locale}${CARD_LINKS[card.number]}`}
                      className="mt-4 inline-flex min-h-11 items-center gap-2 font-sans text-sm font-medium text-ink underline-offset-4 hover:underline"
                    >
                      {t("cardLink")}
                      <ArrowRight size={14} aria-hidden className="rtl:-scale-x-100" />
                    </Link>
                  )}
                </div>
              </AnimatedSection>
            );
          })}
        </div>
    </Section>
  );
}
