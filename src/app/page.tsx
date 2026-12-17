import Link from "next/link";
import { impactFigures, inspiration, mission, news, programmes } from "@/lib/content";
import { site } from "@/lib/site";
import { Pending, Section } from "@/components/ui";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-green-900 text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, #c9a24a 0 2px, transparent 3px), radial-gradient(circle at 70% 60%, #fff 0 1px, transparent 2px)",
            backgroundSize: "48px 48px, 32px 32px",
          }}
        />
        <div className="container-x relative py-20 sm:py-28">
          <p className="eyebrow text-gold-500">Rahmah Orphans &amp; Widows Initiative</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.1] sm:text-6xl">{site.tagline}</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">
            ROWI is a charitable initiative committed to supporting orphans and vulnerable widows through education,
            essential assistance, food support and opportunities for sustainable livelihoods. We work to ensure that
            every contribution is handled with care, accountability and respect for the dignity of those we serve.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/donate" className="btn-primary">
              Donate Now
            </Link>
            <Link href="/programmes" className="btn-outline text-white">
              Our Programmes
            </Link>
            <Link href="/get-help" className="btn-outline text-white">
              Request Assistance
            </Link>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="eyebrow">Our mission</p>
            <h2 className="h2 mt-3">More than a donation page — an accountable charitable initiative.</h2>
          </div>
          <p className="text-lg leading-relaxed text-muted">
            {mission} We identify genuine needs, provide appropriate support, protect beneficiaries&apos; dignity and
            report clearly to donors.
          </p>
        </div>
      </Section>

      <section className="bg-green-50">
        <div className="container-x py-16 sm:py-20">
          <p className="eyebrow">What we do</p>
          <h2 className="h2 mt-3">Our programmes</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {programmes.map((p) => (
              <Link
                key={p.slug}
                href={`/programmes#${p.slug}`}
                className="group rounded-2xl border border-green-900/10 bg-white p-6 transition hover:border-gold-500 hover:shadow-md"
              >
                <h3 className="font-serif text-xl text-green-900">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.short}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-green-700 group-hover:underline">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Section>
        <p className="eyebrow">Impact</p>
        <h2 className="h2 mt-3">Verified impact</h2>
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
            <Pending>
              ROWI is in its pilot stage. Impact figures will appear here once our first projects are complete and the
              numbers are verified. We only publish real results.
            </Pending>
          )}
        </div>
      </Section>

      <section className="bg-green-950 text-white">
        <div className="container-x grid gap-8 py-16 md:grid-cols-3">
          {inspiration.slice(0, 2).map((q) => (
            <figure key={q.source} className={q.source.startsWith("Qur") ? "md:col-span-2" : ""}>
              <blockquote className="font-serif text-2xl leading-snug text-white/95">“{q.text}”</blockquote>
              <figcaption className="mt-3 text-sm text-gold-500">— {q.source}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Latest</p>
            <h2 className="h2 mt-3">News &amp; updates</h2>
          </div>
          <Link href="/news" className="text-sm font-semibold text-green-700 hover:underline">
            All news →
          </Link>
        </div>
        <div className="mt-8">
          {news.length ? (
            <ul className="grid gap-5 md:grid-cols-3">
              {news.slice(0, 3).map((n) => (
                <li key={n.slug} className="rounded-2xl border border-green-900/10 p-6">
                  <time className="text-xs text-muted">{n.date}</time>
                  <h3 className="mt-2 font-serif text-xl text-green-900">
                    <Link href={`/news#${n.slug}`}>{n.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm text-muted">{n.summary}</p>
                </li>
              ))}
            </ul>
          ) : (
            <Pending>Announcements and appeal updates will be posted here.</Pending>
          )}
        </div>
      </Section>

      <section className="bg-gold-100/60">
        <div className="container-x grid gap-6 py-16 md:grid-cols-3">
          {[
            { href: "/donate?fund=orphan", title: "Sponsor an Orphan's Education", cta: "Give to Orphan Support" },
            { href: "/donate?fund=widow", title: "Support a Widow", cta: "Give to Widow Support" },
            { href: "/get-help", title: "Refer a Family in Need", cta: "Make a confidential referral" },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="rounded-2xl bg-white p-7 transition hover:shadow-md">
              <h3 className="font-serif text-2xl text-green-900">{c.title}</h3>
              <span className="mt-4 inline-block text-sm font-semibold text-green-700">{c.cta} →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
