"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import ApplyModal from "@/components/apply-modal"
import { useLanguage } from "@/lib/i18n/context"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import Image from "next/image"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false)
  const { t } = useLanguage()

  return (
    <>
      <nav className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center">
              <Image
                src="/everest-logo.svg"
                alt="Everest School of Business & Economics"
                width={180}
                height={40}
                className="h-10 w-auto"
                priority
              />
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link href="/about" className="text-foreground hover:text-primary transition">
                {t("nav.about")}
              </Link>
              <Link href="/tracks/executive" className="text-foreground hover:text-primary transition">
                {t("tracks.executive.title")}
              </Link>
              <Link href="/tracks/credentials" className="text-foreground hover:text-primary transition">
                {t("tracks.credentials.title")}
              </Link>
              <Link href="/tracks/corporate" className="text-foreground hover:text-primary transition">
                {t("tracks.corporate.title")}
              </Link>
              <Link href="/blog" className="text-foreground hover:text-primary transition">
                {t("nav.blog")}
              </Link>
              <Link href="/contact" className="text-foreground hover:text-primary transition">
                {t("nav.contact")}
              </Link>
            </div>

            <div className="hidden md:flex items-center">
              <Button
                className="text-white border-0 hover:opacity-90"
                style={{ backgroundColor: PRIMARY_DARK_BLUE }}
                onClick={() => setIsApplyModalOpen(true)}
              >
                {t("nav.applyNow")}
              </Button>
            </div>

            <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {isOpen && (
            <div className="md:hidden pb-4 border-t border-border">
              <Link href="/about" className="block py-2 text-foreground hover:text-primary">
                {t("nav.about")}
              </Link>
              <Link href="/tracks/executive" className="block py-2 text-foreground hover:text-primary">
                {t("tracks.executive.title")}
              </Link>
              <Link href="/tracks/credentials" className="block py-2 text-foreground hover:text-primary">
                {t("tracks.credentials.title")}
              </Link>
              <Link href="/tracks/corporate" className="block py-2 text-foreground hover:text-primary">
                {t("tracks.corporate.title")}
              </Link>
              <Link href="/blog" className="block py-2 text-foreground hover:text-primary">
                {t("nav.blog")}
              </Link>
              <Link href="/contact" className="block py-2 text-foreground hover:text-primary">
                {t("nav.contact")}
              </Link>
              <div className="mt-4">
                <Button
                  className="w-full text-white border-0 hover:opacity-90"
                  style={{ backgroundColor: PRIMARY_DARK_BLUE }}
                  onClick={() => setIsApplyModalOpen(true)}
                >
                  {t("nav.applyNow")}
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      <ApplyModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        courseName="General Application"
      />
    </>
  )
}

export default Navbar
