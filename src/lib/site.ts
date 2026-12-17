// Central site configuration. Contact details and registration wording are
// edited in the content editor (/keystatic → Contact & registration).

export const site = {
  name: "Rahmah Orphans & Widows Initiative",
  shortName: "ROWI",
  tagline: "Extending Mercy. Restoring Hope. Transforming Lives.",
  description:
    "Rahmah Orphans & Widows Initiative (ROWI) is a charitable initiative committed to supporting orphans and vulnerable widows through education, essential assistance, food support and opportunities for sustainable livelihoods.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  founder: "Adam Olugbon",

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
