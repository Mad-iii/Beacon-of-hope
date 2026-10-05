"use client";

import { useState } from "react";
import { waLink } from "@/lib/whatsapp";

const concerns = [
  "Autism",
  "Speech delay",
  "Physiotherapy / motor",
  "Behavior",
  "Learning difficulties",
  "Not sure yet",
];

const field =
  "w-full border border-ink bg-paper px-4 py-3 text-base placeholder:text-ink-soft/60";

export default function BookCallForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    // honeypot: bots fill this, humans never see it
    if (fd.get("website")) return;

    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const age = String(fd.get("age") ?? "").trim();
    const time = String(fd.get("time") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    const selected = fd.getAll("concern").map(String);

    const errs: Record<string, string> = {};
    if (name.length < 2) errs.name = "Please enter your name.";
    if (phone.replace(/\D/g, "").length < 10)
      errs.phone = "Please enter a valid phone number.";
    if (!age) errs.age = "Please tell us your child's age.";
    if (selected.length === 0) errs.concern = "Please choose at least one.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const lines = [
      "Hello, I'd like to book a call.",
      "",
      `Parent name: ${name}`,
      `Phone: ${phone}`,
      `Child's age: ${age}`,
      `Concern: ${selected.join(", ")}`,
      time && `Preferred time: ${time}`,
      message && `Message: ${message}`,
    ].filter((l) => l !== "" && l !== false && l !== undefined);

    // keep the blank line after the greeting
    const text = [lines[0], "", ...lines.slice(1)].join("\n");
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-7">
      {/* honeypot */}
      <div className="hidden" aria-hidden>
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="eyebrow">Your name</label>
          <input id="name" name="name" type="text" autoComplete="name" className={`${field} mt-2`} />
          {errors.name && <p className="mt-1 text-sm text-red-700">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="eyebrow">Phone / WhatsApp</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="03XX XXXXXXX" className={`${field} mt-2`} />
          {errors.phone && <p className="mt-1 text-sm text-red-700">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="age" className="eyebrow">Child&apos;s age</label>
          <input id="age" name="age" type="text" placeholder="e.g. 3 years" className={`${field} mt-2`} />
          {errors.age && <p className="mt-1 text-sm text-red-700">{errors.age}</p>}
        </div>
        <div>
          <label htmlFor="time" className="eyebrow">Best time to call</label>
          <select id="time" name="time" defaultValue="" className={`${field} mt-2`}>
            <option value="">No preference</option>
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
          </select>
        </div>
      </div>

      <fieldset>
        <legend className="eyebrow">What are you concerned about?</legend>
        <div className="mt-3 grid gap-px border border-ink bg-ink sm:grid-cols-2">
          {concerns.map((c) => (
            <label
              key={c}
              className="flex cursor-pointer items-center gap-3 bg-paper px-4 py-3 has-[:checked]:bg-tint"
            >
              <input type="checkbox" name="concern" value={c} className="h-4 w-4 accent-brand" />
              <span>{c}</span>
            </label>
          ))}
        </div>
        {errors.concern && <p className="mt-1 text-sm text-red-700">{errors.concern}</p>}
      </fieldset>

      <div>
        <label htmlFor="message" className="eyebrow">Anything else? (optional)</label>
        <textarea id="message" name="message" rows={4} className={`${field} mt-2`} />
      </div>

      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-3 border border-brand bg-brand px-6 py-4 text-sm font-semibold tracking-wide text-paper transition-colors hover:border-brand-dark hover:bg-brand-dark sm:w-auto"
      >
        Continue on WhatsApp
        <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
      </button>
      <p className="text-sm text-ink-soft">
        This opens WhatsApp with your details ready to send. Nothing is sent
        until you press Send there.
      </p>
    </form>
  );
}