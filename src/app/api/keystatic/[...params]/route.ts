import { makeRouteHandler } from "@keystatic/next/route-handler";
import { revalidateTag } from "next/cache";
import { CMS_TAG } from "@/lib/cms";
import config, { githubMode } from "../../../../../keystatic.config";

const handlers = makeRouteHandler({ config });
const disabled = process.env.NODE_ENV === "production" && !githubMode;
const notFound = () => new Response("Not found", { status: 404 });

// Local mode writes to disk, so the API is only exposed in development or when
// GitHub storage is configured.
export const GET = disabled ? notFound : handlers.GET;

export async function POST(request: Request) {
  if (disabled) return notFound();
  const response = await handlers.POST(request);
  // Show saved content on the next page load.
  if (response.ok) revalidateTag(CMS_TAG, { expire: 0 });
  return response;
}
