"use client";

<<<<<<< HEAD
import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

type SubmissionStatus = {
  type: "success" | "error";
  message: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function ContactComposer() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<SubmissionStatus | null>(null);

  async function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    setIsSending(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });
      const result: unknown = await response.json();

      if (!response.ok) {
        const message =
          isRecord(result) && typeof result.error === "string"
            ? result.error
            : "Your message could not be sent. Please email me directly.";
        setStatus({ type: "error", message });
        return;
      }

      form.reset();
      setStatus({
        type: "success",
        message: "Your message was sent. I’ll get back to you soon.",
      });
    } catch {
      setStatus({
        type: "error",
        message: "Your message could not be sent. Please try again or email me directly.",
      });
    } finally {
      setIsSending(false);
    }
=======
import { FormEvent, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function ContactComposer() {
  const [opened, setOpened] = useState(false);

  function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const subject = `Portfolio message from ${name}`;
    const body = `${message}\n\n— ${name}\n${email}`;
    window.location.href = `mailto:${profile.links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
>>>>>>> 24b6454d (this is for testing portfolio)
  }

  return (
    <div className="contact-form-wrap">
<<<<<<< HEAD
      <form className="contact-form" onSubmit={submitMessage} aria-busy={isSending}>
        <div className="contact-form-heading">
          <span>OR SEND A NOTE</span>
          <p>Your message is sent via Resend to my inbox; I’ll use your email to reply.</p>
        </div>
=======
      <form className="contact-form" onSubmit={submitMessage}>
        <div className="contact-form-heading"><span>OR SEND A NOTE</span><p>The message opens in your email app so you can review it before sending.</p></div>
>>>>>>> 24b6454d (this is for testing portfolio)
        <label>
          <span>Your name</span>
          <input name="name" autoComplete="name" required maxLength={80} />
        </label>
        <label>
          <span>Your email</span>
          <input name="email" type="email" autoComplete="email" required maxLength={160} />
        </label>
        <label className="message-field">
          <span>Message</span>
          <textarea name="message" rows={4} required maxLength={2000} />
        </label>
<<<<<<< HEAD
        <label className="contact-honeypot" aria-hidden="true">
          <span>Website</span>
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <div className="contact-form-actions">
          <button className="button button-primary" type="submit" disabled={isSending}>
            {isSending ? "Sending…" : "Send message"}
            <ArrowUpRight size={15} aria-hidden="true" />
          </button>
          <a href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
        </div>
        {status ? (
          <p
            className={`form-status${status.type === "error" ? " is-error" : ""}`}
            role={status.type === "error" ? "alert" : "status"}
          >
            {status.message}
          </p>
        ) : null}
=======
        <div className="contact-form-actions">
          <button className="button button-primary" type="submit">Prepare email <ArrowUpRight size={15} aria-hidden="true" /></button>
          <a href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
        </div>
        {opened ? <p className="form-status" role="status">Your email app should open with the message ready to send. If it didn’t, email me directly or connect on LinkedIn.</p> : null}
>>>>>>> 24b6454d (this is for testing portfolio)
      </form>
    </div>
  );
}
