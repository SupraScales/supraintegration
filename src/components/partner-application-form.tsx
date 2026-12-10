"use client";

import { useState } from "react";
import type { FormEvent } from "react";

function readField(formData: FormData, name: string) {
  return String(formData.get(name) ?? "").trim();
}

export function PartnerApplicationForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = readField(formData, "name");
    const email = readField(formData, "email");
    const phone = readField(formData, "phone");
    const company = readField(formData, "company");
    const link = readField(formData, "link");
    const partnerFit = readField(formData, "partnerFit");

    const subject = `Strategic partner application — ${name}`;
    const body = [
      "STRATEGIC PARTNER APPLICATION",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      `Company: ${company || "Not provided"}`,
      `Website or LinkedIn: ${link || "Not provided"}`,
      "",
      "WHAT I DO AND WHO I COULD INTRODUCE",
      partnerFit,
    ].join("\n");

    setStatus("Your email app is opening with the application filled in.");
    window.location.href = `mailto:hello@supraintegration.ai?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="partner-form" onSubmit={handleSubmit}>
      <div className="partner-form-grid">
        <label>
          <span>Full name</span>
          <input name="name" autoComplete="name" maxLength={200} required />
        </label>
        <label>
          <span>Work email</span>
          <input name="email" type="email" autoComplete="email" maxLength={254} required />
        </label>
        <label>
          <span>Phone <small>Optional</small></span>
          <input name="phone" type="tel" autoComplete="tel" maxLength={50} />
        </label>
        <label>
          <span>Company <small>Optional</small></span>
          <input name="company" autoComplete="organization" maxLength={200} />
        </label>
      </div>

      <label>
        <span>Website or LinkedIn <small>Optional</small></span>
        <input
          name="link"
          inputMode="url"
          autoComplete="url"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={300}
        />
      </label>

      <label>
        <span>What do you do, and who could you introduce us to?</span>
        <textarea
          name="partnerFit"
          rows={4}
          maxLength={1500}
          placeholder="Tell us about your work, network, and the business owners you know."
          required
        />
      </label>

      <div className="partner-form-action">
        <button type="submit">Send partner application <span aria-hidden>→</span></button>
        <p>
          This opens a completed draft in your email app. Nothing is sent until you review and send it.
        </p>
      </div>
      <p className="partner-form-status" aria-live="polite">{status}</p>
    </form>
  );
}
