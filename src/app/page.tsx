import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import HouseIntro from "@/components/HouseIntro";
import { waLink } from "@/lib/whatsapp";

const concerns = [
  {
    n: "01",
    title: "Autism Spectrum",
    note: "Communication, social and sensory support",
    href: "/understanding/autism",
  },
  {
    n: "02",
    title: "Speech Delay",
    note: "Late talking, unclear speech, language development",
    href: "/understanding/speech-delay",
  },
  {
    n: "03",
    title: "Motor & Physical Development",
    note: "Posture, balance, coordination and mobility",
    href: "/services/physiotherapy",
  },
  {
    n: "04",
    title: "Behavior & Learning",
    note: "Attention, regulation and school readiness",
    href: "/services/behavioral-therapy",
  },
  {
    n: "05",
    title: "Early Intervention",
    note: "Support in the early years, when it matters most",
    href: "/services/special-education",
  },
];

const stats = [
  ["00+", "Years of experience"],
  ["000+", "Children supported"],
  ["00", "Specialist therapists"],
];

const steps = [
  {
    n: "01",
    title: "Tell us about your child",
    text: "Fill in a short form. It opens WhatsApp with your details ready to send.",
  },
  {
    n: "02",
    title: "We reach out",
    text: "Our team replies on WhatsApp and arranges a consultation call at a time that suits you.",
  },
  {
    n: "03",
    title: "A plan made for your child",
    text: "After assessment, we build a personal therapy plan and involve you at every step.",
  },
];

export default function Home() {
  return (
    <>
      {/* HERO, revealed through the house window */}
      <HouseIntro>
        <div className="container-site grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3">
              <span className="h-0.5 w-10 bg-leaf" aria-hidden />
              Child development center
            </p>

            <h1 className="mt-6 text-[clamp(2.1rem,4.8vw,4.5rem)]">
              Every child grows at their own pace. We help them{" "}
              <em className="italic text-brand">be heard.</em>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft [@media(max-height:700px)]:hidden">
              Speech, physical and behavioral therapy for children with autism,
              speech delay and other developmental needs, delivered with
              patience, expertise and care.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/book-a-call">Book a Call</Button>
              <Button
                href={waLink("Hello, I'd like to know more.")}
                variant="outline"
                external
              >
                Chat on WhatsApp
              </Button>
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="relative mx-auto aspect-[4/5] h-[min(58vh,540px)]">
              <div
                className="absolute inset-0 translate-x-4 translate-y-4 border border-brand"
                aria-hidden
              />
              {/* Replace this block with a real photo of the center */}
              <div className="relative flex h-full w-full items-center justify-center border border-line bg-tint">
                <Image
                  src="/logo.png"
                  alt=""
                  width={400}
                  height={500}
                  className="h-auto w-36 opacity-25 mix-blend-multiply"
                />
                <span className="eyebrow absolute bottom-4 left-4">
                  Photo · therapy room
                </span>
              </div>
            </div>
          </div>
        </div>
      </HouseIntro>

      {/* TRUST STRIP */}
      <section className="border-y border-line bg-paper">
        <dl className="container-site grid grid-cols-1 divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
          {stats.map(([n, label]) => (
            <div key={label} className="py-7 md:px-8 md:first:pl-0">
              <dd className="font-display text-5xl text-brand">{n}</dd>
              <dt className="eyebrow mt-2">{label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* WHAT WE HELP WITH */}
      <section>
        <div className="container-site py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow">What we help with</p>
              <h2 className="mt-4 text-4xl md:text-5xl">
                Where does your child need support?
              </h2>
              <p className="mt-5 max-w-sm leading-relaxed text-ink-soft">
                Not sure which one fits? That is completely fine. Our
                assessment will help us find out together.
              </p>
            </div>

            <ul className="border-t border-line lg:col-span-8">
              {concerns.map((c) => (
                <li key={c.n} className="border-b border-line">
                  <Link
                    href={c.href}
                    className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-6 transition-colors hover:bg-tint md:grid-cols-[4rem_1fr_auto] md:px-4"
                  >
                    <span className="eyebrow !text-brand">{c.n}</span>
                    <span>
                      <span className="block font-display text-2xl md:text-3xl">
                        {c.title}
                      </span>
                      <span className="mt-1 block text-sm text-ink-soft">
                        {c.note}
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
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-leaf-tint">
        <div className="container-site py-20 md:py-28">
          <p className="eyebrow">How to begin</p>
          <h2 className="mt-4 max-w-2xl text-4xl md:text-5xl">
            Three simple steps, no pressure.
          </h2>

          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="border-t-2 border-leaf pt-6">
                <span className="font-display text-3xl text-leaf">{s.n}</span>
                <h3 className="mt-4 text-2xl">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink text-paper">
        <div className="container-site flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-20">
          <h2 className="max-w-2xl text-4xl md:text-5xl">
            Not sure where to start? Talk to us.
          </h2>
          <Button href="/book-a-call" variant="paper">
            Book a Call
          </Button>
        </div>
      </section>
    </>
  );
}