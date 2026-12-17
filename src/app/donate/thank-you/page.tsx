import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { funds } from "@/lib/content";
import { Section } from "@/components/ui";

export const metadata: Metadata = { title: "Thank you", robots: { index: false } };

type Verified = { ok: true; amount: number; fund: string; reference: string; paidAt: string; channel: string } | { ok: false };

async function verify(reference: string): Promise<Verified> {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret || !/^[\w-]{1,100}$/.test(reference)) return { ok: false };
  const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${secret}` },
    cache: "no-store",
  });
  const json = await res.json().catch(() => null);
  const d = json?.data;
  if (!res.ok || d?.status !== "success") return { ok: false };
  return {
    ok: true,
    amount: d.amount / 100,
    fund: funds.find((f) => f.id === d.metadata?.fund)?.name ?? "General Sadaqah",
    reference: d.reference,
    paidAt: d.paid_at,
    channel: d.channel,
  };
}

export default function ThankYouPage({ searchParams }: PageProps<"/donate/thank-you">) {
  return (
    <Section className="max-w-2xl">
      <Suspense fallback={<p className="text-muted">Confirming your payment…</p>}>
        <Result searchParams={searchParams} />
      </Suspense>
      <Link href="/" className="btn-green mt-8">
        Back to home
      </Link>
    </Section>
  );
}

async function Result({ searchParams }: { searchParams: PageProps<"/donate/thank-you">["searchParams"] }) {
  const { reference } = await searchParams;
  const result = typeof reference === "string" ? await verify(reference) : { ok: false as const };

  return result.ok ? (
      <>
        <p className="eyebrow">Jazakallahu khairan</p>
        <h1 className="h2 mt-3">Thank you for your donation.</h1>
        <p className="mt-4 text-muted">May Allah accept it from you and reward you abundantly.</p>
        <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 rounded-2xl bg-green-50 p-6 text-sm">
          <dt className="text-muted">Amount</dt>
          <dd className="font-semibold">₦{result.amount.toLocaleString("en-NG")}</dd>
          <dt className="text-muted">Fund</dt>
          <dd className="font-semibold">{result.fund}</dd>
          <dt className="text-muted">Date</dt>
          <dd className="font-semibold">{new Date(result.paidAt).toLocaleString("en-NG")}</dd>
          <dt className="text-muted">Channel</dt>
          <dd className="font-semibold capitalize">{result.channel}</dd>
          <dt className="text-muted">Reference</dt>
          <dd className="font-mono">{result.reference}</dd>
        </dl>
        <p className="mt-4 text-sm text-muted">A receipt has also been sent to your email by our payment provider.</p>
      </>
  ) : (
      <>
        <h1 className="h2">We couldn&apos;t confirm this payment.</h1>
        <p className="mt-4 text-muted">
          If you completed a payment, it may still be processing. Please keep your payment reference and contact us
          if you have any concerns.
        </p>
      </>
    );
}
