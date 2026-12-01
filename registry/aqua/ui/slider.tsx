"use client";

import * as React from "react";
import { Slider as SliderPrimitive } from "@base-ui/react/slider";

import { cn } from "@/lib/utils";

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root>) {
  const values = React.useMemo(() => {
    if (Array.isArray(value)) return value;
    if (Array.isArray(defaultValue)) return defaultValue;
    return [min];
  }, [value, defaultValue, min]);

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn("w-full", className)}
      {...props}
    >
      <SliderPrimitive.Control
        data-slot="slider-control"
        className="relative flex w-full touch-none select-none items-center data-disabled:opacity-50"
      >
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative h-[5px] w-full grow rounded-full border border-[var(--aqua-border-strong,#8b909a)] forced-colors:border bg-[var(--aqua-groove,#d7dbe2)] shadow-[inset_0_1px_2px_rgba(0,0,0,0.3),0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]"
        >
          {values.map((_, i) => (
            <SliderPrimitive.Thumb
              key={i}
              index={i}
              data-slot="slider-thumb"
              className="block size-[18px] overflow-hidden rounded-full border border-[var(--aqua-gel-border,#42689e)] border-b-[var(--aqua-gel-border-bottom,#587497)] bg-[linear-gradient(180deg,var(--aqua-gel-top,#cadefa)_0%,var(--aqua-gel-upper,#a2c5f4)_28%,var(--aqua-gel-body,#5d98e8)_58%,var(--aqua-gel-lower,#89b5f0)_76%,var(--aqua-gel-top,#cadefa)_90%,var(--aqua-gel-glow,#dae8fc)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.75),inset_0_-1px_2px_var(--aqua-gel-inset-bottom,rgba(255,255,255,0.78)),0_1px_2px_rgba(20,45,90,0.3)] outline-none focus-visible:outline-hidden transition-[filter] before:pointer-events-none before:absolute before:inset-x-[2px] before:top-[1px] before:h-[45%] before:rounded-full before:bg-[image:var(--aqua-gel-shine,linear-gradient(180deg,rgba(255,255,255,0.92)_0%,rgba(255,255,255,0.5)_55%,rgba(255,255,255,0)_100%))] before:content-[''] hover:brightness-103 has-[:focus-visible]:ring-2 has-[:focus-visible]:drop-shadow-[0_0_3px_var(--aqua-ring,#2f7de0)] has-[:focus-visible]:ring-[var(--aqua-ring,#2f7de0)] active:brightness-95"
            />
          ))}
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}

export { Slider };
