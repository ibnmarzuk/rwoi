import type { Metadata } from "next";
import { githubMode } from "../../../keystatic.config";
import KeystaticApp from "./keystatic";

export const metadata: Metadata = { title: "Content editor", robots: { index: false } };

export default function KeystaticLayout() {
  // Local mode writes straight to the server's disk, so it is development-only.
  if (process.env.NODE_ENV === "production" && !githubMode) {
    return (
      <main className="mx-auto max-w-lg p-10 text-center">
        <h1 className="text-xl font-semibold">Content editor is not configured</h1>
        <p className="mt-3 text-sm text-gray-600">Connect the GitHub app to enable editing in production. See the README.</p>
      </main>
    );
  }
  return <KeystaticApp />;
}
