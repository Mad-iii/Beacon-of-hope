import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import BookCallForm from "@/components/BookCallForm";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Book a Call" };

const steps = [
  "Fill in the short form.",
  "WhatsApp opens with your details ready. Press Send.",
  "Our team replies and arranges a consultation call.",
];

export default function BookCallPage() {
  return (
    <>
      <PageHeader
        eyebrow="Book a call"
        title="Let's talk about your child."
        intro="A friendly first conversation, with no obligation."
      />
      <section>
        <div className="container-site grid gap-14 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <BookCallForm />
          </div>

          <aside className="space-y-10 lg:col-span-5">
            <div>
              <h2 className="text-2xl">What happens next</h2>
              <ol className="mt-5 border-t border-line">
                {steps.map((s, i) => (
                  <li key={s} className="flex gap-5 border-b border-line py-4">
                    <span className="eyebrow !text-leaf pt-1">0{i + 1}</span>
                    <span className="leading-relaxed">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="border border-line bg-tint p-6 text-sm leading-relaxed">
              <p className="eyebrow">Prefer to call?</p>
              <p className="mt-2 font-display text-2xl">{site.phone}</p>
              <p className="mt-1 text-ink-soft">{site.hours}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}