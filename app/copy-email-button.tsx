"use client";

import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <span className="copy-email-wrap">
      <button className="copy-email" type="button" onClick={copyEmail}>
        {copied ? "Copied" : "Copy email"}
      </button>
      <span className="copy-status" aria-live="polite">{copied ? "Email copied to clipboard" : ""}</span>
    </span>
  );
}
