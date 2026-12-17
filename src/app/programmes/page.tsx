import type { Metadata } from "next";
import Link from "next/link";
import { programmes } from "@/lib/content";
import { PageHero } from "@/components/ui";
import { programmeArt } from "@/components/Illustrations";

export const metadata: Metadata = {
  title: "Our Programmes",
  description: "Orphan Care, Widow Support & Empowerment, Ramadan & Eid Charity and Emergency Humanitarian Assistance.",
};

export default function ProgrammesPage() {
  return (
    <>
      <PageHero eyebrow="Our Programmes" title="Focused support where it matters most.">
        We begin with a manageable number of programmes and expand only when we have adequate funds, people and systems.
      </PageHero>

      <div className="container-x divide-y divide-green-900/10">
        {programmes.map((p, i) => (
          <section key={p.slug} id={p.slug} className="scroll-mt-24 grid gap-8 py-16 md:grid-cols-[1fr_1.4fr]">
            <div className="reveal">
              <div className="mb-6 h-28 w-28">{programmeArt[p.slug]()}</div>
              <p className="eyebrow">Programme {String.fromCharCode(65 + i)}</p>
              <h2 className="h2 mt-3">{p.title}</h2>
              <p className="mt-4 text-muted">{p.purpose}</p>
              <Link href={`/donate?fund=${p.fund}`} className="btn-green mt-6">
                Support this programme
              </Link>
            </div>
            <div className="reveal" style={{ "--i": 1 } as React.CSSProperties}>
              <h3 className="font-semibold text-green-950">How we help</h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {p.activities.map((a) => (
                  <li key={a} className="flex gap-2 text-muted">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                    {a}
                  </li>
                ))}
              </ul>
              {p.flagship && (
                <div className="mt-6 rounded-2xl bg-green-50 p-6">
                  <p className="eyebrow">Flagship project</p>
                  <h4 className="mt-2 font-serif text-xl text-green-900">{p.flagship.name}</h4>
                  <p className="mt-2 text-sm text-muted">{p.flagship.text}</p>
                </div>
              )}
              {p.note && <p className="mt-6 text-sm text-muted italic">{p.note}</p>}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
