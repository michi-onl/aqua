"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Sparkle } from "@phosphor-icons/react";

export function CopyPromptButton({ prompt }: { prompt: string }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const copy = async () => {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-7 select-none items-center gap-1.5 rounded-full border border-[var(--aqua-border-strong,#9599a1)] bg-[image:var(--aqua-surface-metal)] px-3 text-[12px] font-semibold text-[var(--aqua-text,#3a3f47)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_1px_2px_rgba(20,30,50,0.2)] outline-none transition-[filter] [text-shadow:0_1px_0_rgba(255,255,255,0.8)] hover:brightness-103 focus-visible:ring-2 focus-visible:drop-shadow-[0_0_3px_var(--aqua-ring,#2f7de0)] focus-visible:ring-[var(--aqua-ring,#2f7de0)] active:brightness-95"
    >
      {copied ? (
        <Check className="size-3.5 text-[#2c8a2c]" weight="bold" />
      ) : (
        <Sparkle className="size-3.5 text-[var(--aqua-link,#1c5fb8)]" />
      )}
      {copied ? "Copied" : "Copy AI prompt"}
    </button>
  );
}
