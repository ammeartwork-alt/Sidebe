"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyBox({ value, label }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mt-3">
      {label && <p className="label pb-1.5 text-greige">{label}</p>}
      <div className="flex items-stretch border-[1.5px] border-ink bg-paper-2">
        <code className="min-w-0 flex-1 overflow-x-auto px-3 py-2.5 font-mono text-[12.5px] leading-relaxed whitespace-pre">
          {value}
        </code>
        <button
          type="button"
          onClick={copy}
          aria-label="Copy to clipboard"
          className="flex min-h-[44px] w-12 shrink-0 items-center justify-center border-l-[1.5px] border-ink bg-paper transition-colors hover:bg-riso hover:text-paper"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
        </button>
      </div>
    </div>
  );
}
