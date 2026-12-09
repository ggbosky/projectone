"use client"

import { motion } from "framer-motion"
import { BarChart3, CalendarCheck, Gauge, LifeBuoy, PenTool, Smartphone } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { SectionHeading } from "@/components/section-heading"

export function Services() {
  const { t } = useI18n()
  const s = t.services
  const items = [
    { icon: PenTool, ...s.design },
    { icon: CalendarCheck, ...s.dev },
    { icon: Smartphone, ...s.responsive },
    { icon: Gauge, ...s.speed },
    { icon: BarChart3, ...s.seo },
    { icon: LifeBuoy, ...s.care },
  ]

  return (
    <section id="sluzby" className="py-24 px-4 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow={s.eyebrow} title={s.title} accent={s.accent} sub={s.sub} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="p-6 rounded-2xl bg-zinc-900/80 border border-white/[0.08] shadow-[0_24px_50px_-30px_rgb(0_0_0/0.9)] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-white/15"
            >
              <span className="w-11 h-11 rounded-xl bg-ember/10 text-ember flex items-center justify-center">
                <Icon className="w-5 h-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-zinc-400 leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
