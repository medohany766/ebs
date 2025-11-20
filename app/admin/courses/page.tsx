"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { apiClient } from "@/lib/api"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import { Clock, DollarSign, Pencil, Search, Trash2, Plus } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { toast } from "sonner"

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
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTrack, setSelectedTrack] = useState<string>("all")
  const [selectedLevel, setSelectedLevel] = useState<string>("all")
  const [deletingId, setDeletingId] = useState<number | null>(null)

  const handleDelete = async (courseId: number) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this course? This action cannot be undone.")
    if (!confirmDelete) return

    try {
      setDeletingId(courseId)
      await apiClient.adminDeleteCourse(courseId)
      setCourses((prev) => prev.filter((course) => course.id !== courseId))
      toast.success("Course deleted successfully.")
    } catch (error: any) {
      console.error("Error deleting course:", error)
      toast.error(error.message || "Failed to delete course. Please try again.")
    } finally {
      setDeletingId(null)
    }
  }

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await apiClient.adminGetCourses()
        setCourses(data)
      } catch (error: any) {
        console.error("Error fetching courses:", error)
        toast.error("Failed to load courses. Please refresh the page.")
      } finally {
        setIsLoading(false)
      }
    }

    fetchCourses()
  }, [])

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = searchTerm === "" || course.title.toLowerCase().includes(searchTerm.toLowerCase()) || course.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTrack = selectedTrack === "all" || course.track === selectedTrack
    const matchesLevel = selectedLevel === "all" || course.seniority === selectedLevel
    return matchesSearch && matchesTrack && matchesLevel
  })
  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Courses</h1>
              <p className="text-white/80">Manage your course catalog</p>
            </div>
            <Link href="/admin/courses/new">
              <Button size="lg" style={{ backgroundColor: BEIGE_BACKGROUND, color: PRIMARY_DARK_BLUE }} className="hover:bg-white">
                <Plus className="h-5 w-5 mr-2" />
                Add Course
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Search & Filter Section */}
      <section className="py-8" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search courses..."
                className="pl-9 bg-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={selectedTrack} onValueChange={setSelectedTrack}>
              <SelectTrigger className="w-full sm:w-[180px] bg-white">
                <SelectValue placeholder="All Tracks" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tracks</SelectItem>
                <SelectItem value="executive">Senior Executive</SelectItem>
                <SelectItem value="credentials">Micro Credentials</SelectItem>
                <SelectItem value="corporate">Corporate Development</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedLevel} onValueChange={setSelectedLevel}>
              <SelectTrigger className="w-full sm:w-[180px] bg-white">
                <SelectValue placeholder="All Levels" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="entry">Entry Level</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="senior">Senior</SelectItem>
                <SelectItem value="executive">Executive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Loading State */}
          {isLoading && (
            <Card className="p-12 text-center bg-white">
              <p className="text-foreground text-lg">Loading courses...</p>
            </Card>
          )}

          {/* Empty State */}
          {!isLoading && filteredCourses.length === 0 && (
            <Card className="p-12 text-center bg-white">
              <p className="text-foreground text-lg">
                {courses.length === 0 ? "No courses found. Create your first course!" : "No courses match your filters."}
              </p>
            </Card>
          )}

          {/* Courses List */}
          <div className="space-y-4">
            {filteredCourses.map((course) => (
              <Card key={course.id} className="bg-white shadow-sm hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-foreground mb-1">{course.title}</h3>
                          <p className="text-sm text-muted-foreground mb-3">{course.description}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <Link href={`/admin/courses/${course.id}/edit`}>
                            <Button variant="ghost" size="icon" style={{ color: GREEN_ACCENT }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = BEIGE_BACKGROUND} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = ""}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(course.id)}
                            disabled={deletingId === course.id}
                            className="hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="secondary" className="text-foreground" style={{ backgroundColor: BEIGE_BACKGROUND }}>
                          {course.track === "executive"
                            ? "Senior Executive"
                            : course.track === "credentials"
                              ? "Micro Credentials"
                              : "Corporate Development"}
                        </Badge>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                          <span className="text-foreground">{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4" style={{ color: GREEN_ACCENT }} />
                          <span className="text-foreground font-semibold">${course.price.toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="mt-3 text-sm text-muted-foreground">
                        Instructor: <span className="text-foreground font-medium">{course.instructor}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
