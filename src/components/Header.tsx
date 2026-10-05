"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import Logo from "./Logo";
import Button from "./Button";

const menuLinks = [...site.nav, { label: "Book a Call", href: "/book-a-call" }];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <div className="site-chrome hidden bg-ink text-xs text-paper md:block">
        <div className="container-site flex items-center justify-between py-2">
          <span className="tracking-wide opacity-90">{site.hours}</span>
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="tracking-wide hover:underline underline-offset-4"
          >
            {site.phone}
          </a>
        </div>
      </div>

      <header className="site-chrome sticky top-0 z-40 border-b border-line bg-paper">
        <div className="container-site flex h-20 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={() => setOpen(false)}
          >
            <Logo size={48} />
            <span className="font-display text-xl leading-none">
              {site.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium underline-offset-[12px] decoration-2 decoration-leaf hover:underline ${
                  isActive(item.href) ? "underline" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden lg:block">
              <Button href="/book-a-call">Book a Call</Button>
            </div>
            <button
              type="button"
              className="border border-ink px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {open && (
          <div
            id="mobile-menu"
            className="absolute left-0 right-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto bg-ink text-paper lg:hidden"
          >
            <nav className="container-site py-6" aria-label="Mobile">
              {menuLinks.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-5 border-b border-paper/20 py-5"
                >
                  <span className="eyebrow !text-paper/50">0{i + 1}</span>
                  <span className="font-display text-3xl">{item.label}</span>
                </Link>
              ))}
              <div className="mt-8 space-y-1 text-sm opacity-80">
                <p>{site.phone}</p>
                <p>{site.hours}</p>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}