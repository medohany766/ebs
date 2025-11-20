"use client"

import { useLanguage } from "@/lib/i18n/context"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

export default function CTASection() {
  const { t } = useLanguage()

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">{t("cta.title")}</h2>
        <p className="text-lg text-foreground/80 text-balance">{t("cta.subtitle")}</p>
      </div>
    </section>
  )
}
