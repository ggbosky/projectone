"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

// Title on the left, the supporting line beside it on wide screens.
export function SectionHeading({ title, sub, className }: { title: string; sub?: string; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn("mb-14 grid grid-cols-1 gap-5", sub && "md:grid-cols-[1.15fr_1fr] md:gap-16 md:items-end", className)}
    >
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white text-balance">
        {title}
        <span className="text-ember">.</span>
      </h2>
      {sub && <p className="max-w-md text-zinc-400 leading-relaxed text-pretty md:justify-self-end md:pb-1.5">{sub}</p>}
    </motion.div>
  )
}
