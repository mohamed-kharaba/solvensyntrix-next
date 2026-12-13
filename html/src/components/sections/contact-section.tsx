"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Send, CheckCircle2, AlertCircle, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import dynamic from "next/dynamic";
import { AnimatedSection } from "@/components/animated-section";
import { Section } from "@/components/section";
import { useInView } from "@/hooks/use-in-view";
import { useContactStore } from "@/store/contact-store";

// Heavy canvas visual, below the fold — load it lazily so it stays out of the
// initial JS bundle and doesn't add to TBT on first load.
const NetworkGlobe = dynamic(
  () => import("@/components/network-globe").then((m) => m.NetworkGlobe),
  { ssr: false },
);

interface ContactFormFields {
  name: string;
  email: string;
  message: string;
}

interface ContactPayload extends ContactFormFields {
  type: string;
  locale: string;
}

type SubmitStatus = "idle" | "pending" | "success" | "error";

const EMPTY_FORM: ContactFormFields = { name: "", email: "", message: "" };

async function submitContact(data: ContactPayload): Promise<void> {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to send");
}

export function ContactSection() {
  const t = useTranslations("contact");
  const locale = useLocale();
  // { key: label }, in display order. The key is stable across languages; the
  // localized label is what gets sent, so the email reads naturally.
  const types = t.raw("types") as Record<string, string>;

  const [form, setForm] = useState<ContactFormFields>(EMPTY_FORM);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const inquiryType = useContactStore((s) => s.inquiryType);
  const setInquiryType = useContactStore((s) => s.setInquiryType);

  // Mount the canvas globe only once the section is near the viewport, so its
  // chunk and animation loop cost nothing for visitors who never scroll here.
  const { ref: globeRef, inView: globeNear } = useInView<HTMLDivElement>({
    rootMargin: "400px 0px",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "pending") return;
    setStatus("pending");
    try {
      await submitContact({
        ...form,
        type: types[inquiryType] ?? "",
        locale,
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const inputCls =
    "w-full h-10 rounded-ds-md border border-hairline-strong bg-surface-card px-3.5 font-sans text-sm text-ink placeholder:text-stone outline-none focus:border-ink transition-colors";

  return (
    <Section id="contact" className="overflow-hidden">
        <AnimatedSection variant="fade-up">
          <span className="inline-flex items-center rounded-ds-full border border-hairline-strong bg-surface-elevated px-3 py-1 font-sans text-xs text-body-text mb-6 shadow-[0_0_10px_rgba(59,158,255,0.18)]">
            {t("badge")}
          </span>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">

          {/* Left — title + body + form */}
          <AnimatedSection variant="fade-right" className="flex flex-col gap-8">
            <div>
              <h2 className="font-display text-[clamp(2rem,4vw,3rem)] leading-none tracking-tight text-ink">
                {t("headline")}
              </h2>
              <p className="mt-5 font-body text-base text-body-text leading-relaxed">
                {t("body")}
              </p>
            </div>

            {/* Form — no card wrapper, just the fields */}
            {status === "success" ? (
              <div className="flex flex-col items-center gap-6 py-12 text-center">
                {/* Glow ring + icon */}
                <div className="relative flex items-center justify-center">
                  <div className="absolute h-20 w-20 rounded-full bg-accent-green/10 blur-xl" />
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-accent-green/30 bg-surface-card shadow-[0_0_24px_rgba(17,255,153,0.15)]">
                    <CheckCircle2 size={28} className="text-accent-green" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Text */}
                <div className="flex flex-col gap-2">
                  <p className="font-display text-xl tracking-tight text-ink">
                    {t("success")}
                  </p>
                  <p className="font-body text-sm text-body-text leading-relaxed max-w-xs mx-auto">
                    {t("successDetail")}
                  </p>
                </div>

                {/* Send another button */}
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setForm(EMPTY_FORM);
                    setInquiryType("");
                  }}
                  className="inline-flex items-center gap-2 rounded-ds-md border border-hairline-strong bg-surface-card px-4 py-2 font-sans text-sm text-body-text transition-colors hover:border-accent-green/40 hover:text-ink"
                >
                  <RotateCcw size={13} />
                  {t("sendAnother")}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t("namePlaceholder")}
                  aria-label={t("namePlaceholder")}
                  className={inputCls}
                />
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder={t("emailPlaceholder")}
                  aria-label={t("emailPlaceholder")}
                  className={inputCls}
                />
                <select
                  name="type"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  aria-label={t("typePlaceholder")}
                  className={cn(inputCls, "appearance-none")}
                >
                  <option value="" disabled>
                    {t("typePlaceholder")}
                  </option>
                  {Object.entries(types).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
                <textarea
                  required
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder={t("messagePlaceholder")}
                  aria-label={t("messagePlaceholder")}
                  rows={5}
                  className={cn(inputCls, "h-auto resize-none py-2.5")}
                />

                {status === "error" && (
                  <p role="alert" className="flex items-center gap-2 font-sans text-sm text-accent-red">
                    <AlertCircle size={14} />
                    {t("error")}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "pending"}
                  className="w-full inline-flex items-center justify-center gap-2 h-9 px-4 rounded-ds-md bg-ink text-canvas font-sans text-sm font-medium transition-colors hover:bg-surface-light disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === "pending" ? (
                    <>
                      <div className="h-3.5 w-3.5 rounded-full border-2 border-canvas/30 border-t-canvas animate-spin" />
                      {t("submitting")}
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      {t("submit")}
                    </>
                  )}
                </button>
              </form>
            )}
          </AnimatedSection>

          {/* Right — globe, transparent, no card */}
          <AnimatedSection variant="fade-left" delay={0.15} className="min-h-96 lg:min-h-0">
            <div ref={globeRef} className="w-full h-full min-h-96">
              {globeNear && <NetworkGlobe />}
            </div>
          </AnimatedSection>

        </div>
    </Section>
  );
}
