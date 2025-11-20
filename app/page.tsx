"use client"
import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import TracksGrid from "@/components/tracks-grid"
import IndustryFocus from "@/components/industry-focus"
import EsbeCorporate from "@/components/esbe-corporate"
import BlogCarousel from "@/components/blog-carousel"
import CTASection from "@/components/cta-section"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <TracksGrid />
      <IndustryFocus />
      <EsbeCorporate />
      <BlogCarousel />
      <CTASection />
    </div>
  )
}
