"use client";

import { useRef, useState } from "react";
import { profile, ui } from "@/data/content";
import { FORM_ENDPOINT, formText } from "@/data/extra";
import { Icon } from "./Icons";
import { T } from "./T";

type Status = "idle" | "sending" | "sent" | "error" | "timeout";

const REQUEST_TIMEOUT_MS = 10_000;

/** Posts messages to Web3Forms with a 10s timeout, honeypot anti-spam, and a mailto fallback. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [fallbackHref, setFallbackHref] = useState(`mailto:${profile.email}`);
  const submittingRef = useRef(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submittingRef.current) return;

    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: bots fill the hidden field; silently ignore without hitting the API.
    if (String(data.get("botcheck") ?? "").trim()) {
      form.reset();
      return;
    }

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !email || !message) return;

    const isAr = document.documentElement.lang === "ar";
    const subject = isAr ? ui.contact.form.subject.ar : ui.contact.form.subject.en;
    const mailtoParams = new URLSearchParams({
      subject: `${subject} — ${name}`,
      body: `${message}\n\n— ${name} (${email})`,
    });
    setFallbackHref(`mailto:${profile.email}?${mailtoParams.toString()}`);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      setStatus("error");
      return;
    }

    submittingRef.current = true;
    setStatus("sending");

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    let nextStatus: Status = "error";
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          replyto: email,
          message,
          subject: `${subject} — ${name}`,
          from_name: "Portfolio Contact Form",
          botcheck: "",
        }),
      });
      const json = (await res.json().catch(() => null)) as { success?: boolean } | null;
      if (res.ok && json?.success === true) {
        nextStatus = "sent";
        form.reset();
      } else {
        nextStatus = "error";
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        nextStatus = "timeout";
      } else {
        nextStatus = "error";
      }
    } finally {
      window.clearTimeout(timeoutId);
      submittingRef.current = false;
      setStatus(nextStatus);
    }
  }

  const field =
    "mt-2 w-full rounded-xl border border-line bg-canvas px-4 py-3 transition-colors focus:border-accent";

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-6 sm:p-8"
    >
      <label className="block text-sm font-medium">
        <T v={ui.contact.form.name} />
        <input required name="name" autoComplete="name" maxLength={120} className={field} />
      </label>
      <label className="block text-sm font-medium">
        <T v={ui.contact.form.email} />
        <input
          required
          type="email"
          name="email"
          dir="ltr"
          autoComplete="email"
          maxLength={160}
          className={field}
        />
      </label>
      <label className="block text-sm font-medium">
        <T v={ui.contact.form.message} />
        <textarea required name="message" rows={5} maxLength={4000} className={field} />
      </label>
      {/* Honeypot: hidden from people, filled by bots (also checked by Web3Forms). */}
      <input
        type="text"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="submit"
          disabled={status === "sending"}
          aria-busy={status === "sending"}
          className="btn-grad inline-flex items-center gap-2 rounded-xl px-7 py-3 font-medium disabled:cursor-not-allowed disabled:opacity-60"
        >
          <T v={status === "sending" ? formText.sending : ui.contact.form.send} />
          <Icon name="send" size={18} className="rtl:-scale-x-100" />
        </button>
        <p className="text-sm text-muted">
          <T v={formText.note} />
        </p>
      </div>

      <div aria-live="polite" aria-atomic="true">
        {status === "sent" ? (
          <p
            role="status"
            className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-emerald-500"
          >
            <T v={formText.sent} />
          </p>
        ) : null}
        {status === "error" || status === "timeout" ? (
          <p
            role="alert"
            className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-red-400"
          >
            <T v={status === "timeout" ? formText.timeout : formText.error} />{" "}
            <a href={fallbackHref} className="link-line font-medium">
              <T v={formText.emailMe} />
            </a>
          </p>
        ) : null}
      </div>
    </form>
  );
}
