"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/i18n/context"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

export default function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="relative" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
      <div className="grid md:grid-cols-2 gap-0 items-stretch min-h-[400px] md:min-h-[600px]">
        {/* Left Column - Text and Button */}
        <div className="order-1 flex flex-col justify-center text-center md:text-left text-white px-4 sm:px-6 lg:px-8 md:pl-12 lg:pl-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">{t("hero.title")}</h1>

          <p className="text-lg md:text-xl mb-8 text-balance opacity-90">
            {t("hero.subtitle")}
          </p>

          <Link href="/tracks/executive">
            <Button className="bg-white hover:bg-gray-100 border-0" size="lg" style={{ color: PRIMARY_DARK_BLUE }}>
              {t("hero.exploreTracks")}
            </Button>
          </Link>
        </div>

        {/* Right Column - Image (50% width, full height, no right margin) */}
        <div className="order-2 h-full">
          <div className="relative w-full h-full min-h-[300px]">
            <Image
              src="/Hero-Section-homePage.jpeg"
              alt="Business Leadership"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
