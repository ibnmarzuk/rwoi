import { collection, config, fields, singleton } from "@keystatic/core";

// Content editor available at /keystatic.
// - Locally (no GitHub app configured) it edits files on disk.
// - In production it commits changes to GitHub, which triggers a redeploy.
//   See README "Content editor" for the one-time GitHub setup.
export const githubMode = Boolean(process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG);

export default config({
  storage: githubMode ? { kind: "github", repo: "ibnmarzuk/rwoi" } : { kind: "local" },
  ui: {
    brand: { name: "ROWI" },
    navigation: {
      Publish: ["news", "reports", "impact"],
      Settings: ["settings"],
    },
  },
  collections: {
    news: collection({
      label: "News & Updates",
      slugField: "title",
      path: "content/news/*",
      format: { contentField: "body" },
      entryLayout: "content",
      columns: ["title", "date"],
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        date: fields.date({ label: "Date", defaultValue: { kind: "today" }, validation: { isRequired: true } }),
        summary: fields.text({
          label: "Summary",
          description: "One or two sentences shown on the homepage.",
          multiline: true,
          validation: { isRequired: true },
        }),
        body: fields.markdoc({
          label: "Body",
          description:
            "Do not include beneficiaries' names, children's photographs, addresses or medical details without informed consent.",
        }),
      },
    }),
    reports: collection({
      label: "Reports",
      slugField: "title",
      path: "content/reports/*",
      columns: ["title", "period"],
      schema: {
        title: fields.slug({ name: { label: "Title", description: "e.g. Quarterly Financial & Activity Report" } }),
        period: fields.text({ label: "Period", description: "e.g. January – March 2027", validation: { isRequired: true } }),
        file: fields.file({
          label: "Report file (PDF)",
          directory: "public/reports",
          publicPath: "/reports/",
          validation: { isRequired: true },
        }),
      },
    }),
  },
  singletons: {
    impact: singleton({
      label: "Impact figures",
      path: "content/impact",
      schema: {
        figures: fields.array(
          fields.object({
            label: fields.text({ label: "Label", description: "e.g. Children supported with school fees" }),
            value: fields.text({ label: "Value", description: "e.g. 24" }),
          }),
          {
            label: "Verified figures",
            description: "Only publish figures that have been verified. Leave empty until real results exist.",
            itemLabel: (props) => `${props.fields.value.value || "?"} — ${props.fields.label.value || "New figure"}`,
          },
        ),
      },
    }),
    settings: singleton({
      label: "Contact & registration",
      path: "content/settings",
      schema: {
        email: fields.text({ label: "Official email" }),
        phone: fields.text({ label: "Phone number", description: "As it should appear, e.g. 0800 000 0000" }),
        whatsapp: fields.text({
          label: "WhatsApp number",
          description: "International format without + or spaces, e.g. 2348000000000",
        }),
        social: fields.array(
          fields.object({
            label: fields.text({ label: "Platform", description: "e.g. Instagram" }),
            href: fields.url({ label: "Profile URL" }),
          }),
          { label: "Approved social media accounts", itemLabel: (props) => props.fields.label.value || "Account" },
        ),
        registration: fields.text({
          label: "Registration wording",
          description: "Exact public wording approved after CAC registration. Leave empty until confirmed.",
          multiline: true,
        }),
      },
    }),
  },
});
