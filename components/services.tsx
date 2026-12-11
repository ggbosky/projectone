"use client"

import { motion } from "framer-motion"
import { useI18n } from "@/lib/i18n"
import { SectionHeading } from "@/components/section-heading"

export function Services() {
  const { t } = useI18n()
  const s = t.services
  const items = [s.design, s.dev, s.responsive, s.speed, s.seo, s.care]

  return (
    <section id="sluzby" className="py-20 sm:py-24 px-4 scroll-mt-24 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title={s.title} sub={s.sub} />

        <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-16 border-t border-white/[0.08]">
          {items.map(({ title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="py-7 border-b border-white/[0.08]"
            >
              <dt className="font-display text-xl font-semibold text-white">{title}</dt>
              <dd className="mt-2 max-w-md text-zinc-400 leading-relaxed">{text}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  )
}
