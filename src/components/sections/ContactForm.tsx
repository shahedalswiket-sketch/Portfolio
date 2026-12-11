"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { site } from "@/content/site";

/**
 * If NEXT_PUBLIC_FORM_ENDPOINT is set (e.g. a Formspree URL), messages are
 * POSTed there. Otherwise the form opens the visitor's email app with the
 * message pre-filled, so it always does what it says.
 */
const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

const fieldClass =
  "mt-1.5 w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-[15px] text-ink placeholder:text-subtle transition-colors focus:border-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent";

export function ContactForm() {
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!endpoint) {
      const body = `${message}\n\n— ${name} (${email})`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setState({ kind: "sending" });
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      form.reset();
      setState({ kind: "sent" });
    } catch {
      setState({
        kind: "error",
        message: `Your message couldn't be sent. Please email ${site.email} directly.`,
      });
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-muted">
          Name
          <input name="name" required autoComplete="name" className={fieldClass} />
        </label>
        <label className="block text-sm text-muted">
          Email
          <input name="email" type="email" required autoComplete="email" className={fieldClass} />
        </label>
      </div>
      <label className="mt-4 block text-sm text-muted">
        Subject
        <input name="subject" required className={fieldClass} />
      </label>
      <label className="mt-4 block text-sm text-muted">
        Message
        <textarea name="message" required rows={5} className={`${fieldClass} resize-y`} />
      </label>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state.kind === "sending"}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-6 text-[15px] font-medium text-accent-ink transition hover:opacity-90 disabled:opacity-60"
        >
          <Send className="size-4" aria-hidden="true" />
          {endpoint ? (state.kind === "sending" ? "Sending…" : "Send message") : "Open in email app"}
        </button>
        {!endpoint ? (
          <p className="text-xs text-subtle">Opens your email app with this message filled in.</p>
        ) : null}
      </div>

      <p role="status" aria-live="polite" className="mt-3 text-sm">
        {state.kind === "sent" ? <span className="text-accent">Thanks — your message was sent.</span> : null}
        {state.kind === "error" ? <span className="text-status-ink">{state.message}</span> : null}
      </p>
    </form>
  );
}
