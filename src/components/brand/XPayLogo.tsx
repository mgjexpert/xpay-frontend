"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface XPayLogoProps {
  variant?: "full" | "compact" | "icon";
  theme?: "auto" | "light" | "dark";
  size?: "sm" | "md" | "lg";
  animated?: boolean;
  className?: string;
}

const ICON_SIZES = {
  sm: "h-7 w-7",
  md: "h-9 w-9",
  lg: "h-12 w-12",
} as const;

const WORDMARK_SIZES = {
  sm: { title: "text-base", sub: "text-[8px] tracking-[0.28em]" },
  md: { title: "text-lg", sub: "text-[9px] tracking-[0.3em]" },
  lg: { title: "text-2xl", sub: "text-[10px] tracking-[0.34em]" },
} as const;

/**
 * Reusable XPay Expert brand mark & wordmark.
 * Inspired by the official neon-emerald/lime glass interlocking X emblem.
 */
export function XPayLogo({
  variant = "full",
  theme = "auto",
  size = "md",
  animated = true,
  className,
}: XPayLogoProps) {
  const uid = React.useId().replace(/:/g, "");
  const gradMain = `xpay-grad-${uid}`;
  const gradHighlight = `xpay-hl-${uid}`;
  const glowFilter = `xpay-glow-${uid}`;

  const payTextColor =
    theme === "dark"
      ? "text-white"
      : theme === "light"
        ? "text-slate-900"
        : "text-slate-900 dark:text-white";

  const subTextColor =
    theme === "dark"
      ? "text-lime-400/90"
      : theme === "light"
        ? "text-emerald-700"
        : "text-emerald-700 dark:text-lime-400/90";

  return (
    <span
      className={cn(
        "group/xpay inline-flex select-none items-center gap-2.5",
        className
      )}
    >
      {/* Animated SVG Emblem */}
      <span
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center rounded-xl",
          ICON_SIZES[size]
        )}
      >
        {animated && (
          <span
            aria-hidden
            className="pointer-events-none absolute -inset-0.5 rounded-xl bg-gradient-to-tr from-emerald-500/35 via-lime-400/30 to-emerald-400/20 opacity-70 blur-md transition-opacity duration-500 group-hover/xpay:opacity-100 animate-pulse-glow"
          />
        )}
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative h-full w-full drop-shadow-sm"
          role="img"
          aria-label="XPay Expert"
        >
          <defs>
            <linearGradient id={gradMain} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#a3e635" />
              <stop offset="50%" stopColor="#84cc16" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
            <linearGradient id={gradHighlight} x1="56" y1="8" x2="10" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ecfccb" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#84cc16" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.95" />
            </linearGradient>
            <filter id={glowFilter} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Dark glass badge container */}
          <rect
            x="2"
            y="2"
            width="60"
            height="60"
            rx="16"
            className={cn(
              theme === "dark"
                ? "fill-slate-950"
                : theme === "light"
                  ? "fill-slate-900"
                  : "fill-slate-900 dark:fill-slate-950"
            )}
          />
          <rect
            x="2.75"
            y="2.75"
            width="58.5"
            height="58.5"
            rx="15.25"
            stroke={`url(#${gradMain})`}
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />

          {/* Subtle inner circuit ring */}
          <circle
            cx="32"
            cy="32"
            r="23"
            stroke="#84cc16"
            strokeOpacity="0.14"
            strokeWidth="1"
            strokeDasharray="3 5"
          />

          {/* Interlocking Glass Ribbon X - Back stroke (top-left to bottom-right) */}
          <path
            d="M17 19C17 15.5 21.5 14 24.5 16.5L47.5 36.5C50.5 39 49 45 45 45.5C41.5 46 39 44 36.5 41.5L19.5 25.5C17.8 23.8 17 21.6 17 19Z"
            stroke={`url(#${gradMain})`}
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={`url(#${glowFilter})`}
          />

          {/* Interlocking Glass Ribbon X - Front luminous stroke (bottom-left to top-right) */}
          <path
            d="M18.5 45.5L45.5 18.5"
            stroke={`url(#${gradHighlight})`}
            strokeWidth="6.4"
            strokeLinecap="round"
            filter={`url(#${glowFilter})`}
          />
          <path
            d="M18.5 45.5L45.5 18.5"
            stroke="#ecfccb"
            strokeOpacity="0.65"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Neon circuit nodes */}
          <circle cx="18.5" cy="45.5" r="2.2" fill="#bef264" />
          <circle cx="45.5" cy="18.5" r="2.2" fill="#34d399" />
          <circle
            cx="32"
            cy="32"
            r="2.4"
            fill="#ecfccb"
            className={animated ? "animate-pulse" : undefined}
          />
        </svg>
      </span>

      {/* Wordmark */}
      {variant !== "icon" && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-bold tracking-tight flex items-baseline",
              WORDMARK_SIZES[size].title
            )}
          >
            <span className="bg-gradient-to-br from-lime-500 via-emerald-500 to-emerald-600 bg-clip-text text-transparent">
              X
            </span>
            <span className={payTextColor}>Pay</span>
          </span>
          {variant === "full" && (
            <span
              className={cn(
                "mt-0.5 font-semibold uppercase",
                WORDMARK_SIZES[size].sub,
                subTextColor
              )}
            >
              EXPERT
            </span>
          )}
        </span>
      )}
    </span>
  );
}

export default XPayLogo;
