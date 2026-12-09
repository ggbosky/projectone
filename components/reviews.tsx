"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { SectionHeading } from "@/components/section-heading"

export function Reviews() {
  const { t } = useI18n()
  const r = t.reviews

  return (
    <section id="recenze" className="py-24 px-4 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow={r.eyebrow} title={r.title} accent={r.accent} align="center" />

        {/* Masonry: each card is as tall as its quote, nothing left empty */}
        <div className="columns-1 md:columns-2 gap-5">
          {r.items.map((review, index) => (
            <motion.figure
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 break-inside-avoid flex flex-col p-6 sm:p-7 rounded-2xl bg-zinc-900/80 border border-white/[0.08] shadow-[0_24px_50px_-30px_rgb(0_0_0/0.9)]"
            >
              <Quote className="w-6 h-6 text-ember" aria-hidden="true" />
              <blockquote className="mt-4 text-lg text-zinc-200 leading-relaxed text-pretty">{review.quote}</blockquote>
              <figcaption className="mt-6 pt-5 border-t border-white/[0.06] flex items-center gap-3">
                <img src={review.photo} alt="" className="w-11 h-11 rounded-full object-cover object-top bg-white shrink-0" />
                <div className="min-w-0">
                  <div className="font-display font-semibold text-white">{review.name}</div>
                  <div className="text-sm text-zinc-500">{review.role}</div>
                </div>
                {"tag" in review && (
                  <span className="ml-auto self-center hidden sm:inline-flex h-6 items-center px-2.5 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-medium text-zinc-400 whitespace-nowrap">
                    {review.tag}
                  </span>
                )}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
