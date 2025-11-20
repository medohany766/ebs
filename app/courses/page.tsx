"use client"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

import { Suspense, useMemo, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Image from "next/image"
import Navbar from "@/components/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, BookOpen, Briefcase, User, DollarSign } from "lucide-react"
import type { Track, Seniority } from "@/lib/courses"
import Link from "next/link"
import { apiClient } from "@/lib/api"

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

function CoursesContent() {
  const searchParams = useSearchParams()

  const [courses, setCourses] = useState<Course[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const tracksParam = searchParams.get("tracks")
  const levelsParam = searchParams.get("levels")

  const selectedTracks = tracksParam ? (tracksParam.split(",") as Track[]) : []
  const selectedLevels = levelsParam ? (levelsParam.split(",") as Seniority[]) : []

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const data = await apiClient.getCourses()
        setCourses(data)
      } catch (err: any) {
        console.error("Failed to load courses", err)
        setError(err?.message || "Failed to load courses")
      } finally {
        setIsLoading(false)
      }
    }

    fetchCourses()
  }, [])

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const trackMatch = selectedTracks.length === 0 || selectedTracks.includes(course.track as Track)
      const levelMatch = selectedLevels.length === 0 || selectedLevels.includes(course.seniority as Seniority)
      return trackMatch && levelMatch
    })
  }, [courses, selectedTracks, selectedLevels])

  const trackLabels: Record<Track, string> = {
    executive: "Senior Executive",
    credentials: "Micro Credentials",
    corporate: "Corporate Development",
  }

  const levelLabels: Record<Seniority, string> = {
    entry: "Entry Level",
    intermediate: "Intermediate",
    senior: "Senior",
    executive: "Executive",
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white mb-6">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Browse Courses</h1>
            <div className="flex flex-wrap gap-2 items-center justify-center">
              <p className="text-white/80">
                {isLoading
                  ? "Loading courses..."
                  : `Showing ${filteredCourses.length} course${filteredCourses.length !== 1 ? "s" : ""}`}
              </p>
              {selectedTracks.map((track) => (
                <Badge key={track} variant="secondary" className="bg-white/20 text-white border-white/30">
                  Track: {trackLabels[track]}
                </Badge>
              ))}
              {selectedLevels.map((level) => (
                <Badge key={level} variant="secondary" className="bg-white/20 text-white border-white/30">
                  Level: {levelLabels[level]}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Error State */}
          {error && !isLoading && (
            <Card className="p-6 text-center bg-white">
              <p className="text-destructive">{error}</p>
            </Card>
          )}

          {/* Courses Grid */}
          {!error && filteredCourses.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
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
          ) : (
            !isLoading && !error && (
              <Card className="p-12 text-center bg-white">
                <p className="text-foreground text-lg mb-4">
                  No courses found matching your criteria. Try adjusting your filters.
                </p>
                <Link href="/courses">
                  <Button variant="outline" className="mt-4" style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND, borderColor: PRIMARY_DARK_BLUE }}>
                    View All Courses
                  </Button>
                </Link>
              </Card>
            )
          )}
        </div>
      </section>
    </div>
  )
}

export default function CoursesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background">
          <Navbar />
          <div className="max-w-7xl mx-auto px-4 py-12">Loading courses...</div>
        </div>
      }
    >
      <CoursesContent />
    </Suspense>
  )
}
