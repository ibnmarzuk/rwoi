import "server-only";
import Markdoc from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { cacheLife, cacheTag } from "next/cache";
import keystaticConfig from "../../keystatic.config";

// Reads content managed in the Keystatic editor (/keystatic) from the
// `content/` folder. Cached under the "cms" tag, which the editor's API route
// clears after every save (see app/api/keystatic). In production with GitHub
// storage, new content arrives with the redeploy each commit triggers.

const reader = createReader(process.cwd(), keystaticConfig);

export const CMS_TAG = "cms";

function life() {
  cacheLife("max");
  cacheTag(CMS_TAG);
}

export type NewsPost = { slug: string; title: string; date: string; summary: string; html: string };

export async function getNews(): Promise<NewsPost[]> {
  "use cache";
  life();
  const entries = await reader.collections.news.all({ resolveLinkedFiles: true });
  return entries
    .map(({ slug, entry }) => ({
      slug,
      title: entry.title,
      date: entry.date ?? "",
      summary: entry.summary,
      html: Markdoc.renderers.html(Markdoc.transform(entry.body.node)),
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export type Report = { slug: string; title: string; period: string; file: string };

export async function getReports(): Promise<Report[]> {
  "use cache";
  life();
  const entries = await reader.collections.reports.all();
  return entries
    .filter(({ entry }) => entry.file)
    .map(({ slug, entry }) => ({ slug, title: entry.title, period: entry.period, file: entry.file! }));
}

export type ImpactFigure = { label: string; value: string };

export async function getImpactFigures(): Promise<ImpactFigure[]> {
  "use cache";
  life();
  const impact = await reader.singletons.impact.read();
  return (impact?.figures ?? []).filter((f) => f.label && f.value);
}

export type Settings = {
  email: string | null;
  phone: string | null;
  whatsapp: string | null;
  social: { label: string; href: string }[];
  registration: string | null;
};

export async function getSettings(): Promise<Settings> {
  "use cache";
  life();
  const s = await reader.singletons.settings.read();
  return {
    email: s?.email || null,
    phone: s?.phone || null,
    whatsapp: s?.whatsapp || null,
    social: (s?.social ?? []).filter((x): x is { label: string; href: string } => Boolean(x.label && x.href)),
    registration: s?.registration || null,
  };
}

export function formatDate(iso: string) {
  return iso ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" }) : "";
}
