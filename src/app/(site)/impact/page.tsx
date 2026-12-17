import type { Metadata } from "next";
import { getImpactFigures, getReports } from "@/lib/cms";
import { PageHero, Pending, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Impact & Reports",
  description: "Verified ROWI project updates, beneficiary figures and donation and expenditure summaries.",
};

export default async function ImpactPage() {
  const [impactFigures, reports] = await Promise.all([getImpactFigures(), getReports()]);

  return (
    <>
      <PageHero eyebrow="Impact & Reports" title="Transparency is part of our Amanah.">
        We publish regular summaries of donations received and spending by programme, using verified figures only.
      </PageHero>

      <Section>
        <h2 className="h2">At a glance</h2>
        <div className="mt-8">
          {impactFigures.length ? (
            <dl className="grid gap-6 sm:grid-cols-3">
              {impactFigures.map((f) => (
                <div key={f.label} className="rounded-2xl bg-green-50 p-6">
                  <dt className="text-sm text-muted">{f.label}</dt>
                  <dd className="mt-1 font-serif text-4xl text-green-900">{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <Pending>Verified impact figures will be published after our first pilot project is completed.</Pending>
          )}
        </div>
      </Section>

      <section className="bg-green-50">
        <div className="container-x py-16">
          <h2 className="h2">Financial &amp; activity reports</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Each report shows the opening balance, donations received, spending by programme and closing balance, and
            explains any administration costs honestly.
          </p>
          <div className="mt-8">
            {reports.length ? (
              <ul className="divide-y divide-green-900/10 rounded-2xl bg-white">
                {reports.map((r) => (
                  <li key={r.file} className="flex items-center justify-between gap-4 p-5">
                    <span>
                      <span className="block font-semibold text-green-950">{r.title}</span>
                      <span className="text-sm text-muted">{r.period}</span>
                    </span>
                    <a href={r.file} className="text-sm font-semibold text-green-700 underline" download>
                      Download
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <Pending>Our first report will be published at the end of the pilot period.</Pending>
            )}
          </div>
        </div>
      </section>

      <Section>
        <h2 className="h2">How we tell stories</h2>
        <p className="mt-4 max-w-2xl text-muted">
          To protect dignity and privacy, we share anonymised case studies and combined figures. We never publish
          children&apos;s names, photographs, addresses or medical details without informed consent and a lawful basis.
        </p>
      </Section>
    </>
  );
}
