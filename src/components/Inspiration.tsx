import type { CSSProperties } from "react";
import { inspiration } from "@/lib/content";
import { Pattern } from "./Illustrations";

// Qur'an and hadith from brief §13, Arabic with English translation.
export function Inspiration({ id }: { id: string }) {
  return (
    <section className="relative overflow-hidden bg-green-950 text-white">
      <Pattern id={id} opacity={0.08} />
      <div className="container-x relative py-16 sm:py-20">
        <p className="reveal eyebrow text-center text-gold-500">Islamic inspiration</p>
        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          {inspiration.map((q, i) => (
            <figure
              key={q.source}
              className="reveal flex flex-col rounded-2xl border border-gold-500/25 bg-white/[0.03] p-7"
              style={{ "--i": i } as CSSProperties}
            >
              <p lang="ar" dir="rtl" className="font-arabic text-3xl leading-[1.9] text-gold-100">
                {q.arabic}
              </p>
              <span aria-hidden="true" className="my-5 block h-px w-12 bg-gold-500/60" />
              <blockquote className="font-serif text-lg leading-snug text-white/90">“{q.text}”</blockquote>
              <figcaption className="mt-auto pt-4 text-sm text-gold-500">— {q.source}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
