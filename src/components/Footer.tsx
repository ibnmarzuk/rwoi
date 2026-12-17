import Link from "next/link";
import { Logo } from "./Logo";
import { getSettings } from "@/lib/cms";
import { nav, policyLinks, site } from "@/lib/site";

export async function Footer() {
  const contact = await getSettings();
  return (
    <footer className="bg-green-950 text-white/80">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm">{site.tagline}</p>
          <p className="mt-4 max-w-sm text-xs text-white/60">
            {contact.registration ?? "ROWI is in its founding and pilot-development stage. Registration details will be published once confirmed."}
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {[...nav, { href: "/donate", label: "Donate" }, { href: "/get-help", label: "Get Help / Refer" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-gold-500">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Policies</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {policyLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-gold-500">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          {contact.email && (
            <p className="mt-6 text-sm">
              <a href={`mailto:${contact.email}`} className="hover:text-gold-500">
                {contact.email}
              </a>
            </p>
          )}
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-x py-5 text-xs text-white/50">
          © <Year /> {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

async function Year() {
  "use cache";
  return new Date().getFullYear();
}
