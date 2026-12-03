"use client"

import { motion } from "framer-motion"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { useI18n } from "@/lib/i18n"

const ease = [0.22, 1, 0.36, 1] as const

// Client sites shown in the hero, by URL (their texts come from t.work.items).
const featured = ["https://www.matejkolb.cz/", "https://finelia.cz/", "https://aldastrih.cz/"]

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")

export function Hero() {
  const { t, locale } = useI18n()
  const projects = featured
    .map((url) => t.work.items.find((item) => item.url === url))
    .filter((item): item is (typeof t.work.items)[number] => Boolean(item))

  return (
    <section id="top" className="px-4 pt-36 sm:pt-44 pb-20 sm:pb-24">
      <div key={locale} className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-16 lg:items-end">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="font-display font-semibold tracking-tight text-white text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.4rem] text-balance"
          >
            {t.hero.title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="lg:pb-2"
          >
            <p className="text-lg text-zinc-400 leading-relaxed text-pretty">{t.hero.sub}</p>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <a
                href="#kontakt"
                className="group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-white text-zinc-950 font-medium transition-colors duration-300 hover:bg-ember"
              >
                {t.hero.primary}
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
              <a
                href="#prace"
                className="self-center sm:self-auto text-zinc-300 underline underline-offset-[6px] decoration-zinc-700 hover:text-white hover:decoration-white transition-colors"
              >
                {t.hero.secondary}
              </a>
            </div>
          </motion.div>
        </div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-12 pt-6 border-t border-zinc-800 flex flex-wrap gap-x-8 gap-y-2 text-sm text-zinc-400"
        >
          {t.hero.facts.map((fact) => (
            <li key={fact} className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-ember" aria-hidden="true" />
              {fact}
            </li>
          ))}
        </motion.ul>

        {/* Real client work up front */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
          className="mt-16"
        >
          <p className="mb-5 text-sm text-zinc-500">{t.hero.recent}</p>
          <div className="-mx-4 px-4 flex md:grid md:grid-cols-3 gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-pl-4 pb-2 md:pb-0">
            {projects.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener"
                className="group shrink-0 w-[82%] sm:w-[60%] md:w-auto snap-start"
              >
                <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full aspect-[16/10] object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-3 text-sm">
                  <span className="text-white">{item.name}</span>
                  <span className="flex items-center gap-1 text-zinc-500 group-hover:text-zinc-300 transition-colors">
                    {host(item.url)}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
