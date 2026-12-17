import type { Metadata } from "next";
import { formatDate, getNews } from "@/lib/cms";
import { PageHero, Pending, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "News & Updates",
  description: "Announcements, campaign updates, volunteer activities and seasonal appeals from ROWI.",
};

export default async function NewsPage() {
  const news = await getNews();

  return (
    <>
      <PageHero eyebrow="News & Updates" title="Announcements and appeals." />
      <Section className="max-w-3xl">
        {news.length ? (
          <div className="space-y-14">
            {news.map((n) => (
              <article key={n.slug} id={n.slug} className="scroll-mt-24">
                <time dateTime={n.date} className="text-sm text-muted">{formatDate(n.date)}</time>
                <h2 className="mt-2 font-serif text-3xl text-green-900">{n.title}</h2>
                {/* Markdoc output from trusted editors; raw HTML is not allowed in Markdoc. */}
                <div className="prose-rowi mt-4" dangerouslySetInnerHTML={{ __html: n.html }} />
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
