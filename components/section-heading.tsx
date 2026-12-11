"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

// Every section opens the same way: title, then one supporting line right under it.
export function SectionHeading({ title, sub, className }: { title: string; sub?: string; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn("mb-10 max-w-2xl", className)}
    >
      <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.15] text-white text-balance">{title}</h2>
      {sub && <p className="mt-4 text-lg text-zinc-400 leading-relaxed text-pretty">{sub}</p>}
    </motion.div>
  )
}
