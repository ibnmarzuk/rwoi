"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";
import { nav } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-green-900/10 bg-white/95 backdrop-blur">
      <div className="container-x flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label="ROWI home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-6 text-sm font-medium">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                  className="whitespace-nowrap text-ink hover:text-green-700 aria-[current=page]:text-green-700 aria-[current=page]:underline underline-offset-8 decoration-gold-500 decoration-2"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <Link href="/get-help" className="text-sm font-semibold text-green-800 hover:underline">
            Get Help
          </Link>
          <Link href="/donate" className="btn-green">
            Donate
          </Link>
        </div>

        <button
          type="button"
          className="rounded-md p-2 text-green-900 xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="anim-menu border-t border-green-900/10 xl:hidden">
          <ul className="container-x flex flex-col py-3">
            {[...nav, { href: "/get-help", label: "Get Help / Refer" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="block py-3 font-medium text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 pb-3">
              <Link href="/donate" onClick={() => setOpen(false)} className="btn-green w-full">
                Donate
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
