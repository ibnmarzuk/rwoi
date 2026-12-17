import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { funds, type FundId } from "@/lib/content";
import { paymentsEnabled, site } from "@/lib/site";
import { DonateForm } from "@/components/DonateForm";
import { PageHero, Pending, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Donate",
  description: "Give Sadaqah to ROWI and choose where your donation goes: orphan support, widow support, education or seasonal appeals.",
};

async function FundAwareForm({ searchParams }: { searchParams: PageProps<"/donate">["searchParams"] }) {
  const { fund } = await searchParams;
  const defaultFund: FundId = funds.some((f) => f.id === fund) ? (fund as FundId) : "general";
  return <DonateForm defaultFund={defaultFund} />;
}

export default function DonatePage({ searchParams }: PageProps<"/donate">) {
  return (
    <>
      <PageHero eyebrow="Donate" title="Your Sadaqah, handled with Amanah.">
        Choose where your gift goes. Donations made to a named fund are used only for that purpose.
      </PageHero>

      <Section className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          {paymentsEnabled ? (
            <Suspense fallback={<DonateForm defaultFund="general" />}>
              <FundAwareForm searchParams={searchParams} />
            </Suspense>
          ) : (
            <div className="space-y-6">
              <Pending>
                Online giving will open once ROWI&apos;s official bank account and payment gateway have been approved.
                We will never ask you to send money to a personal account.
              </Pending>
              <div>
                <h2 className="font-serif text-2xl text-green-900">Our donation funds</h2>
                <ul className="mt-4 space-y-3">
                  {funds.map((f) => (
                    <li key={f.id} className="rounded-xl border border-green-900/10 p-4">
                      <span className="font-semibold text-green-950">{f.name}</span>
                      <span className="block text-sm text-muted">{f.use}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl bg-green-50 p-6">
            <h2 className="font-serif text-xl text-green-900">Ways to give</h2>
            <ul className="mt-3 space-y-1 text-sm text-muted">
              <li>One-time donations</li>
              <li>Weekly or monthly Sadaqah</li>
              <li>Recurring pledges</li>
              <li>Educational sponsorship</li>
              <li>Seasonal appeals</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-green-50 p-6">
            <h2 className="font-serif text-xl text-green-900">Your receipt</h2>
            <p className="mt-3 text-sm text-muted">
              Each donation receives an acknowledgement showing the date, amount, payment channel and the fund you chose.
            </p>
          </div>
          <div className="rounded-2xl border border-gold-500/40 p-6 text-sm text-muted">
            <h2 className="font-semibold text-green-950">Important</h2>
            {!site.acceptsZakat && (
              <p className="mt-2">
                ROWI does not currently accept Zakat. Zakat has specific eligible recipients and will only be accepted
                once separate controls and qualified Islamic guidance are in place.
              </p>
            )}
            <p className="mt-2">Donations to ROWI are not currently confirmed as tax-deductible.</p>
            <p className="mt-2">
              See our{" "}
              <Link href="/policies/donations" className="font-semibold text-green-700 underline">
                Donation &amp; Refund Policy
              </Link>
              .
            </p>
          </div>
        </aside>
      </Section>
    </>
  );
}
