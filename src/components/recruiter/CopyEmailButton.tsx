"use client";

import React, { useState } from "react";

interface CopyEmailButtonProps {
  email: string;
}

/**
 * Lightweight client-only copy button for the Recruiter Mode contact section.
 */
export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Email copied to clipboard" : `Copy ${email}`}
      className="print:hidden inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#24211d]/35 bg-[#f6ecd7] px-2.5 py-1 text-xs font-semibold text-[#24211d] transition-colors hover:bg-[#f4d35e]/70"
    >
      <span>{copied ? "Copied!" : "Copy email"}</span>
    </button>
  );
}
