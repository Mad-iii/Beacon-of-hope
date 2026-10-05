import Button from "./Button";

export default function CtaBand() {
  return (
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
  );
}