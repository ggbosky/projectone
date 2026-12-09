"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, ArrowUpRight, Globe } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { SectionHeading } from "@/components/section-heading"

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")

function Arrow({ dir, label, onClick }: { dir: "prev" | "next"; label: string; onClick: () => void }) {
  const Icon = dir === "prev" ? ArrowLeft : ArrowRight
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="w-11 h-11 rounded-full bg-white text-zinc-950 flex items-center justify-center shadow-[0_8px_20px_-8px_rgb(0_0_0/0.6)] hover:bg-zinc-200 transition-colors"
    >
      <Icon className="w-4 h-4" />
    </button>
  )
}

export function Work() {
  const { t } = useI18n()
  const track = useRef<HTMLUListElement>(null)

  function scroll(dir: 1 | -1) {
    const el = track.current
    if (!el) return
    const card = el.querySelector("li")
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 20), behavior: "smooth" })
  }

  return (
    <section id="prace" className="py-24 px-4 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow={t.work.eyebrow}
          title={t.work.title}
          accent={t.work.accent}
          action={
            <div className="hidden md:flex gap-2">
              <Arrow dir="prev" label={t.nav.prev} onClick={() => scroll(-1)} />
              <Arrow dir="next" label={t.nav.next} onClick={() => scroll(1)} />
            </div>
          }
        />

        <ul
          ref={track}
          className="-mx-4 px-4 flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-pl-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {t.work.items.map((item, i) => (
            <motion.li
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="shrink-0 w-[84%] sm:w-[360px] snap-start"
            >
              <a
                href={item.url}
                target="_blank"
                rel="noopener"
                className="group flex flex-col h-full rounded-2xl overflow-hidden bg-zinc-900/80 border border-white/[0.08] shadow-[0_24px_50px_-30px_rgb(0_0_0/0.9)] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-white/15"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
                  <span className="absolute left-3 bottom-3 inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full bg-black/55 backdrop-blur text-xs font-medium text-white">
                    <Globe className="w-3.5 h-3.5" />
                    {host(item.url)}
                  </span>
                  <span className="absolute right-3 top-3 w-9 h-9 rounded-full bg-white/90 text-zinc-950 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <div className="flex flex-col flex-1 p-5">
                  <p className="text-xs font-semibold text-ember">{item.type}</p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-white">{item.name}</h3>
                  {"tag" in item && (
                    <span className="mt-3 self-start inline-flex h-6 items-center px-2.5 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-medium text-zinc-400">
                      {item.tag}
                    </span>
                  )}
                </div>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
