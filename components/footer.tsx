"use client"

import type React from "react"
import { useState } from "react"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react"
import { useLanguage } from "@/lib/i18n/context"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import { segments } from "@/lib/courses"
import { apiClient } from "@/lib/api"
import { toast } from "sonner"

export function Footer() {
  const { t } = useLanguage()
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email.trim()) {
      toast.error("Please enter a valid email address")
      return
    }

    setIsSubmitting(true)
    try {
      await apiClient.createNewsletterSubscription(email.trim())
      toast.success("Successfully subscribed to newsletter!")
      setEmail("")
    } catch (error: any) {
      console.error("Newsletter subscription error:", error)
      toast.error(error?.message || "Failed to subscribe. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <footer className="border-t" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
      <div className="container mx-auto px-4 py-12 text-white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center mb-4">
              <Image
                src="/white-logo.png"
                alt="Everest School of Business & Economics"
                width={180}
                height={60}
                className="h-12 w-auto"
              />
            </Link>
            <p className="text-sm text-white/80 mb-4">{t("footer.description")}</p>

          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">{t("footer.quickLinks")}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-white/80 hover:text-white transition-colors">
                  {t("nav.home")}
                </Link>
              </li>
              <li>
                <Link href="/tracks/executive" className="text-white/80 hover:text-white transition-colors">
                  {t("tracks.executive.title")}
                </Link>
              </li>
              <li>
                <Link href="/tracks/credentials" className="text-white/80 hover:text-white transition-colors">
                  {t("tracks.credentials.title")}
                </Link>
              </li>
              <li>
                <Link href="/tracks/corporate" className="text-white/80 hover:text-white transition-colors">
                  {t("tracks.corporate.title")}
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-white/80 hover:text-white transition-colors">
                  {t("nav.courses")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/80 hover:text-white transition-colors">
                  {t("nav.about")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/80 hover:text-white transition-colors">
                  {t("nav.contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Segments */}
          <div>
            <h4 className="font-semibold mb-4 text-white">{t("footer.segments")}</h4>
            <ul className="space-y-2 text-sm">
              {Object.entries(segments).map(([key, segment]) => (
                <li key={key}>
                  <Link
                    href={`/segments/${key}`}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {segment.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-white">{t("footer.contactUs")}</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-white mt-0.5 flex-shrink-0" />
                <span className="text-white/80">{t("footer.address")}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-white flex-shrink-0" />
                <a href="tel:+447822027279" className="text-white/80 hover:text-white transition-colors">
                  {t("footer.phone")}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-white flex-shrink-0" />
                <a
                  href="mailto:info@esbe-edu.uk"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  {t("footer.email")}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t pt-8 mb-8">
          <div className="max-w-md">
            <h4 className="font-semibold mb-2 text-white">{t("footer.newsletter")}</h4>
            <p className="text-sm text-white/80 mb-4">{t("footer.newsletterText")}</p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input
                type="email"
                placeholder={t("footer.emailPlaceholder")}
                className="flex-1"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isSubmitting}
              />
              <Button
                type="submit"
                className="hover:opacity-90 border-0"
                style={{ backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE }}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Subscribing..." : t("footer.subscribe")}
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/80">
          <p>
            {t("footer.copyright")} {t("footer.rights")}
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              {t("footer.privacy")}
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              {t("footer.terms")}
            </Link>
            <Link href="/cookies" className="hover:text-white transition-colors">
              {t("footer.cookies")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
