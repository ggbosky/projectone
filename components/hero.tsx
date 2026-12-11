"use client"

import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { ButtonLink } from "@/components/button-link"

const ease = [0.22, 1, 0.36, 1] as const
const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")

// A deck of real client sites: the front one rotates every few seconds, the others fan out behind it.
function SiteDeck() {
  const { t } = useI18n()
  const sites = t.work.items
  const [front, setFront] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (paused || reduce) return
    const id = setTimeout(() => setFront((f) => (f + 1) % sites.length), 3600)
    return () => clearTimeout(id)
  }, [front, paused, reduce, sites.length])

  const current = sites[front]

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="relative">
      <div className="relative aspect-[16/11] mr-[9%] mb-[9%]">
        {sites.map((site, i) => {
          const depth = (i - front + sites.length) % sites.length
          const shown = depth < 4
          return (
            <motion.a
              key={site.url}
              href={site.url}
              target="_blank"
              rel="noopener"
              aria-hidden={depth !== 0}
              tabIndex={depth === 0 ? 0 : -1}
              initial={false}
              animate={{
                x: `${depth * 3}%`,
                y: `${depth * 4}%`,
                scale: 1 - depth * 0.05,
                opacity: shown ? 1 - depth * 0.22 : 0,
                rotate: depth * 1.5,
              }}
              transition={{ duration: 0.7, ease }}
              style={{ zIndex: sites.length - depth, transformOrigin: "100% 100%" }}
              className="absolute inset-0 block overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.95)]"
            >
              <span className="flex items-center gap-1.5 h-8 px-3 bg-zinc-900 border-b border-white/[0.06]">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <span className="ml-3 text-[11px] text-zinc-500 truncate">{host(site.url)}</span>
              </span>
              <img src={site.image} alt={depth === 0 ? site.name : ""} className="w-full h-[calc(100%-2rem)] object-cover object-top" />
            </motion.a>
          )
        })}
      </div>

      <div className="mt-2 flex items-center justify-between gap-4">
        <a href={current.url} target="_blank" rel="noopener" className="group min-w-0">
          <span className="block font-display font-semibold text-white truncate">{current.name}</span>
          <span className="flex items-center gap-1 text-sm text-zinc-500 group-hover:text-ember transition-colors">
            {host(current.url)}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </a>
        <div className="flex gap-1.5 shrink-0" role="group" aria-label={t.work.title}>
          {sites.map((site, i) => (
            <button
              key={site.url}
              type="button"
              onClick={() => setFront(i)}
              aria-label={site.name}
              aria-pressed={i === front}
              className="p-1.5"
            >
              <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === front ? "w-6 bg-ember" : "w-1.5 bg-zinc-600 hover:bg-zinc-400"}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  const { t, locale } = useI18n()
  const h = t.hero

  return (
    <section id="top" className="px-4 pt-36 sm:pt-44 pb-16 sm:pb-20 overflow-x-clip">
      <motion.div
        key={locale}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
        className="max-w-6xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-14 items-center">
          <div>
            <h1 className="font-display font-semibold tracking-tight leading-[1.02] text-[2.6rem] sm:text-6xl lg:text-[4.5rem] text-white text-balance">
              {/* keep "e-shopy" from breaking at its hyphen */}
              {h.title.split(/(e-shop\w*)/).map((part, i) =>
                /^e-shop/.test(part) ? (
                  <span key={i} className="whitespace-nowrap">
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            </h1>
            <p className="mt-6 max-w-lg text-lg text-zinc-400 leading-relaxed text-pretty">{h.sub}</p>
            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <ButtonLink href="#kontakt" className="h-12 px-6 text-base">
                {h.primary}
                <ArrowRight className="w-4 h-4" />
              </ButtonLink>
              <a
                href="#prace"
                className="self-center sm:self-auto font-medium text-zinc-300 underline underline-offset-[6px] decoration-zinc-700 hover:text-white hover:decoration-white transition-colors"
              >
                {h.secondary}
              </a>
            </div>
          </div>
          <SiteDeck />
        </div>

        <div className="mt-14 pt-6 border-t border-white/[0.08] flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-zinc-300">
            {h.facts.map((f) => (
              <li key={f} className="whitespace-nowrap">
                {f}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <span className="flex -space-x-2 shrink-0">
              {t.reviews.items.map((r) => (
                <img key={r.name} src={r.photo} alt="" className="w-8 h-8 rounded-full object-cover object-top ring-2 ring-zinc-950 bg-white" />
              ))}
            </span>
            <span className="text-sm text-zinc-400 text-pretty">{h.proof}</span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
