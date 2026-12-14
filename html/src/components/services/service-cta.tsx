import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { ContactLink } from "@/components/contact-link";
import { Section } from "@/components/section";

interface ServiceCtaProps {
  locale: string;
  /** Inquiry type to preselect in the contact form. */
  type: string;
  title: string;
  body: string;
  button: string;
}

/** Closing call-to-action band for the services hub and service pages. */
export function ServiceCta({ locale, type, title, body, button }: ServiceCtaProps) {
  return (
    <Section>
      <AnimatedSection variant="scale-up">
        <div className="relative overflow-hidden rounded-ds-lg border border-hairline-strong bg-surface-card p-10 text-center lg:p-14">
          <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-accent-blue opacity-10 blur-3xl" />
          <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] leading-none tracking-tight text-ink">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-body text-base leading-relaxed text-body-text">
            {body}
          </p>
          <ContactLink
            locale={locale}
            type={type}
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-ds-md bg-ink px-5 font-sans text-sm font-medium text-canvas transition-colors hover:bg-surface-light"
          >
            {button}
            <ArrowRight size={15} aria-hidden className="rtl:-scale-x-100" />
          </ContactLink>
        </div>
      </AnimatedSection>
    </Section>
  );
}
