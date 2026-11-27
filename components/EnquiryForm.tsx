"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

type Status = "loading" | "ready" | "sending" | "success" | "error";

export function EnquiryForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("loading");
  const pending = useRef(false);

  useEffect(() => setStatus("ready"), []);

  async function sendEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;

    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    pending.current = true;
    setStatus("sending");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(fields),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Submission rejected");
      const result = await response.json();
      if (result?.success !== true && result?.success !== "true") {
        throw new Error("Submission unconfirmed");
      }
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
      pending.current = false;
    }
  }

  if (status === "success") {
    return (
      <div className="enquiry-success" role="status" aria-live="polite">
        <p className="enquiry-success-message">Thank you. Your enquiry has been submitted.</p>
        <button type="button" className="enquiry-reset" onClick={() => setStatus("ready")}>
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="enquiry-form" aria-label="Contact Lapivus" method="post" onSubmit={sendEnquiry}
      onChange={() => { if (status === "error") setStatus("ready"); }}>
      <fieldset className="enquiry-fields" disabled={status === "loading" || status === "sending"}>
        <input type="hidden" name="_subject" value="New enquiry from the Lapivus website" />
        <input type="text" name="_honey" hidden aria-hidden="true" tabIndex={-1} autoComplete="off" />
        <div className="enquiry-row">
          <label>Your name<input name="name" autoComplete="name" required maxLength={120} /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        </div>
        <label>Organization <span>(optional)</span><input name="organization" autoComplete="organization" maxLength={180} /></label>
        <label>Your message<textarea name="message" rows={5} required maxLength={5000} /></label>
        <button className="button" type="submit">{status === "sending" ? "Sending…" : "Send enquiry"}</button>
      </fieldset>
      <div className="enquiry-status" role="status" aria-live="polite" aria-atomic="true">
        {status === "error" && <>We couldn’t confirm your submission. Please try again or email <a href={`mailto:${email}`}>{email}</a>.</>}
      </div>
      <noscript>Please email <a href={`mailto:${email}`}>{email}</a> to send your enquiry.</noscript>
    </form>
  );
}
