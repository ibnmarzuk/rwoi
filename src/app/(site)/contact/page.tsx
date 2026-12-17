import type { Metadata } from "next";
import Link from "next/link";
import { Field, Form } from "@/components/Form";
import { PageHero, Pending, Section } from "@/components/ui";
import { getSettings } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Rahmah Orphans & Widows Initiative (ROWI).",
};

export default async function ContactPage() {
  const contact = await getSettings();
  const hasDetails = contact.email || contact.phone || contact.whatsapp || contact.social.length;

  return (
    <>
      <PageHero eyebrow="Contact Us" title="We'd love to hear from you." />
      <Section className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <aside className="space-y-6">
          {hasDetails ? (
            <ul className="space-y-4">
              {contact.email && (
                <li>
                  <span className="label">Email</span>
                  <a href={`mailto:${contact.email}`} className="text-green-700 underline">
                    {contact.email}
                  </a>
                </li>
              )}
              {contact.phone && (
                <li>
                  <span className="label">Phone</span>
                  <a href={`tel:${contact.phone}`} className="text-green-700 underline">
                    {contact.phone}
                  </a>
                </li>
              )}
              {contact.whatsapp && (
                <li>
                  <span className="label">WhatsApp</span>
                  <a href={`https://wa.me/${contact.whatsapp}`} className="text-green-700 underline">
                    Message us on WhatsApp
                  </a>
                </li>
              )}
              {contact.social.map((s) => (
                <li key={s.href}>
                  <span className="label">{s.label}</span>
                  <a href={s.href} className="text-green-700 underline" rel="noopener noreferrer" target="_blank">
                    {s.href.replace(/^https?:\/\//, "")}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <Pending>Our official email, phone and social media accounts will be listed here once approved. In the meantime, please use the form.</Pending>
          )}
          <p className="text-sm text-muted">
            To request assistance, please use the confidential{" "}
            <Link href="/get-help" className="font-semibold text-green-700 underline">
              Get Help form
            </Link>{" "}
            instead.
          </p>
        </aside>

        <Form kind="contact" submitLabel="Send message">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" name="name" required autoComplete="name" />
            <Field label="Email" name="email" type="email" required autoComplete="email" />
            <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
            <Field label="Subject" name="subject" />
          </div>
          <Field label="Message" name="message" rows={6} required />
        </Form>
      </Section>
    </>
  );
}
