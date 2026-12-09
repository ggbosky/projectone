"use client"

import { motion } from "framer-motion"
import { useI18n } from "@/lib/i18n"
import { SectionHeading } from "@/components/section-heading"

export function Process() {
  const { t } = useI18n()
  const p = t.process

  return (
    <section id="proces" className="py-24 px-4 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} accent={p.accent} sub={p.sub} />

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {p.steps.map((step, index) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="relative p-6 rounded-2xl bg-zinc-900/80 border border-white/[0.08]"
            >
              <span className="inline-flex h-7 items-center px-3 rounded-full bg-ember/10 text-ember text-xs font-semibold tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
