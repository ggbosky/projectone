"use client"

import type React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

// Title on the left; the supporting line or an action sits beside it on wide screens.
export function SectionHeading({
  title,
  sub,
  action,
  className,
}: {
  title: string
  sub?: string
  action?: React.ReactNode
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn("mb-12 grid grid-cols-1 gap-5 md:grid-cols-[1fr_minmax(0,26rem)] md:items-end md:gap-16", className)}
    >
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.1] text-white text-balance">
        {title}
      </h2>
      {(sub || action) && (
        <div className="md:justify-self-end flex flex-col gap-5">
          {sub && <p className="text-zinc-400 leading-relaxed text-pretty">{sub}</p>}
          {action}
        </div>
      )}
    </motion.div>
  )
}
