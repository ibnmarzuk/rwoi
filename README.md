# ROWI — Rahmah Orphans & Widows Initiative website

_Extending Mercy. Restoring Hope. Transforming Lives._

Next.js (App Router) + Tailwind CSS. Built from the _ROWI Organisation & Website Build Brief_.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. In development, form submissions are printed to the terminal instead of emailed.

## Pages

Home · About · Programmes · Donate (+ payment confirmation) · Get Help / Refer · Impact & Reports · News · Volunteer / Partner · Contact · Policies (privacy, terms, donations, safeguarding, complaints)

## Content editor

News, reports, impact figures and contact details are edited at **`/keystatic`** — no code needed.

| Section | What it controls |
| --- | --- |
| News & Updates | Posts on `/news` and the homepage |
| Reports | Downloadable PDFs on `/impact` (files saved to `public/reports/`) |
| Impact figures | Verified numbers on the homepage and `/impact` |
| Contact & registration | Email, phone, WhatsApp, social links (Contact page, footer) and CAC wording |

Content is stored as files in `content/`. Empty sections show a "Coming soon" notice, per the brief's rule against placeholder facts.

**Locally:** run `npm run dev` and open http://localhost:3000/keystatic. Saves write to `content/` and appear on the next page load. Commit and push to publish.

**In production:** the editor commits to GitHub, which triggers a redeploy. One-time setup:

1. Set `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` to any value in `.env.local` (this switches to GitHub mode), run `npm run dev`, open `/keystatic` and follow the prompt to create a GitHub App for `ibnmarzuk/rwoi`.
2. Keystatic writes `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET` and the real app slug to `.env.local`. Copy all four into the hosting provider's environment variables.
3. Install the GitHub App on the repository and add editors as repo collaborators.

Without GitHub setup, `/keystatic` is disabled in production (local mode would write to the server's disk).

## Other content in code

| What | Where |
| --- | --- |
| Programmes, values, funds, suggested amounts, Qur'an & hadith | `src/lib/content.ts` |
| Zakat switch, site name/tagline | `src/lib/site.ts` |
| Policy text (**draft — needs trustee review**) | `src/app/(site)/policies/[slug]/page.tsx` |

## Before launch (brief §14)

- [ ] Official email, phone/WhatsApp, social accounts → editor: Contact & registration
- [ ] Legal registration wording → editor: Contact & registration
- [ ] Approved Paystack account → `PAYSTACK_SECRET_KEY`
- [ ] Monitored inbox for forms → `RESEND_API_KEY`, `FORMS_TO_EMAIL`, `FORMS_FROM_EMAIL`
- [ ] Founder biography and consenting trustees/team
- [ ] Approved logo (current mark in `src/components/Logo.tsx` is interim) and consent-based photographs
- [ ] Trustee/legal review of policy pages
- [ ] Decision on Zakat (stays off until separate controls exist)
- [ ] Islamic Adviser review of the Arabic Qur'an/hadith text
- [ ] GitHub setup for the content editor (see above)
