import type { ReactNode } from "react";
import { Pattern } from "./Illustrations";

export function PageHero({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-green-900 text-white">
      <Pattern id="page-hero-pattern" />
      <div className="container-x relative py-16 sm:py-20">
        {eyebrow && <p className="eyebrow text-gold-500">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-lg text-white/80">{children}</div>}
      </div>
    </section>
  );
}

// Marks content the brief requires to stay unpublished until approved (§14).
export function Pending({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-gold-600/50 bg-gold-100/50 p-5 text-sm text-green-950">
      <p className="font-semibold">Coming soon</p>
      <div className="mt-1 text-muted">{children}</div>
    </div>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`container-x py-16 sm:py-20 ${className}`}>{children}</section>;
}
