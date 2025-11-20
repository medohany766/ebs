"use client"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import Navbar from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin } from "lucide-react"
import { apiClient } from "@/lib/api"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return

    setIsSubmitting(true)
    setError(null)

    try {
      await apiClient.createContactRequest({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
      })

      setSubmitted(true)
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      })

      setTimeout(() => setSubmitted(false), 4000)
    } catch (err: any) {
      console.error("Failed to submit contact request:", err)
      setError(err?.message || "Failed to send your message. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Call us",
      items: [
        {
          label: "United Kingdom (Head Office)",
          content: "(+44) 7822027279",
        },
        {
          label: "Egypt (MENA & regional enquiries)",
          content: "(+20) 1207777289",
        },
      ],
    },
    {
      icon: Mail,
      title: "Email us",
      items: [
        {
          label: "General enquiries",
          content: "info@esbe-edu.uk",
          description: "For any question that does not clearly fit one of the categories below, general enquiries is the best starting point. Messages will be routed internally to the relevant team.",
        },
      ],
    },
    {
      icon: MapPin,
      title: "Visit us",
      items: [
        {
          label: "Everest School of Business & Economics (ESBE)",
          content: "7 Bell Yard",
          additional: ["WC2A 2JR", "London", "United Kingdom"],
          description: "(Visits are by prior appointment only.)",
        },
      ],
    },
  ]

  const contactCategories = [
    {
      title: "Programme enquiries and admissions",
      description: "For questions about programme content, eligibility, fees, application timelines, or to explore which programme best matches specific goals:",
      team: "Admissions team",
      email: "admissions@esbe-edu.uk",
    },
    {
      title: "Current participants & programme logistics",
      description: "For accepted or enrolled participants who need support with schedules, timetables, learning materials, attendance, assessments or certificates:",
      team: "Programmes & learner support",
      email: "programmes@esbe-edu.uk",
    },
    {
      title: "Partnerships, corporate training & institutions",
      description: "For banks, financial institutions, corporates, universities, development organisations, NGOs and government entities interested in:",
      bulletPoints: [
        "Custom executive programmes",
        "Long-term learning partnerships",
        "Joint initiatives or co-branded programmes",
        "In-house training for leadership and teams",
      ],
      team: "Partnerships & strategic relations",
      email: "partnerships@esbe-edu.uk",
    },
    {
      title: "Media, press & speaking engagements",
      description: "For journalists, editors, event organisers and media outlets wishing to:",
      bulletPoints: [
        "Request interviews",
        "Invite ESBE leadership or faculty to speak",
        "Obtain quotes or commentary on economics, sustainability, risk management, or executive education",
        "Request logos, images or institutional information",
      ],
      team: "Media & press relations",
      email: "press@esbe-edu.uk",
    },
    {
      title: "Careers & recruitment",
      description: "For professionals interested in joining ESBE's academic or professional teams, or for recruitment-related questions:",
      team: "Careers & recruitment",
      email: "careers@esbe-edu.uk",
    },
    {
      title: "Technical support (forms & website access)",
      description: "For issues submitting an online form, broken links, access problems or other technical difficulties related to the ESBE website:",
      team: "Technical & website support",
      email: "support@esbe-edu.uk",
    },
    {
      title: "Data protection & privacy (GDPR)",
      description: "For any matter related to:",
      bulletPoints: [
        "Access to personal data",
        "Correction, deletion or restriction of data",
        "Questions about the Privacy Policy or Cookie Policy",
        "Concerns about how personal data is handled",
      ],
      team: "Data Protection Officer (DPO)",
      email: "dpo@esbe-edu.uk",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-balance">We're here to help</h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-white/90 mb-6">Got questions or feedback?</h2>
            <p className="text-lg text-white/80 leading-relaxed mb-4">
              Everest School of Business & Economics (ESBE) is available to assist with any enquiries or concerns and aims to provide prompt, helpful support so that the learning and partnership experience is seamless and enjoyable.
            </p>
            <p className="text-lg text-white/80 leading-relaxed">
              Whether the interest is in our executive programmes, partnerships, media opportunities or joining the team, this page provides all the ways to get in touch.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6">
            {contactInfo.map((info, idx) => {
              const Icon = info.icon
              return (
                <Card key={idx} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white">
                      <Icon className="w-6 h-6" style={{ color: GREEN_ACCENT }} />
                    </div>
                    <h3 className="font-semibold text-foreground text-lg">{info.title}</h3>
                  </div>
                  <div className="space-y-4">
                    {info.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="space-y-2">
                        <p className="text-sm font-medium text-foreground">{item.label}</p>
                        <p className="text-sm text-foreground">{item.content}</p>
                        {"additional" in item && item.additional && (
                          <div className="space-y-1">
                            {item.additional.map((line: string, lineIdx: number) => (
                              <p key={lineIdx} className="text-sm text-foreground">{line}</p>
                            ))}
                          </div>
                        )}
                        {"description" in item && item.description && (
                          <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Contact Categories */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-4 text-center">To help direct enquiries to the right team and speed up response times, the following dedicated email addresses can be used</h2>
            <div className="grid md:grid-cols-3 gap-2">
              {contactCategories.map((category, idx) => (
                <Card key={idx} className="p-6 bg-white/5 border-white/20 hover:bg-white/10 transition-colors">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 shrink-0">
                      <Mail className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white text-lg mb-2">{category.title}</h3>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <p className="text-sm text-white/80 leading-relaxed">{category.description}</p>
                    {category.bulletPoints && (
                      <ul className="list-disc list-inside space-y-1 text-sm text-white/80 ml-2">
                        {category.bulletPoints.map((point, pointIdx) => (
                          <li key={pointIdx}>{point}</li>
                        ))}
                      </ul>
                    )}
                    <div className="pt-2 border-t border-white/10">
                      <p className="text-sm font-medium text-white mb-1">{category.team}</p>
                      <a href={`mailto:${category.email}`} className="text-sm text-white/90 hover:text-white underline">
                        {category.email}
                      </a>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <div>
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-white mb-4">Send Us a Message</h2>
                <p className="text-white/80">
                Prefer to write to us directly on the website?
Please complete the form below with as much detail as possible so that the enquiry reaches the right team and can be answered efficiently.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                    {error}
                  </div>
                )}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-white">Full Name *</Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="bg-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="bg-white"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-white">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+44 7822 027279"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="bg-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-white">Subject *</Label>
                    <Select
                      value={formData.subject}
                      onValueChange={(value) => setFormData({ ...formData, subject: value })}
                    >
                      <SelectTrigger id="subject" className="bg-white">
                        <SelectValue placeholder="Select a subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="programme-enquiries">Programme enquiries and admissions</SelectItem>
                        <SelectItem value="current-participants">Current participants & programme logistics</SelectItem>
                        <SelectItem value="partnerships">Partnerships, corporate training & institutions</SelectItem>
                        <SelectItem value="media">Media, press & speaking engagements</SelectItem>
                        <SelectItem value="careers">Careers & recruitment</SelectItem>
                        <SelectItem value="technical">Technical support (forms & website access)</SelectItem>
                        <SelectItem value="data-protection">Data protection & privacy (GDPR)</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-white">Message *</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us how we can help you..."
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="bg-white"
                  />
                </div>

                <p className="text-xs text-white/70 leading-relaxed">
                  By submitting this form, the sender confirms that the information provided is accurate and agrees that ESBE may use it to respond to the enquiry in line with the{" "}
                  <Link href="/privacy" className="underline hover:text-white transition-colors">
                    ESBE Website Privacy Policy
                  </Link>
                  .
                </p>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full" 
                  disabled={isSubmitting}
                  style={{ backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE }}
                >
                  {submitted ? "Message Sent!" : isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Response Times Section */}
      <section className="py-20" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Response times & how we handle enquiries
            </h2>
          </div>
          <Card className="p-8">
            <div className="space-y-4 text-foreground leading-relaxed text-center">
              <p>
                ESBE aims to respond to enquiries as promptly as possible.
              </p>
              <p>
                Response times may vary depending on the nature and complexity of the request, but all messages received through the contact channels listed on this page are reviewed and directed to the appropriate team.
              </p>
              <p className="text-1xl text-center font-bold">
                For time-sensitive matters (such as urgent programme or event issues), using phone in addition to email is recommended.
              </p>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
