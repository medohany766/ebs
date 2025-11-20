"use client"

import { Award, Briefcase, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { useLanguage } from "@/lib/i18n/context"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

export default function TracksGrid() {
  const { t } = useLanguage()

  const tracks = [
    {
      id: "executive",
      titleKey: "tracks.executive.title",
      descriptionKey: "tracks.executive.description",
      icon: Users,
      link: "/tracks/executive",
    },
    {
      id: "credentials",
      titleKey: "tracks.credentials.title",
      descriptionKey: "tracks.credentials.description",
      icon: Award,
      link: "/tracks/credentials",
    },
    {
      id: "corporate",
      titleKey: "tracks.corporate.title",
      descriptionKey: "tracks.corporate.description",
      icon: Briefcase,
      link: "/tracks/corporate",
    },
  ]

  return (
    <section id="tracks" className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
      <div className="max-w-7xl mx-auto">


        <div className="grid md:grid-cols-3 gap-8">
          {tracks.map((track) => {
            const IconComponent = track.icon
            return (
              <Card key={track.id} className="group hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col h-full">
                <div className="p-8 flex flex-col h-full">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform" style={{ backgroundColor: "#ffffff" }}>
                    <IconComponent className="w-6 h-6" style={{ color: GREEN_ACCENT }} />
                  </div>

                  <h3 className="text-2xl font-bold text-foreground mb-3">{t(track.titleKey)}</h3>
                  <p className="text-muted-foreground mb-6 flex-1">{t(track.descriptionKey)}</p>


                  <Link href={track.link} className="block mt-auto">
                    <Button className="w-full text-white border-0 hover:opacity-90" variant="default" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
                      {t("tracks.learnMore")}
                    </Button>
                  </Link>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
