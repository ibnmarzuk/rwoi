import type { Metadata } from "next";
import Link from "next/link";
import { mission, values, vision } from "@/lib/content";
import { site } from "@/lib/site";
import { PageHero, Pending, Section } from "@/components/ui";
import { Inspiration } from "@/components/Inspiration";

export const metadata: Metadata = {
  title: "About Us",
  description: "The story, vision, mission, values and governance of Rahmah Orphans & Widows Initiative (ROWI).",
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Serving orphans and widows with mercy, dignity and accountability.">
        ROWI is an organised charitable initiative that identifies genuine needs, provides appropriate support, protects
        beneficiaries&apos; dignity and reports clearly to donors.
      </PageHero>

      <Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="h2 mt-3">Why ROWI exists</h2>
            <div className="prose-rowi mt-5">
              <p>
                Rahmah Orphans &amp; Widows Initiative was founded by {site.founder} to care for orphaned children and to
                assist and empower vulnerable widows. Our work is funded by voluntary Sadaqah and other clearly designated
                charitable donations.
              </p>
              <p>
                We are beginning with a small, carefully managed pilot and will expand only when we have adequate funds,
                people and systems. Our long-term ambition is a transparent, sustainable humanitarian organisation with
                trusted partners and established programmes.
              </p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-2xl bg-green-50 p-7">
              <h3 className="eyebrow">Vision</h3>
              <p className="mt-3 font-serif text-xl leading-snug text-green-900">{vision}</p>
            </div>
            <div className="rounded-2xl bg-green-50 p-7">
              <h3 className="eyebrow">Mission</h3>
              <p className="mt-3 font-serif text-xl leading-snug text-green-900">{mission}</p>
            </div>
          </div>
        </div>
      </Section>

      <section className="bg-green-50">
        <div className="container-x py-16 sm:py-20">
          <p className="eyebrow">Our values</p>
          <h2 className="h2 mt-3">What guides us</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <li key={v.name} className="reveal rounded-2xl bg-white p-6" style={{ "--i": i % 3 } as React.CSSProperties}>
                <h3 className="font-serif text-xl text-green-900">
                  {v.name}
                  {v.gloss && <span className="ml-2 text-sm font-sans text-gold-600">{v.gloss}</span>}
                </h3>
                <p className="mt-2 text-sm text-muted">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Inspiration id="about-inspiration-pattern" />

      <Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">Founder</p>
            <h2 className="h2 mt-3">{site.founder}</h2>
            <div className="mt-5">
              <Pending>The founder&apos;s approved biography will be published here.</Pending>
            </div>
          </div>
          <div>
            <p className="eyebrow">Governance</p>
            <h2 className="h2 mt-3">Our commitment to accountability</h2>
            <div className="prose-rowi mt-5">
              <ul>
                <li>No single person controls the entire donation process.</li>
                <li>Significant payments require at least two authorised approvals.</li>
                <li>Restricted donations are used only for their stated purpose and are never silently redirected.</li>
                <li>Separate records are kept for each fund, and every distribution is recorded with its approval and evidence.</li>
                <li>We publish regular summaries of donations received and spending by programme.</li>
              </ul>
              <p>
                Trustees and team members will be listed here once they have consented.{" "}
                <Link href="/impact" className="font-semibold text-green-700 underline">
                  See our reports
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
