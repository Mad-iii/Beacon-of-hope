import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import { site } from "@/lib/site";
import { serviceContent } from "@/lib/content";

export const metadata: Metadata = { title: "Our Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our services"
        title="Support for every stage of a child's development."
        intro="Each program starts with a proper assessment, then a plan built around your child."
      />
      <section>
        <div className="container-site py-16 md:py-24">
          <ul className="border-t border-line">
            {site.services.map((s, i) => (
              <li key={s.slug} className="border-b border-line">
                <Link
                  href={`/services/${s.slug}`}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-7 transition-colors hover:bg-tint md:grid-cols-[4rem_1fr_auto] md:px-4"
                >
                  <span className="eyebrow !text-brand">0{i + 1}</span>
                  <span>
                    <span className="block font-display text-2xl md:text-3xl">
                      {s.title}
                    </span>
                    <span className="mt-1 block text-ink-soft">
                      {serviceContent[s.slug].summary}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="text-2xl text-brand transition-transform duration-200 group-hover:translate-x-2"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}