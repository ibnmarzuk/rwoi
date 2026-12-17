// Website content drawn from the ROWI Organisation & Website Build Brief.
// News, reports and impact figures are intentionally empty: the brief forbids
// placeholder facts. Add entries here only once they are verified and approved.

export const vision =
  "To build a compassionate society where orphans and vulnerable widows have access to basic necessities, education, opportunities and the support needed to live with dignity.";

export const mission =
  "To mobilise charitable contributions, provide sustainable assistance and empower orphans and widows through educational sponsorship, food support, financial assistance, healthcare assistance and livelihood development.";

export const values = [
  { name: "Amanah", gloss: "Trustworthiness", text: "We handle every donation responsibly and use restricted donations only for the purpose stated by the donor." },
  { name: "Ikhlas", gloss: "Sincerity", text: "We serve for the sake of Allah, not for publicity, status or personal gain." },
  { name: "Rahmah", gloss: "Compassion", text: "We treat every beneficiary with kindness, patience and respect." },
  { name: "Ihsan", gloss: "Excellence", text: "We plan carefully, assess needs and deliver support responsibly." },
  { name: "Transparency", gloss: null, text: "We keep accurate records and publish understandable financial and activity reports." },
  { name: "Dignity & privacy", gloss: null, text: "We protect personal information and never make public humiliation a condition for receiving help." },
  { name: "Sustainability", gloss: null, text: "We seek long-term solutions alongside urgent relief." },
];

export type Programme = {
  slug: string;
  title: string;
  short: string;
  purpose: string;
  activities: string[];
  flagship?: { name: string; text: string };
  note?: string;
  fund: FundId;
};

export const programmes: Programme[] = [
  {
    slug: "orphan-care",
    title: "Orphan Care",
    short: "Education, food, clothing and care for orphaned children.",
    purpose: "To support orphaned children with essential needs and opportunities for a better future.",
    activities: [
      "Educational sponsorship",
      "School fees and learning materials",
      "Uniforms",
      "Food support",
      "Eid clothing and gifts",
      "Approved medical assistance",
      "Individual or family-based sponsorship",
    ],
    flagship: {
      name: "Orphan Educational Sponsorship Scheme",
      text: "Donors may contribute towards a child's education for a defined period, with confidential progress updates and proper records.",
    },
    fund: "orphan",
  },
  {
    slug: "widow-support",
    title: "Widow Support & Empowerment",
    short: "Relief and livelihood support for vulnerable widows.",
    purpose: "To support vulnerable widows and, where appropriate, help them build more secure livelihoods.",
    activities: [
      "Food packages",
      "Emergency financial assistance",
      "Medical support",
      "School support for dependants",
      "Vocational tools",
      "Small-business starter support following a needs and viability assessment",
    ],
    flagship: {
      name: "Widow Empowerment Scheme",
      text: "Support may include training, equipment or carefully monitored start-up assistance — not only one-off cash gifts.",
    },
    fund: "widow",
  },
  {
    slug: "ramadan-eid",
    title: "Ramadan & Eid Charity",
    short: "Seasonal food packs, iftar and Eid support.",
    purpose: "To ease hardship for vulnerable households during Ramadan and Eid.",
    activities: [
      "Ramadan food packs",
      "Iftar support",
      "Eid clothing for children",
      "Assistance to vulnerable households",
    ],
    note: "Any Sadaqatul Fitr or Zakat activity follows its own applicable Islamic rules and is accounted for separately.",
    fund: "seasonal",
  },
  {
    slug: "emergency",
    title: "Emergency Humanitarian Assistance",
    short: "Help for urgent and exceptional hardship.",
    purpose: "To respond to urgent and exceptional hardship using clear eligibility and approval procedures.",
    activities: [
      "Urgent food needs",
      "Emergency medical assistance",
      "Temporary shelter support",
      "Other exceptional hardship cases",
    ],
    fund: "general",
  },
];

export type FundId = "general" | "orphan" | "widow" | "education" | "seasonal";

export const funds: { id: FundId; name: string; use: string }[] = [
  { id: "general", name: "General Sadaqah", use: "General charitable work and approved programme needs." },
  { id: "orphan", name: "Orphan Support", use: "Approved assistance for orphaned children." },
  { id: "widow", name: "Widow Support", use: "Approved assistance for vulnerable widows." },
  { id: "education", name: "Education Sponsorship", use: "Education-related costs for approved students." },
  { id: "seasonal", name: "Ramadan / Eid Appeal", use: "The specific seasonal activity stated in the appeal." },
];

// Optional suggested amounts (NGN). Any amount is welcome.
export const suggestedAmounts = [2000, 5000, 10000, 25000];

export type NewsPost = { slug: string; title: string; date: string; summary: string; body: string[] };
export const news: NewsPost[] = [];

export type Report = { title: string; period: string; file: string };
export const reports: Report[] = [];

export type ImpactFigure = { label: string; value: string };
export const impactFigures: ImpactFigure[] = [];

export const inspiration = [
  {
    text: "They ask you concerning orphans. Say: Improving their condition is best.",
    source: "Qur'an, Surah Al-Baqarah 2:220",
  },
  {
    text: "I and the one who sponsors an orphan will be in Paradise like this.",
    source: "Sahih al-Bukhari",
  },
  {
    text: "The one who strives to help the widow and the poor is like the one who strives in the cause of Allah.",
    source: "Sahih al-Bukhari and Sahih Muslim",
  },
];
