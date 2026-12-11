"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { palette } from "@/content/site";

export function PaletteGrid() {
  const [copied, setCopied] = useState<string | null>(null);

  async function copy(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      window.setTimeout(() => setCopied((c) => (c === hex ? null : c)), 1400);
    } catch {
      // Clipboard blocked; the hex value is visible on the card anyway.
    }
  }

  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {palette.map((c) => {
        const isCopied = copied === c.hex;
        return (
          <li key={c.hex}>
            <button
              type="button"
              onClick={() => copy(c.hex)}
              aria-label={`Copy ${c.name} ${c.hex}`}
              className="group w-full overflow-hidden rounded-xl border border-line bg-surface text-left transition-colors hover:border-accent"
            >
              <span className="block h-20 border-b border-line" style={{ background: c.hex }} />
              <span className="block p-3">
                <span className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-ink">{c.name}</span>
                  {isCopied ? (
                    <Check className="size-3.5 text-accent" aria-hidden="true" />
                  ) : (
                    <Copy className="size-3.5 text-subtle opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true" />
                  )}
                </span>
                <span className="mt-0.5 block font-mono text-xs text-muted">{isCopied ? "copied" : c.hex}</span>
                <span className="mt-1.5 block text-xs leading-snug text-subtle">{c.role}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
