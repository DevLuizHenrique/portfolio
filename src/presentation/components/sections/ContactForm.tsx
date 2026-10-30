"use client";

import { useState, type FormEvent } from "react";
import { useContactForm } from "@/presentation/hooks/useContactForm";

interface ContactFormProps {
  readonly fallbackEmail: string;
}

export default function ContactForm({ fallbackEmail }: ContactFormProps) {
  const { state, error, send } = useContactForm();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  if (state === "success") {
    return (
      <p className="form-feedback success" role="status">
        ✓ Mensagem enviada. Respondo em breve!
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
        nome
        <input
          name="name"
          autoComplete="name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </label>
      <label>
        e-mail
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
        mensagem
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
          {error} Se preferir, escreva para <a href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a>.
        </p>
      ) : null}
      <button type="submit" className="button primary" disabled={state === "sending"}>
        {state === "sending" ? "Enviando..." : "Enviar mensagem"} <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
