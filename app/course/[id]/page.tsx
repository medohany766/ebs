"use client"

import { useState, useEffect, use } from "react"
import Image from "next/image"
import Navbar from "@/components/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowLeft, Clock, CheckCircle, Download, Video, PenTool as Tool, FileText, DollarSign, ChevronDown } from "lucide-react"
import { apiClient } from "@/lib/api"
import ApplyModal from "@/components/apply-modal"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"

interface Course {
  id: number
  title: string
  description: string
  full_description?: string
  instructor: string
  track: string
  seniority: string
  segment: string
  duration: string
  price: number
  image?: string
  brochure?: string
  prerequisites?: string[]
  learning_outcomes?: string[]
  modules?: Array<{
    number: number
    title: string
    duration: string
    topics: Array<{ name: string; description: string }>
  }>
  resources?: Array<{
    type: string
    name: string
    description: string
  }>
}

export default function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const [course, setCourse] = useState<Course | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false)
  const [expandedModule, setExpandedModule] = useState<number | null>(null)

  useEffect(() => {
    const fetchCourse = async () => {
      if (!resolvedParams?.id) {
        setError("Course ID is missing")
        setIsLoading(false)
        return
      }

      try {
        setIsLoading(true)
        setError(null)
        const courseId = resolvedParams.id?.toString().trim()
        if (!courseId || courseId === 'undefined' || courseId === 'null') {
          throw new Error("Invalid course ID")
        }
        console.log("Fetching course with ID:", courseId)
        const data = await apiClient.getCourse(courseId)
        console.log("Course data received:", data)
        if (!data || !data.id) {
          throw new Error("Invalid course data received")
        }
        setCourse(data)
      } catch (err: any) {
        console.error("Error fetching course:", err)
        const errorMessage = err?.message || err?.error || `Failed to load course (ID: ${resolvedParams.id})`
        setError(errorMessage)
      } finally {
        setIsLoading(false)
      }
    }

    fetchCourse()
  }, [resolvedParams?.id])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-muted-foreground">Loading course...</div>
        </div>
      </div>
    )
  }

  if (error || !course) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-foreground mb-4">Course Not Found</h1>
          <p className="text-muted-foreground mb-2">{error || "The course you're looking for doesn't exist."}</p>
          {resolvedParams?.id && (
            <p className="text-sm text-muted-foreground mb-4">Course ID: {resolvedParams.id}</p>
          )}
          <div className="flex gap-4 justify-center">
            <Link href="/courses">
              <Button>Back to Courses</Button>
            </Link>
            <Link href="/tracks/credentials">
              <Button variant="outline">Back to Credentials</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const getResourceIcon = (type: string) => {
    switch (type) {
      case "pdf":
        return <FileText size={20} />
      case "video":
        return <Video size={20} />
      case "tool":
        return <Tool size={20} />
      case "template":
        return <Download size={20} />
      default:
        return <FileText size={20} />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Course Header Section */}
      <section className="relative" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="grid md:grid-cols-2 gap-0 items-stretch min-h-[400px] md:min-h-[500px]">
          {/* Left Side - Content */}
          <div className="order-1 flex flex-col justify-center text-center md:text-left text-white px-4 sm:px-6 lg:px-8 md:pl-12 lg:pl-16 py-12">
            {/* Back Link */}
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 justify-center md:justify-start"
            >
              <ArrowLeft size={20} />
              Back to Courses
            </Link>

            {/* Course Header */}
            <div>
              <div className="flex flex-wrap gap-2 mb-4 justify-center md:justify-start">
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  {course.track.charAt(0).toUpperCase() + course.track.slice(1).replace("-", " ")} Track
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  {course.seniority.charAt(0).toUpperCase() + course.seniority.slice(1)} Level
                </Badge>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">{course.title}</h1>
              <p className="text-lg md:text-xl text-white/80 mb-6 text-balance">{course.full_description || course.description}</p>

              {/* Quick Info */}
              <div className="flex flex-wrap gap-6 text-sm justify-center md:justify-start mb-6">
                <div className="flex items-center gap-2">
                  <Clock size={20} style={{ color: GREEN_ACCENT }} />
                  <span className="text-white">{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign size={20} style={{ color: GREEN_ACCENT }} />
                  <span className="text-white font-semibold">${course.price.toLocaleString()}</span>
                </div>
              </div>
              
              {/* Apply Now and Download Brochure Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button 
                  size="lg" 
                  onClick={() => setIsApplyModalOpen(true)} 
                  className="w-full sm:w-auto shadow-lg hover:shadow-xl transition-shadow"
                  style={{ backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE }}
                >
                  Apply Now
                </Button>
                {course.brochure && (
                  <Button 
                    size="lg" 
                    onClick={() => window.open(course.brochure, '_blank')}
                    className="w-full sm:w-auto shadow-lg hover:shadow-xl transition-shadow"
                    style={{ backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE }}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Brochure
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Right Side - Course Image */}
          <div className="order-2 h-full">
            <div className="relative w-full h-full min-h-[300px] md:min-h-[500px]">
              <Image
                src={course.image ?? "/course-placeholder.svg"}
                alt={course.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div  style={{ backgroundColor: BEIGE_BACKGROUND }}>
        {/* Prerequisites */}
        {course.prerequisites && course.prerequisites.length > 0 && (
          <section className="py-2" >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <Card className="p-8 bg-white shadow-lg" style={{ backgroundColor: "#ffffff" }}>
                <h2 className="text-2xl font-bold text-foreground mb-6">Prerequisites</h2>
                <ul className="space-y-3">
                  {course.prerequisites.map((prerequisite, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle size={20} className="flex-shrink-0 mt-0.5" style={{ color: GREEN_ACCENT }} />
                      <span className="text-foreground">{prerequisite}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </section>
        )}
        {/* What You'll Learn */}
        {course.learning_outcomes && course.learning_outcomes.length > 0 && (
          <section className="py-2">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <Card className="p-8 shadow-lg" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
                <h2 className="text-2xl font-bold text-white mb-6">What You'll Learn</h2>
                <ul className="space-y-3">
                  {course.learning_outcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle size={20} className="flex-shrink-0 mt-0.5" style={{ color: GREEN_ACCENT }} />
                      <span className="text-white">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </section>
        )}


        {/* Curriculum */}
        {course.modules && course.modules.length > 0 && (
          <section className="py-2" style={{ backgroundColor: BEIGE_BACKGROUND }}>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <Card className="p-8 shadow-lg" style={{ backgroundColor: "#ffffff" }}>
                <h2 className="text-2xl font-bold text-foreground mb-6">Course Curriculum</h2>
                <div className="space-y-4">
                  {course.modules.map((module) => (
                  <div key={module.number} className="border border-border rounded-lg overflow-hidden bg-white">
                    <button
                      onClick={() => setExpandedModule(expandedModule === module.number ? null : module.number)}
                      className="w-full p-4 bg-white hover:bg-gray-50 transition flex items-center justify-between"
                    >
                      <div className="text-left">
                        <h3 className="font-bold text-foreground">
                          Module {module.number}: {module.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">{module.duration}</p>
                      </div>
                      <div
                        className={`transform transition-transform ${expandedModule === module.number ? "rotate-180" : ""}`}
                      >
                        <ChevronDown size={20} style={{ color: GREEN_ACCENT }} />
                      </div>
                    </button>

                    {expandedModule === module.number && (
                      <div className="p-6 border-t border-border bg-white">
                        <div className="space-y-4">
                          {module.topics.map((topic, idx) => (
                            <div key={idx} className="pb-4 border-b border-border last:border-b-0 last:pb-0">
                              <h4 className="font-semibold text-foreground mb-2">{topic.name}</h4>
                              <p className="text-sm text-muted-foreground">{topic.description}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  ))}
                </div>
              </Card>
            </div>
          </section>
        )}

        {/* Instructor */}
        <section className="py-2">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="p-8 shadow-lg" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
              <h2 className="text-2xl font-bold text-white mb-4">Instructor</h2>
              <div className="flex gap-6">
                <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-white">
                    {course.instructor
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{course.instructor}</h3>
                  <p className="text-white/80">Expert instructor in {course.track} track</p>
                </div>
              </div>
            </Card>
          </div>
        </section>
      </div>
        {/* Action Card */}
        <section className="py-2" style={{ backgroundColor: BEIGE_BACKGROUND }}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="p-6 shadow-lg" style={{ backgroundColor: "#ffffff" }}>
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex-1 text-center md:text-left">
                  <p className="text-sm text-foreground mb-1">Ready to transform your career?</p>
                  <p className="text-lg font-semibold text-foreground">
                    Apply now and we'll contact you with enrollment details
                  </p>
                </div>
                <Button 
                  size="lg" 
                  onClick={() => setIsApplyModalOpen(true)} 
                  className="w-full md:w-auto"
                  style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }}
                >
                  Apply Now
                </Button>
              </div>
            </Card>
          </div>
        </section>
      

      {/* Apply Modal */}
      <ApplyModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        courseName={course.title}
        courseId={course.id.toString()}
      />
    </div>
  )
}
