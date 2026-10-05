import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import Button from "@/components/Button";
import { site } from "@/lib/site";
import { serviceContent } from "@/lib/content";
import { waLink } from "@/lib/whatsapp";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return site.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = site.services.find((x) => x.slug === slug);
  return { title: s?.title ?? "Service" };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const meta = site.services.find((s) => s.slug === slug);
  const content = serviceContent[slug];
  if (!meta || !content) notFound();

  return (
    <>
      <PageHeader eyebrow="Service" title={meta.title} intro={content.intro} />

      <section>
        <div className="container-site grid gap-14 py-16 md:py-24 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-8">
            <div>
              <h2 className="text-3xl">Who it helps</h2>
              <ul className="mt-6 border-t border-line">
                {content.helpsWith.map((item) => (
                  <li
                    key={item}
                    className="flex gap-4 border-b border-line py-4"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 bg-leaf" aria-hidden />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-3xl">Our approach</h2>
              <ol className="mt-6 border-t border-line">
                {content.approach.map((item, i) => (
                  <li
                    key={item}
                    className="flex gap-5 border-b border-line py-4"
                  >
                    <span className="eyebrow !text-brand pt-1">0{i + 1}</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-ink bg-tint p-7 lg:sticky lg:top-28">
              <h3 className="text-2xl">Talk to a therapist</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                Tell us about your child and we will guide you on the next step.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Button href="/book-a-call">Book a Call</Button>
                <Button
                  href={waLink(`Hello, I'd like to know about ${meta.title}.`)}
                  variant="outline"
                  external
                >
                  Chat on WhatsApp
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