"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { site } from "@/content/site";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const address = site.social.email.replace("mailto:", "");

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable — the mailto button next to it still works.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="tap inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
    >
      {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
      {copied ? "Copied!" : address}
    </button>
  );
}
