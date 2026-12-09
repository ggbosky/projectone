"use client"

import { useState, type FormEvent } from "react"
import { motion } from "framer-motion"
import { ArrowRight, ArrowUpRight, Globe } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { ButtonLink, Pill, buttonClasses } from "@/components/button-link"
import { Eyebrow } from "@/components/section-heading"
import { cn } from "@/lib/utils"

/** Fired by the hero brief box; the contact form picks it up and prefills itself. */
export const BRIEF_EVENT = "p2:brief"
export type Brief = { message: string; types: number[] }

const ease = [0.22, 1, 0.36, 1] as const
const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")

const card = "rounded-2xl bg-zinc-900/80 border border-white/[0.08] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)] backdrop-blur"

function BriefCard() {
  const { t } = useI18n()
  const b = t.hero.brief
  const [types, setTypes] = useState<number[]>([])

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const message = String(new FormData(e.currentTarget).get("brief") ?? "").trim()
    window.dispatchEvent(new CustomEvent<Brief>(BRIEF_EVENT, { detail: { message, types } }))
    document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <form onSubmit={submit} className={cn(card, "flex flex-col p-5 sm:p-6 text-left ring-1 ring-ember/25")}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-white">{b.title}</h2>
          <p className="mt-1 text-sm text-zinc-400">{b.text}</p>
        </div>
        <Pill>{b.tag}</Pill>
      </div>

      <label className="mt-4 block flex-1">
        <span className="sr-only">{b.title}</span>
        <textarea
          name="brief"
          rows={3}
          placeholder={b.placeholder}
          className="w-full h-full min-h-24 resize-none rounded-xl bg-zinc-950/60 border border-white/[0.08] px-4 py-3 text-base text-white placeholder:text-zinc-600 outline-none focus:border-ember/60 transition-colors"
        />
      </label>

      <div className="mt-3 flex flex-wrap gap-2">
        {t.contact.types.map((label, i) => {
          const on = types.includes(i)
          return (
            <button
              key={label}
              type="button"
              aria-pressed={on}
              onClick={() => setTypes((p) => (on ? p.filter((x) => x !== i) : [...p, i]))}
              className={cn(
                "h-8 px-3 rounded-full text-xs font-semibold border transition-colors",
                on ? "bg-ember text-zinc-950 border-ember" : "bg-white/[0.04] text-zinc-300 border-white/10 hover:border-white/25",
              )}
            >
              {label}
            </button>
          )
        })}
      </div>

      <div className="mt-5 pt-4 border-t border-white/[0.06] flex justify-end">
        <button type="submit" className={buttonClasses("primary", "h-10 px-5 text-sm")}>
          {b.send}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  )
}

function LatestCard() {
  const { t } = useI18n()
  const l = t.hero.latest
  const latest = t.work.items[0]

  return (
    <div className={cn(card, "flex flex-col p-5 sm:p-6 text-left")}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-white">{l.title}</h2>
          <p className="mt-1 text-sm text-zinc-400">{l.text}</p>
        </div>
        <a href="#prace" className="shrink-0">
          <Pill className="hover:bg-ember/20 transition-colors">
            {l.tag}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Pill>
        </a>
      </div>

      <a
        href={latest.url}
        target="_blank"
        rel="noopener"
        className="group mt-4 flex-1 flex flex-col"
      >
        <span className="relative block flex-1 min-h-36 overflow-hidden rounded-xl border border-white/[0.08]">
          <img src={latest.image} alt="" className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
        </span>
        <span className="mt-3 flex items-center justify-between gap-3">
          <span className="font-display font-semibold text-white">{latest.name}</span>
          <span className="flex items-center gap-1.5 text-xs text-zinc-400 group-hover:text-ember transition-colors">
            <Globe className="w-3.5 h-3.5" />
            {host(latest.url)}
          </span>
        </span>
      </a>

      <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
        <span className="flex -space-x-2">
          {t.reviews.items.slice(0, 4).map((r) => (
            <img key={r.name} src={r.photo} alt="" className="w-8 h-8 rounded-full object-cover object-top ring-2 ring-zinc-900 bg-white" />
          ))}
        </span>
        <ButtonLink href="#prace" variant="tint" className="h-10 px-5 text-sm">
          {l.all}
          <ArrowRight className="w-4 h-4" />
        </ButtonLink>
      </div>
    </div>
  )
}

export function Hero() {
  const { t, locale } = useI18n()
  const clients = t.reviews.items

  return (
    <section id="top" className="relative overflow-hidden px-4 pt-32 sm:pt-40 pb-20">
      <div className="absolute inset-x-0 top-0 h-[720px] pointer-events-none bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,oklch(0.7_0.2_40/0.16),transparent)]" aria-hidden="true" />

      <div key={locale} className="relative max-w-6xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
          <Pill className="h-8 px-4 bg-white/[0.06] text-zinc-300 border border-white/10">
            <span className="w-1.5 h-1.5 rounded-full bg-ember" aria-hidden="true" />
            {t.hero.badge.split(" · ").map((part, i) => (
              <span key={part} className="flex items-center gap-1.5">
                {i > 0 && <span className="text-zinc-600" aria-hidden="true">·</span>}
                {part}
              </span>
            ))}
          </Pill>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease }}
          className="mt-7 font-display font-semibold tracking-tight leading-[1.05] text-[2.6rem] sm:text-6xl lg:text-7xl text-white text-balance"
        >
          {t.hero.line1} {t.hero.line2}
          <span className="block text-ember">{t.hero.accent}.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease }}
          className="mt-6 mx-auto max-w-xl text-lg text-zinc-400 leading-relaxed text-pretty"
        >
          {t.hero.sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mt-12 mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          <BriefCard />
          <LatestCard />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-16"
        >
          <Eyebrow>{t.hero.clients}</Eyebrow>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-6">
            {clients.map((c) => {
              const domain = c.role.split("·").pop()?.trim() ?? ""
              return (
                <li key={c.name}>
                  <a href={`https://${domain}`} target="_blank" rel="noopener" className="group flex flex-col items-center w-28">
                    <img
                      src={c.photo}
                      alt=""
                      className="w-16 h-16 rounded-full object-cover object-top bg-white ring-1 ring-white/10 transition-transform duration-300 group-hover:-translate-y-1"
                    />
                    <span className="mt-3 text-sm font-semibold text-white">{c.name}</span>
                    <span className="text-xs text-zinc-500 group-hover:text-ember transition-colors">{domain}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
