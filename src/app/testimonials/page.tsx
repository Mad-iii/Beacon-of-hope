import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import { testimonials } from "@/lib/content";

export const metadata: Metadata = { title: "Testimonials" };

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Testimonials"
        title="What parents say."
        intro="Real words from families we have worked with, shared with their permission."
      />
      <section>
        <div className="container-site py-16 md:py-24">
          <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <li key={i} className="border border-line border-l-2 border-l-leaf bg-paper p-8">
                <blockquote className="font-display text-xl leading-snug">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <p className="mt-6 font-semibold">{t.name}</p>
                <p className="text-sm text-ink-soft">{t.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}