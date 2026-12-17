import type { Metadata } from "next";
import { Field, Form } from "@/components/Form";
import { PageHero, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Volunteer / Partner With Us",
  description: "Volunteer with ROWI or partner with us to support orphans and vulnerable widows.",
};

export default function VolunteerPage() {
  return (
    <>
      <PageHero eyebrow="Get Involved" title="Volunteer or partner with ROWI.">
        Your time, skills and networks help us reach more people with care and accountability.
      </PageHero>

      <Section className="grid gap-16 lg:grid-cols-2">
        <div>
          <h2 className="h2">Volunteer</h2>
          <p className="mt-3 text-muted">
            We welcome help with distributions, welfare follow-up, administration, finance, communications and more.
          </p>
          <div className="mt-8">
            <Form kind="volunteer" submitLabel="Register interest">
              <Field label="Full name" name="name" required autoComplete="name" />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Email" name="email" type="email" required autoComplete="email" />
                <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
              </div>
              <Field label="Town / area" name="area" />
              <Field label="Skills or how you'd like to help" name="skills" rows={3} required />
              <Field label="Availability" name="availability" options={["Weekdays", "Weekends", "Ramadan / seasonal only", "Remote only", "Flexible"]} />
            </Form>
          </div>
        </div>

        <div>
          <h2 className="h2">Partner with us</h2>
          <p className="mt-3 text-muted">
            We work with trusted Imams, scholars, schools, Madrasahs, community representatives and established
            organisations to identify genuine needs and deliver support well.
          </p>
          <div className="mt-8">
            <Form kind="partner" submitLabel="Send enquiry">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name" name="name" required autoComplete="name" />
                <Field label="Organisation" name="organisation" required autoComplete="organization" />
                <Field label="Email" name="email" type="email" required autoComplete="email" />
                <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
              </div>
              <Field label="How would you like to partner?" name="message" rows={4} required />
            </Form>
          </div>
        </div>
      </Section>
    </>
  );
}
