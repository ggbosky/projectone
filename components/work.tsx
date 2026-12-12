"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { SectionHeading } from "@/components/section-heading"
import { cn } from "@/lib/utils"

export function Work() {
  const { t } = useI18n()
  const w = t.work

  return (
    <section id="prace" className="py-20 sm:py-24 px-4 scroll-mt-24 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title={w.title} sub={w.sub} />

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-12">
          {w.items.map((item, index) => {
            const featured = index === 0
            return (
              <motion.li
                key={item.url}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: featured ? 0 : ((index - 1) % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={cn(featured && "md:col-span-2")}
              >
                <a href={item.url} target="_blank" rel="noopener" className="group block">
                  <span className="block overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading={featured ? "eager" : "lazy"}
                      className={cn(
                        "w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]",
                        featured ? "aspect-[16/10] md:aspect-[2/1]" : "aspect-[16/10]",
                      )}
                    />
                  </span>
                  <span className="mt-4 flex items-start justify-between gap-4">
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className={cn("font-display font-semibold text-white", featured ? "text-xl sm:text-2xl" : "text-lg")}>{item.name}</span>
                        {"tag" in item && (
                          <span className="inline-flex h-6 items-center px-2.5 rounded-full border border-white/10 text-[11px] font-medium text-zinc-400 whitespace-nowrap">
                            {item.tag}
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block text-sm text-zinc-500">{item.type}</span>
                    </span>
                    <span className="shrink-0 mt-1 inline-flex items-center gap-1 text-sm font-medium text-zinc-400 group-hover:text-ember transition-colors">
                      <span className="hidden sm:inline">{w.open}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </span>
                </a>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
