import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import Button from "@/components/Button";
import { conditions } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(conditions).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: conditions[slug]?.title ?? "Understanding" };
}

export default async function ConditionPage({ params }: Props) {
  const { slug } = await params;
  const c = conditions[slug];
  if (!c) notFound();

  return (
    <>
      <PageHeader eyebrow="Understanding" title={c.title} intro={c.intro} />

      <section>
        <div className="container-site grid gap-14 py-16 md:py-24 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-8">
            <div>
              <h2 className="text-3xl">Signs parents may notice</h2>
              <ul className="mt-6 border-t border-line">
                {c.signs.map((s) => (
                  <li key={s} className="flex gap-4 border-b border-line py-4">
                    <span className="mt-2 h-2 w-2 shrink-0 bg-brand" aria-hidden />
                    <span className="leading-relaxed">{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-3xl">How we help</h2>
              <ul className="mt-6 border-t border-line">
                {c.howWeHelp.map((s) => (
                  <li key={s} className="flex gap-4 border-b border-line py-4">
                    <span className="mt-2 h-2 w-2 shrink-0 bg-leaf" aria-hidden />
                    <span className="leading-relaxed">{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-l-2 border-leaf bg-leaf-tint p-7">
              <h2 className="text-2xl">When to seek help</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{c.whenToSeek}</p>
            </div>

            <p className="text-sm text-ink-soft">
              This page is for general information only and is not a diagnosis.
              Only a qualified professional can assess your child.
            </p>
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-ink bg-tint p-7 lg:sticky lg:top-28">
              <h3 className="text-2xl">Worried about your child?</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                A conversation costs nothing. Tell us what you have noticed.
              </p>
              <div className="mt-6">
                <Button href="/book-a-call" className="w-full">
                  Book a Call
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  );
}