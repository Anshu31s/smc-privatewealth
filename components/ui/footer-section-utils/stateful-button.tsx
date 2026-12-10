"use client";

import { Check, Loader2, RotateCcw } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonState = "idle" | "loading" | "success" | "error";

export interface StatefulButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  state: ButtonState;
  loadingText?: ReactNode;
  successText?: ReactNode;
  errorText?: ReactNode;
  icon?: ReactNode;
}

export function StatefulButton({
  state,
  loadingText = "Loading",
  successText = "Done",
  errorText = "Retry",
  icon,
  className,
  children,
  disabled,
  ...props
}: StatefulButtonProps) {
  const isBusy = state === "loading" || state === "success";

  return (
    <button
      {...props}
      disabled={disabled ?? isBusy}
      className={cn(
        "inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-foreground px-4 text-sm font-medium text-background outline-none transition-colors hover:bg-foreground/90 focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-90",
        state === "success" && "bg-[#082b4c] text-white hover:bg-[#082b4c]",
        state === "error" && "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        className,
      )}
    >
      {state === "loading" ? (
        <>
          <Loader2 aria-hidden className="size-3.5 animate-spin" />
          {loadingText}
        </>
      ) : state === "success" ? (
        <>
          <Check aria-hidden className="size-3.5" />
          {successText}
        </>
      ) : state === "error" ? (
        <>
          <RotateCcw aria-hidden className="size-3.5" />
          {errorText}
        </>
      ) : (
        <>
          {icon}
          {children}
        </>
      )}
    </button>
  );
}
