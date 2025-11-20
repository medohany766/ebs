"use client"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

import { useState, useEffect, use } from "react"
import Image from "next/image"
import Navbar from "@/components/navbar"
import { Clock, DollarSign, User, ArrowLeft, BookOpen, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { segments } from "@/lib/courses"
import type { Segment } from "@/lib/courses"
import { apiClient } from "@/lib/api"
import { notFound } from "next/navigation"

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
  image?: string
  topics?: string[]
}

export default function SegmentPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const { id } = resolvedParams
  const segmentId = id as Segment

  const [courses, setCourses] = useState<Course[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [allCourses, setAllCourses] = useState<Course[]>([])

  // Validate segment exists
  if (!segments[segmentId]) {
    notFound()
  }

  const segment = segments[segmentId]

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setIsLoading(true)
        // Fetch all courses to get counts for other segments
        const allCoursesData = await apiClient.getCourses()
        setAllCourses(allCoursesData)
        
        // Fetch courses for this segment
        const segmentCoursesData = await apiClient.getCourses({ segment: segmentId })
        setCourses(segmentCoursesData)
      } catch (error) {
        console.error("Error fetching courses:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchCourses()
  }, [segmentId])

  // Group courses by track
  const coursesByTrack = {
    executive: courses.filter((c) => c.track === "executive"),
    credentials: courses.filter((c) => c.track === "credentials"),
    corporate: courses.filter((c) => c.track === "corporate"),
  }

  const trackNames = {
    executive: "Senior Executive",
    credentials: "Micro Credentials",
    corporate: "Corporate Development",
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6"
          >
            <ArrowLeft size={20} />
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">{segment.name}</h1>
          <p className="text-xl text-white/80 max-w-3xl mb-6">{segment.description}</p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <BookOpen size={20} style={{ color: GREEN_ACCENT }} />
              <span className="font-medium text-white">
                {isLoading ? "Loading..." : `${courses.length} Courses Available`}
              </span>
            </div>
          </div>
        </div>
      </section>

      <main>
        {isLoading ? (
          <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Card className="p-12 text-center bg-white">
                <p className="text-foreground text-lg">Loading courses...</p>
              </Card>
            </div>
          </section>
        ) : (
          <>
            {/* Courses by Track */}
            {Object.entries(coursesByTrack).map(([track, trackCourses], trackIndex) => {
              if (trackCourses.length === 0) return null

          const sectionBgColor = trackIndex % 2 === 0 ? BEIGE_BACKGROUND : PRIMARY_DARK_BLUE

          return (
            <section key={track} className="py-12" style={{ backgroundColor: sectionBgColor }}>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className={`text-3xl font-bold ${sectionBgColor === PRIMARY_DARK_BLUE ? "text-white" : "text-foreground"}`}>
                    {trackNames[track as keyof typeof trackNames]} Track
                  </h2>
                  <Link href={`/tracks/${track}`}>
                    <Button 
                      variant="outline" 
                      style={{ 
                        backgroundColor: sectionBgColor === PRIMARY_DARK_BLUE ? BEIGE_BACKGROUND : PRIMARY_DARK_BLUE,
                        color: sectionBgColor === PRIMARY_DARK_BLUE ? PRIMARY_DARK_BLUE : BEIGE_BACKGROUND,
                        borderColor: sectionBgColor === PRIMARY_DARK_BLUE ? BEIGE_BACKGROUND : PRIMARY_DARK_BLUE
                      }}
                    >
                      View All {trackNames[track as keyof typeof trackNames]} Courses
                    </Button>
                  </Link>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {trackCourses.map((course) => (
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
                            {course.topics.slice(0, 3).map((topic, idx) => (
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
              </div>
            </section>
          )
        })}

        {!isLoading && courses.length === 0 && (
          <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Card className="p-12 text-center bg-white">
                <p className="text-foreground text-lg">No courses available in this segment yet.</p>
              </Card>
            </div>
          </section>
        )}
          </>
        )}

        {/* Other Segments */}
        <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-6">Explore Other Segments</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {Object.entries(segments)
                .filter(([key]) => key !== segmentId)
                .map(([key, seg]) => {
                  const count = allCourses.filter((c) => c.segment === key).length
                  return (
                    <Link key={key} href={`/segments/${key}`}>
                      <Card className="p-6 bg-white hover:shadow-xl transition-shadow cursor-pointer">
                        <h3 className="font-bold text-foreground mb-2">{seg.name}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{seg.description}</p>
                        <p className="text-xs font-medium" style={{ color: GREEN_ACCENT }}>{count} courses available</p>
                      </Card>
                    </Link>
                  )
                })}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
