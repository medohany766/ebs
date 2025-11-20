import { Award, Briefcase, Users } from "lucide-react"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

interface TrackHeaderProps {
  title: string
  subtitle: string
  icon: "Award" | "Briefcase" | "Users"
}

export default function TrackHeader({ title, subtitle, icon }: TrackHeaderProps) {
  const IconComponent = {
    Award,
    Briefcase,
    Users,
  }[icon]

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-lg bg-primary/20 flex items-center justify-center">
            <IconComponent className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-foreground">{title}</h1>
            <p className="text-lg text-muted-foreground mt-2">{subtitle}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
