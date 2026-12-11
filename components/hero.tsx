"use client"

import { motion } from "framer-motion"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { ButtonLink } from "@/components/button-link"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const
const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")

// Live client sites shown beside the headline, by URL (texts come from t.work.items).
const featured = ["https://www.matejkolb.cz/", "https://finelia.cz/", "https://aldastrih.cz/"]

export function Hero() {
  const { t, locale } = useI18n()
  const h = t.hero
  const projects = featured
    .map((url) => t.work.items.find((item) => item.url === url))
    .filter((item): item is (typeof t.work.items)[number] => Boolean(item))

  return (
    <section id="top" className="px-4 pt-32 sm:pt-40 pb-20 sm:pb-24">
      <div key={locale} className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-14 items-center">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
          <h1 className="font-display font-semibold tracking-tight leading-[1.05] text-[2.5rem] sm:text-6xl lg:text-[4rem] text-white text-balance">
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
          <p className="mt-6 max-w-xl text-lg text-zinc-400 leading-relaxed text-pretty">{h.sub}</p>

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

          <p className="mt-10 pt-6 border-t border-white/[0.08] flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-400">
            {h.facts.map((f) => (
              <span key={f} className="whitespace-nowrap">
                {f}
              </span>
            ))}
          </p>
          <div className="mt-5 flex items-center gap-3">
            <span className="flex -space-x-2 shrink-0">
              {t.reviews.items.map((r) => (
                <img key={r.name} src={r.photo} alt="" className="w-8 h-8 rounded-full object-cover object-top ring-2 ring-zinc-950 bg-white" />
              ))}
            </span>
            <span className="text-sm text-zinc-400 text-pretty">{h.proof}</span>
          </div>
        </motion.div>

        {/* Real client work, one large and two small */}
        <motion.ul
          aria-label={h.previews}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="grid grid-cols-2 gap-4"
        >
          {projects.map((item, i) => (
            <li key={item.url} className={cn(i === 0 && "col-span-2")}>
              <a href={item.url} target="_blank" rel="noopener" className="group block">
                <span className="block overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className={cn(
                      "w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]",
                      i === 0 ? "aspect-[16/9] object-top" : "aspect-[4/3] object-left-top",
                    )}
                  />
                </span>
                <span className="mt-2.5 flex items-center justify-between gap-2 text-sm">
                  <span className="font-medium text-white truncate">{item.name}</span>
                  <span className="flex items-center gap-1 text-zinc-500 group-hover:text-ember transition-colors shrink-0">
                    {host(item.url)}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
