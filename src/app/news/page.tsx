import type { Metadata } from "next";
import { news } from "@/lib/content";
import { PageHero, Pending, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "News & Updates",
  description: "Announcements, campaign updates, volunteer activities and seasonal appeals from ROWI.",
};

export default function NewsPage() {
  return (
    <>
      <PageHero eyebrow="News & Updates" title="Announcements and appeals." />
      <Section className="max-w-3xl">
        {news.length ? (
          <div className="space-y-14">
            {news.map((n) => (
              <article key={n.slug} id={n.slug} className="scroll-mt-24">
                <time className="text-sm text-muted">{n.date}</time>
                <h2 className="mt-2 font-serif text-3xl text-green-900">{n.title}</h2>
                <div className="prose-rowi mt-4">
                  {n.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <Pending>There are no announcements yet. Approved updates will appear here.</Pending>
        )}
      </Section>
    </>
  );
}
