import { create } from "zustand";

// Key of the inquiry type chosen in the contact form (a key of `contact.types`
// in the messages, e.g. "investment"). The persona buttons in the CTA section
// set it so the form opens with the right type already selected.
interface ContactState {
  inquiryType: string;
  setInquiryType: (value: string) => void;
}

export const useContactStore = create<ContactState>((set) => ({
  inquiryType: "",
  setInquiryType: (value) => set({ inquiryType: value }),
}));
