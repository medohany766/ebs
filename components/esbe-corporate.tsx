"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/i18n/context"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

export default function EsbeCorporate() {
  const { t } = useLanguage()

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Image Square - Left */}
          <div className="w-full aspect-square md:h-[500px]">
            <div className="relative w-full h-full rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/esbe-corporate.jpeg"
                alt="ESBE Corporate"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Text Square - Right */}
          <div className="w-full aspect-square md:h-[500px]">
            <div 
              className="rounded-lg shadow-lg p-8 md:p-12 w-full h-full flex flex-col justify-center items-center text-center"
              style={{ backgroundColor: PRIMARY_DARK_BLUE }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                {t("esbeCorporate.title")}
              </h2>
              <p className="text-lg text-white/90 leading-relaxed">
                {t("esbeCorporate.description")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

