"use client";

import { useRef, useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";

// Web3Forms access key — see .env.example and README.md
const FORM_KEY = process.env.NEXT_PUBLIC_FORM_KEY;
const ENDPOINT = "https://api.web3forms.com/submit";

const topics = [...services.map((service) => service.name), "AI assistant", "Interior design", "Not sure yet"];

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    // Honeypot — bots fill hidden fields, people don't
    if (data.get("botcheck")) return;

    if (!FORM_KEY) {
      setStatus("error");
      setError("This form isn't connected yet, so please");
      statusRef.current?.focus();
      return;
    }

    setStatus("sending");
    setError("");

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: FORM_KEY,
          subject: `New project enquiry from ${data.get("name")}`,
          from_name: `${site.name} website`,
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          topic: data.get("topic"),
          message: data.get("message"),
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (!response.ok || !result.success) throw new Error(result.message || "Something went wrong.");

      setStatus("success");
      formRef.current?.reset();
    } catch (err) {
      setStatus("error");
      const reason = err instanceof Error ? err.message.replace(/\.?$/, ".") : "Something went wrong.";
      setError(`${reason} Please try again, or`);
    } finally {
      requestAnimationFrame(() => statusRef.current?.focus());
    }
  }

  const email = site.contact.email;

  if (status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="border-2 border-ink bg-gold p-8 focus:outline-none md:p-10">
        <p className="font-mono text-[0.8125rem]">Message sent</p>
        <p className="display mt-4 text-3xl md:text-4xl">Thank you. We&rsquo;ll reply within two working days.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 font-semibold underline decoration-2 underline-offset-[6px] hover:decoration-coral"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-6 border-2 border-ink bg-stone p-6 md:p-10"
      aria-describedby="form-status"
    >
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <fieldset>
        <legend className="mb-3 font-semibold">What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {topics.map((topic, index) => (
            <label key={topic} className="cursor-pointer">
              <input type="radio" name="topic" value={topic} defaultChecked={index === 0} className="peer sr-only" />
              <span className="inline-block rounded-pill border-2 border-ink bg-white px-4 py-2 text-[0.9375rem] font-semibold peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold">
                {topic}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <Input id="name" name="name" label="Name" placeholder="Your name" autoComplete="name" required />
        <Input
          id="email"
          name="email"
          type="email"
          label="Email"
          placeholder="you@company.com"
          autoComplete="email"
          required
        />
      </div>
      <Input id="company" name="company" label="Company" hint="optional" placeholder="Where you work" autoComplete="organization" />
      <Textarea
        id="message"
        name="message"
        label="Tell us about your project"
        placeholder="What are you hoping to build, and by when?"
        required
      />

      <div id="form-status" ref={statusRef} tabIndex={-1} role={status === "error" ? "alert" : "status"} aria-live="polite" className="focus:outline-none">
        {status === "error" ? (
          <div className="border-2 border-ink bg-white p-4">
            <p className="font-mono text-[0.8125rem] text-crimson">Not sent</p>
            <p className="mt-1">
              {error} email us directly at{" "}
              <a href={`mailto:${email}`} className="font-semibold underline decoration-coral decoration-2 underline-offset-4">
                {email}
              </a>
              .
            </p>
          </div>
        ) : null}
      </div>

      <div>
        <Button type="submit" size="lg" disabled={status === "sending"} aria-disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}
