"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { apiClient } from "@/lib/api"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND, GREEN_ACCENT } from "@/lib/colors"
import { ArrowLeft, Plus, Trash2 } from "lucide-react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { toast } from "sonner"

export default function EditCoursePage() {
  const params = useParams()
  const router = useRouter()
  const courseId = params.id as string

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    fullDescription: "",
    instructor: "",
    track: "",
    seniority: "",
    segment: "",
    duration: "",
    price: "",
  })
  const [instructors, setInstructors] = useState<Array<{ id: number; name: string }>>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [currentImageUrl, setCurrentImageUrl] = useState<string | null>(null)
  const [brochureFile, setBrochureFile] = useState<File | null>(null)
  const [currentBrochureUrl, setCurrentBrochureUrl] = useState<string | null>(null)
  const [industryFocuses, setIndustryFocuses] = useState<Array<{ id: number; key: string; name: string }>>([])
  const [selectedIndustryFocusIds, setSelectedIndustryFocusIds] = useState<number[]>([])
  const [isLoadingIndustryFocuses, setIsLoadingIndustryFocuses] = useState(true)
  const [prerequisites, setPrerequisites] = useState<string[]>([""])
  const [learningOutcomes, setLearningOutcomes] = useState<string[]>([""])

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true)
        // Fetch course, instructors, and industry focuses in parallel
        const [course, instructorsData, industryFocusesData] = await Promise.all([
          apiClient.adminGetCourse(parseInt(courseId)),
          apiClient.adminGetInstructors(),
          apiClient.adminGetIndustryFocuses(),
        ])

        setInstructors(instructorsData)
        setIndustryFocuses(industryFocusesData)
        setIsLoadingIndustryFocuses(false)
        
        if (course) {
          setFormData({
            title: course.title || "",
            description: course.description || "",
            fullDescription: course.full_description || "",
            instructor: course.instructor || "",
            track: course.track || "",
            seniority: course.seniority || "",
            segment: course.segment || "",
            duration: course.duration || "",
            price: course.price?.toString() || "0",
          })
          setCurrentImageUrl(course.image || null)
          setCurrentBrochureUrl(course.brochure || null)
          
          // Pre-select current industry focuses
          if (course.industry_focuses && Array.isArray(course.industry_focuses)) {
            setSelectedIndustryFocusIds(course.industry_focuses.map((if_: any) => if_.id))
          }

          // Load prerequisites and learning outcomes
          if (course.prerequisites && Array.isArray(course.prerequisites) && course.prerequisites.length > 0) {
            setPrerequisites(course.prerequisites)
          } else {
            setPrerequisites([""])
          }

          if (course.learning_outcomes && Array.isArray(course.learning_outcomes) && course.learning_outcomes.length > 0) {
            setLearningOutcomes(course.learning_outcomes)
          } else {
            setLearningOutcomes([""])
          }
        }
      } catch (error: any) {
        console.error("Error fetching course:", error)
        toast.error("Failed to load course. Please try again.")
        router.push("/admin/courses")
      } finally {
        setIsLoading(false)
      }
    }

    if (courseId) {
      fetchData()
    }
  }, [courseId, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const payload = new FormData()
      payload.append("course[title]", formData.title)
      payload.append("course[description]", formData.description)
      payload.append("course[full_description]", formData.fullDescription)
      payload.append("course[instructor_name]", formData.instructor)
      payload.append("course[track]", formData.track)
      payload.append("course[seniority]", formData.seniority)
      payload.append("course[segment]", formData.segment)
      payload.append("course[duration]", formData.duration)
      payload.append("course[price]", (parseFloat(formData.price) || 0).toString())

      if (imageFile) {
        payload.append("course[image]", imageFile)
      }

      if (brochureFile) {
        payload.append("course[brochure]", brochureFile)
      }

      if (selectedIndustryFocusIds.length > 0) {
        payload.append("course[industry_focus_ids]", JSON.stringify(selectedIndustryFocusIds))
      } else {
        // If no industry focuses selected, send empty array to clear associations
        payload.append("course[industry_focus_ids]", JSON.stringify([]))
      }

      // Filter out empty prerequisites and learning outcomes, then send as JSON array
      const filteredPrerequisites = prerequisites.filter((p) => p.trim())
      const filteredLearningOutcomes = learningOutcomes.filter((lo) => lo.trim())

      if (filteredPrerequisites.length > 0) {
        payload.append("course[prerequisites]", JSON.stringify(filteredPrerequisites))
      } else {
        // Send empty array to clear prerequisites
        payload.append("course[prerequisites]", JSON.stringify([]))
      }

      if (filteredLearningOutcomes.length > 0) {
        payload.append("course[learning_outcomes]", JSON.stringify(filteredLearningOutcomes))
      } else {
        // Send empty array to clear learning outcomes
        payload.append("course[learning_outcomes]", JSON.stringify([]))
      }

      await apiClient.adminUpdateCourse(parseInt(courseId), payload)
      toast.success("Course updated successfully!")
      router.push("/admin/courses")
    } catch (error: any) {
      console.error("Error updating course:", error)
      toast.error(error.message || "Failed to update course. Please try again.")
      } finally {
        setIsSubmitting(false)
      }
    }

  const addPrerequisite = () => setPrerequisites([...prerequisites, ""])
  const removePrerequisite = (index: number) => setPrerequisites(prerequisites.filter((_, i) => i !== index))
  const updatePrerequisite = (index: number, value: string) => {
    const updated = [...prerequisites]
    updated[index] = value
    setPrerequisites(updated)
  }

  const addLearningOutcome = () => setLearningOutcomes([...learningOutcomes, ""])
  const removeLearningOutcome = (index: number) => setLearningOutcomes(learningOutcomes.filter((_, i) => i !== index))
  const updateLearningOutcome = (index: number, value: string) => {
    const updated = [...learningOutcomes]
    updated[index] = value
    setLearningOutcomes(updated)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header Section */}
        <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4">
              <Link href="/admin/courses">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white">Edit Course</h1>
                <p className="text-white/80">Update course information</p>
              </div>
            </div>
          </div>
        </section>
        {/* Loading State */}
        <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="p-12 text-center bg-white">
              <p className="text-foreground text-lg">Loading course details...</p>
            </Card>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="py-12" style={{ backgroundColor: PRIMARY_DARK_BLUE }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/admin/courses">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white">Edit Course</h1>
              <p className="text-white/80">Update course information</p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12" style={{ backgroundColor: BEIGE_BACKGROUND }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              {/* Basic Information */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Basic Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Course Title *</Label>
                <Input
                  id="title"
                  placeholder="Strategic Leadership Foundations"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  className="bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Brief course description..."
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  className="bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fullDescription">Full Description</Label>
                <Textarea
                  id="fullDescription"
                  placeholder="Comprehensive course description..."
                  rows={4}
                  value={formData.fullDescription}
                  onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                  className="bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Course Image</Label>
                {currentImageUrl && (
                  <p className="text-xs text-muted-foreground">
                    Current image: <a href={currentImageUrl} target="_blank" rel="noreferrer" className="text-primary underline">View</a>
                  </p>
                )}
                <Input
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null
                    setImageFile(file)
                  }}
                />
                <p className="text-xs text-muted-foreground">Upload a new image to replace the current one.</p>
                {imageFile && <p className="text-xs text-foreground">Selected: {imageFile.name}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="brochure">Course Brochure (PDF or Image)</Label>
                {currentBrochureUrl && (
                  <p className="text-xs text-muted-foreground">
                    Current brochure: <a href={currentBrochureUrl} target="_blank" rel="noreferrer" className="text-primary underline">View</a>
                  </p>
                )}
                <Input
                  id="brochure"
                  type="file"
                  accept="application/pdf,image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null
                    setBrochureFile(file)
                  }}
                />
                <p className="text-xs text-muted-foreground">Upload a new brochure (PDF or image) to replace the current one.</p>
                {brochureFile && <p className="text-xs text-foreground">Selected: {brochureFile.name}</p>}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="instructor">Instructor *</Label>
                  <Select
                    value={formData.instructor}
                    onValueChange={(value) => setFormData({ ...formData, instructor: value })}
                    disabled={isLoading}
                  >
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder={isLoading ? "Loading..." : "Select instructor"} />
                    </SelectTrigger>
                    <SelectContent>
                      {instructors.map((instructor) => (
                        <SelectItem key={instructor.id} value={instructor.name}>
                          {instructor.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration">Duration *</Label>
                  <Input
                    id="duration"
                    placeholder="8 weeks"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    required
                    className="bg-white"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

              {/* Course Details */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Course Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="track">Track *</Label>
                  <Select value={formData.track} onValueChange={(value) => setFormData({ ...formData, track: value })}>
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder="Select track" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="executive">Senior Executive</SelectItem>
                      <SelectItem value="credentials">Micro Credentials</SelectItem>
                      <SelectItem value="corporate">Corporate Development</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="seniority">Experience Level *</Label>
                  <Select
                    value={formData.seniority}
                    onValueChange={(value) => setFormData({ ...formData, seniority: value })}
                  >
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="entry">Entry Level</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="senior">Senior</SelectItem>
                      <SelectItem value="executive">Executive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="segment">Segment *</Label>
                <Select
                  value={formData.segment}
                  onValueChange={(value) => setFormData({ ...formData, segment: value })}
                >
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Select segment" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="transformation-leadership">Transformation Leadership</SelectItem>
                    <SelectItem value="healthcare-excellence">Healthcare and Medical Excellence</SelectItem>
                    <SelectItem value="sustainability-transition">Sustainability Transition</SelectItem>
                    <SelectItem value="financial-risk">Financial Risk Management</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="price">Price (USD) *</Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="1299"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                  className="bg-white"
                />
              </div>
            </CardContent>
          </Card>

              {/* Industry Focuses */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Industry Focuses</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {isLoadingIndustryFocuses ? (
                    <p className="text-sm text-muted-foreground">Loading industry focuses...</p>
                  ) : industryFocuses.length === 0 ? (
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">No industry focuses available.</p>
                      <Link href="/admin/industry-focuses/new" className="text-sm text-primary hover:underline">
                        Create an industry focus first
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-sm text-muted-foreground">Select one or more industry focuses for this course:</p>
                      <div className="grid gap-3 md:grid-cols-2">
                        {industryFocuses.map((industryFocus) => (
                          <div key={industryFocus.id} className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id={`industry-focus-${industryFocus.id}`}
                              checked={selectedIndustryFocusIds.includes(industryFocus.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedIndustryFocusIds([...selectedIndustryFocusIds, industryFocus.id])
                                } else {
                                  setSelectedIndustryFocusIds(selectedIndustryFocusIds.filter((id) => id !== industryFocus.id))
                                }
                              }}
                              className="h-4 w-4 rounded border-gray-300"
                              style={{ color: GREEN_ACCENT, "--focus-ring": GREEN_ACCENT } as React.CSSProperties & { "--focus-ring": string }}
                            />
                            <Label
                              htmlFor={`industry-focus-${industryFocus.id}`}
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                            >
                              {industryFocus.name}
                            </Label>
                          </div>
                        ))}
                      </div>
                      {selectedIndustryFocusIds.length > 0 && (
                        <p className="text-xs text-muted-foreground">
                          {selectedIndustryFocusIds.length} industry focus{selectedIndustryFocusIds.length !== 1 ? "es" : ""} selected
                        </p>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Prerequisites */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Prerequisites</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {prerequisites.map((prereq, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        placeholder="e.g., 5+ years of management experience"
                        value={prereq}
                        onChange={(e) => updatePrerequisite(index, e.target.value)}
                        className="bg-white"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => removePrerequisite(index)}
                        disabled={prerequisites.length === 1}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button type="button" variant="outline" onClick={addPrerequisite}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Prerequisite
                  </Button>
                </CardContent>
              </Card>

              {/* What You'll Learn */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>What You'll Learn</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {learningOutcomes.map((outcome, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        placeholder="e.g., Develop and execute strategic business plans"
                        value={outcome}
                        onChange={(e) => updateLearningOutcome(index, e.target.value)}
                        className="bg-white"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => removeLearningOutcome(index)}
                        disabled={learningOutcomes.length === 1}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button type="button" variant="outline" onClick={addLearningOutcome}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Learning Outcome
                  </Button>
                </CardContent>
              </Card>

              {/* Actions */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  size="lg"
                  style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND }}
                  className="hover:bg-[#1a234d]"
                >
                  {isSubmitting ? "Saving..." : "Save Changes"}
                </Button>
                <Link href="/admin/courses">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isSubmitting}
                    size="lg"
                    style={{
                      backgroundColor: BEIGE_BACKGROUND,
                      color: PRIMARY_DARK_BLUE,
                      borderColor: PRIMARY_DARK_BLUE,
                    }}
                    className="hover:bg-white"
                  >
                    Cancel
                  </Button>
                </Link>
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>
  )
}
