"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Clock, DollarSign, User, Briefcase, Zap, Settings, Globe } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Navbar from "@/components/navbar"
import ApplyModal from "@/components/apply-modal"
import { apiClient } from "@/lib/api"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

interface Course {
  id: number
  title: string
  description: string
  instructor: string
  track: string
  seniority: string
  segment: string
  duration: string
  price: number
  topics?: string[]
  image?: string
}

function filterCourses(courses: Course[], track: string) {
  return courses.filter((course) => course.track === track)
}

export default function CredentialsTrack() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false)
  const [courses, setCourses] = useState<Course[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await apiClient.getCourses()
        setCourses(data)
      } catch (error) {
        console.error("Error fetching courses:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchCourses()
  }, [])

  const credentialsCourses = filterCourses(courses, "credentials")

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="relative" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="grid md:grid-cols-2 gap-0 items-stretch min-h-[420px]">
          <div className="order-1 flex flex-col justify-center text-center md:text-left text-white px-4 sm:px-6 lg:px-8 md:pl-12 lg:pl-16 space-y-6 py-12">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight text-balance">
              Open to big thinking that knows no bounds.
              </h1>
              <p className="text-lg md:text-xl text-white/80 text-balance">
              Invest in broadening your horizons and discover where an open mind can take you and your organisation, with our top-ranked micro-credentials designed for impact.
              </p>
            </div>
          </div>
          <div className="order-2 h-full">
            <div className="relative w-full h-full min-h-[300px]">
              <Image
                src="/Hero-Section-CredintialsPage.jpeg"
                alt="Professional learning and certification"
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
        <section className="py-12 lg:px-20" style={{ backgroundColor: BEIGE_BACKGROUND }}>
          <div className="space-y-6">
            {/* Text Area */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Accelerate Your Learning. Expand Your Horizons.
              </h2>
              <p className="text-lg text-foreground">
              In an era demanding lifelong continuous learning isn't optional—it's your career's lifeline. UK Micro-Credentials deliver future-proof, adaptive learning designed for MENA's evolving sectors. These agile, bite-sized credentials blend academic excellence with actionable skills, empowering you to pivot swiftly, master emerging challenges, and sustain relevance in fast-moving industries.
              </p>
            </div>

            {/* Career Growth Card */}
            <Card className="p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-foreground mb-6 text-center">Each course fuels your career growth with</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    icon: Zap,
                    title: "Agile timelines",
                    description: "Weeks, not years"
                  },
                  {
                    icon: Settings,
                    title: "Adaptive formats",
                    description: "Online/remote/live—learn your way"
                  },
                  {
                    icon: Globe,
                    title: "MENA-focused agility",
                    description: "Real-world case studies for regional impact"
                  }
                ].map(({ icon: Icon, title, description }) => (
                  <div key={title} className="flex flex-col items-center text-center">
                    <Icon size={40} style={{ color: GREEN_ACCENT }} className="mb-3" />
                    <h4 className="font-bold text-foreground mb-2">{title}</h4>
                    <p className="text-sm text-muted-foreground">{description}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Skill Up and Focus Areas Cards */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 rounded-lg">
                <h3 className="text-2xl font-bold text-foreground mb-4">Skill Up, Stand Out.</h3>
                <p className="text-muted-foreground">
                Early-career and Mid-career professionals seeking rapid upskilling.
                </p>
              </Card>

              <Card className="p-6 rounded-lg">
                <h3 className="text-2xl font-bold text-foreground mb-4">Focus Areas</h3>
                <p className="text-muted-foreground">
                AI in healthcare, green finance, circular supply chains
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* All Courses */}
        <section id="courses" className="px-8 py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
          <Card className="p-6 md:p-8 lg:p-12">
            <h2 className="text-3xl font-bold mb-8 text-foreground">All Micro Credentials</h2>
            
            {isLoading ? (
              <div className="text-center py-8 text-muted-foreground">Loading courses...</div>
            ) : (
              credentialsCourses.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {credentialsCourses.map((course) => (
                    <Card key={course.id} className="overflow-hidden bg-white shadow-sm hover:shadow-xl transition-shadow flex flex-col">
                      <div className="relative w-full h-48 bg-muted">
                        <Image
                          src={course.image ?? "/course-placeholder.svg"}
                          alt={`${course.title} preview`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>

                      <div className="p-6 flex flex-col flex-1 gap-4">
                        <div>
                          <h3 className="font-bold text-foreground mb-2 text-lg">{course.title}</h3>
                          <p className="text-sm text-muted-foreground">{course.description}</p>
                        </div>

                        <div className="space-y-3 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Briefcase size={16} style={{ color: GREEN_ACCENT }} />
                            <span className="text-foreground font-semibold mr-1">Experience Level:</span>
                            <span>{course.seniority ? course.seniority.charAt(0).toUpperCase() + course.seniority.slice(1) : "All Levels"}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User size={16} style={{ color: GREEN_ACCENT }} />
                            <span className="text-foreground font-semibold mr-1">Instructor:</span>
                            <span>{course.instructor}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock size={16} style={{ color: GREEN_ACCENT }} />
                            <span className="text-foreground font-semibold mr-1">Duration:</span>
                            <span>{course.duration}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <DollarSign size={16} style={{ color: GREEN_ACCENT }} />
                            <span className="text-foreground font-semibold mr-1">Price:</span>
                            <span>${course.price.toLocaleString()}</span>
                          </div>
                        </div>

                        {course.topics && course.topics.length > 0 && (
                          <div className="flex gap-2 flex-wrap">
                            {course.topics.map((topic, idx) => (
                              <span key={idx} className="text-xs bg-secondary text-foreground px-2 py-1 rounded">
                                {topic}
                              </span>
                            ))}
                          </div>
                        )}

                        <Link href={`/course/${course.id}`} className="block mt-auto">
                          <Button className="w-full" style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }}>
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No courses available.</p>
                </div>
              )
            )}
          </Card>
        </section>

        {/* CTA Section */}
        <section className="p-12 text-center" style={{ backgroundColor: BEIGE_BACKGROUND }}>
          <h3 className="text-2xl font-bold mb-4 text-foreground">Start Building Your Credentials</h3>
          <p className="text-lg mb-6 text-muted-foreground">
            Choose your first micro credential and earn your industry-recognized certificate.
          </p>
        </section>

      <ApplyModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        courseName="Micro Credentials Program"
      />
    </div>
  )
}
