"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { CheckCircle, Clock, Users, Award, DollarSign, User, Briefcase } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Navbar from "@/components/navbar"
import ApplyModal from "@/components/apply-modal"
import { apiClient } from "@/lib/api"
import { getSegmentsByTrack, segments } from "@/lib/courses"
import type { Seniority, Segment } from "@/lib/courses"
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

function filterCourses(courses: Course[], track: string, seniority?: Seniority, segment?: Segment) {
  return courses.filter((course) => {
    const trackMatch = course.track === track
    const seniorityMatch = !seniority || course.seniority === seniority
    const segmentMatch = !segment || course.segment === segment
    return trackMatch && seniorityMatch && segmentMatch
  })
}

// Map each segment to its corresponding image
const segmentImages: Record<Segment, string> = {
  "transformation-leadership": "/Transformation-Leadership-Segment.jpg",
  "healthcare-excellence": "/Healthcare-segment.jpg",
  "sustainability-transition": "/Sustainability-Transition-segment.jpg",
  "financial-risk": "/Financial-risk-segment.jpg",
}


export default function ExecutiveTrack() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false)
  const [courses, setCourses] = useState<Course[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const trackSegments = getSegmentsByTrack("executive")
  const [selectedSegment, setSelectedSegment] = useState<Segment>(trackSegments[0])

  // Create refs for each segment section
  const segmentRefs = useRef<Record<string, HTMLDivElement | null>>({})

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

  // Handle tab click to scroll to corresponding section
  const handleSegmentClick = (segmentId: Segment) => {
    setSelectedSegment(segmentId)
    const sectionRef = segmentRefs.current[segmentId]
    if (sectionRef) {
      sectionRef.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="relative" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="grid md:grid-cols-2 gap-0 items-stretch min-h-[420px]">
          <div className="order-1 flex flex-col justify-center text-center md:text-left text-white px-4 sm:px-6 lg:px-8 md:pl-12 lg:pl-16 space-y-6 py-12">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-white/70">Elevating Leadership Excellence for MENA’s Sustainable Transformation.</p>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight text-balance">
              Open to leadership that transforms economies.
              </h1>
              <p className="text-lg md:text-xl text-white/80 text-balance">
              Invest in developing visionary leadership and strategic capacity with Everest School of Business & Economics UK Senior executive education programmes designed to drive sustainable growth, governance excellence, and organisational resilience across every sector.
              </p>
            </div>
          </div>
          <div className="order-2 h-full">
            <div className="relative w-full h-full min-h-[300px]">
              <Image
                src="/strategic-planning-session.png"
                alt="Executives collaborating during strategy workshop"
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
        <section className="py-12 px-0 rounded-3xl text-center" style={{ backgroundColor: BEIGE_BACKGROUND }}>
          <h2 className="text-3xl font-bold text-foreground mb-6">These programmes are designed and tailored for</h2>
          <div className="grid sm:grid-cols-1 lg:grid-cols-4 gap-0 text-center">
            {[
              { label: "C-suite executives", icon: Users },
              { label: "Decision-makers", icon: CheckCircle },
              { label: "Policymakers", icon: Award },
              { label: "Board members", icon: User },
            ].map(({ label, icon: Icon }) => (
              <div key={label} className="flex flex-col items-center gap-4">
                <Icon size={48} style={{ color: GREEN_ACCENT }} />
                <p className="text-lg font-semibold text-foreground">{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Program Segments */}
        <section id="segments" className="px-8 py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
          <Card className="p-6 md:p-8 lg:p-12">
            <Tabs value={selectedSegment} onValueChange={(value) => handleSegmentClick(value as Segment)} className="w-full">
              <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-8" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
                {trackSegments.map((segmentId) => {
                  const segment = segments[segmentId]
                  return (
                    <TabsTrigger
                      key={segmentId}
                      value={segmentId}
                      className="text-sm data-[state=active]:bg-white text-white"
                      style={{
                        ...(selectedSegment === segmentId && { color: PRIMARY_DARK_BLUE })
                      }}
                    >
                      {segment.name}
                    </TabsTrigger>
                  )
                })}
              </TabsList>
            </Tabs>

            {/* All Segment Sections */}
            {trackSegments.map((segmentId, index) => {
              const segment = segments[segmentId]
              const segmentCourses = filterCourses(courses, "executive", undefined, segmentId)

              return (
                <div
                  key={segmentId}
                  id={`segment-${segmentId}`}
                  ref={(el) => {
                    segmentRefs.current[segmentId] = el
                  }}
                  className={`scroll-mt-24 ${index > 0 ? "mt-12 pt-12 border-t border-border" : ""}`}
                >
                  {/* Segment Header: Text on Left, Image on Right */}
                  <div className="grid md:grid-cols-2 gap-8 items-center mb-12 p-8 rounded-lg" style={{ backgroundColor: BEIGE_BACKGROUND }}>
                    {/* Left Side - Text */}
                    <div className="order-1 md:order-1">
                      <h3 className="text-3xl font-bold mb-4 text-foreground">{segment.name}</h3>
                      <h3 className="text-2xl font-bold mb-4 text-foreground">{segment.subtitle}</h3>
                      <p className="text-lg leading-relaxed text-muted-foreground">{segment.description}</p>
                    </div>

                    {/* Right Side - Image */}
                    <div className="order-2 md:order-2 h-full">
                      <div className="relative w-full h-64 md:h-80 bg-muted rounded-lg overflow-hidden">
                        <Image
                          src={segmentImages[segmentId]}
                          alt={`${segment.name} - ${segment.subtitle}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Segment Courses */}
                  {isLoading ? (
                    <div className="text-center py-8 text-muted-foreground">Loading courses...</div>
                  ) : (
                    <div>
                      <h4 className="text-2xl font-bold mb-6 text-foreground">Courses</h4>
                      {segmentCourses.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {segmentCourses.map((course) => (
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
                          <p className="text-muted-foreground">No courses available in this segment.</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </Card>
        </section>

        {/* CTA Section */}
        <section className="p-12 text-center" style={{ backgroundColor: BEIGE_BACKGROUND }}>
          <h3 className="text-2xl font-bold mb-4 text-foreground">Ready to Lead at the Highest Level?</h3>
          <p className="text-lg mb-6 text-muted-foreground">
            Join our next cohort and transform your leadership journey.
          </p>
        </section>


      {/* Apply Modal */}
      <ApplyModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        courseName="Senior Executive Program"
      />
    </div>
  )
}
