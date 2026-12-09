"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Check } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { SectionHeading } from "@/components/section-heading"
import { ButtonLink, Pill } from "@/components/button-link"
import { cn } from "@/lib/utils"

type Tab = "web" | "care"

export function Pricing() {
  const { t } = useI18n()
  const [tab, setTab] = useState<Tab>("web")
  const plans = t.pricing[tab]

  return (
    <section id="cenik" className="py-24 px-4 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow={t.pricing.eyebrow} title={t.pricing.title} accent={t.pricing.accent} sub={t.pricing.sub} className="mb-10" />

        <div className="flex mb-12">
          <div className="inline-flex items-center p-1 rounded-full bg-white/[0.04] border border-white/[0.08]">
            {(["web", "care"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                aria-pressed={tab === key}
                className={cn(
                  "relative px-6 py-2 text-sm font-semibold rounded-full transition-colors",
                  tab === key ? "text-zinc-950" : "text-zinc-400 hover:text-zinc-200",
                )}
              >
                {tab === key && (
                  <motion.span
                    layoutId="pricing-toggle"
                    className="absolute inset-0 bg-white rounded-full"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{t.pricing.tabs[key]}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch"
          >
            {plans.map((plan) => {
              const highlighted = "highlighted" in plan && plan.highlighted
              return (
                <div
                  key={plan.name}
                  className={cn(
                    "relative flex flex-col p-6 sm:p-7 rounded-2xl border bg-zinc-900/80 shadow-[0_24px_50px_-30px_rgb(0_0_0/0.9)]",
                    highlighted ? "border-ember/70 ring-1 ring-ember/30" : "border-white/[0.08]",
                  )}
                >
                  <div className="mb-6 pb-6 border-b border-white/[0.06]">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-white">{plan.name}</h3>
                      {highlighted && <Pill>{t.pricing.popular}</Pill>}
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed">{plan.description}</p>
                    {"price" in plan && (
                      <p className="mt-5 flex items-baseline gap-1.5">
                        <span className="text-sm text-zinc-500">{t.pricing.from}</span>
                        <span className="font-display text-2xl font-semibold tracking-tight tabular-nums text-white">{plan.price}</span>
                      </p>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-zinc-300">
                        <Check
                          className="w-4 h-4 mt-0.5 shrink-0 text-ember"
                          strokeWidth={2}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <ButtonLink
                    href="#kontakt"
                    variant={highlighted ? "primary" : "tint"}
                    className="mt-auto w-full h-11"
                  >
                    {plan.cta}
                  </ButtonLink>
                </div>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
