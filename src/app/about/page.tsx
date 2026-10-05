import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = { title: "About Us" };

const values = [
  { n: "01", title: "Patience", text: "Every child moves at their own pace, and we never rush it." },
  { n: "02", title: "Expertise", text: "Qualified therapists using evidence-based methods." },
  { n: "03", title: "Partnership", text: "Parents are part of the team from the first day." },
  { n: "04", title: "Honesty", text: "Clear goals, clear updates, and no false promises." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A place where children are understood."
        intro="Write 2 to 3 sentences here about why the center exists and who it serves."
      />

      <section>
        <div className="container-site grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Our story</p>
            <h2 className="mt-4 text-3xl md:text-4xl">
              How we started
            </h2>
          </div>
          <div className="space-y-5 leading-relaxed text-ink-soft lg:col-span-7">
            <p>
              Replace this with the center&apos;s real story: who founded it, what
              inspired it, and when it opened.
            </p>
            <p>
              Add what makes your approach different, and the experience your team
              brings.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-leaf-tint">
        <div className="container-site py-20 md:py-24">
          <p className="eyebrow">What we stand for</p>
          <ul className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <li key={v.n} className="border-t-2 border-leaf pt-5">
                <span className="font-display text-2xl text-leaf">{v.n}</span>
                <h3 className="mt-3 text-2xl">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="container-site grid gap-px border-x border-line py-0 md:grid-cols-3">
          {[
            ["00+", "Years of experience"],
            ["000+", "Children supported"],
            ["00", "Specialist therapists"],
          ].map(([n, l]) => (
            <div key={l} className="py-12 md:px-8">
              <p className="font-display text-6xl text-brand">{n}</p>
              <p className="eyebrow mt-3">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}