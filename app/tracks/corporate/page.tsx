"use client"

import { useState } from "react"
import Image from "next/image"

import {
  CheckCircle,
  TrendingUp,
  Users,
  Zap,
  ArrowRight,
  ClipboardCheck,
  FileEdit,
  Presentation,
  BarChart3,
  Handshake,
  Flag,
  Trophy,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Navbar from "@/components/navbar"
import ConsultationModal from "@/components/consultation-modal"
import Link from "next/link"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"


const partnershipSteps = [
  {
    number: 1,
    name: "Diagnose & Align",
    title: "Define the challenge, outcomes, and governance.",
    description:
      "We run an executive consultation to frame priorities, KPIs, stakeholders, and national vision alignment.",
    expectedOutput: "Engagement Charter & KPI Baseline.",
    icon: ClipboardCheck,
    duration: "1-2 weeks",
  },
  {
    number: 2,
    name: "Architect the Programme",
    title: "Design the learning architecture that fits your context.",
    description:
      "We build a custom curriculum with industry cases across sustainability, digital transformation, risk governance, and strategy.",
    expectedOutput: "Programme Blueprint, schedule, and faculty lineup.",
    icon: FileEdit,
    duration: "2-3 weeks",
  },
  {
    number: 3,
    name: "Mobilise & Deliver",
    title: "Activate world class delivery for real application.",
    description:
      "Global faculty and MENA practitioners run workshops, action learning labs, and on the job projects.",
    expectedOutput: "Applied initiatives, playbooks, and capstone outcomes.",
    icon: Presentation,
    duration: "8-12 weeks",
  },
  {
    number: 4,
    name: "Assure Impact",
    title: "Measure what matters and track ROI.",
    description:
      "We monitor agreed KPIs, skills uplift, and business metrics with dashboards and 360° feedback.",
    expectedOutput: "Impact Report with recommendations.",
    icon: BarChart3,
    duration: "Ongoing",
  },
  {
    number: 5,
    name: "Sustain & Scale",
    title: "Embed capability and extend reach.",
    description:
      "Cascading cohorts, executive mentorship, and train the trainer ensure lasting adoption and scale.",
    expectedOutput: "Capability Scaling Plan & alumni community.",
    icon: Handshake,
    duration: "Long-term",
  },
]

export default function CorporateDevelopment() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Hero Section */}
      <section className="relative" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="grid md:grid-cols-2 gap-0 items-stretch min-h-[420px]">
          <div className="order-1 flex flex-col justify-center text-center md:text-left text-white px-4 sm:px-6 lg:px-8 md:pl-12 lg:pl-16 space-y-6 py-12">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight text-balance">
                Corporate Development Program
              </h1>
              <p className="text-lg md:text-xl text-white/80 text-balance">
                Strategic development solutions for organizational growth. Transform your enterprise with tailored learning programs designed to drive sustainable success.
              </p>
            </div>
          </div>
          <div className="order-2 h-full">
            <div className="relative w-full h-full min-h-[300px]">
              <Image
                src="/Hero-Section-CorporatePage.jpeg"
                alt="Corporate Development"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-black/30 md:hidden" />
            </div>
          </div>
        </div>
      </section>

      
        {/* Overview */}
        <section className="py-16" style={{ backgroundColor: BEIGE_BACKGROUND }}>
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Customised Programmes",
                  description: "Bespoke solutions built for sustained impact.",
                  image: "/business-strategy.jpg",
                  action: "consultation"
                },
                {
                  title: "Open Programmes",
                  description: "Run a closed cohort of any open programme.",
                  image: "/professional-woman-diverse.png",
                  action: "link",
                  link: "/tracks/executive"
                },
                {
                  title: "Corporate Partnerships",
                  description: "Programmes delivered with specialist organisations.",
                  image: "/strategic-planning-session.png",
                  action: "consultation"
                }
              ].map((card, idx) => (
                <Card key={idx} className="overflow-visible hover:shadow-xl transition-shadow duration-300 h-full flex flex-col p-0 rounded-none">
                  <div className="relative w-full h-96 overflow-hidden rounded-none">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {card.action === "link" ? (
                    <Link href={card.link!} className="block group z-10 -mt-4">
                      <div style={{ backgroundColor: PRIMARY_DARK_BLUE }} className="mx-4">
                        <div className="p-6">
                          <h3 className="text-xl font-bold text-white mb-3 group-hover:underline">{card.title}</h3>
                          <p className="text-white/80 text-sm leading-relaxed mb-3">{card.description}</p>
                          <span className="text-white/90 text-sm font-medium inline-flex items-center gap-2">
                            Find Out More
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ) : (
                    <button
                      onClick={() => setIsApplyModalOpen(true)}
                      className="block group z-10 -mt-4 text-left w-full"
                    >
                      <div style={{ backgroundColor: PRIMARY_DARK_BLUE }} className="mx-4">
                        <div className="p-6">
                          <h3 className="text-xl font-bold text-white mb-3 group-hover:underline">{card.title}</h3>
                          <p className="text-white/80 text-sm leading-relaxed mb-3">{card.description}</p>
                          <span className="text-white/90 text-sm font-medium inline-flex items-center gap-2">
                            Find Out More
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </button>
                  )}
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
          <div className="px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">Your Partnership Journey</h2>
            <p className="text-white/80 text-center mb-12 max-w-3xl mx-auto">
            From initial consultation to long-term partnership, we guide you through a structured process designed to
            deliver measurable results for your organization.
          </p>

          {/* Track Container */}
          <div className="relative bg-white/5 rounded-3xl p-8 md:p-12 overflow-hidden border border-white/10">
            {/* Starting Line */}
            <div className="flex items-center gap-3 mb-8">
              <div className="flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full font-bold border border-white/30">
                <Flag size={20} />
                <span>START</span>
              </div>
              <div className="h-1 flex-grow bg-gradient-to-r from-white/50 to-white/30 rounded-full" />
            </div>

            {/* Journey Steps */}
            <div className="relative space-y-6">
              {/* Vertical Track Line */}
              <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-white/50 via-white/30 to-white/50 rounded-full hidden md:block" />

              {partnershipSteps.map((step, idx) => {
                const Icon = step.icon
                const isLast = idx === partnershipSteps.length - 1

                return (
                  <div key={step.number} className="relative">
                    {/* Checkpoint Marker on Track */}
                    <div className="absolute left-8 top-8 w-1 h-full -translate-x-1/2 hidden md:block">
                      <div className="w-6 h-6 rounded-full bg-white/30 border-4 shadow-lg" style={{ borderColor: PRIMARY_DARK_BLUE }} />
                    </div>

                    {/* Step Card */}
                    <Card className="ml-0 md:ml-20 p-6 md:p-8 hover:shadow-xl transition-all hover:scale-[1.02] bg-white/10 border-2 border-white/20 hover:border-white/40">
                      <div className="flex flex-col md:flex-row gap-6">
                        {/* Step Number Badge */}
                        <div className="flex-shrink-0">
                          <div className="relative">
                            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                              {step.number}
                            </div>
                            <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-white/20 border-2 border-white/30 flex items-center justify-center">
                              <Icon size={24} style={{ color: GREEN_ACCENT }} />
                            </div>
                          </div>
                        </div>

                        {/* Step Content */}
                        <div className="flex-grow">
                          <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                            <div>
                              <h4 className="text-sm font-semibold text-white/90 uppercase tracking-wide mb-1">{step.name}</h4>
                              <h3 className="text-2xl font-bold text-white">{step.title}</h3>
                            </div>
                          </div>
                          <p className="text-white/80 leading-relaxed text-base mb-4">{step.description}</p>
                          
                            <p className="text-sm font-semibold text-white mb-1">Output:</p>
                            <p className="text-white/90 text-sm leading-relaxed">{step.expectedOutput}</p>
                          
                        </div>
                      </div>
                    </Card>

                    {/* Progress Arrow */}
                    {!isLast && (
                      <div className="flex justify-center md:justify-start md:ml-8 my-4">
                        <div className="flex items-center gap-2 text-white/60">
                          <div className="h-8 w-0.5 bg-white/50" />
                          <ArrowRight className="rotate-90" size={24} />
                          <div className="h-8 w-0.5 bg-white/50" />
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Finish Line */}
            <div className="flex items-center gap-3 mt-8">
              <div className="h-1 flex-grow bg-gradient-to-r from-white/30 to-white/50 rounded-full" />
              <div className="flex items-center gap-2 bg-white/20 text-white px-6 py-3 rounded-full font-bold shadow-lg border border-white/30">
                <Trophy size={24} />
                <span className="text-lg">PARTNERSHIP SUCCESS</span>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-4 right-4 w-32 h-32 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute bottom-4 left-4 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
          </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20" style={{ backgroundColor: BEIGE_BACKGROUND }}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-2xl font-bold mb-4 text-foreground">Scale Your Organization</h3>
            <p className="text-lg mb-6 text-foreground">
              Let's create a customized development program for your organization's unique needs.
            </p>
            <Button 
              size="lg" 
              onClick={() => setIsApplyModalOpen(true)}
              style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }}
              className="hover:opacity-90"
            >
              Schedule Consultation <ArrowRight size={20} />
            </Button>
          </div>
        </section>
      

      <ConsultationModal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} />
    </div>
  )
}
