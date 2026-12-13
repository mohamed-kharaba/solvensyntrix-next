"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useContactStore } from "@/store/contact-store";

interface Persona {
  /** Key of the matching option in `contact.types`. */
  type: string;
  label: string;
}

interface PersonaLinksProps {
  locale: string;
  personas: Persona[];
}

/**
 * One button per visitor intent. Each jumps to the contact form with the
 * matching inquiry type already selected, so the message arrives tagged.
 * Plain links: without JS they still reach #contact.
 */
export function PersonaLinks({ locale, personas }: PersonaLinksProps) {
  const setInquiryType = useContactStore((s) => s.setInquiryType);

  return (
    <ul className="mt-4 grid gap-3 sm:grid-cols-2 max-w-2xl mx-auto">
      {personas.map(({ type, label }, i) => (
        <li key={type}>
          <Link
            href={`/${locale}/#contact`}
            onClick={() => setInquiryType(type)}
            className={
              i === 0
                ? "flex h-11 w-full items-center justify-between gap-2 rounded-ds-md bg-ink px-4 font-sans text-sm font-medium text-canvas transition-colors hover:bg-surface-light"
                : "flex h-11 w-full items-center justify-between gap-2 rounded-ds-md border border-hairline-strong bg-surface-elevated px-4 font-sans text-sm font-medium text-ink transition-colors hover:bg-surface-card"
            }
          >
            {label}
            <ArrowRight size={15} aria-hidden className="shrink-0 rtl:-scale-x-100" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
