// Central site configuration.
// Anything marked `null` has not been confirmed by the founder/trustees yet
// (brief §14). The UI shows a clear "pending approval" notice instead of
// inventing a value. Fill these in once they are approved.

export const site = {
  name: "Rahmah Orphans & Widows Initiative",
  shortName: "ROWI",
  tagline: "Extending Mercy. Restoring Hope. Transforming Lives.",
  description:
    "Rahmah Orphans & Widows Initiative (ROWI) is a charitable initiative committed to supporting orphans and vulnerable widows through education, essential assistance, food support and opportunities for sustainable livelihoods.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  founder: "Adam Olugbon",

  // §14.3 — official contact details. Set when approved.
  contact: {
    email: null as string | null,
    phone: null as string | null,
    whatsapp: null as string | null, // international format, e.g. "2348000000000"
    address: null as string | null,
    social: [] as { label: string; href: string }[],
  },

  // §14.4 — legal registration wording. Leave null until confirmed with CAC.
  registration: null as string | null,

  // §14.8 — Zakat stays off until qualified guidance and separate controls exist.
  acceptsZakat: false,
};

export const nav = [
  { href: "/about", label: "About Us" },
  { href: "/programmes", label: "Programmes" },
  { href: "/impact", label: "Impact & Reports" },
  { href: "/news", label: "News" },
  { href: "/volunteer", label: "Volunteer / Partner" },
  { href: "/contact", label: "Contact" },
];

export const policyLinks = [
  { href: "/policies/privacy", label: "Privacy Notice" },
  { href: "/policies/terms", label: "Terms of Use" },
  { href: "/policies/donations", label: "Donation & Refund Policy" },
  { href: "/policies/safeguarding", label: "Safeguarding Statement" },
  { href: "/policies/complaints", label: "Complaints & Concerns" },
];

export const paymentsEnabled = Boolean(process.env.PAYSTACK_SECRET_KEY);
