import type { TranslationValues } from "next-intl";
import { AnimatedSection } from "@/components/animated-section";
import { Section } from "@/components/section";
import { PersonaLinks } from "@/components/persona-links";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type TFn = ((key: any, values?: TranslationValues) => string) & {
  raw: (key: string) => unknown;
};

// Order of the persona buttons; each key matches an option in `contact.types`.
const PERSONA_TYPES = ["software", "marketing", "marketEntry", "investment"] as const;

interface CtaSectionProps {
  t: TFn;
  locale: string;
}

export function CtaSection({ t, locale }: CtaSectionProps) {
  return (
    <Section>
        <AnimatedSection variant="scale-up">
          <div className="relative rounded-ds-lg border border-hairline-strong bg-surface-card p-10 lg:p-16 text-center overflow-hidden">
            {/* top-center blue glow */}
            <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full bg-accent-blue opacity-10 blur-3xl" />
            {/* bottom-left orange glow */}
            <div aria-hidden className="pointer-events-none absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-accent-orange opacity-[0.07] blur-3xl" />
            {/* bottom-right green glow */}
            <div aria-hidden className="pointer-events-none absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-accent-green opacity-[0.06] blur-3xl" />
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-none tracking-tight text-ink">
              {t("headline")}
            </h2>
            <p className="mt-6 font-body text-base text-body-text max-w-2xl mx-auto leading-relaxed">
              {t("body")}
            </p>
            <p className="mt-10 font-sans text-sm text-body-text">
              {t("personaLabel")}
            </p>
            <PersonaLinks
              locale={locale}
              personas={PERSONA_TYPES.map((type) => ({
                type,
                label: (t.raw("personas") as Record<string, string>)[type],
              }))}
            />
          </div>
        </AnimatedSection>
    </Section>
  );
}
