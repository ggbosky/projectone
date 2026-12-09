"use client"

import type React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

/** Small uppercase label above a heading. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500", className)}>{children}</p>
}

// Eyebrow, two-tone title (second line in the brand colour), optional text and an action on the right.
export function SectionHeading({
  eyebrow,
  title,
  accent,
  sub,
  align = "left",
  action,
  className,
}: {
  eyebrow?: string
  title: string
  accent?: string
  sub?: string
  align?: "left" | "center"
  action?: React.ReactNode
  className?: string
}) {
  const center = align === "center"
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn("mb-12 flex flex-col gap-6", center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between", className)}
    >
      <div className={cn("max-w-2xl", center && "mx-auto")}>
        {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.1] text-white text-balance">
          {title}
          {accent && <span className="block text-ember">{accent}</span>}
        </h2>
        {sub && <p className={cn("mt-5 max-w-xl text-zinc-400 leading-relaxed text-pretty", center && "mx-auto")}>{sub}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </motion.div>
  )
}
