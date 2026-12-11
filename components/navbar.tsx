"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import type { Locale } from "@/lib/dictionary"
import { Logo } from "@/components/logo"
import { cn } from "@/lib/utils"

const locales: { id: Locale; short: string; label: string }[] = [
  { id: "cs", short: "CZ", label: "Čeština" },
  { id: "en", short: "EN", label: "English" },
]

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useI18n()

  return (
    <div role="group" aria-label="Language" className={cn("flex items-center gap-1 text-sm font-semibold", className)}>
      {locales.map(({ id, short, label }, i) => (
        <span key={id} className="flex items-center gap-1">
          {i > 0 && <span className="text-zinc-700" aria-hidden="true">/</span>}
          <button
            type="button"
            onClick={() => setLocale(id)}
            aria-pressed={locale === id}
            aria-label={label}
            className={cn("px-1 py-1 transition-colors", locale === id ? "text-white" : "text-zinc-500 hover:text-zinc-300")}
          >
            {short}
          </button>
        </span>
      ))}
    </div>
  )
}

export function Navbar() {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  // Hide while scrolling down, come back on the way up; get a solid ground once the page moves.
  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0
    setScrolled(y > 24)
    const shouldHide = y > previous && y > 160 && !open
    if (shouldHide !== hidden) setHidden(shouldHide)
  })

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.documentElement.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.documentElement.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <>
      <a
        href="#obsah"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-white focus:text-zinc-950 focus:font-medium"
      >
        {t.nav.skip}
      </a>

      <motion.header
        initial={false}
        animate={{ y: hidden ? "-100%" : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
          scrolled || open ? "bg-zinc-950/90 backdrop-blur-md border-white/[0.06]" : "bg-transparent border-transparent",
        )}
      >
        <nav className="max-w-6xl mx-auto h-16 sm:h-20 px-4 flex items-center justify-between gap-6">
          <a href="#top" aria-label="Project Two" onClick={() => setOpen(false)}>
            <Logo />
          </a>

          <ul className="hidden lg:flex items-center gap-8">
            {t.nav.items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative py-2 text-[15px] font-medium text-zinc-400 hover:text-white transition-colors after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-ember after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-5">
            <LanguageToggle className="hidden sm:flex" />
            <a
              href="#kontakt"
              className="hidden lg:inline-flex group items-center gap-2 text-[15px] font-semibold text-white"
            >
              <span className="relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:bg-ember">{t.nav.cta}</span>
              <ArrowRight className="w-4 h-4 text-ember transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="lg:hidden flex items-center gap-2.5 h-10 pl-4 pr-3 rounded-full border border-white/15 text-sm font-semibold text-white"
            >
              {open ? t.nav.close : t.nav.menu}
              <span className="relative w-4 h-3" aria-hidden="true">
                <span className={cn("absolute left-0 right-0 h-0.5 bg-current transition-transform duration-300", open ? "top-1.5 rotate-45" : "top-0")} />
                <span className={cn("absolute left-0 right-0 h-0.5 bg-current transition-transform duration-300", open ? "top-1.5 -rotate-45" : "top-2.5")} />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile: a full-screen menu with large links */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden fixed inset-0 z-40 bg-zinc-950 pt-24 px-4 pb-8 flex flex-col overflow-y-auto overscroll-contain"
          >
            <ul className="flex flex-col">
              {t.nav.items.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.04 * i }}
                  className="border-b border-white/[0.08]"
                >
                  <a href={item.href} onClick={() => setOpen(false)} className="block py-4 font-display text-3xl font-bold text-white">
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto pt-10 flex items-center justify-between gap-4">
              <LanguageToggle className="text-base" />
              <a
                href="#kontakt"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-ember text-zinc-950 font-semibold"
              >
                {t.nav.cta}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
