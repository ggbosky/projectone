"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { ButtonLink } from "@/components/button-link"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const { t, locale } = useI18n()
  const h = t.hero

  return (
    <section id="top" className="pt-36 sm:pt-48 pb-16 sm:pb-24 overflow-x-clip">
      <div key={locale} className="px-4 max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="font-display font-extrabold tracking-[-0.035em] leading-[0.95] text-[3.1rem] sm:text-7xl lg:text-[7.25rem] text-white text-balance"
        >
          {h.title} <span className="text-ember">{h.title2}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease }}
          className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 md:items-end"
        >
          <div className="max-w-xl">
            <p className="text-lg sm:text-xl text-zinc-300 leading-relaxed text-pretty">{h.sub}</p>
            <div className="mt-6 flex items-center gap-3">
              <span className="flex -space-x-2 shrink-0">
                {t.reviews.items.map((r) => (
                  <img key={r.name} src={r.photo} alt="" className="w-8 h-8 rounded-full object-cover object-top ring-2 ring-zinc-950 bg-white" />
                ))}
              </span>
              <span className="text-sm text-zinc-400 text-pretty">{h.proof}</span>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4">
            <ButtonLink href="#kontakt" className="h-14 px-8 text-lg">
              {h.primary}
              <ArrowRight className="w-5 h-5" />
            </ButtonLink>
            <p className="text-sm text-zinc-500">{h.facts.join(" · ")}</p>
          </div>
        </motion.div>
      </div>

      {/* Real client sites drifting past; hover pauses, reduced motion stops it */}
      <div id="prace" className="group/strip mt-16 sm:mt-20 scroll-mt-28 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <ul className="flex w-max gap-5 animate-marquee group-hover/strip:[animation-play-state:paused]">
          {[...t.work.items, ...t.work.items].map((item, i) => (
            <li key={i} aria-hidden={i >= t.work.items.length} className="w-[280px] sm:w-[400px] shrink-0">
              <a href={item.url} target="_blank" rel="noopener" tabIndex={i >= t.work.items.length ? -1 : 0} className="group block">
                <span className="block overflow-hidden rounded-xl border border-white/[0.08] bg-zinc-900">
                  <img src={item.image} alt={item.name} className="w-full aspect-[16/10] object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
                </span>
                <span className="mt-3 flex items-center gap-2">
                  <span className="font-medium text-white group-hover:text-ember transition-colors">{item.name}</span>
                  {"tag" in item && (
                    <span className="inline-flex h-5 items-center px-2 rounded-full border border-white/10 text-[11px] text-zinc-400 whitespace-nowrap">
                      {item.tag}
                    </span>
                  )}
                </span>
                <span className="block text-sm text-zinc-500">{item.type}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
