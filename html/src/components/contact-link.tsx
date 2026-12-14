"use client";

import Link from "next/link";
import { useContactStore } from "@/store/contact-store";

interface ContactLinkProps {
  locale: string;
  /** Key of the inquiry type to preselect (a key of `contact.types`). */
  type: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Link to the contact form on the home page that preselects the inquiry type,
 * so a message sent from a service page arrives tagged. Without JS it is a
 * plain link to #contact.
 */
export function ContactLink({ locale, type, className, children }: ContactLinkProps) {
  const setInquiryType = useContactStore((s) => s.setInquiryType);
  return (
    <Link
      href={`/${locale}/#contact`}
      onClick={() => setInquiryType(type)}
      className={className}
    >
      {children}
    </Link>
  );
}
