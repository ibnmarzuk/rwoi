import type { Metadata } from "next";
import Link from "next/link";
import { Field, Form } from "@/components/Form";
import { PageHero, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Get Help / Refer a Beneficiary",
  description: "Request assistance or confidentially refer an orphan, widow or family in need to ROWI.",
};

export default function GetHelpPage() {
  return (
    <>
      <PageHero eyebrow="Get Help" title="Request assistance or refer someone in need.">
        Requests are handled confidentially by our welfare team and are never published.
      </PageHero>

      <Section className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <aside className="space-y-5 text-sm text-muted">
          <div className="rounded-2xl bg-green-50 p-6">
            <h2 className="font-serif text-xl text-green-900">Before you submit</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-green-950">Submitting this form does not guarantee assistance.</strong> Every
                request is assessed fairly and consistently against our available funds and programmes.
              </li>
              <li>Please share only what is needed. Do not upload documents or include children&apos;s full names.</li>
              <li>Receiving help never depends on photographs, publicity or sharing your story publicly.</li>
              <li>We may contact you to verify details, often with the help of a trusted community referee.</li>
            </ul>
          </div>
          <p>
            Read how we protect your information in our{" "}
            <Link href="/policies/privacy" className="font-semibold text-green-700 underline">
              Privacy Notice
            </Link>{" "}
            and{" "}
            <Link href="/policies/safeguarding" className="font-semibold text-green-700 underline">
              Safeguarding Statement
            </Link>
            .
          </p>
        </aside>

        <Form kind="referral" submitLabel="Submit request">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Your name" name="name" required autoComplete="name" />
            <Field
              label="I am"
              name="relationship"
              options={["Requesting help for myself", "Referring someone else", "A community leader / Imam / teacher"]}
            />
            <Field label="Phone number" name="phone" type="tel" required autoComplete="tel" />
            <Field label="Email" name="email" type="email" autoComplete="email" />
            <Field label="Town / area" name="area" required hint="General area only — no full address." />
            <Field label="Number of dependants" name="dependants" type="number" />
            <Field
              label="Type of need"
              name="needType"
              required
              options={["Orphan support", "Widow support", "Education", "Food", "Medical", "Emergency", "Other"]}
            />
            <Field label="Urgency" name="urgency" options={["Urgent", "Within a month", "Not urgent"]} />
          </div>
          <Field label="Briefly describe the situation and the help needed" name="message" rows={5} required />
          <label className="flex gap-3 text-sm text-muted">
            <input type="checkbox" name="consent" value="yes" required className="mt-1 accent-green-800" />
            <span>
              I confirm the information is accurate and that I have permission to share it. I understand ROWI will use it
              only to assess this request. <span className="text-gold-600">*</span>
            </span>
          </label>
        </Form>
      </Section>
    </>
  );
}
