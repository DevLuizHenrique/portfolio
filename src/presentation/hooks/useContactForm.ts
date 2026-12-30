"use client";

import { useState, useCallback } from "react";
import type { ContactErrorCode, ContactMessage, ContactResult } from "@/domain/entities/ContactMessage";

type FormState = "idle" | "sending" | "success" | "error";

export function useContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState<ContactErrorCode>();

  const send = useCallback(
    async (message: ContactMessage) => {
      setState("sending");
      setError(undefined);

      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(message),
        });
        const result: ContactResult = await response.json();

        if (!response.ok || !result.success) {
          setState("error");
          setError(result.code ?? "delivery_failed");
          return;
        }

        setState("success");
      } catch {
        setState("error");
        setError("delivery_failed");
      }
    },
    [],
  );

  return { state, error, send };
}
