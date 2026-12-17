import Link from "next/link";
import { Section } from "@/components/ui";

export default function NotFound() {
  return (
    <Section className="max-w-xl text-center">
      <h1 className="h2">Page not found</h1>
      <p className="mt-4 text-muted">The page you are looking for doesn&apos;t exist or has moved.</p>
      <Link href="/" className="btn-green mt-8">
        Back to home
      </Link>
    </Section>
  );
}
