import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { Section } from "@/components/ui";
import { Pattern } from "@/components/Illustrations";
import { policyLinks } from "@/lib/site";

// DRAFT policy text based on the ROWI brief. These must be reviewed by the
// founder/trustees (and, where needed, a legal adviser) before launch.
const policies: Record<string, ReactNode> = {
  privacy: (
    <>
      <p>
        Rahmah Orphans &amp; Widows Initiative (ROWI) respects your privacy. This notice explains what information we
        collect through this website and how we use it.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>Contact, volunteer and partnership forms: the details you choose to provide, such as name, email, phone and message.</li>
        <li>Assistance requests and referrals: the minimum information needed to assess a request.</li>
        <li>Donations: your name (optional), email and donation details. Card details are processed by our payment provider and never stored by ROWI.</li>
      </ul>
      <h2>How we use it</h2>
      <p>
        We use your information only to respond to you, assess assistance requests, process and acknowledge donations,
        and keep the records required for accountability. We do not sell your information or publish donor lists.
      </p>
      <h2>Beneficiary information</h2>
      <p>
        Beneficiary records are accessible only to authorised personnel, stored securely and kept only as long as
        necessary under our retention policy. We never publish beneficiary names, children&apos;s photographs, personal
        documents, medical details or home addresses without informed consent and a lawful basis.
      </p>
      <h2>Your rights</h2>
      <p>
        You may ask to see, correct or delete the personal information we hold about you, or withdraw consent you have
        previously given, by contacting us through the Contact page.
      </p>
    </>
  ),
  terms: (
    <>
      <p>By using this website you agree to these terms.</p>
      <h2>Use of content</h2>
      <p>Content on this site is provided for information about ROWI&apos;s work. Please do not reproduce it in a misleading way.</p>
      <h2>Accuracy</h2>
      <p>
        We work to keep information accurate and only publish verified figures. ROWI is in its founding and pilot stage,
        and programmes may change as we grow.
      </p>
      <h2>Forms</h2>
      <p>Submitting a form, including an assistance request, does not create any obligation or guarantee of support.</p>
    </>
  ),
  donations: (
    <>
      <h2>Restricted donations</h2>
      <p>
        When you give to a named fund (such as Orphan Support or Widow Support), your donation is used only for that
        purpose. If a project cannot go ahead, we will contact you or follow a clearly disclosed alternative-donation
        policy. We never silently redirect restricted funds.
      </p>
      <h2>Zakat</h2>
      <p>
        ROWI does not currently accept Zakat. Zakat has specific eligible recipients and distribution rules, and will
        only be accepted once qualified Islamic guidance and separate accounting controls are in place.
      </p>
      <h2>Receipts</h2>
      <p>Every donation receives an acknowledgement showing the date, amount, payment channel and chosen fund.</p>
      <h2>Tax</h2>
      <p>Donations to ROWI are not currently confirmed as tax-deductible.</p>
      <h2>Refunds</h2>
      <p>
        If you made a donation in error (for example, a duplicate payment or wrong amount), please contact us as soon as
        possible with your payment reference and we will review your request.
      </p>
    </>
  ),
  safeguarding: (
    <>
      <p>
        ROWI is committed to protecting children and vulnerable adults from exploitation, neglect, abuse and unsafe
        contact, and to treating everyone we serve with respect.
      </p>
      <ul>
        <li>We obtain appropriate parent or guardian consent before collecting or publishing a child&apos;s information or image.</li>
        <li>Assistance never depends on publicity. No one is required to pose for photographs or tell painful stories to receive support.</li>
        <li>Access to beneficiary records is limited to authorised personnel.</li>
        <li>Volunteers and staff are expected to follow our safeguarding and conduct standards.</li>
      </ul>
      <h2>Raising a concern</h2>
      <p>
        If you have a safeguarding concern about anyone connected with ROWI, please contact us confidentially through
        the Contact page. All concerns are taken seriously.
      </p>
    </>
  ),
  complaints: (
    <>
      <p>
        We welcome feedback and take complaints seriously. If you are unhappy with any aspect of our work, including how
        a donation or an assistance request was handled, please tell us through the Contact page.
      </p>
      <h2>What happens next</h2>
      <ul>
        <li>We will acknowledge your complaint and treat it confidentially.</li>
        <li>It will be reviewed by someone not directly involved in the matter wherever possible.</li>
        <li>We will explain the outcome and any action taken.</li>
      </ul>
    </>
  ),
};

export function generateStaticParams() {
  return Object.keys(policies).map((slug) => ({ slug }));
}

function titleFor(slug: string) {
  return policyLinks.find((p) => p.href === `/policies/${slug}`)?.label ?? "Policy";
}

export async function generateMetadata({ params }: PageProps<"/policies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: titleFor(slug) };
}

type Params = PageProps<"/policies/[slug]">["params"];

export default function PolicyPage({ params }: PageProps<"/policies/[slug]">) {
  return (
    <>
      <section className="relative overflow-hidden bg-green-900 text-white">
        <Pattern id="policy-hero-pattern" />
        <div className="container-x relative py-16 sm:py-20">
          <p className="eyebrow text-gold-500">Policies</p>
          <Suspense fallback={<div className="mt-3 h-12 max-w-md rounded bg-white/10 sm:h-15" />}>
            <PolicyTitle params={params} />
          </Suspense>
        </div>
      </section>
      <Section className="max-w-3xl">
        <Suspense fallback={<div className="h-64 rounded-xl bg-green-50" />}>
          <PolicyBody params={params} />
        </Suspense>
      </Section>
    </>
  );
}

async function PolicyTitle({ params }: { params: Params }) {
  const { slug } = await params;
  return <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">{titleFor(slug)}</h1>;
}

async function PolicyBody({ params }: { params: Params }) {
  const { slug } = await params;
  const body = policies[slug];
  if (!body) notFound();
  return <div className="prose-rowi">{body}</div>;
}
