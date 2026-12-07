"use client";

import { XPayLogo } from "@/components/brand/XPayLogo";
import { cn } from "@/lib/utils";

/**
 * Compatibility wrapper for XSymbol — renders the animated XPay Expert emblem.
 */
export function XSymbol({
  className,
}: {
  className?: string;
  withRing?: boolean;
}) {
  return (
    <XPayLogo
      variant="icon"
      size="md"
      className={cn("shrink-0 [&>span]:h-full [&>span]:w-full", className)}
    />
  );
}
