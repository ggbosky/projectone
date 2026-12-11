"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { SectionHeading } from "@/components/section-heading"

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")

export function Work() {
  const { t } = useI18n()

  return (
    <section id="prace" className="py-24 px-4 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title={t.work.title} sub={t.work.sub} />

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {t.work.items.map((item) => (
              <motion.li
                key={item.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener"
                  className="group grid gap-4"
                >
                  <span className="block overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)]">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full aspect-[16/10] object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </span>
                  <span className="block">
                    <span className="block text-sm text-zinc-500">{item.type}</span>
                    <span className="mt-1 block font-display text-xl font-semibold text-white">
                      {item.name}
                    </span>
                    <span className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                      <span className="inline-flex items-center gap-1 text-zinc-300 group-hover:text-ember transition-colors">
                        {host(item.url)}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                      {"tag" in item && (
                        <span className="inline-flex h-6 items-center px-2.5 rounded-full border border-white/10 text-xs text-zinc-400">
                          {item.tag}
                        </span>
                      )}
                    </span>
                  </span>
                </a>
              </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
