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
    <section id="top" className="px-4 pt-36 sm:pt-44 pb-16 sm:pb-20">
      <motion.div
        key={locale}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
        className="max-w-6xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-8 lg:gap-16 lg:items-end">
          <h1 className="font-display font-semibold tracking-tight leading-[1.05] text-[2.5rem] sm:text-6xl lg:text-[4.25rem] text-white text-balance">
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
          <div className="lg:pb-2">
            <p className="text-lg text-zinc-400 leading-relaxed text-pretty">{h.sub}</p>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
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
