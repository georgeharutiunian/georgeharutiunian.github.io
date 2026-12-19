"use client";

import { useId, useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { formspreeEndpoint } from "@/config";
import { links } from "@/content/profile";
import { track } from "@/lib/analytics";
import { cn } from "@/components/ui/cn";

type Status = "idle" | "sending" | "success" | "error";

const fieldClass =
  "mt-2 block w-full rounded-xl border border-line-strong bg-bg/60 px-4 py-3 text-[0.975rem] text-text placeholder:text-muted/70 transition-colors focus:border-gold focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold aria-[invalid=true]:border-[#e5848a]";

/** Formspree form (static site: no server code). Hidden if no form ID is configured. */
export function ContactForm() {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");
  const [invalid, setInvalid] = useState<Record<string, boolean>>({});

  if (!formspreeEndpoint) return null;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const nextInvalid: Record<string, boolean> = {};
    for (const name of ["name", "email", "message"]) {
      const el = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | null;
      if (el && !el.checkValidity()) nextInvalid[name] = true;
    }
    setInvalid(nextInvalid);
    if (Object.keys(nextInvalid).length) {
      setStatus("error");
      setError("Please fill in your name, a valid email and a message.");
      const first = form.querySelector<HTMLElement>("[aria-invalid='true'], :invalid");
      first?.focus();
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch(formspreeEndpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        track("form-submit");
        form.reset();
      } else {
        const body = (await res.json().catch(() => null)) as {
          errors?: { message: string }[];
        } | null;
        setStatus("error");
        setError(
          body?.errors?.map((x) => x.message).join(" ") ||
            "Something went wrong on the form service.",
        );
      }
    } catch {
      setStatus("error");
      setError("Network error: the message didn't send.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="card flex flex-col items-start gap-4 p-7 sm:p-9">
        <CheckCircle2 aria-hidden="true" className="size-8 text-success" />
        <h3 className="font-display text-2xl">Thanks, your message is in my inbox.</h3>
        <p className="text-muted">I&apos;ll reply by email.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="link-sweep text-sm font-medium text-gold-text"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="card relative grid gap-5 p-6 sm:grid-cols-2 sm:p-8"
      aria-describedby={status === "error" ? `${id}-error` : undefined}
    >
      <h3 className="font-display text-[1.45rem] sm:col-span-2">Or send me a message</h3>
      <div>
        <label htmlFor={`${id}-name`} className="text-sm font-medium">
          Name{" "}
          <span aria-hidden="true" className="text-gold-text">
            *
          </span>
        </label>
        <input
          id={`${id}-name`}
          name="name"
          type="text"
          required
          autoComplete="name"
          aria-invalid={invalid.name || undefined}
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor={`${id}-email`} className="text-sm font-medium">
          Work email{" "}
          <span aria-hidden="true" className="text-gold-text">
            *
          </span>
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          aria-invalid={invalid.email || undefined}
          className={fieldClass}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-company`} className="text-sm font-medium">
          Company <span className="font-normal text-muted">(optional)</span>
        </label>
        <input
          id={`${id}-company`}
          name="company"
          type="text"
          autoComplete="organization"
          className={fieldClass}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-message`} className="text-sm font-medium">
          Message{" "}
          <span aria-hidden="true" className="text-gold-text">
            *
          </span>
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          required
          rows={5}
          aria-invalid={invalid.message || undefined}
          className={cn(fieldClass, "resize-y")}
          placeholder="The role, the team, and what you need in your pipeline."
        />
      </div>
      {/* Honeypot: hidden from people, bots fill it in and Formspree drops the message */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-gotcha`}>Leave this field empty</label>
        <input id={`${id}-gotcha`} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="_subject" value="New message from georgeharutiunian.github.io" />

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.8125rem] text-muted">
          <span aria-hidden="true" className="text-gold-text">
            *
          </span>{" "}
          Required
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn btn-primary disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              <Loader2 aria-hidden="true" className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send message <ArrowRight aria-hidden="true" className="size-4" />
            </>
          )}
        </button>
      </div>
      <div aria-live="assertive" className="sm:col-span-2">
        {status === "error" ? (
          <p
            id={`${id}-error`}
            className="flex items-start gap-2 rounded-xl border border-[#e5848a]/50 bg-[#e5848a]/10 px-4 py-3 text-sm text-text"
          >
            <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#e5848a]" />
            <span>
              {error} You can also email me at{" "}
              <a
                href={`mailto:${links.email}`}
                className="font-medium underline underline-offset-2"
              >
                {links.email}
              </a>
              .
            </span>
          </p>
        ) : null}
      </div>
    </form>
  );
}
