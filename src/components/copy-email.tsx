"use client";

import { useEffect, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(id);
  }, [copied]);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      }}
      className="group inline-flex min-h-11 items-center gap-3 border leading-none border-[#6e675c] px-4 font-mono text-[0.8125rem] tracking-[0.14em] uppercase transition-colors duration-150 hover:border-paper hover:bg-paper hover:text-ink"
    >
      <span className="relative inline-block h-[1.2em] overflow-hidden">
        <span
          className={`block motion-safe:transition-transform motion-safe:duration-300 ${
            copied ? "-translate-y-1/2" : ""
          }`}
        >
          <span
            className="block h-[1.2em] leading-[1.2em]"
            aria-hidden={copied}
          >
            Copy email
          </span>
          <span
            className="block h-[1.2em] leading-[1.2em]"
            aria-hidden={!copied}
          >
            Copied ✓
          </span>
        </span>
      </span>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </button>
  );
}
