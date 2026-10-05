export default function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="border-b border-line bg-tint">
      <div className="container-site py-16 md:py-24">
        <p className="eyebrow flex items-center gap-3">
          <span className="h-0.5 w-10 bg-leaf" aria-hidden />
          {eyebrow}
        </p>
        <h1 className="mt-6 max-w-3xl text-4xl md:text-6xl">{title}</h1>
        {intro && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}