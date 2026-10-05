import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import { conditions } from "@/lib/content";

export const metadata: Metadata = { title: "Understanding Your Child's Needs" };

export default function UnderstandingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Understanding"
        title="Clear, honest information for parents."
        intro="A short guide to the conditions we support, written in plain language. It is educational and does not replace an assessment."
      />
      <section>
        <div className="container-site py-16 md:py-24">
          <ul className="border-t border-line">
            {Object.entries(conditions).map(([slug, c], i) => (
              <li key={slug} className="border-b border-line">
                <Link
                  href={`/understanding/${slug}`}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-7 transition-colors hover:bg-tint md:grid-cols-[4rem_1fr_auto] md:px-4"
                >
                  <span className="eyebrow !text-brand">0{i + 1}</span>
                  <span>
                    <span className="block font-display text-2xl md:text-3xl">
                      {c.title}
                    </span>
                    <span className="mt-1 block text-ink-soft">{c.summary}</span>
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