import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "min-h-20 w-full min-w-0 rounded-lg border border-[var(--aqua-border-strong,#82868d)] bg-[var(--aqua-surface,#ffffff)] px-3 py-2 text-[13px] text-[var(--aqua-text,#33383f)] shadow-[inset_0_2px_3px_rgba(20,30,50,0.15)] dark:bg-black/20 dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.45)] outline-none focus-visible:outline-hidden transition-[box-shadow,border-color] placeholder:text-[var(--aqua-text-muted,#6b7079)] focus-visible:border-[var(--aqua-ring,#2f7de0)] focus-visible:ring-2 focus-visible:drop-shadow-[0_0_3px_var(--aqua-ring,#2f7de0)] focus-visible:ring-[var(--aqua-ring,#2f7de0)] disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
