"use client"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"

export default function TrackNavigation() {
  const pathname = usePathname()

  const isExecutive = pathname.includes("executive")
  const isCredentials = pathname.includes("credentials")
  const isCorporate = pathname.includes("corporate")

  return (
    <nav className="sticky top-0 z-40 bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition">
            <ChevronLeft size={20} />
            <span>Back to Home</span>
          </Link>

          <div className="hidden md:flex items-center gap-4 flex-1 justify-center">
            <Link
              href="/tracks/executive"
              className={
                isExecutive
                  ? "text-sm transition text-primary font-medium"
                  : "text-sm transition text-muted-foreground hover:text-foreground"
              }
            >
              Senior Executive Education
            </Link>
            <Link
              href="/tracks/credentials"
              className={
                isCredentials
                  ? "text-sm transition text-primary font-medium"
                  : "text-sm transition text-muted-foreground hover:text-foreground"
              }
            >
              Micro Credentials
            </Link>
            <Link
              href="/tracks/corporate"
              className={
                isCorporate
                  ? "text-sm transition text-primary font-medium"
                  : "text-sm transition text-muted-foreground hover:text-foreground"
              }
            >
              Corporate & Enterprise Development
            </Link>
          </div>

          <div className="w-24" />
        </div>
      </div>
    </nav>
  )
}
