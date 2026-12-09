import type React from "react"
import { cn } from "@/lib/utils"

type Variant = "primary" | "light" | "tint" | "ghost"

const variants: Record<Variant, string> = {
  // Main call to action: brand fill with a soft coloured shadow.
  primary:
    "bg-ember text-zinc-950 shadow-[0_10px_30px_-12px_oklch(0.7_0.2_40/0.9)] hover:brightness-110 hover:shadow-[0_14px_34px_-12px_oklch(0.7_0.2_40/1)]",
  light: "bg-white text-zinc-950 hover:bg-zinc-200",
  tint: "bg-white/[0.06] text-white border border-white/10 hover:bg-white/[0.1] hover:border-white/20",
  ghost: "text-zinc-300 hover:text-white hover:bg-white/[0.06]",
}

export function buttonClasses(variant: Variant = "primary", className?: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,border-color,box-shadow,filter,transform] duration-200 ease-out active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-0.5",
    variants[variant],
    className,
  )
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant }) {
  return <a className={buttonClasses(variant, className)} {...props} />
}

/** Small tinted pill used for tags and badges. */
export function Pill({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 h-7 px-3 rounded-full bg-ember/10 text-ember text-xs font-semibold whitespace-nowrap",
        className,
      )}
    >
      {children}
    </span>
  )
}
