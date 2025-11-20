"use client"

import { Building2, Heart, Zap, Rocket } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/lib/i18n/context"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import Link from "next/link"

const industries = [
  {
    icon: Heart,
    key: "healthcare",
    iconColor: GREEN_ACCENT,
    bgColor: "#ffffff",
  },
  {
    icon: Building2,
    key: "financial",
    iconColor: GREEN_ACCENT,
    bgColor: "#ffffff",
  },
  {
    icon: Zap,
    key: "energy",
    iconColor: GREEN_ACCENT,
    bgColor: "#ffffff",
  },
  {
    icon: Rocket,
    key: "smes",
    iconColor: GREEN_ACCENT,
    bgColor: "#ffffff",
  },
]

export function IndustryFocus() {
  const { t } = useLanguage()

  return (
    <section className="py-16" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Industry Focus</h2>
          <p className="max-w-2xl mx-auto text-white/80">
            Our programs are tailored for the industries shaping the future of business. Each track combines real-world
            insights with actionable skills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry) => {
            const Icon = industry.icon
            return (
              <Link key={industry.key} href={`/industry-focus/${industry.key}`} className="h-full">
                <Card
                  className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full flex flex-col"
                >
                  <CardContent className="p-6 text-center flex flex-col h-full">
                    <div
                      className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: industry.bgColor }}
                    >
                      <Icon className="w-8 h-8" style={{ color: industry.iconColor }} />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{t(`industries.${industry.key}.title`)}</h3>
                    <p className="text-muted-foreground text-sm flex-1">{t(`industries.${industry.key}.description`)}</p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default IndustryFocus
