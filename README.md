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

## Updating content

| What | Where |
| --- | --- |
| Contact details, registration wording, Zakat switch | `src/lib/site.ts` |
| Programmes, values, funds, suggested amounts | `src/lib/content.ts` |
| News posts, reports, impact figures | `src/lib/content.ts` (`news`, `reports`, `impactFigures`) |
| Report PDFs | `public/reports/` |
| Policy text (**draft — needs trustee review**) | `src/app/policies/[slug]/page.tsx` |

Per the brief, nothing unconfirmed is invented: sections without approved data show a "Coming soon" notice until real data is added.

## Before launch (brief §14)

- [ ] Official email, phone/WhatsApp, social accounts → `site.contact`
- [ ] Legal registration wording → `site.registration`
- [ ] Approved Paystack account → `PAYSTACK_SECRET_KEY`
- [ ] Monitored inbox for forms → `RESEND_API_KEY`, `FORMS_TO_EMAIL`, `FORMS_FROM_EMAIL`
- [ ] Founder biography and consenting trustees/team
- [ ] Approved logo (current mark in `src/components/Logo.tsx` is interim) and consent-based photographs
- [ ] Trustee/legal review of policy pages
- [ ] Decision on Zakat (stays off until separate controls exist)
