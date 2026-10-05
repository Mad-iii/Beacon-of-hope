import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import { team } from "@/lib/content";

export const metadata: Metadata = { title: "Our Team" };

export default function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our team"
        title="The people who work with your child."
        intro="Qualified, experienced and patient. Add a short line here about your team's standards."
      />
      <section>
        <div className="container-site py-16 md:py-24">
          <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <li key={i}>
                {/* Replace this block with <Image> of the real staff photo */}
                <div className="flex aspect-[4/5] items-center justify-center border border-line bg-tint">
                  <span className="eyebrow">Photo</span>
                </div>
                <h3 className="mt-5 text-2xl">{m.name}</h3>
                <p className="mt-1 text-sm font-semibold text-brand">{m.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {m.credentials}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}