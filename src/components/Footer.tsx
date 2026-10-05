import Link from "next/link";
import { site } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="container-site grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center bg-paper">
              <Logo size={42} />
            </span>
            <span className="font-display text-xl">{site.name}</span>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed opacity-80">
            {site.tagline}.
          </p>
        </div>

        <div className="md:col-span-2">
          <h3 className="eyebrow !text-paper/60">Explore</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:underline underline-offset-4">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/book-a-call" className="hover:underline underline-offset-4">
                Book a Call
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h3 className="eyebrow !text-paper/60">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {site.services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="hover:underline underline-offset-4"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="eyebrow !text-paper/60">Visit</h3>
          <address className="mt-5 space-y-3 text-sm not-italic leading-relaxed">
            <p>{site.address}</p>
            <p>{site.hours}</p>
            <p>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:underline underline-offset-4">
                {site.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="hover:underline underline-offset-4">
                {site.email}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-paper/20">
        <div className="container-site flex flex-col gap-3 py-6 text-xs opacity-70 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="max-w-xl">
            Information on this website is educational and does not replace a
            clinical assessment.
          </p>
        </div>
      </div>
    </footer>
  );
}