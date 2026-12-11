"use client"

import { motion } from "framer-motion"
import { useI18n } from "@/lib/i18n"
import { SectionHeading } from "@/components/section-heading"

export function Process() {
  const { t } = useI18n()
  const p = t.process

  return (
    <section id="proces" className="py-20 sm:py-24 px-4 scroll-mt-24 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title={p.title} sub={p.sub} />

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-2">
          {p.steps.map((step, index) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="relative pt-6 pb-4 border-t-2 border-white/[0.08]"
            >
              <h3 className="font-display text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
