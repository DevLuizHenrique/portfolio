"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/presentation/i18n";
import { useContactForm } from "@/presentation/hooks/useContactForm";

interface ContactFormProps {
  readonly t: Dictionary["form"];
  readonly fallbackEmail: string;
}

export default function ContactForm({ t, fallbackEmail }: ContactFormProps) {
  const { state, error, send } = useContactForm();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  if (state === "success") {
    return (
      <p className="form-feedback success" role="status">
        {t.success}
      </p>
    );
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(form);
  };

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label>
        {t.name}
        <input
          name="name"
          autoComplete="name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </label>
      <label>
        {t.email}
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      </label>
      <label>
        {t.message}
        <textarea
          name="message"
          required
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </label>
      {error ? (
        <p className="form-feedback error" role="alert">
          {t.errors[error]} {t.alternative} <a href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a>.
        </p>
      ) : null}
      <button type="submit" className="button primary" disabled={state === "sending"}>
        {state === "sending" ? t.sending : t.submit} <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
